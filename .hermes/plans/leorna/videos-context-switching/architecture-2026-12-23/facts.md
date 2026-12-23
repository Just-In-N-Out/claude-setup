# Facts for the stick figure architecture video (2026-12-23)

Read only, on these commits:
- **CJ** = leorna-client `1k5ntzu0vj1-codex-settings` @ `d1b90f4`
- **CB** = leorna-client `1k5ntzu0vgc-switch-back-continues-chat` @ `33b7c28`
- **S** = leorna-control-plane `1k5ntzu0xe6-revoke-deletes-copy` @ `b712447`

Line ids are those of `video.json`.

| Line | Claim (voice or label) | Proof |
|---|---|---|
| 1.2 | Two tools on one computer: Claude Code and Codex | CJ `chatupload/sources/sources.go:41-52` (`~/.claude`, `~/.codex`) |
| 1.3 | The Leorna helper works in the background | CJ `chatupload/runner.go:69-71`, `:58` (a cycle every 3 minutes); `handoff/README.md:92-95` |
| 1.4 | The company's own Leorna server | CJ `chatupload/switch.go:56` ("your company's Leorna server"); `onboarding/resolve.go:31,86` (the company's own domain) |
| 2.x | Read, take secrets out, send, read back, write, open | CJ `chatupload/switch.go:410-574` (steps 1 to 10); secrets: `handoff/upload.go:406-423` |
| 2.x label | "A switch always goes through the server" | CJ `chatupload/switch.go:51` |
| 2.4 | In testing, not released yet | `git ls-tree origin/main` (client, 2026-12-16) has no `chatupload/`; no release tag has it |
| 3.1 | Each tool keeps chats in files of lines, each in its own shape | CJ `toolconnector/claudecode/README.md:179-181` (`projects/<folder>/<session>.jsonl`), `toolconnector/codex/README.md:245-246` (`rollout-*.jsonl`) |
| 3 label | Claude Code's line: `type: user, message: {role, content}` | CJ `toolconnector/claudecode/handoff.go:69-81,106-107` |
| 3 label | Codex's line: `type: event_msg, payload: {type: user_message, message}` | CJ `toolconnector/codex/inject.go:188-189`; `toolconnector/codex/README.md:267-269` |
| 3.2 | One common form: who, text, time, number | CJ `toolconnector/types.go:56-65`; `handoff/upload.go:411-431` (`Seq, Role, Content, At`); numbered from 0 |
| 4.1 | The person chooses folders and can mark a chat private | CJ `chatupload/settings.go:64-72,109-115`; `chatupload/decide.go:45-82` |
| 4.2 | A private chat: a switch asks first, default no | CJ `chatupload/decide.go:94-98,113-118`; `chatupload/switch.go:57,697-702` |
| 4 label | The company can turn upload off | CJ `chatupload/switch.go:467-483`; S `internal/web/context_ingest.go:56-68` |
| 4.3 | Secrets it finds become a marker, before sending | CJ `handoff/upload.go:406-423`; `handoff/README.md:131-135` |
| 4 label | `password: [removed secret: password-label]` | CJ `scrub/scrub.go:307`; `scrub/scrub_test.go:153` |
| 4.4 | It finds them by their shape and can miss one | CJ `handoff/README.md:152-157` |
| 5.1 | HTTPS: only an https address is accepted | CJ `onboarding/resolve.go:31-46` (an `http://` address is refused), `:51`, `:86`, `:103`; checked again for every client: `login/manager.go:156-160`. No loopback exception in this path (the only one is in the separate admin tool `cmd/import-content-usage/main.go:135-144`) |
| 5.2 | The server's certificate is checked | CJ: `http.Client` with Go's standard transport (`login/manager.go:94-97,148-155`, `chatupload/app_cgo.go:46`, `desktop/bridge.go:93`); no `InsecureSkipVerify` or own TLS settings outside tests |
| 5 label | Redirects are not followed | CJ `login/manager.go:146-150` |
| 5.3 | Sign in once, in the browser | CJ `login/manager.go:167-199`; S `internal/clientauth/README.md:3-6,28-36` (no time limit) |
| 5.4 | Kept in the computer's secure store, not in a plain file | CJ `login/store.go:18-29` (Windows Credential Manager, macOS Keychain, Linux Secret Service) |
| 5.5 | A pass that lasts at most one hour, renewed by itself | CJ `login/manager.go:324-328`, `login/renew.go:15-18,37-56`; S `internal/clientauth/README.md:33-36` |
| 5 label | The pass goes only to the company's own server | CJ `login/renew.go:301,325` and `login/README.md` (request wrapper) |
| 5.6 | A long chat goes in parts, up to 1,000 messages or 1.5 MB each | CJ `handoff/upload.go:22-29,440-456` (1.5 MiB) |
| 5.7 | Sent twice, stored once | CJ `handoff/upload.go:31-34`; S `internal/knowledge/README.md:41-42,75-77` |
| 5.8 | Slow or broken line: waits, tries again, in smaller parts | CJ `handoff/again.go:12-14` (1 s, then 3 s), `:58-73`; `handoff/upload.go:121-147` (two halves) |
| 5 label | Then it stops and says so, nothing is switched | CJ `handoff/again.go:84-92`; `chatupload/switch.go:51,318-319` |
| 6.1 | Person and company come from the sign-in, never from the body | S `internal/knowledge/README.md:69-71`; `internal/web/context_chat_upload.go:14-15` |
| 6.2 | ClickHouse: messages | S `internal/knowledge/README.md:36-47`; `internal/knowledge/clickhouse/store.go:122-127` |
| 6.3 | MongoDB: summaries | S `internal/knowledge/README.md:51-61` |
| 6.4 | Postgres: who owns each chat, and shared copies | S `internal/store/postgres/context_private_sessions.go:15-33`, `context_shares.go:24-60,85` |
| 6.5 | Only the uploader can open a chat through Leorna; others get "not found" | S `internal/web/context_chat_upload.go:38-39`; `internal/knowledge/README.md:100-101`; `context_private_sessions.go:51-61`; search too: `internal/web/context_memory.go:82-97` |
| 6.6 | Deleted one year after the last upload | S `internal/knowledge/retention/purge.go:14-15`; `internal/knowledge/README.md:153-157` |
| 6 label | AI summaries: optional, off until an admin sets a key | S `internal/knowledge/README.md`, "Context memory" ("Optional, and off until an administrator sets `LEORNA_GENAI_API_KEY`") |
| 7.1 | `leorna switch codex` | CJ `chatupload/switch.go:40,216-223` |
| 7.2 | Sends what the server does not have, then reads the whole chat back | CJ `chatupload/switch.go:502-519,725-749` |
| 7.3 | No AI in the translation; same words, other wrapping | CJ `toolconnector/codex/README.md:141-154` and `toolconnector/claudecode/README.md:247-258` (pure functions; the event's text as content); `toolconnector/codex/inject.go:186-193`; the exceptions are 4.3 (a removed secret) and a message too long for one request, which keeps its end (`handoff/README.md:75-76`) |
| 7.4 | Message by message, in order: the text of each event is written into Codex's own lines (`user_message`, `agent_message`) | CJ `toolconnector/codex/inject.go:182-193`; `toolconnector/codex/README.md:141-154`. The picture shows one of the two lines Codex gets per message |
| 7.6 | Opens the new chat in the same terminal | CJ `chatupload/switch.go:543-574`; inside WSL the script does it (`chatupload/command/wsl.go:65-88`) |
| 7.7 | Coming back into the original chat: being built | CB `chatupload/switch_back.go:61-104`, not on `origin/main`; on CJ every switch still writes a new chat (`toolconnector/codex/switched.go:40-56`) |
| 8.1, 8.2 | The new AI gets the chat as text to read: a hidden note first, then the messages | CJ `toolconnector/codex/inject.go:182-193,205-216` ("The messages that follow are that earlier conversation; continue the work from where it stopped."); `toolconnector/claudecode/README.md:243-256` |
| 8.3 | The copy has every message | CJ `chatupload/switch.go:895-916` ("Copied all N messages"); `toolconnector/internal/chat/split.go:19-22`. Said of the copy, not of the screen: Codex shows all of it, but Claude Code's screen begins at its summary line (`switch.go:914-915`) |
| 8.4 | A long chat: the newest whole messages that fit, plus the chat's own last summary when it has one | CJ `toolconnector/internal/chat/split.go:13-17,45-83`; `toolconnector/codex/inject.go:172-176,184-186`; `toolconnector/claudecode/handoff.go:199-239` |
| 8 label | 256 KB of text, summary included, about 65,000 tokens | CJ `split.go:14` (`256 << 10`), `:74`; tokens: an estimate of 4 bytes each (plan-approved.md of 1k5ntzu0v9x, Q1 and l. 210) |
| 8 label | It is told in which file the older part is | CJ `toolconnector/codex/inject.go:217-220`; `toolconnector/claudecode/README.md:262-264` |
| 8.5 | Not copied: tool steps and their output, thinking, pictures | CJ `chatupload/switch.go:900`; `toolconnector/claudecode/README.md:191-195`; `toolconnector/codex/README.md:263-265` |
| 8.6 | It opens in the chat's own folder | CJ `chatupload/switch.go:554,569,934-936`; the writer records that folder (`toolconnector/codex/switched.go:24-40`). That both tools read files in their folder is how they work |
| 9.2 | A hook is a command the tool itself runs at a moment | CJ `chatupload/terminals/notes.go:1-5`; `chatupload/toolhooks/items.go:52-59` (`"type": "command"`) |
| 9.3 | One hook per tool, `SessionStart`: a chat starts or is opened again | CJ `chatupload/toolhooks/items.go:30-36`; `chatupload/terminals/notes.go:76-93`; `README.md:1267-1277` |
| 9.4 | One line on this computer: chat and terminal; no chat text, no network | CJ `chatupload/terminals/notes.go:5-7,40-55,97-116`; `chatupload/terminal_hook.go:9-34` |
| 9 label | `terminals.jsonl`; no readable folder name | CJ `chatupload/terminals/notes.go:25-27`; `rule.go:186-195` (Codex screens: a SHA-256 of the folder) |
| 9.5 | The switch reads the notes and takes the chat last used in this terminal | CJ `chatupload/terminal_pick.go:110-146,331-345`; `README.md:1259-1261,1327-1329` |
| 9.6 | More than one could be meant: a short list (5 at most), Enter takes none | CJ `chatupload/terminal_pick.go:346-350,370-437`; `switch_locate.go:24` |
| 9 label | Example: Codex on Windows does not name the tab | CJ `chatupload/terminals/rule.go:109-124` |
| 9 label | The words of the list: "More than one Codex chat of this folder could be the one you mean", "Choose 1 to 2:" | CJ `chatupload/terminal_pick.go:417,431` |
| 9.7 | Optional: `leorna hooks on` / `off`; Codex asks once to trust it | CJ `chatupload/terminal_hooks.go:11-16,88-90`; `README.md:1281-1294,1312-1314` |
| 9.8 | Without it: the newest chat of the folder; asks when several changed in the last 10 minutes | CJ `chatupload/switch.go:577-579,603-649`; `switch_locate.go:23,57-59` |
| 10.1 | Sharing is a separate, explicit step, with a project; a copy of its own | CJ `handoff/README.md:164-169`; S `internal/web/context_shares.go:91-168` |
| 10.2 | A teammate with access to the project imports it into their own tool | CJ `handoff/README.md:180-184`; `handoff/share.go:149-176`; S `context_shares.go:217-250` (access checked at each read) |
| 10.3 | Taking a share back also deletes the server's copy: being built; imported copies stay | S `internal/web/context_shares.go:252-281`, `internal/knowledge/README.md:139-142`, only on branch `feat/1k5ntzu0xe6-revoke-deletes-copy`; CJ `handoff/README.md:184-185` |

## Not said, because the code does not prove it or only partly
- Encryption of stored data, and where HTTPS ends in the hosting: not in the repo.
- MongoDB's own connection: HTTPS/TLS depends on the address the operator sets (S `internal/knowledge/mongo/store.go:63-69`). For Postgres (outside dev mode) verified TLS is enforced (S `internal/config/runtime.go:116-126`) and for ClickHouse HTTPS (S `internal/knowledge/clickhouse/store.go:70-73`); left off the video so that nobody takes it for all three.
- Whether AI summaries are switched on for the live server.
- "End-to-end encrypted", "nobody can read it", "all secrets are removed": not true or not provable, so not said.
