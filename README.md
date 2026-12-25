# Guitar Karaoke

A single self-contained page that walks you through a song in time: the current chord in
large type, its diagram, the next two chords, and an animated right-hand pattern showing
exactly which string each finger plucks on each beat.

**Live: https://dsnehadri.github.io/ifiwere/**

Five songs so far, picked from the selector at the top:

| Song | Artist | Key | Metre | Tempo |
|---|---|---|---|---|
| If I Were | Vashti Bunyan | C major | 3/4 | 97 BPM |
| Just Like a Woman | Bob Dylan | E major (capo 4, C shapes) | 4/4 | 115 BPM |
| Go Away | Strawberry Switchblade | B minor | 4/4 | 127 BPM |
| My Favourite Game | The Cardigans | C minor (capo 1, Bm shapes) | 4/4 | 143 BPM |
| This Charming Man | The Smiths | A major (capo 2, Marr's G shapes) | 4/4 | 104 BPM |

## Features

- **Timed chord chart** — the whole song is shown at once and highlights in time.
- **Audio play-along** — a synthesised plucked guitar plays the pattern, with an optional
  metronome click. No audio files; everything is Web Audio. The page's only external request
  is the Comic Neue font from Google Fonts.
- **Chord diagrams** — SVG, with finger numbers, barre rendering and position markers.
- **Animated picking grid** — string rows against the beats of the bar, showing which finger
  plucks what. The thumb's string is re-marked per chord, so alternating-bass patterns show
  the correct bass note for the chord you're actually on.
- **Note-for-note riffs** — a song can carry its lead part as exact string-and-fret notes,
  on the same step grid as its patterns, including slides (a note reached without plucking glides from the
  one before it); the grid then shows the fret of every note. A bar can also hold
  two chords, one per half (`Cadd9,Bm/D` in `songs.js`).
- **Separate parts** — a song can carry the record's lines as parts; you play one from the grid
  while the sound setting plays them all (`parts` in `songs.js`).
- **Multiple right-hand patterns per song**, plus a sparse "learning" pattern for locking
  the changes in before adding the full roll.
- **Editable cues with built-in alignment** — see below.
- **Tempo 0–120%** (0 freezes on the current bar), **capo 0–7**, and **per-section looping**.

Keyboard: <kbd>Space</kbd> play/pause, <kbd>R</kbd> restart, <kbd>←</kbd>/<kbd>→</kbd> step a
chord, <kbd>↑</kbd>/<kbd>↓</kbd> tempo.

## Cues, and the note on lyrics

**The page's code and song data contain no lyrics.** Lyric files the site's owner adds under
`lyrics/` are a separate matter: they are committed and published with the site, by
deliberate choice (see `.gitignore`).

What *is* committed is the **alignment map** — per song, a list of which bars carry a sung
line. That's timing information derived from song structure, and it's what lets the page
place your text correctly without ever containing it.

Press `✎ Cues`, paste the sung lines one per line, press **Align lines**, and they drop onto
those bars. Each cue holds on screen until the next begins. `Apply numbered` (`bar: text`)
gives per-bar control, `Load current` round-trips for backup, `Clear all` wipes. Everything
lives in your browser's local storage, keyed per song — nothing is uploaded, and clearing
browser data clears it.

### Pasting them from a file instead

Each song has a template in [`lyrics/`](lyrics/). Copy `lyrics/<song>.template.txt` to
`lyrics/<song>.txt`, paste the sung lines in one per line, save, reload. The page picks the
file up automatically and it overrides anything stored in the browser.

The template lists which bars each line lands on, and you can pin a line to an exact bar with
`37: some line` if the sequential fill puts one in the wrong place.

Two things to know:

- **`lyrics/*.txt` files are tracked and published.** Anything you save there and commit goes
  to the public Pages site. To keep a song's lyrics on your machine only, add that file to
  `.gitignore` before committing.
- **It needs a local web server.** Browsers block `fetch()` on `file://` URLs, so open it via
  `python3 -m http.server 8000`, not by double-clicking `index.html`.

Chord progressions, voicings and structure are factual musical information presented for
study and practice. Please support these artists by buying their records.

## Accuracy

Different parts of this rest on very different evidence. Per song:

**If I Were** — the chords were checked by pitch analysis of the whole track, bar by bar. The song
is one 16-bar loop, `Dm Em Dm C F G F G Dm Em Dm C F G Am G`, played four times (intro, two verses,
outro), with a four-bar lead-in and four more bars as it fades. That is the one published
transcription with three corrections: the second and tenth bars of a verse are `Em`, not `Am`; its
last bar is `G`, not `C`; and the intro runs the same loop as the verse. The `C` is C/E: the low
part plays E–G–C there while the climb plays E–G–B. 72 bars at 97 BPM is 2:13; about a second of
silence at each end makes up the track's 2:15. The sung-line bars match the timestamps of a
published synced lyric. The voicings and the `p–i–m–a–m–i` picking of the default pattern come from
a video guitar lesson whose transcript was supplied directly, so there's no public link. They are
that teacher's arrangement, not the record note for note.

Three more patterns are transcribed from the audio. **Tune** and **Low guitar part** are separate
lines at the record's pitch; **Climb and tune, one hand** puts the two main lines under one hand,
with the tune an octave down from bar 5. The sound setting **All the record's parts** plays them
together, so you can take one and hear the others. They were read from the stereo image, by
comparing the four passes of the loop, and from the fade-out, where the low part is left almost
alone. The tune's near-pure tones fit the Fender Rhodes in the credits rather than a plucked string.
Which of the credited guitar and harp plays which low line is a judgement. Strings and frets are
worked out from what rings together, or simply chosen; audio can't show them. Some quiet chord notes
behind the first beat are left out.

**Just Like a Woman** — the chords, capo, verse, chorus, bridge and the fill after each chorus
come from Eyolf Østrem's
[dylanchords](https://www.dylanchords.com/07_bob/just_like_a_woman) transcription of the
Blonde on Blonde version. The intro and outro are **not** from it — it gives neither — so
they're modelled on the verse loop. The default picking is the arpeggio dylanchords tabs for
the record's **second guitarist**, moved onto capo-4 shapes. The verse is six lines and the
chorus four; both end on a single bar of `G7` in which the chord changes on every beat
(`G7sus4 G7 G7sus2 G7`), and the chart shows that bar as one `G7`. Bar counts are
one-chord-per-bar: 140 bars ≈ 4:52 against the track's 4:53, but the outro was set to 11
bars to reach that, so the fit is by construction.

An earlier version of this entry got the chorus wrong (three lines, with the turnaround
counted as four bars); the two errors cancelled and hid each other in the runtime check.

**Go Away** — the chords, section order and line positions follow a published chord chart of
the 1985 studio version (Ultimate Guitar #3694163); the core `G F# Bm E` loop is corroborated by
independent audio chord-detection. A third chart turned out to be a copy of the first, so that's
two independent sources. There is one chorus before the bridge, not two, and the verses have
five, seven and five lines. Cues are placed at the start of the words, which in this song is
usually a bar before the chord (a pickup); that depends on loose chord-over-word alignment in
the chart, so treat single cues as approximate. The bars are one-chord-per-bar with the intro
and bridge each played twice, as the audio shows: 95 bars ≈ 2:59 against the album's 3:09, so
a repeat is probably still missing. **No reliable source documents the right hand** — the
1983 b-side is strummed jangle, so the strum pattern is closest to the record and the picking
patterns are idiomatic alternatives. Note the C#m: pre-choruses 2 and 3 end `A C#m` where
pre-chorus 1 ends `A E`.

**My Favourite Game** — the chords, capo, section order and bar count were read bar by bar
off the Songsterr transcription of the album version, from the Rhythm part (electric guitar,
clean, capo 1); the main shapes — `Bm A E G F#` at capo 1 — match an independent published
chart. The bridge's `Cmaj7` bars and the outro's closing `E G E G` were corrected from the
transcription's bass and organ parts, and both are backed by published charts. Tempo is
**143 BPM** (four sources; the transcription's marking says 144): 129 bars ≈ 3:36 against
the track's 3:37–3:38. The 31 cue slots follow two published charts that print the vocal
against the chords. The strumming — unbroken eighths with some upstrokes muted, quarter notes
in the bridge — comes from that one transcription only, and two charts show some chords left
to ring instead. There is no fingerpicking on this record, so the arpeggio and alternating-bass
patterns are idiomatic alternatives. The one-chord-per-bar grid names each bar by its
**downbeat** chord: the fourth bar of each loop really has two chords, several chorus bars sit
over a held bass note, and nearly every chord is pushed an eighth early.

**This Charming Man** — built from the Songsterr transcription of the single, then checked
against the record's own guitars (a guitars-only separation of the single). Marr tuned up to F#
and fingered in G, so the record sounds in A; a **capo at 2** in standard tuning does the same,
so every fret on the page is Marr's own, counted from the capo. The record runs about **40 cents
flat**, so playing along needs a tuner set to A = 430 Hz.

The default pattern is **his lead part, note for note**, opening on the G and B strings at the
12th fret. The 70 bars at 104 BPM (2:41, the single's length) line up from start to end, and in a
blind test all 62 bars outside the strummed ones matched their own riff bar better than any other.
The audio changed these: the open G in the first low verse bar is a sixteenth earlier; the verse's
second bar ends on an open B string; intro bar 4 ends on the B string alone; bar 6 has no muted
strum; the 14th-fret note in the chorus is slid into; the last bar starts on the low E; and the six
strummed chorus bars slide down and back up where the transcription had rests. Every slide it
marked was confirmed: five notes are reached by sliding rather than plucking.

The chords come from the Rhythm and Acoustic parts, with two corrections. `Bm7` (sounding C#m7)
replaces `Bm/D` in the chorus, and it arrives on beat 3 of the verse's second bar, which the bass on
the full mix confirms. The `D` in the verse's fourth bar is this page's own reading of the bass and
the riff; published charts stay on `G`. Many bars hold two chords, one per half. The first two
intro bars are the riff alone and are named `G`.

Not settled by the audio: which string each note is on, the muted strums, the acoustic strumming
pattern, and the 32 cue slots, which are timed from the transcription's vocal part (a new slot
wherever singing resumes after a beat or more of rest; its words were not used).

Treat all of these as practice scaffolds rather than authoritative transcriptions.

## Layout

| File | What's in it |
|---|---|
| `index.html` | Page shell and stylesheet |
| `songs.js` | All song data — shapes, sections, patterns, riffs, notes, alignment maps |
| `app.js` | The engine; knows nothing about any particular song |
| `lyrics/` | Per-song cue templates, plus any filled-in `<song>.txt` files (tracked and published) |

Adding a song means adding one entry to `SONGS` in `songs.js`. Nothing else needs touching.

## Running it

No dependencies, no build step.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Browsers need a user gesture before audio starts, so press **Play** rather than expecting
sound on load.
