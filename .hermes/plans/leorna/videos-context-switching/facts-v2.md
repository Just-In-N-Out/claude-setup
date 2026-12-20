# facts.md (v2): every on-screen label and narration claim, and what proves it

Read-only, at fixed SHAs (never checked out):
- CP = `~/Leorna/leorna-control-plane` @ `249e35df0cc9fa17e4ac785d1b9f403905632bdb`
- CL5 = `~/Leorna/leorna-client` @ `339aa234c290e6203fcebf504e0bb4227e21194d` (story 5, on 2–3)
- CL4 = `~/Leorna/leorna-client` @ `6f6156f489c656e3e819f85bb5b18e5862a231a7` (story 4)
- CL1 = `~/Leorna/leorna-client` @ `8170bb8` (story 1, `feat/1k5ntzu0b0k-persistent-sign-in`)
- OAS = CP `contracts/control-plane.openapi.yaml` (the client's copy CL5 `api/control-plane.openapi.yaml` has the same paths at the same lines 410/474/521)


v2 reuses every v1 row below (same SHAs). The v1 section names follow v1's scene order; v2 plays them in the data's order: 0 big picture → 1 S1 sign-in → 2 S5 choices → 3 S2 upload → 4 S4 hook → 5 S3 switch → 6 server → 7 recap. Rows added or reworded for v2 are in "v2 additions" at the end.
## Scene 1: the cast, how it travels
| Label | Proof |
|---|---|
| "HTTPS" (every call to the company server) | CL5 `onboarding/resolve.go:86` origin is `"https://" + domain`; `:103` refuses a backend URL whose scheme is not `https`; CL5 `login/manager.go:179` sign-in URL must be `https` on the same host |
| "JSON" bodies | OAS every client endpoint `content: application/json`; CP `internal/web/context_ingest.go:46-49` refuses a body that is not `application/json` |
| "Authorization: Bearer <access pass>" | OAS `:1546-1550` `clientBearer: type http, scheme bearer`; CL5 `login/manager.go:145-147` sets `Authorization: Bearer <token>` |
| "only to the company's own server" (pass) | CL1 `login/README.md:17-18` the request wrapper adds the pass only for the company's own server |
| Engineer's computer (Windows · WSL), company's Leorna server | diagram; CL5 `chatupload/sources/sources.go:1-4` local tool homes plus WSL homes |

## Scene 2: S1 stay signed in
| Label | Proof |
|---|---|
| `POST /v1/client/authorizations` `{ tenantId, codeChallenge }`, no pass (security: []) | OAS `:7-17`, schema `ClientAuthStart` `:1873-1879`; CL1/CL5 `login/manager.go:172` |
| reply `{ deviceCode, userCode, verificationUri }` | OAS `ClientAuthGrant` `:1880-1888` |
| browser approves at `/client/authorize` | CL5 `login/manager.go:179` (verification path must be `/client/authorize`, query `user_code` only) |
| `POST /v1/client/device-sessions` `{ deviceCode, codeVerifier, deviceSecret, refreshChallenge, … }` | OAS `:55-67`, schema `ClientDeviceSessionStart` `:1896-1906`; CL1 `login/manager.go:230` |
| reply `{ accessToken, expiresAt }`, 1-hour pass | OAS `ClientToken` `:1927-1937`; CP `internal/clientauth/service.go:25` `TokenTTL = time.Hour` |
| Windows Credential Manager (OS secure storage), never a plain file | CL1 `login/store.go:7,18-29` (go-keyring "Leorna Client"); CL1 `login/README.md:23-24` |
| `POST /v1/client/device-sessions/refresh` `{ deviceSecret, refreshVerifier, nextRefreshChallenge }` | OAS `:79-91`, schema `ClientDeviceSessionRefresh` `:1907-1914`; CL1 `login/renew.go:164` |
| renewed 5 min early | CL1 `login/renew.go:18` `renewEarly = 5 * time.Minute` |
| one renewer at a time: shared file lock | CL1 `login/README.md:21-22` (`flock` / `LockFileEx`); `login/renew.go:20,76-81` |
| shared by app, helper, `leorna switch` | CL1 `login/README.md:21` "the lock every Leorna program on the computer shares"; CL5 `chatupload/switch.go:313-314` switch connects with the same sign-in |
| sign out: `POST /v1/client/device-sessions/revoke` | OAS `:105-117`; CL1 `login/signin.go:100` |

## Scene 3: S4 the exact chat (all local)
| Label | Proof |
|---|---|
| `SessionStart` hook in Claude Code `settings.json` / Codex `hooks.json` | CL4 `chatupload/toolhooks/items.go:31-35`; `chatupload/toolhooks/splice.go:4,229-249` |
| runs `leorna hook claude-code` / `codex`, reads the tool's JSON `{ session_id }` on stdin | CL4 `chatupload/terminal_hook.go:9-21`; `chatupload/terminals/notes.go:69-81` |
| appends 1 line to `terminals.jsonl`, `{ tool, session, term }`, mode 600 | CL4 `chatupload/terminals/notes.go:25-27,40-55,97-99` |
| no folder name, no chat text; no network | CL4 `chatupload/terminals/notes.go:5-7`; `chatupload/terminal_hook.go:11-13` ("opens neither the sign-in, the database nor the network") |
| asked once: "Add it? [y/N]"; `leorna hooks off` | CL4 `chatupload/terminal_hooks.go:12,21,70-83` |

## Scene 4: S2 + S5 background upload, your choices
| Label | Proof |
|---|---|
| app ⇄ helper share `chats.db` (local SQLite, mode 600) | CL5 `chatupload/store.go:14,25,61-70`; CL5 `chatupload/view.go:71` (the app's Chats view opens the same `chats.db`) |
| choices: only folders I choose / ask me / all, pause, private | CL5 `chatupload/settings.go:64-77` (`ModeFolders`, `ModeAsk`, `ModeAll`, `SetPaused`); `handoff/README.md:164-165` (chat marked private) |
| `GET /v1/client/context/policy` → `{ uploadEnabled, retentionDays }` | OAS `:521-532`, `ContextUploadPolicy` `:1715-1727`; CL5 `handoff/README.md:95-97` |
| reads `~/.claude/projects/…/*.jsonl` and `~/.codex/sessions/…/rollout-*.jsonl` | CL5 `chatupload/sources/sources.go:40-42`; `toolconnector/claudecode/tail.go:112`; `toolconnector/codex/README.md:141-142,231` |
| removes secrets on the computer: gitleaks rules + 7 Leorna rules → `[removed secret: …]` | CL5 `handoff/upload.go:288` (`scrub.Text` on every message, "plan D6's one door"); `handoff/README.md:127-131` |
| `POST /v1/client/context/events` `{ tool, sessionId, events: [{ seq, role, content, at }] }` | OAS `:410-420`, `ContextEventsBatch` `:1690-1708`, `ContextEvent` `:1668-1689` |
| only new messages (numbered from what the server has) | CL5 `handoff/README.md:93-96` (`UploadNew` … `firstSeq`) |
| ≤ 1,000 messages · ≤ 1.5 MiB per request | CL5 `handoff/README.md:72-73`; OAS `:1706` `maxItems: 1000`; CP `context_ingest.go:66` (2 MiB server read limit) |
| reply `200 { messageCount }` | OAS `ContextIngestResult` `:1728-1738` |
| every 3 min; offline → retry 3, 6, 12, 24, 30 min | CL5 `chatupload/runner.go:49,57,139-144` |

## Scene 5: S3 `leorna switch codex`
| Label | Proof |
|---|---|
| ④ `leorna switch codex` finds this terminal's chat in `terminals.jsonl` | CL4 `chatupload/terminals/notes.go:2-5`; CL4 `chatupload/switch.go:314-320,445` (`terminalChat`, "this terminal's") |
| ⑤ `POST /v1/client/context/events`: only what the server lacks | CL5 `chatupload/switch.go:359-366` ("6. Send what the server does not have"); `handoff/README.md:115-117` |
| ⑥ `GET /v1/client/context/sessions/{sessionId}` → `{ messages, pack }` | OAS `:474-490`, `SessionContext` `:1782-1803`; CL5 `chatupload/switch.go:372-376,562` (`handoff.FetchContext`) |
| writes `~/.codex/sessions/YYYY/MM/DD/rollout-….jsonl` | CL5 `chatupload/switch.go:381-387` (`codex.WriteSwitched`); `toolconnector/codex/README.md:141-142` |
| ⑦ runs `codex resume <chat>` in this terminal (local process) | CL5 `chatupload/switch.go:61-75,399-407`; `chatupload/app_cgo.go:18-19` (`application.RunToolHere`) |
| both directions (`claude --resume <id>`) | CL5 `chatupload/switch.go:61-75`; `handoff/README.md` Send tests `TestSendHandsACodexChatToClaudeCodeThroughTheServer` |

## Scene 6: on the server
| Label | Proof |
|---|---|
| messages → ClickHouse; summaries/packs → MongoDB; owners + switch → Postgres | CP `internal/web/context_ingest.go:22,28` (ClickHouse MessageStore, Mongo ContextStore); CP `internal/web/context_chat_upload.go:14-15` ("the Postgres store") |
| private to its owner (another person's chat answers 404) | CP `internal/web/context_chat_upload.go:36-39` |
| kept 365 days | CP `internal/knowledge/retention/purge.go:15` `Days = 365`; `context_chat_upload.go:74` |
| `DELETE /v1/client/context/sessions/{sessionId}` → `204` | OAS `:500-514`; CP `context_chat_upload.go:35-60`; CL5 `handoff/upload.go:244` |
| admin: `POST /admin/chat-upload/switch` (admin's browser session, admins only) | CP `internal/web/handler.go:305` (`requireSession(requireAdmin(…))`); `chat_upload_admin.go:96,207` |
| upload refused: `403 CHAT_UPLOAD_DISABLED` | CP `internal/web/context_ingest.go:55-64`; CL5 `handoff/upload.go:108-109` |

## Left off on purpose
- Server host, tenant id, device/user codes, token values: never shown (brief rule).
- Exact WSL routing of `leorna switch` (`--wsl-*` flags through `wsl.exe`): true but not needed for the picture.
- Search/share endpoints (`/v1/client/context/search`, `/shares`): not part of these five stories' flow.

## v2 additions (labels and narration claims new in v2)
Plans read as design records (not code): P-b0k = `~/.hermes/plans/leorna/1k5ntzu0b0k-persistent-sign-in.md`, P-b0p = `…/1k5ntzu0b0p-background-chat-upload.md`, P-b0q = `…/1k5ntzu0b0q-leorna-switch.md`, P-b0t = `…/1k5ntzu0b0t-switch-exact-chat.md`.

| Label or claim | Proof |
|---|---|
| "PKCE, SHA-256" on `POST /v1/client/authorizations` | CL1/CL5 `login/manager.go:198-199` (`challenge(verifier)` = base64url SHA-256); OAS `:10` "Start proof-bound desktop sign-in" |
| "sign in once with a device code, a bit like on a TV" | OAuth-style device grant: OAS `ClientAuthStart` reply `deviceCode, userCode, verificationUri, interval`; browser approval at `/client/authorize` (row above) |
| `← { accessToken (Bearer), scope, expiresAt }` | OAS `ClientToken` `:1927-1937` (`tokenType: Bearer`) |
| "never accepted by admin or browser APIs" | OAS `:1550` "Desktop token scoped to bundle:read and usage:write; never accepted by admin/browser APIs" |
| "sign-in calls follow no redirects" | CL5 `login/manager.go:131-135` (`CheckRedirect` → `http.ErrUseLastResponse`); `onboarding/resolve.go:80-82` |
| "each renewal secret works only once, so a copied one signs that computer out" / "rotating secret: each verifier accepted once" / "reuse ⇒ device session ended, logged" | CP `internal/clientauth/README.md:67` (reuse → session signed out, passes deleted, audit `client_device.reuse`, 400 `invalid_grant`), `:88` `TestClientDeviceSessionRenewRotatesAndDetectsReuse`; CP `internal/clientauth/service.go:101`; `internal/store/postgres/client_auth.go:259,263`; OAS `:1913` "each verifier is accepted once"; P-b0k Playback l.49, D1 l.174-183 |
| "lasts until you sign out" | P-b0k Playback l.49 (no time limit on the saved sign-in); sign-out row above |
| "tails JSONL from a saved offset" / "only complete new lines" | CL5 `toolconnector/claudecode/tail.go:56` ("ReadTail reads complete lines after state.Offset"); `chatupload/runner.go:502-531` |
| "gitleaks 8.30.1 rules + 7 Leorna rules", "one code path for every upload" | CL5 `handoff/README.md:127-131`; `handoff/upload.go:288` ("plan D6's one door") |
| "Messages go up numbered, so sending one twice is harmless" / "idempotent: one row per (chat, seq)" | CP `internal/knowledge/README.md:40-41` (ReplacingMergeTree ORDER BY (tenant_id, session_id, seq): replays are idempotent), `:75`; P-b0p D1 |
| "offset moves only after 200 OK" / "It only moves on after the server says OK" | CL5 `chatupload/runner.go:59-61` ("A chat's position moves only after the server said OK"), `:449`, `:488` |
| "retry 3 → 6 → 12 → 24 → 30 min (±20 %)", "honors Retry-After, up to 1 h" | CL5 `chatupload/runner.go:54,57,139-144` (`backoffSteps`, `0.8 + 0.4*jitter`, `maxRetryAfter = time.Hour`) |
| "checks every three minutes" | CL5 `chatupload/runner.go:49-50,128-137` (3 min ± 30 s) |
| "If the company allows upload" (policy first) | CL5 `handoff/README.md:95-97`; P-b0p D7 (policy cached 15 min; `runner.go:51` `policyMaxAge = 15 * time.Minute`) |
| "one folder, several terminals" (why the hook exists) | P-b0t Playback and D1; CL4 `chatupload/terminals/notes.go:2-5` |
| "even when Claude has hit its limit" | P-b0q Playback (must work when Claude hit its usage limit) |
| "same token and upload code as the helper" | CL5 `chatupload/switch.go:313-314` (same sign-in); P-b0q D6 (reuses the runner's upload step); `chatupload/switch.go:359-366` |
| "one tool-neutral pack, for either tool" / "The server keeps one neutral format, tied to neither tool" | CP `docs/superpowers/specs/2026-09-30-context-knowledge-base-design.md:3-20` ("tool-agnostic canonical ContextPack"); OAS `SessionContext` `:1782-1803` (`pack`) |
| "renders the pack as Codex JSONL", "then runs: codex resume <chat>" | CL5 `chatupload/switch.go:381-387,399-407` |
| ClickHouse "full history, one row per seq"; MongoDB "context pack, tool-neutral, used for hand-off"; Postgres "who owns each chat · upload switch" | CP `internal/knowledge/README.md:3-8,40-41`; design doc `:3-20` (Mongo = knowledge base / handoff source, ClickHouse = durable, queryable history); CP `internal/web/context_chat_upload.go:14-15`; P-b0p D8 (`context_private_sessions`, `chat_upload_settings`) |
| "tenant + owner from the token, never from the request body" | CP `internal/web/context_chat_upload.go:14-15` ("Every call takes the signed-in person; the tenant never comes from a body") |
| "each chat belongs to one person in one company, decided by the pass" | same as the row above; "another person's chat → 404" CP `context_chat_upload.go:36-39` |
| `DELETE …` "← 204 · the chat and all made from it" | CP `internal/web/context_chat_upload.go:35-36` ("deletes one of the caller's uploaded chats and everything the server made from it") |
| "else deleted 365 days after its last upload" / "kept for one year" | CP `internal/knowledge/retention/purge.go:1-2,15`; admin page text in `internal/web/chat_upload_admin.go` template ("Chats are deleted one year after their last upload") |
| `POST /admin/chat-upload/switch` "chatUpload=off · admin browser session" | CP `internal/web/chat_upload_admin.go:96-99` ("chatUpload=off or on"); `handler.go:305` |
| "403 CHAT_UPLOAD_DISABLED, checked before the body is read" / "refuses uploads before reading a single message" | CP `internal/web/context_ingest.go:55-64` ("a switched-off company takes in no chat text at all") |

## Not on the video (v2)
- No host, tenant ID, token, email, device code or user name appears in frames, captions or narration; paths only.
- The handoff upload client's redirect policy was not found, so "no redirects" is said only of sign-in calls.
