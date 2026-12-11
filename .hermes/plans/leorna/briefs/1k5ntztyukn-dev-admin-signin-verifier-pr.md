# VERIFIER brief (PR head, after main was brought in): Dev Admin sign-in page, real sign-out and demo label (ClickUp 1k5ntztyukn)

**Role:** VERIFIER for Leorna job "1k5ntztyukn-dev-admin-signin". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/verifier/`.

- Worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin`, **head `8034e8813817d1e2e3de62b782afc83fb1eec0c5`**, base `804389d0cfb9d98675774acda67d02b8cf58cebb`. Check HEAD first; if it differs, stop.
- **Why again:** Justin said "make a pr for the first one"; main moved (#160–#167), a fixer merged it in (merge `bde2294`, evidence `bring-main-1/`), review round 2 was clean (`review-2/`), and PR #168 is open at this head (`bde2294` + the `delivery/stories.json` record commit `8034e88`). Justin asks for a full AC recheck on the PR head once main has moved. Earlier verifier and auditor folders on `3156a5b` are `verifier-3156a5b/` and `auditor-3156a5b/` (you may compare, never cite as yours). Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`; for base runs too (base is the new main).
- Approved plan (read it whole, including its live-check section): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/plan-approved.md`; Justin's "go" with every ⭐ answer: `justin-go.json` beside it. The review loop is done (latest `review-<n>/referee.txt`: MOVE ON at this head). Follow-ups: `follow-ups.md`.
- You never saw the build. You may read earlier roles' evidence to compare, but every receipt you cite must be your own run, in your own folder.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## Local checks

1. Gates on the head: `make check` with Postgres really running (your own disposable container `ver2-ukn`, random password, a database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH or `TestGoldenHCLPassesTofuValidate` skips silently), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Read `~/.claude/skills/leorna/references/gates.md` before writing your gate script.
2. **Every AC**: run its named test by exact anchored name on the head and on the base with head's test files copied in (recipe in `ac-verification.md`), logs with `HEAD=` first and `EXIT=` last. An AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"`. Kill at least one deliberate break per guard an AC rests on (mutation runs under `MemoryMax=4G`).

## Live checks

Not this round: Justin's Sprint 12 server still runs the earlier combined candidate (built from the story's pre-merge head), so a live run there would not prove this head. **Don't contact any server.** The plan has no `(live)` AC; prove each AC locally on this head, including a real-binary run of the merged build in dev mode against your own Postgres (sign-in page, demo button, sign-out, main's new admin pages `/admin/visibility`, the two CSV routes, `/admin/reports/monthly`) with screenshots taken headless with Playwright (notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md`; short TMPDIR for Chrome's socket path). No banner or label on pictures.

## ac.json and self-check

Write `verifier/ac.json` in ac-check's format (head = `8034e8813817d1e2e3de62b782afc83fb1eec0c5`), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

Scratch `~/.cache/s12-uknv2/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, live_screenshot?, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, live{run, checks[{name, result, evidence}]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every agent-run AC accepted on `8034e8813817d1e2e3de62b782afc83fb1eec0c5`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
