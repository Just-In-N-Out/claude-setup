# FIXER brief, round 1: Admins read the admin home and Teams in plain words, without raw ids (ClickUp 1k5ntztyuna), on the Sprint 12 batch-2 combined branch

**Role:** FIXER. **Model:** Opus 5.5, effort high. Fresh agent.

**Context:** Justin asked for five stories built one agent each, combined into one branch, then reviewed, verified and audited **per story by separate agents** (record `/home/justin/.hermes/plans/leorna/batch2/justin.json`; method `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`). This story's round-1 review found one P2. You fix only that, on the combined branch.

- Worktree `/home/justin/Leorna/sprint12-batch2`, branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`, HEAD must be `7fa4e3e962e001817169ffc0526e9e76e36c1e47` (base `40cc7be970bd3dc5cec21b57c22be6201f573f47`). If not, stop.
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/plan-approved.md` (AC1–AC5).
- Review: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/review-1/review.json` and its logs (`mutants-story-tests.log`, `mutants-whole-package-nodb.log`).

## The finding to fix

**R1-1 (P2), `internal/web/admin_plain_words_test.go:366` (also `:249-258`):** AC5's test checks the hidden `userId` beside the Remove button and then posts a hand-built path, so a Remove form addressing the wrong team passes (mutant N5: `action="/admin/teams/{{.ID}}/members/remove"` with the member's id in the team's place, survived). AC2's "forms still carry their ids" reads one Add form, one Delete form and no Remove address, so every row's Add form posting to the first team passes too (mutant N13, survived). The page code on the head is right; the tests are the gap.

**Do:** verify the finding first (`receiving-code-review`): reproduce N5 and N13 surviving on the head with `go test -overlay` under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Then change only the tests: AC5 takes the Remove form's `action` (and hidden fields) from the rendered row and posts to exactly that; AC2 requires each team row's own Add, Remove and Delete addresses. Show N5 and N13 now killed by the AC test's own assertion, the unmutated tests green, and the AC tests still failing on base `40cc7be` for the right reason (copy the test file onto a `git archive` of the base). Keep test names unchanged (the plan names them). Do not change page code unless the verification proves it wrong (then stop and report).

The P3s (R1-2, R1-3) are follow-ups: don't fix them.

## Checks

- Story tests by exact anchored name, and `go test -count=1 ./internal/web/` with no database URL (Docker Desktop is down after a WSL restart; do not start it). Note the DB-backed package run as not rerun; the change is test-only.
- `go vet ./internal/web/`, `gofmt -l`.
- Go: `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, and a private `GOCACHE=~/.cache/b2f1-una/gocache` (the shared Go build cache was damaged by the WSL restart). Scratch `~/.cache/b2f1-una/`.

## Commit

One commit, `test(1k5ntztyuna): AC2 and AC5 read each row's form addresses from the page`, normal `git commit` in the worktree (Justin's Leorna identity from the repo config, no author override, no AI attribution lines). Never push, never touch `delivery/stories.json`, `.github/` or CLAUDE.md, never change the five original story branches. Leave the worktree clean.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print a server address, tenant id, token or email. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Foreground polls under ~130 s. You cannot start other agents.

## Report

`{status: fixed|stopped, head, commit, findings[{id, verdict: fixed|pushed-back, evidence}], mutants{N5, N13, others}, base_check, tests{log, exit}, not_run[], found_else[], skill_lessons[]}`, evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/fixer-1/`. Skill lessons: don't edit skills or memory; list `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
