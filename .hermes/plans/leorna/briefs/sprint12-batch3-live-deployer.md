# LIVE DEPLOYER brief: Sprint 12 batch-3 combined branch (six stories) onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER. **Model:** Opus 5.5, effort high. Fresh agent. Write nothing to ClickUp, push nothing, edit no PR, change no story branch.

## Why

Justin (2026-12-13/14): build the admin console stories one agent each, "you put it on separate branches, then you combine together and then you run the exact same steps" as batch 2 (deploy, live checks per story, click-throughs, PR). Record: `~/.hermes/plans/leorna/batch3/justin.json`. The combined branch `feat/1k5ntztyunh-sprint12-batch3-admin-console` (worktree `~/Leorna/sprint12-batch3`) = GitHub main `4bf878b` (PR #191) + six stories (Continue setup findable 1k5ntztyn18, admin home pages grouped 1k5ntztyunh, database paths compare 1k5ntztyn19, client versions one-click 1k5ntztyun5, Updates feed token 1k5ntztyukt, change history 1k5ntztyn1a) + one lint fix and two review fixes: **head `b348ebc9f23672e9ba7307bb4e5ddc181878d453`**. Every story's review is clean on this head (`/home/justin/.hermes/plans/leorna/evidence/<id>/review-2/review.json`); gates green on this head (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/fix-1/gates/SUMMARY.txt`). Deploy exactly that head with the installer's resume mode, one round of Justin's installer clicks.

The server now runs `2d69ad0` (batch 2, deployed 2026-12-13T22:54Z; same code as main `4bf878b` apart from `delivery/stories.json`). After this deploy it runs main + the six stories. Expected; say so in the record.

## Read first

- Recipe (read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` ("Common start", "(a)", "Proven / untried"). Use route (a) with a plain `git archive` of `b348ebc`. The previous deploy (2026-12-13, `2d69ad0`) is the closest example: its brief is `sprint12-batch2-live-deployer.md`, its record in `sprint12-deploys.md`. Route (a) runs the prebuilt `bin\\` installer: fine here: none of these six stories changes installer code (check `git diff --name-only 4bf878b b348ebc9f23672e9ba7307bb4e5ddc181878d453` has no installer/launcher path; if it does, stop and report).
- The candidate deployer's brief for the full rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-candidate.md` (its "Deploy" steps 1–6 and "Never" apply, with "the candidate" = head `b348ebc`) and the rehearsal brief's "Never" (`sprint12-live-deployer-rehearsal.md`).
- Records `~/.hermes/plans/leorna/live/sprint12-deploys.md`, `sprint12-candidate.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`.

## Do

1. Check `git -C ~/Leorna/sprint12-batch3 rev-parse HEAD` is `b348ebc…`; export with `git -C ~/Leorna/leorna-control-plane archive b348ebc9f23672e9ba7307bb4e5ddc181878d453 | tar -x -C /mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-b348ebc` (mkdir first). No gates needed.
2. Free the installer: the previous run's installer (pid 4692 at the time; a WSL restart since does not stop Windows processes) and its Chrome may still sit on the done page: run `close-installer-chrome.ps1` (graceful, installer's own Chrome only), then stop only that installer process by pid if it is still running.
3. Before-state (`snap.sh before-b3`) and one read-only behaviour probe per story that differs between `2d69ad0` and `b348ebc` (take each from that story's plan, `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md`, live-check section), after the demo sign-in, no personal data, nothing saved, nothing pressed that changes state: the admin home has the grouped Pages box (1k5ntztyunh); the admin home's setup box state (1k5ntztyn18; setup is finished on this server, so expect the finished home unchanged); the setup page's step 2 (1k5ntztyn19; done on this server, so expect no visible change, say so); Client versions has a Client releases section (1k5ntztyun5); Updates names `LEORNA_UPDATE_FEED_TOKEN` when the feed can't be read (1k5ntztyukt; read the page, don't press Check now); Change history offers the people/objects filter and plain-word rows (1k5ntztyn1a). Before = old answer, after = new. Sign out after. Hashes, codes and yes/no only.
4. Start script `start-installer-b3-b348ebc.ps1` (copy of `start-installer-b2-2d69ad0.ps1`, `-WorkingDirectory` = `src-b348ebc`). Back up `logs\deployment.log` first. **Start the deploy-log waiter at the same moment as the installer.** Docker Desktop is running.
5. Hand back **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick your Sprint 12 project (fr-par) → Install Leorna." You'll be resumed when he says he pressed Install; if the waiter shows the deploy already done, finish instead. Never pick a project or click in that window.
6. After the run: address same, `/readyz` 200, tenant-id hash same, keys reused or not (masked log), the image-build line, each story probe now gives the new answer. If the run fails, don't retry: report masked log lines.
7. Receipt line in `sprint12-deploys.md`; update the recipe's "Proven / untried" only if something new was learned.

## Never

All "Never" items of both earlier deployer briefs. Never print the address, tenant id, workspace handle, emails, IPs or registry names (mask with `~/.cache/s12-dep2/mask2.sh`; print SHAs outside the mask pipe). Never sign in for Justin, click in the installer or client window, or close a Chrome that is not the installer's. Never touch the client (it's running; leave it). Never delete anything in the cloud; never `POST /install/delete` or `/install/domain/*`.

Scratch `~/.cache/s12-dep7/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Waits inside your turn with bounded foreground loops (under ~130 s each). You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, head, deploy{before, after, address_same, data_kept, new_keys, build_time, probes[{name, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file (the recipe and deploy records are your task): list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. An empty list is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
