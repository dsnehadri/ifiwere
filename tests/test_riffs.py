"""Riffs: exact-note lead parts, and the split bars that go with them.

A song may carry `riffs` (name -> one bar of step tokens) and give each
section a `riff` list naming the bar to play under each of its bars.
app.js parses the tokens in parseRiffBar(); the grammar is restated here
and checked against that function, so the two cannot drift apart.
"""

import re
import unittest

import jsdata
from jsdata import SONGS

#: The token grammar parseRiffBar() accepts: "." and "r", or notes joined
#: by "+", each a string letter, a fret and any of the flags x (dead),
#: ~ (ring), s (slid to), i (slide in) and o (slide out).
NOTE = re.compile(r"^([EADGBe])(\d+)([x~sio]*)$")
STRING_LETTERS = "EADGBe"

RIFF_SONGS = {song_id: song for song_id, song in SONGS.items() if song.get("riffs")}


def parse_riff_bar(text):
    """Python port of parseRiffBar(): None, "r", or a list of note dicts."""
    out = []
    for tok in text.split():
        if tok == ".":
            out.append(None)
        elif tok == "r":
            out.append("r")
        else:
            notes = []
            for part in tok.split("+"):
                m = NOTE.match(part)
                if not m:
                    raise ValueError("bad riff note %r in %r" % (part, tok))
                flags = m.group(3)
                notes.append({"str": STRING_LETTERS.index(m.group(1)), "fret": int(m.group(2)),
                              "dead": "x" in flags, "ring": "~" in flags, "slid": "s" in flags,
                              "slideIn": "i" in flags, "slideOut": "o" in flags})
            out.append(notes)
    return out


def section_riff(section):
    return section.get("riff", "").split()


def section_parts(section):
    """{part name: [riff bar names]} -- the record's separate lines."""
    return {name: bars.split() for name, bars in section.get("parts", {}).items()}


class RiffGrammarTests(unittest.TestCase):

    def test_the_port_still_matches_app_js(self):
        source = jsdata.app_js_source()
        self.assertIn('const RIFF_STRINGS = "EADGBe";', source)
        self.assertIn(r"/^([EADGBe])(\d+)([x~sio]*)$/", source)
        for flag, key in (("x", "dead"), ("~", "ring"), ("s", "slid"),
                          ("i", "slideIn"), ("o", "slideOut")):
            self.assertIn('%s: has("%s")' % (key, flag), source)
        self.assertIn('if (tok === ".") return null;', source)
        self.assertIn('if (tok === "r") return "r";', source)

    def test_the_port_reads_each_kind_of_token(self):
        bar = parse_riff_bar(". r G12+B12 D12x e0~ G12s~ G4i B8o")
        self.assertEqual(bar[0], None)
        self.assertEqual(bar[1], "r")
        self.assertEqual([(n["str"], n["fret"]) for n in bar[2]], [(3, 12), (4, 12)])
        self.assertTrue(bar[3][0]["dead"])
        self.assertTrue(bar[4][0]["ring"])
        self.assertEqual(bar[4][0]["str"], 5)
        self.assertTrue(bar[5][0]["slid"] and bar[5][0]["ring"])
        self.assertTrue(bar[6][0]["slideIn"])
        self.assertTrue(bar[7][0]["slideOut"])

    def test_a_flag_must_follow_the_fret(self):
        with self.assertRaises(ValueError):
            parse_riff_bar("sG12")

    def test_a_malformed_note_is_rejected(self):
        for bad in ("H3", "G", "g3", "G3y", "G-1", "o5"):
            with self.subTest(token=bad), self.assertRaises(ValueError):
                parse_riff_bar(bad)


