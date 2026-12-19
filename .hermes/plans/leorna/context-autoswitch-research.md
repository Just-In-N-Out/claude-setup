# Autonomous context switching: research report

Date: 2026-12-16. Read-only research. Repos read on `main`: leorna-client `e4c72b5`, leorna-control-plane `6c18d71`. No code changed.

## 1. Verdict

- **Use a terminal command, but make it local-first.** On one computer, `leorna switch codex` should read the chat and write it into the other tool directly. It should not wait on the server. Today every switch goes to the server and back. That adds a sign-in that lasts only one hour, with no refresh, and a network call. It brings no benefit on one machine.
- **Use tool hooks to find "this exact chat".** Claude Code (and Codex 0.165, which has hooks) give each hook the chat's `session_id` and folder. A tiny hook can record "this terminal tab is running this chat". That replaces the planned always-on service that watches terminals.
- **Upload after the switch, in the background, when signed in.** Leorna still gets the chat for memory and search. A failed or signed-out upload never blocks the switch.
- **Always-on sync across computers comes last and stays opt-in.** It cannot be autonomous today: sign-in expires every hour (no refresh token), the server has no "list my chats" call, no way to delete your chats, no admin on/off switch, and nothing removes secrets. Each of these is server work.
- Cursor is not supported at all today (it can neither send nor receive a chat). Treat it as its own research story.

## 2. How it works today (verified)

**The panel.** "Continue a chat in another tool" in the desktop window (`cmd/leorna-client/frontend/dist/index.html:105-116`):
1. Open the Leorna window (it must be running).
2. **Choose project folder**: a native folder picker (`desktop/handoff.go:76-97`). The folder is kept only until Leorna closes (`desktop/handoff.go:21-23`).
3. Pick the chat from a list of the 20 newest chats in that folder (`desktop/handoff.go:99-136`, `toolconnector/claudecode/README.md` "Chats for a handoff").
4. Press **Continue in Codex** or **Continue in Claude Code**.
5. Press **Copy command** (`frontend/dist/handoff.js:86-91`), go to a terminal, paste, press Enter.

So the count of about 8 clicks is right, plus the folder picker's own clicks. It is one computer only. If the one-hour sign-in has expired, the user also signs in again in the browser.

**What the button does** (`desktop/handoff.go:142-195` calling `handoff.Send`, `handoff/send.go:73-116`):
1. Local checks: the target tool is installed and can receive a chat. The chat must belong to the chosen folder.
2. `handoff.Upload` (`handoff/upload.go:36`) sends the **whole** chat every time. Messages are numbered from 0 (`handoff/upload.go:103`), in batches of at most 1,000 messages and 1.5 MiB. The brief's "uploads only what's new" is **not** true today.
3. `handoff.Fetch` (`handoff/handoff.go:27`) downloads the same chat back from `GET /v1/client/context/sessions/{id}`.
4. `toolconnector.Inject` writes it into the other tool as a **new** chat. Its ID is a hash of the chat and the folder (`toolconnector/codex/README.md` lines 154-160; Claude Code README "Handoff session"). Each switch makes a new copy. Going back and forth makes a chain of copies, each holding the full history so far. Nothing is merged.
5. It shows `cd '<folder>' && codex resume <id>` or `claude --resume <id>` (`desktop/handoff.go:177-194`, `inFolder` at 200-205).

**Which tools.**
- Claude Code and Codex can both send and receive (`toolconnector/claudecode/claudecode.go:89`, `toolconnector/codex/capture.go:154`).
- Cursor can do neither. Its connector has no `Chats`/`ReadChat`, and `InjectSession` returns "unsupported" (`toolconnector/cursor/cursor.go:25-26, 52`). It only reads the Cursor editor's database for usage. The `cursor-agent` CLI's chat files are not read at all.

**Sign-in.**
- The token lasts **one hour** and there is no refresh token. See `leorna-control-plane/internal/clientauth/service.go:22` (`TokenTTL = time.Hour`), `login/manager.go:213` (the client refuses any token that lives longer than 1 h 1 min) and `README.md:347-356` ("this version has no refresh token").
- An expired token is deleted, and the user must sign in again in the browser (`login/manager.go:216-237`).
- The token is kept in the OS secret store under the service "Leorna Client" (`login/store.go:22-31`): Windows Credential Manager, macOS Keychain, or Linux Secret Service.
- The chosen company (server address and tenant) is in the local SQLite database at `<user config dir>/Leorna/leorna.db` (`application/application.go:41-47`).
- `HandoffClient` is the same token with a 32 MiB response limit instead of 64 KiB (`login/manager.go:261-269`).

