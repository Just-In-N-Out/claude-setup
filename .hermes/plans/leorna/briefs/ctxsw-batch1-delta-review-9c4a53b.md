# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fix commits 72dc7e9, 9c4a53b — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr6/` (literal; TMPDIR `~/.cache/dr6/t`; Windows scratch `%TEMP%\dr6`; delete both at the end). **Model/effort:** Opus 5.5, high.

## What to review
Two test-only fix commits on the combined batch branch `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`): `c00baedba7a1941805b66862112296c881aa6cab..9c4a53b12e7e86dda50d907245e08365fe3b651b`:
- `72dc7e9 test(1k5ntzu0jhv): AC8 asserts the switch's label and its places whole` (`chatupload/limit_window_ac_test.go`)
- `9c4a53b test(1k5ntzu0jhv): AC10 runs the helper's real install and remove steps` (`chatupload/limits/` Windows test files: `ac10_windows_test.go` exported `HelperSteps` hook, new `helper_steps_windows_test.go` (package `limits_test`) running chatupload's real `Options.Main` install/remove, `helpers_windows_test.go` `TestMain` handling `--chat-upload-helper offer-open`)
Story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main).
- They answer the 1k5ntzu0jhv blind auditor's NOT ACCEPTED lines for AC8 (label only logged; mutant P8label survived) and AC10 (the clause "when the helper's install step and then its remove step run" was proven only by calling `Links.Install`/`Links.Remove` directly; W10a/W10b reached only a sibling test): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/auditor/` (`ac.json`, `mutants/`, `win/`) and `ac-check-c00baed.txt`. Fixer evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-3-combined/`. Approved plan: `evidence/1k5ntzu0jhv/plan-approved.md`.
- The other two stories (1k5ntzu0jjv, last clean at c00baed in `evidence/1k5ntzu0jjv/review-4/`; 1k5ntzu0jhu, last clean at c00baed in `evidence/1k5ntzu0jhu/review-7/`) need a delta review of the same commits because they moved the shared head. Confirm they touch none of their files or behaviour (note: chatupload is now linked into the limits Windows test program; say whether that changes any of their tests).

## Look at
- AC8: are all texts AC8 quotes now asserted whole? Reproduce P8label yourself (killed on the new line; control green).
- AC10: does the AC10 test now really run `chatupload/entry.go`'s install and remove steps (`installOfferLinks`/`removeOfferLinks`), not a copy? Is the hook safe (Windows-only, test-only, cannot reach a production build; no real `leorna-offer`/`Leorna.Client`/Run value written; scratch run key `HKCU\Software\Leorna\Test\ac10-*`)? Does the new cleanup delete only keys the test created (and `Software\Leorna`/`\Test` only if it created them and they are empty)? Could a tester whose PC already has a real `HKCU\Software\Leorna` lose anything? Reproduce W10a and W10b natively (overlay, Windows test program through WSL interop, `testdata/` copied beside it, `set -o pipefail` for EXIT): each killed on its own line; control green.
- Windows runs: `python3 ~/.claude/skills/leorna/scripts/win-state.py snap`/`diff` around each (SAME), and count scratch `leorna-offer-test-*`, `Leorna.Test.*`, `ac10-*` keys before and after (0 left); see `~/.claude/skills/leorna/references/gates.md` Windows lines.
- Gates on 9c4a53b in your own `git clone --shared` (detached): `make lint`, `go vet ./...`, Windows vet with the stub overlay (plain and `-tags "desktop production"`), gofmt, gitleaks over the two commits, AC8 alone with Chrome (`LEORNA_TEST_CHROME_BIN`), AC10 and AC11 alone natively. No full `make check` (test files only).
- **Load caps:** a live-check agent runs in parallel (`~/.cache/cb1-lc/`, don't touch it): at most 1 heavy suite, no ClickHouse/MongoDB pair needed.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/gates.md` first.

## Output
1. Write three review files, each `{"round": N, "scope": "delta", "from": "c00baedba7a1941805b66862112296c881aa6cab", "head": "9c4a53b12e7e86dda50d907245e08365fe3b651b", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-6/review.json` (round 6, ids R6-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-5/review.json` (round 5, ids R5-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-8/review.json` (round 8, ids R8-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1 --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>` and quote each last line.
3. Return as text: `{verdict: clean|findings, ac_status[], per_story{jhv, jjv, jhu}, findings[...], gates[{name, exit}], windows_state, found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
