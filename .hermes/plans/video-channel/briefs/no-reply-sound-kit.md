# Sound tools: music, effects, mix, captions, finisher
First read `_common-marc.md` next to this file. Load the skills `engineering-best-practices` and `test-driven-development`, and read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. You own `kit/sound/` only. A writer is making the script and voice now (they will appear in
`videos/002-no-reply/audio/`: `voice.wav`, `words.json` = `[{"w","a","b","s"}]`, `events.json` = `{"name":{"t","word","what"}}`). Start from `videos/001-igloo/audio/v2/` (`mix.py`, `clean.py`), its
samples and `licences.md`, and `videos/001-igloo/anim/captions.py`, `assemble.sh`.
Build what Marc's sections 10, 11 and 13 ask for:
- **music.py:** original music made in code with real-sounding drums, bass, chords and melody, any length, that starts at once, changes at a named turning point, pauses for the main joke and
  runs back into its beginning. First styles: noir (upright bass, brushes, a lonely muted lead) and lofi. No thin beeping. Check level per band, no clicks, no clipping, and that the loop seam is silent.
- **sfx.py:** effects by name from our licensed samples or made in code, with small changes each time: phone buzz on wood, typing ticks, message sent, message not delivered, shovel into earth,
  earth landing, stone thud, night wind, crickets, distant owl, cloth, footsteps on grass, slide, small bell. Each with a natural tail and its own room.
- **mix.py:** reads the event list, places effects left and right with the picture, voice always on top, music about 13 dB below it and ducked gently, rumble cut, -14 LUFS, peaks at or below
  -1 dB; measures the result and reports gaps, clicks and bad values. Effects must be hearable on a phone speaker (energy between 450 and 6000 Hz).
- **captions.py:** 2 to 4 words, bold white capitals, thick dark outline, key word amber, centred at about 74% of the height, never two lines wide of the safe area; also writes an .srt.
- **finish.sh:** joins frames, sound and captions at 24 fps, right colours (see `CLAUDE.md`), refuses when a frame is missing, then measures length, size, loudness, black and frozen parts.
Tests for the parts that can break quietly. If the voice is there before you finish, also make `videos/002-no-reply/audio/music.wav` in the style the script names.
Nobody can listen: say so, and give the measurements. `kit/sound/README.md`: one page. Aim for about 45 minutes.
