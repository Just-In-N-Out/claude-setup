# PLANNER brief: Bug: Cloud providers offers Connect for Scaleway after the installer used it, and its instructions name an option the installer does not have (ClickUp 1k5ntztyukv)

**Role:** PLANNER for Leorna job "1k5ntztyukv-cloud-scaleway-connected". Write a plan Justin will approve. Build nothing.

**Pipeline:** Full. **Model:** Fable 5.2, effort high.

**Plan path:** `~/.hermes/plans/leorna/1k5ntztyukv-cloud-scaleway-connected.md`. **Scratch:** your own folder `~/.cache/b2-ukv-p/` (create it fresh).

## The job

[Bug: Cloud providers offers Connect for Scaleway after the installer used it, and its instructions name an option the installer does not have](https://app.clickup.com/t/1k5ntztyukv) (bug, page `/admin/cloud`). Read the card whole (`mcp__clickup__clickup_get_task` with description, comments, custom fields, attachments metadata). It came from the Sprint 11 hunt; its records are in the local-only repo `/home/justin/Leorna/1k5ntztwv8w-hunt` (read only: `findings/`, `walks/`, `clicks/`, `report/`): use them for the exact steps, screens and pictures.

## Justin's words (2026-12-13, verbatim; if a rewrite and his words disagree, follow his words)

> I want you to get five user stories that you can combine together. Once you put them together, you need to plan it out and build it. Don't start running tests and audits until what we're doing right now merges. After that, start running tests and audits. Go to ClickUp, pick five user stories that we can combine and put together. Put an agent on each user story, then we combine them all, then we run tests after we combine them all. This happens after we just merge the user stories that we're working on now.

So: **five stories, one planner each, planned at the same time** (all admin console, one page each), built in parallel on five branches, then combined into one branch, then reviewed, verified and audited together, one PR. The five:
- `1k5ntztyuna` admin home and Teams in plain words, no raw ids (`/admin`, `/admin/teams`)
- `1k5ntztyuny` warn when someone else changed the workspace name meanwhile (`/admin/workspace`)
- `1k5ntztyunw` tell the base pack from the role starter packs on setup (`/admin/setup`)
- `1k5ntztyun2` company sign-in errors and wording (`/admin/sso`)
- `1k5ntztyukv` Cloud providers: Scaleway shown as connected after the installer used it, instructions that exist (`/admin/cloud`)

**You plan `1k5ntztyukv` only.** Keep to your own page; where a shared file is unavoidable (`internal/web/handler.go` templates, shared CSS, READMEs, `delivery/stories.json`), name it under **Overlap** with the exact function or template block, so the combine step can plan for it.

## Base (important)

The current control-plane work, PR-to-be for small admin fixes (1k5ntztyukj+ukh+ukp) and teardown leftovers (1k5ntztyx6q), is **not merged yet**: it lives on branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`, head **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (= main `9851218` + those stories; it changes the admin home link row, Workspace page (Company sign-in tile, rename audit row), setup auto-finish at sign-in, and installer teardown). **Plan on `8d014ca`**, not on `main`: the builder branches from `8d014ca` so this story never conflicts with that work, and the combine step later merges onto main once that PR merges. Read code with `git -C ~/Leorna/leorna-control-plane show 8d014ca:<path>` or `git grep … 8d014ca` (the worktree `~/Leorna/sprint12-combined-ukj-x6q` is in use by verifiers: read only). Re-check the bug or gap still exists on `8d014ca`; say so if it no longer does. Branch for the builder: `feat/1k5ntztyukv-cloud-scaleway-connected`, worktree `~/Leorna/1k5ntztyukv-cloud-scaleway-connected`.

## What the plan must contain

1. **ACs and verification, written by you** (this card has only rough criteria or none: memory note "PI-3 cards: planner writes ACs"). Numbered AC1, AC2… near the top, marked **proposed** (an AC copied from the card keeps the card's words and is marked "card"). Each AC whole on one line with one named test on that same line (`ac-check.sh` matches names line by line). **Under each AC a `Verify:` line**: what is checked, where (unit/integration test, browser screenshot, **live server**), exact steps and expected result.
2. **Live checks on Justin's Sprint 12 server**, run by an agent (verifier, then blind auditor) after the five are combined, the combined head is reviewed clean, and it is redeployed with route (a) (`~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`; one round of Justin's installer clicks). Say which ACs get a live check, the exact pages/clicks/expected result/screenshot, and what to undo. Tag `(live)` only what only Justin can do. Server rules: the address is only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600; never print it); never put a server domain, URL, tenant ID (also `tenant-<12 hex>`) or token in a report, commit, image or ClickUp; agents never delete cloud resources; never touch the shared DEV server, Christian's or Yan's. **You, the planner, do not contact the live server.**
3. **Timing (Justin's rule):** the builder builds test-first (tests are part of the build) and stops at `ready-for-review`; **no review, verifier, auditor or live check runs until the current combined PR has merged and the five are combined.** Say this in the plan's pipeline section.
4. Open questions right after the title, each with 2–4 lettered options (under ~60 characters each), the recommended one marked; write the plan as if the recommended options were chosen, so "go" needs no re-plan. You cannot ask Justin anything directly.
5. Playback; root cause / current behaviour with file:line evidence on `8d014ca`; the change; tasks in order with files and the test proving each; touched files; one screenshot per AC (a terminal capture when nothing is visual; no banner or label on evidence images; no domain, URL bar, tenant ID, token or email visible); evidence folder `~/.hermes/plans/leorna/evidence/1k5ntztyukv/`.
6. The card's "done" bar: CI and the delivery gate (`delivery/README.md`, `delivery/stories.json` entry for `1k5ntztyukv`, `scripts/check-story-shippable.py`), and a closing comment draft per `clickup-evidence.md`. The builder never pushes; nothing is posted unasked.
7. **Overlap** with the four sibling stories above and with `8d014ca`'s changes (files, functions, template blocks that might collide), and a suggested merge order for the combine.
8. `## Skills` naming the specialists the build needs (mark any with a "Mandatory Validation and Agent Defect Loop"). Docs & records as the last task. "Other things found" at the end.

## Rules

- Skills, in order (say so in your first steps): `leorna` (PLANNER role, including its Step 1 context load; shared notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (a bug: prove the root cause before planning the fix), plus the specialists the change needs (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant; `ux-frontend-workbench` for wording/layout).
- Plan only: no worktree, branch, code, commit, push, ClickUp write or server contact. ClickUp is read only.
- Search with `git grep` against `8d014ca`, not `grep -r`.
- Never print tokens, server domains, URLs or tenant IDs.
- Any other bug you find: don't fold it in; list it in `found_else` (one line each, evidence, severity) and in "Other things found".
- **Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
- **Windows desktop memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- You cannot start other agents. Don't end your turn to wait on background commands; poll in the foreground under 3 minutes.

## Report back (plain words)

`{name, plan_path, playback, root_cause, summary, choices[], questions[{q, options[], recommended}], risks[], touches[], overlaps, live_checks[], found_else[], skill_lessons[]}` — `plan_path` and `summary` are required. List the ACs one line each (card / proposed / `(live)`), each with its Verify line in short.
