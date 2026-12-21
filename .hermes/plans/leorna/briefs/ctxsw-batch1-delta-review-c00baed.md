# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fix commit c00baed — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr5/` (literal; TMPDIR `~/.cache/dr5/t`; delete at the end). **Model/effort:** Opus 5.5, high.

## What to review
One test-only fix commit on the combined batch branch `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`): `0b4dd3d7585e9804bbaab4a9275bfec00a91945f..c00baedba7a1941805b66862112296c881aa6cab` (`c00baed test(1k5ntzu0jhu): AC6 checks the switch's position where the answer and the files differ`, only `chatupload/hook_switch_ac_test.go`, +5 −2). Story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main).
- It answers the 1k5ntzu0jhu verifier's F1 (AC6 not accepted: the plan's mutant M14 in its flag-only form M14a survived AC6's cited test): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/verifier/` (`ac.json`, `CLAUSES.md`, `mutants/M14a-*.log`). Fixer evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-4-combined/`.
- The other two stories (1k5ntzu0jjv, last clean at 0b4dd3d in `evidence/1k5ntzu0jjv/review-3/`; 1k5ntzu0jhv, last clean at 0b4dd3d in `evidence/1k5ntzu0jhv/review-4/`) need a delta review of the same commit because it moved the shared head. Confirm it touches none of their files or behaviour.

## Look at
- Do the three new `aria-pressed` checks match the plan's D5/D6 rule for those states (`failed`: drawn off; `partly`: drawn on; every hook switched off in Claude Code: drawn on)? Is any AC6 page where answer and files differ still unchecked?
- Reproduce M14a yourself (the verifier's `verifier/bin/mutants.py` definition, `-overlay`, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, commands with `$` in a script file): killed on the new line; control green; AC6 alone `-count=3` green.
- Gates on c00baed in your own `git clone --shared` (detached): `make lint`, `go vet ./...`, gofmt, gitleaks over the commit, AC6 and AC7 alone by exact name with Chrome (`LEORNA_TEST_CHROME_BIN`). No full `make check` (test file only; the gates at 122aed7 and the verifiers' at 0b4dd3d stand).

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/projects/-home-justin-Leorna/memory/codex-cli-offline-checks.md` first.

## Output
1. Write three review files, each `{"round": N, "scope": "delta", "from": "0b4dd3d7585e9804bbaab4a9275bfec00a91945f", "head": "c00baedba7a1941805b66862112296c881aa6cab", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-5/review.json` (round 5, ids R5-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-4/review.json` (round 4, ids R4-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-7/review.json` (round 7, ids R7-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1 --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>` and quote each last line.
3. Return as text: `{verdict: clean|findings, per_story{jhv, jjv, jhu}, findings[...], gates[{name, exit}], found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (count only), sign-in or Windows state. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
