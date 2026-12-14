# FIXER brief: Sprint 12 batch 4 combined branch, one sibling Chrome test (1k5ntztyumj vs 1k5ntztyumy)

**Role:** FIXER. **Model:** Opus 5.5, effort high. Fresh agent. Skills: `leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Where

- Worktree `/home/justin/Leorna/sprint12-batch4`, branch `feat/1k5ntztyunx-sprint12-batch4-installer`, head must be `0f6d8f68a2efba60f47cc1f7d2715df2c8e906fd` (stop if not). Base main `8a7702b`.
- Combine report and evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-1/` (`SUMMARY.txt` first).
- Plans: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/plan-approved.md`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumy/plan-approved.md`.

## The finding

`TestPickerSecondWindowShowsAFailedCheckButIsNeverLeftSpinning` (`internal/launcher/project_check_browser_test.go`, umj's supporting Chrome test, not an AC test) fails on the combined head 3/3: `:126: waited for the second window as a plain picker; page: /install/select | button: Install Leorna | message:`. umj's `pickerIsPlain` expects a fresh picker's Install button switched on; umy's approved change (commit `0a475f7`, umy AC2 "no project is preselected", Install off until a project is chosen) makes it `disabled` on a fresh picker. Passes 3/3 on umj's own head `6b93e9f` and 3/3 on the combined head with umy's `disabled` removed by overlay. umy's behaviour is approved and stays; the fix is in umj's test.

## Do

1. Verify the finding first (rerun the test alone on the head with `LEORNA_TEST_CHROME_BIN` set, Chrome's `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`).
2. Fix umj's test so it still proves what it was written for (a second window shows a failed check and is never left spinning), under umy's rule. Pick the faithful option and say why: either choose a project in the second window before the "plain" wait, or define "plain" as not spinning (label "Install Leorna", no spinner, no "Starting installation…") whether the button is disabled-because-no-project or enabled. Do not weaken it: it must still fail if the window is left spinning.
3. Prove the test is not weakened: run the break that leaves the second window spinning (and any break umj's builder graded against this test, see `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/builder/` breaks logs) against the fixed test on a `git archive` copy under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; one Chrome part at a time; a `--- FAIL` with 'could not dial', 'chrome failed to start' or 'websocket url timeout' is INCONCLUSIVE.
4. One commit `fix(1k5ntztyumj): …` (test file only, unless you prove a product change is needed: then stop and report instead). Normal `git commit`, no author override, no AI attribution lines, no `CLAUDE.md`, `.github/` or `delivery/stories.json`.
5. On the new head, with Chrome set: the fixed test 5/5; `go test -race -count=1 ./internal/launcher/ ./cmd/launcher/ ./internal/installer/...` (all pass, report skips); umj AC1-5 and umy AC1-6 by exact anchored name (each its own `--- PASS:`); `gofmt -l`, `go vet ./...`, `GOOS=windows go vet ./cmd/launcher/ ./internal/launcher/`, `golangci-lint run ./...`. Go: `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, private `GOCACHE` in `~/.cache/b4-cmbfix/`.
6. Evidence in `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-fix-1/` with `SUMMARY.txt` (one `EXIT=` line per step), plus a terminal-capture picture of the fixed test's passing run (shared renderer `~/.claude/skills/leorna/references/render-log.cjs.txt`; no banner).

## Rules

No push, PR, ClickUp, server or real cloud contact; never touch Justin's installer window or its Chrome profile; never print addresses, tenant ids, tokens or emails. Leave the seven original branches untouched. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Wait for long runs with short foreground polls (under ~130 s per call). You cannot start other agents.

## Report

`{status: ready-for-review|stopped, head, fix_commit, option_chosen_and_why, verify_finding_log, breaks{log, killed, survived, inconclusive}, tests{log, exit}, ac_tests{umj:{…}, umy:{…}}, found_else[], skill_lessons[]}`

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
