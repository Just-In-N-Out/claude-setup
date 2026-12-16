# PLANNER — speak-coach, job "alex-roles" (Mini pipeline)

Role: PLANNER (Fable 5.2 high) for project `speak-coach`, job `alex-roles`. Write a plan Justin will approve; don't build anything. Make no branch, worktree, code change or commit.

## The request (rewritten)
Speak Coach works, but Justin doesn't stammer in it: he knows nobody real is judging him. Alex, the practice partner, is a friendly colleague making small talk, which is the easiest kind of call. Justin wants Alex to be able to play roles that judge him, the situations where his stammer actually shows up:
- **Interviewer:** a job interview ("tell me about yourself", "why should we hire you?", follow-ups that dig in).
- **Sceptical client:** pushes back, questions his answers, wants specifics.
- **Manager:** asks for a status update, wants it short, asks what's blocking him.
He picks the role before the session. Both forms of Alex need it: the local model (a role prompt) and the built-in questions used when the model isn't downloaded (a set of lines per role). The friendly colleague stays the default. The app itself stays supportive; Alex in a role can be firm, brisk or doubtful as a real person would be, but never comments on or mocks his speech (the partner already swaps out a reply that mentions his speech when he didn't).

A separate job, `room-pressure`, is being planned at the same time: go-around introductions, cold calls, interruptions, time pressure and a hard-words list in the practice room. Don't plan those. Keep this job inside `src/features/partner/` where you can; if you need a shared file, name the overlap in the plan's risks.

Justin's own words:
> Okay, I really like the app. The only thing wrong with it is that, mentally, I know that I'm not in a meeting, so I don't stutter or I don't stammer. How do you think I can make this or help with this?
> Yeah, sure. Let's do number 2 stuff. Let's do 2 and 3.
("Number 3" was: make Alex a role that judges, an interviewer, a sceptical client or a manager, instead of a friendly colleague.)

## Where
- Repo: `/Users/justin/speak-coach` (this Mac, macOS), branch `main` at `33fa7cc`. Personal project, identity `Just-In-N-Out`. Read only; the builder works in a worktree later.
- Read first: `/Users/justin/speak-coach/CLAUDE.md` (the house rules: feature folders, registry, session, settings, tone, privacy, the browser test recipe), `README.md` ("The practice partner"), and the v1 plan `~/.hermes/plans/speak-coach/speak-coach-v1.md` (the partner's contracts and ACs, AC18 and nearby). Only the code your plan touches: `src/features/partner/` (`model-brain.ts` with `SYSTEM_PROMPT`, `built-in.ts`, `lines.ts`, `brain.ts`, `pick.ts`, `clean.ts`, `PartnerSetup.tsx`, `PartnerSettings.tsx`, `copy.ts`, `turns.ts`), `src/shared/settings.ts`, `src/shared/tone.ts`.
- CLAUDE.md was written on the Windows desktop: on this Mac there is no `systemd-run` or earlyoom, `/tmp` is a normal disk, and home is `/Users/justin`. The v1 `plan-approved.md` it names is only on the desktop; use `speak-coach-v1.md` instead.
- Plan file: `~/.hermes/plans/speak-coach/alex-roles.md`. Evidence folder for later roles: `~/.hermes/plans/speak-coach/evidence/alex-roles/`. Port for this job's test servers: `SPEAK_COACH_PORT=4181`; cache `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-alex-roles-<role>`. The tests' small model (`SmolLM2-135M`) may need `npm run models:test` (137 MB); the 1.7B partner model is not on this Mac and no agent downloads it.

## Mini mode
Load the skills, then only the code and docs this touches; skip a full context load; finish within about 15 steps. Short plan, not the full template. If this is bigger or riskier than a Mini job (a database version bump, a new package, or a product decision you can't default), say so in `summary` and recommend Full.

## Things to decide in the plan (choose and explain)
- Where the role is picked (the partner setup before the session), whether it's remembered, and how the room shows which role Alex is in.
- The role prompts for the model: short enough for a small model, each keeping the existing reply limits (two sentences, 240 characters) and the swap for a reply that mentions his speech. How a test can show the role reached the model without relying on what a 135M model says.
- The built-in lines per role: how many, their order (opening, follow-ups by topic, pushback, wrap-up), and that nothing repeats, as the friendly set works today.
- Whether a session saves which role it had, so review and progress can tell an interview from small talk; no new database store and no IndexedDB version bump (`src/shared/db.ts`).
- Tone: every screen string in a `copy.ts`, checked by `src/shared/tone.ts`. Decide how Alex's spoken lines in a role fit that check (they may be firmer than the app's own text, never about his speech).

## Plan requirements
Load the skills first and say so: `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`. Questions at the top, right after the title, each with lettered options (A, B…, under ~60 characters each) and the recommended one marked; write the plan as if the recommended options were chosen. Then playback, the approach, the files it touches, tasks (test first, one commit per task), and numbered ACs AC1, AC2… each on one line with its test by name (`ac-check.sh` matches names line by line). Justin gave no ACs, so mark each **proposed**: `- AC3 (proposed): …`. Tag `(live)` right after the id for an AC only Justin can check (that a role actually feels like being judged, the 1.7B model on his Mac): `- AC3 (proposed) (live): …`. Every agent-run AC needs a test that ends with a screenshot in `test-results/ac/` (or a terminal capture when there is nothing visual), and must fail on `33fa7cc`. End with a one-line **Docs & records** task (README "The practice partner", CLAUDE.md notes, plan copy).

You can't ask Justin anything: put questions in `questions`, each with 2–4 short options and the recommended one marked.

If you find any other bug or problem along the way, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity) and in an "Other things found" section at the end of the plan.

Skill lessons: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section of your report, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.

Scratch: keep all scratch in your own `<scratchpad>/alex-roles-planner/` folder, created fresh (`mkdir` without `-p`), and remove only that by its literal absolute path. The Mac's disk was full today (now about 40 GB free): don't run `npm ci`; read code instead. If you must run something, `node_modules` and the speech models are already installed in `/Users/justin/speak-coach`.

## Return
`{name, plan_path, playback, summary, pipeline_fit, choices[], questions[{q, options[], recommended}], acs[], live_acs[], touches[], risks[], found_else[], skill_lessons[]}`. End the report with `MAIN SESSION: check and save these skill_lessons now.`
