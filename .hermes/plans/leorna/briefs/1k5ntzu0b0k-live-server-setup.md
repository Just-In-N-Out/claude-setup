# LIVE SERVER SETUP brief: Justin's own Leorna server for live agent checks

**Role:** live-server setup agent. **Model:** Opus 5.5, effort high. You install a Leorna control plane on Justin's own Scaleway project so later agents can click through each story's checks live. You do not test stories yet.

## What Justin said (2026-12-18)
"for every check we do a live server … the bot or agent goes in and clicks live"; "for testing I want it to open up the live server and to run tests … I'm going to open up Scaleway and … run a server". He is signing in to Scaleway now. He only signs in and picks the project; you do all the running ("I am not going to run anything, you do the running").

## What to install
Story 1's accepted control-plane candidate, **`b3c8dfd4ba6de1c8f0284b1de34d779f459181df`** (branch `feat/1k5ntzu0b0k-persistent-sign-in`), built from local code with local image mode (`LEORNA_IMAGE_SOURCE=local`, amd64). Never main, never the prebuilt image: the persistent sign-in routes and the "Signed-in computers" page must be on the server. Later stories upgrade this same server.

## How
1. Load `leorna` (read its "Live acceptance setup" part and `references/live-acceptance-setup.md`), `engineering-best-practices`, `security-best-practices`. Read in full: `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/own-control-plane-install.md`, `live-server-testing.md`, `control-plane-test-branch.md`, and `~/.claude/projects/-home-justin-Leorna/memory/leorna-live-server-for-agent-checks.md`. The Sprint 11 hunt (1k5ntztwv8w, 2026-12-07) installed from this desktop (WSL): follow what worked then, and its gotchas.
2. Make your own detached clone of the control plane at `b3c8dfd` under `~/.cache/b0k-live/` (literal; `git clone --shared` from `~/Leorna/leorna-control-plane`, then `git checkout --detach b3c8dfd…`). Never run the launcher in the story worktrees or the main checkout. A story-2 builder is working in its own worktree in parallel; don't touch its containers (`b0p-cp*`).
3. Run the launcher in the background with its log in your folder. When it waits for the Scaleway login, its own browser window opens on Justin's screen: you cannot talk to Justin, so write `STATUS.txt` in your evidence folder with one line of what Justin must do, and keep polling the launcher's log in foreground steps under 3 minutes for up to 45 minutes. The main session tells Justin. What he must do: sign in to Scaleway **inside the launcher's window** and pick an **empty project of his own** (his earlier one was "Justin-Test"; if none is empty he creates one in Organization → Projects). **Never type delete on a "Leorna is installed" page**, and never choose a project with someone else's install.
4. When the install finishes, verify as the install note's step 7 says (`/.well-known/leorna` 200 with `backendUrl` equal to the server's own address; dev sign-in redirect), plus: the new persistent sign-in route exists (start call answers, not 404) and the admin "Signed-in computers" page loads after dev login (headless Chrome screenshot, address bar not shown, no domain, tenant ID or email visible).
5. Record the server's address and tenant ID **only** in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600). Never print them in your report, logs you cite, chat or images; refer to "the 2026-12-18 server".

## Rules
- Never delete any cloud resource (Justin clicks every delete). Never touch Christian's or Yan's servers or the team DEV server, not even a read.
- Never push, open a PR, merge or post. Never print tokens. Ask before writing into Justin's real `~/.codex` or `~/.claude` (you shouldn't need to). Never write into his real Leorna sign-in.
- If the launcher fails, stop and report the exact error and the log path; don't retry into a second install without the main session's OK (a second install creates more cloud resources).
- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/`.
- **Runaway memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); the image build is heavy: run it under `systemd-run --user --scope -p MemoryMax=8G -p MemorySwapMax=0` if it is killed.
- **skill_lessons:** list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: installed|waiting-for-justin|stopped, summary, server_file, project_name, image_built_from, checks[{name, result, evidence}], steps_for_justin[], cloud_resources_created[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