**Project tagging.** The upload is tagged with the one project picked for Sync (`desktop/handoff.go:162-167`, `application/sync_store.go:18-22`). This happens even when the chat comes from a different folder. So a chat from folder X can be tagged with folder Y's project. This is a small existing bug.

**Background work in the app.** At startup the app runs one Sync check (with retries), a drift-report loop every 30 s to 5 min, and a content-usage upload every hour (`desktop/bridge.go:98-127`, `desktop/drift.go:86-129`, `desktop/content_usage.go:13`). There is no chat sync.
- There is no tray icon and no start-at-login.
- There is no command-line mode except `--dev-smoke-test` and `--verify-startup` (`cmd/leorna-client/main.go:27-58`).
- "Open tool" works only on Windows. It opens the tool in a new console window and cannot pass a resume argument (`application/open_tool_other.go:9-13`, `application/open_tool_windows.go:350-352, 407-408`).

**Server side.**
- Ingest: `POST /v1/client/context/events` (`internal/web/context_ingest.go:41-110`) takes at most a 2 MiB body and 1,000 events.
- Each chat is private to its uploader: (tenant, user, tool chat ID) maps to a hidden internal ID (`internal/store/postgres/context_private_sessions.go:12-23`).
- Messages are stored in ClickHouse, keyed by (tenant, session, seq). Sending the same seq again replaces it (`internal/knowledge/clickhouse/store.go:127`). Reads use `FINAL`, so you never see duplicates (`store.go:214-216`).
- The summary is rebuilt from each request on its own (`context_ingest.go:88`), so the newest request decides it.
- There is no rate limit on the context routes and no per-route scope check. Every client route only needs a valid client token (`internal/web/handler.go:265`, `client_auth.go:140-163`). The token's scope is named `bundle:read usage:write`, which does not mention chats.
- A nightly job at 03:00 UTC (`internal/knowledge/compaction/scheduler.go:34-36`) folds new messages into digests. If the admin set `LEORNA_GENAI_API_KEY`, it sends up to 96 KiB of each chat to an AI model. Transcripts are **not** cleaned of secrets first (`internal/knowledge/README.md:187`).
- There is no delete route for your own chats, no expiry (TTL) on stored chats, and no "list my chats" route. Search (`/v1/client/context/search`) works only when the AI key is set.
- Sharing (`/v1/client/context/shares`) shares one frozen copy of a chat with one project, on purpose. The client does not use it yet.

**Small doc drift.** `handoff/handoff.go:18-19` and the knowledge README say an unknown chat returns 200 with no messages. The server now returns **404** (`context_ingest.go:138-141`). The client then shows "unexpected server response (status 404)".

## 3. Recommended design and build order

### Step 1: `leorna switch <tool>`, local-first (same computer)
- **What the user does:** quit the tool in the terminal, type `leorna switch codex`. The target tool opens in the **same** terminal with the chat loaded. Nothing to copy or paste.
- **How it picks the chat:** use the terminal's current folder (go up to the folder where the chat started, because Claude Code looks chats up by exact folder). Then:
  1. the chat the Step 2 hook recorded for this terminal tab;
  2. otherwise the newest chat in this folder;
  3. if more than one chat changed in the last few minutes, show a short numbered list.
