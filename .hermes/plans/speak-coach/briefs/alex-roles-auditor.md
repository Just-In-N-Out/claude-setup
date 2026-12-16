# AC AUDITOR — speak-coach, job "alex-roles"

Role: AC AUDITOR (Opus 5.5 xhigh), blind and fresh. Prove every agent-run acceptance criterion yourself, from the plan and the code alone. Read-only on the source: never edit the worktree, its commits or the plan.

## What you get (and only this)
- Approved plan: `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/plan-approved.md` (read-only). Its ACs AC1–AC8 are yours to prove; AC9 and AC10 are `(live)`, Justin's (list them as not run).
- Worktree: `/Users/justin/speak-coach-wt/alex-roles`, branch `alex-roles`, head `f1d888069a75748ef89d2eb29e917c10612f1608`. Base commit: `33fa7cc` (`git merge-base HEAD main`).
- Your folder: `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/auditor/`. Write everything there.

Stay blind: don't open `evidence/alex-roles/verifier/`, `review-1/`, `builder/` or `planner/`, or any earlier agent's report. Find and judge the tests yourself.

## Skills and rules (load and say so)
`engineering-best-practices`, `requesting-code-review`. Read `/Users/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (the AUDITOR's part, the `ac.json` format at the top of `scripts/ac-check.sh`, the self-check) and `references/repeat-mistakes.md` in the same folder. House rules and the browser test recipe: `/Users/justin/speak-coach/CLAUDE.md` (untracked; read it from the main folder).

For each of AC1–AC8: read the AC and the test the plan names for it, judge whether that test really proves every clause (a test that can't fail, or that skips a clause, is not proof: probe it, e.g. break the code in your own copy and see the test fail), run it on the head and on the base `33fa7cc` (it must fail there on its own assertion or a load failure of the new code), and keep a log per run and one screenshot per AC (the test's own PNG from `test-results/ac/`, or a terminal capture for a unit-test AC). Then write `auditor/ac.json` with each row's `command`, receipt paths relative to the report, and self-check it as `ac-verification.md` says. Vitest's verbose lines end in a bare duration (`✓ file > name 26ms`), which `ac-check.sh`'s patterns don't read: run Vitest AC tests through a small by-name checker that prints `ok 1 - <name>` / `not ok 1 - <name>` (from Vitest's JSON reporter), as that file describes.

## Running things on this Mac
- Run tests from your own copies, not the worktree: `git -C /Users/justin/speak-coach-wt/alex-roles archive <sha> | tar -x -C <dir>` for the head and for `33fa7cc`, then `npm ci` in each. Put copies, Chrome profiles and logs under `~/.cache/speak-coach-alex-roles-auditor/`; delete only that folder when done, by its literal absolute path (keep the receipts in your evidence folder).
- `SPEAK_COACH_PORT=4183`, `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-alex-roles-auditor`. Browser runs with `--workers=1` or `2`; another job builds on this machine, so the load is high. A browser test that fails under load and passes alone is a flake: rerun it alone before you call it a failure, and say so.
- The models are in `~/.cache/speak-coach/models/` (shared; don't run any `models` script). Chromium 1259 is in the shared Playwright cache.
- Mac, zsh: no `systemd-run` or earlyoom; quote globs in flags (`--include='*.ts'`).
- Don't end your turn to wait on a long background run: that counts as your final report. Wait in foreground polls of at most 170 s per call until it exits.

## Return
`{verdict: clean | findings, ac_status[{ac, accepted, test, screenshot, evidence}], findings[{ac, claim, evidence}], ac_json, found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`.

`found_else`: other problems you see, one line each with evidence and severity; don't fix them.

Skill lessons: don't edit skills or memory; list reusable lessons in `skill_lessons` with `enforce` = `none` or a one-line proposal for a check (kind, what it checks, where it runs). An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
