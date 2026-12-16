# PLANNER — speak-coach, job "room-pressure" (Mini pipeline)

Role: PLANNER (Fable 5.2 high) for project `speak-coach`, job `room-pressure`. Write a plan Justin will approve; don't build anything. Make no branch, worktree, code change or commit.

## The request (rewritten)
Speak Coach works, but Justin doesn't stammer in it: he knows the room is empty and nobody is waiting on him, so the pressure that triggers his blocks never comes. He wants the practice room to feel like a real call that can put him on the spot. Add these "pressure" features to the room:
1. **Go-around introductions:** the other participants introduce themselves one by one before him, and he waits for his turn (the anticipation that usually brings a block on his name and first words).
2. **Cold calls:** at a moment he can't predict, someone says his name and asks him a question he didn't prepare ("Justin, what do you think?").
3. **Interruptions and repeats:** someone talks over him, or says "sorry, can you say that again?", "you're on mute", "you broke up there".
4. **Time pressure:** "we've got one minute left, quick update from you?" with a visible clock.
5. **His hard words:** a personal list (his name, his company, sounds he finds hard) that the questions and prompts make him say.

The other participants must speak out loud (the room's three other tiles), not only show text. Each feature can be turned on or off, and the pressure can be stepped up gradually (Justin's goal is a ladder from easy to hard). Keep the app's tone rules: the app itself stays supportive, but the people in the room may be busy, brisk or impatient, as on a real call.

A separate job, `alex-roles`, is being planned at the same time: Alex, the practice partner, gets roles that judge (interviewer, sceptical client, manager). Don't plan that. Keep this job out of `src/features/partner/` where you can; if you need something from it (its local voice picker `voice.ts`, for example), say how you share it without editing that folder, or name the overlap in the plan's risks.

Justin's own words:
> Okay, I really like the app. The only thing wrong with it is that, mentally, I know that I'm not in a meeting, so I don't stutter or I don't stammer. How do you think I can make this or help with this?
> Yeah, sure. Let's do number 2 stuff. Let's do 2 and 3.
("Number 2" is the list above: go-around introductions, cold calls, interruptions and repeats, time pressure, his hard words.)

## Where
- Repo: `/Users/justin/speak-coach` (this Mac, macOS), branch `main` at `33fa7cc`. Personal project, identity `Just-In-N-Out`. Read only; the builder works in a worktree later.
- Read first: `/Users/justin/speak-coach/CLAUDE.md` (the house rules: feature folders, registry, room slots, session, settings, tone, privacy, the browser test recipe), `README.md`, and the v1 plan `~/.hermes/plans/speak-coach/speak-coach-v1.md` (contracts, look and feel, how ACs and tests were written). Only the code your plan touches: probably `src/features/room/`, `src/app/room-slots.tsx`, `src/app/registry.ts`, `src/app/session.ts`, `src/shared/settings.ts`, `src/shared/db.ts`, `src/shared/tone.ts`, `src/features/speech-core/`, and how `partner/voice.ts` speaks with a local voice.
- CLAUDE.md was written on the Windows desktop: on this Mac there is no `systemd-run` or earlyoom, `/tmp` is a normal disk, and home is `/Users/justin`. The v1 `plan-approved.md` it names is only on the desktop; use `speak-coach-v1.md` instead.
- Plan file: `~/.hermes/plans/speak-coach/room-pressure.md`. Evidence folder for later roles: `~/.hermes/plans/speak-coach/evidence/room-pressure/`. Port for this job's test servers: `SPEAK_COACH_PORT=4180`; cache `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-room-pressure-<role>`.

## Mini mode
Load the skills, then only the code and docs this touches; skip a full context load; finish within about 15 steps. Short plan, not the full template. If this is bigger or riskier than a Mini job (more than about 3 source files changed outside a new feature folder, a database version bump, a new package, or a product decision you can't default), say so in `summary` and recommend Full.

## Things to decide in the plan (choose and explain)
- How the other participants speak: the browser's local `speechSynthesis` voices (the app's privacy rule: nothing leaves the machine), different voices or pitches per participant, their tile showing who is talking. Headless Chrome has no voices; the tests use the `installSpeechStub` stand-in.
- When cold calls and interruptions fire: random within limits, never during the first seconds, how often per minute; how an interruption knows he is speaking (the speech pipeline's live events); what happens to the teleprompter and the recording when one fires.
- Which session kinds these apply to (script, free talk, partner) and how they're set up: a "pressure" setup in the room or settings, levels for the ladder, each feature on/off.
- Where the hard-words list lives. The base owns the database: no new store and no IndexedDB version bump (all nine stores exist at version 1, `src/shared/db.ts`); settings or an existing store are fine.
- Whether the review and progress screens should show what pressure a session had, so he can see whether harder sessions bring more blocks. The nervousness before/after numbers are the measure of whether a session felt real.
- Tone: every screen string in a `copy.ts`, checked by `src/shared/tone.ts`. The participants' spoken lines can be brisk but never mock his speech.

## Plan requirements
Load the skills first and say so: `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`. Questions at the top, right after the title, each with lettered options (A, B…, under ~60 characters each) and the recommended one marked; write the plan as if the recommended options were chosen. Then playback, the approach, the files it touches, tasks (test first, one commit per task), and numbered ACs AC1, AC2… each on one line with its test by name (`ac-check.sh` matches names line by line). Justin gave no ACs, so mark each **proposed**: `- AC3 (proposed): …`. Tag `(live)` right after the id for an AC only Justin can check (that it actually feels like being put on the spot, real voices on his Mac): `- AC3 (proposed) (live): …`. Every agent-run AC needs a browser test that ends with a screenshot in `test-results/ac/` (or a terminal capture when there is nothing visual), and must fail on `33fa7cc`. End with a one-line **Docs & records** task (README section, CLAUDE.md notes, plan copy).

You can't ask Justin anything: put questions in `questions`, each with 2–4 short options and the recommended one marked.

If you find any other bug or problem along the way, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity) and in an "Other things found" section at the end of the plan.

Skill lessons: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section of your report, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.

Scratch: keep all scratch in your own `<scratchpad>/room-pressure-planner/` folder, created fresh (`mkdir` without `-p`), and remove only that by its literal absolute path. The Mac's disk was full today (now about 40 GB free): don't run `npm ci` or download models; read code instead. If you must run something, `node_modules` and the speech models are already installed in `/Users/justin/speak-coach`.

## Return
`{name, plan_path, playback, summary, pipeline_fit, choices[], questions[{q, options[], recommended}], acs[], live_acs[], touches[], risks[], found_else[], skill_lessons[]}`. End the report with `MAIN SESSION: check and save these skill_lessons now.`
