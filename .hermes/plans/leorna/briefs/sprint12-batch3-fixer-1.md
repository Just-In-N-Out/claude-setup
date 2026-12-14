# FIXER brief, round 1: Sprint 12 batch 3 combined branch (two P2 findings)

**Role:** FIXER. **Model:** Opus 5.5, effort high. Fresh agent. No push, no PR, no ClickUp, no server contact.

**Where:** combined branch `feat/1k5ntztyunh-sprint12-batch3-admin-console`, worktree `~/Leorna/sprint12-batch3`, head `0ec32ead059be8891bd43fa019c8df9fd16d897c` (base GitHub main `4bf878b832b80bb08b159f1ee003ae353f99ce84`). Stop if the head differs. Four of the six stories reviewed clean; fix only the two P2 findings below, nothing else (the P3s are follow-ups).

## The findings (read each review in full first; verify before fixing, per `receiving-code-review`)

1. **1k5ntztyun5 R1-1 (P2)** — `internal/web/client_versions_listed_test.go:221`. Review: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/review-1/review.json` and its `mutants-0ec32ea/` (W1-v2, W1b-v2). AC2's test reads the row's form from the page, then overwrites `csrfToken` with the fixture's value before posting, so an empty or wrong rendered token passes. Fix the test: assert the row's rendered csrfToken equals the session's token and post the row's fields exactly as rendered. Prove the two surviving mutants (row csrfToken emptied, set to another value) are now killed by AC2's test. Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/plan-approved.md`. Commit `fix(1k5ntztyun5): AC2 test posts the row's own rendered fields`.
2. **1k5ntztyn1a R1-1 (P2)** — `internal/web/audit_words.go:226`. Review: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyn1a/review-1/review.json`, `probe-cloud-setup-rows-head.log`, `r1-1-cloud-setup-rows-1280.png`. The rows for `cloud.iac.create` and `cloud.state.create` print the target's version part in the What column; in the real store that is a 71-char `sha256:` digest (`internal/cloud/scaleway/iac.go:105`) or a 32-hex random id (`internal/cloud/provision/service.go:102,298,453`), breaking AC1's rule that nothing readable outside Details is an ID. Fix: keep the provider words in the What column and move the version under Details with the other exact facts. Test first: change AC4's fixture and the ID checks to use real-shaped values (a `sha256:<64 hex>` digest and a 32-hex id, written through the real `SaveIaCRevision`/`SaveState` where the Postgres test can) and add an assertion that neither appears outside Details; show it RED on 0ec32ea, GREEN after. Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyn1a/plan-approved.md` (its words table line 123 assumed a short version; the AC1 rule wins). If the right wording needs a product choice beyond "provider words in the row, version under Details", stop and report. Commit `fix(1k5ntztyn1a): cloud setup rows keep the version under Details`.

## Then prove it

- Each story's AC tests by exact anchored name on the new head (un5 AC1-5, n1a AC1-5), each with its own `--- PASS`, Postgres on, not SKIP; the RED logs of your new assertions on 0ec32ea.
- golangci-lint `run ./...` (0 issues), `gofmt -l`, `go vet ./...`.
- The full gate set from `~/.claude/skills/leorna/references/gates.md` once on the final head (`make check` to the end with EXIT=0, plus `make -k audit secrets library-check build`), in a single-branch scratch clone detached at the head, own Postgres container `fix1-b3` (random password, db ending `_test`, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`, `docker rm -f -v` after), owned `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, all inside `flock ~/.cache/leorna-s12-pr-gates.lock`. `-timeout 45m` for `./internal/web`, `-timeout 3600s` for `-json` DB streams, Chrome `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, private GOCACHE. Known flakes (gates.md: Chrome TempDir cleanup tests, `TestSetupWizardWithPostgres/simultaneous_submits_provision_one_database` under load): attribute by gates.md's alternating method, don't fix them.
- Mutants for each fix under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, control first.

Evidence: `/home/justin/.hermes/plans/leorna/evidence/<story id>/fix-1/` for each story (logs, RED/GREEN, mutants, scripts as `.txt`), plus the shared gates in `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/fix-1/`. Leave the worktree clean on the new head. Don't touch the six story branches or `delivery/stories.json`. Normal `git commit`, no author override, no AI attribution lines.

## Skills
`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`; for n1a also `multi-tenant-auth-management` (the change touches the audit page; keep tenant scope). Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules
Never print the server address, tenant ids, tokens or emails. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~130 s per call). You cannot start other agents.

## Report
`{status: ready-for-review|stopped, branch, worktree, head, fix_commits[{story, finding, sha, files}], red_green{…}, mutants{…}, ac_tests{un5:{…}, n1a:{…}}, lint, gates{log, exit}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
