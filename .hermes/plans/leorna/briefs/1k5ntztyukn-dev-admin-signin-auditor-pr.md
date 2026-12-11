# AC AUDITOR brief (blind, PR head): Dev Admin sign-in page, real sign-out and demo label (ClickUp 1k5ntztyukn)

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyukn-dev-admin-signin". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these, and your own folder:
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/plan-approved.md` (read it whole; its AC lines, Verify lines and live-check section are what you prove).
- **Worktree:** `~/Leorna/1k5ntztyukn-dev-admin-signin`; **head** `8034e8813817d1e2e3de62b782afc83fb1eec0c5` (check HEAD first; if it differs, stop); **base** `804389d0cfb9d98675774acda67d02b8cf58cebb`.
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/auditor/` (every receipt you cite lives here).

**Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/` (no builder, reviewer, fixer, bring-main, pr, verifier or auditor folder of any name or report, no follow-ups, no hand-back). Prove every AC yourself.

Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` (head and base both need it).

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Read `~/.claude/skills/leorna/references/gates.md` before writing a gate script.

## What to do

1. Gates on head: `make check` with Postgres really running (your own disposable container `aud2-ukn`, random password, database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`).
2. For **every AC the plan names**: its named test by exact anchored name on head and on base with head's test file(s) copied in, logs with `HEAD=` first and `EXIT=` last; an AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"` only if your own reading agrees. Judge whether the test really proves the AC's words; kill at least one deliberate break per guard (mutation runs under `MemoryMax=4G`; exit≠0 with no FAIL line is INVALID, not survived).
3. **No live run this round, don't contact any server:** Justin's Sprint 12 server still runs an earlier build, so it can't prove this head. Instead run the merged build locally: build `./cmd/control-plane` from head, run it in dev mode against your own Postgres (and your own ClickHouse container if a page you visit needs it), and drive the plan's checks headless with Playwright (notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md`; short TMPDIR), with your own screenshots (no banner or label; look at each).
4. An AC tagged `(live)` for Justin only: `"accepted": false, "not_run": "live: <why>"`.
5. Write `auditor/ac.json` in ac-check's format (head = `8034e8813817d1e2e3de62b782afc83fb1eec0c5`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/s12-ukna2/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json, plus live_screenshot…], gates, mutants, live{run, checks[]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
