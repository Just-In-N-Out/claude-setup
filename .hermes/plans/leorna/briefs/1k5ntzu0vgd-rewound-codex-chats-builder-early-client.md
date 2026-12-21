# BUILDER brief, early part: 1k5ntzu0vgd, Codex chats where you went back to an earlier message can be switched (leorna-client)

**Role:** BUILDER, pipeline **Full**. **Model:** Opus 5.6, effort xhigh.
**The plan is approved; don't re-plan.** The contract, read-only: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/plan-approved.md`, with `justin-decisions.md` beside it. Read it in full first, then the planner's receipts and scripts in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/planner/`.

## This part only: task 1 (names and parts)
One new file, `toolconnector/codex/parts.go`, and its unit tests: read the ids from a file name, group the files of one chat, find a file by its id, build the chain and check every join (design D1 and D2). Test it on files shaped like all 8 real ones the planner recorded: back once, twice, to the first message (no `history_base`), after a compaction, first file archived, `/fork`, `/side`, and a missing or changed first part.
Every other task waits for card 1k5ntzu0v9x, which is changing the shared files right now. Stop when these tasks are committed and green, and return `status: early-part-ready`. **Change no existing product file.** If you find that one of these tasks can't be done with new files only, stop and say why.

## Inputs
- **Worktree (already made):** `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgd-rewound-codex-chats`, branch `feat/1k5ntzu0vgd-rewound-codex-chats`, at `d0266371f0e55a5b0b87474860375864b61dadf9`. Only you write there. Never merge anything in, never rebase, never touch `main` or another worktree: other builders work beside you.
- **Files others own:** `chatupload/switch.go`, `switch_locate.go`, `toolconnector/*/tail.go`, `inject.go`, `handoff.go`, `desktop/handoff.go`. You may read them at `d0266371f0e55a5b0b87474860375864b61dadf9` with `git show`.

## How to work
1. Load skills in order and say so: `leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `authorized-write-safety`, `privacy-compliance-guard`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, `~/.claude/skills/leorna/references/gates.md` and the memory note `codex-cli-offline-checks.md` in `~/.claude/projects/-home-justin-Leorna/memory/`.
2. Each test first, seen failing for the stated reason, then the code, then the package's tests, then one commit per task. Expected values are written out by hand or come from the planner's real files, never from the code under test. Each rule in the plan's design has a mutant that a test kills; show that the mutant changed something.
3. Made-up text only. Never open Justin's real chats or his real `~/.claude` / `~/.codex`, and never run `claude` or `codex` with the real HOME. Real tools aren't needed for this part; if you do need one, use a scratch home outside `/home/justin` as the planner did.
4. **Nothing native on Windows.** Windows code is cross-built and vetted only; list the native runs that are owed.
5. **Stay light: four agents share this PC, and it froze before.** Package tests and lint only: no `make check`, no containers, no browser. Test files in memory (`TMPDIR=/tmp/vgdb`), build files on disk (`GOTMPDIR=~/.cache/vgdb`); delete both at the end. Before each build or test run, this must pass and must STOP the command when it doesn't: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>`. Mutants run under `systemd-run --user --scope -p MemoryMax=2G -p MemorySwapMax=0`. If I ask you to hold, hold at once.
6. **Host:** Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Never `go clean -cache`.
7. **Checks before you stop:** the new packages' tests with `-race`, `go vet`, `make lint`, Windows vet, gofmt, gitleaks over your commits. Logs with real exit codes go to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/builder-early/`.

## Rules
- Never push, open a PR, merge or post. Identity from `~/.gitconfig`; never override; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/` change. Stop every process you start, and only those.
- Another bug: list it in `found_else`; don't fix it. A real trade-off: rule it and list it in `rulings[]`.
- SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: early-part-ready|stopped, summary, rulings[], stop_reason, last_commit, commits[], new_files[], for_the_next_builder[] (what the later tasks call, and what 1k5ntzu0v9x must offer), tests[{name, red, green}], mutants[], gates[{name, exit}], owed_native_runs[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
