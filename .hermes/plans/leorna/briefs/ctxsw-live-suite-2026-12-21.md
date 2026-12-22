# LIVE SUITE: every context-switching test that needs the real server or the real tools (report only)

**Role:** live checker. You run tests and click pages, and report; you change no repo, no card and no setting. **Model:** Opus 5.6, effort high.
**Why:** Justin, 2026-12-21: "I also want you to run the real server and everything to double-check that it's working and real tests are working… Make sure the agents go in, they click live tests on the live windows." The normal runs SKIP every `TestLive…` test (about 50) and the three `LEORNA_REAL_TOOLS` tests. Nobody has run them all on the current code.

**Read first:** `chatupload/live_test.go` (how the live driver works), the live briefs and helpers of the stories: `~/.hermes/plans/leorna/briefs/ctxsw-batch1-live-check.md`, `~/.hermes/plans/leorna/evidence/1k5ntzu0b0u/live/bin/` and `…/1k5ntzu0b0t/live/bin/` (the approve-in-the-browser agent, clean-up, masks), and each story's earlier `live/ac-live.json` (your "before").
**Skills, in order:** `leorna` (VERIFIER role; `references/live-acceptance-setup.md`, `evidence-capture.md`, `gates.md`), `webapp-testing`, `privacy-compliance-guard`. Memory notes in `~/.claude/projects/-home-justin-Leorna/memory/`: `leorna-live-server-for-agent-checks.md`, `codex-cli-offline-checks.md`, `claude-code-headless-agent-runs.md`.

## Setup
- **Code:** `3dfcac5` of branch `feat/1k5ntzu0jhu-ctxsw-batch1` (record the full SHA), from a detached `git clone --shared` of `~/Leorna/leorna-client` in `~/.cache/lt-s/` (short `t/` for TMPDIR). Never write in a worktree. Go 1.27.5 in `~/.local/leorna-toolchain/go1.27.5/bin`.
- **Server:** only Justin's own live server. Make a mode-600 file with just the address from `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` for `LEORNA_LIVE_SERVER_FILE`; never print it. Demo sign-in only, approved by you in headless Chrome.
- **Real tools:** Claude Code 2.1.354 and Codex 0.179.0 only in a scratch home outside `/home/justin`, with the stand-in for the AI. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.

## Order (two other live checkers use the same server right now)
1. **List** every `TestLive…` and `LEORNA_REAL_TOOLS` test in this code. Sort them: *own data only*, or *changes something for the whole company* (the upload switch, chat keep time, deleting for everyone…). Write the list with the reason to the report before you run anything.
2. **Now:** the first group and the three real-tools tests, one test process at a time.
3. **The second group only when both other live checks are finished:** the `Status:` line of `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/live-first/report.md` and of `…/1k5ntzu0v99/live-first/report.md` says finished. One of them has Justin's real app open, and turning uploads off would break it. If they are still running when you are done with step 2, return with `status: waiting-for-group-2` and the exact commands; I resume you.
4. **Click it like a user:** for every story whose live test drives the server only through the API, open the real page in headless Chrome (the app's own page and the server's admin pages), click the story's main path once and take a picture. The real Windows window is the other checker's job: run nothing native on Windows.

## Judge
- A test that fails: rerun it alone once, and look at the load. Report both results. A second failure is a finding; say whether it is the product, the test, the server or the load, with evidence.
- Compare with each story's earlier `ac-live.json`: better, same or worse.
- Never call a skipped test passed. The report says how many ran, passed, failed and were skipped, and why.

## Output
`/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-suite-2026-12-21/report.md`, `Status:` on its first line, written as you go: one plain sentence that answers "does everything work on the real server?", the table (test, story and AC, result, time, log), findings worst first, what you couldn't run. Logs with real exit codes in `logs/`, pictures in `pics/` with no address, tenant ID, email, user name, computer name or token, and no banner on them.

## Rules
- Start each test process only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>`, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A closed gate: wait, do light work, try again. Blender belongs to another session of Justin's: never touch it.
- Count and delete only your own chats, by id. Prove at the end that they are gone, that the company upload switch is ON and every other setting is as you found it, and that your test computers are signed out. Never delete a cloud resource. Never touch other servers.
- No commit, push, PR, ClickUp or message to anyone. Never run `claude` or `codex` with the real HOME; never open Justin's real chats. Stop every process you start, and only those. Delete your scratch folder at the end.
- SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
The one-sentence answer, `status: finished|waiting-for-group-2`, the counts (ran, passed, failed, skipped), findings (one line each, worst first), what you couldn't run, clean-up proof, `skill_lessons[]`. End with `MAIN SESSION: check and save these skill_lessons now.`
