# RECEIPT brief: rerun the six untouched batch-4 stories' AC tests on 1c08603

**Role:** receipt agent (read-only towards the worktree). **Model:** Opus 5.5, effort high. Fresh.
**Justin's decision (2026-12-15):** after the test-only umj AC3 fix, the six untouched stories get "a receipt" instead of a new verifier and auditor: one agent reruns every acceptance test of the six by name on the new head and proves the change touched only the rerun story's test file.

- Worktree `~/Leorna/sprint12-batch4`, head `1c08603d25ddfc57ae13f2771e7a6827f2de901f` (check first; if it differs, stop). Accepted head of the six: `8064abe822a0a6771092c7a0eb53076d5dd26a12` (each has verifier + blind auditor + ac-check ALL ACCEPTED / READY FOR THE USER there).
- Stories and plans: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` for 1k5ntztyumu, 1k5ntztyumn, 1k5ntztyumy, 1k5ntztyunx, 1k5ntztyumg, 1k5ntztyumc. Take each AC's cited test from that story's `auditor/ac.json` `test` field (and its `command` if present); you may read only the `ac.json` files of `verifier/` and `auditor/` (the cited tests and commands), nothing else of those folders.

## Do
1. `git diff --name-only 8064abe..1c08603` → exactly `internal/launcher/project_check_ac_test.go`; `git diff --stat` and confirm no package-level declaration changed (grep the diff for `^[+-](func|type|var|const) `). Write `diff-proof.log`.
2. For each of the six stories, rerun every agent-run AC's cited test by exact anchored name on 1c08603 (in a `git archive` copy of the head in scratch `~/.cache/b4-rcpt/`, so the worktree is untouched), with Chrome set (`LEORNA_TEST_CHROME_BIN`, `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`; a SKIP is not a result), Postgres only if a cited test needs it (own disposable container, random password, `_test` db, port outside 50000-54275; remove after). One log per story: `/home/justin/.hermes/plans/leorna/evidence/<id>/receipt-1c08603/ac-tests.log`, `HEAD=` first, one `--- PASS`/`--- FAIL` line per AC test, `EXIT=` last. "websocket url timeout reached"/"could not dial" = Chrome start, rerun (at most 2), never a verdict. (live) ACs: not run.
3. Write `/home/justin/.hermes/plans/leorna/evidence/<id>/receipt-1c08603/receipt.json` per story: `{head, accepted_head: "8064abe…", diff_files: [...], tests: [{ac, test, result}], all_pass: bool}`.
Go `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, private `GOCACHE`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 -p CPUQuota=800%`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. Never the real installer, a server, cloud, push, PR, ClickUp.

## Report
`{verdict: all_pass | failures, stories[{id, tests, all_pass, log}], diff_proof, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
