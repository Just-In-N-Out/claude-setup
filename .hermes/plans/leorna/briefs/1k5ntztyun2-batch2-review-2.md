# REVIEWER brief, round 2 (scoped): company sign-in errors and wording, after a sibling's test-only fix on the batch-2 combined branch (ClickUp 1k5ntztyun2)

**Role:** REVIEWER, round 2, scoped. **Model:** Opus 5.5, effort high. Fresh, **report only**: change nothing in the worktree, commit nothing, push nothing, post nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2/review-2/`.

- Justin asked for five stories combined into one branch and checked **per story by separate agents** (`/home/justin/.hermes/plans/leorna/batch2/justin.json`). This story was reviewed clean at `7fa4e3e962e001817169ffc0526e9e76e36c1e47` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2/review-1/review.json`). Since then one commit landed on the shared branch: the admin plain words story's fixer changed only that story's test file.
- Worktree `/home/justin/Leorna/sprint12-batch2`, branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`. Range **`7fa4e3e962e001817169ffc0526e9e76e36c1e47..2d69ad060a38e517f417ea4d40c88e8d0629e04a`**. Check HEAD equals `2d69ad0…` first; if not, stop.

## Check

1. The range is that one commit and touches only `internal/web/admin_plain_words_test.go` (plus nothing of this story's files: compare `git diff --stat 7fa4e3e962e001817169ffc0526e9e76e36c1e47 2d69ad060a38e517f417ea4d40c88e8d0629e04a`).
2. Nothing in it changes this story's behaviour or tests: no shared helper, fixture, route registration or package-level `init`/`TestMain` this story's tests depend on; this story's AC tests still pass on `2d69ad060a38e517f417ea4d40c88e8d0629e04a` by exact anchored name, without a database (Docker Desktop may be down after a WSL restart: never start it; say if any of this story's AC tests needs Postgres and was not rerun). Find this story's AC test names in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2/plan-approved.md`. Go `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` and a private `GOCACHE` in your scratch (the shared build cache was damaged by the restart).
3. Commit author/committer is Justin's Leorna identity, no AI attribution line, no `.github/` or CLAUDE.md change, no server address, tenant id, token or email.

## Skills

`leorna`, `code-review-practice`, `review-fix-cadence` (severity scale). Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## Severity (Justin's scale)

P0/P1: security hole, guard bypass, false AC, wrong block breaking normal work. P2: a bug a real person could plausibly hit; anything that breaks an AC or the UI; a test that can't fail. P3: cosmetic, docs, deliberate-evasion-only. Every P0–P2 names a concrete real-use `scenario` of 5+ words.

## Write and return

1. `review-2/review.json`: `{"round": 2, "scope": "delta", "from": "7fa4e3e962e001817169ffc0526e9e76e36c1e47", "head": "2d69ad060a38e517f417ea4d40c88e8d0629e04a", "findings": [...]}` (ids `R2-<k>`; empty list is valid).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-batch2 --base 40cc7be970bd3dc5cec21b57c22be6201f573f47 /home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2` (exit 2 = your file is wrong: fix it).
3. Return `verdict`, findings, `ac_status` (this story's ACs with your head runs; live parts `not_run`), `found_else[]`, `skill_lessons[{skill, lesson, evidence, enforce}]` (don't edit skills or memory; empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

Never contact any server. Scratch `~/.cache/b2r2-un2/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). You cannot start other agents.
