# BUILDER brief, tasks 2 to 9: 1k5ntzu0vgd, Codex chats where you went back to an earlier message can be switched (leorna-client)

**Role:** BUILDER, pipeline **Full**. **Model:** Opus 5.6, effort xhigh. Justin, 2026-12-22: "Yeah build them".
**The plan is approved; don't re-plan.** Contract, read-only: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/plan-approved.md` with `justin-decisions.md`. Read it in full, then `planner/` (receipts, scripts) and the early builder's commit `8dd8dfd` (task 1, `toolconnector/codex/parts.go`) and `builder-early/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgd-rewound-codex-chats`, branch `feat/1k5ntzu0vgd-rewound-codex-chats`. Only you write there. Never touch `main` or another worktree, never rebase.
**First step: bring in the two branches this card builds on** (local merges, both clean in a trial): `af6784a` (`feat/1k5ntzu0v9x-switch-word-for-word`) and `3f217e229fbaa36876336169026d2ca54f705147` (`feat/1k5ntzu0v99-wsl-continue-chat`). Then check: the package tests of what both sides changed, both Windows vets. Neither branch is accepted yet: v9x's builder is on its last checks and v99 is in review 2. So the plan's "starts on the accepted head" is changed for speed. Later fixes of both are merged in when the main session tells you; keep your changes in their files small and in your own functions where you can.
Known and not yours: the join tasks J1 to J3 (the 32 MiB Share limit for Ubuntu, one name function, README), card 1k5ntzu0vj1 part 1 (`pick`'s default answer, the PowerShell command, offers).

## Build
Tasks 2 to 9 in the plan's order, each test first and seen failing for the stated reason, one commit per task (`fix(1k5ntzu0vgd): …`). The plan's section "For the builder of 1k5ntzu0v9x" lists three holes: check on the merged head which are still open; those inside your criteria are yours. Task 4 changes the two-file case of 1k5ntzu0v9x's `TestAC4TheTerminalSaysWhatWasCopied`: say so in the commit.
- Every criterion's own test proves every clause alone: exact lists in order, exact sentences, and **the plan's values as literals, never the product's constants** (exit codes, limits, tool ids, sentences). Print observed values in pass lines. One mutant per clause, killed at that clause's line.
- One picture per criterion (`builder/pics/`), showing the result only: no banner, no test name, no SHA, no computer or user name.
- Page tests reject the way the real app does: `scripts/wails-bridge.cjs`.
- **Live is the proof** (Justin, 2026-12-21): write `builder/live-steps.md`, exact steps per criterion for the live agent, with a chat of real shape (long, several days, compacted, gone back twice). In the report say per criterion what the test replaces with a stand-in.

## Load: this PC is short of memory, and seven agents share it
- Heavy steps (package suites, lint, vets, mutants, real tools, end-to-end) only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (pipeline: `turn.sh bash -c '…'`; 75 = no turn yet: write code meanwhile), at most about 10 minutes a turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A single small test may run behind `gate.sh &&`.
- The v9x builder and the v99 reviewer go first. No container before task 8's end; then one ClickHouse/MongoDB pair `vgdb-*`, removed with `docker rm -fv`.
- `TMPDIR=/tmp/vgdb`, `GOTMPDIR=~/.cache/vgdb`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Never `go clean -cache`.
- **Final gates:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, every criterion's test alone by exact name, the full `make check`, then the full `./chatupload` end-to-end run with `-race`. Logs with exit codes in `builder/gates/`.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `authorized-write-safety`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch), `gates.md`, `live-acceptance-setup.md` and the memory note `codex-cli-offline-checks.md`.

## Rules
- Made-up text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; scratch homes outside `/home/justin`; scratch Codex `config.toml` as in the plan's scripts (no updates, no plugins); never press Enter on an update or sandbox menu. Nothing native on Windows: a live run may be on his screen (`evidence/ctxsw-batch1/SCREEN`). Never the live server.
- Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start.
- Another bug: `found_else`. A real trade-off: rule it, list it in `rulings[]`. A question only Justin can answer: finish the rest first, then return it.
- SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, base_heads{v9x, v99}, commits[], rulings[], ac_status[{ac, test, picture, stand_ins, live_steps}], mutants, gates[{name, exit}], owed_live[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
