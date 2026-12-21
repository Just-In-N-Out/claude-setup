# Planner brief: a finished video in under 20 minutes

Role: planner. You write a plan and measure; you build nothing and change no existing file. Project: `/home/justin/video-channel` (not a git repo).
Load `engineering-best-practices` and `implementation-planning`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## What Justin asked (2026-12-21)
"I need videos to be done in under 20 minutes, not like 2 hours." End goal: he says "run" and a finished, checked video comes out.

## The target
From "run <subject>" to a checked `out/final.mp4`: 65 to 85 s, 1080x1920, 30 fps, voice, captions, music and effects, in 20 minutes or less of real
time on this PC, at the same quality bar as the igloo (`videos/001-igloo/BRIEF.md`, AC1 to AC12). Finding and fact-checking subjects may be
done ahead of time in batches, but then the plan says so openly and counts that time separately.

## Read
`CLAUDE.md`, `docs/VIRAL-LOGIC.md`, everything in `videos/001-igloo` (BRIEF, PARTS, INTERFACE, script, timing, `anim/`, `audio/`),
`docs/viral-study/notes-K-competition.md` (YouTube does not pay for templated storylines), `docs/viral-study/notes-L-topics.md`.

## Known so far
- Blender for Windows with EEVEE: 0.62 s a frame at 1080x1920, 16 samples, on a test scene of 122 blocks. Two at once is no faster. 2285 frames
  = 24 minutes, so rendering alone breaks the target until a frame costs about 0.2 to 0.25 s, or frames are rendered smaller and scaled up.
- The igloo's script and voice agent took 22 minutes, including one-off work: choosing a voice, licences, installing tools.
- An agent writes about 1,000 tokens in 7 seconds, so writing code is quick; rendering, looking and redoing is what takes time.

## Work out, with measurements where you can
1. Where the igloo's time really goes: file times, logs, and your own timing of the voice, alignment, caption, mix and assembly steps on the CPU.
2. Which parts are one-off, which can be reused (materials, people, weather, collapses, waves, camera moves, sound kit, checks) and which are new
   for each video.
3. A minute-by-minute schedule with steps overlapping: which agents run side by side, and rendering each beat as soon as it is ready.
4. Automatic checks that replace slow looking: missing or black frames, captions against the voice, safe areas, loudness, picture against word times.
   Keep one fresh pair of eyes on a frame sheet.
5. How the videos stay different from each other: story shape, setting, light, colours, camera, music.
6. The honest answer: is 20 minutes reachable at this quality, what limits it, and the best time you can defend with numbers.

The graphics card is busy with the igloo: do not render. No accounts, uploads, paid services or other agents.

## Write
`~/.hermes/plans/video-channel/twenty-minute-video.md`: at most three questions for Justin at the top, playback, the measured time table, the schedule,
numbered acceptance criteria (AC1, AC2 ..., marked proposed) with one named test each, tasks in order, which of them can start before the igloo is
finished, and risks. Final message: the honest answer in five lines, the ACs one line each, the questions, `skill_lessons`
(list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
