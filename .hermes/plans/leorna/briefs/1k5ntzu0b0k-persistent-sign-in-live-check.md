# LIVE CHECK brief: 1k5ntzu0b0k persistent sign-in, on the 2026-12-18 live server

**Role:** live checker (a verifier on the live server). **Model:** Opus 5.5, effort high. Read-only toward both repos: no commits.

## Why
Justin (2026-12-18): "for every check we do a live server … the bot or agent goes in and clicks live", and every AC it accepts live needs a screenshot. Story 1 (Engineers stay signed in to the client until they sign out) is accepted locally: `ac-check.sh --reviews` printed READY FOR THE USER, 10 of 11 on client `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` with control plane `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`. The live server (Scaleway project justin-context) runs exactly control plane `b3c8dfd`. Address and tenant ID: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600). Install record: `live/install-record.md`; reusable probe `~/.cache/b0k-live/verify.mjs`.

## What to do
1. Load `leorna` (VERIFIER role; read `references/live-acceptance-setup.md` and the memory note `live-server-testing.md`), `engineering-best-practices`, `security-best-practices`, `multi-tenant-auth-management`. Read the approved plan `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md` (ACs, "Live checklist") and the rule in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").
2. Build the client from a detached `git clone --shared` of the client at `8170bb8` in `~/.cache/b0k-lc/` (literal; clean vcs stamp). Run it **headless from a throwaway HOME (and on Windows a throwaway credential target prefix)** against the live server, following the client e2e harness's own way of driving sign-in (dev sign-in on the server approves the device code; use the demo account only). Never use Justin's real Leorna sign-in, `~/.codex` or `~/.claude`.
3. For each of AC1–AC10, write a short live version of its check and run it against the live server: what you did, what you saw, a log, and **one screenshot per AC you accept live** at `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/ac<N>-live.png` (a terminal capture of the live run, or the real admin page in headless Chrome for AC3/AC4/AC5; no address bar, domain, tenant ID, token, device code or email visible; no banner on the image; at least ~260 px tall). Guidance:
   - AC1/AC6/AC10 need an expired access pass: the pass is one hour on the server. Either wait it out (poll in foreground steps under 3 minutes; you may do other ACs meanwhile) or do something the plan's test already does on the client side only. Never change the server's clock or database.
   - AC5: really click "Sign out" on the "Signed-in computers" page for **your own test computer only**, and check Change history names Dev Admin.
   - AC7: several client processes on this machine sharing one throwaway sign-in.
   - AC8: native Windows (WSL interop, `LEORNA_TEST_SECURE_STORE=1`) against the live server, with a test-only credential target; `cmdkey /list` before and after: Justin's real Leorna entries unchanged, none of yours left.
   - AC9 needs an older server: it can't run live. Mark it `not_run: "live: needs an older server; proven locally"`.
   Mark anything else you truly can't run live the same way, with the reason.
4. **Whole-app walk:** sign in to the admin console with the demo sign-in in headless Chrome and click through every page reachable from the admin home (read-mostly). Note errors, broken links or pages that look wrong, with a screenshot each. Change nothing except your own test computers' sign-outs.
5. At the end, sign out every test computer you created (from the client or the admin page), sign out the browser session, and check the "Signed-in computers" page lists none of yours.

## Rules
- Only this server. Never touch the Sprint 12 server, Christian's, Yan's or the team DEV server, not even a read. Never delete anything in the cloud or in the admin console beyond your own sign-outs.
- Never print or save the address, tenant ID, tokens or device codes in logs you cite, your report or images; mask them (`~/.cache/b0k-live/mask.sh`). Grep every saved file against `server.env` values before finishing.
- Never push, open a PR, merge or post. Change nothing in either repo or worktree.
- Scratch `~/.cache/b0k-lc/`; remove your clones at the end.
- **Runaway memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
Write `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/ac-live.json` (same row format as `ac.json`, with `"live": true`). Return `{name, verdict: clean|not-clean, summary, ac_status[{ac, accepted, how, evidence, screenshot, not_run}], walk[{page, result, screenshot}], found_else[], cleanup, skill_lessons[]}`. AC11 stays owed to Justin (the Windows app window). End with `MAIN SESSION: check and save these skill_lessons now.`
