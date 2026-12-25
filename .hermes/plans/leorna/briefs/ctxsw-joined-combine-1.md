# COMBINE 1: all context-switching stories on one branch, leorna-client

You are a fresh COMBINER (fixer role). Nobody has joined all heads yet; you do it once, carefully. Justin's rule: stories stack, `main` is never merged in, nothing is rebased, nothing is pushed.

**Load with the Skill tool:** `leorna`, `engineering-best-practices`, `git-commit-rules`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`.
**Read:** `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md` (step 5 and "Already-built branches"), `~/.hermes/plans/leorna/evidence/ctxsw-after-power-cut.md` (load rule 3 holds for you), `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch), and under `~/.hermes/plans/leorna/evidence/`: `1k5ntzu0vj1/notes-for-the-builder.md` (everything on joins), and each story's `join-notes.md` named below.

## The branch
New branch `feat/1k5ntzu0vj1-context-switching-joined` in a new worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-joined`, from **`c38197c5e09686998ecfb446fe88dd6961ffca64`** (1k5ntzu0vge; it already holds the first batch up to 04780ec, 2c8f927 and older heads of the others). `CLAUDE.md` stays out of git (`.git/info/exclude`). Merge with `--no-ff`, one story at a time, keeping every original commit, in this order:

| # | Head | Story | Join notes |
|---|---|---|---|
| 1 | `ecec73c7571db4320f8b797fbb4ed7ac081a46c5` | first batch, helper threads | 4 test files conflict: `limit_switch_ac_test.go`, `switch_command_test.go`, `switch_harness_test.go`, `switch_terminal_linux_test.go` |
| 2 | `696fd813aa6698caebcfae9a06d740076f51eb80` | 1k5ntzu0jhu, hook in the app | |
| 3 | `e3285bcb89f782ae980e8f04d9d653f2848e4c2a` | 1k5ntzu0jhv, usage-limit offer | |
| 4 | `69b10545c680a39df3741050763f9b135241db41` | 1k5ntzu0v9x, word for word | `1k5ntzu0v9x/fixer-7/logs/join-resolution.diff`; keep vgc's `movedAnew` |
| 5 | `34df7f9b8a13c6c41d0e97756201855e2f3fd10f` | 1k5ntzu0vgd, went back | `1k5ntzu0vgd/fixer-6/join-notes.md`, `fixer-7/join-notes.md` |
| 6 | `458afe93b6bba8077a3a7260c9f8a6fe9d6cad4b` | 1k5ntzu0vgc, switching back | `1k5ntzu0vgc/fixer-8/join-notes.md` and the older ones it names |
| 7 | newest head of `feat/1k5ntzu0vj1-codex-settings` (`bb129c3` or later; take its full SHA) | 1k5ntzu0vj1 part 1 | `1k5ntzu0vj1/part1/fixer-10/join-notes.md`, `fixer-4/joined/resolution.diff`, `review-8/pairings.md` "The join" |

**6 and 7 are still in review:** two or three small fixes per card will follow (vgc: `store.go`, `runner.go`, `view_store.go`; vj1: `switch_locate.go`). Join them as they are now; the later commits are merged in at the end. So keep merges 6 and 7 last, and write down what a later small merge must watch. The Mac branch (`4aaaa6a`) stays out: only say what would conflict (`git merge-tree`).

## Do
1. Before the first merge: `git merge-tree` for all, the list of conflicts, and your order (change it only with a reason).
2. Each conflict keeps **both** sides' meaning. Known traps, from the notes: taking vgc's Codex reader as it is brings the unreadable-chat bug back; `NewestFile` must go on for `UnreadFolders`; `ReadFailed(text, err)` wraps the two new `chat.EndSHA256` reads; `partners` in `switch_back.go` must not drop unreadable folders with `_`; `WSLRun` has another type in vj1, `notePrivate`, `keepPrivate` and `switch_back.go` follow; `LastOwnMessage` stands beside `Unnoted`; `SetPrivate(false)` must not clear `going`; the column `going` with `storeVersion` 1. Where no test says so, write one (red when the line is dropped).
3. **Close in the join** (privacy, `notes-for-the-builder.md`): he went on in a copy without a note, then Leorna adds more than 1 MB that was all said before the note; row in AC12's cited test.
4. A design choice that the notes and the approved words don't answer: stop at that merge and send it to "main" with your recommendation; go on with what doesn't depend on it.
5. After each merge: gofmt, vet for Linux and Windows, the cgo type check for macOS and Windows, and the tests of the files that conflicted. After the last one: **every agent-run AC test of every story by its exact name** with -race and real servers (list them from each story's `plan-approved.md`), `./...` whole in parts that run side by side, lint, page tests, gitleaks on your commits, authors, no `.github/` or `CLAUDE.md`. The real-tool ACs through the closed network (`nonet.sh check` first) once at the end. No `make check` yet (it comes on a quiet PC with the test-time work), no native Windows run that opens a window, no live run.
6. **Prove each merge:** a clean one by tree equality with `git merge-tree`; in a hand-solved one, for each file, that both sides' edits survived, and one break per dropped side's hunk that a test catches. A test that is red on the joined tree: find out whether the join or a story is at fault, and say so; no expected answer of an approved test changes without telling "main".
7. Commit messages: `merge(1k5ntzu0vj1): <story in words>`; plain git (no author override, no AI lines), from a shell with the normal HOME.

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, one waiting at a time, many small jobs in one turn of about 10 minutes; tests run by hand under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`pjoin-*`); scratch `~/.cache/pjoin/` and `TMPDIR=/tmp/pjoin`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

Read the lengths or contents of no real chat file, not even as numbers.

**Evidence:** `~/.hermes/plans/leorna/evidence/ctxsw-joined/combine-1/` (`merges.md`: each merge, its conflicts, how each was solved, the proof; `later-merges.md`: what the small later merges must watch).
**Report:** `status: joined | stopped`, head, the merges in one table, what you decided, the tests that changed and why, `ac_status[]` per story, gates with exit codes, what is not proven, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). End with: `MAIN SESSION: check and save these skill_lessons now.`