class RiffDataTests(unittest.TestCase):

    def test_some_song_has_riffs(self):
        # Otherwise everything below passes vacuously.
        self.assertTrue(RIFF_SONGS)

    def test_every_riff_bar_parses_and_fills_one_bar(self):
        for song_id, song in RIFF_SONGS.items():
            for name, text in song["riffs"].items():
                with self.subTest(song=song_id, riff=name):
                    self.assertEqual(len(parse_riff_bar(text)), song["stepsPerBar"])

    def test_riff_notes_are_on_the_grid_and_on_the_neck(self):
        for song_id, song in RIFF_SONGS.items():
            grid = {index for index, _ in song["gridStrings"]}
            for name, text in song["riffs"].items():
                for step, tok in enumerate(parse_riff_bar(text)):
                    if not isinstance(tok, list):
                        continue
                    for note in tok:
                        with self.subTest(song=song_id, riff=name, step=step):
                            self.assertIn(note["str"], grid)
                            self.assertLessEqual(note["fret"], 24)

    def test_no_step_strikes_one_string_twice(self):
        for song_id, song in RIFF_SONGS.items():
            for name, text in song["riffs"].items():
                for step, tok in enumerate(parse_riff_bar(text)):
                    if isinstance(tok, list):
                        strings = [n["str"] for n in tok]
                        with self.subTest(song=song_id, riff=name, step=step):
                            self.assertEqual(len(strings), len(set(strings)))

    def test_every_section_names_one_riff_bar_per_bar(self):
        for song_id, song in RIFF_SONGS.items():
            for section in song["sections"]:
                with self.subTest(song=song_id, section=section["name"]):
                    self.assertEqual(len(section_riff(section)),
                                     len(jsdata.section_chords(section)))
                    for name in section_riff(section):
                        self.assertIn(name, song["riffs"])

    def test_every_part_names_one_riff_bar_per_bar(self):
        for song_id, song in RIFF_SONGS.items():
            for section in song["sections"]:
                for part, bars in section_parts(section).items():
                    with self.subTest(song=song_id, section=section["name"], part=part):
                        self.assertEqual(len(bars), len(jsdata.section_chords(section)))
                        self.assertLessEqual(set(bars), set(song["riffs"]))

    def test_every_section_has_the_same_parts(self):
        # The engine looks a part up in whichever bar is playing.
        for song_id, song in SONGS.items():
            with self.subTest(song=song_id):
                self.assertEqual(len({tuple(sorted(section_parts(s)))
                                      for s in song["sections"]}), 1)

    def test_a_pattern_names_a_part_the_song_has(self):
        for song_id, song in SONGS.items():
            for pattern in song["patterns"]:
                if isinstance(pattern.get("riff"), str):
                    with self.subTest(song=song_id, pattern=pattern["name"]):
                        for section in song["sections"]:
                            self.assertIn(pattern["riff"], section_parts(section))

    def test_every_riff_bar_is_played_somewhere(self):
        for song_id, song in RIFF_SONGS.items():
            used = {name for section in song["sections"]
                    for bars in [section_riff(section), *section_parts(section).values()]
                    for name in bars}
            with self.subTest(song=song_id):
                self.assertEqual(used, set(song["riffs"]))

    def test_a_riff_pattern_exists_exactly_where_riffs_do(self):
        for song_id, song in SONGS.items():
            has_pattern = any(p.get("riff") for p in song["patterns"])
            with self.subTest(song=song_id):
                self.assertEqual(has_pattern, bool(song.get("riffs")))

    def test_sections_without_riffs_do_not_name_any(self):
        for song_id, song in SONGS.items():
            if song.get("riffs"):
                continue
            for section in song["sections"]:
                with self.subTest(song=song_id, section=section["name"]):
                    self.assertNotIn("riff", section)


def song_steps(song):
    """Every riff step of the song in playing order, as (bar, step, token)."""
    out = []
    bar = 0
    for section in song["sections"]:
        for name in section_riff(section):
            for step, tok in enumerate(parse_riff_bar(song["riffs"][name])):
                out.append((bar + 1, step, tok))
            bar += 1
    return out


class SlideTests(unittest.TestCase):
    """Slides need a note to move: walk the song as playRiff() does."""

    def test_every_slide_finds_a_note_on_its_string(self):
        # A port of playRiff()'s bookkeeping: which strings still sound
        # after each step.  Timing is left out -- nothing in these riffs
        # waits anywhere near the three seconds after which a voice is
        # dropped.
        for song_id, song in RIFF_SONGS.items():
            ringing = {}            # string -> {"ring": bool, "fading": bool}
            for bar, step, tok in song_steps(song):
                if tok is None:
                    continue
                notes = [] if tok == "r" else tok
                moved = {}
                for n in notes:
                    if n["slid"] or n["slideOut"]:
                        with self.subTest(song=song_id, bar=bar, step=step, string=n["str"]):
                            v = ringing.get(n["str"])
                            self.assertTrue(v and not v["fading"],
                                            "nothing sounding on that string to slide")
                        if v and not v["fading"]:
                            moved[n["str"]] = ringing.pop(n["str"])
                if tok == "r" or any(not n["slideOut"] for n in notes):
                    struck = {n["str"] for n in notes}
                    ringing = {s: v for s, v in ringing.items()
                               if v["fading"] or (tok != "r" and v["ring"] and s not in struck)}
                for n in notes:
                    if n["slideOut"]:
                        if n["str"] in moved:
                            ringing[n["str"]] = {"ring": False, "fading": True}
                    elif not n["dead"]:
                        ringing[n["str"]] = {"ring": n["ring"], "fading": False}

    def test_a_slide_never_also_mutes_or_slides_both_ways(self):
        for song_id, song in RIFF_SONGS.items():
            for bar, step, tok in song_steps(song):
                for n in tok if isinstance(tok, list) else []:
                    kinds = [k for k in ("slid", "slideIn", "slideOut") if n[k]]
                    with self.subTest(song=song_id, bar=bar, step=step):
                        self.assertLessEqual(len(kinds), 1)
                        if kinds:
                            self.assertFalse(n["dead"])


