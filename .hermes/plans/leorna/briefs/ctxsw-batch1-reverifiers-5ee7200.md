# VERIFIER brief for three cards on one head: 5ee7200 — leorna-client

Three fresh agents, one per card; your prompt says which card is yours. **Role:** independent VERIFIER, read-only: change no source, commit nothing. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Head** `5ee720009d79e338d5d0bf753adb2315cd25cc4c` on `feat/1k5ntzu0jhu-ctxsw-batch1-fix10` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix10`, read only), **base** `3f83b0c923cb247b65cecd2138328b96e1e843a7` (the accepted head these cards stack on; never main). Your prompt says which reviews are clean on it. Since the last verifiers' head `908ba7d` two page scripts changed (`cf0ec92` chat-upload.js, `de45ab1` limit-offers.js) and otherwise only tests: check that yourself first (`git diff --stat 908ba7d 5ee7200`).

| Card | Contract | Folder for your output | Last verifier and auditor to build on |
|---|---|---|---|
| 1k5ntzu0jhu, terminal hook on and off in the app | `evidence/1k5ntzu0jhu/plan-approved.md`, AC1 to AC9 (AC9 live) | `evidence/1k5ntzu0jhu/verifier-7/` | `verifier-6/`, `auditor-3/` |
| 1k5ntzu0jhv, usage-limit offer | `evidence/1k5ntzu0jhv/plan-approved.md`, AC1 to AC13 (AC13 live) | `evidence/1k5ntzu0jhv/verifier-7/` | `verifier-6/`, `verifier-5/` with `mutants/NOT-RUN.md` and `bin/rerun.sh`, `auditor-3/` |
| 1k5ntzu0jjv, Codex helper threads | `evidence/1k5ntzu0jjv/plan-approved.md`, AC1 to AC8 | `evidence/1k5ntzu0jjv/verifier-8/` | `verifier-7/`, `auditor-6/`, `ac-check-a8059a6.txt` |

Read `justin-decisions.md` beside each plan (and `later-changes.md`: what card 1k5ntzu0vj1 changes later is not judged here).

## Do
1. Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`: every agent-run AC's named test alone, exact anchored name, on head and on base (a copy of the base with the head's test files).
2. **Judge the tests against the plan's words:** every clause, every quoted sentence, every number on both sides, every "only", "once", "nothing", "never". Expected values must be literals of the plan. The clause tables of the last verifier (`CLAUSES.md`) are your start, not your proof: read each test on this head.
3. **Breaks:** at least one per clause on this head against the cited test alone, graded by its line; all that survived or were not run at the last head. For jhv: what `verifier-6/` and `NOT-RUN.md` still name as not run. For all three: what the last auditor named, and what fixer 10 claims (`evidence/ctxsw-batch1/fixer-10/sweep-table.md`, `mutants/new3.txt`, `new3-answers.txt`, `product-fix/`): rerun a third of them, of your choice. A run whose log holds "subtest may have called FailNow on a parent test" is incomplete, not a kill.
4. **Gates:** `make lint`, vets (both Windows), gofmt, gitleaks over `3f83b0c..5ee7200`, page tests, authors, no `.github/` or `CLAUDE.md`. `make check` and the full end-to-end run with `-race` ran alone on this head on 2026-12-23, 02:26 to 02:49, both exit 0 (`evidence/ctxsw-batch1/fixer-10/gates/`, `logs/`): open them, confirm head, tally and exit, cite them, don't run them again.
5. **Native Windows tests:** jhu AC8 (`TestAC8HookSwitchReachesARunningWSLSystemFromWindows`), jhv AC10 and AC11. One native run at a time through `flock ~/.cache/ctxsw-native.lock`, no window on Justin's screen; nothing native while `evidence/ctxsw-batch1/SCREEN` exists. Method: `leorna/references/gates.md` ("native Windows"), `win-state.py snap` and `diff` SAME around each run, `evidence/1k5ntzu0jhv/fixer-7-combined/bin/health.sh` first (if it fails twice: `python3 evidence/1k5ntzu0vgc/planner/tools/bigblocks.py`, then again).
6. One picture per agent-run AC that you took on this head: the result only (no banner, test name, SHA, user or computer name, address, email). Look at each.
7. **Live** (`LIVE.md`): per AC what the test replaces with a stand-in, what earlier live runs proved and on which head (`evidence/ctxsw-live-joined/`, `evidence/ctxsw-live-joined-2/`), what is still owed. Start no live run.
8. `ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`; self-check with a scratch copy as the second report; quote the last line.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes; type-check first (`gates.md`, go/types tool). Scratch `~/.cache/<card's last 3 letters>-v5ee/` and `TMPDIR=/tmp/<same>`, deleted at the end. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run), your own ClickHouse database (`CREATE DATABASE` before the first run), one container pair `<card>-v5ee-*`, removed with `docker rm -fv`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own. `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Chrome: `gates.md`. Real tools only in scratch homes with the Codex settings of `gates.md`.

## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Return
`{verdict: clean|not_clean, status, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], mutants{total, killed, survived[{id, why}]}, live[], found_else[], skill_lessons[]}`. A survivor on a clause of the plan makes that AC not accepted, unless the break changes nothing anyone can see. Small finds are P3 for `follow-ups.md` (Justin wants no new cards). **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. No `set -x` in scripts that pass passwords. Never `go clean -cache`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
