# BUILDER 3 brief: 1k5ntzu0vj1 part 2, join both lanes and build the last tasks (leorna-client)

**Role:** BUILDER. **Model:** Opus 5.6, effort high. Two builders made the two lanes of part 2; you join them on the newest joined code and build what needs both.
Paths are under `/home/justin/.hermes/plans/leorna/`.
**Contract, read-only:** `evidence/1k5ntzu0vj1/part2/plan-approved.md` (frozen; all sentences approved, S18 to S23 too), `evidence/1k5ntzu0vj1/part2/later-changes.md`, `evidence/1k5ntzu0vj1/justin-decisions.md`, `evidence/1k5ntzu0vj1/notes-for-the-builder.md`, `evidence/ctxsw-joined/later-changes.md`.
**Your evidence:** `evidence/1k5ntzu0vj1/part2/builder-3/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2`, branch `feat/1k5ntzu0vj1-part2`, from the joined head `c7fe36324edf2a8746ebc311572eaa3f33259a67` (in review now; when a fix comes the main session tells you and you merge it). Only you write there. Never `main`, no rebase, always merge commits.

## 1. Join (first, before any task)
Two trial merges showed one conflict each:
1. `feat/1k5ntzu0vj1-part2-uploads` (lane 1, 015a3df). Clean as text, not in meaning: `builder-1/join-notes.md` and `evidence/ctxsw-joined/fixer-1/join-notes.md`: the second count starts at `windows.end()`, its expectation "two windows" changes, the list `nobodyCanTell`.
2. `feat/1k5ntzu0vj1-part2-reading` (lane 2, 1b1fe86 or its newest commit). Conflicts: `Makefile` (all test lines of both lanes stay) and `chatupload/switch_back_real_tools_ac_test.go`. Also: `leornaLine` (`toolconnector/codex/chats.go`, from 1k5ntzu0vgc's fixer 10) and the new lines in `toolconnector/codex/unfinished.go` ask the same question: keep one. Fixer 10's newer switch-back tests may need the approved D4 line where his own message is last and unanswered; `chattest`'s `Turn` now ends its turn.
3. `feat/1k5ntzu0xe6-app-fix1` (taking back a share) when the main session sends its reviewed commit.
Both lanes still run their last checks: a later commit of theirs comes to you by name. Per file solved by hand one line in `builder-3/merges.md` with what was kept from each side. An expected answer changes only where the notes or the plan say so; else ask `main`.
After the join: build, vet, short runs of the changed packages, the cited tests of both lanes. Send `main` the commit.

## 2. Tasks, in this order, one commit each and one line to `main`
21 (a stopped chat and the switch, AC20), 22 (the app and a stopped chat, AC21), 23 (S8 and S10, AC25, AC26; hand `view.Emptied` over with `handoff.BeforeCopy` and move the order in `theWindowAsksAndMarks`), 28 (what he reads of the second count, AC28; the number: `Count.Cut` with `OnCounted`), 24 (the first criterion's own test), 26 (README in both places, also the lines about taking back a share: `README.md` 842-845, `handoff/README.md` 185-187 and 199; pictures). The first live run is a fresh agent's.
Folder rules since the plan was first written, for 21 and 22: off covers subfolders, on doesn't; the nearest folder with his own answer decides; every reader asks `folderStates.of`.

## 3. At the end, on one head
Every cited AC test of part 2 by exact name with -race and real servers, `words.md` of all lanes put together into one table (sentence, subtest, line), all packages with -race in parts, page tests, lint, vet for Linux, Windows and macOS, the cgo type check of the tests for macOS and Windows, gitleaks, authors; the random days of both lanes; one break per clause of tasks 21 to 28. The whole `make check` at GitHub's size is a later step, but measure how long each package takes and list the ten slowest tests. `live-steps.md` of all three builders put together into one list for the live run.

## How
- Test first: each new test red for the right reason, then the smallest code. Values and sentences in AC tests are literals from the plan, never product constants. Every sentence of a criterion is held by that criterion's own cited test (`words.md`: sentence, subtest, line).
- One break per clause and one per row of the plan's "Breaks each test must catch", killed at its line in the cited test alone; control first; a break that lives must have fired.
- An approved test of an earlier story that goes red is a finding: change it only where the plan names it, else tell `main`.
- `evidence/ctxsw-test-gaps-ruling.md` and `evidence/ctxsw-known-being-fixed.md` hold.
- **Live is the proof** (Justin): write `live-steps.md` as you go: per criterion what the tests replace with a stand-in, and the steps on a real server with real tools. A fresh agent does that run.
- Pictures per criterion in `pics/`: the result only (no banner, test name, SHA, computer or user name, address, email). Look at each.

## Skills (load all, and say so)
`leorna` (BUILDER; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `security-best-practices`, `git-commit-rules`. Read `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md` and `leorna/references/gates.md` before you start.

**Load on the PC:** read `evidence/ctxsw-after-power-cut.md` (rule 3 holds: 8 processors for all of us, compiling and vet too). Heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 taskset -c 0-7` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. Own databases and containers (`p3b-*`, ClickHouse with 3 GB when four test programs share it; `docker rm -fv` at the end). Scratch `~/.cache/p3b/` and `TMPDIR=/tmp/p3b` (memory: small files only), deleted at the end; folder variables as `"${dir:?}"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin`. Exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. Never `go clean -cache`, never bare `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

## Rules
- Real `claude` or `codex` only where the plan asks for it, only through `nonet.sh` / `nonet-claude.sh` / `nonet-codex.sh` in `evidence/1k5ntzu0vgc/planner/tools/` (`check` must pass before `run`), with a made-up home, a made-up project outside `/home/justin` (Claude Code reads CLAUDE.md files on its way up) and made-up text; never with the real HOME, not even `--version`.
- Never open Justin's real chats or real `~/.claude`/`~/.codex`, his Leorna app, `server.env`, or any live server. No window on his screen; native Windows runs only through `flock ~/.cache/ctxsw-native.lock`, not while `evidence/ctxsw-batch1/SCREEN` exists, with `win-state.py` SAME before and after. Never `wsl --shutdown` or `--terminate`.
- Never push, open a PR or post. Identity from git's own config; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start.

## Return
`{status: ready-for-review|stopped, head, commits[], tasks[{task, test, red, green, breaks}], ac_status[], gates[{name, exit}], changed_approved_tests[], questions[], owed_live[], found_else[], skill_lessons[]}`. Live checks are `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
