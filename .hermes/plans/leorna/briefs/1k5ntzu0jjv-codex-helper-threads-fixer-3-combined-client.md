# FIXER brief (combined batch head, after the blind auditor): 1k5ntzu0jjv Codex's background helper threads are not treated as chats — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.5, high. Work in the combined batch worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` (branch `feat/1k5ntzu0jhu-ctxsw-batch1`), head `9c4a53b12e7e86dda50d907245e08365fe3b651b`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Only you write to it now. Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/fixer-3-combined/`. Scratch `~/.cache/jjv-f3/` (literal; TMPDIR `~/.cache/jjv-f3/t`; delete at the end). Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/plan-approved.md`; Justin's AC8 reading: `justin-decisions.md`.

## Fix (ac-check: `evidence/1k5ntzu0jjv/ac-check-9c4a53b.txt` — NOT ACCEPTED 1 of 8; auditor: `evidence/1k5ntzu0jjv/auditor-4/` (`ac.json`, `mutants/K5s-ac5.log`, `mutants/K5s-ac5-marker.txt`, `mutants.json`); verifier: `evidence/1k5ntzu0jjv/verifier-4/`)
- **AC5 (test-only):** the clause "nothing is sent to the server" is not proven: `TestAC5TheAppsContinueMyChatListLeavesHelperThreadsOut` counts requests with `handofftest.Server.Requests()`, which counts only the fake's own routes. The auditor's production mutant K5s (`desktop/handoff.go`: `HandOffChat` POSTs the chat id to `/v1/client/context/shares` before `handoff.Send`) passed AC5 while 4 requests reached the fake. Make AC5's test count **every** request the fake receives (a full recorder such as chatupload's `record()` that AC1 uses, or a wrapping handler/transport) and assert zero, failing on its own line. RED: K5s (reproduce from the auditor's log, `-overlay`) fails AC5 alone on the new line; the c00baed/9c4a53b test lets it pass. GREEN on head. Re-run the auditor's other AC5 mutants (M3, ReadChat refusal, file beside a helper) to show the kills still hold.
- Other auditor notes are informational; do not change them.

## Do
One `test(1k5ntzu0jjv): …` commit, identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines, never CLAUDE.md, no product change. Mutants via `-overlay` under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` (commands with `$` in a script file), graded by failing line. Gates on the new head: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `desktop production`), gofmt, gitleaks over your commit, AC5 alone by exact name, and `go test ./desktop/` non-e2e if you touch its helpers. **Load caps:** at most 1 heavy suite; no ClickHouse/MongoDB pair needed.

## Skills
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch the story branches. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex`, not even `--version`, with the real HOME), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{id, test, red, green, mutants}], gates[{name, exit}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
