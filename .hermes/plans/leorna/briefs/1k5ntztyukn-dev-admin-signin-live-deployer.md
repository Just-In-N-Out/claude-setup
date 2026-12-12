# LIVE DEPLOYER brief: PR #168 head onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER. **Model:** Opus 5.5, effort high. Fresh agent. Write nothing to ClickUp, push nothing, edit no PR, change no story branch.

## Why

Justin (2026-12-12): "update main, start the server, start the client on this, and then run the first PR that we created. Run the test again, manually check it on the server and the client…, and get the agent to manually check it on the live server and the client". Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). The first PR is #168, Dev Admin sign-in (1k5ntztyukn). Its branch now has new main merged in: **head `2c5e68997b3922d41b613ee9f4f2755b30da8273`** (merge of `8034e88` + main `d54d2a935b32b0aec8fed90994288ffbc3fa9591`; gates and AC1–AC5 green in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/bring-main-2/SUMMARY.txt`; a fresh review runs in parallel with you). Deploy exactly that head onto his Sprint 12 server with the installer's resume mode, with **one** round of his installer clicks, so verifiers can check it live and through the client.

The server currently runs the older combined candidate `a556915` (main `4a3a8fd` + jobs 1–3). After this deploy it runs main `d54d2a9` + job 1 only: jobs 2 and 3's behaviour goes away on the server. That is expected; say so in your record.

## Read first

- Recipe (read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` ("Common start", "(a)", "Proven / untried"). Use route (a) with a plain `git archive` of `2c5e689` (no combined branch: deploy the PR head itself).
- The candidate deployer's brief for the full rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-candidate.md` (its "Deploy" steps 1–6 and "Never" apply, with "the candidate" = head `2c5e689`) and the rehearsal brief's "Never" (`sprint12-live-deployer-rehearsal.md`).
- Records `~/.hermes/plans/leorna/live/sprint12-deploys.md`, `sprint12-candidate.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`.

## Do

1. Check `git -C ~/Leorna/1k5ntztyukn-dev-admin-signin rev-parse HEAD` is `2c5e689…`; export with `git -C ~/Leorna/leorna-control-plane archive 2c5e68997b3922d41b613ee9f4f2755b30da8273 | tar -x -C /mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-2c5e689`. No gates needed (done on this head); don't rebuild a branch.
2. Free the installer as the candidate brief step 1 says (graceful `CloseMainWindow()` on the installer's own Chrome only; the installer may still sit on its done page from 2026-12-10).
3. Before-state (recipe's `~/.cache/s12-dep2/snap.sh before-ukn`) and job-1 behaviour probe (follow redirects: a visitor to `/admin` ends on `/login` with "Sign in to Leorna" and the demo notice, no session cookie; on the current candidate that already holds, so also probe one thing only new main has, read-only, e.g. a route from PRs #169–#186 that answers on `d54d2a9` but 404s on `a556915`; pick it from `git diff --stat 804389d d54d2a9 -- internal/web/handler.go` and prove it 404s now). Hashes, codes and yes/no only.
4. Start script `start-installer-ukn-2c5e689.ps1` (copy of the candidate script, `-WorkingDirectory` = `src-2c5e689`, `LEORNA_IMAGE_SOURCE=local`; same state, profile, log paths and installer exe). Back up `logs\deployment.log` first. Docker Desktop must be running (`needs-justin` "start Docker Desktop" if not).
5. Then report **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick your Sprint 12 project (fr-par) → Install Leorna." Keep a detached waiter (recipe's `watch.sh` pattern) polling the deploy log; you'll be resumed with SendMessage when Justin says he pressed install. Never pick a project or click in that window.
6. After the run: address same, `/readyz` 200, tenant-id hash same (data kept), keys reused or not (masked deploy log), the image-build line, the job-1 probe holds and the new-main probe now answers. If the run fails, don't retry with other settings: report masked log lines.
7. Receipt line in `sprint12-deploys.md`; update the recipe's "Proven / untried" (second local build: how long with a warm cache).

## Never

All "Never" items of both earlier deployer briefs. Never print the address, tenant id, workspace handle, emails, IPs or registry names (mask with `~/.cache/s12-dep2/mask2.sh`; print SHAs outside the mask pipe). Never sign in for Justin, click in the installer or client window, or close a Chrome that is not the installer's. Never touch the client (it's running, connected and signed in; leave it). Never delete anything in the cloud; never `POST /install/delete` or `/install/domain/*`.

Scratch `~/.cache/s12-dep3/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Waits inside your turn with bounded foreground loops (under 3 minutes each). You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, head, deploy{before, after, address_same, data_kept, new_keys, build_time, probes[{name, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file (the recipe and deploy records are your task): list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. An empty list is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
