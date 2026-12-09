# FIXER brief, round 1: Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q)

**Role:** FIXER after review round 1 for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh agent.

- Worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, head now `11d631be29c0bdf220b1f3df19342752e960c1a3`, base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Check the head before you start.
- Approved plan (read-only): `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md`; Justin's "go" with every ⭐ answer: `justin-go.json` beside it.
- The review: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/review-1/review.json` and the referee's verdict `review-1/referee.txt` (`REVIEW AGAIN: 1 P0-P2 finding`). Probes and mutant logs are in `review-1/`.

## What to fix

**Only R1-1 (P2)**, `internal/launcher/teardown.go:101`: the sign-in check after the resource teardown uses the 2-minute refresh window (`SessionNeedsRefresh`) instead of the sign-in's real end, so with about 2m00s–2m15s left at the click the resources are deleted, no IAM request is tried, the message says the sign-in "expired" while it is still valid, and every later click repeats it. Reviewer's fix direction: compare with the real end after the resources (and on a retry), or simply try the IAM step. Verify the finding first (`receiving-code-review`): reproduce it with a failing test (the reviewer's probe `TestR1ProbeSignInStillValidAfterResources` in `review-1/probes-head.log` shows the setup), then fix, then GREEN. Keep the plan's Q3-A answer intact: **a Delete clicked when the sign-in is already too short refuses before deleting anything** (AC8). The message after resources must be true at that moment. If you judge the finding wrong, say so with evidence instead of changing code.

The five P3 findings (R1-2 … R1-6) are follow-ups: do not fix them.

## How

- Skills, in order: `leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
- Test first: a named test that fails on `11d631b` for this reason, then the fix. Kill a deliberate break of the changed check (mutation runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; a Go `-overlay` mutant never reaches a test that parses source from disk).
- Fakes only: **never run the launcher, the audit or any Scaleway call against a real account.**
- Gates on the new head: `make check` with Postgres really running (your own disposable container `pg-x6q-fix1`, a random password, a free port; remove it after), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, plus `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`. Logs in `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/fixer-1/` with `EXIT=` lines; if an AC's picture changes, retake it there (no banner, made-up IDs only).
- Commit `feat(1k5ntztyx6q): …` with git's own identity (no `-c user.*`, `--author`, env overrides; no `Co-Authored-By`/AI lines). Never push, PR, write to ClickUp, touch `.github/` or `delivery/stories.json`.
- Scratch `~/.cache/s12-4f1/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Stop at `ready-for-next-review` and report

`{status, head, commits[], findings[{id, verdict: fixed|rejected, test, red_log, green_log, evidence}], gates{log, exit}, mutants{log, killed, survived}, found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
