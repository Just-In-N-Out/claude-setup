# A finished video in under 20 minutes

Planner, 2026-12-21 (measured 18:25 to 18:35). Project `/home/justin/video-channel`. Evidence: `~/.hermes/plans/video-channel/evidence/twenty-minute-video/`.
The igloo agents were working during every measurement (load 12 to 20 on 24 cores), so the CPU times are on the slow side. Nothing was rendered.

## Questions for Justin

1. **When does the clock start?** Recommended: at "run", with the subject already fact-checked and its special 3D models already built ahead of time,
   several subjects per batch. If new models must be made inside the 20 minutes, the answer is no at igloo quality.
2. **May we render at 720x1280 and scale up to 1080x1920?** Recommended: yes. Compare the two halves of
   `upscale-left-1080-right-720-scaled-up.jpg` in the evidence folder. It is what makes the render time possible at all.
3. **If the render test in task 2 misses its number, what gives?** Recommended: accept 25 to 35 minutes. The other ways out are a simpler look, or renting
   a faster graphics card online, which costs money and is not priced here.

## The honest answer

- **From nothing, no.** The igloo was started at 17:57. At 18:33 it had parts and test stills, but no preview yet.
- **With the subject and models prepared, 20 minutes is possible but not proven.** It needs 0.25 s a frame. The real igloo scene with all its parts
  measured 1.8 to 2.5 s, 7 to 10 times too slow. The 0.62 s in `CLAUDE.md` was a simpler test scene.
- **Best time I can defend today: about 35 minutes,** and only if finished scenes are kept as light as that test scene (0.62 s). The igloo scene as it
  stands would take about 80 to 105 minutes.
- **What limits it is rendering.** Voice, timing, music, mix, captions and checks together need about 4 minutes, and most of that overlaps.
- The preparation is real work and is not hidden: see "Prepared ahead".

Rule of thumb: **total minutes = 10 + 38 x seconds per frame** (2,285 frames; the 10 is my estimate for everything that cannot overlap the render).

| Seconds a frame | Total | Where that number comes from |
|---|---|---|
| 0.25 | 19.5 min | the target, not reached yet |
| 0.36 | 24 min | example of a near miss |
| 0.62 | 34 min | measured, test scene, 1080x1920, 16 samples |
| 0.8 to 1.1 | 41 to 52 min | igloo scene at 720x1280, only if time falls with the pixel count (not measured) |
| about 0.9 to 1.0 | 44 to 48 min | igloo scene at 18:24, before the person was in it (one logged frame, the rest from file times) |
| 1.82 to 2.53 | 79 to 106 min | measured, real igloo scene, 1080x1920, 16 samples |

## Playback

Justin says "run <subject>". A finished, checked `out/final.mp4` comes out within 20 minutes: 65 to 85 s, 1080x1920, 30 fps, with voice, captions, music and effects, as
good as the igloo. Posting is not part of this. No new accounts or paid services.

## Measured times

| Step | Time | Source |
|---|---|---|
| Voice, 15 beats, 76 s of speech | 40 s (52 s in a busier run) | own run of `make_voice.py` |
| Word times and `timing.json` | 1.4 s | own run of `write_timing.py` |
| Whisper cross-check | 27 s | own run of `align.py`, can run beside other work |
| Music, driven by `timing.json` | 53 s | own run of `render_music.py` |
| Effects track and full mix, 42 events | 47 s | own run of `soundkit/mix.py` |
| Captions, scale-up and encoding, whole video | 39 s (30 s without scale-up) | own run, 2,285 frames, x264 `fast` |
| Black, frozen and loudness checks | 5 s | own run |
| Frame sheet, one picture a second | 3 s | own run |
| Opening the igloo scene in Blender | 18 to 23 s, every start | lead's log |
| First full-size frame after a cold start | 30 s, the next one 3 s | lead's log |

**Where the igloo's time goes** (agent logs, to about 18:32):

