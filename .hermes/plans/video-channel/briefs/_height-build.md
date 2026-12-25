# Shared rules for the part builders and the director of video 003 "height"
Read in this order: `_common-003.md`, `_common-marc.md`, `/home/justin/video-channel/marcskill.md` sections 7 to 9 and 19, `/home/justin/video-channel/CLAUDE.md`, `videos/003-height/script.md` (the picture table is the order: follow it
line by line), `videos/003-height/audio/events.json` and `words.json`, `kit/pic/README.md`. Then `_no-reply-build.md`: its rules on kit, names, calculation instead of test renders, detail, cost and commands hold here too,
with `videos/003-height/scene/` as the folder. Load `engineering-best-practices` and `python-debugger`; read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
- **Reuse 002:** copy (never edit) what fits from `videos/002-no-reply/scene/` (`cast_body.py`, `cast_rig.py`, `cast_move.py` helpers, `draw_cast.py`, `set_parts.py`, `set_cart.py` for lamps and awning, `test_*.py`). Its `out/CHANGES.md` lists what
  had to be repaired after the first real pictures: build those repairs in from the start.
- Lessons of 002 that apply to all: set 1080x1920 inside `build()`; print each lamp's world place and direction before raising its power; a measuring script prints each module's `__file__` and stops if it is not the real folder;
  on-screen text above 68% of the picture height, large enough to read once, never covered by fingers, body or props while the voice names it; no pale dots in ground or cardboard; no hard black shadow of one person or falling thing
  that looks like an object; nothing hides the thing the voice names.
- The room shrinks by one number (`L.lid_z(t)` and the walls from it) that also drives the lid, the notebook on his head, his knees and the ratchet. The marks on the feed, the lid and his pose must tell the same story in every picture.
- The PC lost power twice this week: save often, keep nothing you need only in `/tmp`, write to a temporary name and move it in place.
