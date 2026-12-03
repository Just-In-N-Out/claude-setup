# BLIND AC AUDITOR (Opus 5.5, xhigh; read only): reviews-editor-stars (Mini)

Independently prove the approved acceptance criteria. You have never seen a builder, reviewer, fixer or verifier report. Stay blind: never open anything under `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-editor-stars/` except `plan-approved.md` and your own `auditor/` folder, nor HANDOFF, ledgers or session notes. Source and tests are read-only; commit nothing; start no agents. An AC fails when its own text is broken (its named test, or a realistic case its words cover); an edge case beyond its text goes in `found_else`.

## The only inputs
- Approved plan: `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-editor-stars/plan-approved.md` (AC1–AC6; AC6 is `(live)`, owed to Justin: mark it `not_run`). Use each exact test name the plan gives.
- Head `966f8f3bae1580f1c43e66e2d5d8fc8bf69fc290` (branch `reviews-editor-stars`), base `20c32ed9` (main), your own folder `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-editor-stars/auditor/` (new).

- AC5 is named-only: set `F2B_BDRY_CAPTURE` to the capture copy under `evidence/reviews-editor-stars/amend-1/receipts/` or `run/` (sha256 starts `f7a8f4da`; you may open that one file in the evidence folder) and `F2B_BASE_TREE` to your own `git archive` of 20c32ed9 with `node_modules` linked; the plan's Amendments list names both. Justin's `~/Downloads/bdryswi-com-*/` are read-only: `cp -a` before any use.

## Your copy
In your own worktree: `git checkout --detach 966f8f3bae1580f1c43e66e2d5d8fc8bf69fc290`, confirm `git rev-parse HEAD` and a clean `git status --porcelain --untracked-files=all`. Your `ac.json` names this head and base. Never write in any other worktree.

## Work
Load `engineering-best-practices`; read the project skill `~/.hermes/skills/software-development/figma-to-bricks/SKILL.md`; read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` and the report format at the top of its `scripts/ac-check.sh`; follow the blind auditor procedure there. For every runnable AC make your own head and base runs (base = a `git archive` of 20c32ed9 with the head's test files laid over it; log `HEAD=` first and `EXIT=` last; the named assertion must run, pass on head and fail on base for changed behaviour; a setup failure is not RED; preservation that correctly passes on base is `base_exempt` with a specific reason) and a screenshot (a real terminal image for a non-visual AC; for AC2, AC3 and AC5 the drawing of the still copy at 1440 and 390). Write `auditor/ac.json`, then self-check by copying your report and receipts to a fresh scratch folder and running `ac-check.sh` on them (no `--reviews`).

## Machine and safety
Follow the machine and safety rules in `/home/justin/.hermes/plans/figma-to-bricks/briefs/_reviewer-common-2026-11-15.md` (ignore its review parts; note its "Own HOME" line at the end: link chrome-for-testing, chrome-libs and the AVIF encoder into a temp HOME). Offline only; never load a live site; never read `~/.config/figma-to-bricks/site-passwords.json` or `alttext-key`. TMPDIR `~/.cache/res-aud` (≤ 24 characters). Unit runs and `npm run check` under a 9G scope, browser tests 4G one file at a time; the machine is loaded. A SIGTERM / 137 / 143 / "Killed" may be earlyoom: check `journalctl -u earlyoom` before reading it as a result.

Return `verdict` and `ac_status`, plus `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills or memory), ending with `MAIN SESSION: check and save these skill_lessons now.`
