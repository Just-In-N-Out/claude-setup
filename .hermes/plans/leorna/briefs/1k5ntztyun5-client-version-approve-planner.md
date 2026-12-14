# PLANNER brief: Admins can approve the current client version without copying its tag and checksum from GitHub (ClickUp 1k5ntztyun5)

**Role:** PLANNER for Leorna job "1k5ntztyun5-client-version-approve". Write a plan Justin will approve. Build nothing.

**Pipeline:** Full. **Model:** Fable 5.2, effort high.

**Plan path:** `~/.hermes/plans/leorna/1k5ntztyun5-client-version-approve.md`. **Scratch:** your own folder `~/.cache/b3-un5-p/` (create it fresh).

## The job

[Admins can approve the current client version without copying its tag and checksum from GitHub](https://app.clickup.com/t/1k5ntztyun5) (user story, Improvement Ideas list, page `/admin/client-versions`). Read the card whole (`mcp__clickup__clickup_get_task` with description, comments, custom fields, attachments metadata). It came from the Sprint 11 hunt; its records are in the local-only repo `/home/justin/Leorna/1k5ntztwv8w-hunt` (read only: `findings/`, `walks/`, `clicks/`, `report/`): use them for the exact steps, screens and pictures.

## Justin's words (verbatim; if a rewrite and his words disagree, follow his words)

> (2026-12-13) after the verifiers are done, checks are done, and you have created the PR request, and you've updated ClickUp with the right photos and evidence, and you've updated the user stories on ClickUp, I want you to automatically start the admin console, which can be batched like this one: the 6 user stories. You start building those, you start planning for each, you build it, you put it on separate branches, then you combine together and then you run the exact same steps.
> (2026-12-14) Do you mind if you can start the next batch right now of those 6 user stories?

So: **six stories, one planner each, planned at the same time**, built in parallel on six branches, then combined into one branch, then reviewed, verified and audited per story, live-checked and clicked through, one PR (the batch method: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`). The six:
- `1k5ntztyunh` admin home pages grouped with a first step, not one line of 19 links (`/admin`)
- `1k5ntztyun5` approve the current client version without copying tag and checksum from GitHub (`/admin/client-versions`)
- `1k5ntztyukt` Bug: Updates cannot read the release feed, doesn't say which token is missing (`/admin/updates`)
- `1k5ntztyn1a` read and filter change history by people and objects (`/admin/audit`)
- `1k5ntztyn19` compare the two database setup paths at a glance (setup database step)
- `1k5ntztyn18` find Continue setup clearly when setup is incomplete (`/admin`, `/admin/setup`)

**You plan `1k5ntztyun5` only.** Keep to your own page; where a shared file is unavoidable (`internal/web/handler.go` templates, `admin_ui.go`, shared CSS, READMEs, `delivery/stories.json`), name it under **Overlap** with the exact function or template block, so the combine step can plan for it. `1k5ntztyunh` and `1k5ntztyn18` both touch the admin home, and `1k5ntztyn19` and `1k5ntztyn18` both touch the setup page: those planners must agree on boundaries through their Overlap sections (assume the other story lands too, and keep your change to your own block).

## Base (important)

The previous batch (five admin console stories: plain words on home and Teams, workspace rename conflict, setup pack names, company sign-in errors, Cloud providers connected) is **accepted but not merged yet**: it lives on branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`, head **`819993e`** (= GitHub main `e47f61c` + those five stories; its PR is being opened now). It changes the admin home (header "Admin console", "Your account" box, no "tenant"), Teams, Workspace, Setup (base pack names), Company sign-in and Cloud providers. **Plan on `819993e`**, not on `main`: the builder branches from `819993e` so this story never conflicts with that work; the combine step later merges onto main once that PR merges. Read code with `git -C ~/Leorna/leorna-control-plane show 819993e:<path>` or `git -C ~/Leorna/leorna-control-plane grep … 819993e` (the worktree `~/Leorna/sprint12-batch2` is in use by the PR finisher: read only, never write there). Re-check the bug or gap still exists on `819993e`; say so if it no longer does. Branch for the builder: `feat/1k5ntztyun5-client-version-approve`, worktree `~/Leorna/1k5ntztyun5-client-version-approve`. The Sprint 11 hunt records (local-only repo `/home/justin/Leorna/1k5ntztwv8w-hunt`, read only: `findings/`, `walks/`, `clicks/`, `report/`) hold the exact steps and pictures behind most of these cards. Follow-ups already logged from the last batch's live walks, which may touch your page: `~/.hermes/plans/leorna/evidence/sprint12-batch2/follow-ups.md` and `~/.hermes/plans/leorna/evidence/1k5ntzty*/follow-ups.md` (fold one in only if it is your card's own gap; otherwise list it under Other things found).

## What the plan must contain

1. **ACs and verification, written by you** (this card has only rough criteria or none: memory note "PI-3 cards: planner writes ACs"). Numbered AC1, AC2… near the top, marked **proposed** (an AC copied from the card keeps the card's words and is marked "card"). Each AC whole on one line with one named test on that same line (`ac-check.sh` matches names line by line). **Under each AC a `Verify:` line**: what is checked, where (unit/integration test, browser screenshot, **live server**), exact steps and expected result.
2. **Live checks on Justin's Sprint 12 server**, run by an agent (verifier, then blind auditor) after the six are combined, the combined head is reviewed clean, and it is redeployed with route (a) (`~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`; one round of Justin's installer clicks). Say which ACs get a live check, the exact pages/clicks/expected result/screenshot, and what to undo. Tag `(live)` only what only Justin can do. Server rules: the address is only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600; never print it); never put a server domain, URL, tenant ID (also `tenant-<12 hex>`) or token in a report, commit, image or ClickUp; agents never delete cloud resources; never touch the shared DEV server, Christian's or Yan's. **You, the planner, do not contact the live server.**
3. **Timing (Justin's rule):** the builder builds test-first (tests are part of the build) and stops at `ready-for-review`; **no review, verifier, auditor or live check runs until the previous batch's PR has merged and the six are combined.** Say this in the plan's pipeline section.
4. Open questions right after the title, each with 2–4 lettered options (under ~60 characters each), the recommended one marked; write the plan as if the recommended options were chosen, so "go" needs no re-plan. You cannot ask Justin anything directly.
5. Playback; root cause / current behaviour with file:line evidence on `819993e`; the change; tasks in order with files and the test proving each; touched files; one screenshot per AC (a terminal capture when nothing is visual; no banner or label on evidence images; no domain, URL bar, tenant ID, token or email visible); evidence folder `~/.hermes/plans/leorna/evidence/1k5ntztyun5/`.
6. The card's "done" bar: CI and the delivery gate (`delivery/README.md`, `delivery/stories.json` entry for `1k5ntztyun5`, `scripts/check-story-shippable.py`), and a closing comment draft per `clickup-evidence.md`. The builder never pushes; nothing is posted unasked.
7. **Overlap** with the five sibling stories above and with `819993e`'s changes (files, functions, template blocks that might collide), and a suggested merge order for the combine.
8. `## Skills` naming the specialists the build needs (mark any with a "Mandatory Validation and Agent Defect Loop"). Docs & records as the last task. "Other things found" at the end.

## Rules

- Skills, in order (say so in your first steps): `leorna` (PLANNER role, including its Step 1 context load; shared notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `engineering-best-practices`, `implementation-planning`, plus the specialists the change needs (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant; `ux-frontend-workbench` for wording/layout).
- Plan only: no worktree, branch, code, commit, push, ClickUp write or server contact. ClickUp is read only.
- Search with `git grep` against `819993e`, not `grep -r`.
- Never print tokens, server domains, URLs or tenant IDs.
- Any other bug you find: don't fold it in; list it in `found_else` (one line each, evidence, severity) and in "Other things found".
- **Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
- **Windows desktop memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- You cannot start other agents. Don't end your turn to wait on background commands; poll in the foreground under ~130 s.

## Report back (plain words)

`{name, plan_path, playback, root_cause, summary, choices[], questions[{q, options[], recommended}], risks[], touches[], overlaps, live_checks[], found_else[], skill_lessons[]}` — `plan_path` and `summary` are required. List the ACs one line each (card / proposed / `(live)`), each with its Verify line in short.
