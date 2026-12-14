# PLANNER brief: Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason (ClickUp 1k5ntztyumj)

**Role:** PLANNER for Leorna job "1k5ntztyumj-rerun-after-interrupted". Write a plan Justin will approve. Build nothing.

**Pipeline:** Full. **Model:** Fable 5.2, effort high.

**Plan path:** `~/.hermes/plans/leorna/1k5ntztyumj-rerun-after-interrupted.md`. **Scratch:** your own folder `~/.cache/b4-umj-p/` (create it fresh).

## The job

[Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason](https://app.clickup.com/t/1k5ntztyumj) (bug, the Leorna installer: the Windows launcher, `cmd/launcher` in `~/Leorna/leorna-control-plane`, plus its README where the card says so). Read the card whole (`mcp__clickup__clickup_get_task` with description, comments, custom fields, attachments metadata). It came from the Sprint 11 hunt; its records are in the local-only repo `/home/justin/Leorna/1k5ntztwv8w-hunt` (read only: `findings/`, `walks/`, `clicks/`, `report/`): use them for the exact steps, screens and pictures.

## Justin's words (verbatim; if a rewrite and his words disagree, follow his words)

> (2026-12-14) work on batch 3 right now. Keep. I think right now we're combining them, right? After batch 3 is getting ready for PR, start batch 4, which is the last 7

So: **seven stories, one planner each, planned at the same time**, built in parallel on seven branches, then combined into one branch, then reviewed, verified and audited per story, checked and clicked through, one PR (the batch method: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`). The seven:
- `1k5ntztyunx` Bug: a second installer window's Install is ignored and shows "Starting installation…" forever
- `1k5ntztyumu` Bug: "Coming soon" labels overlap the AWS, Google Cloud and Azure names on the installer's provider page
- `1k5ntztyumn` Bug: installer's "Leorna is installed" page shows raw phase words and clears the typed domain on an error
- `1k5ntztyumj` Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason
- `1k5ntztyumg` Bug: installer progress page does not say the install stopped and offers no retry when a step fails
- `1k5ntztyumy` Admins can pick the right Scaleway project in the installer at a glance
- `1k5ntztyumc` New admins can find how to install Leorna from the README in one step

**You plan `1k5ntztyumj` only.** Keep to your own screen or code path; where a shared file is unavoidable (`cmd/launcher` shared handlers, templates, CSS, the README, `delivery/stories.json`), name it under **Overlap** with the exact function or template block, so the combine step can plan for it. Four bugs touch the install run and its progress/done pages (`unx`, `umn`, `umj`, `umg`) and two touch the provider/project pages (`umu`, `umy`): those planners must agree on boundaries through their Overlap sections (assume the others land too, and keep your change to your own block).

## Base (important)

The previous batch (six admin console stories, `internal/web` only) is **accepted and its PR is being opened now**: branch `feat/1k5ntztyunh-sprint12-batch3-admin-console`, head **`b348ebc`** (= GitHub main `4bf878b` + those six stories). **Plan on `b348ebc`**, not on `main`: the builder branches from `b348ebc9f23672e9ba7307bb4e5ddc181878d453` so this story never conflicts with that work; the combine step later merges onto main once that PR merges. Read code with `git -C ~/Leorna/leorna-control-plane show b348ebc:<path>` or `git -C ~/Leorna/leorna-control-plane grep … b348ebc` (the worktree `~/Leorna/sprint12-batch3` is in use by the PR finisher: read only, never write there). Re-check the bug or gap still exists on `b348ebc`; say so if it no longer does. Branch for the builder: `feat/1k5ntztyumj-rerun-after-interrupted`, worktree `~/Leorna/1k5ntztyumj-rerun-after-interrupted`. Earlier installer work and live notes: `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`, `~/.hermes/plans/leorna/live/sprint12-deploys.md`, memory notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory` (`live-server-testing.md`, `leorna-control-plane-workflow.md`). Follow-ups already logged that may touch your screen: `~/.hermes/plans/leorna/evidence/*/follow-ups.md` (fold one in only if it is your card's own gap; otherwise list it under Other things found).

## What the plan must contain

1. **ACs and verification, written by you** (this card has only rough criteria or none: memory note "PI-3 cards: planner writes ACs"). Numbered AC1, AC2… near the top, marked **proposed** (an AC copied from the card keeps the card's words and is marked "card"). Each AC whole on one line with one named test on that same line (`ac-check.sh` matches names line by line). **Under each AC a `Verify:` line**: what is checked, where (unit/integration test, a local launcher run in a headless browser with fakes for the cloud, Windows-native check), exact steps and expected result.
2. **Checks beyond tests.** The installer runs on Justin's Windows desktop and creates real cloud resources, so agents never click in Justin's installer window, never start a real install or delete, and never call a real cloud API. Plan agent checks on a **local launcher built from the branch** (WSL or Windows-native, scratch profile, the cloud faked or unreachable), with screenshots of each screen. Tag `(live)` only what only Justin can do (a real install or rerun on his machine), and say exactly what he would click and see. Server rules: the Sprint 12 address is only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600; never print it); never put a server domain, URL, tenant ID (also `tenant-<12 hex>`), Scaleway key or token in a report, commit, image or ClickUp; agents never delete cloud resources; never touch the shared DEV server, Christian's or Yan's. **You, the planner, contact no server and no cloud.**
3. **Timing (Justin's rule):** the builder builds test-first (tests are part of the build) and stops at `ready-for-review`; **no review, verifier or auditor runs until the batch-3 PR has merged and the seven are combined.** Say this in the plan's pipeline section.
4. Open questions right after the title, each with 2–4 lettered options (under ~60 characters each), the recommended one marked; write the plan as if the recommended options were chosen, so "go" needs no re-plan. You cannot ask Justin anything directly.
5. Playback; root cause / current behaviour with file:line evidence on `b348ebc` (prove the bug path with evidence: systematic-debugging); the change; tasks in order with files and the test proving each; touched files; one screenshot per AC (a terminal capture when nothing is visual; no banner or label on evidence images; no domain, URL bar, tenant ID, key, token or email visible); evidence folder `~/.hermes/plans/leorna/evidence/1k5ntztyumj/`.
6. The card's "done" bar: CI and the delivery gate (`delivery/README.md`, `delivery/stories.json` entry for `1k5ntztyumj`, `scripts/check-story-shippable.py`), and a closing comment draft per `clickup-evidence.md`. The builder never pushes; nothing is posted unasked.
7. **Overlap** with the six sibling stories above and with `b348ebc`'s changes (files, functions, template blocks that might collide), and a suggested merge order for the combine.
8. `## Skills` naming the specialists the build needs (mark any with a "Mandatory Validation and Agent Defect Loop"). Docs & records as the last task. "Other things found" at the end.

## Rules

- Skills, in order (say so in your first steps): `leorna` (PLANNER role, including its Step 1 context load; shared notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `engineering-best-practices`, `implementation-planning`, `systematic-debugging`, plus the specialists the change needs (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant; `ux-frontend-workbench` for wording/layout).
- Plan only: no worktree, branch, code, commit, push, ClickUp write or server contact. ClickUp is read only.
- Search with `git grep` against `b348ebc`, not `grep -r`.
- Never print tokens, server domains, URLs or tenant IDs.
- Any other bug you find: don't fold it in; list it in `found_else` (one line each, evidence, severity) and in "Other things found".
- **Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
- **Windows desktop memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- You cannot start other agents. Don't end your turn to wait on background commands; poll in the foreground under ~130 s.

## Report back (plain words)

`{name, plan_path, playback, root_cause, summary, choices[], questions[{q, options[], recommended}], risks[], touches[], overlaps, live_checks[], found_else[], skill_lessons[]}` — `plan_path` and `summary` are required. List the ACs one line each (card / proposed / `(live)`), each with its Verify line in short.
