---
name: leorna-windows-live-checks-by-agent
description: Windows (live) ACs owed to Justin are run by an agent on the real Windows app with a scratch setup, and that run counts as the proof (2026-12-21)
metadata:
  type: feedback
---

Justin (2026-12-21, ctxsw-batch1): "I want the agent to be able to click it and verify it". For the Windows `(live)` ACs written for "your real sign-in and real Claude Code/Codex", he chose **Scratch setup**: an agent runs the real Windows app on his PC with test folders, a test sign-in to his live server and test copies of the tool settings; his real sign-in, settings, start-at-login list, PATH and Credential Manager stay untouched, and the run counts as the proof. The Windows exe is built by an agent with a portable llvm-mingw in a scratch `%TEMP%` folder (Windows has Go but no C compiler; go-sqlite3 needs cgo), not by waiting for a PR's CI build.

**Why:** he doesn't want to click the checks himself or open a PR just to get a build.

**How to apply:** when a story's only remaining ACs are Windows `(live)` ones, offer the agent scratch-setup run first. Recorded per story in `evidence/<id>/justin-decisions.md`. The agent maps every place the real exe writes before running it and stops if any real place can't be kept scratch. Related: [[leorna-live-server-for-agent-checks]], [[live-click-through-agents]], [[no-screen-control-in-wsl-cli]].
