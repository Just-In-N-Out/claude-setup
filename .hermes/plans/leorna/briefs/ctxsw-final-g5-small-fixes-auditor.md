# AC AUDITOR brief (blind): the final version, group g5: small fixes and the app half of taking back a share — leorna-client

**Role:** blind AC auditor, report only: change no repo file, commit nothing. Paths under `/home/justin/.hermes/plans/leorna/`.
**Head** `4a2bbfb4e4a0c98086b98a58622427be555971d9` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (read only; never main). It is the one branch with all 16 stories (the Mac card 1k5ntzu13x7 joined too); the small fixes (1k5ntzu0vj1) and the share page (1k5ntzu0xe6) were accepted on 3a82428, before it.

You get only:

| Set | Approved plan | ACs | Base | Your report |
|---|---|---|---|---|
| A part 1 (1k5ntzu0vj1) | `evidence/1k5ntzu0vj1/part1/plan-approved.md` | AC3, AC12 to AC16 | `20d97f6fad7eeee9d5bfcf1980e13143264e75ad` | `evidence/ctxsw-final/g5-small-fixes/auditor/part1/ac.json` |
| B part 2 (1k5ntzu0vj1) | `evidence/1k5ntzu0vj1/part2/plan-approved.md` | AC1, AC2, AC4 to AC9, AC11, AC17 to AC28; AC10 live: `not_run` | `1d24be5aff27ed7700692cc22ecabcdb912700ac` | `evidence/ctxsw-final/g5-small-fixes/auditor/part2/ac.json` |
| C taking back a share (1k5ntzu0xe6) | `evidence/1k5ntzu0xe6/plan-approved.md` | AC6 only; the others are the server's (accepted on b712447): `not_run` | `88d5f70e5bc40486a9c15d8f1f9190abe8bae4d2` | `evidence/ctxsw-final/g5-small-fixes/auditor/share/ac.json` |

Sets A and B are parts of one card: its whole plan `evidence/1k5ntzu0vj1/plan-approved.md` is allowed too; the part's own plan wins. AC25 runs with and without -race; AC12 once with `LEORNA_FULL_TABLE=1`; AC11, AC12 and AC22 need `LEORNA_TEST_CHROME_BIN`.

- `justin-decisions.md` beside each plan, and `evidence/ctxsw-final/approved-later-words.md`: the words approved after the plans, for all stories. **A newer story's word wins over an older plan**; the limits in it are accepted: don't refuse for them, but say so if one is everyday use.
- `evidence/ctxsw-test-gaps-ruling.md` (newest rule at the top first: refuse only for everyday use, privacy, or a test that can't fail; rare cases go to `follow_up[]`) and `evidence/ctxsw-known-being-fixed.md`.
- Run everything in your own `git clone --shared` copies.

**Never open** any other file or folder of any story's evidence (`builder*/`, `review-*/`, `fixer-*/`, `verifier*/`, `auditor*/`, `final-*/`, `live*/`, `follow-ups.md`, `later-changes.md`, `ac-check-*.txt`, `ctxsw-joined/`, the `verifier/` folders beside yours), the handoff notes, other briefs, or other roles' scratch folders in `~/.cache`. If a file you need is not listed, ask "main". The tool scripts named below are allowed.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each agent-run AC: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "once", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own on every clause. Grade each kill by its failing line. `[setup failed]`, `[build failed]`, a compile error or a log that ends in the middle is INVALID; "begin/finish the desktop sign-in" means the test server answered late, "subtest may have called FailNow on a parent test" is incomplete: run those again alone. First check that a break does something. A break that takes away a guard must not be able to run forever: `-timeout` and the memory cap always.
4. A clause only a sibling test covers is not accepted, unless the gap is small by the ruling (then `follow_up[]`, with a run or probe of yours that shows the program is right). A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
7. Native Windows only for a clause that lives there: `flock ~/.cache/ctxsw-native.lock`, only while no file `evidence/ctxsw-batch1/SCREEN` exists, made-up homes and tool names, no window on his screen, `win-state.py` before and after SAME (`gates.md`).
8. A browser only with `--headless=new` and your own profile folder. Real Claude Code or Codex only where a cited test needs them, through `nonet.sh`, `nonet-claude.sh`, `nonet-codex.sh` in `evidence/1k5ntzu0vgc/planner/tools/`, `check` green first.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: use it to read the tests and write your clause table. Scratch `~/.cache/cfg5a/`, `TMPDIR=/tmp/<same>`, all names with that prefix; delete everything at the end. `turn.sh` hands its own variable `T` to your job: never read `T` from outside. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own), your own ClickHouse database and one container pair, removed with `docker rm -fv`. Your runner locks its copy (`flock`). Start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. The control plane from your own shared clone at `b712447c65b95ba4453e70b873df1e1ebad1c762` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. No `set -x` in scripts that pass passwords; never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Output
One `ac.json` per set, in your folder of that set, in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base <the set's base> --plan <the set's plan> <a>/ac.json <b>/ac.json`, quote its last line for each set.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], follow_up[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Never print the whole environment into a log or a report: it holds this session's token. Stop only what you start.
