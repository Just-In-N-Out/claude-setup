# Sound for video 003: new effects, music, cue sheet
First `_common-003.md`, `_common-marc.md`, then `kit/sound/README.md` and the Sound section and picture table of `videos/003-height/script.md`. Load `engineering-best-practices` and `test-driven-development`; read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. You own `kit/sound/` and `videos/003-height/audio/cues.json` and `music.wav`.
- Add to `sfx.py`, with the tests every effect has: cardboard knock, cardboard creak and long groan, ratchet click, paper run and leaf, marker squeak, pencil stroke, tin pop, dry knee crack, hollow bonk, chain rattle, bowling ball rolling into the gutter with its
  clunk, a small wordless cheer, neon hum, phone laid on cardboard. Only CC0 or own-made material, licences noted. The bonk is the main joke: short, hollow, funny. The first knock must be heard on a phone speaker (002's first thud was lost there: 8.7 dB too low).
- Music: lofi for the events of 003, with the script's turning point and pauses, silent before the bonk, ending that runs into the beginning.
- `cues.json` for all events (positions left and right are guesses until the director sets them) and a trial mix, not saved in the project. `mix.py` additionally lists words that start more than 0.15 s before their first voiced moment.
- 002's own cue sheet and mix must still work unchanged afterwards.
Aim for 45 minutes. Report: what exists, measurements, what is weak (nobody can listen), `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
