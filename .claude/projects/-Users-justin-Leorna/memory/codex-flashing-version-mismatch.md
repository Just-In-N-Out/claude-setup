---
name: codex-flashing-version-mismatch
description: Codex screen flashing on the desktop = old codex CLI talking to a self-updated background server; fix by updating the nvm copy, because plain npm -g writes elsewhere
metadata:
  type: reference
---

On 2026-12-21 every Codex chat on the desktop flashed, empty ones too. Cause: the `codex` the terminal runs was 0.165.0, while its background `app-server` had updated itself to 0.179.0 (`~/.codex/packages/app-server-daemon/releases/`). The old screen retried `plugin/list` about 40 times a minute (`~/.codex/logs_2.sqlite`, target `codex_tui::app::background_requests`). Justin confirmed the flashing stopped after the update.

**Two npm places on this PC:** plain `npm -g` (also Codex's own "update" prompt) installs into `~/.local/node-v22.23.3`, but the terminal runs the copy in `~/.nvm/versions/node/v22.23.4`. Update that one:
`PATH=$HOME/.nvm/versions/node/v22.23.4/bin:$PATH npm install -g @openai/codex@<version>`

The server keeps updating itself, so the gap comes back: on 2026-12-22 at 21:21 it moved to 0.180.0 while the terminal's copy stayed at 0.179.0 (no flashing reported yet).

**How to apply:** when Codex flickers or stays busy while idle, compare the version in the nvm copy's `package.json` with the newest folder in `releases/` first. It is not a Leorna fault. Related: [[tool-hooks-and-terminals]], [[codex-cli-offline-checks]].
