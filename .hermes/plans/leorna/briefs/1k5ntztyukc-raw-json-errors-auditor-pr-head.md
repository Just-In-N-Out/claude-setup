# RE-CHECK brief (blind AC AUDITOR): raw JSON error pages, PR #187 head (ClickUp 1k5ntztyukc, with 1k5ntztyn15)

**Role:** blind AC AUDITOR. **Model:** Opus 5.5, effort xhigh. Fresh agent, **read-only** towards the worktree; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/auditor/`. Push nothing, post nothing, contact no server.

**Why (Justin, 2026-12-13: "yeah clear it"):** PR #187 is open at head **`5df61ec1952f7ee82d45e78135d26d12e2208fa1`** = the fully checked code head `f69a1ab` + one record commit touching only `delivery/stories.json` (reviewed clean, round 4). `ac-check.sh` needs the AC receipts to have run on the PR head itself. Base: `85adf0801437bf8554fe69abec4e9136ff3e6feb` (= `git merge-base HEAD origin/main`).

- Worktree `~/Leorna/1k5ntztyukc-raw-json-errors`. Check HEAD is `5df61ec…` first; if not, stop. Prove `git diff --stat f69a1ab 5df61ec` touches only `delivery/stories.json`.
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/plan-approved.md` (AC1–AC9 and their named tests).
- **Blind:** open nothing else under the evidence folder but the plan and your own folder (no verifier, reviewer, builder, bring-main, pr or older auditor folder). Prove every AC yourself.

## Do

1. Every AC: its named test by exact anchored name on HEAD, and on base `85adf08` with HEAD's test files copied in (recipe: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`), logs with `HEAD=` first and `EXIT=` last and the `--- PASS: <name>` line. AC8 needs your own Postgres (container `aud3-ukc`, random password, `_test` db, free port, removed after). AC9 rightly passes on base: `base_exempt` if your reading agrees. Go `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`.
2. Kill at least one deliberate break per AC's guard with `go test -overlay` (under `MemoryMax=4G`; never edit the worktree).
3. `make check` with Postgres really running (read `~/.claude/skills/leorna/references/gates.md` first; `tofu` 1.12.6 on PATH).
4. Screenshot per AC: a terminal capture (PNG) of that AC's head run, no banner or label. No live run: the server runs `f69a1ab`, code-identical to this head; say so in each AC's evidence line.
5. Write `auditor/ac.json` in ac-check's format (head = `5df61ec1952f7ee82d45e78135d26d12e2208fa1`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

Skills: `leorna`, `mutation-testing-discipline`. Scratch `~/.cache/s12-ukca3/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Wait for long runs inside your turn in short foreground polls (under ~175 s per call). You cannot start other agents.

## Report

`{verdict, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, evidence}], gates{log, exit}, mutants{killed, survived}, found_else[], skill_lessons[]}`. Skill lessons: don't edit skills or memory; list `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
