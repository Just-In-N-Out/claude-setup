# LIVE RUN brief: 1k5ntzu0xe6 server part on Justin's own test server

**Role:** live checker. **Model:** Opus 5.6, effort high. You change no source and commit nothing. Your folder: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/live-server/` (pictures and masked notes only) and a private folder `~/.cache/xe6live-private/` (mode 700, files 600) for everything that holds an address, a password, an id or a chat.
**Read first, in this order:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/later-changes.md` (what Justin allowed on 2026-12-23 and its limits), `justin-decisions.md`, then `builder/live-steps.md` (your steps), `live-local/report.md` (the rehearsal), `evidence/1k5ntzu0b0k/live/install-record.md` ("Upgrade 2026-12-19").
**Version to install:** `1dd82c02ad3415f34b7b7974a3c83b6dd9f79985` (wherever the steps say 6899815 use this one, `VERSION=xe6-1dd82c0`, folders `…-1dd82c0`; the product code is the same: check it with `git diff 6899815 1dd82c0 -- . ':!*_test.go'`, only README lines may differ).

## He is away, so you do the clicks
In the steps, "What Justin does" 1 to 3 is now yours, with what is already signed in. **Stop and tell the main session, leaving everything as it was, when:** a sign-in, a code or a password must be typed; a database password could only be had by resetting or making one; the console offers only more than reading; the project isn't justin-context; anything looks different from the steps; any count changes that you can't explain; somebody uses the PC (check the last input before the first click and before each window; your own clicks count as input, so note their times).
Never: "Delete instance" or any delete, reset, resize or rights change in the cloud console; another server or project; a second company; a button that works on the whole server ("Delete expired chats now", "Sign out all"); a delete by title, time or "newest".

## Order, each step only when the one before is right
0. Look only: is the server up, what is signed in, which databases can be read and how. Report this to the main session in five lines before you change anything, and go on without waiting if all of it is as the steps expect.
1. Parts A, B, B2: the record of the two leftover uploads, the counts, the full backup of all three databases, read back and compared. **No backup that was read back, no update.**
2. Part C: the update. If it fails or `/readyz` stays red for 10 minutes: go back to `249e35d` by the same steps, then tell the main session.
3. Parts D, D2, F (only with part A certain for both), G. AC3, AC4 and AC9 were run on this PC in the rehearsal: not again.
4. Pictures of what he would see (share, the list, taken back, "Chats stored" before and after), clean of names, addresses and ids; look at each one before you save it.
Back up his Leorna app settings before you use his app, restore them after; `win-state.py snap` and `diff` SAME; screen use as short as possible; put `evidence/ctxsw-batch1/SCREEN` there while you use the screen and remove it afterwards.

## Return
What was done with times; per AC (1, 2, 5, 7, 8) proven live or not and how; how long `/readyz` was not 200; the counts before and after with each difference named; where the backup is (say only the folder); what is left behind; what Justin must know; `ac_status[]`, `skill_lessons[{skill, lesson, evidence, enforce}]`, ending with `MAIN SESSION: check and save these skill_lessons now.`
AC5 needs the first night after the update (04:00 UTC): write the exact check for the morning after into `live-server/tomorrow.md`.
## Load and rules
One heavy step (building the installer) through `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>`; the image build in Docker Desktop needs memory too: start it only with 3 GB free on Windows (`tail -n 1` of the newest `/mnt/c/Users/Admin/crashlog/windows-*.log`). Never `wsl --shutdown` or `--terminate`. No `set -x`. Never print the address, a token, a password or the tenant id, not even into your report. Skills: `leorna`, `security-best-practices`, `backend-data-migrations`; `references/live-acceptance-setup.md`.

## Added 2026-12-23, 04:00: memory
The PC is short of memory (Windows about 1.1 GB free) because test runs of ten other agents are in the queue. For the installer build and the image build take the whole queue once: `TURN_ALONE=1 TURN_WAIT=10800 …/turn.sh bash <script>`, where the script builds the installer and then waits until your marker file is gone or 45 minutes have passed (sleep 5 between looks). Remove the marker as soon as the server is ready again, so that the others go on. If Windows doesn't get to 3 GB free by itself within 10 minutes with the queue empty, tell the main session; don't close anybody's programs. Steps 0 and 1 (looking, record, backup) need no turn.

## Added 2026-12-23, 16:10: go again, from step 1
- Justin said yes to reading the three database logins from the installer's saved file; the exact limits are at the end of `later-changes.md`. Read only those three, straight into a private file (600), never on screen or in a log, used only for the backup and its check, deleted right after (say so in the report). ClickHouse is version 26: restore the check copy into a 26 container; the check copies are containers of your own, removed with `docker rm -fv`.
- **Version to install: `b712447c65b95ba4453e70b873df1e1ebad1c762`** (same program as 1dd82c0, more tests; accepted): `VERSION=xe6-b712447`, folders `…-b712447`.
- **He is at his PC today.** Steps 0 and 1 (look, record, backup, read back) need no screen: do them now. Before the first step that uses his screen, mouse or keyboard, or a signed-in browser, stop and send the main session one message: what you need, for how many minutes, and that the backup is read back. It asks him.
- His count of chats is now 141 = 137 + 4 hidden uploads of today's and yesterday's live runs (times in `evidence/ctxsw-live-now/private/hidden-share-uploads.txt`); those 4 are not the two leftovers and stay. Before anything is deleted, tell the main session exactly which two and why they are certain.
- The queue is full of other tests: the "whole queue once" rule for the image build stays, but tell the main session a few minutes before.
