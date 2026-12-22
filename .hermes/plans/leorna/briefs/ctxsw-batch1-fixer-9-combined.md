# FIXER brief: ctxsw-batch1, test gaps on a8059a6 — leorna-client (tests only)

**Role:** fresh FIXER 9 for stories 1k5ntzu0jjv, 1k5ntzu0jhu, 1k5ntzu0jhv. **Model/effort:** Opus 5.6, high. **No product code changes.** If a gap shows a real product bug, stop that item and report it.
**Where:** verifiers still work on the batch worktree at `a8059a6fa69961d73a101463cb227c6e21937704`: don't touch it. Make your own: `git -C /home/justin/Leorna/leorna-client worktree add -b feat/1k5ntzu0jhu-ctxsw-batch1-fix9 /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix9 a8059a6fa69961d73a101463cb227c6e21937704`. Never `main`, never rebase. The batch branch is moved forward to your head later.
**Contracts:** each story's `plan-approved.md` with `justin-decisions.md` in `/home/justin/.hermes/plans/leorna/evidence/<id>/`. **Your evidence:** `evidence/1k5ntzu0jjv/fixer-5-combined/`.

## Fix, each proven with the mutant that survives today
1. **Exit codes taken from the product (blind auditor, 1k5ntzu0jjv AC2 and AC3):** `chatupload/helper_threads_commands_ac_test.go:108`, `:134`; `helper_threads_chat_flag_ac_test.go:65`, `:84`, `:95` compare with `exitFailed`/`exitAnswer`. Write the numbers the plan states. `evidence/1k5ntzu0jjv/auditor-6/ac.json` and `probe-exit-codes.diff` have the proof.
2. **The same class everywhere in these tests:** all other uses of `exitDone`, `exitFailed`, `exitUsage`, `exitAnswer` in `chatupload/*_ac_test.go` (choose_private, limit_switch, switch, terminal_pick), and every expected value in the three stories' AC tests that comes from the product: constants, exported texts, limits, file names, times. Where the plan states the value, the test holds it as a literal. A fixed text in a pass line that claims an observed value prints the observed one.
3. **Known test gaps of the three stories:**
   - jjv: `ac4-older-id`, `ac7-extra-request` (`verifier-6/`), and AC7's "nothing of either helper thread is uploaded" under any id: a text check like AC1's.
   - jhu: `A1-noprogram` (no card when the `leorna` command is missing), and AC3/AC7's cases for **both** tools: links, an unknown hooks form, a file that keeps changing, an edited file Leorna made (`verifier-5/ac.json`, `CLAUSES.md`, `LIVE.md`).
   - jhv: review-11 R11-3 (two chats waiting at once), and what `verifier-5/` lists as survivors when you get there (its verifier is still running: read what is there).
4. **One look at each story's clauses as the next blind auditor will:** for each AC, mutate every number and every quoted sentence once and run the cited test alone. Close what survives. Write the result as a table.

## Do
- RED = the mutant survives today; GREEN = killed at the clause's own line, in the cited test alone; no assertion gets weaker. Mutants through `-overlay` or a copy.
- Commits `test(<card id>): …` per story; identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never CLAUDE.md; no `.github/`.
- **Gates on your final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, every changed test alone by exact name (Chrome and database tests with their settings, none skipped), then the full `make check`.
- Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (a pipeline: `turn.sh bash -c '…'`; 75 = no turn yet), at most about 15 minutes a turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. `TMPDIR=/tmp/cbf9`, `GOTMPDIR` in `~/.cache/cb-f9/`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Containers `cbf9-*`, removed with `docker rm -fv`. Changed Windows-only tests: build and vet them, then list the exact native command for the verifier; run nothing native yourself.

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Never push, open a PR or post. Never touch the live server, Justin's real `~/.claude`/`~/.codex`, his chats or his Leorna app; never run `claude`/`codex` with the real HOME. Justin sleeps: he can't answer. Blender and programs you didn't start: never touch them. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review, head, commits[], fixed[{story, ac, gap, test, mutant, red, green}], sweep_table, product_bugs[], gates[{name, exit}], native_commands[], ac_status[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
