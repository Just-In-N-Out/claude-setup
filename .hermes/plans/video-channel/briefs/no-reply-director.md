# Director: one film out of the parts (steps 7 to 12 of Marc's order)
First `_no-reply-build.md` beside this file and everything it names, then `kit/sound/README.md`. You own `scene/scene.py`, `audio/cues.json`, `audio/mix.wav`, `out/`. `cast.py`, `set.py` and `layout.py`
belong to their builders: read their reports (in your start message); small faults you fix yourself in their files, with a test and a line in `out/CHANGES.md`.
1. **Put together:** `scene.py` with `SECONDS`, `PATH`, `CHECK`, `build()`. **The camera is your work:** one smooth path along the camera column of `script.md`, no cut, no jump, closer for a detail, wider
   for a result, first picture shows the blade large and in action, last picture equals the first. Something new every 2 to 3 s. Every sentence has its picture at its words.
2. **Act it out:** go through the table line by line with the numbers: does each action have its cause, its preparation and its settling? Is the joke of each line visible with the sound off? Reaction and
   pause where the voice leaves one. He is never still for over a second unless the joke is that he is still.
3. **Check by calculation** (`check.py --fast` while building, in full before the render) until only intended remarks are left; list those with the reason.
4. **Render once, for real:** `kit/pic/render.sh` to `out/frames/`. It makes every 48th picture first. Look at each of them at full size as they arrive. If something is wrong, stop with Ctrl-C, fix it, and start
   again (delete only pictures the change touches). Do not let the gaps fill while a known fault is in. Say how many seconds a picture takes and when it will end.
   Look for: shapes that look wrong or cheap, hands off their grip, body through things, unreadable or misspelt text, captions' zone (69 to 80% of the height) covered, too dark on a phone, washed out,
   subject cut off, the wrong picture for the words.
5. **While it renders:** `audio/cues.json` from `kit/sound/examples/no-reply-cues.json` with the real contact times and places (left and right from the camera), `mix.py`, captions. Voice and `words.json` are
   final since 20:59 (2026-12-23); `music.wav` can stay. Phone-speaker check as in the README.
6. **Finish:** `finish.sh` to `out/final.mp4`; Marc's section 13: one sheet of about 40 pictures over the film, then 8 to 12 risky ones enlarged (first and last, fast turns, contacts, "grave" from above, the two
   days, the invoice, the hole filling, the walk, the taco, mom). Fix by `--redo`, never the whole film.
7. `out/post.md` (title, caption, hashtags as in `script.md`; format in `docs/YOUTUBE-UPLOAD.md`; made for kids no; AI label: answer honestly by YouTube's present rule and say why) and `out/cover.jpg` (1080x1920, words
   from `script.md`, checked at 300 px width).
No upload. Up to 7 GB of memory; one Blender render at a time. If the PC gets slow for the user, the render goes on but your other work waits.
Stop at `ready-for-review` with `out/final.mp4`. Report: length, size, measurements, seconds a picture, what you looked at, every remark left and why, what is weak, `skill_lessons` (list of {skill, lesson,
evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
