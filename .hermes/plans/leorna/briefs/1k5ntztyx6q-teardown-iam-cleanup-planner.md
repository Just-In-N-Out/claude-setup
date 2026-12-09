# PLANNER brief: Launcher teardown leaves IAM apps, API keys and policies behind (ClickUp 1k5ntztyx6q)

**Role:** PLANNER for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Write a plan Justin will approve. Build nothing.

**Pipeline:** Full (Justin agreed, 2026-12-09). **Model:** Fable 5.2, effort high.

**Plan path:** `~/.hermes/plans/leorna/1k5ntztyx6q-teardown-iam-cleanup.md`. **Scratch:** your own folder `~/.cache/s12-4p/` (create it fresh; keep paths short; the session scratchpad is a small shared RAM disk).

## The job

Card [Launcher teardown leaves IAM apps, API keys and policies behind](https://app.clickup.com/t/1k5ntztyx6q), filed by Christian Ceballos on 2026-12-08, assigned to Justin (Workflow = Install, first-run & Org). **This card already has four acceptance criteria: use them as the card's ACs, in order, with their words**, and add proposed ones only where a card AC needs splitting or a live check. Add the `Verify:` line to each.

Known facts (verify them in the code): the launcher creates per-project IAM applications `leorna-deploy-<project id>`, `leorna-bootstrap-<project id>`, `leorna-update-<project id>` (each with one policy `<app>-<8 hex>` and one API key; `internal/launcher/reusekey.go:27-30`) and an org-wide `leorna-directory-<organisation id>`; "Delete instance" does not remove them; `internal/installer/scaleway/audit.go` already detects orphans. The org-wide app and Scaleway's `serverless-namespace-*` apps must never be touched.

Cloud-delete rule: agents never delete real cloud resources. All tests use the repo's fakes (`iscw.NewFakes()` and friends). The live proof is Justin clicking Delete instance on his Sprint 12 live server at the end of the sprint with the fixed installer, then an agent checking (read-only) that the three apps, their keys and policies are gone and the org-wide app remains: plan that as a `(live)` AC (only the delete click is his) and say which installer build he must use for it. Note the ordering problem: the live server he is installing now uses today's installer, so plan how the fixed teardown reaches it (or whether the live proof needs a second small install).

## Justin's words (verbatim; if a rewrite and his words disagree, follow his words)

> ok  but this si what I want you to do, the cards do not havea  verificiation and ac criteria so the planner agent needs to create them what I am also thinking of dfoing is spinnign up a live server so the agents and live checkl the changed they do

> ok run the pipline and just orchestrate them. Moreover, I will staert teh scakleway server so the live checks can happen on the live sdervber

Context: Sprint 12 (2026-12-07 to 12-13) is the **Polish** sprint for Justin's workflow **Install, first-run & Org** (card [Polish: Install, first-run & Org] `1k5ntztwv91`: "implement the accepted improvements", "Bugs fixed this sprint pass CI and the delivery gate; each closed with a what-was-done / what-was-verified comment", "Record the new click count against the Sprint 11 baseline"). Four jobs run in parallel this sprint, each its own plan and branch: `1k5ntztyukn` (Dev Admin sign-in), `1k5ntztyukc` (+ `1k5ntztyn15`, raw JSON errors), `1k5ntztyukj` (+ `1k5ntztyukh`, `1k5ntztyukp`, small admin-page fixes), `1k5ntztyx6q` (teardown IAM cleanup). The bugs were found in the Sprint 11 hunt; its records are in the local-only repo `/home/justin/Leorna/1k5ntztwv8w-hunt` (read only: `findings/F-0NN.json`, `walks/`, `clicks/`, `report/`): use them for the exact steps, screens and pictures. F-002 = `1k5ntztyukc`, F-003 = `1k5ntztyukh`, F-007 = `1k5ntztyukj`, F-008 = `1k5ntztyukn`, F-009 = `1k5ntztyukp`.

## What every plan must contain (Justin's two asks)

1. **ACs and verification, written by you.** The cards have no usable acceptance criteria or verification steps (or only rough ones). Write numbered ACs AC1, AC2… near the top, marked **proposed** (an AC copied from the card keeps the card's words and is marked "card"). Each AC is whole on one line with one named test on that same line (`ac-check.sh` matches names line by line). **Under each AC, a `Verify:` line** saying what is checked, where (unit/integration test, browser screenshot, **live server**), the exact steps (page, clicks) and the expected result.
2. **Live checks on Justin's live server.** Justin is installing a fresh live Leorna server now, in his own Scaleway project, from current `main`, so agents can check changes live. Plan how this story's change gets checked there:
   - Which ACs get a live check and what exactly is done (pages, clicks, expected result, screenshot).
   - **How the story's candidate gets onto the live server.** It runs `main` now; four branches will want to be checked on it this week. Read `live-server-testing.md`, `own-control-plane-install.md`, `control-plane-test-branch.md` (newest status lines) and the `leorna` skill ("install the approved reviewed feature candidate with local image mode") and settle or raise as a question: redeploy the reviewed branch image onto the live server (how, by which role, how to go back to `main` or to a sibling's branch afterwards), or a combined candidate, or another route. Say at which pipeline step the live check runs (after review MOVE ON, by the verifier and the auditor).
   - An agent runs every live check itself (Justin: "you do the running"). Tag `(live)` only what only Justin can do (his cloud sign-in, a delete he clicks, a sprint-review demo). Do not tag live what an agent can run.
   - Server rules: the address is stored only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600; it may not exist yet; never print it). Never put a server domain, URL, tenant ID (also the `tenant-<12 hex>` workspace handle) or token in a report, commit, image or ClickUp. Agents never delete cloud resources: Justin clicks every delete. Never touch the shared team DEV server, Christian's or Yan's servers. **You, the planner, do not contact the live server.**

