# BUILDER brief, part 1: 1k5ntzu0xe6, taking back a shared chat also deletes the copy (leorna-control-plane)

**Role:** BUILDER, pipeline **Full**. **Model:** Opus 5.6, effort xhigh.
**The plan is approved; don't re-plan.** Contract, read-only: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. Read both in full first.
**This part:** tasks 1 to 5 (criteria 1 to 5, the contract, README, `delivery/stories.json`). Tasks 6 to 8 (the client) come later, from another builder. No live run by you.

## Where
Worktree (already made): `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, branch `feat/1k5ntzu0xe6-revoke-deletes-copy`, at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`. Only you write there. **Never bring in `main`, never rebase**, never touch another worktree or the main checkout (its untracked files stay). No `.github/` change.

## Build
Plan order, each test first and seen failing on the old code for the stated reason, one commit per task (`fix(1k5ntzu0xe6): …`).
- Every criterion's own test proves every clause alone: exact counts and answers from the database and the HTTP response, never from the product's own reader on both sides; the plan's values (204, 404, 503, the header's name and value, one year) as literals. Print observed values in pass lines. The plan's "deliberate breaks" are your mutants: each killed at its clause's line, plus one for every other clause.
- Another company, another person and another chat with the same text are in the fixtures of every delete: prove by a before-and-after of all rows that they did not change.
- One picture per criterion in `builder/pics/` (a terminal capture of the result is fine): the result only, no banner, no test name, no SHA, no user or computer name, no email, no tenant id.
- **Live is the proof** (Justin, 2026-12-21): write `builder/live-steps.md`, exact steps for the agent who updates his server and runs the live checks, from `evidence/1k5ntzu0b0k/live/install-record.md` and the plan. Never write the server's address in it. Say per criterion what your test replaces with a stand-in.
- For the two leftover uploads of 2026-12-21: write in `live-steps.md` how that agent can tell for certain which they are (time of the upload, the share's own record, the count of messages), read-only first, and what to do when it isn't certain: leave them.

## Load: this PC is short of memory, and six agents share it
- Heavy steps (package suites, lint, vet, `make check`, database tests, mutants) only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (pipeline: `turn.sh bash -c '…'`; 75 = no turn yet: write code meanwhile), at most about 10 minutes a turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- The client's 1k5ntzu0v9x builder and 1k5ntzu0v99 reviewer go first.
- Postgres: your own database in the running `leorna-test-pg` container (`xe6b_*`), dropped at the end. ClickHouse and MongoDB: one pair `xe6b-*`, only for the runs that need them, removed with `docker rm -fv`.
- `TMPDIR=/tmp/xe6b`, `GOTMPDIR=~/.cache/xe6b`; delete both at the end. Go from `~/.local/leorna-toolchain` as `gates.md` says. Never `go clean -cache`. No `set -x` where a password is passed.
- **Final gates:** the control plane's gates in `gates.md`, every criterion's test alone by exact name (none skipped), gitleaks over your commits, `make check`, and the Postgres, ClickHouse and MongoDB tests, with exit codes in `builder/gates/`. A gate that is red on `249e35d` too is shown red there and named, not fixed.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`, `authorized-write-safety`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
- Never push, open a PR or post. Never touch a live server or a cloud account. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`. Stop only what you start.
- Another bug: `found_else`. A real trade-off: rule it, list it in `rulings[]`. A question only Justin can answer: finish the rest first, then return it.
- SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, commits[], rulings[], ac_status[{ac, test, picture, stand_ins, live_steps}], mutants, gates[{name, exit}], owed_live[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
