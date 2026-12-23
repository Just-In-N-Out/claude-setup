# AC AUDITOR brief (blind): Continue and Share find chats inside Ubuntu (ClickUp bug 1k5ntzu0v99) — leorna-client

**Role:** blind AC auditor, report only (change no repo file, commit nothing). **Model:** Opus 5.6, effort xhigh. Fresh.
You get only:
- the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8; AC8 is live: `not_run`) and `justin-decisions.md` beside it;
- the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`, **head named in your prompt**, base **`a8059a6fa69961d73a101463cb227c6e21937704`** (stacked, never main). Read it only; run everything in your own detached `git clone --shared` copies;
- for AC5 the control plane at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, built from your own shared clone of `~/Leorna/leorna-control-plane` with a clean vcs stamp (`git clone -q --shared --no-checkout <repo> <dir> && git -C <dir> checkout -q --detach <sha>`, then `env -u GOWORK GOFLAGS= go build ./cmd/control-plane`);
- your folder `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/auditor-3/`.
**Never open** any other folder of `evidence/1k5ntzu0v99/` (`builder/`, `planner/`, `review-*/`, `fixer-*/`, `verifier*/`, `auditor-1/`, `auditor-2/`, `ac-check-*.txt`, `live*/`, `follow-ups.md`), any other story's evidence, any `evidence/ctxsw-*/` folder, or other roles' scratch folders in `~/.cache`.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each of AC1 to AC7: the named test alone, by exact anchored name, on the head and on the base (your copy of the base plus the head's test files; for a package the story creates add a file holding only `package <name>` and say so on the log's second line).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, every kind of input, every quoted sentence, every "exactly", "only", "nothing", "in order", and **every number on both sides**? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, read every way the plan's text allows. Your own breaks on every clause. Grade each kill by its failing line: it must be the clause the break touches. A run whose output holds `[setup failed]`, `[build failed]` or a compile error is INVALID. First check that a break does something.
4. A clause only a sibling test covers is not accepted. A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in (Windows, Ubuntu, `wsl.exe`, the server, the terminal). Start no live run and nothing native on Windows.
6. One picture per agent-run AC that you took yourself (a terminal capture of the run or the page): nothing drawn on it, no test name, SHA, address, token, email, user or computer name.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes (four lanes, first come, first served; a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Scratch `~/.cache/v99-au3/`, `TMPDIR=/tmp/v99a3` (memory: small files only), `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'" (every test program gets an empty HOME)`; delete all of it at the end (it holds a password file). Make the ClickHouse database before the first run too (`CREATE DATABASE IF NOT EXISTS <db>`), or AC5 hangs. Your own Postgres databases (names ending in `_test`, made before the first run, in `leorna-test-pg`; drop only your own) and one ClickHouse/MongoDB pair `v99-au3-*`, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`; Chrome needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and `LEORNA_TEST_CHROME_BIN` (`gates.md`). No `set -x` in scripts that pass passwords. Never `go clean -cache`. Don't end your turn while a run of yours is your only next step: poll in steps under 3 minutes, or read code meanwhile.

## Skills (load, and say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard`. Read `gates.md` and both `references/repeat-mistakes.md` files (leorna, feature-dispatch).

## Output
`auditor-3/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row; AC8 `not_run`. Self-check, staying blind: copy it with its files into two scratch folders and run `ac-check.sh --repo <worktree> --base a8059a6fa69961d73a101463cb227c6e21937704 --plan <plan-approved.md> <a>/ac.json <b>/ac.json`; quote its last line.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
