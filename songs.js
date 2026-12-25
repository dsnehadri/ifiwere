/* ============================================================
   Song data.  Strings are indexed 0..5 = low E, A, D, G, B, high E.
   fret -1 = muted, 0 = open.  bass/alt are string indices for the
   thumb.  A section with a `lines` array carries sung lines starting
   at those bar offsets -- that is timing only, never lyric text.
   ============================================================ */
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

const SONGS = {

ifiwere: {
  title: "If I Were",
  artist: "Vashti Bunyan",
  album: "Lookaftering (2005)",
  bpm: 97,
  stepsPerBar: 6,
  beatsPerBar: 3,
  cueKey: "ifiwere-cues-v1",
  gridStrings: [[5,"e"],[4,"B"],[3,"G"],[2,"D"]],
  facts: [
    ["Key","C major / D minor feel"],
    ["Metre","3/4 &mdash; one chord per bar"],
    ["Tempo","97 BPM"],
    ["Strings","top four only &mdash; D G B E"],
    ["Pattern","p&ndash;i&ndash;m&ndash;a&ndash;m&ndash;i"],
    ["Tuning","Standard"]
  ],
  shapes: {
    Dm: { frets:[-1,-1,0,2,3,1], fingers:[0,0,0,2,3,1], bass:2, sub:"open" },
    Em: { frets:[-1,-1,2,0,0,0], fingers:[0,0,1,0,0,0], bass:2, sub:"one finger" },
    C:  { frets:[-1,-1,2,0,1,0], fingers:[0,0,2,0,1,0], bass:2, sub:"over E" },
    F:  { frets:[-1,-1,3,2,1,1], fingers:[0,0,3,2,1,1], bass:2, barre:{fret:1,from:4,to:5}, sub:"movable" },
    G:  { frets:[-1,-1,5,4,3,3], fingers:[0,0,3,2,1,1], bass:2, barre:{fret:3,from:4,to:5}, sub:"F, up 2" },
    Am: { frets:[-1,-1,7,5,5,5], fingers:[0,0,3,1,1,1], bass:2, barre:{fret:5,from:3,to:5}, sub:"barre" }
  },
  /* One bar per entry, six steps a bar; notation in app.js, parseRiffBar().
     d1..g4   one-hand version: the climb at the record's pitch, the tune an
              octave below it
     h..      the tune part in the intro, with its own climb  } at the
     t..      the tune part from verse 1 on, without it       } record's
     l..      the low guitar part                             } pitch
     c..      the climb's second and third notes; its first is the low
              part's bass note */
  riffs: {
    hd:  "D12~+e17~ D15~ G14~ e15~ e13~ e12~",
    he:  "D14~+B13~ G12~ B12~ B13~ B15~ e12~",
    d1:  "D0~+e5~ D3~ G2~ e3~ e1~ e0~",
    e1:  "D2~+B1~ G0~ B0~ B1~ B3~ e0~",
    f1:  "D3~+e5~ G2~ B1~ e3~ e1~ e0~",
    f2:  "D3~+B3~ G2~ B1~ B3~ e0~ e1~",
    g1:  "D5~+e0~ G4~ B3~ . e0~ e1~",
    g2:  "D5~+B3~ G2~ G4~ B3~ e0~ e3~",
    g3:  "D5~+B3~ G4~ B3~ e7~ e5~ e3~",
    a1:  "D7~+e5~ G5~ B5~ B6~ B8~ e5~",
    g4:  "D5~+e7~ G4~ B3~ e5~ e3~ e0~",
    hf1: "D15~+e17~ G14~ B13~ e15~ e13~ e12~",
    hg1: "D17~+e12~ G16~ B15~ . e12~ e13~",
    hf2: "D15~+B15~ G14~ B13~ B15~ e12~ e13~",
    hg2: "D17~+B15~ G14~ G16~ B15~ e12~ e15~",
    hg3: "D17~+B15~ G16~ B15~ e19~ e17~ e15~",
    ha1: "D19~+e17~ G17~ B17~ B18~ B20~ e17~",
    hg4: "D17~+e19~ G16~ B15~ e17~ e15~ e12~",
    td:  "e17~ . . e15~ e13~ e12~",
    te:  "B13~ . . B13~ B15~ e12~",
    tg1: "e12~ . . . e12~ e13~",
    tf2: "B15~ . . B15~ e12~ e13~",
    tg2: "B15~ . . B15~ e12~ e15~",
    tg3: "B15~ . B15~ e19~ e17~ e15~",
    ta1: "e17~ . . e13~ e15~ e17~",
    tg4: "e19~ . . e17~ e15~ e12~",
    ld1: "D0~+B3~+e1~ G2~ B3~+e1~ . B3~ .",
    ld2: "D0~+B3~+e1~ G2~ B3~ . B3~ .",
    ld3: "D0~+B3~+e5~ G2~ B3~ . B3~+e1~ .",
    ld4: "D0~+B3~+e5~ G2~ B3~ . B3~+e1~ e1~",
    le1: "D2~+B5~+e3~ G4~ B5~ . B5~+e3~ .",
    le2: "D2~+B5~+e3~ G4~ B5~ . B5~+e3~ e1~",
    lc1: "D2~+e0~ G0~+e3~ B1~ . e0~ e3~",
    lc2: "D2~+e0~ G0~+e3~ B1~ e3~ e0~ .",
    lf1: "D3~ G5~ B6~ . e5~ .",
    lf2: "D3~ G5~ B6~ e5~ B6~ .",
    lf3: "D3~ G5~ B6~ e5~ e5~ .",
    lg1: "D5~ G7~ B8~ . . e10~",
    lg2: "D5~ G7~ B8~ . . .",
    lg3: "D5~ G7~ B8~ . B8~ .",
    la1: "D7~ G9~ B10~ . B10~ .",
    cd:  ". D3~ G2~ . . .",
    ce:  ". G0~ B0~ . . .",
    cf:  ". G2~ B1~ . . .",
    cg:  ". G4~ B3~ . . .",
    cw:  ". G2~ G4~ . . .",
    ca:  ". G5~ B5~ . . .",
    rest:"r . . . . ."
  },
  sections: [
    { name:"Intro",   chords:"Dm Em Dm Em Dm Em Dm C F G F G Dm Em Dm C F G Am G",
      riff:"hd he hd he d1 e1 d1 e1 f1 g1 f2 g2 d1 e1 d1 e1 f1 g3 a1 g4",
      parts:{ tune:"hd he hd he hd he hd he hf1 hg1 hf2 hg2 hd he hd he hf1 hg3 ha1 hg4",
              low:"rest rest rest rest ld1 le1 ld2 lc1 lf1 lg1 lf2 lg1 ld3 le2 ld4 lc2 lf3 lg2 la1 lg3",
              climb:"rest rest rest rest cd ce cd ce cf cg cf cw cd ce cd ce cf cg ca cg" } },
    { name:"Verse 1", chords:"Dm Em Dm C F G F G Dm Em Dm C F G Am G",
      riff:"d1 e1 d1 e1 f1 g1 f2 g2 d1 e1 d1 e1 f1 g3 a1 g4",
      parts:{ tune:"td te td te td tg1 tf2 tg2 td te td te td tg3 ta1 tg4",
              low:"ld1 le1 ld2 lc1 lf1 lg1 lf2 lg1 ld3 le2 ld4 lc2 lf3 lg2 la1 lg3",
              climb:"cd ce cd ce cf cg cf cw cd ce cd ce cf cg ca cg" }, lines:[0,2,6,8,10,12,14] },
    { name:"Verse 2", chords:"Dm Em Dm C F G F G Dm Em Dm C F G Am G",
      riff:"d1 e1 d1 e1 f1 g1 f2 g2 d1 e1 d1 e1 f1 g3 a1 g4",
      parts:{ tune:"td te td te td tg1 tf2 tg2 td te td te td tg3 ta1 tg4",
              low:"ld1 le1 ld2 lc1 lf1 lg1 lf2 lg1 ld3 le2 ld4 lc2 lf3 lg2 la1 lg3",
              climb:"cd ce cd ce cf cg cf cw cd ce cd ce cf cg ca cg" }, lines:[0,2,6,8,10,12,14] },
    { name:"Outro",   chords:"Dm Em Dm C F G F G Dm Em Dm C F G Am G Dm Em Dm C",
      riff:"d1 e1 d1 e1 f1 g1 f2 g2 d1 e1 d1 e1 f1 g3 a1 g4 d1 e1 d1 e1",
      parts:{ tune:"td te td te td tg1 tf2 tg2 td te td te td tg3 ta1 tg4 td te td te",
              low:"ld1 le1 ld2 lc1 lf1 lg1 lf2 lg1 ld3 le2 ld4 lc2 lf3 lg2 la1 lg3 ld1 le1 ld2 lc1",
              climb:"cd ce cd ce cf cg cf cw cd ce cd ce rest rest rest rest rest rest rest rest" } }
  ],
  patterns: [
    { name:"Lesson pattern",
      steps:[{s:2,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"}],
      desc:"<b>p&ndash;i&ndash;m&ndash;a&ndash;m&ndash;i</b> &mdash; counted <b>1 2 3 4 3 2</b>, climbing the four strings and coming back down. This is the pattern taught in the video lesson this arrangement comes from, where it runs unchanged through the whole song." },
    { name:"Climb and tune, one hand", riff:true,
      desc:"<b>The record's two main lines, arranged for one hand</b>, transcribed from its audio. Each number in the grid is a fret on that string. Every bar has two halves: <b>three notes climbing the chord</b>, then <b>three notes of a tune</b>, which also has a note on every downbeat, played together with the thumb. Over <b>Dm</b> the tune goes <code>A &middot; &middot; G F E</code>, over <b>Em</b> and <b>C</b> <code>C &middot; &middot; C D E</code>, and the last three bars of the loop end <code>B A G</code>, <code>F G A</code>, <code>A G E</code>.<br><b>It is one 16-bar loop, played four times</b>: once in the intro after a four-bar lead-in, once under each verse, and once in the outro, which starts round again as it fades. Learn one verse and you have the whole song.<br>The <b>first four bars sit high up</b>, at the record's own pitch, because only the high part is playing there. If you can't reach fret 17, play them like bars 5 and 6, which are the same thing twelve frets lower. <b>From bar 5</b> the climb is at the record's pitch and the tune is <b>an octave below it</b>: on the record two parts play at once, too far apart for one hand. The next two patterns give each part at its real pitch." },
    { name:"Tune (record's pitch)", riff:"tune",
      desc:"<b>The tune part, note for note and at the record's pitch.</b> Through the intro it plays its own climb under the tune, so it stands up alone. Once the singing starts it drops the climb and plays only the tune. It is almost certainly the <b>Fender Rhodes</b> on the record, not a guitar, so the strings and frets are a choice, and it goes as high as <b>fret 20</b>. Set <b>Sound</b> to <b>All the record's parts</b> to hear the rest behind you." },
    { name:"Low guitar part (record's pitch)", riff:"low",
      desc:"<b>The lower plucked part, at the record's pitch</b>, probably the guitar. It rests for four bars and comes in at bar 5. It climbs the D, G and B strings with <b>thumb, i, m</b>, as the lesson pattern does, then picks out a note or two above. What differs is the shapes, which are mostly <b>root, fifth, octave</b>: <code>xx023x</code> for Dm, <code>xx245x</code> for Em, <code>xx356x</code> for F, <code>xx578x</code> for G, <code>xx79(10)x</code> for Am, and the lesson's own <code>xx2010</code> for C. The strings are worked out from which notes ring together, not seen. Set <b>Sound</b> to <b>All the record's parts</b> to play it with the tune." },
    { name:"Reverse roll",
      steps:[{s:2,f:"p"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"}],
      desc:"<b>p&ndash;a&ndash;m&ndash;i&ndash;m&ndash;a</b>. The top note arrives immediately after the bass instead of in the middle of the bar. A variation &mdash; useful for contrast on a repeat, but the lesson pattern is the one to learn first." },
    { name:"Sparse (learning)",
      steps:[{s:2,f:"p"},null,{s:4,f:"m"},null,{s:5,f:"a"},null],
      desc:"Three notes instead of six, on the beats of the bar. Use this to lock the left-hand changes in time before adding the full roll back. Not how the record sounds &mdash; a scaffold only." },
    { name:"Pinched downbeat",
      steps:[{s:2,f:"p",pinch:5},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"}],
      desc:"The lesson pattern with thumb and <b>a</b> striking <b>together</b> on beat one. Marks each chord change more clearly &mdash; handy when practising changes, or playing without accompaniment." }
  ],
  notes: [
    { cls:"good", h:"The one thing that makes this song click",
      body:"<p>In the video lesson this arrangement comes from, every chord is played on the <b>top four strings only</b> &mdash; D, G, B and high E. The bottom two are never sounded.</p><p>That's what lets the right hand stay completely still: your <b>thumb owns the D string</b> on every chord, and <b>i&ndash;m&ndash;a</b> sit on G, B and E permanently. One finger per string, never moving. The picking is identical from the first bar to the last &mdash; all the work is in the left hand.</p>" },
    { h:"The picking pattern",
      body:"<p>Six notes per bar, up and back down: <b>p&ndash;i&ndash;m&ndash;a&ndash;m&ndash;i</b>. Counted as <b>1 2 3 4 3 2</b>, where the numbers are strings, not beats.</p><ul><li>Anchor your <b>pinky on the body</b> below the strings. It stabilises the hand so the three fingers move independently.</li><li>The thumb note is the loudest. Everything else is lighter.</li><li>Keep it perfectly even before speeding up &mdash; an uneven roll is far more noticeable than a slow one.</li></ul>" },
    { h:"Left hand",
      body:"<ul><li><b>F</b> <code>xx3211</code> and <b>G</b> <code>xx5433</code> are the <i>same shape</i> two frets apart. Learn one, slide it.</li><li><b>Am</b> <code>xx7555</code> is the biggest barre: index flat across G, B and E at the 5th fret, ring finger on D at the 7th. <b>F</b> and <b>G</b> only need the index across B and E.</li><li><b>Em</b> <code>xx2000</code> is one finger &mdash; index on the D string, 2nd fret.</li><li>The <b>C</b> here, <code>xx2010</code>, is Em with the index added on the B string, 1st fret. Its lowest note is E, so strictly it's <b>C/E</b>, and that is what the record's low part plays.</li><li>Press with the <b>tips</b> of your fingers so each touches only its own string.</li></ul>" },
    { cls:"warn", h:"Where this came from",
      body:"<p>The <b>chords</b> were checked by pitch analysis of the whole track, bar by bar. They match the published chart this page used to follow, except that the second and tenth bars of each verse are <code>Em</code>, not <code>Am</code>, the last bar is <code>G</code>, not <code>C</code>, and the intro runs through the same 16 bars as the verse. In the <code>C</code> bars two parts differ: the low part plays E&ndash;G&ndash;C while the climb plays E&ndash;G&ndash;B, so together they make Cmaj7 over E.</p><p><b>The parts</b> were read from the same audio in stereo. The loop comes round four times and the passes were compared, and the low part was read mostly from the fade-out, where it is left almost alone. The tune's notes are close to pure tones, which fits the Fender Rhodes in the credits and not a plucked string. The credits also list guitar and harp; which of those plays which low line is a judgement. Some quiet chord notes behind the first beat are left out.</p><p>The <b>voicings and picking pattern</b> are from a video guitar lesson (its transcript was supplied directly, so there's no public link). They are that teacher's arrangement, <b>not the record note for note</b>. On C, Em, F, G and Am its first three plucks are notes the record plays there too.</p><p>The <b>3/4 timing</b> is measured: the plucks fall on an even grid at 97 BPM, six to a chord. 72 bars at 97 BPM comes to about <b>2:13</b>, and the track's 2:15 adds a second of silence at each end. The outro fades out; the last bar or two can barely be heard.</p>" }
  ]
},

justlikeawoman: {
  title: "Just Like a Woman",
  artist: "Bob Dylan",
  album: "Blonde on Blonde (1966)",
  bpm: 115,
  capo: 4,
  stepsPerBar: 8,
  beatsPerBar: 4,
  cueKey: "justlikeawoman-cues-v1",
  gridStrings: [[5,"e"],[4,"B"],[3,"G"],[2,"D"],[1,"A"],[0,"E"]],
  facts: [
    ["Sounding key","E major"],
    ["Capo","4th fret &mdash; C shapes"],
    ["Metre","4/4 &mdash; one chord per bar"],
    ["Tempo","115 BPM"],
    ["Pattern","pendulum arpeggio"],
    ["Tuning","Standard"]
  ],
  shapes: {
    C:      { frets:[-1,3,2,0,1,0], fingers:[0,3,2,0,1,0], bass:1, alt:2, sub:"" },
    Csus4:  { frets:[-1,3,3,0,1,0], fingers:[0,3,4,0,1,0], bass:1, alt:2, sub:"add a finger" },
    F:      { frets:[1,3,3,2,1,1], fingers:[1,3,4,2,1,1], bass:0, alt:1, barre:{fret:1,from:0,to:5}, sub:"barre" },
    G:      { frets:[3,2,0,0,0,3], fingers:[2,1,0,0,0,3], bass:0, alt:2, sub:"" },
    G7:     { frets:[3,2,0,0,0,1], fingers:[3,2,0,0,0,1], bass:0, alt:2, sub:"turnaround" },
    Em:     { frets:[0,2,2,0,0,0], fingers:[0,2,3,0,0,0], bass:0, alt:1, sub:"" },
    Dm:     { frets:[-1,-1,0,2,3,1], fingers:[0,0,0,2,3,1], bass:2, alt:3, sub:"" },
    Am:     { frets:[-1,0,2,2,1,0], fingers:[0,0,2,3,1,0], bass:1, alt:2, sub:"" },
    E:      { frets:[0,2,2,1,0,0], fingers:[0,2,3,1,0,0], bass:0, alt:1, sub:"bridge only" }
  },
  sections: [
    { name:"Intro",    chords:"C F G C C F G C" },
    { name:"Verse 1",  chords:"C F G C C F G C F G F G F Em Dm C G7 Am C F G7", lines:[0,4,8,10,12,17] },
    { name:"Chorus 1", chords:"C Em Dm F C Em Dm F C Em Dm F G7 C", lines:[0,4,8,12] },
    { name:"Fill 1",   chords:"F C" },
    { name:"Verse 2",  chords:"C F G C C F G C F G F G F Em Dm C G7 Am C F G7", lines:[0,4,8,10,12,17] },
    { name:"Chorus 2", chords:"C Em Dm F C Em Dm F C Em Dm F G7 C", lines:[0,4,8,12] },
    { name:"Fill 2",   chords:"F C" },
    { name:"Bridge",   chords:"E E C Csus4 C E E F G7 G7", lines:[0,1,2,5,6,7,8,9] },
    { name:"Verse 3",  chords:"C F G C C F G C F G F G F Em Dm C G7 Am C F G7", lines:[0,4,8,10,12,17] },
    { name:"Chorus 3", chords:"C Em Dm F C Em Dm F C Em Dm F G7 C", lines:[0,4,8,12] },
    { name:"Fill 3",   chords:"F C" },
    { name:"Outro",    chords:"C F G C C F G C F G C" }
  ],
  patterns: [
    { name:"Pendulum (second guitar)",
      steps:[{s:2,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"},{s:2,f:"p"},{s:3,f:"i"}],
      desc:"An arpeggio that climbs <b>D&ndash;G&ndash;B&ndash;E</b> and falls back, on the <b>top four strings only</b>. This is the part dylanchords tabs for the record's <b>second guitarist</b>, who plays it in E with no capo; here it's moved onto the capo-4 C shapes. Dylan's own part isn't tabbed there. The thumb stays on the D string and never hunts for a bass note." },
    { name:"Alternating bass",
      steps:[{b:1,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{b:2,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"}],
      desc:"Fuller, for playing it on your own. The thumb takes the chord's <b>root on beat 1</b> and a <b>different bass note on beat 3</b>, so the low end moves while the fingers hold the arpeggio above it. Watch the grid &mdash; the thumb's string changes with every chord." },
    { name:"Sparse (learning)",
      steps:[{s:2,f:"p"},null,{s:4,f:"m"},null,{s:2,f:"p"},null,{s:5,f:"a"},null],
      desc:"Four notes a bar, on the beats. The turnaround at the end of each verse and chorus moves fast &mdash; <b>G7sus4&ndash;G7&ndash;G7sus2&ndash;G7</b> is four changes inside one bar &mdash; so lock the changes with this before adding the full pattern." },
    { name:"Strum",
      steps:[{strum:"d"},null,{strum:"d"},{strum:"u"},null,{strum:"u"},{strum:"d"},{strum:"u"}],
      desc:"<b>D &middot; D U &middot; U D U</b>. Not what the guitar does on the record &mdash; that part is picked &mdash; but the easiest way to get through the song while you're still learning the words." }
  ],
  notes: [
    { cls:"good", h:"Capo 4 is the whole trick",
      body:"<p>The record sounds in <b>E major</b>, which is miserable in open position. With a <b>capo at the 4th fret</b> you play ordinary <b>C shapes</b> and it comes out in E.</p><p>Every chord name here is the <i>shape you hold</i>, not the note that sounds. Hold C, hear E. Hold F, hear A. There is a second guitar on the record playing E, A and B7 shapes with no capo &mdash; that's the same harmony from the other direction.</p>" },
    { h:"Six-line verse, four-line chorus",
      body:"<p>The verse doesn't repeat as squarely as it first sounds. Lines 1 and 2 run <code>C F G C</code>, lines 3 and 4 are just <code>F G</code>, then line 5 walks down <code>F Em Dm C G7</code> and line 6 turns it around through <code>Am C F</code> into a bar of <code>G7</code>.</p><p>The chorus is <b>four</b> lines: three of <code>C Em Dm F</code>, then a fourth that lands on the same <code>G7</code> bar and resolves to <code>C</code>. After every chorus comes a <b>two-bar fill</b> before the next section.</p>" },
    { h:"Bars with a chord on every beat",
      body:"<p>Two bars in this song change chord on every beat, and the chart shows each by its first chord.</p><p><b>The G7 turnaround</b> at the end of each verse and chorus is one bar: <code>G7sus4 &rarr; G7 &rarr; G7sus2 &rarr; G7</code>, one per beat. It's a single shape &mdash; keep the low E at the 3rd fret and the high e at the 1st, and move one finger on the <b>A string</b>: 3, 2, 0, 2.</p><p><b>The fill</b> after each chorus is <code>F C F G</code>, one per beat, then a bar of <code>C</code>. The chart shows it as <code>F C</code>.</p><p>The bridge has the same trick at a slower pace: <code>C &rarr; Csus4 &rarr; C</code> is the C shape with one finger added and lifted on the D string.</p><p><b>About the names:</b> these are the labels dylanchords uses. With the open B and high e ringing, the voicings still contain the major third, so strictly the Csus4 here (<code>x33010</code>) is Cadd4, and the two G7 variants are G11 and G9. They sound right in the song; the names are kept to match the source.</p>" },
    { cls:"warn", h:"Where this came from",
      body:"<p>The <b>chords, capo, verse, chorus, bridge and fill</b> are from Eyolf &Oslash;strem's dylanchords transcription of the Blonde on Blonde version &mdash; the most careful source for Dylan there is. The <b>intro and outro are not</b>: that transcription gives neither, so they're a model built on the verse loop.</p><p>The <b>default picking</b> is the arpeggio dylanchords tabs for the record's <b>second guitarist</b>, moved onto capo-4 shapes. Dylan's own part isn't tabbed there.</p><p>The <b>bar counts are a model</b> &mdash; one chord per bar, with each turnaround and each fill's first bar counted as one bar. That comes to 140 bars, about 4:52 against the track's 4:53, but the outro was set to 11 bars to make that fit, so the match is by construction rather than evidence.</p>" }
  ]
}
,

goaway: {
  title: "Go Away",
  artist: "Strawberry Switchblade",
  album: "b-side of Trees and Flowers (1983); LP Strawberry Switchblade (1985)",
  bpm: 127,
  stepsPerBar: 8,
  beatsPerBar: 4,
  cueKey: "goaway-cues-v1",
  gridStrings: [[5,"e"],[4,"B"],[3,"G"],[2,"D"],[1,"A"],[0,"E"]],
  facts: [
    ["Key","B minor"],
    ["Capo","none &mdash; it's a barre workout"],
    ["Metre","4/4 &mdash; one chord per bar"],
    ["Tempo","127 BPM"],
    ["Feel","jangly eighth notes"],
    ["Tuning","Standard"]
  ],
  shapes: {
    G:     { frets:[3,2,0,0,0,3], fingers:[2,1,0,0,0,3], bass:0, alt:2, sub:"" },
    "F#":  { frets:[2,4,4,3,2,2], fingers:[1,3,4,2,1,1], bass:0, alt:1, barre:{fret:2,from:0,to:5}, sub:"barre" },
    Bm:    { frets:[-1,2,4,4,3,2], fingers:[0,1,3,4,2,1], bass:1, alt:2, barre:{fret:2,from:1,to:5}, sub:"barre" },
    E:     { frets:[0,2,2,1,0,0], fingers:[0,2,3,1,0,0], bass:0, alt:1, sub:"" },
    "F#m": { frets:[2,4,4,2,2,2], fingers:[1,3,4,1,1,1], bass:0, alt:1, barre:{fret:2,from:0,to:5}, sub:"barre" },
    B:     { frets:[-1,2,4,4,4,2], fingers:[0,1,2,3,4,1], bass:1, alt:2, barre:{fret:2,from:1,to:5}, sub:"barre" },
    A:     { frets:[-1,0,2,2,2,0], fingers:[0,0,1,2,3,0], bass:1, alt:2, sub:"" },
    "C#m": { frets:[-1,4,6,6,5,4], fingers:[0,1,3,4,2,1], bass:1, alt:2, barre:{fret:4,from:1,to:5}, sub:"Bm, up 2" }
  },
  sections: [
    { name:"Intro",        chords:"G F# Bm E G F# Bm E" },
    { name:"Verse 1",      chords:"G F# Bm E G F# Bm E F#m", lines:[0,2,4,6,8] },
    { name:"Pre-chorus 1", chords:"B A E F#m B A E", lines:[0,1,3,5] },
    { name:"Verse 2",      chords:"G F# Bm E G F# Bm E F#m", lines:[0,1,2,3,4,6,8] },
    { name:"Pre-chorus 2", chords:"B A E F#m B A C#m", lines:[0,1,3,5] },
    { name:"Chorus 1",     chords:"E Bm E Bm E Bm E", lines:[0,1,3,5] },
    { name:"Bridge",       chords:"G F# Bm E G F# Bm E" },
    { name:"Verse 3",      chords:"G F# Bm E G F# Bm E F#m", lines:[0,2,4,6,8] },
    { name:"Pre-chorus 3", chords:"B A E F#m B A C#m", lines:[0,1,3,5] },
    { name:"Chorus (out)", chords:"E Bm E Bm E Bm E Bm E Bm E Bm E Bm E", lines:[0,1,3,5,7,9,11,13] },
    { name:"Outro",        chords:"G F# Bm E G F# Bm E G" }
  ],
  patterns: [
    { name:"Jangle strum",
      steps:[{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"}],
      desc:"Straight eighth notes, <b>down-up all the way</b>, light and even. This is the janglepop engine &mdash; the 1983 recording is driven by strummed jangle, not picking. Keep the wrist loose; the shimmer comes from never digging in." },
    { name:"Jangle arpeggio",
      steps:[{b:1,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"}],
      desc:"A broken-chord shimmer: bass note, then the fingers circle the top three strings. Not from the record &mdash; an idiomatic way to play it quietly while keeping the eighth-note motion of the strummed original." },
    { name:"Alternating bass",
      steps:[{b:1,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{b:2,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"}],
      desc:"Root on beat 1, alternate bass on beat 3, fingers filling above. Watch the grid &mdash; the thumb's strings change with every chord, and on the barre chords both bass notes sit under the same finger." },
    { name:"Sparse (learning)",
      steps:[{b:1,f:"p"},null,{s:4,f:"m"},null,{b:2,f:"p"},null,{s:5,f:"a"},null],
      desc:"Four notes a bar on the beats. This song changes chords every bar and most of them are barres &mdash; drill the changes with this before adding speed. The G&rarr;F#&rarr;Bm run is the one to get smooth." }
  ],
  notes: [
    { cls:"good", h:"One shape, moved around",
      body:"<p>Five of the eight chords &mdash; <b>F#</b>, <b>F#m</b>, <b>Bm</b>, <b>B</b> and <b>C#m</b> &mdash; are barres from the same family, and <b>C#m</b> is literally the Bm shape slid up two frets.</p><p>The verse is a loop of <code>G F# Bm E</code>: open, barre, barre, open. That descent from G through F# to Bm is the hook of the harmony &mdash; practise those three changes until the barre lands without a gap.</p>" },
    { h:"Most lines start a bar early",
      body:"<p>In the chart this page follows, nearly every verse line after the first begins with a <b>pickup</b>: the words start in the bar before the chord printed over them. The cues here appear at the start of the words, so most of them come up a bar before the chord change.</p><p>Verses 1 and 3 have <b>five</b> lines, including a short one over the <code>F#m</code> at the end. Verse 2 has <b>seven</b> shorter ones. There's only one chorus before the bridge: the song goes verse, pre-chorus, verse, pre-chorus, chorus.</p><p>Also worth noticing: pre-chorus 1 ends <code>A&nbsp;E</code>, but pre-choruses 2 and 3 end <code>A&nbsp;C#m</code>. Same music, different exit.</p>" },
    { h:"Several records",
      body:"<p>The song exists as the <b>1983 b-side</b> of Trees and Flowers &mdash; jangly and guitar-driven, the one worth playing along with &mdash; and as later synthpop versions, which run 2:49, 2:59 and 3:09. Every chord chart found is of the <b>1985 studio version</b>; none covers the 1983 recording, so treat \"same chords\" as likely rather than checked.</p><p>Timing here is modelled on the album cut (127 BPM, 3:09).</p>" },
    { cls:"warn", h:"Where this came from",
      body:"<p>The <b>chords, section order and line positions</b> follow a published chord chart of the 1985 studio version (Ultimate Guitar #3694163), and the core <code>G F# Bm E</code> loop is corroborated by independent audio chord-detection. A second chart that looked like extra corroboration turned out to be a copy of the first, so that's two independent sources, not three.</p><p>The cue positions are <b>adjusted for pickups</b>, which depends on how the chart lines chords up over the words. That alignment is loose, so treat individual cues as approximate.</p><p>The <b>bar counts are a model</b> &mdash; one chord per bar, with the intro and the bridge each played twice where the chart writes them once, as the audio chord-detection shows. That's 95 bars, about 2:59 against the album's 3:09, so something is probably still missing, most likely a repeat.</p><p><b>No reliable source documents the right hand.</b> The only rhythm-notated tab is an unvetted user upload. The 1983 record is strummed jangle; the strum pattern is closest to it, and the picking patterns are idiomatic alternatives, not transcriptions.</p>" }
  ]
}

,

myfavouritegame: {
  title: "My Favourite Game",
  artist: "The Cardigans",
  album: "Gran Turismo (1998)",
  bpm: 143,
  stepsPerBar: 8,
  beatsPerBar: 4,
  capo: 1,
  cueKey: "myfavouritegame-cues-v1",
  gridStrings: [[5,"e"],[4,"B"],[3,"G"],[2,"D"],[1,"A"],[0,"E"]],
  facts: [
    ["Sounding key","C minor"],
    ["Capo","1st fret &mdash; Bm shapes"],
    ["Metre","4/4 &mdash; one chord per bar"],
    ["Tempo","143 BPM"],
    ["Feel","driving eighth notes"],
    ["Tuning","Standard"]
  ],
  shapes: {
    Bm:    { frets:[-1,2,4,4,3,2], fingers:[0,1,3,4,2,1], bass:1, alt:2, barre:{fret:2,from:1,to:5}, sub:"barre" },
    A:     { frets:[-1,0,2,2,2,0], fingers:[0,0,1,2,3,0], bass:1, alt:2, sub:"" },
    E:     { frets:[0,2,2,1,0,0], fingers:[0,2,3,1,0,0], bass:0, alt:1, sub:"" },
    G:     { frets:[3,2,0,0,0,3], fingers:[2,1,0,0,0,3], bass:0, alt:2, sub:"" },
    "F#":  { frets:[2,4,4,3,2,2], fingers:[1,3,4,2,1,1], bass:0, alt:1, barre:{fret:2,from:0,to:5}, sub:"barre" },
    "F#5": { frets:[2,4,4,-1,-1,-1], fingers:[1,3,4,0,0,0], bass:0, alt:1, sub:"power chord" },
    "F#7": { frets:[2,4,2,3,2,2], fingers:[1,3,1,2,1,1], bass:0, alt:1, barre:{fret:2,from:0,to:5}, sub:"barre" },
    Cmaj7: { frets:[-1,3,2,0,0,0], fingers:[0,3,2,0,0,0], bass:1, alt:2, sub:"open" }
  },
  sections: [
    { name:"Intro",     chords:"Bm G E A F#7 Bm A E G Bm A E G" },
    { name:"Verse 1",   chords:"Bm A E G Bm A E G Bm A E G", lines:[0,2,4,6] },
    { name:"Verse 2",   chords:"Bm A E G Bm A E G", lines:[0,2,4,6] },
    { name:"Chorus 1",  chords:"Bm G A F#5 Bm G A F#5 Bm G E A F#", lines:[0,4,8,10] },
    { name:"Interlude", chords:"Bm A E G Bm A E G" },
    { name:"Verse 3",   chords:"Bm A E G Bm A E G Bm A E G", lines:[0,2,4,6] },
    { name:"Verse 4",   chords:"Bm A E G Bm A E G", lines:[0,2,4,6] },
    { name:"Chorus 2",  chords:"Bm G A F#5 Bm G A F#5 Bm G A F#5 Bm G A F#5 Bm G E A F# F#", lines:[0,4,8,12,16,18] },
    { name:"Link",      chords:"Bm A E G" },
    { name:"Bridge",    chords:"Bm Cmaj7 Bm Cmaj7 Bm Cmaj7 Bm Cmaj7 Bm Cmaj7 Bm Cmaj7 Bm G E A F#", lines:[0,4,8,12,14] },
    { name:"Outro",     chords:"Bm A E G Bm A E G E G E G" }
  ],
  patterns: [
    { name:"Eighth-note drive (per Songsterr)",
      steps:[{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"},{strum:"d"},{strum:"u"}],
      desc:"<b>Down-up on every eighth, all bar long.</b> This is how the Songsterr transcription notates the rhythm guitar: it never breaks the eighth-note grid from the first bar to the last. That is one transcriber's reading &mdash; two other charts show some intro and chorus chords simply left to ring. In that transcription a shifting handful of the <i>upstrokes</i> are <b>ghosted</b>: the fretting hand relaxes just enough to deaden them, so they land as a click rather than a chord. Which ones changes bar to bar, so don't drill a fixed map &mdash; keep the arm swinging evenly and let the left hand decide how much rings." },
    { name:"Bridge quarters (per Songsterr)",
      steps:[{strum:"d"},null,{strum:"d"},null,{strum:"d"},null,{strum:"d"},null],
      desc:"<b>Four downstrokes, one per beat.</b> From the same transcription, and not confirmed by any other source: the bridge drops out of eighths into plain quarter-note chords, which is what makes it feel like the song has pulled over. Doubles as the learning pattern &mdash; the changes here come every bar at 143 BPM, so lock them with this before putting the eighths back." },
    { name:"Alternating bass (idiomatic)",
      steps:[{b:1,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{b:2,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"}],
      desc:"Root on beat 1, fifth on beat 3, fingers filling above. <b>Not on the record</b> &mdash; this is an electric rock track and nobody fingerpicks it. It's here for playing the song unplugged on your own. Watch the grid: the thumb's string moves between the low E and the A depending on the chord." },
    { name:"Arpeggio (idiomatic)",
      steps:[{b:1,f:"p"},{s:3,f:"i"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:5,f:"a"},{s:4,f:"m"},{s:3,f:"i"}],
      desc:"Bass note, then the fingers circle the top three strings, keeping the eighth-note motion of the strummed original. <b>Also not on the record</b> &mdash; an idiomatic way to practise the changes quietly. On <b>F#5</b> there is no top end to circle, so it folds down onto the three strings that shape actually has." }
  ],
  notes: [
    { cls:"good", h:"Two loops, and that's nearly the whole song",
      body:"<p>Almost everything here is built from two four-bar loops. The verse is <code>Bm A E G</code>. The chorus is <code>Bm G A F#5</code> &mdash; the same chords in a different order, with the F# as a power chord.</p><p>The <b>bridge</b> is where it leaves home: it rocks between <code>Bm</code> and <code>Cmaj7</code> a bar at a time, then a last <code>Bm G</code> and the <code>E A F#</code> lead-back. Cmaj7 is the one chord in the song that isn't in the key, and it's what makes the bridge feel suspended.</p><p>Only three shapes are full barres: Bm, F# and F#7 (the intro's version of F#). A, E, G and Cmaj7 are open chords. Get the <code>Bm&rarr;A</code> change clean and the rest follows.</p>" },
    { h:"Capo 1: what you hold isn't what you hear",
      body:"<p>The record sounds in <b>C minor</b>. Played open that means Cm, Bb, F, Ab and G &mdash; barres all the way down. Put a <b>capo at the 1st fret</b> and the same music comes out of ordinary shapes.</p><p>Every chord name on this page is the <b>shape you hold</b>, not the note that sounds:</p><ul><li>Hold <b>Bm</b>, hear <b>Cm</b> &mdash; the home chord</li><li>Hold <b>A</b>, hear <b>Bb</b></li><li>Hold <b>E</b>, hear <b>F</b></li><li>Hold <b>G</b>, hear <b>Ab</b></li><li>Hold <b>F#</b>, hear <b>G</b> &mdash; the dominant</li><li>Hold <b>Cmaj7</b>, hear <b>Dbmaj7</b> &mdash; the bridge's outside chord</li></ul><p>The <b>E</b> shape is the interesting one in the loops: a major IV chord in a minor key, which is where a lot of the song's lift comes from.</p>" },
    { h:"The push, and what the grid can't show",
      body:"<p>A few things the one-chord-per-bar grid flattens out.</p><p><b>Almost every chord arrives early.</b> On the record the next chord is struck on the <i>and of beat 4</i>, an eighth note before its bar. That anticipation is most of what makes the track drive. The grid changes chord on the downbeat; you should change a hair before it.</p><p><b>The fourth bar of each loop has two chords.</b> In the verse, the <code>G</code> holds for about half the bar and then moves to <code>A</code> &mdash; sounding Ab walking up through Bb back to Cm. In the chorus, the <code>F#5</code> holds two beats and then moves to <code>A</code> on beat 3. This page names each bar by its downbeat chord, which is what the published chord charts do too, but if you want it to sound right, make that second change halfway through.</p><p><b>Some chorus bars sit over a held bass note.</b> Under several of the <code>G</code> and <code>A</code> bars the bass stays on its low note, so on the record they sound as A&flat;/C and B&flat;/C rather than plain chords. The shapes you hold don't change.</p><p>One more: the <b>last four bars of Verse 1 and Verse 3 are the instrumental riff</b>, not sung. That's why the cue slots stop before those sections end.</p>" },
    { cls:"warn", h:"Where this came from",
      body:"<p>The <b>chords, capo, section order and bar count</b> are read off the Songsterr transcription of the album version, one bar at a time from the Rhythm part (electric guitar, clean, capo 1) &mdash; only which chord sounds in each bar, not the tab. The main shapes (<b>Bm A E G F#</b> at capo 1) match an independent published chord chart.</p><p>Two places were corrected using the bass and organ parts of the same transcription, and each is backed by a published chart: the bridge's <code>Cmaj7</code> bars, where the bass moves to Db, and the last four outro bars, which cycle <code>E G</code>. The intro's F# is <code>F#7</code> in the organ and in one chart. The other F# bars carry the same 7th in the organ, but the guitar plays a plain F#, so they're left as F#.</p><p>The <b>tempo is 143 BPM</b>: four sources say 143, and only the transcription's own tempo marking says 144. At 143, the 129 bars come to 3:36, against the track's 3:37&ndash;3:38.</p><p>The <b>cue slots</b> follow two published chord charts that print the vocal lines against the chords: a line every two bars in the verses, one per four-bar loop in the choruses and bridge, 31 in all. The charts disagree only at the end of the second chorus, where one splits a line in two; this page follows the split.</p><p>The <b>strumming</b> comes from the Songsterr transcription alone: unbroken eighth notes with some upstrokes muted, and quarter notes in the bridge. No other source confirms that detail, and two charts show some intro and chorus chords simply left to ring. There's no fingerpicking on this record; the alternating-bass and arpeggio patterns are idiomatic alternatives for practising.</p>" }
  ]
}

,

thischarmingman: {
  title: "This Charming Man",
  artist: "The Smiths",
  album: "single, Rough Trade (1983)",
  bpm: 104,
  capo: 2,
  stepsPerBar: 16,
  beatsPerBar: 4,
  cueKey: "thischarmingman-cues-v1",
  gridStrings: [[5,"e"],[4,"B"],[3,"G"],[2,"D"],[1,"A"],[0,"E"]],
  facts: [
    ["Sounding key","A major"],
    ["Capo","2nd fret &mdash; Marr's own G-shape fingering"],
    ["Metre","4/4 &mdash; many bars split in half"],
    ["Tempo","104 BPM"],
    ["Feel","sixteenth-note riff"],
    ["Tuning","Standard (Marr tuned up to F#); the record is about 40 cents flat"]
  ],
  shapes: {
    G:       { frets:[3,2,0,0,3,3],   fingers:[2,1,0,0,3,4], bass:0, sub:"sounds A" },
    A7sus2:  { frets:[-1,0,2,0,0,0],  fingers:[0,0,1,0,0,0], bass:1, sub:"sounds B7sus2" },
    C:       { frets:[-1,3,2,0,1,0],  fingers:[0,3,2,0,1,0], bass:1, sub:"sounds D" },
    Cadd9:   { frets:[-1,3,2,0,3,0],  fingers:[0,2,1,0,3,0], bass:1, sub:"sounds Dadd9" },
    Bm7:     { frets:[-1,2,0,2,0,2],  fingers:[0,1,0,2,0,3], bass:1, sub:"sounds C#m7" },
    D:       { frets:[-1,-1,0,2,3,2], fingers:[0,0,0,1,3,2], bass:2, sub:"sounds E" },
    Em:      { frets:[0,2,2,0,0,0],   fingers:[0,2,3,0,0,0], bass:0, sub:"sounds F#m" },
    A:       { frets:[-1,0,2,2,2,0],  fingers:[0,0,1,2,3,0], bass:1, sub:"sounds B" },
    A7:      { frets:[-1,0,2,0,2,0],  fingers:[0,0,2,0,3,0], bass:1, sub:"sounds B7" }
  },
  /* Marr's lead part, one bar per entry, sixteen steps a bar. Frets count
     from the capo. See parseRiffBar() in app.js for the notation. */
  riffs: {
    i1:  "r . G12+B12 G12+B12 r G11+B10 . G11+B10 r G12+B13 . D12x G12+B12 . G11+B10 .",
    i2:  "G11+B10 G12s+B12s G12 e0 r e10 . e10~ . G7~ . B7~ e7~ . B10 .",
    i3:  "G9 . G9~ B8~ . G9~ . e7 r e0~ . G9~ B8 . B10 .",
    i4:  "G9 . G9~ B8~ . G9~ . e0~ . G11i~+B10i~ . G11~ e0~ . B10 .",
    i5:  "G11 G12s . G12+B12 r G11+B10 . G11+B10 r G12+B13 . D12x G12+B12 . G11+B10 .",
    i6:  "G11+B10 G12s~+B12s~ G12 e0 r e10 . e10 r . . . . . . .",
    v0:  "G9 . G9~ B8~ . G9~ . e0~ . G11i~+B10i~ . G11~ e0~ . B0 .",
    v1:  "G4i~ . B3~ . G0 . G0~ B3~ r B3~ G0~ . e0~ . B3 .",
    v2:  "G4i~ . B3~ . G0 . G0 B7 r B7~ G7~ . e0~ . B7 .",
    c1:  "D10~ . G9~ . B8~ . G9 . D9~ . G7~ . B7~ . G7 .",
    c2:  "D14i~ . G12~ . B12 . B0 . A12~ . D11~ . G12~ . B12 .",
    c3:  "D10~ . G9~ . B8~ . e10 . A12~ . D11~ . G12~ . e12 .",
    c4:  "E0~ . A7~+D9~+G7~+B8~ . A7~+D7~+G7~+B7~ A7+D7+G7+B7 A7x+D7x+G7x+B7x A7+D9+G7+B8 r A7+D9+G7+B8 A7o+D9o+G7o+B8o A3+D5+G4+B5 A3+D5+G4+B5 . A5i+D7i+G6i+B7i .",
    c5:  "E0~ . A7~+D9~+G7~+B8~ A7~+D9~+G7~+B8~ A7~+D7~+G7~+B7~ A7~+D7~+G7~+B7~ A7~+D7~+G7~+B7~ A7~+D9~+G7~+B8~ A7o+D9o+G7o+B8o r . . r . . .",
    c6:  "E0~ . A7~+D9~+G7~+B8~ A7~+D9~+G7~+B8~ A7~+D7~+G7~+B7~ A7+D7+G7+B7 A7x+D7x+G7x+B7x A7+D9+G7+B8 r A7+D9+G7+B8 A7o+D9o+G7o+B8o A3+D5+G4+B5 A3+D5+G4+B5 . A5i+D7i+G6i+B7i .",
    c7:  "E0~ . A7~+D9~+G7~+B8~ A7~+D9~+G7~+B8~ A7+D7+G7+B7 A7x+D7x+G7x+B7x A7x+D7x+G7x+B7x A7+D9+G7+B8 r A7+D9+G7+B8 A7o+D9o+G7o+B8o A3+D5+G4+B5 A3+D5+G4+B5 . A5i+D7i+G6i+B7i .",
    c8:  "E0~ . A7~+D9~+G7~+B8~ A7~+D9~+G7~+B8~ A7~+D7~+G7~+B7~ A7~+D7~+G7~+B7~ A7~+D7~+G7~+B7~ A7+D9+G7+B8 r A7+D9+G7+B8 A7o+D9o+G7o+B8o A3x+D5x+G4x+B5x A3+D5+G4+B5 . A5i+D7i+G6i+B7i ."
  },
  sections: [
    { name:"Intro", chords:"G G A7sus2 C,Bm7 G G",
      riff:"i1 i2 i3 i4 i5 i6", lines:[5] },
    { name:"Verse 1", chords:"A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7",
      riff:"i3 v0 v1 v2 i3 v0 v1 v2 i3 v0 v1 v2 i3 v0 v1 v2 i3 v0 v1 v2 i3 v0", lines:[0,2,5,7,8,9,13,14,17,21] },
    { name:"Chorus 1", chords:"Cadd9,Bm7 Em,A Cadd9,A7 Em Cadd9,Bm7 Em,A Cadd9,A7 Em Em",
      riff:"c1 c2 c3 c4 c1 c2 c3 c4 c5", lines:[0,1,3,5,8] },
    { name:"Verse 2", chords:"G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7 G G,D A7sus2 C,Bm7",
      riff:"v1 v2 i3 v0 v1 v2 i3 v0 v1 v2 i3 v0 v1 v2 i3 v0", lines:[0,3,7,9,10,11,13,14,15] },
    { name:"Chorus 2", chords:"Cadd9,Bm7 Em,A Cadd9,A7 Em Cadd9,Bm7 Em,A Cadd9,A7 Em Cadd9,Bm7 Em,A Cadd9,A7 Em",
      riff:"c1 c2 c3 c6 c1 c2 c3 c7 c1 c2 c3 c6", lines:[0,1,3,5,7,9,10] },
    { name:"Outro", chords:"Cadd9,Bm7 Em,A Cadd9,A7 Em Em",
      riff:"c1 c2 c3 c8 c5" }
  ],
  patterns: [
    { name:"Marr's riff, note for note", riff:true,
      desc:"<b>The lead guitar, note for note</b>, from the Lead Guitar part of the Songsterr transcription, corrected against the record's own guitars. Each number in the grid is a fret on that string, counted from the capo; <b>x</b> is a dead, muted note. The riff moves on sixteenth notes, so there are sixteen steps to the bar. Two bars of the verse loop sit high on the neck and two drop down to open strings, and the chorus walks down from the D string before a strummed chord at the 7th fret closes each four bars.<br><b>Slides</b>: <b>/12</b> (dashed) means don't pluck &mdash; slide the finger already on that string up to the 12th fret and let the slide sound the note, as in intro bars 2, 5 and 6. <b>&#8599;4</b> means pluck a fret or two below and slide up into the 4th, as at the top of every open-string bar of the verse and on the 14th fret in the second bar of the chorus. <b>7&#8600;</b> (dashed) means slide the held chord down the neck as it dies: at the two stops, and in the strummed bar that closes each chorus line. There the hand slides from the 7th-fret chord down to the 3rd to 5th frets, strikes that chord twice, then slides it up two frets." },
    { name:"Acoustic: bass and strum (per Songsterr)",
      steps:[{b:1,f:"p"},null,{strum:"d"},null,{b:1,f:"p"},null,{strum:"d"},null,{b:1,f:"p"},null,{strum:"d"},null,{b:1,f:"p"},null,{strum:"d"},null],
      desc:"<b>Bass note on the beat, chord on the &ldquo;and&rdquo;</b>. This is what the transcription's acoustic guitar plays through the verses, and a good way to play along without the riff. In the chorus that part just strikes each chord as it arrives &mdash; the next pattern." },
    { name:"Chords on the changes (per Songsterr)",
      steps:[{strum:"d"},null,null,null,null,null,null,null,{strum:"d"},null,null,null,null,null,null,null],
      desc:"<b>One strum per chord</b>, on beats 1 and 3, which is how the transcription's rhythm and acoustic guitars play the chorus. Also the learning pattern: in the chorus the chord changes every two beats, so get <code>Cadd9 &rarr; Bm7 &rarr; Em &rarr; A</code> clean with this first." }
  ],
  notes: [
    { cls:"good", h:"Capo 2 is Marr's tuning, in standard tuning",
      body:"<p>Johnny Marr recorded this tuned up: &ldquo;I'm tuned up to F# and I finger it in G, so it comes out in A.&rdquo; A <b>capo at the 2nd fret</b> raises every string by the same whole step, so you can keep standard tuning, use Marr's own fingering and match the record's pitch.</p><p>Every fret number on this page counts from the capo. The riff opens on the <b>G and B strings, both at the 12th fret</b>, twelve frets above the capo. Set the capo to <b>None</b> to play the same fingering a whole step lower, in G.</p><p><b>The record is about 40 cents flat</b>, close to halfway down to the next semitone, so a guitar in normal tuning clashes with it. To play along with the record, set your tuner's reference to <b>A = 430 Hz</b> instead of 440, then tune as usual.</p>" },
    { h:"What you hold, and what you hear",
      body:"<p>The chord names are the <b>shapes you hold</b>. At capo 2 each one sounds a whole step higher:</p><ul><li><b>A7sus2</b> <code>x02000</code> sounds <b>B7sus2</b>. Chord charts call it Bm7, but Marr's voicing has no third.</li><li><b>C</b> sounds <b>D</b>, <b>G</b> sounds <b>A</b> (home)</li><li><b>Cadd9</b> sounds <b>Dadd9</b>, <b>Bm7</b> sounds <b>C#m7</b>, <b>D</b> sounds <b>E</b></li><li><b>Em</b> sounds <b>F#m</b>, <b>A</b> sounds <b>B</b>, <b>A7</b> sounds <b>B7</b></li></ul><p>The verse is a four-bar loop, <code>A7sus2 | C Bm7 | G | G D</code>. In the chorus the chord changes <b>every half bar</b>, <code>Cadd9 Bm7 | Em A | Cadd9 A7 | Em</code>. A chip showing two chords means change on beat 3.</p><p>Two things the chips simplify. In the verse, only the root and fifth of that <code>Bm7</code> can be heard, so a plain <code>Bm</code> is just as right. And the chorus's closing <code>Em</code> bar really moves at the end: to a <code>C</code> chord just before beat 4, then up to a <code>D</code> on the &ldquo;and&rdquo; of 4. Those are the two chords the riff slides between.</p>" },
    { h:"Where everything sits",
      body:"<p>The <b>intro</b> is six bars. Bars 1 and 2 are the riff alone, with no rhythm guitar; the grid names them <code>G</code> because that's the harmony the riff implies. The singing starts with a pickup in bar 6.</p><p>The <b>first chorus ends on a stop</b>: half a bar of <code>Em</code>, then silence before the second verse comes in. The riff plays that gap; with a chord pattern, leave it yourself. The second chorus runs three times round, and the outro is one more loop, ending on the same stop.</p><p>The second verse is the first verse's loop started halfway: it begins on the two <code>G</code> bars.</p>" },
    { cls:"warn", h:"Where this came from",
      body:"<p>The starting point was the <b>Songsterr transcription</b> of the single: its Lead Guitar part for the riff, its Rhythm and Acoustic parts for the chords, its section markers, and the timing of its vocal part for the cue slots. Its lyric text was not used.</p><p>It has since been <b>checked against the record's own guitars</b>, separated from the single. At <b>104 BPM</b> the 70 bars come to 2:41, and they line up from first note to last. In a blind test, all 62 bars outside the strummed ones matched the riff this page puts there better than any other bar of the riff.</p><p><b>What the record changed:</b> the open G in the first low verse bar comes a step earlier; the verse's second bar ends on an open B, not the 11th-fret pair; intro bar 4 ends on the B string alone; bar 6 stops dead, with no muted strum; the chorus's 14th-fret note is slid into; and the strummed bars slide down and back up where the transcription had rests. In the chords, <code>Bm7</code> replaces <code>Bm/D</code>, and arrives on beat 3 of the verse's second bar.</p><p><b>What's less certain:</b> the <code>D</code> in the verse's fourth bar is this page's own reading of the bass and the riff; published charts stay on <code>G</code>. Muted strums are too quiet to confirm. The recording gives pitches, not strings, so fingerings are still the transcriber's. The acoustic strumming pattern and the cue slots weren't checked. The record layers roughly fifteen guitar tracks, and this page plays one at a time.</p>" }
  ]
}

};
