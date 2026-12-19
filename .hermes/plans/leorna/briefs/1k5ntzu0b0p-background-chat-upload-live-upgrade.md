# LIVE SERVER UPGRADE brief: the 2026-12-18 server → story 2's control plane (1k5ntzu0b0p)

**Role:** live-server upgrade agent. **Model:** Opus 5.5, effort high. You upgrade Justin's own live server (Scaleway project justin-context) so the next agent can run story 2's live checks. You don't test the story.

## What to install
Story 2's accepted control-plane candidate **`249e35df0cc9fa17e4ac785d1b9f403905632bdb`** (branch `feat/1k5ntzu0b0p-background-chat-upload`; ac-check READY FOR THE USER on client `55184f9`), built from local code with local image mode (`LEORNA_IMAGE_SOURCE=local`, amd64). It adds migration 000041 (chat upload settings, one-year retention columns) — additive; the server today runs story 1's `b3c8dfd`. Never main, never the prebuilt image.

## How
1. Load `leorna` (its "Live acceptance setup" part and `references/live-acceptance-setup.md`, which has the "second install beside a running server" and resume notes), `engineering-best-practices`, `security-best-practices`, `backend-data-migrations`. Read `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/install-record.md` in full (the resume recipe: copy `start-installer.ps1`, add `LEORNA_RESUME=1`, point WorkingDirectory at a new `src-249e35d`, keep the same state/profile/log paths, copy `logs\deployment.log` first because it is truncated on start; `LEORNA_IAM_KEY_CACHE` stays unset), plus memory notes `own-control-plane-install.md`, `live-server-testing.md` (in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`) and `~/.claude/projects/-home-justin-Leorna/memory/leorna-live-server-for-agent-checks.md`.
2. Your own detached clone at `249e35d` under `~/.cache/b0p-live/` (literal; `git clone --shared` from `~/Leorna/leorna-control-plane`, `git checkout --detach 249e35d…`, clean vcs stamp). Build the Windows installer as the record says (`scripts/dist.sh`, Go 1.27.5), and the `src-249e35d` build context from a `git archive` of that clone. Never run anything in the story worktrees or main checkouts.
3. Before starting: confirm the live server answers and record its current version (read the address only from `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, mode 600). Then start the resumable installer in the background (Windows, `%LOCALAPPDATA%\Leorna-B0K-20261218`). When it waits for Justin, write one line in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/live/STATUS.txt` saying what he must do (sign in to Scaleway in the installer's own window if asked and **pick the project justin-context**; never type delete on a "Leorna is installed" page), and poll the log in foreground steps under 3 minutes for up to 60 minutes. The main session tells Justin.
4. When it finishes, verify: `node ~/.cache/b0k-live/verify.mjs <server.env> <your dir>` (or its equivalent), `/.well-known/leorna` 200, the server reports the new build, migration 41 applied, and after dev login in headless Chrome the admin "Chat upload" page loads (screenshot: no address bar, domain, tenant ID or email) and "Signed-in computers" still loads. Existing data kept.
5. Append an "Upgrade 2026-12-19 to 249e35d" section to `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/install-record.md` (no address, tenant ID or token).

## Rules
- Only this server. Never touch the Sprint 12 server, Christian's, Yan's or the team DEV server, not even a read. Never delete any cloud resource (Justin clicks every delete). If the installer would create a second install or new paid resources beyond an upgrade, stop and report.
- Never push, open a PR, merge or post. Never print tokens. Never write into Justin's real `~/.codex`, `~/.claude` or Leorna sign-in.
- If the installer fails, stop with the exact error and log path; don't retry into a fresh install without the main session's OK.
- Mask the address and tenant ID in every saved file (`~/.cache/b0k-live/mask.sh`); grep your files against `server.env` values before finishing.
- **Runaway memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); the image build is heavy.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: upgraded|waiting-for-justin|stopped, summary, server_version_before, server_version_after, image_built_from, checks[{name, result, evidence}], steps_for_justin[], cloud_resources_created[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
