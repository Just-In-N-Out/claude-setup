# REVIEWER brief, round 3 (scoped): raw JSON error pages, main bring-in with a resolved conflict (ClickUp 1k5ntztyukc, with 1k5ntztyn15)

**Role:** REVIEWER, round 3, scoped. **Model:** Opus 5.5, effort high. Fresh, **report only**: change nothing in the worktree, commit nothing, push nothing, post nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/review-3/`.

- Worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, branch `feat/1k5ntztyukc-raw-json-errors` (never pushed). Range **`8bd45c6a197b2642db449d1a5cde8134c660a246..f69a1ab74571066fb4f0aeea6132283798e48f01`**: one merge commit bringing main `85adf0801437bf8554fe69abec4e9136ff3e6feb` (PRs #160–#186 and #168, the dev-mode sign-in page) into the branch, **with one hand-resolved conflict in `internal/web/audit.go`** (the `auditTemplate` line: this story's inline filter errors + main's local-time script from 1k5ntztyuhc). `8bd45c6` was reviewed clean (round 2) and ALL ACCEPTED 9 of 9. Check HEAD equals `f69a1ab…` first; if not, stop.
- Justin asked (2026-12-12) for the next PR with the branch brought up to date. The fixer's evidence is `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/bring-main-1/` (logs, `resolution-remerge-diff.log`; don't trust its prose; prove it yourself).

## Check

1. The resolution: `git show --remerge-diff f69a1ab` shows only `audit.go`; prove the resolved line is exactly both sides' edits together (nothing dropped, nothing added) and every other file is git's clean 3-way result (`git merge-tree --write-tree 8bd45c6 85adf08` prints a tree that differs from `f69a1ab^{tree}` only in `audit.go`). Story patch survived (`git diff -U0 4a3a8fd 8bd45c6` vs `git diff -U0 85adf08 f69a1ab`, index/@@ stripped); no duplicate migration numbers.
2. Behaviour on the merged head: the Change history page with bad filter input shows this story's inline errors (notice, `aria-invalid`, field error) **and** main's local-time display works (script runs under the page nonce/CSP); every other form the story covers (workspace, team, project, duplicate team name 409) still shows inline errors; main's #168 sign-in page does not break the story's flows (a visitor is asked to sign in first). Read the code paths and run your own probe, with base `85adf08` as the control.
3. Gates on the head: `make check` with Postgres really running (your own container `rev3-ukc`, random password, `_test` db, free port, removed after; `tofu` 1.12.6 on PATH; Go `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`; read `~/.claude/skills/leorna/references/gates.md` first), and AC1–AC9 by exact names from `plan-approved.md`, each log with `--- PASS: <name>`.
4. Commit identity Leorna, no AI attribution, no `.github/` or CLAUDE.md change, no server address/tenant id/token/email.

## Skills

`leorna`, `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `review-fix-cadence` (severity scale), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## Severity (Justin's scale)

P0/P1: security hole, guard bypass, false AC, wrong block breaking normal work. P2: a bug a real person could plausibly hit; anything that breaks an AC or the UI; a test that can't fail. P3: cosmetic, docs, deliberate-evasion-only. Every P0–P2 names a concrete real-use `scenario` of 5+ words.

## Write and return

1. `review-3/review.json`: `{"round": 3, "scope": "delta", "from": "8bd45c6a197b2642db449d1a5cde8134c660a246", "head": "f69a1ab74571066fb4f0aeea6132283798e48f01", "findings": [...]}` (ids `R3-<k>`; empty list is valid).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztyukc-raw-json-errors --base 85adf0801437bf8554fe69abec4e9136ff3e6feb /home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn` (exit 2 = your file is wrong: fix it).
3. Return `verdict`, findings, `ac_status` for AC1–AC9 (local runs on this head; the live server is not yours: a deployer is putting this head on it now, so don't contact it), `found_else[]`, `skill_lessons[{skill, lesson, evidence, enforce}]` (don't edit skills or memory; empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

Never contact any server. Scratch `~/.cache/s12-2r3/`. You cannot start other agents.
