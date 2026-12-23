# BUILDER brief: 1k5ntzu13x7, switching chats from the terminal works on Mac — leorna-client

**Role:** builder, part 1 (tasks 1 to 6 on this PC). **Model:** Opus 5.6, effort xhigh. Fresh.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu13x7/plan-approved.md` (AC1 to AC11, AC11 live) and `justin-decisions.md` beside it (go, ⭐ A for Q1 to Q4). Read the whole plan first; it names files, lines, prototypes and breaks. Prototypes: `evidence/1k5ntzu13x7/planner/` (`key_darwin-prototype.go.txt`, `shell-block-prototype.go.txt`, `darwin-check.txt`).
**Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu13x7/builder/`.

## Where you build
- Make your own worktree: `git -C /home/justin/Leorna/leorna-client worktree add -b feat/1k5ntzu13x7-switch-on-mac /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-switch-on-mac 0c3098a384a555953f087c13720f4d9c06ea21aa`. That start is the newest head of 1k5ntzu0vgc (it holds v9x, vj1 part 1 and vgd); its review isn't closed yet, so a later head gets merged in when the main session sends the id. Never merge or rebase `main`; never touch another worktree or branch. The line numbers of the plan are from `0674732`: find the places again.
- Copy `CLAUDE.md`'s exclusion as the other worktrees have it (never commit a `CLAUDE.md`).

## Order
1. **Tasks 1 to 3 first** (build script, `terminals/key_darwin.go`, the command with link, PATH block, remove, read-only rule). They give the first build the MacBook can try (M0). Test first, one commit a task, all three breaks lists of the plan that belong to them. When they are committed and the light gates and the type checks for both Macs are green: send the main session the id at once (SendMessage to `main`). You don't push: the main session does.
2. Then tasks 4, 5 and 6, each its own commit, id again.
3. Task 7 and the test files of task 8 as far as they can be written and type-checked here; nothing after task 3 is final before M0's answers. Leave what depends on a **[Mac]** fact behind one clear place and list it in `builder/open-for-the-mac.md` (fact, file and line, what changes for each answer).
4. README and the long gates come after M0, not now.
Windows, WSL and Linux must not change: say for every changed shared file why its behaviour there is the same.

## Test time and load
The biggest package had to be made faster today: `./chatupload -race` must stay well under Go's 600 s at 4 processors (253 s now). Let your tests run side by side, no real waits, no Chrome where it isn't needed. Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn; everything under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a `-timeout`. Small package tests (`./chatupload/command`, `./chatupload/terminals`, `./toolconnector`) and type checks may run by hand under that cap. `evidence/1k5ntzu0vgd/fixer-1/tools/tc-os.sh <folder>` type-checks macOS and Windows with cgo without building. Scratch `~/.cache/mac1/`, `TMPDIR=/tmp/mac1` (short paths), deleted at the end. Folder variables as `"${dir:?}"`. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`.

## Skills (load, say so)
`leorna` (BUILDER role), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the pick and the remove are guards), `security-best-practices`. Read `leorna/references/gates.md`, `references/repeat-mistakes.md` of `leorna` and of `feature-dispatch` before you start.

## Rules
Commits `feat(1k5ntzu13x7): …` / `test(…)`, plain `git commit`, no author override, no AI or co-author lines. No `.github/` change, no new dependency beyond what the plan names. Never push, post, or touch a server, Justin's real `~/.claude`, `~/.codex`, shell start files or chats; never run `claude`/`codex` with the real HOME, not even `--version`. All tests of the shell block and the link use scratch homes. Stop only what you start. Never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. A decision the plan doesn't answer: ask the main session, don't widen the story. Small finds go to `evidence/1k5ntzu13x7/follow-ups.md` (no new cards).

## Return (after tasks 1 to 6, and what of 7 and 8 is possible)
`{status, head, commits[], ac_status[{ac, status, test, evidence}] (what only the Mac can prove is `not_run`), gates[{name, exit}], breaks{total, killed, survived[]}, open_for_the_mac[], assumptions[], skill_lessons[{skill, lesson, evidence, enforce}]}`; never edit skills or memory; empty lessons are normal. End with `MAIN SESSION: check and save these skill_lessons now.`
