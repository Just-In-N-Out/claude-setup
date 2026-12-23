# AC AUDITOR brief (blind): 1k5ntzu0xe6 server part, taking back a share deletes the copy — leorna-control-plane

**Role:** blind AC auditor, report only (change no repo file, commit nothing). **Model:** Opus 5.6, effort xhigh. Fresh.
You get only:
- the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/plan-approved.md` (AC1 to AC9; AC6 is the app's and comes later: `not_run`; live clauses are owed to a later run) and `justin-decisions.md` beside it;
- the worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, **head named in your prompt**, base `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (never main). Read it only; run everything in your own detached `git clone --shared` copies;
- your folder `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/auditor-1/`.
**Never open** any other folder or file of `evidence/1k5ntzu0xe6/` (`builder/`, `review-*/`, `fixer-*/`, `verifier-*/`, `live-local/`, `follow-ups.md`, `later-changes.md`), any other story's evidence, or other roles' scratch folders in `~/.cache`.

## Prove every AC yourself
Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part):
1. Each of AC1 to AC5 and AC7 to AC9: the named test alone, exact anchored name, on the head and on the base (your copy of the base plus the head's test files).
2. Read each test and decide whether it proves the AC's words: can it fail, does it skip silently, does it assert every clause, kind of input, quoted sentence, "exactly", "only", "nothing", "never", and every number on both sides? Expected values read from product constants prove nothing.
3. Every break the approved plan assigns to an AC, against that AC's cited test alone, and your own breaks on every clause. Grade each kill by its failing line. A run with `[setup failed]`, `[build failed]` or a compile error is INVALID. First check that a break does something.
4. A clause only a sibling test covers is not accepted. A gap is only a gap when a real mistake would stay green: write the scenario.
5. Per AC name what the test replaces with a stand-in. Start no live run.
6. One picture per agent-run AC that you took yourself: nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name.

## Load
Scratch `~/.cache/xe6a1/`, `TMPDIR=/tmp/xe6a1`, names `xe6a1*`; delete all at the end. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own) and containers, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. No `set -x` in scripts that pass passwords; never `go clean -cache`. A log that ends in the middle counts as not run. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Don't end your turn while a run of yours is your only next step.
## Skills (load, say so)
`leorna` (auditor role), `engineering-best-practices`, `mutation-testing-discipline`, `security-best-practices`, `multi-tenant-auth-management`. Read `gates.md` and both `references/repeat-mistakes.md` files.
## Output
`auditor-1/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`, with a `command` on each row. Self-check, staying blind: copy it with its files into two scratch folders, run `ac-check.sh --repo <worktree> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb --plan <plan-approved.md> <a>/ac.json <b>/ac.json`, quote its last line.
Return `{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, stand_ins[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`
## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real chats or tool folders. Never open `server.env`. Stop only what you start.
