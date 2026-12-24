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

## Start of 2026-12-23, about 21:55: the set is done, the cast is still being finished
- Set builder's hand-over: `setting.build(E, L, SECONDS, blade=cast.blade_middle)`; call `contacts(E, L)` and `CHECK(E, L)` after `build`; `CHECK["words"]` is empty: add the script's sentences; the loop is checked by comparing
  the first and last picture (`loop=False`, the film ends at mom's copy); the lantern's lamp and the taco belong to the cast. The set's light constants are `AMBIENT, MOON, SUN` in `set_cart.py`: measure again with the people in.
  Weak spots it named: smeared picture at 28.8 to 29.1, 63.6 to 64.9 and 66.9 to 67.3 s (slow these camera moves, clods fly up at 63.99); too dark at 17, 24 and 64.8 s; nothing new from 24.9 to 28.5 s unless the lantern carries it;
  no real picture of the set exists yet, so judge materials, steam, moss, stars and moon in the first real ones. Its extra texts (the never-sent angry speech, "TACOS", "tacos / more tacos / also tacos") are approved.
- **Two faults in `kit/pic/` are yours to fix first, each with a test, before any picture is rendered** (`render.sh` refuses to go on when the kit changes): `check.py` must set 1080x1920 right after `build()`, before the subject checks; and
  `model.rounded_box((.62, .46, .035), .008, mat, corner=.03)` stops with "this outline crosses itself".
- Work with the present `cast.py` as it is and don't edit it until the main session tells you that the cast is handed over. Until then: scene file, camera, light, `CHECK`, cues and mix. **Start the real render only after that message.**
