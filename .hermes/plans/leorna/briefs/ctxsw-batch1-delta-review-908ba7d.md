# REVIEWER brief (short delta, combined batch head): last strict tests up to 908ba7d — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr13/` (`TMPDIR=/tmp/dr13`; delete both at the end). **Model:** Opus 5.6, effort high.

## What to review
`e8d7be88304879fdba131e38967a410a631ebfe8..908ba7d4c12f8189d00ab699256bd65e45d888ff` on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Three commits, three `_test.go` files, about 80 lines: check that yourself. Work in your own detached `git clone --shared` at `908ba7d`.
They close what the last review left open: R14-1 (jhu AC6: the newest of several notes is shown), R14-2 (jhu AC4: "Keep it off" with only one tool in use), jhu AC5 (the tip is printed once, also a day later), jhv AC5 ("Not now" on one chat leaves the next chat's offer alone). Fixer's report and proof: `evidence/1k5ntzu0jjv/fixer-5-combined/` (`gates/908ba7d/`, `mutants/LP*.log`, `bin/cats/last-pass.py`), earlier findings in `evidence/1k5ntzu0jhu/review-14/review.json`. Contracts: `evidence/<id>/plan-approved.md` with `justin-decisions.md`. All paths under `/home/justin/.hermes/plans/leorna/`.

## Look at
- Each changed assertion says what the approved plan says, with literals; none got weaker or vanished; no loop over zero cases.
- The day-later clock: does every step of AC5 still read the test's clock, and can a case pass or fail by the real time of day, a slow PC or a time zone?
- AC6's "3 days ago" and "5 minutes ago": can the assertion fail for another reason than the one named (kill graded by its line)?
- jhv AC5's second chat: would it also fail if the FIRST chat's "Not now" were ignored? Are the four places of the slip (offer file, `limits.Decline`, window, notification link) really each killed at the named line? Rerun these four and at least six more of the fixer's mutants, plus three of your own.
- **Known, not findings:** product behaviour that card 1k5ntzu0vj1 part 1 changes (`later-changes.md` beside the decisions). Mutants against sibling clauses that no assertion of the plan names are P3.
- **Gates** in your clone: `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range; the five named tests alone (jhu AC4, AC5, AC6; jhv AC3, AC5) once. `make check` last ran on e8d7be8 (exit 0): run it once on 908ba7d, in one turn, since nobody has.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; put all tests and mutants into one or two turns. One ClickHouse/MongoDB pair (`dr13-*`), removed with `docker rm -fv`. Every test program gets an empty HOME of its own (`HOME`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_*`). `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.
**A live run uses Justin's screen right now:** start nothing native on Windows, open no window.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "e8d7be88304879fdba131e38967a410a631ebfe8", "head": "908ba7d4c12f8189d00ab699256bd65e45d888ff", "findings": [...]}` (`feature-dispatch/references/review-loop.md` has the format; P0–P2 need a concrete real-use scenario or a test that can't fail):
   - `evidence/1k5ntzu0jjv/review-12/review.json` (round 12, ids R12-n)
   - `evidence/1k5ntzu0jhu/review-15/review.json` (round 15, ids R15-n)
   - `evidence/1k5ntzu0jhv/review-13/review.json` (round 13, ids R13-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone at 908ba7d> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. Live ACs are `not_run`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