- **Reuses:** `available.DefaultProjectRegistry`, the `Chats`/`ReadChat` of both connectors, `toolconnector.Inject`, `SessionIDFor`, and the Windows tool finder in `open_tool_windows.go` (finds `claude.exe` and Codex's own exe without running `.cmd` shims).
- **New:** build the chat package locally from `ReadChat` events instead of the server round trip. It needs only an ID, a time and messages (`toolconnector/inject.go:28-41`). Add a small console program, `cmd/leorna`, that runs `claude --resume <id>` / `codex resume <id>` as a child process sharing the terminal.
- **Needs no sign-in and no network.** It works when Claude is at its usage limit, offline, and with an expired token.
- **Size:** one client story. Roughly 300–500 lines plus tests. Shipping the binary (installer puts it on PATH) is a second small story.
- **OS caveats:**
  - **Windows:** the desktop exe is a GUI program, so it cannot print to a terminal. Ship a separate console `leorna.exe`.
  - **Windows + WSL:** many developers (Justin too) run Claude Code inside WSL. Its chats are under `/home/<user>/.claude`, which the Windows app cannot see. They need a Linux build of `leorna` inside WSL. Because Step 1 needs no sign-in, it still works there. WSL usually has no Secret Service, so sign-in could not be saved there anyway.
  - **macOS:** call the app's own binary through a symlink, to avoid Keychain "allow access" prompts in later steps (inference, see section 7).
  - **Linux:** a plain binary.

### Step 2: hooks that record "which chat is in which terminal"
- A `leorna hook` subcommand that the tools call at session start, and when a turn ends or the session closes.
- Claude Code passes `session_id`, `cwd` and `transcript_path` to every hook as JSON. The hook writes one line to a small local file: terminal-tab ID, folder, tool, chat ID, time.
- **Terminal-tab ID:** `WT_SESSION` (Windows Terminal), `TERM_SESSION_ID` / `ITERM_SESSION_ID` (macOS), `TMUX_PANE`, otherwise the TTY name. A hook runs as a child of the tool, so it sees the same values.
- **Answers the "multiple terminals" question exactly:** `leorna switch` in tab 3 opens tab 3's chat.
- **Reuses:** nothing big. It is new but small, about 100–200 lines.
- **New writes into the user's own tool settings:** `~/.claude/settings.json` hooks, and Codex hooks. Sync today purposely skips `hooks` and writes only project settings (`toolconnector/claudecode/README.md`, "Skipped with a warning"). So installing hooks needs the user's explicit OK (one checkbox or one `leorna hooks install`). Another way: ship it as a Claude Code plugin.
- **Fallback:** without hooks, Step 1's "newest chat + short list" still works.
- **Size:** one client story. Codex's hook format must be checked first (section 7).

### Step 3: upload after the switch, never before
- After the target tool has started, `leorna switch` (or the desktop app, if open) uploads the source chat with the existing `handoff.Upload`, using the saved sign-in through `login.Manager.HandoffClient`.
- If the token has expired, or the server cannot be reached, keep a small "to upload" note and retry later. The desktop app's hourly worker can send these.
- **Fix the project tag at the same time:** send the Sync project only when the chat's folder is the Sync folder.
- **Optional:** remember the last uploaded message number per chat, so only new messages go up. Today's server accepts that, but then the summary covers only the newest part (`context_ingest.go:88`). That is acceptable, or the server can rebuild the summary from stored messages.
- **Reuses:** almost all of it. **Size:** small, about half a story.
- **CLI sign-in reuse:**
  - Windows: safe. Credential Manager has no per-program lock, the same user can read the token, and the company is read from `leorna.db`.
  - The CLI must open `leorna.db` **read-only**, or from the same version as the app. `application.Open` applies migrations, so an older or newer CLI could change the app's database (`application/application.go:49+`).

### Step 4 (later, opt-in): background sync and switching across computers
This needs the server changes in section 5 first, and Justin's privacy decision. Then:
- a background job, started at login (Windows: Startup/Run key; macOS: LaunchAgent; Linux: systemd user unit; all new), uploads new messages every few minutes, but only for folders the user turned on;
- on another computer, `leorna switch` (or a Claude Code session-start hook) asks the server "my newest chats for this project" and writes the chosen one in at that moment.

**Do not pre-write every chat into every tool all the time.** Each write makes a new chat copy with a new ID. It would fill each tool's resume list with "Handoff from …" copies. Pull only when the user switches.

Size: several stories across both repos (server: 2–3; client: 2), plus installer work for start-at-login.

## 4. Alternatives compared

| Option | Friction for the user | Works at usage limit | Across computers | Build cost | Privacy |
| --- | --- | --- | --- | --- | --- |
| Today's panel | About 8 clicks, app open, sign-in each hour | Yes | No | Done | Uploads one chosen chat |
| Proposal as written (server round trip + always-on sync + terminal-watching service) | Low once set up, but breaks every hour when sign-in expires | Yes | Yes, after server work | High | Uploads every chat by default |
| **Local-first CLI + hooks + upload afterwards (recommended)** | One command, same terminal, no sign-in | Yes | Not until Step 4 | Low (Steps 1–3) | Uploads only what you switch, after it works |
| Session-start hook that adds recent context to every new chat automatically | Zero: just open the other tool | Yes (runs in the new tool) | Only with Step 4 | Medium | Same as its source |
| MCP server or skill the agent calls | Low | **No**: the agent must answer, and at the limit it can't | With server work | Medium | Same |
| Slash command in the tool | Low | **No** for a normal command (it goes to the model). `! leorna switch` in Claude's shell mode runs locally but cannot open the other tool inside Claude | Same | Low | Same |
| Desktop tray app does it | Low, but app must run | Yes | With server work | Medium (no tray today; inference: Wails v2 has no built-in tray) | Same |
| Local copy only, never upload | One command | Yes | No | Lowest | Best, but Leorna gets no memory and no search |

The zero-friction "context ready when you open the tool" hook is a good **later** layer on top of the recommendation. It is not the first step: it gives the new tool text, not a real resumed chat, and its size limit is not confirmed.

## 5. Server changes needed

For Steps 1–3: **none.** The optional delta upload works as the server is built.

For Step 4 (all in leorna-control-plane, OpenAPI first):
1. **Long-lived sign-in for the client:** a refresh token or a device session that lasts weeks, can be revoked, and rotates. Today `TokenTTL = time.Hour` with no refresh. Without this, no background job can stay signed in.
2. **List my chats:** `GET /v1/client/context/sessions?projectId=&since=&limit=` returning the caller's own chat IDs, tool, title, last update and message count. The data is already grouped this way in ClickHouse (`clickhouse/store.go:277`).
3. **Delete my chat:** `DELETE /v1/client/context/sessions/{id}`, plus a retention period (no TTL today).
4. **Admin switch:** a tenant setting "allow chat upload" that the client reads before uploading. Optionally a `context:write` scope instead of riding on `usage:write`.
5. **Limits:** a per-user rate limit and size quota on `/v1/client/context/events` (none today). Optionally `lastSeq` in the ingest reply, for delta uploads.
6. **Summary:** rebuild the summary from stored messages when uploads are partial.
7. **Cost:** with the AI key set, the nightly job summarises every chat that changed. Background upload of every chat makes that grow with all chats, not just switched ones.
8. Small: document the 404 for unknown chats (client and README still say 200).

## 6. Risks and decisions only Justin can make

1. **Upload by default or not?** Recommendation: the switch never needs to upload first. Upload afterwards, for switched chats only. Whole-folder background upload is opt-in per folder, with a company admin switch.
2. **Secrets in chats.** Nothing removes them today, on either side. Decide: add a client-side secret scrub (for example gitleaks-style rules) before any upload, or keep upload to switched chats only until then.
3. **Installing hooks** into the user's own `~/.claude` and Codex settings. This is a new kind of write. Ask once, with a clear on/off.
4. **Cursor:** add it as its own story (read and write `cursor-agent` CLI chats), or leave it out for now.
5. **Two computers continuing the same chat:** each switch makes a new copy, so nothing ever overwrites. Chats can fork into two branches, and the newest one wins in "my newest chats". Accept that, or show both.
6. **Where the CLI lives:** a separate `leorna` console program on PATH (needed on Windows), and a Linux build for WSL users.
7. **Codex format change:** Codex 0.165 has an in-progress feature `background_paginated_rollout_migration` and a `migrate-rollouts` command ("to paginated thread history"). The connectors read `rollout-*.jsonl`. A future Codex could break reading and writing.

## 7. Unconfirmed points

- Codex hook events and their input: the feature `hooks` is "stable / on" in codex-cli 0.165.0 (`codex features list`, throwaway home). Which events exist and whether they pass the session ID was **not** checked.
- Claude Code hooks: the binary 2.1.349 contains `SessionStart`, `SessionEnd`, `UserPromptSubmit`, `transcript_path` and `additionalContext`. Field details are from Claude Code's hook docs, not run here. Whether hooks run while the account is at its usage limit was not tested. They run on the computer before any model call, so they should.
- The size limit on text a session-start hook can add to context was not checked.
- Terminal-tab IDs (`WT_SESSION`, `TERM_SESSION_ID`, `ITERM_SESSION_ID`, `TMUX_PANE`) and whether hook processes inherit them come from general knowledge. Test them on each OS.
- macOS Keychain prompting a separate CLI binary for an item the app created is an inference.
- Wails v2 having no built-in tray is an inference.
- Cursor CLI: `cursor-agent --help` shows `--resume [chatId]` and `--continue`. Where it stores chats, and whether a chat can be written into it, is unknown. Cursor editor hooks were not checked.
- The time and size estimates above are rough. They come from reading the code, not from past receipts.

## Justin's decisions (2026-12-16)

- **Cursor:** out of scope. Cursor is gone from the product.
- **Hooks:** Leorna may install hooks into the user's Claude Code and Codex settings, but asks the user first.
- **Upload by default:** yes. Secrets must be removed before any upload.
- **Two computers on one chat:** splitting into two copies is accepted.
- **Upload project tag (the Sync-project tag bug):** not a concern for now.
- **Routing:** every switch goes through the control plane, even on one computer. No local-only switch.
- **Sign-in:** must be persistent (no sign-in again every hour). Design to follow.
- **Past chats:** never uploaded unless the user picks them ("Add older chats").
- **User choice:** setup card after sign-in (Folders I choose / Ask for each new folder / All new chats), then a Chats section listing folders Leorna found with on/off switches, per-chat private/upload/delete, pause. Everything changeable later.
- **Sign-in lifetime:** no limit until sign-out.
- **Chat retention on the server:** 1 year.
- **Admins see:** only what is uploaded (nothing that stays on the computer).

## Note (2026-12-16, after the research)

Branch `feat/context-autoswitch` created from `main` in both repos (client `df3d620`, control plane `0494fca`); not checked out, no planner yet. Client `main` moved since this research (`e4c72b5..df3d620`): it now shares and imports teammate chats in the desktop client (`f5cee44`), documents private sessions (`cea3fc9`), and changed Sync/Restore native writes. The planner must re-check sections 2–5 against the new `main`.
- **2026-12-17:** Justin chose to build on Yan's UI redesign (PR #55, draft, branch `feat/client-user-friendly-ui-20261216`, commit `b9e5933`, contains client `main` `df3d620`). Client `feat/context-autoswitch` now points at `b9e5933` with no upstream (so a push can never land on Yan's branch). New chat-upload UI goes in PR 55's Chats view (upload settings, folders, chat list) and the setup card in Account & tools. If PR 55 changes before merge, rebase onto it. Control plane `feat/context-autoswitch` stays on `main` `0494fca`.