class SplitBarTests(unittest.TestCase):
    """A bar token "Cadd9,Bm/D" is two chords, one per half."""

    def test_a_split_bar_holds_exactly_two_chords(self):
        for song_id, song in SONGS.items():
            for bar in jsdata.bars(song):
                with self.subTest(song=song_id, bar=bar):
                    halves = jsdata.bar_chords(bar)
                    self.assertIn(len(halves), (1, 2))
                    self.assertTrue(all(halves), "empty half in %r" % bar)

    def test_split_bars_divide_evenly(self):
        # chordAt() switches at stepsPerBar / 2.
        for song_id, song in SONGS.items():
            if any("," in bar for bar in jsdata.bars(song)):
                with self.subTest(song=song_id):
                    self.assertEqual(song["stepsPerBar"] % 2, 0)

    def test_the_engine_still_splits_at_the_half_bar(self):
        source = jsdata.app_js_source()
        self.assertIn('const two = c.split(",");', source)
        self.assertIn("step >= SONG.stepsPerBar / 2", source)


class ThisCharmingManTests(unittest.TestCase):
    """Claims the song's notes make about its own data."""

    SONG = SONGS["thischarmingman"]

    def test_the_riff_opens_on_the_g_and_b_strings_at_the_12th_fret(self):
        # "The riff opens on the G and B strings, both at the 12th fret"
        first = self.SONG["sections"][0]
        steps = parse_riff_bar(self.SONG["riffs"][section_riff(first)[0]])
        opening = next(tok for tok in steps if isinstance(tok, list))
        self.assertEqual(sorted((n["str"], n["fret"]) for n in opening), [(3, 12), (4, 12)])
        self.assertIn("G and B strings, both at the 12th fret", jsdata.note_text(self.SONG))

    def test_the_chorus_changes_chord_every_half_bar(self):
        chorus = [s for s in self.SONG["sections"] if s["name"] == "Chorus 1"][0]
        bars = jsdata.section_chords(chorus)
        self.assertEqual(bars[:4], ["Cadd9,Bm7", "Em,A", "Cadd9,A7", "Em"])

    def test_the_verse_loop_changes_chord_with_its_riff(self):
        # "The verse is a four-bar loop, A7sus2 | C Bm7 | G | G D"
        want = {"i3": "A7sus2", "v0": "C,Bm7", "v1": "G", "v2": "G,D"}
        for section in self.SONG["sections"]:
            if not section["name"].startswith("Verse"):
                continue
            for bar, (chord, riff) in enumerate(zip(jsdata.section_chords(section),
                                                    section_riff(section))):
                with self.subTest(section=section["name"], bar=bar + 1):
                    self.assertEqual(chord, want[riff])

    def test_what_the_record_corrected(self):
        def at(name, step):
            tok = parse_riff_bar(self.SONG["riffs"][name])[step]
            return [(n["str"], n["fret"]) for n in tok] if isinstance(tok, list) else tok
        self.assertEqual(at("v1", 10), [(3, 0)])    # open G a sixteenth earlier
        self.assertIsNone(at("v1", 11))
        self.assertEqual(at("v0", 14), [(4, 0)])    # the verse ends this bar on open B
        self.assertEqual(at("i4", 14), [(4, 10)])   # the intro doesn't
        self.assertTrue(parse_riff_bar(self.SONG["riffs"]["c2"])[0][0]["slideIn"])
        for name in ("c4", "c6", "c7", "c8"):       # down the neck, struck twice, back up
            with self.subTest(riff=name):
                self.assertEqual(at(name, 11), [(1, 3), (2, 5), (3, 4), (4, 5)])
                self.assertEqual(at(name, 12), at(name, 11))
                self.assertEqual(at(name, 14), [(s, f + 2) for s, f in at(name, 12)])

    def test_the_slides_the_readme_counts(self):
        # "five notes are reached by sliding rather than plucking"; chords
        # slide away at the two stops and in the "six strummed chorus bars"
        slid, slide_out, slide_in = 0, set(), {}
        names = [n for s in self.SONG["sections"] for n in section_riff(s)]
        for bar, step, tok in song_steps(self.SONG):
            for n in tok if isinstance(tok, list) else []:
                slid += n["slid"]
                if n["slideOut"]:
                    slide_out.add(bar)
                if n["slideIn"]:
                    slide_in[bar] = slide_in.get(bar, 0) + 1
        self.assertEqual(slid, 5)
        self.assertEqual(len(slide_out), 2 + 6)
        self.assertEqual({names[b - 1] for b in slide_in},
                         {"i4", "v0", "v1", "v2", "c2", "c4", "c6", "c7", "c8"})

    def test_the_cue_slot_count(self):
        self.assertEqual(len(jsdata.line_bars(self.SONG)), 32)


