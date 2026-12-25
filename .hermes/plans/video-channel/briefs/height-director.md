# Director of video 003 "height": one film out of the parts
First `_height-build.md` beside this file and everything it names, then `no-reply-director.md`: its steps 1 to 7 are your steps, with `videos/003-height/` as the folder and these changes (its dated parts and 002 facts don't apply). Read also
`kit/sound/README.md` and `videos/002-no-reply/out/CHANGES.md`. Set and cast builders have handed over; their reports are in your start message; their files are yours to repair, with a line in `out/CHANGES.md`.
- **First picture:** he, the notebook on his head, the lid and the lit phone, understood in half a second. Last picture = first picture (box two).
- **Camera:** no quarter second of pure blur anywhere (002 had three). Small text that must be read while the camera moves: short exposure by `render_init` and a range of its own (see `kit/pic/README.md`).
- **Captions:** no screen text, card, tag or label the viewer should read lies at 69 to 80% of the height while a caption is on.
- **The hat trick (31 to 38 s) and the bonk (62.3 s)** decide this film: both must be understood with the sound off. The bonk's picture and sound within one frame of each other.
- **Sound:** `cues.json` and `music.wav` exist; set real left and right positions and contact times; total is 67.95833 s (`film_end`), not 68.0. Pencil stroke comes 0.68 s after `research_joke`: picture and cue must agree. The tin's dent is on "dent".
- **Render** only through a script like `videos/002-no-reply/out/render-all.sh`: in `tmux`, by missing ranges, `sync -f` on the frames folder every 10 s, log in `out/`. Every 48th picture first; look at each at full size; also look for: fingers over words, cloth cutting through in the
  folded and crawling poses, hard shadows that look like objects, pale dots, clock against daylight. Nothing else heavy runs beside the render.
- Finish: `out/final.mp4`, `final.srt`, `cover.jpg`, `post.md` (sources in the description as in `script.md`). `sync` afterwards. No upload.
Send the main session one line when the render runs (seconds a picture, end time) and one when `final.mp4` can be shown. Report as in `no-reply-director.md`, step "Stop".

## Start, 2026-12-25 about 00:55: the set is done, the cast is still being finished
- Set: `set.py` with `build`, `contacts` (57 moments), `CHECK`, `loop_faults`; `set_view.py --cast` draws moments from the numbers. Read the dated changes at the top of `layout.py`. The full check passed on the set alone, never with the cast. Seconds a picture and graphics
  memory are unknown until the first real pictures. `CHECK` has no `words` list: add it.
- Weak spots it named, yours to solve: the open flap at 43.5 s is at the right edge, half behind his hood (this is the turning point: it must be plain); his hood covers part of the FRI leaf and touches the couple card at 28.4 s; the lower 40% is empty dark road during
  the hat trick (32 to 38 s): move closer or lower; the bowling front is at the lower limit of brightness at 60 to 62 s although it should be the warmest picture; nothing new from 46.7 to 52.9 and 55.1 to 60.3 s unless the people carry it.
- In the first picture the street is not seen behind the flap: check that a stranger still notices that the box is open. Women moved three places in the hat instead of the script's order: fine (nine of ten stay taller). Extra texts ("HOW TALL ARE YOU REALLY?", "BOWLING", marks down to 4 FT 10) are approved.
- **One Blender at a time over all agents** (`flock /tmp/blender-003.lock <command>` for every start): the cast builder uses it too.
- Work with the present `cast.py` and don't edit it until the main session says that the cast is handed over. **The real render starts only after that message.**
