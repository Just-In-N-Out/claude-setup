# JOIN BUILDER brief: 1k5ntzu0vgd (Codex chats where you went back) takes in 1k5ntzu0vj1 part 1 — leorna-client

**Role:** BUILDER (fresh). **Model:** Opus 5.6, effort xhigh. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Contract, read-only:** `evidence/1k5ntzu0vgd/plan-approved.md` (AC1 to AC6) with `justin-decisions.md`; for what comes in: `evidence/1k5ntzu0vj1/part1/plan-approved.md` (AC3, AC12 to AC16), `evidence/1k5ntzu0v9x/plan-approved.md` and `later-changes.md`. **Your evidence:** `evidence/1k5ntzu0vgd/join/`.

## Where and what
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgd-rewound-codex-chats`, branch `feat/1k5ntzu0vgd-rewound-codex-chats`, head `c19cb8f36c5ab9fc00ab3453f49330970307550d`. Only you write there. Never `main`, never rebase, never reset commits.
1. **Merge `eb1350c1d03ddc0037a16b096c43cc9f6d5e127a`** (`feat/1k5ntzu0vj1-codex-settings`: batch, v99, v9x with its plan fixes, vj1 part 1), then **`019e190d61fc04bc215c1a5327eccec9b1c0b135`** (one test commit of v99; on joined branches its constant `tooLarge` is `the chat has more than 32 MiB of message text`, see `evidence/1k5ntzu0v99/fixer-3/joined/`).
2. **`evidence/1k5ntzu0vgd/builder/join/join-tasks.md` is your task list**, all four parts. The most dangerous part is 2: old code that refuses a chat that went back survives without a git conflict; afterwards the grep there finds nothing.
3. Both sides' meaning stays. Look for what git can't see: same-named helpers, changed signatures, a rule one side made and the other side's new code doesn't follow. Especially:
   - **"as new as its last message" (AC16 of vj1) and "one chat in several files"**: the time of a chat is the last message of its newest file that holds one; a file made by going back without sending anything holds none. Test it.
   - **model and level (AC3 of vj1)** come from the newest file of the chat, never from a taken-back turn. Test it.
   - **plans** (join task 1), **messages of other agents**, **the 32 MiB limit on text** over all files together, **names** (`tc.ChatName`), **Enter picks nothing**, the long-chat sentence with the numbers of a chat in several files.
4. A first live run of `c19cb8f` goes on at the same time (`evidence/1k5ntzu0vgd/live-first/`, a scratch home and a local server). The main session sends you what it finds: fix it here, test first.
Commits: the merges, then `fix(1k5ntzu0vgd): …` / `test(1k5ntzu0vgd): …`, each test seen failing first, one break per new clause.

## Prove, on the final head
All criteria alone by exact name with `-race`: AC1 to AC6 of this card (AC6 with the real tools in a scratch home), AC3 and AC12 to AC16 of vj1, AC1 to AC7 of v9x and v99, AC1 to AC9 of jhv, AC1 to AC7 of jhu and jjv (real servers where they need them). The 49 breaks of `builder/mutants/` (texts may have moved) plus yours. `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, `make check`, `./chatupload` end to end with `-race` and real servers in halves, `./desktop` timing (limit 600 s). Count results against names: a skip or "no tests to run" inside an ok run is not a pass. Never pipe a gate's exit code away.
Pictures for AC1 to AC6 on the final head where the text changed. Update `builder/live-steps.md` into `join/live-steps.md` for the joined head.

## Load
Heavy steps only as `TURN_WAIT=10800 evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run (three lanes, first come, first served), one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check every state and mutant first (`gates.md`, go/types tool, about 3 s). `TMPDIR=/tmp/vgdj`, `GOTMPDIR=~/.cache/vgdj`; both deleted at the end. `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"` (an empty HOME for every test program). Your own `*_test` database and ClickHouse database (`CREATE DATABASE` before the first run), one container pair `vgdj-*`, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`, never a search over `/` or `/mnt/c`. Nothing native on Windows (a live run uses the screen).

## Skills (load all, say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `authorized-write-safety`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up text only; never Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Small finds outside the criteria go to `evidence/1k5ntzu0vgd/follow-ups.md` (no new cards). A find that loses messages, shows wrong ones or stops a switch: tell the main session at once. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, merges[], commits[], rulings[], ac_status[], gates[{name, exit}], mutants, owed_live[], found_else[], skill_lessons[]}`. Tell the main session with a message as soon as the merged code builds and AC1 to AC6 are green (the next card's builder starts from there). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
