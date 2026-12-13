# LIVE DEPLOYER brief: Sprint 12 batch-2 combined branch (five stories) onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER. **Model:** Opus 5.5, effort high. Fresh agent. Write nothing to ClickUp, push nothing, edit no PR, change no story branch.

## Why

Justin (2026-12-13): "go build them the 5 new stories but wait for the two pr to merge after they merge you will combine those 5 new stories into one and run tests for each and all"; he also wants agents to click through the live site after the deploy and double-check everything works. Record: `~/.hermes/plans/leorna/batch2/justin.json`. The combined branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish` (worktree `~/Leorna/sprint12-batch2`) = main `40cc7be` (PR #188 merged) + five stories (company sign-in errors 1k5ntztyun2, workspace rename conflict 1k5ntztyuny, setup pack names 1k5ntztyunw, Cloud providers connected 1k5ntztyukv, admin plain words 1k5ntztyuna) + one test-only fix: **head `2d69ad060a38e517f417ea4d40c88e8d0629e04a`**. Every story's review is clean on this head (`/home/justin/.hermes/plans/leorna/evidence/<id>/review-2/review.json`); gates green on the combine (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/SUMMARY.txt`). Deploy exactly that head with the installer's resume mode, one round of Justin's installer clicks.

The server now runs `8d014ca` (deployed 2026-12-13T17:01Z, = what main `40cc7be` holds in code). After this deploy it runs main + the five stories. Expected; say so in the record.

## Read first

- Recipe (read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` ("Common start", "(a)", "Proven / untried"). Use route (a) with a plain `git archive` of `2d69ad0`. The previous deploy (2026-12-13, `8d014ca`) is the closest example: its brief is `sprint12-combined-ukj-x6q-live-deployer.md`, its record in `sprint12-deploys.md`. Route (a) runs the prebuilt `bin\\` installer: fine here, none of these five stories changes installer code.
- The candidate deployer's brief for the full rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-candidate.md` (its "Deploy" steps 1–6 and "Never" apply, with "the candidate" = head `2d69ad0`) and the rehearsal brief's "Never" (`sprint12-live-deployer-rehearsal.md`).
- Records `~/.hermes/plans/leorna/live/sprint12-deploys.md`, `sprint12-candidate.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`.

## Do

1. Check `git -C ~/Leorna/sprint12-batch2 rev-parse HEAD` is `2d69ad0…`; export with `git -C ~/Leorna/leorna-control-plane archive 2d69ad060a38e517f417ea4d40c88e8d0629e04a | tar -x -C /mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-2d69ad0` (mkdir first). No gates needed.
2. Free the installer: the previous run's installer (pid 4692 at the time; a WSL restart since does not stop Windows processes) and its Chrome may still sit on the done page: run `close-installer-chrome.ps1` (graceful, installer's own Chrome only), then stop only that installer process by pid if it is still running.
3. Before-state (`snap.sh before-b2`) and one read-only behaviour probe per story that differs between `8d014ca` and `2d69ad0`, after the demo sign-in, no personal data, nothing saved: company sign-in page shows the "Test company sign-in" link / "Remove" wording (plan `…/evidence/1k5ntztyun2/plan-approved.md`); the Workspace page's rename form carries the new hidden name mark (1k5ntztyuny); the setup page names the base pack (1k5ntztyunw); Cloud providers shows Scaleway connected (1k5ntztyukv); the admin home has no "tenant" wording (1k5ntztyuna). Before = old answer, after = new. Sign out after. Hashes, codes and yes/no only.
4. Start script `start-installer-b2-2d69ad0.ps1` (copy of `start-installer-cmb-8d014ca.ps1`, `-WorkingDirectory` = `src-2d69ad0`). Back up `logs\deployment.log` first. **Start the deploy-log waiter at the same moment as the installer.** Docker Desktop is running.
5. Hand back **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick your Sprint 12 project (fr-par) → Install Leorna." You'll be resumed when he says he pressed Install; if the waiter shows the deploy already done, finish instead. Never pick a project or click in that window.
6. After the run: address same, `/readyz` 200, tenant-id hash same, keys reused or not (masked log), the image-build line, each story probe now gives the new answer. If the run fails, don't retry: report masked log lines.
7. Receipt line in `sprint12-deploys.md`; update the recipe's "Proven / untried" only if something new was learned.

## Never

All "Never" items of both earlier deployer briefs. Never print the address, tenant id, workspace handle, emails, IPs or registry names (mask with `~/.cache/s12-dep2/mask2.sh`; print SHAs outside the mask pipe). Never sign in for Justin, click in the installer or client window, or close a Chrome that is not the installer's. Never touch the client (it's running; leave it). Never delete anything in the cloud; never `POST /install/delete` or `/install/domain/*`.

Scratch `~/.cache/s12-dep6/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Waits inside your turn with bounded foreground loops (under ~130 s each). You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, head, deploy{before, after, address_same, data_kept, new_keys, build_time, probes[{name, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file (the recipe and deploy records are your task): list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. An empty list is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
