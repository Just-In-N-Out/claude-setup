# AC AUDITOR brief (blind): Codex chats where he went back (1k5ntzu0vgd, 34df7f9) — leorna-client

**Role:** blind AC auditor, report only: change no repo file, commit nothing. **Model:** Opus 5.6, effort high.
You get only:
- the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/plan-approved.md` and `justin-decisions.md` beside it;
- the two rules every judge of these cards has: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md` (Justin's ruling: what a small test gap is, reported in `follow_up[]` and not refused, and what is always refused) and `/home/justin/.hermes/plans/leorna/evidence/ctxsw-known-being-fixed.md` (four program bugs fixed on other cards: name them, don't refuse for them; they say nothing about your card's result);
- **head** `34df7f9b8a13c6c41d0e97756201855e2f3fd10f` in the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgd-fix1` (read only), **base** `91390f60d43364ca2e88ca430b402d3b1f7e9e47` (the accepted head this card stacks on, never main); run everything in your own `git clone --shared` copies;
- your own folder `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/auditor-1/`. ACs: AC1 to AC6, none is live.

**Words approved after the plan** (they win over the plan where they differ):
- AC2, "a chat that an older Leorna already uploaded wrongly is put right without a new message" means a chat that upload is allowed for. A chat that began before "new chats only" was chosen and was never picked stays untouched, as D7 says.
- `leorna private` counts a chat noted in this terminal also when it has no title because he went back to the first message and sent nothing; a Codex chat nobody ever wrote in is passed over.
- `leorna switch` passes over a truly empty chat as after /clear, but never silently takes another chat when this one had messages before he went back: it says "This chat has no messages to switch yet."
- Each of these sentences must be held by the cited test of the AC it belongs to (AC1, AC2 or AC5).
- **Two questions lie with Justin; name them if you meet them, don't refuse for them:** a chat begun in an allowed folder and continued in a switched-off one; and "new chats only" with an older, never picked chat gone back to the first message whose first file was deleted by hand.

**Never open** any other file or folder of any story's evidence (`builder/`, `review-*/`, `fixer-*/`, `verifier*/`, other `auditor*/`, `live/`, `follow-ups.md`, `later-changes.md`, `ac-check-*.txt`), the handoff notes, other briefs, or other roles' scratch folders in `~/.cache`. The tool scripts named below are allowed.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each agent-run AC: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "once", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own on every clause. Grade each kill by its failing line. `[setup failed]`, `[build failed]`, a compile error or a log that ends in the middle is INVALID; "begin/finish the desktop sign-in" means the test server answered late, "subtest may have called FailNow on a parent test" is incomplete: run those again alone. First check that a break does something. A break that takes away a guard must not be able to run forever: `-timeout` and the memory cap always.
4. A clause only a sibling test covers is not accepted, unless the gap is small by the ruling (then `follow_up[]`, with a run or probe of yours that shows the program is right). A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
7. **AC6 with the real tools** (Codex 0.179.0, Claude Code): run it once yourself, only through `nonet.sh start|check|run|stop <folder>`, `nonet-codex.sh` and `nonet-claude.sh` in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/` (closed network, made-up text, scratch homes, `openai_base_url` at the stand-in too, Codex settings of `gates.md`). `check` must be green first; never the `.before-…` files; never Docker's socket or `systemd --user` from inside. If it isn't green, wait and tell "main". If a request leaves the closed network, stop and say so at once. Read both screens yourself, top to bottom.
8. Are the made-up Codex chats of AC1 to AC5 shaped like the ones real Codex writes in AC6 (files, first lines, times, folders)? A difference that hides a real mistake is a hole.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check copies and breaks first (`gates.md`, go/types tool). Waiting for a turn can take an hour: use it to read the tests and write your clause table. Scratch `~/.cache/vgda/`, `TMPDIR=/tmp/<same>`, all names with that prefix; delete everything at the end. `turn.sh` hands its own variable `T` to your job: never read `T` from outside. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own Postgres databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own), your own ClickHouse database and one container pair, removed with `docker rm -fv`. Your runner locks its copy (`flock`). Start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. The control plane from your own shared clone at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` with a clean stamp. Every test program gets an empty HOME of its own: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. Chrome: `gates.md`. No `set -x` in scripts that pass passwords; never `go clean -cache`. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.

## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md`, `ac-verification.md` and both `references/repeat-mistakes.md` files.

## Output
`<your folder>/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base 91390f60d43364ca2e88ca430b402d3b1f7e9e47 --plan <plan-approved.md> <a>/ac.json <b>/ac.json`, quote its last line.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], follow_up[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or his Leorna app. Never open `server.env`. Stop only what you start.
