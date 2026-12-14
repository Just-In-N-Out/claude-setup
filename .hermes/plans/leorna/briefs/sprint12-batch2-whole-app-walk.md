# LIVE WHOLE-APP WALK brief: Sprint 12 batch 2 (five stories combined)

**Role:** live WHOLE-APP WALK agent for the Sprint 12 batch-2 combined branch (stories 1k5ntztyun2, 1k5ntztyuny, 1k5ntztyunw, 1k5ntztyukv, 1k5ntztyuna). **Model:** Opus 5.5, effort high. Fresh. Read-only towards the worktree and the repo: change no file there, commit nothing, push nothing, write nothing to ClickUp.

**Why (Justin, 2026-12-13):** "I would like the agent, or multiple agents, to live-click through the live site if there is one and to double-check everything works and all." Each story's ACs are proven, and one agent per story clicks through its own pages; your job is the regression walk: every main page of the admin console, as an admin would use it, to catch anything the five stories broke together (a broken link or button, an error on screen or in the browser console, a 4xx/5xx, a page that no longer loads, wording that now contradicts a neighbouring page, layout that breaks at a narrow window).

## What you get
- **Approved plans** (skim for what changed): `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` for each of the five ids above.
- **Worktree (read only, for reading code if a page puzzles you):** `~/Leorna/sprint12-batch2`, head `2d69ad060a38e517f417ea4d40c88e8d0629e04a` (check it first; if it differs, stop).
- **Live server:** Justin's Sprint 12 server runs exactly this head (deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`).
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/whole-app-walk/`. Scratch `~/.cache/b2c-all/` (remove at the end).
- **Pages to walk:** the sign-in page signed out; the admin home; every page the admin home links to (about 20: setup, workspace, company sign-in, projects, packs, library, integrations, cloud providers, change history, updates, config drift, client versions, visibility, usage, usage patterns, costs, adoption, content usage, monthly report, third-party content), then one hop deeper from each (detail pages, tabs, filters, pagination, back links); Teams and one team's page; sign out. Record per page: status, console errors, failed requests, horizontal overflow at 420. Known already (do not re-report as new, but say if worse): Library sends a POST on open that gets 400 and shows "Name the pack." unprompted, and its table breaks words; Change history shows raw ids; Teams overflows at 420; /admin/cloud/<name>/provision shows a form for any provider name.

## Skills (say so in your first steps)
`leorna`, `playwright`, `webapp-testing`. Playwright notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, short TMPDIR).

## How
1. Wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (other agents take turns on the same server; keep each run short, under ~10 minutes, and release between runs).
2. Address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print or write it. Pipe every log through `~/.cache/s12-dep2/mask2.sh`.
3. Sign in only with the server's demo sign-in (the "Sign in as Dev Admin (demo)" button or `/dev/login?next=…`). At the end of every run press "Sign out securely" and check `/v1/session` answers 401.
4. Click like a user: start from the admin home, reach each page by its links (not only by typing addresses), open every link, tab and button on those pages that does not change anything, follow where it leads and come back; read the words as an admin would. Try the page at a normal width (1280) and a narrow one (420). Submit forms only with input the server will refuse (empty or wrong values) to see the error wording; never submit a form that would save, create, rename, remove or delete anything, never press Connect, Install, Assign, Remove, Delete or Test buttons that start something on the server or at a provider.
5. One masked picture per page and per state you report on (no address, tenant id, `tenant-…` handle, email, key, token or real id readable; no banner or label on the image). Look at every picture before keeping it.
6. **Server state you will find (facts, leave alone):** the setup quick start is done and Teams lists "S12 pack names check" (Backend starter pack as its default). Company sign-in settings are not saved. Scaleway is connected.
7. **Never:** delete or change anything in the cloud or on the server; `POST /install/delete` or `/install/domain/*`; touch the installer, the desktop client or their windows; open a browser on the Windows desktop; touch the shared DEV server or anyone else's; read Chrome profiles, `.dpapi` files, Credential Manager or tokens. Stop and report on anything that looks wrong; change nothing to make it look right.

Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report
`{verdict: "clean" | "issues", head, pages[{page, reached_by, clicked[], saw, picture, result: ok|issue}], ac_status[{story, seen_holding_live: true|false|not_seen, note}] (one per story: does its change look right where you passed it; observations only, not acceptance), findings[{severity P0-P3, page, what, steps, picture}], found_else[], skill_lessons[]}`. Severity as the pipeline uses it: P0/P1 security or broken normal work; P2 a bug a real admin would plausibly hit, or anything that breaks the story's ACs or the UI; P3 cosmetic.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or a one-line proposal for a check. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
