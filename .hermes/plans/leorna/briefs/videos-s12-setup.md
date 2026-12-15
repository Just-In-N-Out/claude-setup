# SETUP brief: Sprint 12 update videos (tasks S1–S6)

**Role:** setup builder. **Model:** Opus 5.5, effort xhigh. Fresh.
**Plan (approved: Justin "no need to show the script. Just keep building", 2026-12-15):** `/home/justin/.hermes/plans/leorna/videos-s12/plan.md`. Do its "Setup agent (S1 to S6)" exactly, with this **main-session override** (record `videos-s12/justin.json` `main_session_overrides`):
- **Q1 = B. Skip S3 entirely: do not redeploy or start anything for the Sprint 12 server.** The recipe says a wrong project pick rotates another project's deploy key and that Justin must pick it; the project name is only inferred. Admin screens are filmed on the **Default test install** (main 9ba99f3, holds every Sprint 12 admin change). Write `~/.hermes/plans/leorna/live/default-test-server-address.txt` (mode 600) from the installer's own log as the plan says (through a variable, never echoed). S4 demo data goes on the Default test install.
- S5: build the installer from GitHub main now (`6c18d71…`; read the full SHA with `gh api`).
- Everything else as the plan says: user-level installs only with checksums, scripts into `videos-s12/scripts/`, `beats.json` = the plan's script block unchanged, S6 smoke run.

## Standing rules
Justin (2026-12-15): agents "can click inside the installer window. They can sign in but they can never delete". Never press Delete instance, never `/install/delete`, `/install/retry`, `/install/domain/*`. Never read the installer's Chrome profile or `.dpapi` files. Never touch the Sprint 12 server, the shared DEV server, other people's projects, or the Leorna desktop client. Never print or write an address, host, tenant id, project id, token or email. No banners on images. No sudo.
Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Foreground commands under ~170 s (background longer ones). You cannot start other agents.

## Skills
`leorna`, `webapp-testing`, `engineering-best-practices`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.claude/skills/leorna/references/evidence-capture.md`.

## Report
The plan's "Report back to the coordinator" format, plus `{server_used: "B", setup_json, tools{}, smoke{result, path}, demo_data{}, installer_build{sha, exe_sha256}, owed[], skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
