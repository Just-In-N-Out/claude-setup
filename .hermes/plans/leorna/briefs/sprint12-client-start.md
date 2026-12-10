# CLIENT STARTER brief: Leorna desktop client on Windows, pointed at Justin's Sprint 12 server

**Role:** operator (no story code). **Model:** Opus 5.5, effort high. Fresh agent. Change no repo code, commit nothing, push nothing, write nothing to ClickUp.

**Justin asked** (2026-12-10): restart the client (he turned it off), and picked "Client on Sprint 12": build the Leorna desktop client from current `main`, start it on Windows in its own scratch profile, pointed at his Sprint 12 server (already up: `/healthz` and `/readyz` 200). His real `~/.claude`, `~/.codex`, `%USERPROFILE%` tool folders must not be touched.

## Read first

- Skills: `leorna`, `engineering-best-practices`, `git-commit-rules`.
- Notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`: `MEMORY.md`, `leorna-workflow.md`, `own-control-plane-install.md` (client sign-in on a dev-mode server: `/client/login` → `/dev/login`), `live-server-testing.md`.
- The 12 Nov demo's client start, as a pattern: `~/.hermes/cache/scratch/leorna-demo-2026-11-12-tG7adr/start-demo.ps1` (its `-ClientOnly` part: scratch `USERPROFILE`/`APPDATA`/`LOCALAPPDATA`/`CODEX_HOME`/`CLAUDE_CONFIG_DIR`, hash check, Start-Process). **Never run that script itself** (its other half starts an old installer that makes a cloud install); copy the pattern into a new script.
- `~/Leorna/leorna-client/AGENTS.md` and README for how the Windows exe is built and how it is told which server to use.

## Do

1. Client repo `~/Leorna/leorna-client`: fetch `main` read-only (HTTPS through gh, as the `leorna` skill step 7.1 says, URL written out). If the main checkout is on `main` with no tracked changes, `git merge --ff-only origin/main`; otherwise build from a `git archive` of `origin/main`. Record the SHA.
2. Build the Windows client exe from that SHA (the repo's own build route; memory notes say which works on this desktop). Put it in `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\client\bin\leorna-client.exe`, record its SHA-256 in `~/.hermes/plans/leorna/live/sprint12-client.md`.
3. Write `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\start-client.ps1` (a new file): scratch profile under `...\Leorna-S12-20261209\client\profile` (and its own `roaming`, `local`, `.claude`, `.codex`, `.agents`, `.cursor`), the server address read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) at run time or passed in the way the client expects, **never printed** or written into any log you cite; hash check; Start-Process; logs to `...\client\logs\`. Also a double-click `start-client.cmd` beside it, so Justin can restart it himself next time.
4. Start it. Check the process runs and its window is up (tasklist, the client's own log). Do not sign in for Justin and do not click in its window: if the app needs a sign-in, report `needs-justin` with the one-line action ("in the Leorna app click Sign in; the browser opens your Sprint 12 server's demo sign-in").
5. Never: run the installer, touch the Sprint 12 server's data, delete anything in the cloud, touch the shared DEV server or anyone else's, read the installer's Chrome profile or `.dpapi` files, write to Justin's real tool homes.

Scratch `~/.cache/s12-client/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{status: running|needs-justin|stopped, client{main_sha, exe_sha256, path, pid}, how_to_restart, files_written[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
