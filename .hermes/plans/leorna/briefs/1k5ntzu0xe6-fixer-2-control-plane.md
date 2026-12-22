# FIXER brief 2: taking back a share deletes the copy (ClickUp 1k5ntzu0xe6, part 1 with 1b) — leorna-control-plane

**Dispatch only after Justin's yes, recorded in `evidence/1k5ntzu0xe6/review-2/justin.json`.**
**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. **Findings:** `evidence/1k5ntzu0xe6/review-2/review.json` with its probes in `review-2/logs/`. Fixer 1's rulings: `evidence/1k5ntzu0xe6/fixer-1/`. **Your evidence:** `evidence/1k5ntzu0xe6/fixer-2/`.

## Where
Worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, branch `feat/1k5ntzu0xe6-revoke-deletes-copy`, head `1232f409ec2a6ba6dac7483de03b53fcbd2cc4ad`. Only you write there. Never `main`, never rebase.

## Fix (verify each finding first)
1. **R2-1 (P2): a slow line can no longer upload.** The 10 s limit also counts the time the app needs to send the text. Start the limit of an upload when its text has been read, capped so that the answer still comes within about 14 s of the request's start (the app gives up at 15 s). Look at every route the limit was put on (upload, share, both take-backs) and say for each whether a slow body matters. Tests with a slow body through the real route at 1300, 1100 and 1000 kbit/s for a full part of 1.5 MiB (a faster clock is fine where it proves the same), the hanging store still answers in time, and both together (slow body AND hanging store) answer before 15 s.
2. **R2-3 (P3, taken along because it touches the card's promise): a taken-back share can come back.** When a NEW share is stored and `useUpUpload` marks 0 rows, roll back and answer 404. The retry branch keeps accepting 0 rows. First look which existing store tests publish without an upload row. Test: the reviewer's exact order (request 1 held after its reads; pressed again, 201; taken back, 204; request 1 goes on) ends with 0 shares and no text left in any of the three stores. Pressing Share again after a lost answer must still give the same one share (fixer 1's tests stay green unchanged).
3. **R2-2 (P2): the test run may hit Go's 600 s per package.** `-timeout 20m` in the `test` target of the `Makefile`; nothing under `.github/`. Beside it, make the story's own tests in `internal/web` cheaper where that proves the same (about 100 s now): name the seconds before and after.
One commit per finding, `fix(1k5ntzu0xe6): …`, each test seen failing first, one break per new clause. README, contract text and `builder/live-steps.md` follow the behaviour (the new head's id too). R2-4, R2-5 and R2-6 are follow-ups; don't fix them.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn (a turn waits about an hour, so type-check everything first); slow only your own test program (`CPUQuota=50%`), never busy loops. Your own Postgres database (`*_test` in `leorna-test-pg`, made before the first run, dropped at the end); one ClickHouse/MongoDB pair `xe6f2-*` with the ClickHouse database created first, removed with `docker rm -fv`. Scratch `~/.cache/xe6f2/`, `TMPDIR=/tmp/xe6f2`, deleted at the end. Every test program gets an empty HOME of its own; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Single PostgreSQL commits on this PC stalled 3 to 8 s today: read a red with that in mind.
**Gates on the final head:** gofmt, vet, lint, contract check, gitleaks, the story tests one by one with real PostgreSQL, the db packages, `internal/knowledge/...` with real stores, and **plain `make -k check` without a `-timeout` in GOFLAGS**, once.

## Skills (load each one in full, say so)
`leorna` (fixer rules), `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `authorized-write-safety`, `api-contract-drift-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never `CLAUDE.md`, no `.github/`. Never push or post; no live server, no cloud resource, nothing on Windows. Containers `xe6l-*` and `~/.cache/xe6l` belong to the update rehearsal: don't touch them. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status, head, commits[], fixed[{id, test, red, green, breaks}], rejected[], rulings[], ac_status[], gates[{name, exit}], found_else[], skill_lessons[]}`. Small finds go to `evidence/1k5ntzu0xe6/follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
