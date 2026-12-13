# RE-CHECK brief (blind AC AUDITOR): teardown leftovers, PR #188 head (ClickUp 1k5ntztyx6q)

**Role:** blind AC AUDITOR. **Model:** Opus 5.5, effort xhigh. Fresh agent, **read-only** towards the worktree; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/auditor/`. Push nothing, post nothing, contact no server.

**Why:** PR #188 (small admin fixes + teardown leftovers, one combined branch; Justin asked for one PR with separate agents per story) is open at head **`0011ef066059e33788823eec8155e11981f1d89e`** = the fully checked combined head `8d014ca` + one record commit touching only `delivery/stories.json` (reviewed clean for each story). `ac-check.sh` needs the AC receipts to have run on the PR head itself; on PR #187 Justin said "yeah clear it" to exactly this re-check. **You check teardown leftovers only**; separate agents check the other story. Base: `9851218b00191ac3b246f94f4ced90d3b4ec95a9` (= `git merge-base HEAD origin/main`).

- Worktree `~/Leorna/sprint12-combined-ukj-x6q`. Check HEAD is `0011ef0…` first; if not, stop. Prove `git diff --stat 8d014ca 0011ef0` touches only `delivery/stories.json`.
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md` (AC1–AC10; AC10 is `(live)`, Justin's delete).
- **Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/` but the plan and your own folder (no verifier, reviewer, builder or older auditor folder), and nothing under `/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/`. Prove every AC yourself.

## Do

1. Every agent-run AC: AC1–AC9: the named test by exact anchored name on HEAD, and on base `9851218` with HEAD's test files copied in (recipe: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`; on this base the AC tests fail to build with `undefined:` for the new code, which ac-check accepts). Fakes only: never run the launcher's delete or any Scaleway write. Logs with `HEAD=` first and `EXIT=` last and the `--- PASS: <name>` line (or the walk's own `ok` line). Your own Postgres for DB tests (container `a188-x6q`, random password, `_test` db, free port, removed after). Also `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`. Go `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`.
2. Kill at least one deliberate break per AC's guard with `go test -overlay` (under `MemoryMax=4G`; never edit the worktree).
3. `make check` with Postgres really running, in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock` (read `~/.claude/skills/leorna/references/gates.md` first; an owned, checked `tofu` 1.12.6 on PATH: stop unless `command -v tofu` resolves to it).
4. Screenshot per AC: a terminal capture (PNG) of that AC's head run, no banner or label. No live run: the Sprint 12 server runs `8d014ca`, code-identical to this head (live checks there were done on `8d014ca`); say so in each AC's evidence line.
5. Write `auditor/ac.json` in ac-check's format (head = `0011ef066059e33788823eec8155e11981f1d89e`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).
6. AC10: `"accepted": false, "not_run": "live: Justin clicks Delete instance on his Sprint 12 server with an installer built from the reviewed head, at sprint end"`.

Skills: `leorna`, `mutation-testing-discipline`. Scratch `~/.cache/s12-188a-x6q/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Wait for long runs inside your turn in short foreground polls (under ~130 s per call; wrap slow commands in `timeout`). You cannot start other agents.

## Report

`{verdict, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, evidence, not_run?}], gates{log, exit}, mutants{killed, survived}, found_else[], skill_lessons[]}`. Skill lessons: don't edit skills or memory; list `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
