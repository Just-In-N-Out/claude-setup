# VERIFIER brief: 1k5ntzu0xe6 server part, taking back a share deletes the copy — leorna-control-plane

**Role:** fresh, independent VERIFIER, read-only: change no source, commit nothing. **Model:** Opus 5.6, effort high.
**Head** `1dd82c02ad3415f34b7b7974a3c83b6dd9f79985` (worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, read only), **base** `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (what his server runs; never main).
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/plan-approved.md` (AC1 to AC9), `justin-decisions.md`, `later-changes.md`. AC6 is the app's and comes later: `not_run`, and say so. Live clauses are owed to the live run on his server: name them, don't run them.
**Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/verifier-1/`. Read the reviews (`review-1/` to the newest), `fixer-3/pairings.md` and `fixer-3/mutants/results.tsv` as your start, not as proof.

## Do
1. Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`: each of AC1 to AC5 and AC7 to AC9: its named test alone, by exact anchored name, on head and on base (a copy of the base with the head's test files; the smallest stand-in when it doesn't build, so that it fails on behaviour).
2. Judge each test against the plan's words: every clause, quoted sentence, number on both sides, "only", "each", "never", "nobody". Expected values must be literals of the plan. Write `CLAUSES.md`: one row per clause with its test line and its break.
3. At least one break per clause against that AC's own test, graded by its line; a third of fixer 3's 178, of your choice; everything the last review names as a hole.
4. Gates on this head: gofmt, vet, lint, contracts-check, gitleaks over base..head, authors, no `.github/` or CLAUDE.md. `make check` ran here on 2026-12-23 (exit 0, `fixer-3/gates-2/`): open it, confirm the head, cite it.
5. One picture per agent-run AC (a terminal capture of the result): nothing drawn on it, no test name, SHA, address, token, tenant id, email, user or computer name. Look at each.
6. `LIVE.md`: per AC what the tests replace with a stand-in, what the rehearsal proved (`live-local/report.md`, on 6899815, same product code: check that with git), what the run on his server still owes.
7. `ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`; self-check with a scratch copy as the second report; quote its last line.

## Load
Scratch `~/.cache/xe6v1/`, `TMPDIR=/tmp/xe6v1`, names `xe6v1*`; delete all at the end. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Your own databases (`*_test`, in `leorna-test-pg`, made before the first run; drop only your own) and containers, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. No `set -x` in scripts that pass passwords; never `go clean -cache`. A log that ends in the middle counts as not run. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
## Skills (load, say so)
`leorna` (VERIFIER role), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`, `multi-tenant-auth-management`. Read `gates.md` and both `references/repeat-mistakes.md` files.
## Return
`{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], gates[], mutants{total, killed, survived[]}, live[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`
## Rules
Never push, post, commit, or touch Justin's live server or any other server, the story branches, his real chats or tool folders. Never open `server.env`. Stop only what you start.
