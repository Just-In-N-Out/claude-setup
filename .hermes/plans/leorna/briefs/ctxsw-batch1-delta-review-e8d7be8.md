# REVIEWER brief (delta, combined batch head): stricter tests up to e8d7be8 — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr12/` (`TMPDIR=/tmp/dr12`; delete both at the end). **Model:** Opus 5.6, effort high.

## What to review
`a8059a6fa69961d73a101463cb227c6e21937704..e8d7be88304879fdba131e38967a410a631ebfe8` on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Five commits, 31 files, all `_test.go`: check that yourself. Work in your own detached `git clone --shared` at `e8d7be8`.
They answer the blind auditor of 1k5ntzu0jjv (`evidence/1k5ntzu0jjv/auditor-6/`, `ac-check-a8059a6.txt`: expected exit codes were read from product constants) and the survivors of the jhu and jhv verifiers (`evidence/1k5ntzu0jhu/verifier-5/`, `evidence/1k5ntzu0jhv/verifier-5/`). Fixer's brief `/home/justin/.hermes/plans/leorna/briefs/ctxsw-batch1-fixer-9-combined.md`; evidence `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/fixer-5-combined/` (`clause-sweep.md`, `mutants/`, `gates/e8d7be8/`). Contracts: each story's `evidence/<id>/plan-approved.md` with `justin-decisions.md`.

## Look at
- **Every literal is the plan's value,** not a copy of what the product does today: exit codes, ids, states, file names, hook lines, answers, the 10 and 15 minutes. Compare each with the approved plan's text. A literal the plan does not name is fine when it is named as such; a literal that contradicts the plan is a finding.
- **No assertion got weaker or vanished** in the rewrites (`hook_switch_ac_test.go` moved about 340 lines): compare the old and new checks one by one, and look for loops over zero cases, cases that skip, a check that now runs for one tool only.
- **New cases fail for the stated reason:** the age windows (9m59s and 10m1s; 14 and 16 minutes with the file's own change time), two chats waiting for a save at once, the older helper id, the extra request, the card while the command is missing. Can any of them fail or pass by timing on a slow PC?
- **Mutants:** rerun at least 12 of the fixer's 59 of your choice over the three stories, plus 6 of your own on clauses the sweep lists as thin (jhu AC1, AC3, AC4, AC5, AC6; jhv AC5). Judge the survivors it left by id: is each reason true?
- **The three Windows-only test files** (`limits/ac10_windows_test.go`, `ac11_windows_test.go`, `toolhooks/switch_windows_test.go`): read and vet them; the verifiers run them natively. Run nothing on Windows.
- **Known, not findings:** product behaviour that vj1 part 1 will change (`later-changes.md` beside the decisions); each story is checked against its own text until then.
- **Gates** in your clone: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over the range. `make check` and 42 tests by exact name ran on this head: open `gates/e8d7be8/`, confirm they are real (exit, date, head, tally, 0 skipped among the 42), don't rerun them all. Run the changed AC tests of each story once yourself.

## Load
The PC is short of memory and several agents share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 10 minutes a turn: put several tests or mutants into one turn. At most one ClickHouse/MongoDB pair (`dr12-*`), removed with `docker rm -fv`. `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "a8059a6fa69961d73a101463cb227c6e21937704", "head": "e8d7be88304879fdba131e38967a410a631ebfe8", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail; `feature-dispatch/references/review-loop.md` has the format and wins if this line differs):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-11/review.json` (round 11, ids R11-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-14/review.json` (round 14, ids R14-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-12/review.json` (round 12, ids R12-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone at e8d7be8> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. Live ACs are `not_run`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
