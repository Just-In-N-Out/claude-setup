# VIDEO 1 brief: Sprint 12 update videos

**Role:** video builder for video 1. **Model:** Opus 5.5, effort xhigh. Fresh.
**Plan (Justin: "no need to show the script. Just keep building"; "make them shorter… show the important parts"):** `/home/justin/.hermes/plans/leorna/videos-s12/plan.md`, "One agent per video (V1 to V4)", for **video 1 only**. Read `videos-s12/setup.json` (how-to, calibration, server used = **B: the Default test install**, address file `~/.hermes/plans/leorna/live/default-test-server-address.txt`), `beats.json` and `scripts/`. Write only `scripts/shots-v1.mjs`, `~/.cache/vs12/v1/` and `videos-s12/check/v1/builder/`; if a shared script needs a fix, put a fixed copy in `~/.cache/vs12/v1/` and say so (four agents run side by side).
- **Video 1 first step:** an installer from the umj AC6 run is still open (pid 30996, `bin-b4`, on the Default install's setup page, 8 Chrome processes on the installer profile). Close it with `close-installer-chrome.ps1` / by pid after checking its exe path is the `bin-b4` one, confirm 0 installers and 0 installer-profile Chrome left, then start `start-installer-vid-look.ps1` under the live lock as the plan says. Closing an installer window is not a delete.
- **AC4** in the plan was amended for Kokoro's real speaking rate (~3.8 words/s); use the plan's current AC4 line (if `check.py` still uses ÷3.4, use your copy with the plan's bound and say so).
- Never slow or speed footage or voice; crossfades only; no banners; mask before paint; throw away any take whose pre-check finds readable private text.

## Standing rules
Justin (2026-12-15): agents "can click inside the installer window. They can sign in but they can never delete". Never press Delete instance, Assign or Skip; never `/install/delete`, `/install/retry`, `/install/domain/*`. Never read the installer's Chrome profile or `.dpapi` files. Never touch the Sprint 12 server, the shared DEV server, other projects, or the desktop client. Never print or write an address, host, tenant id, project id, token or email. Sign out when done.
Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Foreground commands under ~170 s. You cannot start other agents.

## Skills
`leorna`, `webapp-testing`. Read `~/.claude/skills/leorna/references/evidence-capture.md`.

## Report
The plan's report format plus `{video, file_paths[], duration_s, timeline_json, fallbacks[], server_changes_and_undo[], check{ac: result}, contact_sheet, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
