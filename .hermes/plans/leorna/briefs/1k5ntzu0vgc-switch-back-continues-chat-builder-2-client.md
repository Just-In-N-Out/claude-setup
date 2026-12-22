# BUILDER brief, part 2: 1k5ntzu0vgc, Switching back continues your own chat, and each chat has a clear name (leorna-client)

**Role:** BUILDER (fresh). **Model:** Opus 5.6, effort xhigh. **This part: tasks 3 to 9.** Tasks 1 and 2 are built (`4398987`): read `builder-early/report.md` first, above all `for_the_next_builder` and the rulings.
**Contract, read-only:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/plan-approved.md` (AC1 to AC8; AC8 is live) with `justin-decisions.md`. The planner's scripts in `planner/tools/` are references, not reviewed code.
**Your evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/builder-2/`.

**This card writes into a chat Justin cares about. Safety comes before everything:** the old bytes never change; a file that is open, changed, half-written, a link or uncheckable is never written; when in doubt a new chat is made. Every such test compares every byte.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgc-switch-back-continues-chat`, branch `feat/1k5ntzu0vgc-switch-back-continues-chat`. Only you write there. Never `main`, never rebase, never reset commits.
**First step:** merge **`5d56d875cd7c25a1f7cc4f4aa7877a3d4673d37d`** (`feat/1k5ntzu0vgd-rewound-codex-chats`: the batch, 1k5ntzu0v99, 1k5ntzu0v9x, 1k5ntzu0vj1 part 1 and 1k5ntzu0vgd joined). A trial merge has no text conflict. Check what git can't: same-named helpers, changed signatures, both Windows vets, the page tests. More small commits will land on the branches below you (the slow-internet fix `bc8d557`, tests, review fixes): the main session tells you when to merge them; don't fetch them yourself. The joined head's reviews are still to come, so note its rough edges in `found_else`.

## Build
Tasks 3 to 9 of the plan, in its order. Test first and seen failing for the stated reason; one commit per task, `feat(1k5ntzu0vgc): …`. Exact words from D7. Values and sentences in AC tests are literals from the plan, never product constants. One mutant per clause, killed at its line in the cited test alone.
- **What changed under you since the plan was written:** every shown message is copied (plans accepted the normal way too, as the AI's message at their place; messages from other agents are never the person's); the copy keeps the chat's model and level; the reading limit is 32 MiB of text for every route; a chat has one name everywhere; a Codex chat where he went back is one chat in several files; `/fork` chats and a missing first part stop with a sentence; pressing only Enter in the list picks nothing; after a long chat there is one more sentence ("The chat is long: …"). Use those shared functions, no second copy of them. Where the plan's D7 and a newer approved sentence meet, keep both and list it in `rulings[]`.
- **Check the notes tasks 1 and 2 rely on still hold on the merged head** (the note's sentence word for word, `version` 0.0.0 and `isMeta`, `originator` leorna, `origin: {kind: human}` on typed lines), with the golden files.
- **A live run found this, and this card should end it:** a second switch of a chat that didn't change opens the earlier copy with what was written there since (307 messages), but the terminal says "Copied all 305 messages". The words must be true for what opens.
- **A real-shaped chat in the tests:** at least one round trip of a long, summarized chat (hundreds of messages, several days, two or more summaries, a plan, a queued message), made up.
- **AC7 with the real tools:** Claude Code 2.1.355 and Codex 0.179.0 are installed now; name the versions in the test's log. If the added lines behave differently in 2.1.355 than the plan measured in 2.1.354, stop that task and tell the main session at once.
- **`make check` runs `./desktop` in about 370 s of 600 s,** so keep new cases there cheap.
- **Pictures** for AC1 to AC7 in `pics/`: the result only (no banner, test name, SHA, user or computer name, address, email). Look at each.
- **`live-steps.md`:** one list for one agent, AC1 to AC8, following the plan's "Real use" line (long, several days old, summarized chat; three rounds; once the window is left open), with the real app, an own server and real tools. You start no live run.
- Small finds outside the criteria go to `evidence/1k5ntzu0vgc/follow-ups.md`: Justin wants no new cards. A find that loses messages, shows wrong ones or stops a switch: tell the main session at once.
- **Send the main session a message when AC1 to AC6 are green** on the committed head: the first live run starts then.

## No internet and an empty home for every tool
- A test Codex or Claude Code never gets a way out to the internet, and never a copy of a real chat. Use `nonet.sh start|run|check|stop <folder>` with `nonet-codex.sh` / `nonet-claude.sh` (`NONET=<folder> TOOL_HOME=<scratch home> STANDIN_PORT=<port>`) in `evidence/1k5ntzu0vgc/planner/tools/`, or `bwrap --unshare-net`; run `check` before the first message. `systemd-run -p IPAddressDeny` blocks nothing here. Codex follows the provider named in a chat's own first line, so point `openai` to the stand-in too. If a request goes out, tell the main session the same minute.
- Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Commit from a shell with the normal HOME.

## Load: this PC is short of memory and many agents share it
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes. The wait is over an hour now: type-check every saved state and mutant first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go` (about 3 s each), and write the next task while a turn waits. `TMPDIR=/tmp/vgc2`, `GOTMPDIR=~/.cache/vgc2`; delete both at the end. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`. No busy loops, never a search over `/` or `/mnt/c`.
**Gates, once, after task 9, on the final head:** `make lint`, `go vet ./...`, both Windows vets, macOS vet, gofmt, gitleaks over your commits, all page tests, `make check`, the full end-to-end `./chatupload` with `-race` and real servers (your own `*_test` database and one ClickHouse/MongoDB pair `vgc2-*`, created before the run, removed with `docker rm -fv`), AC1 to AC7 alone by exact name, and AC1 to AC6 of 1k5ntzu0vgd plus AC1 to AC7 of 1k5ntzu0v9x by name. Exit codes in `gates/`; count results against names (a skip or "no tests to run" inside an ok run is not a pass).
**Nothing native on Windows in this part,** ever; list the native runs that are owed (the early builder's list plus yours).

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `authorized-write-safety`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and leorna's `references/gates.md`.

## Rules
Made-up text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, merge_commit, commits[], rulings[], ac_status[], tasks[{task, test, red, green, mutants}], gates[{name, exit}], owed_live[], owed_native_runs[], found_else[], skill_lessons[]}`. AC8 is `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
