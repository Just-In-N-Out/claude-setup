# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fix commits 3c8630d, d4e03e8, 4e95603 — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr7/` (literal; TMPDIR `~/.cache/dr7/t`; Windows scratch `%TEMP%\dr7`; delete both at the end). **Model/effort:** Opus 5.5, high.

## What to review
`9c4a53b12e7e86dda50d907245e08365fe3b651b..4e9560355e11729b9ac8da4ee1172f167e6d0ee8` on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main):
- `3c8630d` 1k5ntzu0jjv AC5 (`desktop/helper_threads_ac_test.go`)
- `d4e03e8` 1k5ntzu0jhu AC1, AC8 (`chatupload/hook_switch_ac_test.go`, `chatupload/toolhooks/*_windows_test.go`)
- `4e95603` 1k5ntzu0jhv AC5, AC6, AC8, AC10 (`chatupload/limit_*_ac_test.go`, `chatupload/limits/*_windows_test.go`) **and one PRODUCT change**: `chatupload/limits/notify_windows.go` shows the toast through a package variable `pushToast`.
They answer the blind auditors' NOT ACCEPTED lines: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/auditor-4/`, `…/1k5ntzu0jhu/auditor-2/`, `…/1k5ntzu0jhv/auditor-2/`, and each folder's `ac-check-9c4a53b.txt`. Fixer evidence: `1k5ntzu0jjv/fixer-3-combined/`, `1k5ntzu0jhu/fixer-5-combined/`, `1k5ntzu0jhv/fixer-4-combined/`. Plans: each `plan-approved.md`; Justin's readings: `justin-decisions.md`.

## Look at
- **The product change:** same behaviour in production? Can anything but a test replace `pushToast`? Is it a data race or a test-order hazard? Say plainly whether live evidence taken with the 9c4a53b exe still stands for the notification clauses, or the exe must be rebuilt.
- **Each AC against its auditor's finding:** does the new assertion really cover the clause, in the cited test itself? Reproduce at least K5s (jjv AC5), A1-K8 plus a Codex-only variant the fixer did not kill separately (jhu AC1), A8-K7 and the dropped `--running` (jhu AC8), A5-request and A5-homes, A6-once-keep (also for the folder-off and paused cases, which the fixer's run never reached), A8-order, and the six W10 mutants (jhv).
- **jhv AC10, third look:** it has failed two blind audits for different wiring gaps (install/remove steps, then notifier/link opener). List every remaining stand-in between the AC10 test and the production wiring, and say for each whether an AC10 clause depends on it. The fixer names one: `DefaultStarter` is only shown to refuse a bad word. Is any clause still unproven?
- The jhu AC8 stand-in `wsl.exe`: does it pass real calls through safely, and can it hide a real failure?
- Gates on 4e95603 in your own detached `git clone --shared`: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over the three commits, the changed ACs alone by exact name (Chrome via `LEORNA_TEST_CHROME_BIN`; Windows ones natively, `testdata/` beside the program, `set -o pipefail` for EXIT; see `~/.claude/skills/leorna/references/gates.md`).
- **A Windows live checker is running on Justin's real setup** (`%TEMP%\cb1-wl`, `~/.cache/cb1-wl`, `%TEMP%\cb1-win`; don't touch). It writes Leorna's real places on purpose (Run `LeornaChatUpload`, user PATH, `leorna-offer`, `AppUserModelId\Leorna.Client`, `Notifications\Settings\Leorna.Client`, one Credential Manager entry) and restores them itself: attribute those in `win-state.py` diffs, never change them. Judge your own runs by your scratch keys (0 left). Load: at most 1 ClickHouse/MongoDB pair and 1 heavy suite.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "9c4a53b12e7e86dda50d907245e08365fe3b651b", "head": "4e9560355e11729b9ac8da4ee1172f167e6d0ee8", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-6/review.json` (round 6, ids R6-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-9/review.json` (round 9, ids R9-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-7/review.json` (round 7, ids R7-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, live_evidence_still_valid{answer, why}, ac10_stand_ins[], findings[], gates[{name, exit}], windows_state, found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Heavy runs and mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
