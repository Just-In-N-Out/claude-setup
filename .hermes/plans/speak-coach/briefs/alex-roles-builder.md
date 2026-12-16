# BUILDER — speak-coach, job "alex-roles" (Mini pipeline)

Role: BUILDER (Opus 5.5 xhigh). Build the approved plan test-first and stop at `ready-for-review`. You don't review, merge or push.

## The plan
Approved plan (read it all first; it is the spec, don't redesign it): `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/plan-approved.md` (read-only copy). Justin answered every question with the recommended option: remember the last role, swap delivery remarks too, name the role in the review, and Alex firm and doubtful with Appendix B's lines exactly as written. Its 10 ACs are approved as written: AC1–AC8 are yours to prove; AC9 and AC10 are `(live)`, Justin's to check.

Mini pipeline: Justin approved this job's size (about 14 files), so don't stop to escalate for the file count alone. Do stop (`status: stopped`, `stop_reason: escalate to full` or the missing decision) if the plan is wrong, needs a design decision it doesn't make, or needs a database version bump, a new store or a new package. Don't decide product behaviour yourself.

## Where
- Your worktree: `/Users/justin/speak-coach-wt/alex-roles`, branch `alex-roles`, created off `main` at `33fa7cc`. Work only there. Never touch `/Users/justin/speak-coach` (Justin's main folder, which serves the app he uses) or `/Users/justin/speak-coach-wt/room-pressure` (the other job, building in parallel).
- Run `npm ci` in your worktree first. The speech models and the 135M test model (`HuggingFaceTB/SmolLM2-135M-Instruct`) are already in `~/.cache/speak-coach/models/` (shared): skip the plan's `npm run models:test` step and don't run any `models` script. If the model doesn't load in headless Chrome here, stop and report as the plan says for AC6.
- Port `SPEAK_COACH_PORT=4181`; `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-alex-roles-builder` (Chrome profiles in its `profiles/`). The room-pressure builder uses 4180.
- Evidence folder: `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/builder/` (the planner's probes are in `../planner/`): the base tallies (task 0), each AC's test run log, the gates' logs, the mutation runs, and a list of the screenshots.
- Overlap with room-pressure: both jobs may touch `src/features/review/ReviewPage.tsx`, README.md and the session row (different field names). Keep your edits there small; the second job to merge rebases.
- This is a Mac (macOS, zsh), not the WSL desktop that `CLAUDE.md` was written on: no `systemd-run`, no earlyoom, `/tmp` is a normal disk. Run browser suites with `--workers=2` at most (two jobs share this machine). The disk was full this morning (about 37 GB free now): keep caches inside the folders above and delete nothing outside your own folders.
- Quote globs in zsh (`--include='*.ts'`), or the whole command aborts with "no matches found".

## Read before you start
- `/Users/justin/speak-coach/CLAUDE.md` (house rules and the browser test recipe; it is untracked, so it isn't in your worktree: read it from the main folder).
- `/Users/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. There is no speak-coach project skill, so no project `repeat-mistakes.md`.

## Skills (load and say so)
`engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the wider swap in AC8 is a guard: prove its tests fail when the guard is weakened), `ux-frontend-workbench`, `webapp-testing`.

## How to build
- Test first, one commit per task, as the plan's tasks say. Each AC's test is named exactly as in the plan (`alex-roles AC<n> …`), on one line, and fails on `33fa7cc` on its own assertion (record that RED in the evidence folder with the command and output) before you write the code that makes it pass.
- Every agent-run AC ends with a screenshot in `test-results/ac/` named `alex-roles-AC<n>-…` (a real PNG of the UI result; a terminal capture for an AC with nothing visual, such as AC4 and AC5). Copy them into your evidence folder at the end.
- Mutation runs on Mac have no memory cap tool: run them one at a time and stop any run whose process passes ~6 GB.
- Gates before you stop: `npm run check`, `npm test`, `npm run build`, and the whole browser suite (`npx playwright test --workers=2`), not just your new spec. Compare with the base tallies by test name; any test that passed on base and fails now is yours to fix or to explain with evidence.
- Git: personal project, so let git use its default identity. Never pass `-c user.*`, `--author` or author env vars; no `Co-Authored-By` lines; never commit `CLAUDE.md`. No push, no merge, no rebase onto anything. Join a gate and its commit with `&&`, never `;`.
- Do the plan's Docs & records task (README "The practice partner"; notes for `CLAUDE.md`: write them into your report, since that file is untracked and outside your worktree).

## Return
`{status: ready-for-review | stopped, stop_reason, branch, head, base: "33fa7cc", commits[], gates{check, unit, build, e2e: {passed, failed, names_failed[]}}, base_tallies, acs[{ac, test, red_on_base, green, screenshot}], mutation[{guard, mutant, killed_by}], claude_md_notes, deviations[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`.

`found_else`: any other bug you see, one line each with evidence and severity; don't fix it.

Skill lessons: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons` with `enforce` = `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer. End the report with `MAIN SESSION: check and save these skill_lessons now.`
