# FIXER brief 1: taking back a share deletes the copy (ClickUp 1k5ntzu0xe6, part 1 with 1b) — leorna-control-plane

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. **Findings:** `evidence/1k5ntzu0xe6/review-1/review.json` and `review-1/logs/` (probes you can reuse). **Your evidence:** `evidence/1k5ntzu0xe6/fixer-1/`.

## Where
Worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, branch `feat/1k5ntzu0xe6-revoke-deletes-copy`, head `4e90e86dbf6c9fb5139be25d767661e2cb631b28`. Only you write there. Never `main`, never rebase.

## Fix (verify each finding first)
1. **R1-1 (P2): the server waits longer than the app.** The app gives up after 15 s (`login/manager.go:138` in leorna-client), the server waits up to 20 s for the upload's delete before it answers a share. The person reads "could not be shared" although the share is live, and may share it twice. Make the whole request answer well inside 15 s from its start (about 10 s), whatever the stores do; what is left over goes to the nightly clean-up, as the plan says. Look at **every** route this card gave a wait: taking back a share, the administrator's take-back, and the share itself. What a take-back answers when its delete can't finish in time must stay what the plan says (AC3: a failed delete changes nothing and says so).
   - Tests: a store that HANGS, not only one that refuses at once, in AC4 and for the take-back; an HTTP client with the app's 15 s as the measure; literals. After a hang, pressing Share again must give a sentence that helps, and not a second share: look at what the retry does today (503 "being deleted" until the night) and choose the smallest thing that is right for the person; write it under rulings.
   - Comment, README ("20 seconds"), AC1's time window and `builder/live-steps.md` D 2 ("close to 30") follow.
2. **R1-2 (P3):** a test that fails without the `FOR UPDATE`: two take-backs at once give one 204, one 404 and one history line.
3. **R1-3 (P3):** the README says exactly which text can reach the new 400.
One commit per finding, `fix(1k5ntzu0xe6): …`, each test seen failing first, one break per new clause.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn; a hanging store should be tested with a short limit set from the test, not with real waits of 15 s where that proves the same. Your own Postgres database (`*_test` in `leorna-test-pg`, made before the first run, dropped at the end); one ClickHouse/MongoDB pair `xe6f1-*`, removed with `docker rm -fv`. Scratch `~/.cache/xe6f1/`, `TMPDIR=/tmp/xe6f1`, deleted at the end. Every test program gets an empty HOME of its own; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`.
**Gates on the final head:** gofmt, vet, lint, contract check, gitleaks, the story tests one by one with real PostgreSQL, the db packages, `internal/knowledge/...` with real stores, `GOFLAGS=-timeout=3600s make -k check` once (red only for `TestGitHistoryComparesMainCommits`, this PC's git guard, also on the base).

## Skills (load each one in full, say so)
`leorna` (fixer rules), `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `authorized-write-safety`, `api-contract-drift-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never `CLAUDE.md`, no `.github/`. Never push or post; no live server, no cloud resource, nothing on Windows. Another agent rehearses the update locally on `4e90e86` (`~/.cache/xe6l`, containers `xe6l-*`): don't touch its things. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status, head, commits[], fixed[{id, test, red, green, breaks}], rejected[], rulings[], ac_status[], gates[{name, exit}], found_else[], skill_lessons[]}`. Small finds go to `evidence/1k5ntzu0xe6/follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
