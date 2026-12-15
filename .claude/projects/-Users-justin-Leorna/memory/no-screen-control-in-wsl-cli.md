---
name: no-screen-control-in-wsl-cli
description: Claude Code CLI on the Windows desktop (WSL) has no computer-use tools; installer-window clicks need Justin or a desktop-app session
metadata:
  type: reference
---

On 2026-12-15 Justin allowed agents to click in the installer window and sign in (never delete) for the batch-4 live checks. A subagent loaded `anthropic-skills:computer-use`, but ToolSearch found no screen-control tools in this Claude Code CLI session on WSL. So no agent here can drive a Windows window.

Docs (checked 2026-12-15, code.claude.com computer-use, desktop, chrome pages): computer use in the CLI is macOS only. On Windows it exists only in the Claude Desktop app (Settings > Capabilities > Enable computer use), and there **browsers are view-only**, so it can't click the installer, which is a Chrome window. Claude in Chrome isn't supported in WSL, and would need the extension inside the installer's own Chrome profile, which agents never touch.

**A route that did work (Sprint 11 hunt, 2026-12-07, `1k5ntztwv8w-install-sheet.md`):** a second headless Chrome (playwright-core on Windows Node, its own empty profile) opened the installer's local 127.0.0.1 page and pressed its buttons. That is what Justin remembers. It can't do the Scaleway sign-in, which happens in the installer's own window, and it can't see Chrome's own bubbles. Proven again on 2026-12-15 for both batch-4 live checks (AC7 look; AC6 real install, hard kill and rerun into "Default"). Sign-in was remembered by the installer's profile, and `PrintWindow` by window handle showed the bubble. Check this route first before saying no one can click; my 2026-12-15 AC7 brief wrongly forbade it.

**How to apply:** before offering to "drive the window", say that this CLI session can't. Live clicks need Justin, or a Claude desktop-app session with Computer use turned on. Agents may still start, stop and restart the installer through `powershell.exe`, and read the logs. Related: [[live-click-through-agents]]
