# AC AUDITOR brief (blind, batch-4 combined branch): Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason (ClickUp 1k5ntztyumj)

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyumj-rerun-after-interrupted". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these, and your own folder:
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/plan-approved.md` (read it whole; its AC lines and Verify lines are what you prove).
- **Worktree:** `~/Leorna/sprint12-batch4` (branch `feat/1k5ntztyunx-sprint12-batch4-installer`); **head** `1c08603d25ddfc57ae13f2771e7a6827f2de901f` (check HEAD first; if it differs, stop); **base** `8a7702b3605465be436f979af590b15cac25c8d9`.
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/auditor-2/` (every receipt you cite lives here).
**Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/` (no planner, builder, reviewer, fixer, verifier or auditor folder of any name or report, no follow-ups, no hand-back), and nothing under `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/`. Prove every AC yourself.

**Why (Justin, 2026-12-14):** seven installer stories built one agent each, combined into one branch, then proven per story by separate agents; six other auditors prove the other stories. The combined head = GitHub main `8a7702b` (PR #192 merged) + seven stories + combine and review fixes. The installer runs on Justin's Windows desktop, not on a server: there is no live server step for these stories. Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` and a private `GOCACHE` in your scratch; never set `GOFLAGS=-mod=mod` (workspace mode). `go test -v` prints `--- PASS` for a parent whose subtests all skipped: grep for `--- SKIP` at any indent.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Read `~/.claude/skills/leorna/references/gates.md` before writing a gate script (its control-plane line names main's `internal/web` Chrome clean-up flakes and the attribution route). Installer testing notes: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` ("Installer pages can be proven inside `go test`" and the lines after it).

## What to do

1. Gates on head: `make check` without `LEORNA_TEST_CHROME_BIN` (as CI runs it; set it only for the story's Chrome tests by name) with Postgres really running (your own disposable container `a2-b4-umj`, random password, database name ending in `_test`, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; remove after with `docker rm -f -v`; `tofu` 1.12.6 on PATH; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 -p CPUQuota=800%`; in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`). If it stops only on main's Chrome profile clean-up line, attribute it (rerun alone on head and on base) and run the skipped targets as gates.md says; do not queue repeat `make check` runs.
2. For **every AC the plan names**: its named test by exact anchored name on head and on base with head's test file(s) copied in, logs with `HEAD=` first and `EXIT=` last (a base that does not build because the feature is absent counts as failing on old code: say so); an AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"` only if your own reading agrees. Judge whether the test really proves the AC's words; kill at least one deliberate break per guard (mutation runs under `MemoryMax=4G`, one Chrome part at a time; exit≠0 with no FAIL line is INVALID, not survived; 'could not dial', 'chrome failed to start' or 'websocket url timeout reached' is Chrome's start: INCONCLUSIVE, rerun).
3. Chrome tests with `LEORNA_TEST_CHROME_BIN` set pointing at a wrapper that exports `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and execs `~/.cache/chrome-for-testing/chrome-linux64/chrome` (the playwright chromium-1259 path does not start here); a SKIP is not a result.
4. A screenshot per AC on this head, your own (the page drawn by the test or your harness with the cloud faked; a terminal capture via `~/.claude/skills/leorna/references/render-log.cjs.txt` for an AC with nothing visual). Look at each: no banner or label, no address bar, no real address, tenant id, token or email.
5. An AC tagged `(live)` is Justin's: `"accepted": false, "not_run": "live: <why>"`.
6. Never: real cloud, a real install, the real installer `.exe`, Justin's installer window, its Chrome profile or `.dpapi` files, any server.
7. Write `auditor-2/ac.json` in ac-check's format (head = `1c08603d25ddfc57ae13f2771e7a6827f2de901f`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/b4a2-umj/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json…], gates, mutants, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
