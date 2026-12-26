# AC AUDITOR brief (blind): small fixes, both parts, plus the app half of "taking back a share" — leorna-client

**Role:** blind AC auditor, report only: change no repo file, commit nothing.
You get only:

| Set | Approved plan | Words approved after it | ACs | Base | Your folder |
|---|---|---|---|---|---|
| A | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part1/plan-approved.md` | `approved-later-words.md` beside it | AC3, AC12 to AC16 | `20d97f6fad7eeee9d5bfcf1980e13143264e75ad` | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/final-auditor/part1/` |
| B | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2/plan-approved.md` | `approved-later-words.md` and `approved-limits.md` beside it | AC1, AC2, AC4 to AC9, AC11, AC17 to AC28; AC10 is live: `not_run` | `1d24be5aff27ed7700692cc22ecabcdb912700ac` | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/final-auditor/part2/` |
| C | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/plan-approved.md` | `justin-decisions.md` beside it | AC6 only; the others are the server's: `not_run` | `88d5f70e5bc40486a9c15d8f1f9190abe8bae4d2` | `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/app/final-auditor/` |

- Sets A and B are parts of one card: its whole approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/plan-approved.md` is allowed too (the D sentences and the breaks); the part's own plan wins where they differ. The older `plan-approved-*` versions stay closed.
- `justin-decisions.md` beside each plan. The later words win over the plan, a later line over an earlier one. `approved-limits.md` holds cases the main session accepted as limits: don't refuse for them, but say so if one of them is everyday use.
- The two rules every judge has: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md` (**its newest rule at the top comes first:** refuse only for everyday use, privacy, or a test that can't fail; rare cases go to `follow_up[]`) and `/home/justin/.hermes/plans/leorna/evidence/ctxsw-known-being-fixed.md`.
- **Head** `3a824289faaf29cfa1ea121f4234a9bdc2865ed8` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2` (read only; never main); run everything in your own `git clone --shared` copies.

**Never open** any other file or folder of any story's evidence (`builder*/`, `review-*/`, `fixer-*/`, `verifier*/`, `final-verifier/`, `live*/`, `follow-ups.md`, `later-changes.md`, `ac-check-*.txt`, `ctxsw-joined/`), the handoff notes, other briefs, or other roles' scratch folders in `~/.cache`. The tool scripts named below are allowed.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each agent-run AC: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "once", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own on every clause. Grade each kill by its failing line. `[setup failed]`, `[build failed]`, a compile error or a log that ends in the middle is INVALID; "begin/finish the desktop sign-in" means the test server answered late, "subtest may have called FailNow on a parent test" is incomplete: run those again alone. First check that a break does something. A break that takes away a guard must not be able to run forever: `-timeout` and the memory cap always.
4. A clause only a sibling test covers is not accepted, unless the gap is small by the ruling (then `follow_up[]`, with a run or probe of yours that shows the program is right). A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
7. **AC25's test runs twice:** with -race, and without (`go test -mod=vendor -count=1 -timeout 20m -run '^TestSmallFixesAC25OneLongMessageNoLongerStopsAChat$' ./desktop`). AC11, AC12 and AC22 need `LEORNA_TEST_CHROME_BIN`. AC12 once with `LEORNA_FULL_TABLE=1`, without -race. Big tables: grade breaks against the changed subtests first, then only the survivors against the whole test.
8. **AC3, AC13, AC22 and AC23 have a Windows side:** what a Linux stand-in can't show runs natively, one at a time through `flock ~/.cache/ctxsw-native.lock`, only while no file `/home/justin/.hermes/plans/leorna/evidence/ctxsw-batch1/SCREEN` exists, made-up homes and tool names only, no window on his screen and no break that opens one (never a changed show flag or AllocConsole), `win-state.py` before and after SAME (`gates.md`); never `wsl --shutdown` or `--terminate`. "accept4 failed 110" is a known fault of this PC: run it again.
9. No real Claude Code or Codex in this audit.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: use it to read the tests and write your clause table. Scratch `~/.cache/vj1b/`, `TMPDIR=/tmp/<same>`, all names with that prefix; delete everything at the end. `turn.sh` hands its own variable `T` to your job: never read `T` from outside. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own), your own ClickHouse database and one container pair, removed with `docker rm -fv`. Your runner locks its copy (`flock`). Start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. No `set -x` in scripts that pass passwords; never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Output
One `ac.json` per set, in your folder of that set, in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base <the set's base> --plan <the set's plan> <a>/ac.json <b>/ac.json`, quote its last line for each set.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], follow_up[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Stop only what you start.
