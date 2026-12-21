# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fix commit 0b4dd3d — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr4/` (literal; TMPDIR `~/.cache/dr4/t`; delete at the end). **Model/effort:** Opus 5.5, high.

## What to review
One test-only fix commit on the combined batch branch `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`): `122aed7c43760153170b6d5a0f89f35d0f38b2c5..0b4dd3d7585e9804bbaab4a9275bfec00a91945f` (`0b4dd3d test(1k5ntzu0jhv): AC12's scratch Codex config turns plugins off`, only `chatupload/limits/ac12_real_test.go`, +58). Story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main).
- It answers 1k5ntzu0jhv review 3's R3-2 (P2: AC12's scratch Codex `config.toml` lacked `[features] plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-3/review.json`. Fixer evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-2-combined/` (red, green, 3 mutants, AC12 as committed).
- The other two stories in the batch (1k5ntzu0jjv, last clean at 122aed7 in `evidence/1k5ntzu0jjv/review-2/`; 1k5ntzu0jhu, last clean at 122aed7 in `evidence/1k5ntzu0jhu/review-5/`) need a delta review of the same commit because it moved the shared head (batch-combine step 6). Confirm the commit touches none of their files or behaviour.

## Look at
- Is the TOML right (top-level keys before `[features]`, the table before `[model_providers.standin]`) and does `checkScratchCodexConfig` really fail when a key is missing, `true`, or under the wrong table? Reproduce at least one mutant yourself (`-overlay`, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, commands with `$` in a script file).
- Does the new no-tools test `TestAC12ScratchCodexConfigTurnsOffUpdatesAndPlugins` run in the normal suite (no env gate) and stay hermetic (only `t.TempDir()`)?
- Optional: AC12 as committed with `LEORNA_REAL_TOOLS=1` and `~/.local/node-v22.23.3/bin` first on PATH (Codex 0.166.0), in the scratch homes the test makes. **Never run `codex` or `claude` yourself with the real HOME, not even `--version`**: read a version from `<prefix>/lib/node_modules/@openai/codex/package.json`. Count the real `~/.codex/sessions` with `ls | wc -l` before and after only.
- Gates on 0b4dd3d in your own `git clone --shared` (detached): `make lint`, `go vet ./...`, gofmt, `go test -count=1 ./chatupload/limits/`, gitleaks over the commit. No full `make check` (test file only; the combine's gates at 122aed7 stand).

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/projects/-home-justin-Leorna/memory/codex-cli-offline-checks.md` first.

## Output
1. Write three review files, each `{"round": N, "scope": "delta", "from": "122aed7c43760153170b6d5a0f89f35d0f38b2c5", "head": "0b4dd3d7585e9804bbaab4a9275bfec00a91945f", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-4/review.json` (round 4, ids R4-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-3/review.json` (round 3, ids R3-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-6/review.json` (round 6, ids R6-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1 --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>` and quote each last line.
3. Return as text: `{verdict: clean|findings, per_story{jhv, jjv, jhu}, findings[...], gates[{name, exit}], found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (count only), sign-in or Windows state. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