## Also in the plan

- Open questions at the top, right after the title, each with 2–4 lettered options (under ~60 characters each), the recommended one marked. Write the plan as if the recommended options were chosen, so "go" needs no re-plan. You cannot ask Justin anything directly.
- Playback; **root cause with file:line evidence** on today's `main` (re-check the bug still exists there: main moved since the hunt; say so if it no longer reproduces); the fix; tasks in order with files and the test proving each; touched files.
- Base: control plane `main` = `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (2026-12-08, PR #159 "run DEV as one organization so sign-ins stop spawning tenants"); client `main` = `004242ce943999f570dd10becd4ae28938a874e8`. Re-fetch read-only as the `leorna` skill Step 1.5 says and record the SHA you planned on; do not fast-forward the shared checkout.
- Branch `feat/<clickup-id>-<desc>` in a worktree `~/Leorna/<clickup-id>-<slug>` from that base (the builder creates it).
- Screenshots: one per AC (a terminal capture for an AC with nothing visual). No banner or label on evidence images; no server domain, URL bar, tenant ID, token or email visible. Evidence folder `~/.hermes/plans/leorna/evidence/<clickup-id>/`.
- The card's own "done" bar: CI and the delivery gate (`delivery/README.md`, `delivery/stories.json`, `scripts/check-story-shippable.py`), and the closing comment draft per `clickup-evidence.md`. The builder never pushes; the finisher hands over without pushing or posting.
- **Overlap** with the three sibling jobs above (they are planned at the same time; guess their files from their cards and say which files might collide, e.g. admin templates, `internal/web/` handlers, audit writes) and with other in-flight work (`leorna-workflow.md`, open PRs). Say whether it can run in parallel and in what merge order.
- `## Skills` naming the specialists the build needs (mark any with a "Mandatory Validation and Agent Defect Loop").
- Docs & records as the last task. "Other things found" at the end.

## Rules

- Skills, in order (say so in your first steps): `leorna` (PLANNER role, including its Step 1 context load; shared notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (these are bugs: prove the root cause before planning the fix), plus the specialists the change needs (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant).
- Plan only: no worktree, branch, code, commit, push, ClickUp write or server contact. ClickUp is read only (`mcp__clickup__clickup_get_task` with description, comments, custom fields).
- Search the main checkouts with `git grep`, not `grep -r` (sibling worktrees live under `.claude/worktrees/`).
- Never print tokens, server domains, URLs or tenant IDs.
- Any other bug you find: don't fold it in; list it in `found_else` (one line each, evidence, severity) and in "Other things found".
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as pass or fail; rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- You cannot start other agents. Don't end your turn to wait on background commands; poll in the foreground under 3 minutes.

## Report back (plain words)

`{name, plan_path, playback, root_cause, summary, choices[], questions[{q, options[], recommended}], risks[], touches[], overlaps, live_checks[], found_else[], skill_lessons[]}` — `plan_path` and `summary` are required. List the ACs one line each, saying which are the card's, which are proposed and which are `(live)`, each with its Verify line in short.
