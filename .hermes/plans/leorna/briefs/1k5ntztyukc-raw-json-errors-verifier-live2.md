# VERIFIER brief: Admin forms show errors on the page, not raw JSON (also covers card 1k5ntztyn15) (ClickUp 1k5ntztyukc)

**Role:** VERIFIER for Leorna job "1k5ntztyukc-raw-json-errors". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/verifier/`.

- Worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, branch `feat/1k5ntztyukc-raw-json-errors`, **head `f69a1ab74571066fb4f0aeea6132283798e48f01`**, base `85adf0801437bf8554fe69abec4e9136ff3e6feb`. Check HEAD first; if it differs, stop.
- **Why again (Justin, 2026-12-12): he asked that each PR be checked by hand on the live server and through the client before it goes out, and for the next PR with the branch updated. Main `85adf0801437bf8554fe69abec4e9136ff3e6feb` (incl. #168, the dev-mode sign-in page: sign in via the demo button or `/dev/login?next=…`) was merged into this branch with one hand-resolved conflict in `internal/web/audit.go` (head `f69a1ab74571066fb4f0aeea6132283798e48f01`, review round 3), and that head is now deployed. Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`.** Earlier verifier/auditor folders were moved to `verifier-8bd45c6/`, `auditor-8bd45c6/` (compare only, never cite as yours).
- Approved plan (read it whole, including its live-check section): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/plan-approved.md`; Justin's "go" with every ⭐ answer: `justin-go.json` beside it. The review loop is done (latest `review-<n>/referee.txt`: MOVE ON at this head). Follow-ups: `follow-ups.md`.
- You never saw the build. You may read earlier roles' evidence to compare, but every receipt you cite must be your own run, in your own folder.
- Known: AC9 rightly passes on base (the JSON API must not change): use `base_exempt`. The live script is `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs` (needs `CHECK_DRIVER_MODULES`; read its header); it creates only objects named `s12-ukc-…` and removes them.
## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## Local checks

1. Gates on the head: `make check` with Postgres really running (your own disposable container `ver2-ukc`, random password, a database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH or `TestGoldenHCLPassesTofuValidate` skips silently), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Read `~/.claude/skills/leorna/references/gates.md` before writing your gate script.
2. **Every AC**: run its named test by exact anchored name on the head and on the base with head's test files copied in (recipe in `ac-verification.md`), logs with `HEAD=` first and `EXIT=` last. An AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"`. Kill at least one deliberate break per guard an AC rests on (mutation runs under `MemoryMax=4G`).

## Live checks on Justin's Sprint 12 server (Justin chose a full live pass, `~/.hermes/plans/leorna/live/sprint12-justin-live-redo.json`)

- The server now runs **this job's head `f69a1ab74571066fb4f0aeea6132283798e48f01` itself** (main `85adf0801437bf8554fe69abec4e9136ff3e6feb` + this job; local build, so `/healthz` says commit `unknown`); deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`, probes `sprint12-ukc-f69a1ab-probe-after.json`. `/healthz` says commit `unknown` (local build); the deployer's probes proved each job's behaviour is live (`sprint12-candidate-probe-after.json`).
- Run **every live check the plan names for this job** (its live-check section), as the plan says, and give each AC whose Verify names a live part a **live screenshot** of the real page (masked: no address, tenant id, `tenant-…` handle, email, key, token or real ID readable; no banner or label drawn on it; look at each picture before citing it). Undo anything the plan says to undo; create only what the plan allows, with names the plan gives.
- **One live session at a time across all agents:** wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (the auditor uses it after you).
- Address: only in `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600). Read it into a variable inside your script; **never print it** or write it anywhere. Mask logs with `~/.cache/s12-dep2/mask2.sh` before anything reaches a file you cite. Sign in only through the server's own demo sign-in (`/dev/login?next=…` or the "Sign in as Dev Admin (demo)" button: `/admin` no longer signs in by itself); sign out at the end.
- Browser: Playwright notes in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, a short TMPDIR: Chrome's socket path limit).
- A live check the plan tags `(live)` for Justin only: `"accepted": false, "not_run": "live: <why only he can run it>"`. If a live check fails, record it as a finding with the masked evidence; do not retry with other settings and change nothing on the server to make it pass.
- Never: delete anything in the cloud; send `POST /install/delete` or `/install/domain/*`; start, stop or click the installer (its window is still open on its done page; leave it); touch the shared DEV server, Christian's, Yan's or anyone else's server; read the installer's Chrome profile or `.dpapi` files.

## Client checks (Justin asked for them)

The Leorna desktop client runs on Windows from client main `6e52b8c` in a scratch profile (record `~/.hermes/plans/leorna/live/sprint12-client.md`; restart script `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\start-client.ps1`). Justin connected it to the Sprint 12 server and signed it in as Dev Admin earlier on 2026-12-12; the server was redeployed since. Check, without disturbing it:
1. It still works against the new build: the client's own logs (`client\logs\`, and its app log in the scratch profile) since the latest deploy finished (2026-12-12 23:31:13Z) show its calls to the server answering, with no auth or 401 errors, or say plainly that it made no call since; process alive and responding.
2. A picture of the client window (capture only its own window by handle, e.g. `PrintWindow`) showing it connected and signed in. **The window shows the server address: black it out on the picture before saving** (and look at the saved picture to be sure nothing of the address, tenant or email is readable). No banner or label.
3. The client's sign-in route still works on the new build: read the client source (`~/Leorna/leorna-client` at `6e52b8c`) for how it starts sign-in, then drive its browser leg from WSL with headless Playwright as far as the server's approval page, recording each hop's path and code (masked; redact any one-time code). Never approve or complete a grant and never contact the running client itself. Sign that browser session out at the end and check `/v1/session` answers 401 for it.

Never click in the client window, never sign the client out or in, never stop or restart it, never read Windows Credential Manager or any client token or its database's secret columns, never open a browser on the Windows desktop (Justin's own browser), never write to Justin's real tool homes.

## ac.json and self-check

Write `verifier/ac.json` in ac-check's format (head = `f69a1ab74571066fb4f0aeea6132283798e48f01`, the job's own head: local logs on that head; live receipts are extra evidence lines and pictures in the same folder), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

Scratch `~/.cache/s12-ukcv2/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, live_screenshot?, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, live{run, checks[{name, result, evidence}]}, client{checks[{name, result, evidence}]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every agent-run AC accepted on `f69a1ab74571066fb4f0aeea6132283798e48f01`, live parts included.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
