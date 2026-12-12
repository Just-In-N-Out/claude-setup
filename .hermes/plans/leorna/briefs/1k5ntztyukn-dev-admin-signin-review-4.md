# REVIEWER brief, round 4 (scoped): Dev Admin sign-in, second main bring-in (ClickUp 1k5ntztyukn)

**Role:** REVIEWER, round 4, scoped. **Model:** Opus 5.5, effort high. Fresh, **report only**: change nothing in the worktree, commit nothing, push nothing, post nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/review-4/`.

- Worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin` (PR #168, not pushed since `8034e88`). Range **`8034e8813817d1e2e3de62b782afc83fb1eec0c5..2c5e68997b3922d41b613ee9f4f2755b30da8273`**: one merge commit bringing main `d54d2a935b32b0aec8fed90994288ffbc3fa9591` (PRs #169–#186) into the branch, no fix commits. `8034e88` was reviewed clean (rounds 2–3) and ALL ACCEPTED. Check HEAD equals `2c5e689…` first; if not, stop.
- Justin asked (2026-12-12) to update main and re-run/re-check the first PR. The fixer's evidence is `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/bring-main-2/` (you may read its logs; don't trust its prose; prove it yourself).

## Check

1. The merge is git's own: `git merge-tree --write-tree 8034e88 d54d2a9` equals `2c5e689^{tree}`; files changed on both sides (only `internal/web/handler.go` per the fixer) are the clean 3-way result; the story's patch survived (compare `git diff -U0 804389d 8034e88` with `git diff -U0 d54d2a9 2c5e689`, index/@@ lines stripped); no duplicate migration numbers.
2. Main's new routes, pages and templates behave right under the story's dev-mode sign-in rules: no visitor signed in automatically, no `/dev/login` hop, page routes end on the sign-in page, form posts answer 401. Run your own probe over every new route main added (`git diff 804389d d54d2a9 -- internal/web/handler.go`), with base `d54d2a9` as the control. Both sides edited the admin-home template area (main's time display, the story's demo notice): check both render together.
3. Gates on the head: `make check` with Postgres really running (your own container `rev4-ukn`, random password, `_test` db, free port, removed after; `tofu` 1.12.6 on PATH; Go `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`; read `~/.claude/skills/leorna/references/gates.md` first), and AC1–AC5 by exact names from `plan-approved.md`, each log with `--- PASS: <name>`.
4. Commit identity Leorna, no AI attribution, no `.github/` or CLAUDE.md change, no server address/tenant id/token/email.

## Skills

`leorna`, `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `review-fix-cadence` (severity scale), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## Severity (Justin's scale)

P0/P1: security hole, guard bypass, false AC, wrong block breaking normal work. P2: a bug a real person could plausibly hit; anything that breaks an AC or the UI; a test that can't fail. P3: cosmetic, docs, deliberate-evasion-only. Every P0–P2 names a concrete real-use `scenario` of 5+ words.

## Write and return

1. `review-4/review.json`: `{"round": 4, "scope": "delta", "from": "8034e8813817d1e2e3de62b782afc83fb1eec0c5", "head": "2c5e68997b3922d41b613ee9f4f2755b30da8273", "findings": [...]}` (ids `R4-<k>`; empty list is valid).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztyukn-dev-admin-signin --base d54d2a935b32b0aec8fed90994288ffbc3fa9591 /home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn` (exit 2 = your file is wrong: fix it).
3. Return `verdict`, findings, `ac_status` for AC1–AC5 (local runs on this head; the live server is not yours: a deployer is putting this head on it now, so don't contact it), `found_else[]`, `skill_lessons[{skill, lesson, evidence, enforce}]` (don't edit skills or memory; empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

Never contact any server. Scratch `~/.cache/s12-1r4/`. You cannot start other agents.
