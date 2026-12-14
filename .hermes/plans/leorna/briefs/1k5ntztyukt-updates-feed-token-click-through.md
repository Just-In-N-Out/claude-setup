# LIVE CLICK-THROUGH brief: Bug: Updates cannot read the release feed and does not say which token is missing or what to do (ClickUp 1k5ntztyukt)

**Role:** live CLICK-THROUGH agent for Leorna story "1k5ntztyukt-updates-feed-token", Sprint 12 batch 3. **Model:** Opus 5.5, effort high. Fresh. Read-only towards the worktree and the repo: change no file there, commit nothing, push nothing, write nothing to ClickUp.

**Why (Justin, 2026-12-13):** "I would like the agent, or multiple agents, to live-click through the live site if there is one and to double-check everything works and all." The story's ACs are already proven by a verifier and a blind auditor with scripted checks; your job is different: use the story's pages on the live site the way an admin would, beyond the scripts, and catch what nobody scripted (a broken link or button, an error on screen, a page that reads wrong, a neighbouring page this story touched, wording that contradicts itself, layout that breaks at a narrow window).

## What you get
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukt/plan-approved.md` (read it for what the story changed and which pages; do not re-prove its ACs, explore around them).
- **Worktree (read only, for reading code if a page puzzles you):** `~/Leorna/sprint12-batch3`, head `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (check it first; if it differs, stop).
- **Live server:** Justin's Sprint 12 server runs exactly this head (deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`).
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukt/click-through/`. Scratch `~/.cache/b3c-ukt/` (remove at the end).
- **Pages to walk:** Updates (its no-token state on this server): read the box and paragraph, press Check now (it only reads the feed, allowed) and read the page again; follow its links; also look at Client versions' Client releases section, since both name the same token, and say whether the two read consistently to an admin.

## Skills (say so in your first steps)
`leorna`, `playwright`, `webapp-testing`. Playwright notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, short TMPDIR).

## How
1. Wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (other agents take turns on the same server; keep each run short, under ~10 minutes, and release between runs); bound the lock wait with `flock -w 600`, never with an outer `timeout`, and put the run's deadline inside the script with sign-out in `finally`).
2. Address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print or write it. Pipe every log through `~/.cache/s12-dep2/mask2.sh` plus an IPv6 rule that leaves hh:mm:ss times alone (mask2 has none; a failed node fetch prints the server's IPv6 address); before hand-back, grep your folder for the server's resolved IPv4 and IPv6 addresses without printing them.
3. Sign in only with the server's demo sign-in (the "Sign in as Dev Admin (demo)" button or `/dev/login?next=…`). At the end of every run press "Sign out securely" and check `/v1/session` answers 401.
4. Click like a user: start from the admin home, reach each page by its links (not only by typing addresses), open every link, tab and button on those pages that does not change anything, follow where it leads and come back; read the words as an admin would. Try the page at a normal width (1280) and a narrow one (420). Submit forms only with input the server will refuse (empty or wrong values) to see the error wording; never submit a form that would save, create, rename, remove or delete anything, never press Connect, Install, Assign, Remove, Delete or Test buttons that start something on the server or at a provider.
5. One masked picture per page and per state you report on (no address, tenant id, `tenant-…` handle, email, key, token or real id readable; no banner or label on the image). Look at every picture before keeping it.
6. **Server state you will find (facts, leave alone):** the setup quick start is done and Teams lists "S12 pack names check" (Backend starter pack as its default). Company sign-in settings are not saved. Scaleway is connected. Updates and Client versions' Client releases say the server has no `LEORNA_UPDATE_FEED_TOKEN` (known, Justin's decision pending; not a finding). A first sign-in after a quiet spell can take over 30 s: curl `/healthz` and retry once before calling it a finding.
7. **Never:** delete or change anything in the cloud or on the server; `POST /install/delete` or `/install/domain/*`; touch the installer, the desktop client or their windows; open a browser on the Windows desktop; touch the shared DEV server or anyone else's; read Chrome profiles, `.dpapi` files, Credential Manager or tokens. Stop and report on anything that looks wrong; change nothing to make it look right.

Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report
`{verdict: "clean" | "issues", head, pages[{page, reached_by, clicked[], saw, picture, result: ok|issue}], ac_status[{ac, seen_holding_live: true|false|not_seen, note}] (observations only, not acceptance), findings[{severity P0-P3, page, what, steps, picture}], found_else[], skill_lessons[]}`. Severity as the pipeline uses it: P0/P1 security or broken normal work; P2 a bug a real admin would plausibly hit, or anything that breaks the story's ACs or the UI; P3 cosmetic.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or a one-line proposal for a check. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
