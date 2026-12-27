# BUILDER brief: 1k5ntzu0vj1 part 3, three small fixes after the live run (leorna-client), Mini pipeline

**Role:** BUILDER, fresh. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract, read-only:** `evidence/1k5ntzu0vj1/part3/plan-approved.md` (frozen). Justin said "Ok yes" to it on 2026-12-27 with Q1 A, Q2 A, Q3 A. The amendments of older criteria are installed already (`evidence/1k5ntzu0vj1/part3/amendments/old-new.diff`).
**Where:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`, branch `feat/1k5ntzu13x7-mac-joined`, from `4a2bbfb4e4a0c98086b98a58622427be555971d9`. Only you write there. Never `main`, no rebase, no push, nothing under `.github/`.
**Your evidence:** `evidence/1k5ntzu0vj1/part3/builder/`.

## Do
Tasks 1 to 7 of the plan in that order, one commit each, one line to "main" per commit. First per task: the new test red on the base for its own reason, then the smallest code. The cause in the plan comes from reading only: prove it with the first red test, and stop and tell "main" if it is another.
- Sentences and values in tests are literals from the plan, never product constants; every sentence of a criterion is held by that criterion's own cited test (`words.md`: sentence, subtest, line). One break per clause, K1 to K20, killed at its line in the cited test alone, control first.
- An approved older test that goes red in more than its added line, beyond the two the plan names: tell "main" before you touch it.
- Measure the search in the never-ran state (own disk, and through the Ubuntu share only when no other native run is on): more than 2 seconds is reported.
- Mac files: change by reading, check with vet. No real Mac work.
- At the end on one head: the cited tests of AC29 to AC32 and of every criterion in "Which stories are judged again" by exact name with -race, all packages, page tests, lint, vet for Linux, Windows and macOS, gitleaks, authors, whole `make check` (own turn). Pictures as the plan names them, result only, each looked at.
- Then build the Windows app and tool and the Ubuntu tool of that head as in `evidence/ctxsw-live-final/RUN.md` (builds), into new folders beside the old ones, with sha256. Don't open them.
- `live-steps.md`: L1 to L5 ready to run by a fresh agent, with the exact lines.

## How
**Skills (load all, say so):** `leorna` (BUILDER; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md` and `leorna/references/gates.md` before you start.
**Load on the PC:** `evidence/ctxsw-after-power-cut.md` holds (8 processors for all of us). Heavy runs only through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`; by hand only under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 taskset -c 0-7` with a short `-timeout` and an empty HOME (`empty-home.sh` there); start test programs with `env --default-signal=INT,QUIT,HUP`. Scratch `~/.cache/p3x/`, `TMPDIR=/tmp/p3x` (memory: small files only), deleted at the end; folder variables as `"${dir:?}"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin`. Exit 137, 143 or "Killed": look at `journalctl -u earlyoom` first and say so. Never `go clean -cache`, never bare `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.
**Tools and privacy:** real `claude` or `codex` only for task 1 and only through `nonet.sh`, `nonet-claude.sh`, `nonet-codex.sh` (after `check`), with made-up chats and never with the real HOME. Nothing on Justin's screen; Chrome only `--headless=new` with its own profile. No real chat is opened, not even its size. Never print the whole environment. Native Windows runs only with no `evidence/ctxsw-batch1/SCREEN` file and through `flock ~/.cache/ctxsw-native.lock`, never a break that opens a window.
**Commits:** plain `git commit`, git's own author, no AI line, from a shell with the normal HOME. Never `CLAUDE.md`. Don't run `sync.sh`, don't edit skills or memory.
## Return
`{status: ready-for-review, head, commits[], ac_status[{ac, status, test, picture}], breaks{killed, of}, older_tests_changed[], timing{own_disk, ubuntu_share}, gates[], builds[{path, sha256}], deviations[], follow_ups[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
