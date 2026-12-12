# LIVE DEPLOYER brief: raw JSON error pages (1k5ntztyukc + 1k5ntztyn15) onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER. **Model:** Opus 5.5, effort high. Fresh agent. Write nothing to ClickUp, push nothing, edit no PR, change no story branch.

## Why

Justin (2026-12-12), after PR #168 (dev sign-in page) merged: "make next pr and lets do it" and "make sure branch is updated … merge and all"; earlier the same day he asked that each PR be checked by hand on the live server and through the client before it goes out. Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). This job's branch `feat/1k5ntztyukc-raw-json-errors` now has main `85adf0801437bf8554fe69abec4e9136ff3e6feb` merged in: **head `f69a1ab74571066fb4f0aeea6132283798e48f01`** (gates and AC1–AC9 green: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/bring-main-1/SUMMARY.txt`; a fresh review runs in parallel with you). Deploy exactly that head with the installer's resume mode, one round of Justin's installer clicks.

The server now runs `2c5e689` (main `d54d2a9` + dev sign-in, i.e. what `85adf08` is plus nothing else that matters). After this deploy it runs main `85adf08` + this job. Expected; say so in the record.

## Read first

- Recipe (read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` ("Common start", "(a)", "Proven / untried"). Use route (a) with a plain `git archive` of `f69a1ab` (no combined branch). The previous deploy (2026-12-12, `2c5e689`) is the closest example: its brief is `1k5ntztyukn-dev-admin-signin-live-deployer.md`, its scripts in `~/.cache/s12-dep3/`.
- The candidate deployer's brief for the full rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-candidate.md` (its "Deploy" steps 1–6 and "Never" apply, with "the candidate" = head `f69a1ab`) and the rehearsal brief's "Never" (`sprint12-live-deployer-rehearsal.md`).
- Records `~/.hermes/plans/leorna/live/sprint12-deploys.md`, `sprint12-candidate.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`.

## Do

1. Check `git -C ~/Leorna/1k5ntztyukc-raw-json-errors rev-parse HEAD` is `f69a1ab…`; export with `git -C ~/Leorna/leorna-control-plane archive f69a1ab74571066fb4f0aeea6132283798e48f01 | tar -x -C /mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-f69a1ab`. No gates needed.
2. Free the installer: the previous run's installer (pid 28456 at the time) and its Chrome may still sit on the done page: run `close-installer-chrome.ps1` (graceful, installer's own Chrome only), then stop only that installer process by pid if it is still running.
3. Before-state (`snap.sh before-ukc`) and a behaviour probe for this job that differs between `2c5e689` and `f69a1ab`, read-only or undone, no personal data: e.g. after the demo sign-in, a bad filter on Change history or a duplicate team name answers a raw JSON error before and an HTML page with the inline error after. Pick it from the plan's live checks (`/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/plan-approved.md`). Sign out after. Hashes, codes and yes/no only.
4. Start script `start-installer-ukc-f69a1ab.ps1` (copy of `start-installer-ukn-2c5e689.ps1`, `-WorkingDirectory` = `src-f69a1ab`). Back up `logs\deployment.log` first. **Start the deploy-log waiter at the same moment as the installer** (Justin clicked through within 12 s last time). Docker Desktop must be running.
5. Hand back **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick your Sprint 12 project (fr-par) → Install Leorna." You'll be resumed when he says he pressed Install; if the waiter shows the deploy already done, finish instead. Never pick a project or click in that window.
6. After the run: address same, `/readyz` 200, tenant-id hash same, keys reused or not (masked log), the image-build line, the job probe now gives the new answer. If the run fails, don't retry: report masked log lines.
7. Receipt line in `sprint12-deploys.md`; update the recipe's "Proven / untried" only if something new was learned.

## Never

All "Never" items of both earlier deployer briefs. Never print the address, tenant id, workspace handle, emails, IPs or registry names (mask with `~/.cache/s12-dep2/mask2.sh`; print SHAs outside the mask pipe). Never sign in for Justin, click in the installer or client window, or close a Chrome that is not the installer's. Never touch the client (it's running, connected and signed in; leave it). Never delete anything in the cloud; never `POST /install/delete` or `/install/domain/*`.

Scratch `~/.cache/s12-dep4/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Waits inside your turn with bounded foreground loops (under 3 minutes each). You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, head, deploy{before, after, address_same, data_kept, new_keys, build_time, probes[{name, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file (the recipe and deploy records are your task): list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. An empty list is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
