# COMBINE 2: three finished pieces onto the joined branch (context switching, leorna-client)

You are the COMBINER. Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-context-switching-joined`, branch `feat/1k5ntzu0vj1-context-switching-joined`, head `7720a94` (you are the only writer there). You join; you don't redesign. A bug you find goes to "main" with file and line.

**Load with the Skill tool:** `leorna` (builder; skip ClickUp and hand-over), `engineering-best-practices`, `test-driven-development`, `git-commit-rules`.
**Read:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3: 8 processors), `ctxsw-test-gaps-ruling.md`; `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch), `feature-dispatch/references/batch-combine.md`; `ctxsw-joined/later-changes.md`, `ctxsw-joined/combine-1/merges.md`, `ctxsw-joined/fixer-1/join-notes.md` and `words.md`.

## Merges, in this order, each a merge commit with a message in plain words
1. **`9e10febdabc750a7539df68d9097e5e761b50047`** (1k5ntzu0vj1 part 1, fixer 11). Two test files conflict: `chatupload/small_fixes_pick_unnoted_ac_test.go`, `chatupload/small_fixes_pick_unread_ac_test.go`. Notes: `1k5ntzu0vj1/part1/fixer-11/join-notes.md`, `words.md`, `ways-to-fail.md`; the rules in `part1/later-changes.md`.
2. **`feat/1k5ntzu0vgc-fix10`**, only when "main" tells you its final commit (it is in its last checks). Notes: `1k5ntzu0vgc/fixer-10/join-notes.md`; rules in `1k5ntzu0vgc/later-changes.md`. A trial merge had no conflict.
Never `main`, no rebase.

## For each merge
- Conflicts solved by hand: both sides' meaning kept; `git diff --check`; per file one line in `combine-2/merges.md` with what was kept from each side. No expected answer of an approved test changes; if one must, ask "main".
- **Seams nobody could see alone, a row or probe for each:** a chat open in two terminals against 1k5ntzu0vj1's "which chat is this terminal's" (AC12, AC16) and against 1k5ntzu0vgc's lost end of a file (a crash while two windows are open; the closing line lost; an answer to `! ls` in the other window); `readChat` and "the reading breaks off" on the joined reader.
- A crash with two terminals open in the random days: 30,000 once, in parts with their own seeds, the committed count as today.

## Runs
After merge 1: the changed packages in short mode, AC12, AC16, AC3 of 1k5ntzu0vj1, AC1 and AC6 of 1k5ntzu0v9x, lint, vet for Linux and Windows. While you wait for merge 2: the seams.
After merge 2, on the final head: every cited AC test by exact name with -race and real servers, all packages, lint, vet for Linux, Windows and macOS, the cgo type check of the tests for macOS and Windows, page tests, gitleaks, authors, no `.github/` or `CLAUDE.md`. The real tools (`LEORNA_REAL_TOOLS=1`, only through the closed-network tools, `nonet.sh check` first, scratch homes, made-up chats): AC8 of 1k5ntzu0v9x whole.
**Look at this one closely:** fixer 1's last full AC8 run was red in two scenes ("a plan of Claude Code", "the first answer saved early"): the next question stayed in Codex's input box for 90 s; four runs after it were green, the cause is not proven (`fixer-1/real/`, `real-again/`, `real-probe/`). Run AC8 whole three times. If it comes back: keep the files and the screen, and find the cause (does Codex get the key, does it still draw, is something open over the box?). A person whose first Enter does nothing after a switch would be a real bug; a test that types too early is not.
No `make check`, no native Windows run.

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`cb2-*`); scratch `~/.cache/cb2/` and `TMPDIR=/tmp/cb2`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No push. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Evidence:** `~/.hermes/plans/leorna/evidence/ctxsw-joined/combine-2/`.
**Report:** `status: ready-for-review`, merge commits, conflicts and how they were solved, the seams with their rows, runs with exit codes, `ac_status[]`, changed approved tests, what the reviewer should look at first, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). End with: `MAIN SESSION: check and save these skill_lessons now.`
