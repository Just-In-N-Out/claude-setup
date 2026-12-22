# REVIEWER brief (round 1, full): taking back a share deletes the copy, and long chats can be shared (ClickUp 1k5ntzu0xe6, part 1 with 1b) — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into `evidence/1k5ntzu0xe6/review-1/` and your scratch `~/.cache/xe6r1/` (`TMPDIR=/tmp/xe6r1`; delete both at the end). **Model:** Opus 5.6, effort high. All paths below under `/home/justin/.hermes/plans/leorna/`.

## What to review
`249e35df0cc9fa17e4ac785d1b9f403905632bdb..4e90e86dbf6c9fb5139be25d767661e2cb631b28` on `feat/1k5ntzu0xe6-revoke-deletes-copy` (worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, read only). Base is `249e35d`, never main. Nine commits, 13 files. Work in your own detached `git clone --shared`.
Contract: `evidence/1k5ntzu0xe6/plan-approved.md` (AC1 to AC5 and AC7 to AC9 here; AC6 is the app's, part 2) with `justin-decisions.md`. Builder's proof: `evidence/1k5ntzu0xe6/builder/`, `follow-ups.md` (known, not findings unless you show they are worse than written).

## Look hard at (this code deletes people's data on a server that is updated next)
- **Deletes too much:** can taking back a share, making one, the nightly clean-up or a failed step ever delete a chat, upload or share that is not exactly the one meant: another share of the same chat, another person's or company's, the original upload of a chat that also uploads in the background, an upload that is still receiving messages, a share someone else took back at the same moment? The daily `DELETE … OR revoked_at IS NOT NULL` over all companies: is there any `revoked_at` that does not mean "taken back"?
- **Deletes too little or lies:** the answer says "deleted" while something stays (PostgreSQL, ClickHouse, MongoDB, search text, summaries, the audit line that keeps the title on purpose).
- **Order and failure:** a crash or timeout between the stores, the 20-second limit counted from the start of the request, two take-backs at once, the same retry key after a take-back (now a new share instead of 409: can a client retry make two shares?), a share whose upload is already gone.
- **Tenant and role checks** on every changed path; an administrator taking back the share of someone who left; nothing about another company in an answer or a log.
- **The cut (AC7, AC8):** every place that cuts a summary, the limits in bytes, text that is not valid at the start already, combining characters and emoji of several code points (half an emoji is no broken character, but is it what the plan wants?), "exactly the same summary as before" for chats cut between characters.
- **AC9:** 400 only for text that can never be stored; a database that is down or full still answers 503; the log names the reason and never the text.
- **Contract:** OpenAPI, generated code, README and answers agree; today's client (`feat/1k5ntzu0vj1-codex-settings` at `9138137` in leorna-client) still works with every changed answer.
- **Old clients and going back:** the server may be set back to `249e35d`: does anything written by the new code break it?
- Tests: can each fail? Rerun at least 15 of the 90 breaks of your choice plus 6 of your own.
- **Gates** in your clone: gofmt, `go vet`, lint, the contract check, gitleaks over the range; the ten story tests once, with real PostgreSQL. `make check` ran on this head (exit 2 for one test only, `TestGitHistoryComparesMainCommits`, which this PC's git guard refuses, also on the base): open `builder/gates/`, confirm it is real, don't rerun it.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; many small jobs in one turn of about 10 minutes. Your own Postgres database (name ends in `_test`, in `leorna-test-pg`, made before the first run, dropped at the end); at most one ClickHouse/MongoDB pair (`xe6r1-*`), removed with `docker rm -fv`. Every test program gets an empty HOME of its own; commit nothing. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, then `~/.local/leorna-toolchain/bin`. A live run uses Justin's screen: start nothing on Windows.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`, `authorized-write-safety`, `privacy-compliance-guard`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
`evidence/1k5ntzu0xe6/review-1/review.json` in the format of `feature-dispatch/references/review-loop.md`: `{"round": 1, "scope": "full", "from": "249e35df0cc9fa17e4ac785d1b9f403905632bdb", "head": "4e90e86dbf6c9fb5139be25d767661e2cb631b28", "findings": [...]}`; P0 to P2 need a concrete real-use scenario; anything small is P3 (Justin wants no new cards: P3s go to `follow-ups.md`, you only list them). Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6`; quote its last line.
Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. Live clauses are `not_run`.

## Rules
Never push, post, rebase, merge, or touch any live server, any cloud resource, the story branch, or Justin's real `~/.claude`/`~/.codex`. Never print tokens or passwords; no `set -x` in scripts that pass them. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
