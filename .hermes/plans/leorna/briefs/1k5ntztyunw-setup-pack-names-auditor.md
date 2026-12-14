# AC AUDITOR brief (blind, batch-2 combined branch): Admins can tell the base pack from the role starter packs on setup (ClickUp 1k5ntztyunw)

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyunw-setup-pack-names". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these, and your own folder:
- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyunw/plan-approved.md` (read it whole; its AC lines, Verify lines and live-check section are what you prove).
- **Worktree:** `~/Leorna/sprint12-batch2` (branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`); **head** `2d69ad060a38e517f417ea4d40c88e8d0629e04a` (check HEAD first; if it differs, stop); **base** `40cc7be970bd3dc5cec21b57c22be6201f573f47`.
- **Your folder:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyunw/auditor/` (every receipt you cite lives here).
- The plan's live-check section says what to check live; write your own small headless script for it in your folder (sign in with the demo button, check, sign out with "Sign out securely", then check `/v1/session` answers 401).
**Blind:** open nothing else under `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyunw/` (no builder, reviewer, fixer, verifier or auditor folder of any name or report, no follow-ups, no hand-back), and nothing under `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/`. Prove every AC yourself.

**Why (Justin, 2026-12-13):** "go build them the 5 new stories but wait for the two pr to merge after they merge you will combine those 5 new stories into one and run tests for each and all"; separate agents per story. The combined head = main `40cc7be` (PR #188 merged; sign in via the demo button or `/dev/login?next=…`) + five stories + one test-only fix; four other auditors prove the other stories. It is now deployed on Justin's Sprint 12 server (receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`). Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` and a private `GOCACHE` in your scratch; never set `GOFLAGS=-mod=mod` (workspace mode). `go test -v` prints `--- PASS` for a parent whose subtests all skipped: grep for `--- SKIP` at any indent.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`, `playwright`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Read `~/.claude/skills/leorna/references/gates.md` before writing a gate script.

## What to do

1. Gates on head: `make check` with Postgres really running (your own disposable container `a-b2-unw`, random password, database name ending in `_test`, free port; remove after; `tofu` 1.12.6 on PATH; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`; in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, as gates.md says).
2. For **every AC the plan names**: its named test by exact anchored name on head and on base with head's test file(s) copied in, logs with `HEAD=` first and `EXIT=` last; an AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"` only if your own reading agrees. Judge whether the test really proves the AC's words; kill at least one deliberate break per guard (mutation runs under `MemoryMax=4G`; exit≠0 with no FAIL line is INVALID, not survived).
3. **Live, on Justin's Sprint 12 server** (Justin wants every story checked live). The server runs **this combined head itself** (local build; it kept its data, so a first-visit check shows the server's state too); deploy receipt: last line of `~/.hermes/plans/leorna/live/sprint12-deploys.md`. Run every live check the plan names, yourself, with your own masked live screenshots (no address, tenant id, `tenant-…` handle, email, key, token or real ID readable; no banner; look at each). Undo what the plan says to undo.
   - Wrap every live run in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock <cmd>` (the verifier used it before you).
   - Address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print or write it. Mask logs with `~/.cache/s12-dep2/mask2.sh`. Sign in only with the server's demo sign-in (`/dev/login?next=…` or the "Sign in as Dev Admin (demo)" button); sign out at the end.
   - Playwright notes: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/leorna-control-plane-workflow.md` (playwright-core in `~/tennis-booking/node_modules`, headless shell, `LD_LIBRARY_PATH`, `env -u DISPLAY -u WAYLAND_DISPLAY`, short TMPDIR).
   - Never: delete anything in the cloud; `POST /install/delete` or `/install/domain/*`; touch the installer or its window; touch the shared DEV server or anyone else's; read the installer's Chrome profile or `.dpapi` files. A failing live check is a finding with masked evidence; change nothing to make it pass.
3b. **Server state you will find (a fact, not a result):** the quick start on this server was already completed at 2026-12-13 23:00Z with Backend for a new team "S12 pack names check", so the setup page already shows the quick start's done sentence. Read the L2 done sentence as found; do not create another team or pick again (the plan's pick runs once and is never undone).
4. **Client:** not yours (the admin plain words auditor checks the desktop client for this deploy).
5. An AC tagged `(live)` for Justin only: `"accepted": false, "not_run": "live: <why>"`.
6. Write `auditor/ac.json` in ac-check's format (head = `2d69ad060a38e517f417ea4d40c88e8d0629e04a`) and self-check it blind (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/b2a-unw/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json, plus live_screenshot…], gates, mutants, live{run, checks[]}, client{checks[]}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
