# LIVE DEPLOYER brief: combined candidate onto Justin's Sprint 12 server

**Role:** LIVE DEPLOYER (candidate). **Model:** Opus 5.5, effort high. Fresh agent. You write nothing to ClickUp, push nothing, open no PR, and change no story branch.

## Why

Justin approved four Sprint 12 plans (2026-12-09) and then chose a **full live pass** (`~/.hermes/plans/leorna/live/sprint12-justin-live-redo.json`): deploy the three reviewed server fixes together onto his own Sprint 12 server with the installer's resume mode, with **one** round of his installer clicks. The main-image rehearsal is dropped: this run is both the first resume and the candidate deploy, so prove the route on it.

## Read first

- Recipe (written by the previous deployer, read whole): `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`, section "Common start", "(a) Combined candidate, built locally", "Proven / untried".
- The previous brief, for facts and rules: `~/.hermes/plans/leorna/briefs/sprint12-live-deployer-rehearsal.md` (its "Known facts" and "Never" apply to you in full).
- Install record `~/.hermes/plans/leorna/live/sprint12-install.md`; notes `own-control-plane-install.md`, `live-server-testing.md`, `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`.
- Skills: `leorna`, `engineering-best-practices`, `git-commit-rules`.

## The candidate

Control plane repo `~/Leorna/leorna-control-plane`. Local-only branch `test/sprint12-live` from `origin/main` (fetch read-only first; record the SHA; it was `4a3a8fdb41ea89d21a16944c8766b3694141d70a`), then `git merge --no-ff` of these reviewed heads, in this order:
1. `3156a5ba352537148bf757a92fcab29c55f8502a` (feat/1k5ntztyukn-dev-admin-signin)
2. `8bd45c6a197b2642db449d1a5cde8134c660a246` (feat/1k5ntztyukc-raw-json-errors)
3. `f76b40d2d8f04125cb881479724086f0b9de7b1e` (feat/1k5ntztyukj-admin-small-fixes)

Do it in your own worktree (`git worktree add ~/.cache/s12-dep2/wt -b test/sprint12-live origin/main`), never in the main checkout's working tree. Job 2 and job 3 are known to conflict in text only in `internal/web/workspace_view.go` (both add a field to the page-data struct and both edit the one-line template): **keep both sides' meaning**, nothing else. Commit merges with git's own identity (no `-c user.*`, no `--author`, no AI lines). Then on the branch: `make check` with your own Postgres container (`dep2-pg`, random password, free port; removed after; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`), and every AC test of the three jobs by anchored name (each plan at `~/.hermes/plans/leorna/evidence/<id>/plan-approved.md` names them). If a merge needs more than that text resolution, or any gate or AC test fails, **stop before deploying** and report `status: stopped` with the failing output. Record the branch head and the resolution diff (`git show --remerge-diff` or `git diff` of the merge) in `~/.hermes/plans/leorna/live/sprint12-candidate.md`. Never push it; no upstream.

## Deploy

1. **Free the installer.** A waiting script from the previous deployer may still be running (`started-resume.json` state `waiting-for-old-window-to-close`): stop only a `powershell.exe` whose command line runs `start-installer-resume.ps1` from the Sprint 12 folder. The old installer's **Chrome window is still open** and blocks the profile: find `chrome.exe` processes whose command line contains `Leorna-S12-20261209\installer\chrome-profile` (read command lines with `Get-CimInstance Win32_Process`; that is not reading the profile), and close them **gracefully** (`CloseMainWindow()` on the top window, wait 10 s); never touch any other Chrome. If they do not close, report `needs-justin` ("close the Leorna installer Chrome window").
2. Record the server's state before (recipe's snap: `/healthz` status and commit, `/readyz`, `/.well-known/leorna`, tenant-id hash, address hash), and for each job one **behaviour probe** whose answer differs between main and the candidate (from each plan's live checks; read-only, or a change you undo, never visible personal data). Hashes and yes/no only.
3. Export the branch to `/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-<sha7>` and start the installer as the recipe's (a) says (copied script `start-installer-candidate-<sha7>.ps1`, `LEORNA_IMAGE_SOURCE=local`, same state, profile and log paths, the same `bin\` installer exe). **Back up `logs\deployment.log` first** (every start wipes it). Docker Desktop must be running; if it is not, report `needs-justin` ("start Docker Desktop").
4. Then report **`status: needs-justin`** with exactly: "In the new Leorna installer window click Access Leorna → Scaleway → (sign in only if asked) → pick **tonight's Sprint 12 project** (fr-par) → Install Leorna." and keep a waiting script polling for the deploy (foreground polls under 3 minutes each). The main session relays it and resumes you with SendMessage when Justin says he pressed install. If the window shows a project picker with a project that is not tonight's, the action stays his; never pick.
5. After the run: address same, `/readyz` 200, tenant-id hash same (data kept), no new deploy key (deploy log, masked), the deploy log's image-build line, and each job's behaviour probe now gives the new answer. If the run fails, do not retry with other settings: report with the masked log lines.
6. Receipt line in `~/.hermes/plans/leorna/live/sprint12-deploys.md`, and update the recipe's "Proven / untried".

## Never

Everything in the rehearsal brief's "Never" section. Plus: never deploy anything but `test/sprint12-live`; never print the address, tenant id, workspace handle, emails, IPs or registry names; never sign in for Justin or click in the installer window; never close a Chrome that is not the installer's.

## Scratch, desktop

`~/.cache/s12-dep2/` (remove your worktree with `git worktree remove --force` at the end, keep the branch). Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report

`{status: deployed|needs-justin|stopped, candidate{branch, head, main_sha, merged[], resolution}, gates{log, exit}, ac_tests{log, exit}, deploy{before, after, address_same, data_kept, new_keys, probes[{job, before, after}]}, files[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file (the recipe and deploy records are your task): list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
