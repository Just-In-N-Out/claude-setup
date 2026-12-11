# REVIEWER brief, round 2 (full, after bringing main in): Dev Admin sign-in: sign-in page, real sign-out, demo label (ClickUp 1k5ntztyukn)

**Role:** REVIEWER, round 2, for Leorna job "1k5ntztyukn-dev-admin-signin". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build. **Report only:** change no file in the worktree, commit nothing, fix nothing, write nothing to ClickUp, push nothing. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/review-2/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/plan-approved.md` and Justin's approval record `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/justin-go.json` (he chose every ⭐ answer).
- **Worktree:** `/home/justin/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin`, control plane repo.
- **Range:** the whole story, `from` = new base `804389d0cfb9d98675774acda67d02b8cf58cebb` (control plane main today, which merge commit `bde229466abe8572c154f7b9b06bebcbe9a8bff6` brought into the branch; the story's original base was `4a3a8fdb41ea89d21a16944c8766b3694141d70a` and its last reviewed head `3156a5ba352537148bf757a92fcab29c55f8502a`, clean in round 1), `head` = `bde229466abe8572c154f7b9b06bebcbe9a8bff6`. Check `git -C /home/justin/Leorna/1k5ntztyukn-dev-admin-signin rev-parse HEAD` equals that head before you start; if not, stop and say so.
- **Why this round:** Justin said "make a pr for the first one"; main had moved by PRs #160–#167 (Go 1.27.5, migration 000037, new admin routes in `internal/web/handler.go`), so a fixer merged main in with no conflict and no fix commit. Review the whole story against the new main, and the merge itself: the both-sides files `internal/web/handler.go` and `docs/getting-started.md`, and whether main's new routes and pages behave right under the story's dev-mode sign-in rules (no visitor auto-signed-in, sign-out real). The fixer's evidence is in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/bring-main-1/`: you may read its logs to compare, but don't read its prose report or trust its conclusions; prove it yourself. It noted `client_auth.go:189` still redirects to `/dev/login` (pre-existing, outside the plan): judge it.
- Do not read the builder's hand-back. You may read the builder's logs and pictures in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/builder/` to compare with your own runs; judge the code, the tests and the plan.
- Job note: auth change on every dev-mode server. The plan says the server stays open to anyone with the address (the demo button); judge that the pages and docs say so and never overclaim. Builder's found_else to judge: `sso.go:116` dev-mode error text still says "Use Google sign-in".

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its server and auth rules apply in full)
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice`. You are the fresh reviewer: skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps (you cannot spawn agents and never apply a fix).
4. `review-fix-cadence` for the severity scale.
5. The specialists the plan's `## Skills` names (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant), `mutation-testing-discipline` to check the guards' tests can fail, and `webapp-testing`/`playwright` if you reproduce in a browser.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records"). Local browser captures on this desktop: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (2026-12-09 Playwright status line).

## What to check

1. Every AC in the plan is truly met by the code and proven by its named test; each AC test fails on the base (the new main `804389d0cfb9d98675774acda67d02b8cf58cebb`) for the right reason (run it on the base and on the head yourself).
2. Correctness, security (escaping, auth, admin checks, tenant scope, open redirects), edge cases (inputs, configs, sign-in states, concurrent tabs, WSL/Windows where it applies), regressions in existing behaviour, and anything that breaks the UI.
3. Tests can fail: kill a deliberate break of each guard (mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`).
4. Run the gates yourself on the head: `make check` with Postgres tests really running (your own disposable container `rev2-1k5ntztyukn`, a free port; read PASS lines). Heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`: other jobs' agents share this desktop.
5. Rules kept: no push, no `.github/` change, no `delivery/stories.json` edit, commit authors Justin's Leorna identity with no AI attribution, no CLAUDE.md, no server address/tenant id/token/email in any file, picture or commit, pictures have no banner or label.
6. Overlap with the sibling Sprint 12 jobs on other branches (`feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyukj-admin-small-fixes`, `feat/1k5ntztyx6q-teardown-iam-cleanup`, some may not exist yet): say only what would break when both merge; a text conflict alone is not a finding.

## Acceptance criteria

The plan's AC lines (read them there). Return `ac_status[{ac, accepted, test, screenshot, evidence}]` for every AC. Live checks on Justin's Sprint 12 server come later, after a deploy: **you do not contact the live server**; judge each AC on its test and your local run, and mark the live part `not_run` (that alone is not a finding). An AC tagged `(live)` is Justin's.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work.
- **P2:** a bug a real person or agent could plausibly hit, realistic edge cases included; anything that breaks an AC or the UI; a test that can't fail.
- **P3:** cosmetic, docs, a hole only a deliberate evasion hits, a setup none of Justin's machines has.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words (who does what, and what goes wrong); with none the referee counts it as P3.

## Scratch and the desktop

- Scratch: your own new folder `~/.cache/s12-1r2/` (short paths; Chrome profiles, Go temp, binaries, Postgres data there, never on `/tmp`). Remove only your own container, by name, and your scratch by its literal path when done.
- Go: `~/.local/leorna-toolchain/go1.27.5/bin/go` with `GOTOOLCHAIN=local` (main now needs 1.27.5). For the base-side runs of AC tests on the old base use go1.27.4..
- Never contact the live Sprint 12 server, the shared team DEV server or anyone else's server; never start the installer or any real cloud call.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if so, say so, find what grew, rerun capped.
- Long waits: foreground polls under 3 minutes. You cannot start other agents.

## What you write and return

1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/review-2/review.json` in the format of `review-loop.md` → Records: `{"round": 2, "scope": "full", "from": "804389d0cfb9d98675774acda67d02b8cf58cebb", "head": "bde229466abe8572c154f7b9b06bebcbe9a8bff6", "findings": [{"id": "R2-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids `R2-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztyukn-dev-admin-signin --base 804389d0cfb9d98675774acda67d02b8cf58cebb /home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Logs and images in `review-2/`. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, evidence), `ac_status` for every AC, `found_else[]` (other problems, one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
