# Brief: context-autoswitch research (read-only)

**Role:** research agent. Not a pipeline planner, builder or reviewer. You change no code, make no branches or commits, and push nothing. You write one report file.

**Skills to load:** `leorna` (skip its Step 1 context load beyond what you need), `engineering-best-practices`, `reverse-engineer-architecture`.

## The idea to test

Justin wants context switching between coding tools (Claude Code, Codex, Cursor) through Leorna to be autonomous and frictionless: the user does nothing. Today it is the desktop app's "Continue a chat in another tool" panel (`leorna-client/desktop/handoff.go`): pick a folder in a native picker (forgotten on restart), list chats, pick chat + target, then `handoff.Send` uploads (`POST /v1/client/context/events`), downloads (`GET /v1/client/context/sessions/{id}`) and injects into the target tool, then the user pastes a `codex resume <id>` / `claude --resume <id>` command. Around 8 clicks, app must be open, one machine.

The proposal discussed so far, in the order we'd build it:
1. **`leorna switch <tool>`** terminal command wrapping the existing `handoff.Send`: uses the terminal's current folder, picks the newest chat there (short picker if several are active), reuses the desktop app's saved sign-in, uploads only what's new, downloads, injects and opens the target tool resumed. Works when Claude is at its usage limit because it doesn't go through the agent. Fallback to a local copy if the control plane is unreachable.
2. **Background sync**: an always-on service (starts at login) that watches the tools' chat files, uploads new messages in batches every few minutes, and pulls newer context for a project down into every installed tool when a tool starts or the server has something new, so switching is instant and works across computers. Private to the uploader by default; team sharing stays explicit (`/v1/client/context/shares`); secrets removed before upload; one off switch, skip-list of folders, company admin switch.
3. **Terminal-to-chat map**: the service records which chat runs in which terminal tab (TTY / Windows Terminal session), so `leorna switch` from the same tab opens that exact chat without a picker.

## Your job

Explore `~/Leorna/leorna-client` and `~/Leorna/leorna-control-plane` (both on `main`; read with `git -C <repo> show main:<path>` or the checked-out files; don't switch branches) and decide, with file:line evidence, whether this is the best autonomous, frictionless way to do it through Leorna, or what is better. Concretely:

- **Verify the current flow** and every claim above against the code (handoff, toolconnector claudecode/codex/cursor, login manager incl. `HandoffClient`, desktop bridge workers, startup sync, `cmd/`). Correct anything wrong.
- **Feasibility of each step**: what exists vs what's new; how big each piece is; hard parts per OS (Windows, macOS, Linux/WSL — the client ships on all). Can a CLI reuse the desktop app's stored sign-in and company selection safely? Is there an existing way to run the client headless/at login?
- **Control plane fit**: ingest limits, dedupe by session+seq, summary handling, private search, shares, project scoping, tenant/auth rules. Is periodic batched upload of every chat acceptable to the server as built (rate limits, storage, compaction job)? What server changes would background sync need (e.g. "what's new for this project since X")?
- **Alternatives to compare** against the proposal, honestly: e.g. hooks inside the tools (Claude Code SessionStart/Stop hooks, Codex equivalents) that push/pull automatically; an MCP server or skill the agent calls; a slash command; doing it all in the desktop app tray; local-only copy. Judge each on friction for the user, works-at-usage-limit, cross-machine, build cost, privacy.
- **Risks and decisions for Justin**: privacy/consent of uploading chats by default, secrets in transcripts, Cursor injection support, conflicts when two machines continue the same chat, cost.
- Read existing designs first so you don't reinvent: `leorna-control-plane/docs/superpowers/specs/*context*`, `docs/chat-sharing-legacy.md`, `leorna-client/handoff/README.md`, `~/.hermes/plans/leorna/handoff-leorna-chat.md`, `~/.hermes/plans/leorna/1k5ntztwv8w-handoff.md`, `~/.hermes/plans/leorna/86bcm901j-handoff.md` and any team-chat / context-memory plans there.
- Facts about how Claude Code, Codex and Cursor store and resume chats: confirm from the connector code and the installed tools' docs/`--help` where you can; say when something is unconfirmed.

## Output

Write `~/.hermes/plans/leorna/context-autoswitch-research.md`:
1. Verdict in 3–5 lines: is the proposal the best autonomous way, and if not, what is.
2. How it works today (verified, with file:line).
3. Recommended design and build order, each step: what it reuses, what's new, rough size, OS caveats.
4. Alternatives compared (a small table).
5. Server changes needed, if any.
6. Risks and the decisions only Justin can make.
7. Unconfirmed points.

Write it in plain English for Justin (non-native English reader): short sentences, no jargon without a one-line explanation. Return a short summary of the verdict and the report path.

## Rules

- Read-only: no edits outside the report file, no git writes, no network calls to Leorna servers, no running the desktop app. Running `go test` on existing packages is fine if it helps confirm behaviour.
- **Memory (Windows desktop):** a command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- **skill_lessons:** list reusable lessons (a gotcha, an approach that worked after one failed, a skill step that was wrong or missing) as `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory yourself. `enforce` is `none` or a one-line proposal for a check. An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