| Agent | Time so far | Tools running | Thinking and writing | Written |
|---|---|---|---|---|
| Lead: models, animation | 34 min | 15 min | 19.5 min | 145k tokens |
| People and props | 23 min | 9 min | 13.5 min | 108k |
| Effects | 24 min | 12 min | 12.5 min | 95k |
| World | 23 min | 13 min | 11 min | 80k |
| Music and effects kit | 25 min | 12 min | 13 min | 101k |
| Script and voice | 22 min | | | from the brief |

Two lessons. Each part needs 80k to 145k tokens, which is 10 to 17 minutes of pure writing at 7 seconds per 1,000. So an agent working inside the 20 minutes may
write about 15k. And every look costs about 50 seconds of Blender start-up, so Blender must stay open.

## What is one-off, reused or new

| One-off, done | Reused by every video | New for each video |
|---|---|---|
| choosing the voice, its licence, installing tools | `anim/kit.py`, `anim/motion.py`, the render scripts | subject, chain, sources |
| the study and playbook | sound kit: 33 effect makers, music that follows `timing.json` | script, voice take |
| Blender for Windows set-up | captions, joining, mix, checks | the thing being built, its shapes and failures |
| | character (`people.py` depends on the igloo only for ground height) | set, light, colours |
| | after clean-up: ground and sky, puffs, cracks, collapses | timeline and camera |

Still tied to the igloo and needing clean-up: `world.py`, `fx.py`, `props.py`, and `write_timing.py`, which has the igloo's beats typed into the code.

## Prepared ahead, counted separately

A **pack** is `packs/<subject>/`: `chain.json` (beats, facts, a source link for each), `look.json` (setting, light, colours, camera, music), the hero models
with `build()` and `pose()`, baked collapses, `licences.md`, and a measured `cost.json` (seconds a frame).
My estimate is 25 to 40 minutes of agent work per pack, from the igloo parts above, with several packs side by side. They share one graphics card for test stills. The first
two rehearsals replace this estimate with a measured one. A pack is used for one video.

## The 20 minutes

One director agent and three beat agents, then one fresh reviewer. This assumes 0.25 s a frame.

| Minute | Director and checks | Beat agents | CPU jobs | Graphics card |
|---|---|---|---|---|
| 0:00 to 2:00 | final script and shot list from the pack | read pack and rules | | Blender opens the pack and warms up |
| 2:00 to 3:00 | checks words and facts against `chain.json` | start on shapes and camera | voice, word times | warm-up frames |
| 3:00 to 5:30 | looks at the opening beat | write 5 beats each, about 15k tokens at most | music, whisper check | small preview stills |
| 5:30 to 15:30 | looks at each beat as it lands | fix only what is flagged | mix; each finished beat is encoded | **2,285 frames, beat by beat, 9.5 min** |
| 15:30 to 16:30 | automatic checks | | join beats, frame sheet | free |
| 16:30 to 18:00 | fresh reviewer reads the sheet and 6 full-size stills | | | free |
| 18:00 to 19:30 | one repair round | fix one beat | encode that beat, join, check again | up to 160 frames, 40 s |
| 19:30 to 20:00 | cover, title, clock saved | | | |

Slack is about 30 seconds, plus 30 seconds inside the render block. A second failed beat breaks the target. The run then finishes late and says so. It never skips a check.

## Automatic checks

| Check | Fails when |
|---|---|
| Frames | any of the expected frames is missing, empty, the wrong size, black, or identical to its neighbours for 0.2 s or more |
| Captions | words differ from `words.json`, a group is over 3 words, starts over 0.1 s off its word, or enters the right 150 px or bottom 400 px |
| Sound | the mix is outside -14 LUFS plus or minus 0.5, or true peak is above -1 dB |
| Picture and words | an event is over 0.3 s from its word, or the pixels do not change there |
| Facts | a beat has no source link, or a script line is not covered by `chain.json` |
| Budget | measured seconds a frame times frames left does not fit the time left |

