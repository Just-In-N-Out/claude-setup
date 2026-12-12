# CLIENT STARTER brief: Leorna desktop client on Windows, pointed at Justin's Sprint 12 server

**Role:** operator (no story code). **Model:** Opus 5.5, effort high. Fresh agent. Change no repo code, commit nothing, push nothing, write nothing to ClickUp.

**Justin asked** (2026-12-12): "update main, start the server, start the client on this, and then run the first PR". Rebuild the Leorna desktop client from the new client `main` and start it on Windows in its scratch profile, pointed at his Sprint 12 server (up: `/healthz` and `/readyz` 200). **A previous start exists (2026-12-10):** `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\start-client.ps1` + `start-client.cmd`, exe in `client\bin\` (old SHA-256 `122697ac…` from main `004242c`), record `~/.hermes/plans/leorna/live/sprint12-client.md`, build lesson in `leorna-control-plane-workflow.md` (Zig cross-build needs `-extldflags=-Wl,--subsystem,windows`). Reuse that script; update only the exe and its expected hash (keep the old exe as `leorna-client-004242c.exe`). The client is not running now. Agents may later drive this client to check PR #168 (dev-mode sign-in on the server); keep the scratch profile as it is. His real `~/.claude`, `~/.codex`, `%USERPROFILE%` tool folders must not be touched.

## Read first

- Skills: `leorna`, `engineering-best-practices`, `git-commit-rules`.
- Notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`: `MEMORY.md`, `leorna-workflow.md`, `own-control-plane-install.md` (client sign-in on a dev-mode server: `/client/login` → `/dev/login`), `live-server-testing.md`.
- The 12 Nov demo's client start, as a pattern: `~/.hermes/cache/scratch/leorna-demo-2026-11-12-tG7adr/start-demo.ps1` (its `-ClientOnly` part: scratch `USERPROFILE`/`APPDATA`/`LOCALAPPDATA`/`CODEX_HOME`/`CLAUDE_CONFIG_DIR`, hash check, Start-Process). **Never run that script itself** (its other half starts an old installer that makes a cloud install); copy the pattern into a new script.
- `~/Leorna/leorna-client/AGENTS.md` and README for how the Windows exe is built and how it is told which server to use.

## Do

1. Client repo `~/Leorna/leorna-client`: local `main` was fast-forwarded to `6e52b8c180102e2bf0010f83a8be2c377e316dc5` (check it equals GitHub main; if main moved, fast-forward again). Build from a `git archive` of that SHA. Record it.
2. Build the Windows client exe from that SHA (the repo's own build route; memory notes say which works on this desktop). Put it in `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\client\bin\leorna-client.exe`, record its SHA-256 in `~/.hermes/plans/leorna/live/sprint12-client.md`.
3. Update the existing `start-client.ps1` (only exe hash/paths if needed); it has: scratch profile under `...\Leorna-S12-20261209\client\profile` (and its own `roaming`, `local`, `.claude`, `.codex`, `.agents`, `.cursor`), the server address read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) at run time or passed in the way the client expects, **never printed** or written into any log you cite; hash check; Start-Process; logs to `...\client\logs\`. Also a double-click `start-client.cmd` beside it, so Justin can restart it himself next time.
4. Start it. Check the process runs and its window is up (tasklist, the client's own log). Do not sign in for Justin and do not click in its window: if the app needs a sign-in, report `needs-justin` with the one-line action ("in the Leorna app click Sign in; the browser opens your Sprint 12 server's demo sign-in").
5. Never: run the installer, touch the Sprint 12 server's data, delete anything in the cloud, touch the shared DEV server or anyone else's, read the installer's Chrome profile or `.dpapi` files, write to Justin's real tool homes.

Scratch `~/.cache/s12-client2/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{status: running|needs-justin|stopped, client{main_sha, exe_sha256, path, pid}, how_to_restart, files_written[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
