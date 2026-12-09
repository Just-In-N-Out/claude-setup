# REVIEWER brief, round 2 (full): Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q)

**Role:** REVIEWER, round 2, for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build. **Report only:** change no file in the worktree, commit nothing, fix nothing, write nothing to ClickUp, push nothing. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/review-2/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md` and Justin's approval record `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/justin-go.json` (he chose every ⭐ answer).
- **Worktree:** `/home/justin/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, control plane repo.
- **Range:** the whole story, `from` = base `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (control plane main), `head` = `ea9234714d9ae6af37074d30faaf3f735a848320`. Check `git -C /home/justin/Leorna/1k5ntztyx6q-teardown-iam-cleanup rev-parse HEAD` equals that head before you start; if not, stop and say so.
- Round 2 is a fresh **full** review of the whole story again, now at `ea92347` (one fix commit since round 1, `ea92347` on top of `11d631b`, for round 1's only P0-P2 finding about the sign-in check after the resource teardown). Do not read `review-1/` or `fixer-1/` reports before your own judgement (you may read them after, to check a finding is not a repeat).
- Do not read the builder's hand-back. You may read the builder's logs and pictures in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/builder/` to compare with your own runs; judge the code, the tests and the plan.
- Job note: this code deletes cloud objects in a real organisation. The worst case is a wrong delete: check every guard (name and UUID shape, owner of each key/policy, confirmed-deleted project, the typed `delete`, sign-in expiry before and after resources) against the real Scaleway SDK's behaviour (pinned SDK source in the Go module cache; the docs site refuses automated reads). **Never run the launcher, the audit or any Scaleway call against a real account; fakes only.** Also run `GOOS=windows GOARCH=amd64 go vet` on the launcher packages. AC10 is `(live)`, Justin's, at sprint end. The builder made 11 hardenings beyond the plan (UUID shape, a second sign-in check after resources, a keyKind drift guard, and others): judge them as part of the change.

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its server and auth rules apply in full)
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice`. You are the fresh reviewer: skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps (you cannot spawn agents and never apply a fix).
4. `review-fix-cadence` for the severity scale.
5. The specialists the plan's `## Skills` names (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant), `mutation-testing-discipline` to check the guards' tests can fail, and `webapp-testing`/`playwright` if you reproduce in a browser.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records"). Local browser captures on this desktop: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (2026-12-09 Playwright status line).

## What to check

1. Every AC in the plan is truly met by the code and proven by its named test; each AC test fails on the base for the right reason (run it on the base and on the head yourself).
2. Correctness, security (escaping, auth, admin checks, tenant scope, open redirects), edge cases (inputs, configs, sign-in states, concurrent tabs, WSL/Windows where it applies), regressions in existing behaviour, and anything that breaks the UI.
3. Tests can fail: kill a deliberate break of each guard (mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`).
4. Run the gates yourself on the head: `make check` with Postgres tests really running (your own disposable container `rev2-1k5ntztyx6q`, a free port; read PASS lines). Heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`: other jobs' agents share this desktop.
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

- Scratch: your own new folder `~/.cache/s12-4r2/` (short paths; Chrome profiles, Go temp, binaries, Postgres data there, never on `/tmp`). Remove only your own container, by name, and your scratch by its literal path when done.
- Go: `~/.local/leorna-toolchain/go1.27.4/bin/go` (or the toolchain on PATH that the builder used; say which).
- Never contact the live Sprint 12 server, the shared team DEV server or anyone else's server; never start the installer or any real cloud call.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if so, say so, find what grew, rerun capped.
- Long waits: foreground polls under 3 minutes. You cannot start other agents.

## What you write and return

1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/review-2/review.json` in the format of `review-loop.md` → Records: `{"round": 2, "scope": "full", "from": "4a3a8fdb41ea89d21a16944c8766b3694141d70a", "head": "ea9234714d9ae6af37074d30faaf3f735a848320", "findings": [{"id": "R2-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids `R2-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztyx6q-teardown-iam-cleanup --base 4a3a8fdb41ea89d21a16944c8766b3694141d70a /home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Logs and images in `review-2/`. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, evidence), `ac_status` for every AC, `found_else[]` (other problems, one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