The pixel test matters because `events.json` is written by the same agent that animates: alone, it only proves that the agent agrees with itself.
Whisper may warn but not block. It wrote "2" for "two" in one of my runs and stopped `align.py`.
Nobody can hear the result, so sound is measured, not judged.

## Keeping videos different

YouTube does not pay for "a highly similar storyline template across multiple videos" (`notes-K-competition.md`). Speed pushes towards exactly that, so the difference is
chosen in the pack and checked by code. `videos/ledger.json` stores eight things for each video: story shape (the four in `VIRAL-LOGIC.md`), setting, time of day and light,
main colours, opening type, camera moves, music (seed, key, tempo, instruments), closing line.
- The story shape may not equal the last video's. At least five of the eight must differ from each of the last three videos.
- The closing line is never reused. The shared character, caption style and voice are allowed: they are the channel's identity.
- The ledger only catches sameness we wrote down. The reviewer also sees the last three frame sheets beside the new one.

## Acceptance criteria (all proposed)

Tests live in `kit/tests/`. Each checker test includes one good input that passes and a broken one for every failure it names.

- AC1 (proposed): Given two approved packs on different subjects, two runs in a row each go from "run" to a checked `out/final.mp4` in 20:00 or less, read from `clock.json`, with preparation time listed separately. Test: `test_ac1_two_rehearsals_under_20_minutes`
- AC2 (proposed): `final.mp4` is 65 to 85 s, 1080x1920, 30 fps, H.264 and AAC, and decodes to the end without errors. Test: `test_ac2_final_file_format`
- AC3 (proposed): A missing, empty, wrong-size, black or frozen frame stops the run and names the frame. Test: `test_ac3_bad_frames_are_named`
- AC4 (proposed): Captions match the voice word for word, at most 3 words at a time, within 0.1 s, and stay out of the right 150 px and bottom 400 px. Test: `test_ac4_captions_match_and_stay_safe`
- AC5 (proposed): The mix is -14 LUFS plus or minus 0.5 with true peak at or under -1 dB, else the run stops. Test: `test_ac5_loudness_limits`
- AC6 (proposed): Every land, break and reveal is within 0.3 s of its word, both in `events.json` and in the change between frames. Test: `test_ac6_picture_hits_the_word`
- AC7 (proposed): Before the full render, the run measures seconds a frame and refuses to start one that cannot finish in its window, printing the expected total. Test: `test_ac7_render_budget_refuses_slow_scene`
- AC8 (proposed): Redoing one beat renders and encodes only that beat, and a killed render continues without redoing finished frames. Test: `test_ac8_redo_one_beat_and_resume`
- AC9 (proposed): A pack that repeats the last story shape, reuses a closing line, or differs in fewer than five of eight things from any of the last three videos is refused. Test: `test_ac9_repeated_look_is_refused`
- AC10 (proposed): A pack with a beat without a source link, an unresolved fact, or an asset without a licence is refused before the clock starts. Test: `test_ac10_incomplete_pack_is_refused`
- AC11 (proposed): A video is not marked finished without a passing verdict from a fresh reviewer for that exact file. Test: `test_ac11_review_belongs_to_this_file`
- AC12 (proposed) (live): Justin watches a rehearsal video beside the igloo and says it is as good.

## Tasks, in order

"Now" means it can start before the igloo is finished: CPU only, new files in `kit/`, nothing changed in `videos/001-igloo`. Write each named test first and see it fail.

**Task 0. Local git (now).** The project is not a git repo, and the build and review steps need commits. `git init` in `/home/justin/video-channel`, no remote. Ignore
`references/`, `**/.venv/`, `**/out/`, `*.wav`, `*.blend`; put `CLAUDE.md` in `.git/info/exclude`. Leave the igloo's files uncommitted until its agents are done.

**Task 1. Checks (now).** `kit/check.py` with one function per row of the checks table. Exit 0 is pass, 1 is a named failure, 2 is a crash. Use the igloo's `words.json`,
`timing.json` and `voice.wav` as read-only inputs, and short clips made with ffmpeg as broken inputs. Covers the tests for criteria 2 to 6.

