# REVIEWER brief (delta, combined batch head): ctxsw-batch1 test commits up to d026637 — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr10/` (literal; TMPDIR `~/.cache/dr10/t`; delete at the end). **Model:** Opus 5.6, effort high.

## What to review
`bacd80cc82b8d5034770bae58b9d228e05a2add4..d0266371f0e55a5b0b87474860375864b61dadf9` on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Five commits by `git log`, 13 files, test files only:
- `0442cfa` (1k5ntzu0jjv), `5fd4a48` and `cfde2b5` (1k5ntzu0jhu), `5b3e71a` and `d026637` (1k5ntzu0jhv).
They answer the blind auditors' gaps on bacd80c: `/home/justin/.hermes/plans/leorna/evidence/{1k5ntzu0jjv,1k5ntzu0jhu,1k5ntzu0jhv}/ac-check-bacd80c.txt`, auditor folders `1k5ntzu0jjv/auditor-5`, `1k5ntzu0jhu/auditor-3`, `1k5ntzu0jhv/auditor-3`. Fixer brief `~/.hermes/plans/leorna/briefs/ctxsw-batch1-fixer-7-combined.md`; evidence `1k5ntzu0jjv/fixer-4-combined`, `1k5ntzu0jhu/fixer-6-combined`, `1k5ntzu0jhv/fixer-7-combined` (`mutants/GRADES.txt`, `clause-sweep.md`, `stand-ins.md`, `gates/` on 5b3e71a, `gates-d026637/`). Plans: each story's `plan-approved.md`; readings: `justin-decisions.md`.

## Look at
- **Confirm no product file changed** in the range (list the files yourself).
- **Each gap:** does the AC's own named test now see it? Rerun a sample of at least 10 of the fixer's mutants of your own choice across the three stories (old test passes, new test fails for the stated reason), plus 3 mutants of your own per story aimed at clauses the sweep calls covered.
- **Tests that could pass for the wrong reason:** expected texts taken from the product's own code, a compare that reads both sides with the same helper, a case that never reaches the page, a wait that hides a failure, a new flake (run each changed Linux and Chrome AC test 3 times).
- **`clause-sweep.md`** of each story against the plan's words: is any clause marked covered that isn't? That is what the next blind auditors will look for.
- **The Windows tests** (jhu AC8, jhv AC10 and AC11): read the code and the fixer's native logs, `wsl-stalled/` included. Does the "WSL was stalling" explanation hold, and can a stall still turn a real failure into a pass?
- Gates in your own detached `git clone --shared`: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over the commits. The fixer runs the full `make check` on d026637 right now into `1k5ntzu0jhv/fixer-7-combined/gates-d026637/`: when it is there, open its log and confirm it is real (exit, date, head); don't rerun it. Run independent parts side by side within the load cap; skip no check for speed.
- **No native Windows runs:** a live run has Windows and Justin's real Leorna app open. The next verifier runs the native tests.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "bacd80cc82b8d5034770bae58b9d228e05a2add4", "head": "d0266371f0e55a5b0b87474860375864b61dadf9", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-9/review.json` (round 9, ids R9-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-12/review.json` (round 12, ids R12-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-10/review.json` (round 10, ids R10-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, product_files_changed[], findings[], gates[{name, exit}], found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (never run `claude`/`codex` with the real HOME, not even `--version`), sign-in or his running Leorna app. No `.github/`. At most 1 ClickHouse/MongoDB pair and 1 heavy suite; heavy runs and mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
