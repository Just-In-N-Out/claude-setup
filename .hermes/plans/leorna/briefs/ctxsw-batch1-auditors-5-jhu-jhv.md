# AC AUDITOR brief (blind): terminal hook (jhu, 696fd81) and usage-limit offer (jhv, e3285bc) — leorna-client

Two fresh agents, one per card; your prompt says which card is yours. **Role:** blind AC auditor, report only: change no repo file, commit nothing. **Model:** Opus 5.6, effort high.
You get only:
- the approved plan `/home/justin/.hermes/plans/leorna/evidence/<card>/plan-approved.md` and `justin-decisions.md` beside it;
- the two rules every judge of these cards has: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md` (Justin's ruling: what a small test gap is, reported in `follow_up[]` and not refused, and what is always refused) and `/home/justin/.hermes/plans/leorna/evidence/ctxsw-known-being-fixed.md` (four program bugs fixed on other cards: name them, don't refuse for them; they say nothing about your card's result);
- **head** and worktree of your card in the table (read only), **base** `3f83b0c923cb247b65cecd2138328b96e1e843a7` (the accepted head these cards stack on, never main); run everything in your own `git clone --shared` copies;
- your own folder:

| Card | ACs | Head | Worktree | Your folder |
|---|---|---|---|---|
| 1k5ntzu0jhu, terminal hook on and off in the app | AC1 to AC9 (AC9 live: `not_run`) | `696fd813aa6698caebcfae9a06d740076f51eb80` | `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix11` | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/auditor-5/` |
| 1k5ntzu0jhv, usage-limit offer | AC1 to AC13 (AC13 live: `not_run`) | `e3285bcb89f782ae980e8f04d9d653f2848e4c2a` | `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix12` | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/auditor-5/` |

**Never open** any other file or folder of any story's evidence (`builder/`, `review-*/`, `fixer-*/`, `verifier*/`, other `auditor*/`, `live/`, `follow-ups.md`, `later-changes.md`, `ac-check-*.txt`), the handoff notes, other briefs, or other roles' scratch folders in `~/.cache`. The tool scripts named below are allowed.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each agent-run AC: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "once", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own on every clause. Grade each kill by its failing line. `[setup failed]`, `[build failed]`, a compile error or a log that ends in the middle is INVALID; "begin/finish the desktop sign-in" means the test server answered late, "subtest may have called FailNow on a parent test" is incomplete: run those again alone. First check that a break does something. A break that takes away a guard must not be able to run forever: `-timeout` and the memory cap always.
4. A clause only a sibling test covers is not accepted, unless the gap is small by the ruling (then `follow_up[]`, with a run or probe of yours that shows the program is right). A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
7. **Native Windows tests:** jhu AC8 (`TestAC8HookSwitchReachesARunningWSLSystemFromWindows`), jhv AC10 and AC11. One at a time through `flock ~/.cache/ctxsw-native.lock`, no window on Justin's screen (read each native break first: one that calls AllocConsole or changes a show flag opens a real window, so leave it out and say so), nothing native while `evidence/ctxsw-batch1/SCREEN` exists. Method: `leorna/references/gates.md` ("native Windows"), `win-state.py snap` and `diff` SAME around each run. `wsl.exe` ending with 0xffffffff is no verdict: run it again (if it stays: `python3 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/bigblocks.py`).

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: use it to read the tests and write your clause table. Scratch `~/.cache/<card's last 3 letters>-aud/`, `TMPDIR=/tmp/<same>`, all names with that prefix; delete everything at the end. `turn.sh` hands its own variable `T` to your job: never read `T` from outside. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own), your own ClickHouse database and one container pair, removed with `docker rm -fv`. Your runner locks its copy (`flock`). Start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. Real tools only in scratch homes with the Codex settings of `gates.md`. No `set -x` in scripts that pass passwords; never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Output
`<your folder>/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 --plan <plan-approved.md> <a>/ac.json <b>/ac.json`, quote its last line.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], follow_up[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Stop only what you start.
