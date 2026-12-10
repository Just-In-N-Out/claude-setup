# AC AUDITOR brief (blind): Admin forms show errors on the page, not raw JSON (also covers card 1k5ntztyn15) (ClickUp 1k5ntztyukc)

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyukc-raw-json-errors". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these, and your own folder:
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/plan-approved.md` (read it whole; its AC lines, Verify lines and live-check section are what you prove).
- **Worktree:** `~/Leorna/1k5ntztyukc-raw-json-errors`; **head** `8bd45c6a197b2642db449d1a5cde8134c660a246` (check HEAD first; if it differs, stop); **base** `4a3a8fdb41ea89d21a16944c8766b3694141d70a`.
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/auditor/` (every receipt you cite lives here).
- The plan's live script is `~/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs` (you may open that one file and its `.v1.mjs.txt` copy; read its header; it needs `CHECK_DRIVER_MODULES`). It never signs out: run a copy in your folder with one added step that presses the console's "Sign out securely" at the end, and keep the diff as a receipt.
**Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/` (no builder, reviewer, fixer or verifier folder or report, no follow-ups, no hand-back). Prove every AC yourself.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Read `~/.claude/skills/leorna/references/gates.md` before writing a gate script.

## What to do

1. Gates on head: `make check` with Postgres really running (your own disposable container `aud-ukc`, random password, database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`).
2. For **every AC the plan names**: its named test by exact anchored name on head and on base with head's test file(s) copied in, logs with `HEAD=` first and `EXIT=` last; an AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"` only if your own reading agrees. Judge whether the test really proves the AC's words; kill at least one deliberate break per guard (mutation runs under `MemoryMax=4G`; exit≠0 with no FAIL line is INVALID, not survived).
3. **Live, on Justin's Sprint 12 server** (Justin chose a full live pass: `~/.hermes/plans/leorna/live/sprint12-justin-live-redo.json`). The server runs the combined candidate `test/sprint12-live` head `a55691537cd006c4b9d7d814127637b54f4d3e14` (check `8bd45c6a197b2642db449d1a5cde8134c660a246` is its ancestor); deploy record `~/.hermes/plans/leorna/live/sprint12-candidate.md`. Run every live check the plan names, yourself, with your own masked live screenshots (no address, tenant id, `tenant-…` handle, email, key, token or real ID readable; no banner; look at each). Undo what the plan says to undo.
   - Wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (other agents use the server too).
   - Address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print or write it. Mask logs with `~/.cache/s12-dep2/mask2.sh`. Sign in only with the server's demo sign-in (`/dev/login?next=…` or the "Sign in as Dev Admin (demo)" button); sign out at the end.
   - Playwright notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, short TMPDIR).
   - Never: delete anything in the cloud; `POST /install/delete` or `/install/domain/*`; touch the installer or its window; touch the shared DEV server or anyone else's; read the installer's Chrome profile or `.dpapi` files. A failing live check is a finding with masked evidence; change nothing to make it pass.
4. An AC tagged `(live)` for Justin only: `"accepted": false, "not_run": "live: <why>"`.
5. Write `auditor/ac.json` in ac-check's format (head = `8bd45c6a197b2642db449d1a5cde8134c660a246`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/s12-ukca/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json, plus live_screenshot…], gates, mutants, live{run, checks[]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
