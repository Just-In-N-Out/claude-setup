# BUILDER brief, part 2: 1k5ntzu0vge, "Import a teammate chat" works for Ubuntu folders — leorna-client

**Role:** BUILDER (fresh). **Model:** Opus 5.6, effort xhigh. **This part: tasks 4 to 7.** Tasks 1 to 3 are built (`89e72a4b077393cbdb51d7183072e54f9e0724bd`); read the first builder's report and rulings in `builder/` before you start.
**Contract, read-only:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/plan-approved.md` (AC1 to AC7; AC7 is live) with `justin-decisions.md`. The planner's prototype `planner/prototype.patch` is a reference, not reviewed code.
**Your evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/builder-2/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vge-import-wsl-folders`, branch `feat/1k5ntzu0vge-import-wsl-folders`. Only you write there. Never `main`, never rebase, never reset commits.
**First step:** merge **`91381377f50a06a3d307659a78cf27e9758c34da`** (`feat/1k5ntzu0vj1-codex-settings`: the batch, 1k5ntzu0v99, 1k5ntzu0v9x with its plan fixes, and card 1k5ntzu0vj1 part 1). A trial merge has no text conflict. Check what git can't: same-named helpers, changed signatures, both Windows vets, the page tests, and your AC1 to AC3 alone. Afterwards more small commits may land there (tests of approved criteria, review fixes): the main session tells you when to merge them; don't fetch them yourself.

## Build
4. **`leorna import <note id>`** in `chatupload/switch.go`, on `readImportNote`; the `import` word in the script in `command/wsl.go`; the shared "download and clean" function; delete the note after a successful import. AC4 and AC5. Add the live twin `TestLiveImportAC4`.
5. **The privacy test** (AC6), then every mutant the plan lists.
6. **README.** 7. **Gates,** once, at the end.
- Test first and seen failing for the stated reason; one commit per task, `fix(1k5ntzu0vge): …`. Exact texts from the plan. Values and sentences in AC tests are literals from the plan, never product constants. One mutant per clause, killed at its line in the cited test alone.
- **What changed under you since part 1:** the reading limit is 32 MiB of text for every route; a chat has one name everywhere; plans are messages; messages from other agents are never the person's; commands on Windows run in PowerShell with the `.cmd` name; exit code 1 for a result the script can't read; the copy keeps the model and level of the chat. An imported chat follows the same rules as a switched one: use the shared functions, no second copy of them.
- **A teammate's text is untrusted:** nothing of it on a command line, in a file name, a log or a sentence that a terminal could run; control characters are cleaned before they reach the screen; the secret check as for every route.
- **A real-shaped chat in the tests:** at least one import of a long, summarized chat (hundreds of messages, several days, a plan, a queued message), made up or scrambled.
- **`make check` runs `./desktop` in about 370 s of 600 s,** so keep new cases there cheap.
- **Pictures** for AC4 to AC6 in `pics/`: the result only (no banner, test name, SHA, user or computer name, address, email). Look at each.
- **`live-steps.md`:** extend part 1's file into one list for one agent, AC1 to AC7, with the real app, his own server and real tools. You start no live run.
- Small finds outside the criteria go to `evidence/1k5ntzu0vge/follow-ups.md`: Justin wants no new cards. A find that loses messages, shows wrong ones or stops an import: tell the main session at once.

## Load: this PC is short of memory and several agents share it
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes. The queue can be hours long: type-check every saved state and mutant first with the first builder's tool (`builder/tools/scratch/tc/main.go`, about 3 s each), so no turn is lost on something that doesn't build. `TMPDIR=/tmp/vge2`, `GOTMPDIR=~/.cache/vge2`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`.
**Every test program gets an empty HOME of its own** (`HOME`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_*`) and names its chat folders; commit from a shell with the normal HOME.
**Gates, once, after task 7, on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, `make check`, the full end-to-end `./chatupload` with `-race` and real servers (your own `*_test` database and one ClickHouse/MongoDB pair `vge2-*`, removed with `docker rm -fv`), AC1 to AC6 alone by exact name, and AC1 to AC7 of 1k5ntzu0v99. Exit codes in `gates/`; count results against names (a skip or "no tests to run" inside an ok run is not a pass).
A live run uses Justin's screen while `evidence/ctxsw-batch1/SCREEN` exists: nothing native on Windows, ever, in this part.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up or scrambled text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, merge_commit, commits[], rulings[], ac_status[], tasks[{task, test, red, green, mutants}], gates[{name, exit}], owed_live[], found_else[], skill_lessons[]}`. AC7 is `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
