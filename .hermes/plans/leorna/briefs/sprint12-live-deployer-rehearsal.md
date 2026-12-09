# LIVE DEPLOYER brief: rehearsal of the redeploy route on Justin's Sprint 12 server

**Role:** LIVE DEPLOYER (rehearsal). **Model:** Opus 5.5, effort high. Fresh agent. You change no repo, commit nothing, push nothing, write nothing to ClickUp.

## Why

Justin approved ("go", 2026-12-09) four Sprint 12 plans whose live checks need reviewed branch builds deployed onto **his own Sprint 12 live server**. The approved route: one combined local-only build of the reviewed heads, redeployed with the installer's **resume mode** (keeps the address and the data), **rehearsed first with main's own image**. This is that rehearsal: redeploy the image the server already runs and prove the route works, so later deploys are routine. Records: `~/.hermes/plans/leorna/evidence/<job>/justin-go.json`, any of the four.

## Known facts

- Server: installed 2026-12-09 21:27–21:34Z by the Windows installer built from control plane main `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (SHA-256 `ed6fc0dae02d0d0550171199246a6c1844962d6836747db0fbe8c33a76124c83`), prebuilt image `ghcr.io/leornaai/control-plane:4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Record: `~/.hermes/plans/leorna/live/sprint12-install.md`. The deployment log said `install state saved for resume: …\Leorna-S12-20261209\installer\install-state.dpapi`.
- Windows folder `C:\Users\Admin\AppData\Local\Leorna-S12-20261209` (= `/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209`): `bin\leorna-installer.exe`, `installer\` (state, Chrome profile), `logs\`, and `start-installer.ps1` (how the install was started from Ubuntu with `powershell.exe`; copy it to a new name for the resume start, never edit it in place). An installer started for the install may still be running (pid 28448 at 21:25:48Z): check with `tasklist.exe` and say what you find; stop only a `leorna-installer.exe` whose path is that `bin\` file, by pid, and only if it would block the resume.
- Resume mode, from code on `4a3a8fd` (read it yourself, `cmd/launcher/main.go` ~339-348 and ~426-470, `internal/installer/orchestrator/steps.go` ~122-125, `internal/installer/savedstate/`, `internal/installer/image/image.go`): `LEORNA_RESUME=1` redeploys the control plane against the databases the full install provisioned, from the DPAPI-sealed state (Windows only). No resume run is recorded anywhere yet: this is the first. A locally built image reports commit `unknown` on `/healthz`; a prebuilt per-commit image reports its commit.
- Address: only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600). Read it into a variable; **never print it**, never put it in a log, picture, report or file other than that one.

## What to do

1. Read the code above and the notes `own-control-plane-install.md` and `live-server-testing.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (newest status lines). Work out exactly what a resume run does: which env settings, whether it needs the Scaleway sign-in in the installer's own browser window, which cloud objects it creates or changes (new API keys? a new container revision?), whether it can change the address.
2. Record the server's state read-only before: `/healthz` (status, commit), `/readyz`, and one data marker you can read without signing in or with the dev sign-in (for example the workspace name on the admin home; never picture it). Do not create or change anything on the server.
3. Start the installer in resume mode with the **same** `LEORNA_INSTALL_STATE`, `LEORNA_CHROME_PROFILE` and `LEORNA_DEPLOY_LOG` paths, `LEORNA_IMAGE_SOURCE=prebuilt`, `LEORNA_PREBUILT_IMAGE=ghcr.io/leornaai/control-plane:4a3a8fdb41ea89d21a16944c8766b3694141d70a` (the same image: nothing should change but a redeploy). Use a start script copied under a new name, Start-Process, no waiting, output to new log files.
4. **If the run needs Justin** (the Scaleway sign-in in the installer's window, or a click only the window takes): stop there and report `status: needs-justin` with the exact one-line action he must take and what you will check after. The main session relays it and resumes you with SendMessage. Never sign in for him, never read the Chrome profile or `.dpapi` files, never click in the installer's own window, never pick a project.
5. After the run: the address is unchanged (compare inside a script; print only "same"/"changed"), `/healthz` ok with commit `4a3a8fd…`, `/readyz` 200, the data marker unchanged. Read the deployment log's new lines (mask addresses, ids and IPs before anything reaches your report).
6. Write one receipt line per run to `~/.hermes/plans/leorna/live/sprint12-deploys.md` (create it): time, mode (rehearsal), image, result, address same/changed, data kept yes/no, new cloud objects (kinds and counts only), log file names. No address, id or token.
7. Write the **recipe** for the real deploys to `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`: exact env settings and commands for (a) a combined candidate built locally (`LEORNA_IMAGE_SOURCE=local` from a local-only branch `test/sprint12-live` = main + reviewed heads, never pushed; how the build gets its source; whether Docker on Windows or WSL is needed; how to prove the candidate by behaviour since `/healthz` says `unknown`), and (b) back to main's prebuilt image. Say what you proved and what is still untried.

## Never

Delete anything in the cloud or on the server (Justin clicks every delete); send `POST /install/delete` or any `/install/domain/*` request; touch the shared team DEV server or anyone else's server or project; print or store tokens, keys or the address; read the installer's Chrome profile or `.dpapi` files; push, PR or write to ClickUp; run the teardown job's new installer (`bin-x6q\`) for anything.

## Scratch, desktop

Your own folder `~/.cache/s12-dep/`. Windows desktop memory: a command that dies with SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Long waits: foreground polls under 3 minutes. You cannot start other agents.

## Report

`{status: deployed|needs-justin|failed, what_ran, resume_proven, address_same, data_kept, healthz_commit, new_cloud_objects, receipt_path, recipe_path, needs_from_justin, found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
