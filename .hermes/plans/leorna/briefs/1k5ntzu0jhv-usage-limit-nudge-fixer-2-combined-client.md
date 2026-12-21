# FIXER brief, round 2 (on the combined batch head): 1k5ntzu0jhv Leorna offers to continue in the other tool when Claude Code or Codex hits its usage limit — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.5, high. Work in the **combined batch worktree** `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` (branch `feat/1k5ntzu0jhu-ctxsw-batch1`), head `122aed7c43760153170b6d5a0f89f35d0f38b2c5`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Commit there (this is the batch's shared branch; you are the only agent writing to it now). Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-2-combined/`. Scratch `~/.cache/jhv-f2/` (literal; short TMPDIR `~/.cache/jhv-f2/t`; delete at the end). Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/plan-approved.md`. Justin's standing answer "Medium gets fixed": `review-3/justin.json`.

## Fix (review 3: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-3/review.json`)
- **R3-2 (P2), test-only:** `chatupload/limits/ac12_real_test.go:153-163` (`newScratchTools`) writes the scratch Codex `config.toml` with only `check_for_update_on_startup = false`; add `[features]` with `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false` (match `chatupload/helper_threads_real_test.go:207`'s form; mind TOML: top-level keys before the `[features]` table). Check (`grep`) that no other `*_test.go` on the branch writes a scratch Codex config without those lines; fix any you find in the same commit and name them. Then run AC12 **as committed** (no overlay): `LEORNA_REAL_TOOLS=1 go test -run '^TestAC12RealClaudeCodeAndCodexLimitRecordsAreNoticed$' -v -count=1 ./chatupload/limits/` with Codex 0.166.0 and Claude Code in scratch homes (the test makes them), and show the scratch `config.toml` it wrote holds all four lines (a short assertion or a logged copy). Never press Enter on an update or sandbox menu; never run `claude`/`codex` with the real HOME; count the real `~/.codex/sessions` files before and after with `ls | wc -l` only (must be equal).
- P3 R3-1 (helper-thread rule drift) is a follow-up: don't fix it.

## Do
One `test(1k5ntzu0jhv): …` commit (identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines, never commit CLAUDE.md). Gates on the new head: `make lint` first, `go vet ./...`, gofmt, gitleaks over your commit, `go test -count=1 ./chatupload/limits/` (non-real tests). No full `make check` needed (test file only); say so. **Load caps:** at most 1 heavy suite; no containers needed.

## Skills
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read both `repeat-mistakes.md` files, `~/.claude/skills/leorna/references/gates.md` and `~/.claude/projects/-home-justin-Leorna/memory/codex-cli-offline-checks.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch the three story branches or their worktrees. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only), sign-in, PATH, Run key, Startup folder or Credential Manager. No `.github/`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{id, change, receipt}], gates[{name, exit}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
