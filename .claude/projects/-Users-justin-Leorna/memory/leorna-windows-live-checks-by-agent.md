---
name: leorna-windows-live-checks-by-agent
description: Windows (live) ACs owed to Justin are run by an agent on the real Windows app with a scratch setup, and that run counts as the proof (2026-12-21)
metadata:
  type: feedback
---

Justin (2026-12-21, ctxsw-batch1): "I want the agent to be able to click it and verify it". For the Windows `(live)` ACs written for "your real sign-in and real Claude Code/Codex", he chose **Scratch setup**: an agent runs the real Windows app on his PC with test folders, a test sign-in to his live server and test copies of the tool settings; his real sign-in, settings, start-at-login list, PATH and Credential Manager stay untouched, and the run counts as the proof. The Windows exe is built by an agent with a portable llvm-mingw in a scratch `%TEMP%` folder (Windows has Go but no C compiler; go-sqlite3 needs cgo), not by waiting for a PR's CI build.

**Found 2026-12-21 (phase 1 of that run):** the release exe can't be kept fully scratch — opening its window writes the Run value, `leorna.exe` + user PATH, the WSL `~/.local/bin/leorna` in every running WSL system, the offer link and notification keys; the toast link uses Explorer's real env, and WSL chats/hooks live in the real `/home/justin`. So "scratch setup" alone stopped at the write-set map; the next choice is a per-place OK with backup and restore, a test-override story change, or his own hands (see the `leorna` skill line).

**Chosen the same day:** "OK, with backup and restore" for that one run. It worked: every listed place was restored byte for byte. The OK was for one run only, so ask again next time. How to drive the app: `leorna` skill, `references/live-acceptance-setup.md`, "Driving the real Windows app from WSL".

**Why:** he doesn't want to click the checks himself or open a PR just to get a build.

**How to apply:** when a story's only remaining ACs are Windows `(live)` ones, offer the agent scratch-setup run first. Recorded per story in `evidence/<id>/justin-decisions.md`. The agent maps every place the real exe writes before running it and stops if any real place can't be kept scratch. Related: [[leorna-live-server-for-agent-checks]], [[live-click-through-agents]], [[no-screen-control-in-wsl-cli]].
