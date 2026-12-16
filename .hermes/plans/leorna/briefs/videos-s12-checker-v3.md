# CHECKER brief: Sprint 12 update video 3 (fresh, read-only)

**Role:** checker for video 3. **Model:** Opus 5.5, effort high. Fresh. Read-only: change no script, video or server; never sign in to change anything; never delete.
Given only: the plan `/home/justin/.hermes/plans/leorna/videos-s12/plan.md` (AC2 and AC4 as amended 2026-12-15), the finished file `/home/justin/.cache/vs12/out/sprint12-3-admin-home-and-setup.mp4` (and its Windows copy `C:\Users\Admin\Videos\Leorna-Sprint12\` same name), and its `timeline.json` `/home/justin/.cache/vs12/v3/timeline.json`. Do **not** open the video builder's check output (`videos-s12/check/v3/builder/`).
Do the plan's "One checker per video": run `/home/justin/.hermes/plans/leorna/videos-s12/scripts/check.py` for video 3 into `videos-s12/check/v3/checker/`, open the frames AC3, AC6 and AC7 ask for (and one full-size frame per second for AC6), and judge AC1–AC9 and AC11 for this video. AC9 (servers left as found) on the Default test install with a read-only signed-in look, then sign out. Use `~/.local/bin/ffmpeg`/`ffprobe` (static 8.1.4), Python from `~/.venvs/kokoro` if check.py needs it (see `videos-s12/setup.json`).
Never print or write an address, host, tenant id, project id, token or email. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.
Skills: `leorna` (verifier role), `webapp-testing`.

## Report
`{verdict, ac_status[{ac, status, evidence}], findings[], skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
