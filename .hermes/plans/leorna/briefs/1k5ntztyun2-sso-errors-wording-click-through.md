# LIVE CLICK-THROUGH brief: Admins understand company sign-in errors and wording without guessing (ClickUp 1k5ntztyun2)

**Role:** live CLICK-THROUGH agent for Leorna story "1k5ntztyun2-sso-errors-wording", Sprint 12 batch 2. **Model:** Opus 5.5, effort high. Fresh. Read-only towards the worktree and the repo: change no file there, commit nothing, push nothing, write nothing to ClickUp.

**Why (Justin, 2026-12-13):** "I would like the agent, or multiple agents, to live-click through the live site if there is one and to double-check everything works and all." The story's ACs are already proven by a verifier and a blind auditor with scripted checks; your job is different: use the story's pages on the live site the way an admin would, beyond the scripts, and catch what nobody scripted (a broken link or button, an error on screen, a page that reads wrong, a neighbouring page this story touched, wording that contradicts itself, layout that breaks at a narrow window).

## What you get
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2/plan-approved.md` (read it for what the story changed and which pages; do not re-prove its ACs, explore around them).
- **Worktree (read only, for reading code if a page puzzles you):** `~/Leorna/sprint12-batch2`, head `2d69ad060a38e517f417ea4d40c88e8d0629e04a` (check it first; if it differs, stop).
- **Live server:** Justin's Sprint 12 server runs exactly this head (deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`).
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun2/click-through/`. Scratch `~/.cache/b2c-un2/` (remove at the end).
- **Pages to walk:** the company sign-in settings page (`/admin/sso`, reached from the admin home link): read every label, help line and example, submit the form only with wrong or empty values the server refuses (never with values it would save), check each error sentence sits under its field and the typed values come back, and follow every link on the page; the sign-in page (`/login`, signed out) to see it reads right with company sign-in not set up; and `/admin/sso/test` typed while signed in with nothing saved, to see where it leads. Company sign-in settings are not saved on this server: do not save any, and never press Test or Remove.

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
`{verdict: "clean" | "issues", head, pages[{page, reached_by, clicked[], saw, picture, result: ok|issue}], ac_status[{ac, seen_holding_live: true|false|not_seen, note}] (observations only, not acceptance), findings[{severity P0-P3, page, what, steps, picture}], found_else[], skill_lessons[]}`. Severity as the pipeline uses it: P0/P1 security or broken normal work; P2 a bug a real admin would plausibly hit, or anything that breaks the story's ACs or the UI; P3 cosmetic.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or a one-line proposal for a check. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
