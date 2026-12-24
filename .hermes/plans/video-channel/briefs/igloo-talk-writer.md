# Writer brief: the igloo as a conversation (guy and girl)

Role: script writer and voice maker. Words, voices and a shot plan; no pictures. Project `/home/justin/video-channel`. Read its `CLAUDE.md`,
`docs/VIRAL-LOGIC.md` sections 4 to 7, `docs/viral-study/notes-F*.md` (hooks), `videos/001-igloo/script.md` (facts and sources), `script-v3/A.md`, `B.md`
and `compare.md`, and look at a few frames of `videos/001-igloo/out/final-5.mp4`.
Justin (2026-12-23), after calling the old script "not smooth" and asking us to build scripts like the viral ones: "make a video but the guy is talking
to a girl". So: the same igloo story, told as two adults talking while they build it. Another agent is making the two characters at the same time.
## The conversation
- Two adult friends out on the snow, evening coming. He knows how to build it; she says what the viewer is thinking and finds the hole in each plan. Each
  problem comes from her question or happens to them on screen, and his fix causes the next one. Warm, quick, a little funny, equals: she is sharp, not
  clueless, and at least one fix is her idea. Nothing sexual, no dating clichés, no jokes about Inuit people or accents. They are visitors, not Inuit.
- It must sound like people really talking: contractions, reactions, one of them finishing the other's thought. But smooth: every line answers the one
  before it, and a listener with closed eyes can follow. No lecture (no turn over about 25 words), no string of one-word lines, no clever line that needs a
  second thought. Someone who joins at any point knows within one turn what is being fixed.
- Keep what makes the viral ones work: the trouble is on screen inside the first 2 seconds, 4 problems (use those of script-v3 A unless you can say why
  not), each with a real win before it breaks, joined by so / but / now / that's why. Name the igloo and credit Inuit builders near the end, with
  respect, plus the two-hours fact. The last line stops cleanly and can lead back into the first one.
- 65 to 80 s finished, never under 62. Facts: only claims `script.md` already sources. Simple words.
- Write three different openings (first 8 s) first, pick one, keep the other two in the file.
## The voices (Kokoro, already installed; start from `script-v3/voice.py`)
- He: `am_fenrir` or `am_michael`, she: `af_heart` or another `af_` voice. They must be easy to tell apart with eyes closed; compare pitch and tone by
  measurement and make a second pairing of the first 20 s as an alternative.
- Kokoro is flat on single short lines. Try several takes per turn (speed 0.88 to 1.05, punctuation, a line spoken together with its neighbour and then
  cut), and keep the take with lively pitch movement and a rising end on real questions. Check by pitch curve, and by a decoded transcript that every word is
  there. Turn changes: 0.08 to 0.25 s, sometimes a tiny overlap, a longer beat only for a joke or a collapse. Share of silence under about 20%.
- Even loudness between the two, -16 LUFS in all, no music. A slight left/right placing (15% at most), still fine on one phone speaker.
## Files, only in `videos/001-igloo/talk/`
- `script.md`: the final conversation, one row per turn (time, who, words, what is seen, who is on screen talking, feeling, gesture), the openings, the
  problem chain with "caused by", sources by pointing to `script.md` rows, and a **shot plan**: 14 to 20 shots, mixing close two-shots with moving mouths
  (at least the opening, two in the middle and the ending) with the big building moments over which the voices go on. Say per shot which old shot or model
  can be reused (`SHOTS.md`, `anim/timeline2.py`).
- `audio/voice.wav` (48 kHz) and `audio/voice-alt-20s.wav`.
- `audio/lines.json`: `[{"id":1,"who":"guy"|"girl","text":"...","a":sec,"b":sec,"mood":"...","words":[{"w":"...","a":sec,"b":sec}]}]`
- `audio/mouth.json`: `{"fps":30,"n":frames,"guy":[0..1],"girl":[0..1]}`: how far each mouth is open per frame, from that speaker's own loudness and
  vowels, closed on m/b/p and in pauses, smoothed enough not to flicker. The character agent reads exactly these two files.
Write `lines.json`, `mouth.json` and `voice.wav` as soon as a first good version exists, then improve; write each to a temporary name and move it in place.
## Limits
Install nothing, no uploads, no accounts, no Blender or graphics card, do not name or open the project's private folder. Other work runs on this PC: under
3 GB, at most 2 processes. Change nothing outside `talk/` (`script.md`, `audio/` there). Aim for 20 minutes.
Final message: the full conversation, seconds, words, share of silence, voices and pitch of each, file paths, what you could not judge (nobody has
listened), `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
