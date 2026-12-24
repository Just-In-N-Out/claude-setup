# Picture tools: Marc's helpers for realistic, one-shot videos
First read `_common-marc.md` next to this file. Load the skills `engineering-best-practices` and `test-driven-development`, and read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. You own `kit/pic/` only. A writer is making the script now; a scene builder will use your
tools in about an hour. Start from `videos/001-igloo/anim/kit.py`, `motion.py`, `server.py`, `job.sh`, `check_hits.py`.
Build, small and well tested, what Marc's sections 2, 7, 8, 9 and 12 ask for:
- **model.py:** rounded box, turned shape, tube along a path, extruded outline, smooth body (blended blobs to one clean mesh, for a character), text, cut-open versions with the strong red
  cut face, area lights. **mats.py:** realistic materials with small bumps, uneven shine, colour changes, dirt in corners: screen glass, painted metal, wood, cloth, stone, wet earth,
  grass, bone or plastic, skin-free hoodie cotton, glowing screen that shows a picture we draw.
- **motion.py:** keys that never overshoot by accident, ease, hop, wobble that dies down, bump, falling with gravity. **camera.py:** Marc's table (time, target, picture height, angle,
  lens) to one smooth path, with his limits (0.12 s between rows, 40 degrees a second, no flying through things) checked.
- **check.py:** every row of the table in section 9 by calculation, about every 0.25 s, in about a minute, with a plain pass/fail list. Prove each check can fail with one broken example.
- **render.sh / queue:** Cycles on the graphics card through Blender for Windows (see `CLAUDE.md`), 1080x1920, 20 samples, 6 bounces, adaptive sampling, denoising on the card, motion blur,
  film-like colour, 24 fps. JPEG at 95 or better, finished pictures are skipped, a cut-off last picture is thrown away, one render at a time behind a lock, computer kept awake
  while it runs. **Order: every 48th frame first, then the gaps, so faults show in the first minutes of the one real render.** Test OptiX against CUDA on Windows, keep the faster.
Marc's "no test renders" is about videos. To prove your tools you may render one small sample sheet of the materials and one character blob, look at it yourself, and fix what looks
cheap or flat. Measure seconds a frame at full size with a few rounded objects, and say so. Write `kit/pic/README.md`: one page, how to use each part, with a ten-line example.
Up to 6 GB of memory; one Blender at a time; stop it when you finish. Aim for about 50 minutes.
