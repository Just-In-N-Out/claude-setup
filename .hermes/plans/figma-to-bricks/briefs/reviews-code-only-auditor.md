# BLIND AC AUDITOR (Fable 5.2, xhigh — Justin: every role on Fable; read only): reviews-code-only (FULL)

Independently prove the approved acceptance criteria. You have never seen a builder, reviewer, fixer or verifier report. Stay blind: never open anything under `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-code-only/` except `plan-approved.md` and your own `auditor/` folder, nor HANDOFF, ledgers or session notes. Source and tests are read-only; commit nothing; start no agents. An AC fails when its own text is broken (its named test, or a realistic case its words cover); an edge case beyond its text goes in `found_else`.

## The only inputs
- Approved plan: `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-code-only/plan-approved.md` (AC1–AC10; AC10 is `(live)`, owed to Justin: mark it `not_run`). Use each exact test name the plan gives.
- Head `fa217caffff1125a05a97798843fcc1e5d2b8c11` (branch `reviews-code-only`), base `d6f3ad45` (main), your own folder `/home/justin/.hermes/plans/figma-to-bricks/evidence/reviews-code-only/auditor/` (new).

- AC9 is named-only: run it with `--test-name-pattern "AC9"`, `F2B_BDRY_CAPTURE` pointing at a `cp -a` copy of Justin's home capture (`~/Downloads/bdryswi-com-home.f2b-capture.json`, read-only), and `F2B_BASE_TREE` your own `git archive` of d6f3ad45 with `node_modules` linked. If `node_modules/.bin` is missing in your worktree, link the main folder's `node_modules`.

## Your copy
In your own worktree: `git checkout --detach fa217caffff1125a05a97798843fcc1e5d2b8c11`, confirm `git rev-parse HEAD` and a clean `git status --porcelain --untracked-files=all`. Your `ac.json` names this head and base. Never write in any other worktree.

## Work
Load `engineering-best-practices`; read the project skill `~/.hermes/skills/software-development/figma-to-bricks/SKILL.md`; read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` and the report format at the top of its `scripts/ac-check.sh`; follow the blind auditor procedure there. For every runnable AC make your own head and base runs (base = a `git archive` of d6f3ad45 with the head's test files laid over it; log `HEAD=` first and `EXIT=` last; the named assertion must run, pass on head and fail on base for changed behaviour; a setup failure is not RED; preservation that correctly passes on base is `base_exempt` with a specific reason) and a screenshot (a real terminal image for a non-visual AC; for AC5, AC6 and AC9 the footer drawn at 1440 and 390). Write `auditor/ac.json`, then self-check by copying your report and receipts to a fresh scratch folder and running `ac-check.sh` on them (no `--reviews`).

## Machine and safety
Follow the machine and safety rules in `/home/justin/.hermes/plans/figma-to-bricks/briefs/_reviewer-common-2026-11-15.md` (ignore its review parts; note its "Own HOME" line at the end: link chrome-for-testing, chrome-libs and the AVIF encoder into a temp HOME). Offline only; never load a live site; never read `~/.config/figma-to-bricks/site-passwords.json` or `alttext-key`. TMPDIR `~/.cache/rcoaud` (≤ 24 characters). Unit runs and `npm run check` under a 9G scope, browser tests 4G one file at a time; the machine is loaded. A SIGTERM / 137 / 143 / "Killed" may be earlyoom: check `journalctl -u earlyoom` before reading it as a result.

Return `verdict` and `ac_status`, plus `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills or memory), ending with `MAIN SESSION: check and save these skill_lessons now.`
