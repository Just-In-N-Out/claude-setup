# AC AUDITOR brief (blind, live server + client, PR #168 head): Dev Admin sign-in page, real sign-out and demo label (ClickUp 1k5ntztyukn)

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyukn-dev-admin-signin". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these, and your own folder:
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/plan-approved.md` (read it whole; its AC lines, Verify lines and live-check section are what you prove).
- **Worktree:** `~/Leorna/1k5ntztyukn-dev-admin-signin`; **head** `2c5e68997b3922d41b613ee9f4f2755b30da8273` (check HEAD first; if it differs, stop); **base** `d54d2a935b32b0aec8fed90994288ffbc3fa9591`.
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/auditor/` (every receipt you cite lives here).

**Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/` (no builder, reviewer, fixer, bring-main, pr, live, verifier or auditor folder of any name or report, no follow-ups, no hand-back). Prove every AC yourself.

Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` (head and base).

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Read `~/.claude/skills/leorna/references/gates.md` before writing a gate script.

## What to do

1. Gates on head: `make check` with Postgres really running (your own disposable container `aud3-ukn`, random password, database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`).
2. For **every AC the plan names**: its named test by exact anchored name on head and on base with head's test file(s) copied in, logs with `HEAD=` first and `EXIT=` last; an AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"` only if your own reading agrees. Judge whether the test really proves the AC's words; kill at least one deliberate break per guard (mutation runs under `MemoryMax=4G`; exit≠0 with no FAIL line is INVALID, not survived).
3. **Live, on Justin's Sprint 12 server** (Justin chose a full live pass: `~/.hermes/plans/leorna/live/sprint12-justin-live-redo.json`). The server runs **this head itself** (main `d54d2a935b32b0aec8fed90994288ffbc3fa9591` + this story only; local build, so `/healthz` says commit `unknown`); deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`. Justin asked (2026-12-12) for agents to check it by hand on the live server and through the client. Run every live check the plan names, yourself, with your own masked live screenshots (no address, tenant id, `tenant-…` handle, email, key, token or real ID readable; no banner; look at each). Undo what the plan says to undo.
   - Wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (the verifier used it before you).
   - Address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print or write it. Mask logs with `~/.cache/s12-dep2/mask2.sh`. Sign in only with the server's demo sign-in (`/dev/login?next=…` or the "Sign in as Dev Admin (demo)" button); sign out at the end.
   - Playwright notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, short TMPDIR).
   - Never: delete anything in the cloud; `POST /install/delete` or `/install/domain/*`; touch the installer or its window; touch the shared DEV server or anyone else's; read the installer's Chrome profile or `.dpapi` files. A failing live check is a finding with masked evidence; change nothing to make it pass.
4. **Client (Justin asked for it).** The Leorna desktop client runs on Windows from client main `6e52b8c`, scratch profile, connected to the Sprint 12 server and signed in as Dev Admin by Justin (record `~/.hermes/plans/leorna/live/sprint12-client.md`). Without disturbing it: (a) its logs since 2026-12-12 21:39:38Z show its server calls answering with no auth errors (or say it made none); (b) a picture of its window captured by handle (`PrintWindow`), with the server address **blacked out** before saving (look at it); (c) read the client source at `~/Leorna/leorna-client` `6e52b8c` for how it starts sign-in, and drive that route on the server headless from WSL (`/client/authorize` → `/client/login` → demo sign-in) up to the redirect to the loopback callback, recording each hop (masked); don't complete the token exchange or touch the running client's callback port; sign that session out and check `/v1/session` 401. Never click in the client window, sign it out or in, restart it, read Credential Manager or tokens, or open a browser on the Windows desktop.
5. An AC tagged `(live)` for Justin only: `"accepted": false, "not_run": "live: <why>"`.
6. Write `auditor/ac.json` in ac-check's format (head = `2c5e68997b3922d41b613ee9f4f2755b30da8273`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/s12-ukna3/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json, plus live_screenshot…], gates, mutants, live{run, checks[]}, client{checks[]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
