# AC AUDITOR brief (blind): 1k5ntzu0vgc, switching back continues your own chat — leorna-client

**Role:** blind AC auditor, report only: change no repo file, commit nothing.
You get only:
- the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/plan-approved.md` and `justin-decisions.md` beside it;
- the words approved after it: `approved-later-words.md` beside it; they win over the plan where they differ, a later line wins over an earlier one, and each everyday rule there is a clause of AC6 (sentences: of AC4);
- the two rules every judge has: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md` (**its newest rule at the top comes first:** refuse only for everyday use, privacy, or a test that can't fail; rare cases go to `follow_up[]`) and `/home/justin/.hermes/plans/leorna/evidence/ctxsw-known-being-fixed.md`;
- **head** `b5215a5d86fa4533a70b29e5f7743c297ed195de` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-context-switching-joined` (read only), **base** `78b31d079af058deb3824e79e9e4a9eeb30f7bb1`, never main; run everything in your own `git clone --shared` copies;
- your own folder `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/auditor-1/`. ACs: AC1 to AC7; AC8 is live: `not_run`.

**Never open** any other file or folder of any story's evidence (`builder*/`, `review-*/`, `fixer-*/`, `verifier*/`, `ctxsw-joined/`, `live*/`, `follow-ups.md`, `later-changes.md`), the handoff notes, other briefs, or other roles' scratch folders in `~/.cache`. The tool scripts named below are allowed.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each agent-run AC: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "once", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own on every clause. Grade each kill by its failing line. `[setup failed]`, `[build failed]`, a compile error or a log that ends in the middle is INVALID; "begin/finish the desktop sign-in" means the test server answered late, "subtest may have called FailNow on a parent test" is incomplete: run those again alone. First check that a break does something. A break that takes away a guard must not be able to run forever: `-timeout` and the memory cap always.
4. A clause only a sibling test covers is not accepted, unless the gap is small by the ruling (then `follow_up[]`, with a run or probe of yours that shows the program is right). A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
7. **AC7 needs real Claude Code and real Codex:** once on the head, only through `nonet.sh`, `nonet-claude.sh` and `nonet-codex.sh` in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/` (closed network, a stand-in AI, made-up text, scratch homes; `nonet.sh check` must be green first; Codex settings of `gates.md`). If a request leaves the closed network, stop and say so.
8. AC6 is a big table: grade breaks against the changed subtests first, then only the survivors against the whole test.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: use it to read the tests and write your clause table. Scratch `~/.cache/vgca/`, `TMPDIR=/tmp/<same>`, all names with that prefix; delete everything at the end. `turn.sh` hands its own variable `T` to your job: never read `T` from outside. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own), your own ClickHouse database and one container pair, removed with `docker rm -fv`. Your runner locks its copy (`flock`). Start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. No `set -x` in scripts that pass passwords; never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Output
`<your folder>/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base 78b31d079af058deb3824e79e9e4a9eeb30f7bb1 --plan <plan-approved.md> <a>/ac.json <b>/ac.json`, quote its last line.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], follow_up[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Stop only what you start.
