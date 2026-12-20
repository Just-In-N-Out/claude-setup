# FIXER brief, round 8 (after review 10): 1k5ntzu0b0u choose which chats upload — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.5, high. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0u-choose-chats-upload` (branch `feat/1k5ntzu0b0u-choose-chats-upload`), head `cf060760816a37f3033caaf6286304ad5e3771fa`, acceptance base `f393bba3badbdbfea2f298e7eaf8cbd5b1ef6256`. Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/fixer-8-client/` (yours). Scratch `~/.cache/b0u-f8/` (literal; delete at the end).

## Fix (review 10: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/review-10/review.json`; Justin's standing "medium gets fixed")
- **R10-1 (P2)** `chatupload/choose_ac_test.go:361` (`pairs`) and `:439-440` (comment): D6's too-old row is paired with nothing, so mutant `ac13-mv1` (too-old moved below no-choice in `statusLine`, `view_rules.go:121`; spec `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/review-10/specs/ac13-mv1.json`) survives AC13's own test. Add the pair "too-old over no-choice" (reviewer's overlay, proven: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/review-10/specs/probe-pair-choose_ac_test.go.txt` and `mutants/probe-pair-tooold-overlay*.log`), and fix the comment. Also check every other D6 row can't *move* past a row it can co-occur with (grade row moves, not only swaps); add any missing pair.

## Do
Test-only. RED: mv1 passes the old AC13 test and fails the new one, on its own pair sub-test line (run AC13 alone, mutants on disk copies under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; a build/setup error is INVALID). GREEN on the unmutated code. One `test(1k5ntzu0b0u): …` commit (identity from `~/.gitconfig`, no AI attribution lines). Gates on the new head: `make check` (CI form), `./chatupload` alone with the e2e variables `-race -timeout 1800s`, `make lint audit`, gofmt, gitleaks over your commit, Story 5 AC1–AC15 alone by name. Keep load low: at most 2 ClickHouse/MongoDB pairs and 2 heavy suites at once.

## Skills
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch other worktrees. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only), sign-in, PATH, Run key, Startup folder or Credential Manager. No `.github/`, no `CLAUDE.md`. No `set -x` with passwords. Remove your containers with `docker rm -fv` and drop your own databases. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{id, test, red, green, mutants}], gates[{name, exit}], ac_runs[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
