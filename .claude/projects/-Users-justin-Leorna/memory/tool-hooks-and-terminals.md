---
name: tool-hooks-and-terminals
description: "How Claude Code 2.1.353 and Codex 0.165 run SessionStart hooks (no terminal, Codex daemon, trust step) and how to test terminal-bound processes from an agent's Bash tool"
metadata:
  node_type: memory
  type: reference
  originSessionId: 091eff3e-87cd-4e96-ab85-1f1c4e3debb8
  modified: 2026-12-19T17:02:12.065Z
---

Proven by the 1k5ntzu0b0t planner, 2026-12-19 (probes: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/planner/probes/PROBES.txt`).

- **Claude Code 2.1.353:** a hook runs in its own session with no controlling terminal; Claude Code itself holds the terminal. Find the terminal by walking `/proc/<pid>/stat` up to the first ancestor whose tty field isn't 0. `claude -p hi` with a scratch `CLAUDE_CONFIG_DIR` and no sign-in still fires SessionStart and SessionEnd before it answers "Not logged in". `--resume` and `--continue` keep the session id (source `resume`); `--fork-session` gives a new one (source `fork`). SessionStart input carries no chat text.
- **Codex 0.165:** the interactive screen runs hooks under a shared `codex app-server --managed-daemon` (no terminal, parent init, the first launcher's environment), so a hook can't see its terminal. SessionStart fires at the first prompt, not when the screen opens. A new or changed hook is skipped until the user trusts it ("Hooks need review"); trust is per hook, and appending one keeps the others trusted. Offline test: `codex exec --dangerously-bypass-hook-trust` in a scratch `CODEX_HOME` with a loopback stand-in model answering 400 shows the hook input with no login. The scratch daemon and its updater keep running after the screen closes: stop them by pid. See [[codex-cli-offline-checks]].
- **Fake terminal programs on Ubuntu:** a renamed copy of `/usr/bin/sleep` doesn't run (multi-call coreutils picks by name), and a backgrounded `script -qec` exits at once. Use a `#!` script with the wanted name inside a private `tmux -L <name>` server. To get a process with no terminal above it from an agent's Bash tool, orphan it with `(setsid sh -c '...' &)`; plain `setsid -w` still has the agent's terminal above it.
