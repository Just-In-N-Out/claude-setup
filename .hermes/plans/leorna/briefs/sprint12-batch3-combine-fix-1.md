# FIXER brief: Sprint 12 batch 3 combined branch, lint finding

**Role:** FIXER. **Model:** Opus 5.5, effort high. Fresh agent. No push, no PR, no ClickUp, no server contact.

**Where:** combined branch `feat/1k5ntztyunh-sprint12-batch3-admin-console`, worktree `~/Leorna/sprint12-batch3`, head `ba62f1bda779a8cc150f43b6e3bb46e5413d76d2` (base GitHub main `4bf878b832b80bb08b159f1ee003ae353f99ce84`). Stop if the head differs. The combine report and logs: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-1/` (read `SUMMARY.txt`, `gates/01-make-check.log`, `gates/01b-lint-attribution-n1a-head.log`).

**The finding (from story 1k5ntztyn1a's own test file, not the combine):** `make check` stops at lint: golangci-lint 2.14.0 errcheck at `internal/web/audit_readable_postgres_test.go:146:27`, `defer response.Body.Close()` with the error unchecked. Verify it first (`receiving-code-review`), then fix it the way the repo's other tests close response bodies (grep for the existing pattern and copy it; don't add a `//nolint`). One commit on the combined branch, message `fix(1k5ntztyn1a): check the response body close error in the change history Postgres test`, normal `git commit`, no author override, no AI attribution lines.

**Then prove it:**
1. golangci-lint `run ./...` on the new head: 0 issues (log it).
2. The full gate set from `~/.claude/skills/leorna/references/gates.md` once more on the new head (`make check` must reach the end with EXIT=0), plus `make -k audit secrets library-check build`, in a single-branch scratch clone detached at the head, own Postgres container `fix-b3` (random password, db ending `_test`, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`, `docker rm -f -v` after), owned `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, all inside `flock ~/.cache/leorna-s12-pr-gates.lock`. `-timeout 45m` for `./internal/web`, `-timeout 3600s` for the `-json` DB stream, Chrome `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, private GOCACHE. Known flakes (`TestLibraryLiveFilterKeepsTicksInChromeWithPostgres`, `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome`, TempDir cleanup only): attribute them as combine-1 did, don't fix them.
3. n1a's five AC tests by exact anchored name on the new head, each with its own `--- PASS`, Postgres on (not SKIP).

Evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-fix-1/` with `SUMMARY.txt`, logs, scripts as `.txt`. Leave the worktree clean on the new head. Don't touch the six story branches or `delivery/stories.json`.

## Skills
`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules
Never print the server address, tenant ids, tokens or emails. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~130 s per call). You cannot start other agents.

## Report
`{status: ready-for-review|stopped, branch, worktree, head, fix_commit, lint{log, issues}, gates{log, exit}, n1a_ac_tests{…}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
