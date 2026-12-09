# FIXER brief, round 1: Raw JSON error pages on admin forms (ClickUp 1k5ntztyukc + 1k5ntztyn15)

**Role:** FIXER after review round 1 for Leorna job "1k5ntztyukc-raw-json-errors". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh agent.

- Worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, branch `feat/1k5ntztyukc-raw-json-errors`, head `8bd45c6a197b2642db449d1a5cde8134c660a246`, base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`.
- Approved plan (read-only): `~/.hermes/plans/leorna/evidence/1k5ntztyukc/plan-approved.md`; Justin's "go" with every ⭐ answer in `justin-go.json` beside it.
- Review: `~/.hermes/plans/leorna/evidence/1k5ntztyukc/review-1/review.json`, referee `review-1/referee.txt` (`REVIEW AGAIN: 1 P0-P2 finding`), probes in `review-1/`.

## What to fix

**Only R1-1 (P2)**: the live-check script `~/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs` (outside the repo), AC3 step at lines ~219-224. It presses Add member on a deleted team with the picker's first person, or types `someone@example.com` in free-text mode; the console creates that tenant user before it finds the team gone (old behaviour, `internal/web/teams_view.go:259-272`, the plan's "Other things found"), so the live check would leave a user row on Justin's server that is not an `s12-ukc` object and no console page can delete. The plan's Test data says the checks change nothing else. Fix the **script** so AC3 still proves "That team was deleted meanwhile, so nobody was added." on the live server without creating any new user row in any picker mode (directory picker, free text, local picker): for example add a person who already exists in the tenant (the signed-in admin), and assert before/after that no new user appears where the script can see it. Do not change product code for this (the console behaviour is a follow-up, not this story). Prove it on your own local server built from `8bd45c6`, in the free-text mode and the picker mode, counting `users` rows before and after in your local Postgres, and record that the script still PASSes AC1-AC7 locally and still fails on a base `4a3a8fd` build.

Also fix the two script defaults the reviewer flagged in found_else, since the verifier and auditor will run it: the default `node_modules` path must not point at another job's scratch (`~/.cache/1k5n-b/…`), and the default Chrome profile / scratch folder must be per run (or required by an option) so two checkers never share one. The P3 findings R1-2 and R1-3 are follow-ups: do not fix them.

**Never run the script against any server but your own local one.**

## How

- Skills: `leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `webapp-testing`/`playwright`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Local browser recipe: `leorna-control-plane-workflow.md` (2026-12-09 Playwright line) in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Verify the finding first (reproduce the row with the current script in free-text mode on your local server), then fix, then show it gone.
- The script must keep its masking and refusal rules (no address, host, email, ID or `tenant-…` handle in output or pictures). Keep a copy of the old script as `live/check-inline-errors.v1.mjs.txt` (don't delete it).
- No product commit is expected. If you find you must change product code, stop and report why instead.
- Logs in `~/.hermes/plans/leorna/evidence/1k5ntztyukc/fixer-1/` with `EXIT=` lines. Your own disposable Postgres container `pg-ukc-fix1` (random password, free port; remove after). Scratch `~/.cache/s12-2f1/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents. Never push, PR, write to ClickUp.

## Stop at `ready-for-next-review` and report

`{status, head (unchanged unless explained), script_sha256_before, script_sha256_after, findings[{id, verdict: fixed|rejected, evidence}], local_runs[{mode, users_before, users_after, result}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