class IfIWereTests(unittest.TestCase):
    """Claims the song's notes make about the record's line."""

    SONG = SONGS["ifiwere"]
    OPEN = [40, 45, 50, 55, 59, 64]

    def notes(self, name):
        """[(step, MIDI pitch)] of one riff bar."""
        return [(step, self.OPEN[n["str"]] + n["fret"])
                for step, tok in enumerate(parse_riff_bar(self.SONG["riffs"][name]))
                for n in tok or []]

    def test_every_bar_starts_with_the_thumb_on_the_d_string(self):
        # In the one-hand line and, once it has come in, the low part.
        for section in self.SONG["sections"]:
            for name in section_riff(section) + section_parts(section)["low"]:
                if name == "rest":
                    continue
                with self.subTest(section=section["name"], riff=name):
                    first = parse_riff_bar(self.SONG["riffs"][name])[0]
                    self.assertIn(2, [n["str"] for n in first])

    def test_the_low_part_rests_for_four_bars(self):
        intro = section_parts(self.SONG["sections"][0])["low"]
        self.assertEqual(intro[:4], ["rest"] * 4)
        self.assertNotIn("rest", intro[4:])

    def test_the_intro_tune_is_the_one_hand_line_twelve_frets_up(self):
        intro = self.SONG["sections"][0]
        for one_hand, tune in zip(section_riff(intro)[4:], section_parts(intro)["tune"][4:]):
            with self.subTest(one_hand=one_hand, tune=tune):
                self.assertEqual(self.notes(tune),
                                 [(step, pitch + 12) for step, pitch in self.notes(one_hand)])

    def test_the_tune_goes_no_higher_than_fret_20(self):
        frets = [n["fret"] for section in self.SONG["sections"]
                 for name in section_parts(section)["tune"]
                 for tok in parse_riff_bar(self.SONG["riffs"][name]) for n in tok or []]
        self.assertEqual(max(frets), 20)

    def test_the_low_part_spells_c_over_e_in_the_c_bars(self):
        for name in ("lc1", "lc2"):
            self.assertEqual({p % 12 for _, p in self.notes(name)}, {4, 7, 0})

    def test_the_first_four_bars_are_bars_5_and_6_twelve_frets_up(self):
        played = section_riff(self.SONG["sections"][0])
        self.assertEqual(played[:6], ["hd", "he", "hd", "he", "d1", "e1"])
        for high, low in (("hd", "d1"), ("he", "e1")):
            with self.subTest(high=high):
                self.assertEqual(self.notes(high),
                                 [(step, pitch + 12) for step, pitch in self.notes(low)])

    def test_the_climb_stays_inside_the_bar_chord_except_the_walk_up(self):
        # The first three thumb-side notes spell the chord; g2 walks G A B,
        # and over C the climb still goes E G B.
        chord = {"Dm": {2, 5, 9}, "Em": {4, 7, 11}, "C": {4, 7, 11}, "F": {5, 9, 0},
                 "G": {7, 11, 2}, "Am": {9, 0, 4}}
        for section in self.SONG["sections"]:
            for bar, name in zip(jsdata.section_chords(section), section_riff(section)):
                climb = [min(p for s, p in self.notes(name) if s == step) % 12
                         for step in range(3)]
                with self.subTest(section=section["name"], riff=name):
                    if name == "g2":
                        self.assertEqual(climb, [7, 9, 11])
                    else:
                        self.assertEqual(set(climb), chord[bar])


if __name__ == "__main__":
    unittest.main()