**Task 2. Render test, the go or no-go (needs the graphics card, about 10 minutes).** Do this as soon as the igloo frees the card, before tasks 6 to 9. Existing script:

    cd /home/justin/video-channel/videos/001-igloo/anim
    T=900 ./win.sh profile.py 345,1000,2100 100
    T=900 ./win.sh profile.py 345,1000,2100 67

It times each frame in full, then with compositing, indirect light, ray tracing and samples turned down in steps. Then work on a copy, never the igloo's own files:
simpler snow material, baked ground light, fewer objects. Save one full-size still for each setting.
The scene went from about 0.9 s to 1.8 s a frame in the two minutes when the person was added. Other files may have changed too, so test it with and without `people`.
- **0.25 s or less** with stills that hold up: go on as planned.
- **0.25 to 0.65 s:** stop and take question 3 to Justin with the stills and the real total.
- **Over 0.65 s:** the target is off for this look. Say so and re-plan.

**Task 3. Voice and timing (now).** `kit/voice.py`: `make(lines_json, voice, speed, out_dir)` writes `voice.wav`, `words.json` and `timing.json`. Move the igloo's typed-in `KEY` and `SHOW`
tables into `lines.json`. Save one take and derive everything from it: the same text spoken twice moved words by up to 0.016 s. Whisper warns only.

**Task 4. Captions, encode, join (now).** `kit/video.py`: encode each beat with its captions at the same settings, then join without encoding again, so a repair costs one beat
instead of 39 s. Covers the encoding half of the test for criterion 8.

**Task 5. Pack rules and ledger (now).** `kit/pack.py`: `validate(pack, ledger)`. Enter the igloo as the first ledger row. Covers the tests for criteria 9 and 10.

**Task 6. Sound (when the sound agent is done).** Copy `soundkit` to `kit/soundkit`. Take video paths, key, tempo and instrument set as arguments instead of the igloo's folder.

**Task 7. Shared 3D (when the igloo is done and task 2 says go).** Copy `kit.py`, `motion.py`, `people.py`, `world.py`, `fx.py` to `kit/anim/`. Replace imports of the igloo's `geo` with
arguments (ground height, cut area, openings). Check: the same still before and after looks the same.

**Task 8. Open Blender and queue (after 7).** `kit/render_server.py` loads a pack once, stays open, takes beats from a queue folder, reloads only the timeline, and writes
each frame to a temporary name first. This saves the 18 to 23 s start on every beat. Covers the test for criterion 7 and the rest of criterion 8.

**Task 9. The run (after 1 to 8).** `kit/run.py <pack>`: schedule above, `clock.json` with a start and end for every step, review verdict tied to the file's checksum. The clock
starts at the command and is never reset. Covers the test for criterion 11.

**Task 10. Two packs, two rehearsals.** Suggested: street cat shelter (34) and the Egyptian pyramids (5): neither is a snow scene like the igloo, and both are simple shapes. Resolve their open facts first.
Compare every step with this plan, and correct the plan's estimates. Covers the test for criterion 1 and Justin's own check.

## Risks

- **Render speed** decides everything, and only task 2 can settle it.
- **The first try has to be nearly right.** The lead looked at 21 pictures in 34 minutes. The schedule allows about three looks per beat agent, so quality has to be in the pack.
- **The scale-up was judged on two still frames,** not on moving video. Fine snow may shimmer. Watch the first rehearsal for it.
- **Speed can cost us money rules.** Twenty videos from one kit can look like a template even when the ledger passes. Fewer, more different videos are safer.
- **One graphics card.** While a video renders, no pack can be tested. Prepare packs between runs.
- **Memory.** An open Blender plus encoding shares 19 GB with other agents. Check the earlyoom log after every killed command.

## Not checked

Nothing was rendered, so no frame time at 720x1280 or with lighter settings is known. Pack time, the fixed 10 minutes and the writing limits are estimates.
