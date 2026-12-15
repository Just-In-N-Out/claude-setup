# FINISHER brief: bring main (with the Scaleway pin fix) into batch-4 PR #196

**Role:** Leorna finisher. **Model:** Opus 5.5, effort high. Fresh.
**Authority:** Justin 2026-12-15 "Just make the PR" (push + PR for the batch-4 branch; record `~/.hermes/plans/leorna/batch4/justin.json`) and "Okay we need to fix that red block". You may push **this branch only**. **Never merge #196**, never push main, never force, never `--admin`. Write nothing to ClickUp.

## State
- Repo `~/Leorna/leorna-control-plane`; worktree `/home/justin/Leorna/sprint12-batch4`, branch `feat/1k5ntztyunx-sprint12-batch4-installer`, PR #196, head **`385c5e429f73c20125cb31e224817b7981d83d47`** (check first; if it differs, stop).
- GitHub main is now `4c87d4edb8d03f0950561c3f523b0f1bf6c7264f` = 9ba99f3 + PR #197 (pins the Scaleway OpenTofu provider to `= 2.94.1`: `internal/cloud/scaleway/templates/postgres_versions.tf.tmpl`, `testdata/golden/versions.tf`, a new test, README; plus its `delivery/stories.json` record). CI on #196 was red only on `TestGoldenHCLPassesTofuValidate` because of the unpinned provider.
- Previous finisher's notes: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/pr/SUMMARY.txt`; gate scripts `pr/gates.sh.txt`, `pr/rerun.sh.txt`, `pr/record.py.txt`.

## Steps
1. `git fetch origin main`; confirm `origin/main` = 4c87d4e (if it moved further, record what it brought; stop on any conflict outside `delivery/stories.json`).
2. Merge with a plain merge commit `Merge main into sprint12 batch 4` (Leorna identity, no attribution lines). The expected conflict is `delivery/stories.json` only (both sides appended). Resolve by keeping main's entries exactly as on main (values and order, including 1k5ntztzwnx's) followed by this branch's seven batch-4 entries unchanged; prove it with a script (main's list is a prefix; the seven entries byte-equal to the branch's), `test_story_shippable` and `check-story-shippable` as the `leorna` skill says. Any other conflict → abort the merge, stop (`stopped-main-moved`).
3. Gates on the merge head under `flock ~/.cache/leorna-s12-pr-gates.lock`, own Postgres container `pr-b4b` (removed after), tofu 1.12.6 at `/home/justin/.cache/1k5p/bin/tofu` on PATH, Go 1.27.5 `~/.local/leorna-toolchain/go1.27.5/bin` with `GOTOOLCHAIN=local`, `make check` without `LEORNA_TEST_CHROME_BIN` (as CI), plus the 31 agent-run AC tests by anchored name with the Chrome wrapper (see SUMMARY.txt for how). Heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. A registry "Client.Timeout" is the network: retry. Logs to `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/pr-2/` with `SUMMARY.txt`.
4. `gh pr view 196 --json state` OPEN, then push as `Justin-Leorna` only (SSH alias remote, or the HTTPS gh fallback written out in full, never in a variable). Never `gh auth switch`, never change a remote or credential helper.
5. Wait for CI on the new head in foreground polls (`timeout 20` per gh call, under ~130 s per call, up to ~40 min; ending your turn counts as finishing). Report every check honestly; a registry timeout may be rerun once with `gh run rerun --failed`.
6. Refresh the PR body's Evidence block (new head, check results, run URLs); copy the body to `~/.hermes/cache/scratch/leorna-pr-sprint12-batch4.md` first.

## Skills
`leorna` (finisher role), `git-commit-rules`, `github`. Read first: `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
Never print tokens, addresses or ids. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents. Run nothing in `~/.claude/setup`.

## Report
`{status: pushed|stopped|stopped-main-moved, merge_commit, conflict_resolution{files, proof_log}, gates{log, exit}, head, ci{state, failing[], run_url}, pr{number, mergeStateStatus}, files_written[], found_else[], skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