## Cards (Sprint 13, created 2026-12-17, assigned to Justin; one Full pipeline each, story by story)

1. 1k5ntzu0b0k: Engineers stay signed in to the client until they sign out (client + control plane). First.
2. 1k5ntzu0b0p: Coding chats upload to Leorna in the background, with secrets removed (client + control plane). After 1.
3. 1k5ntzu0b0q: Engineers switch a chat to another coding tool with one terminal command (client). After 1.
4. 1k5ntzu0b0t: Leorna switch picks the exact chat of the terminal it runs in (client). After 3.
5. 1k5ntzu0b0u: Engineers choose which chats upload to Leorna (client UI on PR 55). After 2.

## Draft team message (ClickUp channel "Leorna", not posted; Justin hasn't said "post")

> **Context switching: making it automatic**
>
> • Sign in once, stay signed in
> • Chats upload in the background, secrets removed
> • You choose which folders and chats go up
> • `leorna switch codex` to continue in another tool
> • It picks the chat from the terminal you're in, even with several open
> • Works across computers
- **Stacking rule (Justin, 2026-12-18):** the five stories never merge or bring in `main`; each builds on the previous story's branches (story 2 on story 1's, story 3 on story 2's, …).
- **Large chats (1k5ntzu0b0p planner, 2026-12-18):** chats over 32 MiB are normal on the desktop (2 of 17 Claude Code chats, largest 176 MiB; largest Codex chat 81.5 MiB), and today's hand-off readers refuse them (`toolconnector/claudecode/chats.go:164`, `toolconnector/codex/chats.go:133` on client `8170bb8`). Stories 3–5 (switch command, "Add older chats") must read from a position, not the whole file.
- **2026-12-18 night:** Justin went to sleep. Story 1 done on our side (in verification, evidence on ClickUp; AC11 + "make a PR" owed). Story 2: control plane MOVE ON at 249e35d; client fixer 1 running (6 findings). Story 3 planner started overnight (`briefs/1k5ntzu0b0q-leorna-switch-planner.md`); its plan waits for Justin's "go". Story 2's live checks need the server upgraded by an installer resume, which needs Justin to pick justin-context in the installer window: morning.
- **Story 3 plan ready (2026-12-19 ~00:00):** `~/.hermes/plans/leorna/1k5ntzu0b0q-leorna-switch.md`, client only (no control-plane or contract change), base = story 2's client head (moving; builder re-reads). 10 agent-run ACs + AC11 (live). Q1–Q7 with ⭐. Waits for Justin's "go". Probes kept in `evidence/1k5ntzu0b0q/planner/probes/`.
