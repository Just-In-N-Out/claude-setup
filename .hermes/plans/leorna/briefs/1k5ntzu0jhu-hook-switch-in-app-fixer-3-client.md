# FIXER brief, round 3 (after review 3): 1k5ntzu0jhu Engineers turn the terminal hook on and off in the Leorna app — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.5, high. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0jhu-hook-switch-in-app` (branch `feat/1k5ntzu0jhu-hook-switch-in-app`), head `c5e06585322ca4f9967c20c21c577570769612d9`, acceptance base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-3-client/` (yours). Scratch `~/.cache/jhu-f3/` (literal; short TMPDIR `~/.cache/jhu-f3/t`; delete at the end). Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/plan-approved.md`. Justin's standing answer "Medium gets fixed": `review-3/justin.json`.

## Fix (review 3: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-3/review.json`)
- **R3-1 (P2), test-only:** `chatupload/toolhooks/switch.go:144` (`finishOff`'s answer check under the hook's lock) has no test; fixer 2 recorded its mutant K2a as "equivalent", which is wrong: that check stops Check from undoing an `on` that finishes while Check waits for the lock. Add the reviewer's probe as a real test (`review-3/probes/zz_r3_th_test.go`, `TestR3P1OnWhileCheckWaitsForTheLock`; method: hold the lock, start Check so it passes the first check and waits, finish `on` through a twin manager whose state path differs (same files, other lock file), copy the twin's state into the real state file, release the lock; then every file keeps Leorna's line and the answer stays "yes"). Give it a plain name in the package's style. RED: K2a (the under-lock check removed) fails it, on its own assertion line, under `-race`; GREEN on head, 5 of 5 runs with `-race -count=5`. Correct the K2a record in `fixer-2-client/mutants/` notes by writing a short `fixer-3-client/K2a-correction.md` (don't edit fixer 2's files); K2b (the check before the lock) is the equivalent one.
- No code change. P3 R3-2 (docs) is a follow-up.

## Do
One `test(1k5ntzu0jhu): …` commit (identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines, never commit CLAUDE.md). Mutants on disk copies or `-overlay` under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` (commands with `$` go in a script file), grade by failing line, a build/setup error is INVALID. Gates on the new head: `make lint` first, `make check` (CI form), `go test -race -count=3 ./chatupload/toolhooks/ ./desktop/`, gofmt, gitleaks over your commit, and AC1–AC7 alone by name (no AC8 rerun needed: no Windows code changed). **Load caps:** at most 2 heavy suites at once; other agents share this desktop.

## Skills
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch other worktrees. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only), sign-in, PATH, Run key, Startup folder or Credential Manager. No `.github/`, no `CLAUDE.md`. Remove any containers with `docker rm -fv` and drop your own databases (`jhu_f3*`). Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{id, test, red, green, mutants}], gates[{name, exit}], ac_runs[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
