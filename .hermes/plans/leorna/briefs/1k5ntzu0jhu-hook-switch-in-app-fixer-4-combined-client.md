# FIXER brief, round 4 (on the combined batch head, after the verifier): 1k5ntzu0jhu Engineers turn the terminal hook on and off in the Leorna app — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.5, high. Work in the **combined batch worktree** `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` (branch `feat/1k5ntzu0jhu-ctxsw-batch1`), head `0b4dd3d7585e9804bbaab4a9275bfec00a91945f`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). You are the only agent writing to it now. Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-4-combined/`. Scratch `~/.cache/jhu-f4/` (literal; TMPDIR `~/.cache/jhu-f4/t`; delete at the end). Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/plan-approved.md`.

## Fix (verifier: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/verifier/` — `ac.json`, `CLAUSES.md`, `mutants/M14a-*.log`)
- **F1 (P2, AC6 not accepted), test-only:** the plan's mutant M14 ("the switch's position follows the stored answer, not the files") in its flag-only form M14a (switch on exactly when the stored answer is yes) survives `TestAC6HookSwitchShowsTheRealStateAfterChangesElsewhere`, because the page where Leorna's line was taken out of both files by hand (`hook_switch_ac_test.go:694-700`, answer yes, no file on) waits for `data-state="failed"` but never checks `aria-pressed`. Add the check there (`#terminal-hook-toggle[aria-pressed="false"]`, right after `openTerminalTab("failed")`), and check `aria-pressed` on every other AC6 page where the answer and the files differ. RED: M14a (`-overlay` or a disk copy, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, commands with `$` in a script file) fails AC6 alone on its own new assertion line; GREEN on head, AC6 alone `-count=3`; M14b, M15, M16 still killed. Use the verifier's `verifier/bin/mutants.py` definitions where they fit.
- P3 F2 (AC8's "never started" sees only the test's runner) is a follow-up: don't fix it.

## Do
One `test(1k5ntzu0jhu): …` commit (identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines, never commit CLAUDE.md). Gates on the new head: `make lint` first, `go vet ./...`, gofmt, gitleaks over your commit, AC6 and AC7 alone by exact name with the e2e env (Chrome via `LEORNA_TEST_CHROME_BIN`; own databases `jhu_f4*`, containers `jhu-f4-*` if needed, removed with `docker rm -fv`). No full `make check` (test file only). **Load caps:** at most 1 heavy suite.

## Skills
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch the story branches. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex`, not even `--version`, with the real HOME), sign-in, PATH, Run key, Startup folder or Credential Manager. No `.github/`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{id, test, red, green, mutants}], gates[{name, exit}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
