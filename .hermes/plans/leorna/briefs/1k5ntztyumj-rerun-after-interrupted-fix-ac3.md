# FIXER brief (batch-4 combined branch): umj AC3's test cannot fail on the sentences AC3 quotes (ClickUp 1k5ntztyumj)

**Role:** FIXER for Leorna job "1k5ntztyumj-rerun-after-interrupted". **Model:** Opus 5.5, effort high. Fresh.
**Worktree:** `~/Leorna/sprint12-batch4`, branch `feat/1k5ntztyunx-sprint12-batch4-installer`, head `8064abe822a0a6771092c7a0eb53076d5dd26a12` (check first; if it differs, stop). Base `8a7702b3605465be436f979af590b15cac25c8d9`. Commit on this branch; never push, open a PR, merge, or write to ClickUp. Never commit CLAUDE.md, never touch `.github/` or `delivery/stories.json`. Never override git author.
**Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/plan-approved.md` (AC3's line and Verify line).
**Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/fix-ac3/`.

## Skills (say so in your first steps)
`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## The finding (blind auditor, NOT ACCEPTED; the verifier rated the same gap P3 as its F1/V17)
- `internal/launcher/project_check_ac_test.go:227-230` (TestAC3_HalfDoneControlPlaneIsFinishedNotShownAsInstalled, from :195): the window check is only substrings "did not finish" / "Finishing it now", the log check only "did not finish"; the finished and empty-project sentences are only printed with `t.Logf` (:232), never asserted.
- Breaks that pass today: K19 (empty-project sentence "No Leorna install in this project yet." changed), K22 (half-done sentence prefix changed to "An install that did not finish (...)"), K18b (log keeps only "did not finish"), verifier V17 (empty-project sentence says "Leorna is already installed in this project.").
- Head behaviour is right (auditor probe saw the exact sentences in the window and in deployment.log).

## What to do (test only; no product change unless the exact sentences on head differ from AC3's quoted words, in which case stop and report)
1. Verify the finding yourself on head first.
2. In TestAC3 assert each case's window message exactly: "Found a Leorna install in this project that did not finish (<reason>). Finishing it now." for the half-done cases (with each case's reason), "Leorna is already installed in this project." for finished ones, "No Leorna install in this project yet." for the empty one; and for half-done cases that deployment.log holds "project check: " plus that full sentence. Read the AC3 line for the exact quoted words and match them.
3. Show it can fail: re-apply K19, K22, K18b and V17 (via `go test -overlay`, absolute Replace keys, `MemoryMax=4G`, control green first) and record each killed on the new assertion lines; the test still fails on base (head's test file copied into a base archive).
4. Run the whole `internal/launcher` and `cmd/launcher` packages with `-race` (Chrome set: `LEORNA_TEST_CHROME_BIN`, `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`; a SKIP is not a result), gofmt, vet, and `GOOS=windows go vet ./internal/launcher/... ./cmd/launcher/...`. No full `make check` needed for a test-only change; run `make lint` on the module.
5. One commit, message like `test(launcher): assert AC3's exact sentences (1k5ntztyumj)`, no AI attribution lines. Check `git log -1 --pretty='%an <%ae>'` is the Leorna identity.
Go: `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, private `GOCACHE` in scratch `~/.cache/b4f-umj/`; never `GOFLAGS=-mod=mod`. Logs with `HEAD=` first and `EXIT=` last; write `porcelain-lines: N` markers, not empty files. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report
`{status: ready-for-review, head (new SHA), commits[], tests[], mutants[], verdict_on_finding, skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line check proposal. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
