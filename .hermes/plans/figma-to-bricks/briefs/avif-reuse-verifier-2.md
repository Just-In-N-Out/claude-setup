# VERIFIER (Opus 5.5, high; read only): avif-reuse on the fixed head (Mini)

You never saw the build or the fix. Load `engineering-best-practices`; read the project skill `~/.hermes/skills/software-development/figma-to-bricks/SKILL.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (the VERIFIER part) and the report format at the top of its `scripts/ac-check.sh`. Follow the machine and safety rules in `/home/justin/.hermes/plans/figma-to-bricks/briefs/_reviewer-common-2026-11-15.md` (ignore its review parts; "Own HOME" line: link chrome-for-testing, chrome-libs and the AVIF encoder). TMPDIR `~/.cache/avver2` (create it). Offline only; uploads only against `test/fixtures/wp-standin.ts` and the alttext.ai stand-in; never read `site-passwords.json` or `alttext-key`; never write the real `~/.config/figma-to-bricks/`. Source and tests read-only; commit nothing; start no agents.

## Inputs
- Approved plan (read-only): `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/plan-approved.md` (AC1–AC11; AC11 `(live)`, owed to Justin, paste check 3gf: `not_run`).
- Head `19ddb0833b75a7f58e493c951fefd9fa23db87c5` (branch `avif-reuse-fix1`: the job plus fixer 1's closing-line fix, Justin's "Fix it first"), base `20c32ed9`. In your own worktree: `git checkout --detach 19ddb0833b75a7f58e493c951fefd9fa23db87c5`, clean.
- Your folder: `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/verifier/` (new; the round-1 verifier's work on eb0eb0b4 is in `verifier-r1-eb0eb0b/`, which you may read to reuse its probes, not as proof).

## Work
Re-run the gates (`npm run check` 9G, no `F2B_*` exported; the plan's six web files one at a time, 4G, no-network namespace); for every runnable AC run its named test on the head and on a base tree (`git archive` of 20c32ed9 with the head's test files laid over it), logs with `HEAD=` first and `EXIT=` last; changed behaviour must fail on base by its own assertion; a keep-as-before guard (AC6, AC10) that rightly passes on base is `base_exempt` with a mutant proving it can fail; a terminal capture per AC. Write `verifier/ac.json` in ac-check.sh's format plus `ac_status`, and self-check with `ac-check.sh` on a scratch copy (no `--reviews`). Known load flakes are in `references/testing-pitfalls.md`: rerun alone before calling one real; a SIGTERM/137/143/"Killed" may be earlyoom.

Return `verdict` and `ac_status`, plus `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills or memory), ending with `MAIN SESSION: check and save these skill_lessons now.`
