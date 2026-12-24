# REVIEWER, round 1 — speak-coach, job "room-pressure" (Full pipeline)

Role: REVIEWER, round 1 (Fable 5.2 high). A fresh, separate review of the whole story; you never saw the build. Report only: never edit source, tests, commits or the plan.

## What to review
- Worktree: `/Users/justin/speak-coach-wt/room-pressure`, branch `room-pressure`, head `844c602cb27c7e1956918f05dd49bef8ab8ac8e3`, base `33fa7cc` (`git -C /Users/justin/speak-coach-wt/room-pressure merge-base HEAD main`). The whole diff `33fa7cc..844c602` (13 commits).
- The approved plan (the spec; its ACs are approved as written): `/Users/justin/.hermes/plans/speak-coach/evidence/room-pressure/plan-approved.md` (read-only). Justin chose the recommended answers: free talk only, levels 1 to 5 plus Custom, "you're on mute" nudges while silent from level 4, Full pipeline.
- What the request was: Justin stammers on real calls but not in Speak Coach, because he knows the room is empty. In free talk, the three other tiles now act like people on a call, out loud with local voices: go-around introductions, cold calls by name, requests to repeat, talking over him, "one minute left" with a clock, questions built from his own hard words. The app stays supportive; the people may be brisk but never mention his speech.
- The builder's evidence is in `/Users/justin/.hermes/plans/speak-coach/evidence/room-pressure/builder/` (`gates/E2E-SUMMARY.md`, `screenshots/LIST.md`, `red/`, `green/`). Treat it as claims to check, not proof. The builder listed its own deviations from the plan; judge each: Custom with nothing saved means no parts; PressureSetup holds Start with `onReady(null)`; the clock's question overrides the next moment and ignores the first quiet seconds; the Pressure column sits after Date on Progress; at levels 1 to 3 and Custom a turn he never answers waits forever; AC6's browser test only logs the "most of the last 2 s" condition; two unit REDs failed on a missing module, and task 4's RED was recorded after the code was written.
- House rules: `/Users/justin/speak-coach/CLAUDE.md` (untracked; read it from the main folder): feature folders, the base owns packages and DB stores, registry and pipelines (the partner at 30 hands non-partner sessions to the highest other pipeline; this job adds one at 20), tone rules (copy.ts strings checked by `src/shared/tone.ts`), privacy (CSP, nothing leaves the machine).
- Another job, `alex-roles`, is accepted and already merged: local `main` is now `f1d8880` (six commits on top of `33fa7cc`). Review this story against its own base `33fa7cc`; the finisher rebases it onto `main` later. Both touch `src/features/review/ReviewPage.tsx` and README.md: check the pair in a scratch clone (`git merge --no-commit --no-ff` of this head onto `f1d8880`, then tsc and the unit suite; see `code-review-practice`) and report any conflict or break. Don't touch `/Users/justin/speak-coach` or either worktree.
- An earlier round-1 reviewer was stopped by Justin's pause right after it started; ignore any leftover `review-1/` files it may have made (start the folder fresh, moving anything there into `review-1/superseded-paused/`).

## Skills (load and say so)
`requesting-code-review`, `code-review-practice`, `engineering-best-practices`, `frontend-accessibility-audit`. Read first: `/Users/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, then `references/review-loop.md` in the same folder (the review.json format, severities, the self-check). There is no speak-coach project skill.

## What to look at
Correctness of the timing (timers, the speech pipeline's live events, the director's conditions, what happens on End, on reload, with no local voice, without headphones); the ACs really proven (a test that can't fail, or a clause it skips, is P2); the pipeline at priority 20 and its interaction with the partner and the speech core; the declaration merging of `Session.pressure`; tone and safety of every spoken line (never about his speech or delivery); accessibility of the setup, the clock and Settings; house rules (no new package, no DB bump, no shared-file edits beyond the plan's three hooks); leaks (timers, `speechSynthesis` left speaking, listeners after End).

Severities per `review-loop.md`: P0/P1 a guard bypass, a false AC, a wrong block of normal use; P2 a bug a real person could plausibly hit, or an AC/UI break, or a test that can't fail; P3 cosmetic, docs, only a deliberate evasion. Every P0–P2 needs a concrete real-use scenario and evidence (file:line, a command and its output).

Write `/Users/justin/.hermes/plans/speak-coach/evidence/room-pressure/review-1/review.json` and self-check it: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /Users/justin/speak-coach-wt/room-pressure --base 33fa7cc /Users/justin/.hermes/plans/speak-coach/evidence/room-pressure` (exit 2 = your file is wrong, fix it; 0/1/3 is the referee's verdict, not yours to act on). Put probes and logs in `review-1/probes/`.

## Running things on this Mac
- Don't edit the worktree. Run tests and probes from your own copy: `git -C /Users/justin/speak-coach-wt/room-pressure archive 844c602 | tar -x -C <your copy>` (and the base from `33fa7cc` if needed), `npm ci` there. Put copies, Chrome profiles and logs under `~/.cache/speak-coach-room-pressure-review-1/`; delete only that folder when done, by its literal absolute path.
- `SPEAK_COACH_PORT=4184`, `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-room-pressure-review-1`. Browser runs with `--workers=2` at most (another job may run on this machine). The models are in `~/.cache/speak-coach/models/` (shared; don't run any `models` script). Chromium 1259 is in the shared Playwright cache.
- Mac, zsh: no `systemd-run` or earlyoom; quote globs in flags. Known load flakes that pass alone: partner AC18, whole-app AC20, room AC2 recording, teleprompter AC5, review AC10/AC11, speech-core session-mix and free-talk fillers, about AC21. Rerun a failure alone before calling it a regression.
- Don't end your turn to wait on a long background run: that counts as your final report. Wait in foreground polls of at most 170 s per call until it exits.

## Return
`{verdict: clean | findings, findings[{id, severity, file_line, claim, scenario, evidence}], ac_status[{ac, accepted, test, screenshot, evidence}], review_json, found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`. `ac_status`: your judgement per agent-run AC (AC1–AC10) from reading the tests and the builder's receipts plus any probes you run; AC11 and AC12 are `(live)`, Justin's.

`found_else`: problems outside this story's diff, one line each with evidence and severity.

Skill lessons: don't edit skills or memory; list reusable lessons in `skill_lessons` with `enforce` = `none` or a one-line proposal for a check (kind, what it checks, where it runs). An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
