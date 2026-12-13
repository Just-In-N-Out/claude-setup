# LIVE DEPLOYER brief: combined branch (small admin fixes 1k5ntztyukj+ukh+ukp, teardown leftovers 1k5ntztyx6q) onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER. **Model:** Opus 5.5, effort high. Fresh agent. Write nothing to ClickUp, push nothing, edit no PR, change no story branch.

## Why

Justin (2026-12-13): "combine them all into one main branch so that we just do the fix once … Run verifications for each and make sure you have separate agents working on them"; on 2026-12-12 he asked that each PR be checked by hand on the live server and through the client before it goes out. Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). The combined branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` (worktree `~/Leorna/sprint12-combined-ukj-x6q`) = main `9851218` (incl. #168 and #187) + both stories: **head `8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (gates and every agent-run AC green: `/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/combine-1/SUMMARY.txt`; two fresh reviewers run in parallel with you). Deploy exactly that head with the installer's resume mode, one round of Justin's installer clicks.

The server now runs `f69a1ab` (main `85adf08` + raw JSON errors = what `9851218` is). After this deploy it runs main `9851218` + both stories. Expected; say so in the record.

## Read first

- Recipe (read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` ("Common start", "(a)", "Proven / untried"). Use route (a) with a plain `git archive` of `8d014ca`. The previous deploy (2026-12-12, `f69a1ab`) is the closest example: its brief is `1k5ntztyukc-raw-json-errors-live-deployer.md`, its scripts in `~/.cache/s12-dep4/`.
- The candidate deployer's brief for the full rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-candidate.md` (its "Deploy" steps 1–6 and "Never" apply, with "the candidate" = head `8d014ca`) and the rehearsal brief's "Never" (`sprint12-live-deployer-rehearsal.md`).
- Records `~/.hermes/plans/leorna/live/sprint12-deploys.md`, `sprint12-candidate.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`.

## Do

1. Check `git -C ~/Leorna/sprint12-combined-ukj-x6q rev-parse HEAD` is `8d014ca…`; export with `git -C ~/Leorna/leorna-control-plane archive 8d014ca4c010f9cacb804ffa130bc95afc647cb5 | tar -x -C /mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-8d014ca` (mkdir first). No gates needed.
2. Free the installer: the previous run's installer (pid 29776 at the time) and its Chrome may still sit on the done page: run `close-installer-chrome.ps1` (graceful, installer's own Chrome only), then stop only that installer process by pid if it is still running.
3. Before-state (`snap.sh before-cmb`) and one behaviour probe per story that differs between `f69a1ab` and `8d014ca`, read-only or undone, no personal data. Small admin fixes: e.g. after the demo sign-in, the admin home and Workspace show the new Company sign-in link/tile after and not before (plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj/plan-approved.md`). Teardown leftovers: pick a read-only probe from its plan (`/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md`) if one is visible on the server or installer without deleting anything; if none is, say so (never start a delete or touch `/install/delete`). Sign out after. Hashes, codes and yes/no only.
4. Start script `start-installer-cmb-8d014ca.ps1` (copy of `start-installer-ukc-f69a1ab.ps1`, `-WorkingDirectory` = `src-8d014ca`). Back up `logs\deployment.log` first. **Start the deploy-log waiter at the same moment as the installer** (Justin clicked through within 12 s last time). Docker Desktop must be running.
5. Hand back **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick your Sprint 12 project (fr-par) → Install Leorna." You'll be resumed when he says he pressed Install; if the waiter shows the deploy already done, finish instead. Never pick a project or click in that window.
6. After the run: address same, `/readyz` 200, tenant-id hash same, keys reused or not (masked log), the image-build line, each story probe now gives the new answer. If the run fails, don't retry: report masked log lines.
7. Receipt line in `sprint12-deploys.md`; update the recipe's "Proven / untried" only if something new was learned.

## Never

All "Never" items of both earlier deployer briefs. Never print the address, tenant id, workspace handle, emails, IPs or registry names (mask with `~/.cache/s12-dep2/mask2.sh`; print SHAs outside the mask pipe). Never sign in for Justin, click in the installer or client window, or close a Chrome that is not the installer's. Never touch the client (it's running; leave it). Never delete anything in the cloud; never `POST /install/delete` or `/install/domain/*`.

Scratch `~/.cache/s12-dep5/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Waits inside your turn with bounded foreground loops (under 3 minutes each). You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, head, deploy{before, after, address_same, data_kept, new_keys, build_time, probes[{name, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file (the recipe and deploy records are your task): list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. An empty list is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
