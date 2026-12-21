# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fix commit bacd80c — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr9/` (literal; TMPDIR `~/.cache/dr9/t`; Windows scratch `%TEMP%\dr9`; delete both at the end). **Model/effort:** Opus 5.5, high.

## What to review
`62ab3134c35fa1cbd87cb3db1e630cdb6efbbbc1..bacd80cc82b8d5034770bae58b9d228e05a2add4` (one commit, story 1k5ntzu0jhv) on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). It answers review 8's R8-1 (P2): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-8/`. Fixer evidence: `…/1k5ntzu0jhv/fixer-6-combined/` (`stand-ins.md`, `mutants/`, `gates/`, `bin/winrun-limits.sh`, which builds the program AC10 now needs in `LEORNA_TEST_MAIN_BIN`). Plan: `…/1k5ntzu0jhv/plan-approved.md`; Justin's readings: `justin-decisions.md`.

## Look at
- **The product change** (`cmd/leorna-client/main.go`, `beforeWindow` hook): same behaviour in production? Can anything but the test build replace it? Is a no-op hook in `main()` acceptable here, or is there a plainly better shape? Does live evidence taken with the 9c4a53b exe still stand?
- **AC10:** reproduce r8-main-dropargs, r8-main-noflag and f5-dispatch (each killed by AC10 alone; dropargs survives the 62ab313 test files). The fixer says the "Continue" click and the real `main` are two runs, joined by checking the installed command text whole: is the clause "when the notification's link is opened through Windows, then a new console window starts the leorna command … and the program itself opens no other window" now proven in AC10's own test? Read its exact words in the plan and go through each half.
- **Missing `LEORNA_TEST_MAIN_BIN` fails AC10 on Windows:** find out whether anything that already runs tests on Windows (CI workflows, Makefile targets, scripts, docs) would now break, or whether a developer running the package on Windows gets a clear message. Read only; no `.github/` change.
- **`stand-ins.md`** rows 10 and 12 against the code.
- **The other two stories** (1k5ntzu0jjv last clean at 62ab313 in review-7; 1k5ntzu0jhu in review-10) need a delta review because the shared head moved. `main.go` is shared: say whether the hook touches any of their behaviour or tests.
- Gates on bacd80c in your own detached `git clone --shared`: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over the commit, AC10 and AC11 alone natively. The fixer's full `make check` on this head is in `fixer-6-combined/gates/`: open its log and confirm it is real (exit, date, head); don't rerun it. Split slow work into independent parts and run them side by side within the load cap; skip no check for speed.
- Native Windows runs: `testdata/` beside the program, `set -o pipefail` for EXIT, `win-state.py` snap/diff SAME, scratch keys 0 left; first the fail-closed "app closed" check (`…/fixer-5-combined/bin/appgone.sh`). **Never run a real release build on Windows, and never a mutant whose branch doesn't exit.** At most 1 heavy suite. Don't touch `~/.cache/cb1-wl` or Leorna's real Windows places.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "62ab3134c35fa1cbd87cb3db1e630cdb6efbbbc1", "head": "bacd80cc82b8d5034770bae58b9d228e05a2add4", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-8/review.json` (round 8, ids R8-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-11/review.json` (round 11, ids R11-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-9/review.json` (round 9, ids R9-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, live_evidence_still_valid{answer, why}, ac10_stand_ins[], findings[], gates[{name, exit}], windows_state, found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Heavy runs and mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
