# BUILDER — speak-coach, job "room-pressure" (Full pipeline)

Role: BUILDER (Opus 5.5 xhigh). Build the approved plan test-first and stop at `ready-for-review`. You don't review, merge or push.

## The plan
Approved plan (read it all first; it is the spec, don't redesign it): `/Users/justin/.hermes/plans/speak-coach/evidence/room-pressure/plan-approved.md` (read-only copy). Justin answered every question with the recommended option: free talk only, levels 1 to 5 plus Custom, nudges while silent from level 4, Full pipeline. Its 12 ACs are approved as written: AC1–AC10 are yours to prove; AC11 and AC12 are `(live)`, Justin's to check (build what they need, prove nothing for them beyond what the plan says).

If the plan is wrong or missing a decision you need, stop and report (`status: stopped`, `stop_reason`); a planner amends it. Don't decide product behaviour yourself.

## Where
- Your worktree: `/Users/justin/speak-coach-wt/room-pressure`, branch `room-pressure`, created off `main` at `33fa7cc`. Work only there. Never touch `/Users/justin/speak-coach` (Justin's main folder, which serves the app he uses) or `/Users/justin/speak-coach-wt/alex-roles` (the other job, building in parallel).
- Run `npm ci` in your worktree first. The speech models and the 135M test model are already in `~/.cache/speak-coach/models/` (shared; don't run any `models` script).
- Port `SPEAK_COACH_PORT=4180`; `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-room-pressure-builder` (Chrome profiles in its `profiles/`). The alex-roles builder uses 4181.
- Evidence folder: `/Users/justin/.hermes/plans/speak-coach/evidence/room-pressure/builder/`: the base tallies (task 0), each AC's test run log, the gates' logs, and a list of the screenshots.
- This is a Mac (macOS, zsh), not the WSL desktop that `CLAUDE.md` was written on: no `systemd-run`, no earlyoom, `/tmp` is a normal disk. Run browser suites with `--workers=2` at most (two jobs share this machine). The disk was full this morning (about 37 GB free now): keep caches inside the folders above and delete nothing outside your own folders.
- Quote globs in zsh (`--include='*.ts'`), or the whole command aborts with "no matches found".

## Read before you start
- `/Users/justin/speak-coach/CLAUDE.md` (house rules and the browser test recipe; it is untracked, so it isn't in your worktree: read it from the main folder).
- `/Users/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. There is no speak-coach project skill, so no project `repeat-mistakes.md`.

## Skills (load and say so)
`engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench`, `frontend-accessibility-audit` (AC7's scan), `webapp-testing`.

## How to build
- Test first, one commit per task, as the plan's tasks say. Each AC's test is named exactly as in the plan, on one line, and fails on `33fa7cc` on its own assertion (record that RED in the evidence folder with the command and output) before you write the code that makes it pass.
- Every agent-run AC ends with a screenshot in `test-results/ac/` (a real PNG of the UI result; a terminal capture for an AC with nothing visual). Copy them into your evidence folder at the end.
- Gates before you stop: `npm run check`, `npm test`, `npm run build`, and the whole browser suite (`npx playwright test --workers=2`), not just your new spec. Compare with the base tallies by test name; any test that passed on base and fails now is yours to fix or to explain with evidence.
- Git: personal project, so let git use its default identity. Never pass `-c user.*`, `--author` or author env vars; no `Co-Authored-By` lines; never commit `CLAUDE.md`. No push, no merge, no rebase onto anything. Join a gate and its commit with `&&`, never `;`.
- Do the plan's Docs & records task (README section, notes for `CLAUDE.md`: write the CLAUDE.md notes into your report, since that file is untracked and outside your worktree).

## Return
`{status: ready-for-review | stopped, stop_reason, branch, head, base: "33fa7cc", commits[], gates{check, unit, build, e2e: {passed, failed, names_failed[]}}, base_tallies, acs[{ac, test, red_on_base, green, screenshot}], claude_md_notes, deviations[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`.

`found_else`: any other bug you see, one line each with evidence and severity; don't fix it.

Skill lessons: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons` with `enforce` = `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer. End the report with `MAIN SESSION: check and save these skill_lessons now.`
