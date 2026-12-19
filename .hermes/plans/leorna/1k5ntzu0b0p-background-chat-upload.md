# 1k5ntzu0b0p — Coding chats upload to Leorna in the background, with secrets removed

Plan only. Nothing is built yet. Planner: Fable 5.2, 2026-12-18. Part 2 of 5 of "autonomous context switching".

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. How do chats made inside WSL get uploaded?**
- ⭐ **A. The Windows helper reads the WSL chat folders itself.** One install, one sign-in. It looks only inside WSL systems that are already running, so it never starts one. Proved here: a Windows program listed this desktop's WSL chat files in 84 ms.
- B. A second helper runs inside WSL. It needs a Linux download (none exists today), its own sign-in inside WSL (WSL has no safe place to keep it today, story 1 follow-up 4) and its own start-up entry.
- The Linux helper is still built and tested in this story (real Linux desktops use it). Only "run it inside WSL" is left out with A.

**Q2. Before part 5's screens exist, what uploads?**
- ⭐ **Nothing, until a mode is chosen.** Part 5 adds the setup card. Until then a tester chooses with one command (`leorna-client.exe --chat-upload-helper mode all`). This keeps your rule "only what the user allowed".
- Other choice: "All new chats" starts by itself after the first sign-in.

**Q3. What does the company admin switch stop when it is off?**
- ⭐ **Every chat upload of that company: the background helper, the manual hand-off and Share.** The helper asks the server first and sends no chat text while it is off. Chats already stored stay until they are deleted or one year old.
- Other choice: only the background helper stops.

**Q4. One year, counted from when?**
- ⭐ **From the chat's last upload. The whole chat is deleted together.** A chat you still use never loses its beginning. A shared copy is deleted one year after it was shared.
- Other choice: each message one year after it was written (an old chat you add with "Add older chats" would then be deleted the same night).

**Q5. Secret removal: is this approach OK?**
- ⭐ **Yes: every upload goes through one remover** (background, manual hand-off, Share title). It uses the 221 rules of gitleaks 8.30.1 (the tool our repos already trust) plus 7 rules of our own for chat text (`.env` blocks, `NAME=value` secrets, passwords in URLs, `Authorization` headers, "password: …", Leorna passes). It needs one small MIT library in the client to read the rule file (`BurntSushi/toml`, no other dependencies).
- Limits are in "D6" below. Short version: it finds secrets by shape. A password written in a plain sentence with no label can pass.

**Q6. Mac and Linux.** The client ships only as one Windows program today (`scripts/release.py:176`).
- ⭐ **Build and test the helper and its start-at-login entry for Windows, macOS and Linux now. Shipping stays Windows-only until a Mac or Linux release exists** (follow-up 1). No CI change in this story.

**Q7. Two builders in a row, as in story 1?** ⭐ **Yes.** Builder 1: control plane. Builder 2: client, on builder 1's head.

**Q8. Your own check (AC15, live).** ⭐ **Do it together with story 1's AC11 and the other cards' live checks**, once, on your Windows PC.

## Status and bases

**Status:** APPROVED by Justin 2026-12-18 ("yes go": the plan, the proposed ACs AC1–AC15 and every ⭐ answer Q1–Q8). Card: [Coding chats upload to Leorna in the background, with secrets removed](https://app.clickup.com/t/1k5ntzu0b0p), Sprint 13, status "to do", no comments, no dependencies, **no ACs on the card**. All ACs below are proposed.

**Bases (read again 2026-12-18 18:45 EST):**
- **leorna-client:** story branch `feat/1k5ntzu0b0p-background-chat-upload` from story 1's branch `feat/1k5ntzu0b0k-persistent-sign-in` = `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802`.
- **leorna-control-plane:** story branch `feat/1k5ntzu0b0p-background-chat-upload` from story 1's branch `feat/1k5ntzu0b0k-persistent-sign-in` = `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`.
- Story 1's branches are local only (not on GitHub). The shared main checkouts were not moved.

**Stacking rule (Justin, 2026-12-18, for all five context-switching stories):**
- These story branches never merge `main` and never bring `main` in, at any step. This plan has no such step.
- Each story builds on the one before it. Story 2 is based on story 1's branches, never on `main`.
- If story 1 gets a new commit, story 2 follows story 1's branch: merge story 1's branch into the story-2 branch (a merge, never a rebase), then run the gates and every AC test again. Never take that commit from `main`.
- For the record only: GitHub `main` of the control plane is at `818b0de` (31 commits past story 1's base; no migration and no contract change in them). The client's GitHub `main` is `df3d620`. Neither is used here.
- So `ac-check.sh --base` is the client's story-1 head (`8170bb8…`, or the newer story-1 head if it moved), and diff stats are against story 1's branches.

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/`. Live server notes: `…/1k5ntzu0b0p/live/` (mode 600; the server's address lives only there).

## Playback

You want a small helper that starts when the computer starts. It has no window. The app does not need to be open. It watches the chat files of Claude Code and Codex. Every few minutes it uploads only the new messages to your company's Leorna server. Before anything leaves the computer, secrets are removed. It uploads only what the user allowed: three modes, per-folder switches, private chats, pause. Chats from before the user's choice stay on the computer unless the user picks them. If the computer is offline or the server is down, nothing is lost: it uploads later. On the server a chat is private to the person who uploaded it. It is kept one year. The user can delete it. A company admin can turn chat upload off. Cursor is out. The setup screens are part 5; this story builds the stored settings and the rules the helper obeys.

## Summary and size

- **Control plane:** upload of only-new messages made safe, delete a chat, one-year clean-up, company switch with an admin page, one migration (`000041`), three small contract additions.
- **Client:** a secret remover, a chat-file follower that can read chats of any size, a settings store, the helper loop, start-at-login on three systems, WSL reading on Windows.
- **Size:** large. Builder 1 about 4–6 hours. Builder 2 about 8–12 hours. Then reviews per repo, verifier, blind auditor, live checks.
- 15 proposed ACs: 14 run by agents, 1 `(live)` for you. 8 supporting server receipts.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test in the client repo and one "Live check (agent)" line. "Cycle" means one run of the helper's loop. "The choice" means the moment the user first picked a mode.

- AC1 (proposed): Given a signed-in engineer who chose "All new chats", when Claude Code and Codex chats get new messages and the helper runs its cycles, then the server holds each chat complete and in order, each cycle sent only the messages the server did not have yet, and the server's summary covers the whole chat. Test: `TestAC1NewMessagesUploadInTheBackgroundOnlyOnce`
  - Live check (agent): run the live driver's upload step from a scratch HOME against the live server; read both chats back and compare; in the browser the admin page "Chat upload" shows 2 more chats stored.
- AC2 (proposed): Given no mode was chosen, then nothing is sent. Given "Folders I choose", then only chats in folders switched on are sent. Given "Ask me for each new folder", then a chat in a new folder is not sent and the folder waits for an answer; after "yes" it is sent. Given "All new chats", then every new chat is sent except those in folders switched off. A Cursor chat is never sent. Test: `TestAC2NothingUploadsUntilTheUserAllowsIt`
  - Live check (agent): run the driver's modes step; the admin page's count rises only by the chats the test expects (1 after "folders", 1 more after "yes", 1 more after "all").
- AC3 (proposed): Given a chat that began before the choice, when cycles run in any mode, then it is not sent, even when it gets new messages; when the user picks it ("Add older chats"), then the whole chat is sent. Test: `TestAC3ChatsFromBeforeTheChoiceStayOnTheComputer`
  - Live check (agent): run the driver's older-chat step; the count stays the same before the pick and rises by 1 after it; the chat read back has its first message.
- AC4 (proposed): Given a chat marked private, then it is never sent, also when it gets new messages. Given pause is on, then nothing is sent; when pause is turned off, then upload continues where it stopped and nothing is missing. Test: `TestAC4PrivateChatsAndPauseStopUpload`
  - Live check (agent): run the driver's private-and-pause step; the count does not move while paused; after pause is off the chat read back is complete.
- AC5 (proposed): Given chats that hold a provider key, a token, a private key, a password, a `.env` block and a database address with a password, when they are uploaded by the helper, by the manual hand-off or by Share, then none of those values is in any request or on the server, a short marker stands in their place, the other text is unchanged, and tool calls, tool results and thinking are not sent at all. Test: `TestAC5SecretsAreRemovedBeforeAnythingIsSent`
  - Live check (agent): run the driver's secrets step with made-up secrets; read the chat back from the live server; it holds the markers and none of the made-up values.
- AC6 (proposed): Given the computer is offline, or the server answers "unavailable", for several cycles while chats keep growing and the helper is restarted once, when the server is reachable again, then every message arrives exactly once and in order. Test: `TestAC6NothingIsLostWhileOfflineOrTheServerIsDown`
  - Live check (agent): run the driver's offline step (the driver cuts its own network, never the server); after it reconnects the chat read back from the live server is complete.
- AC7 (proposed): Given no Leorna window is open, when the helper program is started, then it uploads new messages by itself; when it is started a second time, then the second one exits at once and the first keeps working; when the user is signed out, then it sends nothing and starts again by itself after the next sign-in. Test: `TestAC7HelperRunsAloneAndOnlyOnce`
  - Live check (agent): start the helper as its own process against the live server with no app open; a new message in a scratch chat reaches the server; a second start exits with code 0.
- AC8 (proposed): Given the helper is running and the app updates itself (the program file is replaced), when the helper next looks, within 15 seconds, then it starts the new program as the helper and exits, so the old file is free to delete; and a helper start is never counted as the update's first start. Test: `TestAC8HelperHandsOverToTheUpdatedProgram`
  - Live check (agent): none; nothing here talks to a server. Covered again by your check in AC15's list, step 5.
- AC9 (proposed): Given a signed-in computer, when the app starts, then a start-at-login entry for the helper exists (Windows: a Run entry for the user; macOS: a LaunchAgent; Linux: a systemd user unit, or an autostart file where systemd is not running), it names the installed program with the helper flag, it is written once, and `remove` deletes it. Test: `TestAC9StartAtLoginEntryIsWrittenAndRemoved`
  - Live check (agent): none; no server involved. The real restart is AC15.
- AC10 (proposed): Given the helper on Windows and chats of Claude Code and Codex inside a running WSL system, when it looks for chats, then it finds and reads them like local ones, it skips Docker's own WSL systems, and it does not start a WSL system that is stopped. Test: `TestAC10WindowsHelperFindsChatsInsideWSL`
  - Live check (agent): none on the server side; the real path is step 3 of AC15's list.
- AC11 (proposed): Given an uploaded chat, when its owner deletes it, then the server no longer has the chat, its messages or its summaries, the client keeps the chat on the computer and never uploads it again, and Change history shows that the person deleted one of their chats (no chat text). Test: `TestAC11DeletedChatIsGoneFromTheServerAndStaysGone`
  - Live check (agent): run the driver's delete step; the admin page's count drops by 1; Change history shows the line; reading the chat back says "not found".
- AC12 (proposed): Given one chat whose last upload was 366 days ago and one whose last upload was 364 days ago, when the daily clean-up runs (or an admin clicks "Delete expired chats now"), then the first is gone from the server and the second is complete; and when the first chat later gets a new message, then the helper uploads the whole chat again, not only the new message. Test: `TestAC12ChatsAreDeletedOneYearAfterTheirLastUpload`
  - Live check (agent): in the browser the admin page says "Chats are deleted one year after their last upload"; click "Delete expired chats now"; it answers "Deleted 0 chats"; the chats uploaded today are still there; Change history shows the click. (Agents do not change dates on the live server.)
- AC13 (proposed): Given an admin turns "Chat upload" off for the company, when the helper runs, then it sends no chat text at all, the manual hand-off says the company turned chat upload off, the server refuses any upload, and Change history shows who turned it off; when the admin turns it on again, then the helper uploads everything that was written meanwhile. A person who is not an admin cannot change the switch. Test: `TestAC13CompanySwitchStopsAndResumesChatUpload`
  - Live check (agent): in the browser turn the switch off; run the driver's cycle (count unchanged, the driver reports "off by company"); Change history shows the admin's name; turn it on again; the missing messages arrive. Leave the switch on.
- AC14 (proposed): Given a chat in a folder that is tied to a Leorna project and a chat in a folder that is not, when both are uploaded, then the first is filed under that project and the second under no project; folder names and file paths are never sent. Test: `TestAC14ChatInAProjectFolderIsFiledUnderThatProject`
  - Live check (agent): run the driver's project step with a project the demo person can open on the live server; the chat read back names that project; the other names none.
- AC15 (proposed) (live): Given your Windows PC with this story's app, signed in once, mode "All new chats", when you restart Windows and do not open Leorna, then a new message in a Claude Code chat inside WSL and one in a Windows chat both reach the server within about five minutes; steps in "Live checklist".

**Server rules proven in the control plane (supporting receipts, not ac-check rows; "go" approves them too):**
- S1. Company B can never read, delete or expire company A's chats, and one person can never read or delete another person's chat in the same company. `TestChatUploadIsTenantAndOwnerIsolated`
- S2. The migration applies on existing rows (their year starts on migration day), rolls back and applies again. `TestChatUploadMigrationUpDownUp`
- S3. Deleting a chat removes its messages and search vectors in ClickHouse and its pack, summary, digest, cursor and every rollup built from it in MongoDB, for that company only; running it twice is safe. `TestPurgeSessionRemovesEverythingForOneTenantOnly`
- S4. An upload that starts past message 0 for a chat the server does not have is answered "send it from the start" and stores nothing. `TestIngestAsksForTheWholeChatWhenItHasNone`
- S5. With the switch off the server refuses an upload before reading its body; only an admin can change the switch; a wrong or missing CSRF value is refused; Change history names the admin. `TestChatUploadSwitchAdminOnlyWithPostgres`
- S6. The summary a hand-off gets is built from all stored messages, also after uploads in several parts; Share uses the same. `TestSessionSummaryCoversEveryStoredMessage`
- S7. A shared copy is deleted one year after it was shared (Q4). `TestSharedCopiesExpireAfterOneYear`
- S8. Old clients are unchanged: the existing ingest, hand-off and share tests pass unedited except where S6 changes the summary, and the API compatibility check passes on the PR.

### Per-AC detail

Common environment for every client command (from the client worktree):
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/b0p-<role>/t"; mkdir -p "$TMPDIR"
```
The end-to-end tests start the story's real control-plane binary in dev mode, as story 1's do, and now also need chat storage:
```sh
export LEORNA_E2E_CONTROL_PLANE_BIN=<binary built from the control-plane story head>
export LEORNA_E2E_CONTROL_PLANE_MANIFEST=<its manifest, as in story 1>
export LEORNA_E2E_DATABASE_URL=<a fresh database in leorna-test-pg>
export LEORNA_E2E_CLICKHOUSE_URL=http://127.0.0.1:<port> LEORNA_E2E_CLICKHOUSE_DATABASE=<db> LEORNA_E2E_CLICKHOUSE_USER=<user> LEORNA_E2E_CLICKHOUSE_PASSWORD=<own password>
export LEORNA_E2E_MONGO_URL=mongodb://127.0.0.1:<port> LEORNA_E2E_MONGO_DATABASE=<db>
export LEORNA_E2E_PSQL='docker exec -i leorna-test-pg psql -U <user> -d <same database> -v ON_ERROR_STOP=1 -q'   # AC12 only
```
ClickHouse: a throwaway container from CI's image `mirror.gcr.io/clickhouse/clickhouse-server:25.8` (`--memory 1500m`, own user and password, bound to 127.0.0.1). MongoDB: a throwaway container from CI's image `mirror.gcr.io/library/mongo:7.0.48` (pulled to this desktop today), bound to 127.0.0.1. Remove both with `docker rm -f -v <own name>`. A test that cannot find its variables prints `--- SKIP`; **a skip is a failed check**, never a pass.

| Test (run only this one) | Command | Why it fails on client base `8170bb8` | Screenshot |
| --- | --- | --- | --- |
| `TestAC1NewMessagesUploadInTheBackgroundOnlyOnce` | `go test -v -count=1 -run '^TestAC1NewMessagesUploadInTheBackgroundOnlyOnce$' ./chatupload/` | The package `chatupload` does not exist: the run fails to build. | `ac1-terminal.png` |
| `TestAC2NothingUploadsUntilTheUserAllowsIt` | same form, `./chatupload/` | Same build failure. | `ac2-terminal.png` |
| `TestAC3ChatsFromBeforeTheChoiceStayOnTheComputer` | same form, `./chatupload/` | Same build failure. | `ac3-terminal.png` |
| `TestAC4PrivateChatsAndPauseStopUpload` | same form, `./chatupload/` | Same build failure. | `ac4-terminal.png` |
| `TestAC5SecretsAreRemovedBeforeAnythingIsSent` | same form, `./chatupload/` | Same build failure. (Old code would also fail by behaviour: `handoff/upload.go:103` sends the text as it is.) | `ac5-terminal.png` |
| `TestAC6NothingIsLostWhileOfflineOrTheServerIsDown` | same form, `./chatupload/` | Same build failure. | `ac6-terminal.png` |
| `TestAC7HelperRunsAloneAndOnlyOnce` | same form, `./chatupload/` | Same build failure. | `ac7-terminal.png` |
| `TestAC8HelperHandsOverToTheUpdatedProgram` | same form, `./chatupload/` (needs no server) | Same build failure. | `ac8-terminal.png` |
| `TestAC9StartAtLoginEntryIsWrittenAndRemoved` | same form, `./chatupload/startup/` (needs no server) | The package does not exist. | `ac9-terminal.png` |
| `TestAC10WindowsHelperFindsChatsInsideWSL` | `CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go test -c -o "$TMPDIR/sources.test.exe" ./chatupload/sources/ && ( cd "$TMPDIR" && LEORNA_TEST_WSL_HOME="$TMPDIR/wslhome" WSLENV=LEORNA_TEST_WSL_HOME/p:WSL_DISTRO_NAME ./sources.test.exe -test.v -test.count=1 -test.run '^TestAC10WindowsHelperFindsChatsInsideWSL$' )` (PATH also needs `/mnt/c/Windows/System32`; `TMPDIR` must be inside WSL's own disk, as above) | The cross-build fails: the package does not exist. | `ac10-terminal.png` |
| `TestAC11DeletedChatIsGoneFromTheServerAndStaysGone` | same form as AC1, `./chatupload/` | Same build failure. | `ac11-terminal.png` |
| `TestAC12ChatsAreDeletedOneYearAfterTheirLastUpload` | same form, `./chatupload/` (needs `LEORNA_E2E_PSQL`) | Same build failure. | `ac12-terminal.png` |
| `TestAC13CompanySwitchStopsAndResumesChatUpload` | same form, `./chatupload/` | Same build failure. | `ac13-terminal.png` |
| `TestAC14ChatInAProjectFolderIsFiledUnderThatProject` | same form, `./chatupload/` | Same build failure. | `ac14-terminal.png` |

For the base run, the verifier also runs AC1 and AC5's wire checks by behaviour once on the old code where that is possible (the old `handoff.Upload` against the story's server: it re-sends the whole chat and sends secrets as they are) and says so; the build failure is the recorded base result.

### What each AC test asserts

Every end-to-end test uses: the real control-plane binary; the harness's recording network (it keeps every request body per route and can go offline); a file vault in a scratch HOME; scratch tool homes for Claude Code and Codex with chat files written by the test in the tools' real line formats; an injected clock; the real `chatupload.Runner`. Fake secrets are built at run time from parts, never written whole in a test file (the repo's secret gate reads every commit).

- For AC1: Two chats (one per tool), 5 messages each. Cycle 1: both on the server with 5 messages. Append 2 messages to each. Cycle 2: the recorded upload bodies of cycle 2 hold exactly `seq` 5 and 6 for each chat. `GET` of each chat returns 7 messages in order, equal to the files' text, and `pack.summary` contains the first and the last message. A third cycle with no change sends zero upload requests.
- For AC2: Five steps on one server, counting upload requests per chat: mode unset → 0 requests; `folders` with folder A on → only A's chat; `ask` with a chat in new folder C → 0 requests for it and `Folders()` shows C as `pending`; set C `on` → sent; `all` with folder B `off` → B's chat never sent, a chat in new folder D sent. A Cursor chat database placed in a scratch Cursor home causes no request.
- For AC3: The choice is made at clock time T. A chat whose first message is before T gets new messages after T: 0 requests in modes `all`, `ask`, `folders` (its folder on). After `AddOlderChat`: the next cycle sends the whole chat from `seq` 0.
- For AC4: A private chat with new messages: 0 requests across 3 cycles. Pause on: 0 requests for a public chat that grows by 3 messages. Pause off: the next cycle sends exactly those 3. Un-private the first chat: it uploads from `seq` 0.
- For AC5: Fixture messages hold each made-up secret listed in D6's table. Three paths: the helper cycle, `handoff.Upload` (the manual hand-off's call) and `handoff.Share` (title holds a token). For each path: no recorded request body contains any made-up value; `GET` of the stored chat (and the share) contains none; each message contains `[removed secret: `; a clean message is byte-for-byte the same. A Claude Code `tool_result` line and a `thinking` block holding a made-up token are in the file and in no request.
- For AC6: Offline for 3 cycles while 4 messages are appended: 0 successful uploads, the stored cursor does not move, the 4 messages are still to send. The helper object is thrown away and a new one opens the same store (a restart). Server answering 503 for 2 more cycles: same. Online: one cycle; the server has all messages once, in order, no gap (`seq` 0..n-1) and no repeat. The time between tries grows (3, 6, 12 minutes on the injected clock) and a `Retry-After` is obeyed.
- For AC7: The test program re-runs itself as a helper process (file vault, scratch homes, short cycle). No app code is started. A message appended to a chat arrives on the server. A second helper process with the same HOME exits with code 0 within 5 seconds and prints "already running"; the first still uploads the next message. After `Logout` in the vault the helper sends nothing for 2 cycles; after a new sign-in it uploads again without a restart.
- For AC8: A helper process is started from a copy of the test program at path P with a 1-second look interval. The test replaces P the way the updater does (rename P to `P.old`, move a second copy to P). Within 15 seconds the first process has exited with code 0, a new process started from P holds the single-instance lock, and `P.old` can be deleted. A unit check in the same test: `chatupload.Main` is reached in `cmd/leorna-client/main.go` before `desktop.GuardLaunch` (the test parses the file and compares positions).
- For AC9: On Linux with a scratch `XDG_CONFIG_HOME`: `Install` writes the systemd user unit (checked with `systemd-analyze --user verify` when present) or, with systemd reported absent, the autostart file; both name the program path (quoted, also with a space in it) and `--chat-upload-helper`. A second `Install` changes no byte. `Remove` deletes it. The Windows Run value text and the macOS plist are produced by the same code as pure text and compared with golden text (path with a space; plist passes an XML parse).
- For AC10: Built for Windows and run through WSL interop. `RunningDistros` (real `wsl.exe --list --running --quiet`) contains the name in `WSL_DISTRO_NAME` and no name starting with `docker-desktop`. With the home root pointed at the scratch home inside WSL (through `\\wsl.localhost\…`), `Files` finds one Claude Code chat and one Codex chat, and the tail readers return their messages equal to what the Linux side wrote. A made-up stopped system name is never opened (the lister is given a recorder).
- For AC11: Upload a chat. `chatupload.Delete`: `GET` now answers 404; a second chat is untouched; the chat's row says private; 2 more cycles with a new message in the deleted chat send nothing. The admin Change history page (read with the harness's admin session) has "Deleted one of their uploaded chats" with the person's name and no chat text.
- For AC12: Upload chats A and B. Through `LEORNA_E2E_PSQL` set A's `last_ingested_at` to now − 366 days and B's to now − 364 days. Post the admin form "Delete expired chats now". A: 404. B: complete. Append one message to A; next cycle: the server answers "send it from the start" once, then A is on the server complete from `seq` 0.
- For AC13: With the harness's admin session post the switch off. Cycle: 0 upload requests; exactly the policy request is seen; `Status` says "off by company". `handoff.Upload` returns an error that says the company turned chat upload off. A raw upload sent with the client's pass gets 403 `CHAT_UPLOAD_DISABLED`. Change history has "Turned chat upload off" with the admin's name. Switch on: the next cycle sends the 3 messages written meanwhile.
- For AC14: A scratch `leorna.db` is made with the real `application` code and folder F is tied to a project the dev person can open. Chats in F and in G upload. Recorded bodies: F's carry that `projectId`, G's carry none, and no body contains F's or G's path. `GET` of F's chat returns that `projectId`; G's returns none.

## What exists today (client lines from `8170bb8`, control plane from `b3c8dfd`)

**Client**
- Every upload re-sends the whole chat: `handoff/upload.go:36-62`. Messages are numbered from 0 (`:91-111`, `Seq: int64(len(result))` at `:103`). The text is sent as it is; nothing removes secrets. Limits: 1,000 messages and 1.5 MiB a request (`:19-26`).
- Share uploads under a fresh id and sends a title the client picks: `handoff/share.go:26-52`.
- Chat readers work per project folder and refuse big chats: Claude Code `toolconnector/claudecode/chats.go:103-140` (files of one project), `:154-199` (reads the whole file; "larger than 32 MiB" is refused at `:164`); Codex `toolconnector/codex/chats.go:79-117`, `:123-180` (refused at `:133`). Only user and assistant text is kept (`claudecode/chats.go:201-215`, `codex/chats.go:188-230`); tool calls, tool results and thinking are left out.
- The app already walks every chat file of both tools for usage numbers, while it is open: `usage/discover.go:22-108`.
- "Which project is this folder" exists: `application/usage_binding.go:12-38` (`UsageProjectAt`).
- The app's database is `<config folder>/Leorna/leorna.db` (`application/application.go:42-64`), one connection, no wait-on-busy setting, version must be exactly 11 (`:269`). A second program can open it read-only: `application/managed_items.go:23-49` (`OpenReadOnly`).
- Sign-in from story 1: `login/manager.go:90` (`New`), `:373` (`Client` renews by itself), `login/filelock.go:18` (`FileLock`, shared by all Leorna programs).
- The app has no background mode: `cmd/leorna-client/main.go:27-61` (smoke-test flag at `:28`, `desktop.GuardLaunch` at `:46`, then the window). No start-at-login code exists. Workers start only with the window: `desktop/bridge.go:93-122`.
- Self-update replaces the program file by renaming: `selfupdate/updater.go:260` (`.old`, `.new`). The Windows program is built for the window system with no console: `scripts/build-windows-client.ps1:30`. Only `leorna-client.exe` is released: `scripts/release.py:176`.
- `Makefile:10-11`: `fmt` lists package folders by name. `Makefile:22-23`: `secrets` is `gitleaks git`.

**Control plane**
- Upload route: `internal/web/context_ingest.go:41-110`. It builds the summary from **this request's messages only** (`:88`, `:104`) and stores it over the old one. So a chat sent in two requests keeps only the second part's summary. Today's client already hits this for chats over 1,000 messages.
- Hand-off read: `internal/web/context_ingest.go:128-173` uses that stored summary (`:159`). Share takes the same (`internal/web/context_shares.go:114-121`). `SessionContext.projectId` exists in the contract but is never filled.
- **Scope (the brief's question): no change needed.** `POST /v1/client/context/events` sits behind `requireClient` (`internal/web/handler.go:270`). `requireClient` checks only a valid pass and the company address (`internal/web/client_auth.go:227-248`); it has no per-route scope. The pass's scope is one fixed text, `bundle:read usage:write` (`internal/clientauth/service.go:23`), matched whole when the pass is looked up (`internal/store/postgres/client_auth.go:133`). The helper uses the same pass as the app.
- Private chat mapping: `context_private_sessions` (`internal/store/postgres/migrations/000039_context_shares.up.sql:3-10`), read and written in `internal/store/postgres/context_private_sessions.go:12-58`. It has no "last upload" time. No company settings table for chats exists.
- Messages live in ClickHouse `session_messages_v1` (`internal/knowledge/clickhouse/store.go:168`, read at `:208-216`, at most 100,000 a chat). Packs, summaries, digests, cursors and rollups live in MongoDB (`internal/knowledge/mongo/store.go:77-84`, ids are `<tenant>:<session>`, written at `:185-205`, `:237-256` and `:335-345`). Nothing deletes any of it.
- Search gives a person only their own chats' digests (`internal/web/context_memory.go:83-97`).
- Nightly job pattern to copy: `internal/knowledge/compaction/scheduler.go:14-36`; started in `cmd/control-plane/main.go:378-387`. Admin "run now" pattern: `internal/web/handler.go:322`, `internal/web/compaction_admin.go:35`.
- Admin page pattern from story 1: `internal/web/client_devices.go:25-133`, routes `internal/web/handler.go:285-287`, home link `internal/web/admin_home_pages.go:19`, Change history words `internal/web/audit_words.go:43-45`, audit rows through `internal/store/postgres/audit.go:13`.
- Limits on requests: sign-in start 60, poll 1,000, approval 300, renew 1,000 a minute for the whole server process (`internal/web/handler.go:206-209`). The chat routes have none.
- `internal/knowledge/README.md:74` says an upload is "the full current transcript"; `:83` says an unknown chat returns 200 (it returns 404 since `context_ingest.go:139-142`); `:187` says transcripts are not scrubbed before the AI summary.
- Newest migration: `000040_client_device_sessions` (story 1). This story takes `000041`.

## Proved here (planner, 2026-12-18, scratch only under `~/.cache/b0p-planner/`; nothing in the repos was changed)

1. **The secret remover works as designed.** A prototype (Go, about 300 lines, `scrub/proto/`) read gitleaks 8.30.1's own rule file and ran 31 samples built at run time. Real `gitleaks stdin` found 19 secrets in them; the prototype found all 19 with the same rule and the same value (0 missing). 12 more shapes that gitleaks misses were caught by our 7 extra rules (database address password, "password: …", "password is '…'", a weak `DB_PASSWORD=`, a whole `.env` block, `Authorization: Basic`, a Leorna pass). 6 clean samples (prose about tokens and keys, Go code, shell, a commit SHA, a UUID) were left untouched. Log: `probe-scrub-toml.log`, `EXIT=0`.
2. **Speed is fine for a background job.** 1 MiB of ordinary text in 4 KiB messages: 0.2 s. A worst case (8 MiB where every message holds secrets): 14 s. Loading the 221 rules: 10 ms.
3. **The rule file must keep the name `gitleaks.toml`.** The same rules saved as `rules.json` make the client's own gate fail (`gitleaks git`: "leaks found: 1", rule `aws-amazon-bedrock-api-key-short-lived`, because one rule's pattern looks like a key). gitleaks skips any file named `gitleaks.toml` by its own default list; a scratch repo with only `scrub/gitleaks.toml` scans clean. sha256 of the file: `e163e53b9e7e8a8511e77271e2b323ed057759542a6d988258afe3a1fa329caf`.
4. **Go's pattern engine refuses a repeat count above 1,000** (`{0,4095}` → "invalid repeat count"). The extra rules in D6 avoid it.
5. **Chats bigger than 32 MiB are normal.** On this desktop 2 of 17 Claude Code chats are over 32 MiB (largest 176 MiB) and the largest Codex chat is 81.5 MiB. Today's readers refuse them. So the helper reads a file from where it stopped (D4), never whole.
6. **A Windows program can read WSL chat files.** A Go program built for Windows ran `wsl.exe --list --running --quiet` (the answer is UTF-16), then listed `\\wsl.localhost\Ubuntu\home\*\.claude\projects\*\*.jsonl`: 17 files, first byte `{`, 84 ms. The list also names `docker-desktop`, which must be skipped. Log: `probe-wsl.log`.
7. **One chat can be deleted from ClickHouse 25.8** (CI's version) with `DELETE FROM session_messages_v1 WHERE tenant_id=… AND session_id=…`: only that company's chat went; the same chat id of another company stayed; a later upload of the same chat was readable again.
8. **The migration SQL of D8 runs on Postgres 18.6** with an existing row: the row is kept, its year starts on migration day; the "do not touch a chat that is being deleted" upsert returns no row; the down step restores the old columns. (The probe had one extra column, `tool`, since dropped from the design.)
9. **The contract additions of D9 parse** when spliced into the contract (sha256 of today's contract on both story-1 heads: `35cf0c7c…efb32`); every `$ref` resolves; 60 operation ids, all different.
10. **Not proved here:** code generation in both repos; anything on macOS; a real Windows restart with the Run entry; a real self-update while the helper runs; the end-to-end harness with ClickHouse and MongoDB (the recipe is in the shared note `leorna-control-plane-workflow.md`, line 24); the API compatibility check (`oasdiff` is not installed here; read it on the PR).

## Design

### D1. The idea in plain words

- The helper is **the same program as the app**, started with `--chat-upload-helper`. No window opens. On Windows no console opens either, because the program is built for the window system. So nothing new is shipped and CI does not change.
- A second, tiny program `cmd/leorna-chat-helper` calls the same code. It has no window code in it. Tests and Linux use it.
- Every 3 minutes the helper looks at the chat files. For each chat the user allowed, it reads only the new lines, removes secrets, and sends the new messages with their numbers. The server keeps one message per number, so sending something twice is harmless.
- The "queue" is not a second copy of the chats. It is one small row per chat: how far the file was read and the next message number. That row moves only after the server said OK. Offline means the row does not move.
- The app and the helper share one sign-in (story 1). The helper never asks for sign-in; signed out means it waits.

### D2. Processes, start and update

- `cmd/leorna-client/main.go`: right after the `--dev-smoke-test` block and **before** `desktop.GuardLaunch` (today line 46): if the arguments contain `--chat-upload-helper`, call `os.Exit(chatupload.Main(<the arguments after it>))`. A helper start must never count as the update's "first start of the new version".
- `chatupload.Main(args []string) int` commands: `run` (default), `status`, `mode <folders|ask|all>`, `folder <path> <on|off>`, `private <claude-code|codex> <session id> <on|off>`, `pause <on|off>`, `delete <tool> <session id>`, `install`, `remove`. Each prints one plain line and returns 0, or prints the reason and returns 1 (2 for wrong usage). `status` prints mode, pause, counts (chats found, uploaded, waiting, private), the last good upload time and the last error kind. No chat text, no path of a chat file, no token.
- **One helper at a time:** `run` takes `login.FileLock` on `<config folder>/Leorna/chat-upload.lock` with a 1-second wait. Busy → print "already running", return 0. The system frees the lock if the helper dies.
- **Update hand-over:** at start `run` keeps the program's own path (as started, not re-resolved) and its file identity. Every 15 seconds it compares (`os.SameFile`). Different → release the lock, start `<path> --chat-upload-helper` detached (same flags as `selfupdate/relaunch_windows.go`), return 0. The same happens after a roll-back. The helper only reads `leorna.db` (read-only, any version from 6 up), so an update or roll-back of that database never breaks it.
- **Who starts it:** `desktop.Bridge.Startup` (`desktop/bridge.go:93`) calls `startup.Ensure(exePath)` in its own goroutine: write the start-at-login entry if it is missing or names another path, then start the helper once (a second one exits by itself). Errors go to the log only; the window never waits for it.
- **Log:** `<config folder>/Leorna/chat-upload.log`, mode 600, at most 1 MiB (then it starts over). Lines hold times, counts and error kinds only.

### D3. Start at login (package `chatupload/startup`, no cgo)

| System | Entry | Notes |
| --- | --- | --- |
| Windows | Value `LeornaChatUpload` under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` = `"<exe>" --chat-upload-helper` | `golang.org/x/sys/windows/registry` is already vendored. The key path is a parameter, so the Windows test writes under `HKCU\Software\Leorna\Test\<random>` and never touches the real list. |
| macOS | `~/Library/LaunchAgents/com.leorna.chat-upload.plist` with `ProgramArguments` = [exe, `--chat-upload-helper`], `RunAtLoad` true, `ProcessType` Background | Written, not loaded with `launchctl` (the app starts the helper itself the first time). |
| Linux | `~/.config/systemd/user/leorna-chat-upload.service` (`ExecStart="<exe>" --chat-upload-helper`, `Restart=on-failure`, `RestartSec=60`, `WantedBy=default.target`), then `systemctl --user enable` | When `systemctl --user is-system-running` fails: `~/.config/autostart/leorna-chat-upload.desktop` instead. |

`Install(exe)`, `Remove()`, `Installed() (path string, ok bool)`, `Ensure(exe)`. Pure text builders (`RunValue(exe)`, `LaunchAgent(exe)`, `SystemdUnit(exe)`, `AutostartFile(exe)`) are built on every system so one test can check all three texts.

### D4. Reading chats from where it stopped

Two new exported pieces per tool, next to today's readers, so numbering can never drift from the manual hand-off:

```go
// toolconnector/claudecode/tail.go
type TailState struct {
	Offset     int64     // bytes read; always ends after a full line
	SessionID  string    // the file name without .jsonl
	Cwd        string    // from the first line that has one
	StartedAt  time.Time // time of the first kept message
	PreviousAt time.Time // time carried to a message that has none
	HeadSHA256 string    // of the first full line; a change means the file was replaced
}
// ReadTail reads complete lines after state.Offset, at most maxBytes of them, and returns
// the messages in them and the new state. A half-written last line is left for the next call.
func ReadTail(ctx context.Context, path string, state TailState, maxBytes int64) ([]tc.SessionEvent, TailState, error)
// AllChatFiles lists <configHome>/projects/*/<session id>.jsonl (that depth only: sub-agent
// files below a session folder are not chats), without following links.
func AllChatFiles(ctx context.Context, configHome string) ([]chat.File, error)
```
```go
// toolconnector/codex/tail.go: the same, with the state Codex needs
type TailState struct {
	Offset         int64
	SessionID, Cwd string    // from the session_meta first line
	StartedAt      time.Time
	PreviousFormat string    // "message" or "item": the both-formats duplicate rule (chats.go:162-170)
	LastRole       string
	LastTextSHA256 string    // of the last kept message, for that rule; never the text itself
	HeadSHA256     string
}
func ReadTail(ctx context.Context, path string, state TailState, maxBytes int64) ([]tc.SessionEvent, TailState, error)
func AllRolloutFiles(ctx context.Context, home string) ([]chat.File, error) // <home>/sessions/**/rollout-*.jsonl
```
- `readConversation` and `readProjectRollout` are rewritten on the same per-line function as `ReadTail`. A supporting test feeds one file in random chunk sizes and requires the same messages as the whole read.
- If the file is shorter than `Offset`, or its first line's hash changed, the chat starts again from 0 (the server replaces message by number).
- These are functions on the concrete packages. `toolconnector.Connector` is not changed.

**Where chats are looked for (package `chatupload/sources`, no cgo):**
- Local: Claude Code home = `CLAUDE_CONFIG_DIR` or `~/.claude`; Codex home = `CODEX_HOME` or `~/.codex` (as `toolconnector/available/registry.go:59-85`).
- Windows only, Q1: for each name from `wsl.exe --list --running --quiet` (UTF-16 answer; skip names starting with `docker-desktop`; 5-second limit), each folder under `\\wsl.localhost\<name>\home\` plus `\root`: `.claude` and `.codex`. Source label `wsl:<name>`. A stopped system is never opened.
- A chat's key is (company, source, tool, session id).

### D5. Settings and rules (package `chatupload`)

State file: `<config folder>/Leorna/chats.db` (SQLite, opened with `_busy_timeout=5000`, WAL, mode 600). It is separate from `leorna.db` on purpose: the app and the helper both write it, and `leorna.db`'s version and its update roll-back stay untouched. "Company" is the pair (tenant id, server address) of the saved workspace.

```sql
PRAGMA user_version = 1;
CREATE TABLE settings (
  tenant_id TEXT NOT NULL, backend_url TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT '' CHECK (mode IN ('','folders','ask','all')),
  paused INTEGER NOT NULL DEFAULT 0,
  chosen_unix_ns INTEGER NOT NULL DEFAULT 0,      -- when a mode was first chosen ("the choice")
  policy_enabled INTEGER NOT NULL DEFAULT 0, policy_checked_unix_ns INTEGER NOT NULL DEFAULT 0,
  last_ok_unix_ns INTEGER NOT NULL DEFAULT 0, last_error TEXT NOT NULL DEFAULT '',
  retry_after_unix_ns INTEGER NOT NULL DEFAULT 0, failures INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (tenant_id, backend_url));
CREATE TABLE folders (
  tenant_id TEXT NOT NULL, backend_url TEXT NOT NULL, source TEXT NOT NULL, folder TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('on','off','pending')), first_seen_unix_ns INTEGER NOT NULL,
  PRIMARY KEY (tenant_id, backend_url, source, folder));
CREATE TABLE chats (
  tenant_id TEXT NOT NULL, backend_url TEXT NOT NULL, source TEXT NOT NULL, tool TEXT NOT NULL, session_id TEXT NOT NULL,
  path TEXT NOT NULL, folder TEXT NOT NULL, started_unix_ns INTEGER NOT NULL,
  private INTEGER NOT NULL DEFAULT 0, older_picked INTEGER NOT NULL DEFAULT 0,
  next_seq INTEGER NOT NULL DEFAULT 0, tail TEXT NOT NULL DEFAULT '',   -- the TailState as JSON
  file_size INTEGER NOT NULL DEFAULT 0, file_modified_unix_ns INTEGER NOT NULL DEFAULT 0,
  uploaded_unix_ns INTEGER NOT NULL DEFAULT 0, rejected INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (tenant_id, backend_url, source, tool, session_id));
```
Go surface that part 5's screens will call (all on `*Store`, all take `ctx` and the company): `Settings`, `SetMode` (the first non-empty mode sets `chosen_unix_ns` to now; later changes keep it), `SetPaused`, `Folders`, `SetFolder`, `Chats` (found chats with state and progress, no text), `SetPrivate`, `AddOlderChat`. Plus `chatupload.Delete(ctx, store, client, company, tool, sessionID)` and `chatupload.Status(ctx, store, company)`.

**The rule, one pure function `Decide`, checked in this order (first match wins):**

| # | When | Result |
| --- | --- | --- |
| 1 | The company turned chat upload off (policy) | send nothing, not even a check with chat text |
| 2 | Pause is on | skip |
| 3 | No mode chosen | skip |
| 4 | The chat is private | skip |
| 5 | The chat began before the choice and was not picked | skip |
| 6 | The chat was picked with "Add older chats" | upload |
| 7 | Its folder is `off` | skip |
| 8 | Mode `all` | upload |
| 9 | Its folder is `on` | upload |
| 10 | Mode `ask` and the folder is new | record the folder as `pending`, skip |
| 11 | Anything else | skip |

- A folder is the chat's working folder exactly as the tool wrote it (plus the source). A chat with no folder belongs to the folder `""`.
- Nothing about a chat that is skipped is sent to the server: not its id, not its folder. Admins see only what was uploaded.
- "Began" is the time of the chat's first kept message. A chat that began before the choice stays out even if it continues after it, until it is picked.

### D6. Removing secrets (package `scrub`, used inside `handoff`)

- **One door.** `handoff.contextEvents` (`handoff/upload.go:91`) passes every message's text through `scrub.Text` before it is numbered and cut to size. `handoff.Share` passes its title through it too. So the helper, the manual hand-off and Share cannot upload unscrubbed text. A marker is never empty, so removing a secret never changes a message's number.
- **Rules.** `scrub/gitleaks.toml` is gitleaks 8.30.1's `config/gitleaks.toml`, byte for byte (sha256 in "Proved here" 3), embedded with `go:embed` and read with `github.com/BurntSushi/toml` v1.6.0 (MIT, no dependencies; add to `vendor/` and to `THIRD_PARTY_NOTICES.md`, with gitleaks' MIT notice for the rule file). The file must keep that name (the repo's secret gate skips it by name; any other name fails the gate).
- **Engine, as gitleaks does it:** per rule: skip unless the lower-cased text contains one of the rule's keywords; find every match; the secret is the rule's `secretGroup`, else the first non-empty group, else the whole match; if the rule has `entropy`, skip when the secret's Shannon entropy is not above it, and for rules whose id starts with `generic` also skip a secret with no digit; skip when a global allow pattern or stop word matches the secret; skip when one of the rule's allow lists matches (`regexTarget` `match`, `line` or the secret; a list with `condition = "AND"` needs a file path, so it never matches chat text). The 4 rules that also name a file path are applied to all chat text (it can only remove more). The 1 rule with no pattern is ignored. Rules compile once, on first use.
- **Our 7 extra rules** (they remove the value whatever it looks like):

| Id | What it removes | Pattern (Go syntax) |
| --- | --- | --- |
| `env-secret` | the value of a `NAME=value` line whose name says it is a secret | ``(?m)^[ \t]*(?:export[ \t]+|set[ \t]+|\$env:)?[A-Za-z_][A-Za-z0-9_]*(?i:key|token|secret|passw(?:or)?d|pwd|passphrase|credential|auth|dsn)[A-Za-z0-9_]*[ \t]*=[ \t]*["']?([^\s"'#][^\r\n"']*?)["']?[ \t]*(?:#.*)?$`` |
| `env-file` | every value in a run of 3 or more lines shaped `NAME=value` with an upper-case name (the content of a `.env` file) | per line ``^[ \t]*(?:export[ \t]+)?[A-Z][A-Z0-9_]*=([^\r\n]*)$``; quotes around the value stay |
| `url-password` | the password in `scheme://user:password@host` | ``\b[a-zA-Z][a-zA-Z0-9+.-]{1,30}://[^\s/:@'"<>]{1,128}:([^\s/@'"<>]{1,256})@[^\s/'"<>]`` |
| `authorization` | the value after `Authorization:` or `Proxy-Authorization:` | ``(?i)\b(?:proxy-)?authorization["']?[ \t]*[:=][ \t]*["']?(?:bearer|basic|token|digest)[ \t]+([A-Za-z0-9._~+/=-]{8,})`` |
| `bearer` | a long value after the word Bearer | ``(?i)\bbearer[ \t]+([A-Za-z0-9._~+/-]{20,}=*)`` |
| `password-label` | the value after "password", "passwd", "passphrase" or "pwd" followed by `:`, `=` or "is" and a quoted value, or by `:` or `=` and a bare value of 4 or more characters | two patterns, as in the prototype's `extraRules()` |
| `leorna-pass` | a Leorna client pass | ``\blc_[A-Za-z0-9_-]{20,}`` |

- **Marker:** `[removed secret: <rule id>]`. Findings that overlap are joined into one marker with the first rule's id. The helper counts removals per cycle in its log; it never logs the secret or the text around it.
- **What also protects the user:** tool calls, tool results and thinking are never read into an upload at all (`claudecode/chats.go:201-215`). File contents an assistant printed through a tool are in tool results, so they stay on the computer.
- **Limits, said plainly (also for the README):** it finds secrets by their shape. It can miss: a password in a plain sentence with no label ("use hunter2 to log in"); a secret split over two messages or encoded; a private name or address (that is not a secret by shape); a new provider's key format until the rule file is updated. It can remove too much: a harmless long value after a name that contains "key" or "token". The user's further guards are private chats, folders switched off and delete. Updating the rules means replacing `scrub/gitleaks.toml` with a newer gitleaks file and running the tests.

### D7. The cycle (`chatupload.Runner`)

1. Open the saved workspace from `leorna.db` read-only (`application.OpenReadOnly`, `Workspace`). None, or no sign-in (`login.ErrLoginRequired`) → sleep, try next cycle.
2. Policy: if the stored answer is older than 15 minutes, `GET /v1/client/context/policy`. `uploadEnabled` false → rule 1. A server that answers 404 (older server) → treat as off and ask again in 1 hour. This story's helper never uploads to a server that has no delete, no clean-up and no switch.
3. List chat files (D4). For each: unchanged size and time → skip. New chat → read its head (session id, folder, start time) and store its row; for mode `ask` record a new folder as `pending`.
4. `Decide` (D5). Upload → `ReadTail` from the stored state (at most 16 MiB of file per chat per cycle), then `handoff.UploadNew` with the chat's `next_seq`. Success → one transaction saves the new tail state, `next_seq`, size and time. Any failure → nothing is saved for that chat.
5. Project: `UsageProjectAt(folder, time of the batch's last message)` from the read-only `leorna.db`; empty means no project. WSL folders have no project in this story.
6. Limits per cycle: 64 MiB of file read in total and 60 seconds of work; the rest waits for the next cycle. A big "Add older chats" drains over several cycles.
7. Timing: a cycle every 3 minutes ± 30 seconds (random); the first one 5–60 seconds after start (random), so a company's computers do not all call at the same second.
8. Failures: network error, 5xx or 429 → stop the cycle, wait 3, 6, 12, 24, then 30 minutes (± 20 % random), obey `Retry-After` up to 1 hour; a success resets it. 401 after story 1's own renewal → signed out, wait. 403 `CHAT_UPLOAD_DISABLED` → policy off. 409 `CONTEXT_RESTART` → reset that chat's tail and `next_seq` to 0. 400 → mark the chat `rejected` (+1), skip it for 24 hours, go on with the others.

New in `handoff` (same file as `Upload`, which stays for the manual hand-off):
```go
// UploadNew sends events as the messages numbered firstSeq, firstSeq+1, … of one chat.
// previousAt is the time carried to a first message that has none. It returns how many
// messages were sent. Errors wrap ErrSignedOut, ErrUploadDisabled, ErrRestart, ErrRejected
// or ErrUnavailable (which may carry RetryAfter), so the caller can tell them apart.
func UploadNew(ctx context.Context, client *api.ClientWithResponses, tool tc.ToolID, sessionID, projectID string, firstSeq int64, previousAt time.Time, events []tc.SessionEvent) (int, error)
func UploadPolicy(ctx context.Context, client *api.ClientWithResponses) (enabled bool, retentionDays int, err error)
func DeleteChat(ctx context.Context, client *api.ClientWithResponses, sessionID string) error // 404 counts as deleted
```
`Upload` maps 403 `CHAT_UPLOAD_DISABLED` to "your company turned chat upload off" (today: "this account is not allowed to upload chats").

### D8. Server data (`internal/store/postgres/migrations/000041_chat_upload.{up,down}.sql`)

```sql
-- up
-- Background chat upload (1k5ntzu0b0p). Existing chats get today as their last upload,
-- so their year starts now. No settings row means chat upload is on.
ALTER TABLE context_private_sessions
 ADD COLUMN last_ingested_at timestamptz NOT NULL DEFAULT now(),
 ADD COLUMN deleting_at timestamptz;
CREATE INDEX context_private_sessions_expiry ON context_private_sessions (last_ingested_at);
CREATE INDEX context_private_sessions_deleting ON context_private_sessions (deleting_at) WHERE deleting_at IS NOT NULL;
CREATE TABLE chat_upload_settings (
 tenant_id uuid PRIMARY KEY REFERENCES tenants(id) ON DELETE CASCADE,
 disabled boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
```
```sql
-- down
DROP TABLE chat_upload_settings;
DROP INDEX context_private_sessions_deleting;
DROP INDEX context_private_sessions_expiry;
ALTER TABLE context_private_sessions DROP COLUMN deleting_at, DROP COLUMN last_ingested_at;
```
- Add `chat_upload_settings` to the drop list in `internal/store/postgres/store_test.go:502` and to the table lists at `:34` and `:104` if those list every tenant table (read what they check first).
- **Rollback note for the PR:** the server refuses to start when an applied migration is missing from its build. Going back to an older server needs the down file first. The down step loses the switch settings and the last-upload times; no chat is lost.
- **Renumber note:** if another story's `000041` reaches `main` before this one is merged, the later one renumbers its pair (Justin merges; never done by bringing `main` in here).

Store changes (`internal/store/postgres/context_private_sessions.go`, all tenant-scoped through `orgScope` as today):
- `ResolveOrCreatePrivateSession`: the upsert becomes `DO UPDATE SET last_ingested_at=now() WHERE context_private_sessions.deleting_at IS NULL RETURNING internal_session_id`. No row back → the chat is being deleted → the route answers 503 (retry later).
- `ResolvePrivateSession`, `OwnsPrivateSession`, `ExternalPrivateSession`: add `AND deleting_at IS NULL`.
- New: `BeginPrivateSessionDelete(ctx, actor, external) (internal string, err error)` sets `deleting_at=now()` for the caller's own row and writes the audit row `chat.delete` in the same transaction (target: the internal id; no title, no text); `FinishPrivateSessionDelete(ctx, tenantID, internal)`; `SystemExpiredPrivateSessions(ctx, before time.Time, stuckBefore time.Time, limit int)` (rows with `last_ingested_at < before`, or `deleting_at < stuckBefore`); `SystemMarkPrivateSessionDeleting(ctx, tenantID, internal)`; `ChatUploadDisabled(ctx, tenantID)`; `SetChatUploadDisabled(ctx, actor, disabled)` with audit `chat_upload.disable` or `chat_upload.enable` in the same transaction; `ChatUploadTotals(ctx, actor) (chats, people int, err error)`; `SystemDeleteExpiredShares(ctx, before)`.

### D9. Contract (`contracts/control-plane.openapi.yaml`, then both repos regenerate; additive only)

1. In `/v1/client/context/events` `post.responses`, add `'409': {$ref: '#/components/responses/Conflict'}` and reword the 200 description to "New session messages stored". The request body does not change.
2. Under `/v1/client/context/sessions/{sessionId}` add, and after it the new path:
```yaml
    delete:
      operationId: deleteSessionContext
      security:
        - clientBearer: []
      parameters:
        - name: sessionId
          in: path
          required: true
          schema:
            type: string
            minLength: 1
            maxLength: 200
      responses:
        '204':
          description: The chat and everything the server made from it were deleted
        '401':
          $ref: '#/components/responses/Unauthorized'
        '404':
          $ref: '#/components/responses/NotFound'
        '503':
          $ref: '#/components/responses/ClientSessionUnavailable'
  /v1/client/context/policy:
    get:
      operationId: getContextUploadPolicy
      security:
        - clientBearer: []
      responses:
        '200':
          description: The company's chat upload rules
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ContextUploadPolicy'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '503':
          $ref: '#/components/responses/ClientSessionUnavailable'
```
3. Before `ContextIngestResult:` in `components.schemas`:
```yaml
    ContextUploadPolicy:
      type: object
      additionalProperties: false
      required:
        - uploadEnabled
        - retentionDays
      properties:
        uploadEnabled:
          type: boolean
        retentionDays:
          type: integer
          minimum: 1
          maximum: 3650
```
- Both new routes join the `requireClient` list at `internal/web/handler.go:270`.
- The client's copy `api/control-plane.openapi.yaml` is the same bytes (`cmp` in the gates); `make generate` in each repo.
- No scope change (see "What exists today").

### D10. Server behaviour

- **Upload (`IngestContextEvents`)**, new order: content type → stores present → **switch** (`ChatUploadDisabled`; on → 403 `CHAT_UPLOAD_DISABLED`, "Your company turned chat upload off", before the body is read) → body checks as today → **restart rule:** if the lowest `seq` in the request is above 0 and `ResolvePrivateSession` says the caller has no such chat → 409 `CONTEXT_RESTART`, nothing stored → `ResolveOrCreatePrivateSession` (touches `last_ingested_at`) → store messages → pack and summary as today.
- **Read (`GetSessionContext`)**: `pack.summary` = `knowledge.Summarize(all stored messages)`; `pack.at` = newest message time; `projectId` = the project of the newest message that has one. `CreateContextShare` uses the same summary.
- **Delete (`DELETE …/sessions/{sessionId}`)**: `BeginPrivateSessionDelete` (unknown or not the caller's → 404) → purge → 204. A purge failure answers 503; the row stays marked and the daily job finishes it.
- **Purge (`internal/knowledge/retention`, `Purger.PurgeSession(ctx, tenantID, internalID)`)**, in this order, each step safe to repeat: ClickHouse `SystemDeleteSession` (messages; the chat's own search vector) → MongoDB `SystemDeleteSession` (pack, summary, cursor, digest by id; every rollup whose `sources` holds the chat, returning their kinds and keys) → ClickHouse vectors of those rollups → `FinishPrivateSessionDelete`. Every statement names the tenant.
- **Daily clean-up (`retention.Service`)**: `RunOnce(ctx, now)`: take up to 200 expired or stuck rows at a time (`last_ingested_at < now − 365 days`, or `deleting_at` older than 5 minutes), mark, purge, repeat until none or until 30 minutes passed; then `SystemDeleteExpiredShares(now − 365 days)` (Q4); log counts only. `RunScheduler(ctx)` runs it every day at `LEORNA_CHAT_RETENTION_HOUR` (UTC, default 4), like `compaction/scheduler.go`. The 365 days is a constant in code, not a setting. Started in `cmd/control-plane/main.go` next to the compaction job, only when both chat stores are present. Chats from before `context_private_sessions` existed have no owner row and are not touched (follow-up 6).
- **Policy (`GET …/policy`)**: `{uploadEnabled: !disabled, retentionDays: 365}`.
- **Admin page `GET /admin/chat-upload`** (admins only, pattern of `client_devices.go`): the switch state with one button ("Turn chat upload off" / "on"), the lines "Chats stored: N, from M people" and "Chats are deleted one year after their last upload", and the button "Delete expired chats now". `POST /admin/chat-upload/switch` and `POST /admin/chat-upload/delete-expired` (form posts with the CSRF field checked against the cookie, 303 back with a message; the second runs the clean-up for the admin's own company only and writes audit `chat_upload.delete_expired` with the count). Link on the admin home under "Sign-in and security". Change history words: "Turned chat upload off", "Turned chat upload on", "Deleted expired chats", "Deleted one of their uploaded chats".

### D11. Tenant and privacy rules (for builders and reviewers)

- Every new query carries `tenant_id` from the signed-in session or pass, never from a request body. The three `System…` functions are for the in-process job only and are never wired to a route with outside input, except the admin "run now", which passes the admin's own tenant.
- A chat belongs to (tenant, user). Delete and read resolve through `context_private_sessions` with both. Another person's id answers 404, the same as an unknown id.
- No dev-login stub, no bypass, no relaxed check anywhere. Tests use fakes and the dev mode the harness already uses.
- Logs and audit rows never hold chat text, titles, folder names, tokens or the removed secrets.

### D12. End-to-end harness and live driver (client)

- `chatupload/e2e_harness_test.go`: a lean copy of `login/e2e_harness_test.go` (same `e2eNetwork`, `e2eVault`, `startE2E`), plus the ClickHouse and MongoDB variables passed to the binary as `LEORNA_CLICKHOUSE_*` and `LEORNA_MONGO_*`, an admin session (dev login) with form posts, and `psql(t, sql)` for AC12 (session ids are checked against a UUID pattern before they go into SQL). A shared harness package is still story 1's follow-up; do not build it here.
- `chatupload/live_test.go`: tests named `TestLive…`, one per AC that has a live line. They skip unless `LEORNA_LIVE_SERVER_FILE` names the mode-600 file with the live server's company address. They never print the address. Sign-in: the driver starts the normal device sign-in, writes the approval link and code to a mode-600 file in the scratch HOME, and waits while the agent approves it in the real browser with the demo sign-in. They use only scratch tool homes and made-up chats, and they put back what they change (switch on, pause off). These are not ac-check rows.

### D13. Docs

- Client `README.md` ("Context switching in the app") and `handoff/README.md`: what the helper does, the commands, where its files are, how to turn it off (`pause on`, `remove`), what secret removal does and its limits (D6).
- Control plane `internal/knowledge/README.md`: uploads are only-new messages; the restart answer; delete; one year; the switch; fix lines 74 and 83; line 187 now says text is scrubbed on the computer first, with the limits.
- `delivery/stories.json`: this story's entry appended as text at the end (after story 1's), PR lists empty.

### D14. Merge order

Control plane first, then the client. A client with this story against a server without it stays quiet: the policy route answers 404 and the helper sends nothing.

## Skills

Every role: `leorna`, then `engineering-best-practices`. Control-plane roles add `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`, `privacy-compliance-guard`. Client roles add `security-best-practices`, `privacy-compliance-guard`. Builders: `test-driven-development`, plus `mutation-testing-discipline` for the guards (the `Decide` table, the scrub door, the switch, tenant checks, the restart rule); mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Two-repo verification mechanics (orchestrator)

- `ac-check.sh --repo <client worktree> --base 8170bb8c48b53d260c67c0ae2808b6dcf3ce8802 --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers the 14 agent-run ACs. The live one is owed to Justin. If story 1's client head moved and was merged in, the base is that new head.
- Reviews are per repo: `<evidence>/review-<n>/review.json` for the client and `<evidence>/control-plane/review-<n>/review.json` for the control plane. Run `review-check.sh` once per repo (bases: the two story-1 heads); MOVE ON needs both.
- The verifier and the auditor each build the control-plane binary from the control-plane story head, start their own ClickHouse and MongoDB containers and their own database, run the supporting receipts and both repos' gates, run the `cmp` of the two contract files, and name both heads. A control-plane head change after acceptance needs review → verifier → auditor again.
- Builder order (Q7): builder 1 builds Part 1 and stops at `ready-for-review` with branch and head. Builder 2 gets that head and builds Part 2. The control-plane review can start while builder 2 works.
- The session sits in neither repo's story worktree: start every writing agent with its own worktree, brought up to the named head first.
- Live checks (Part 3) come after `ac-check.sh` is satisfied, when Justin says his live server is up.

## Host prerequisites (checked 2026-12-18 on the WSL desktop)

Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`; golangci-lint and govulncheck in `~/.local/leorna-toolchain/bin`; gcc present; gitleaks 8.30.1 at `/usr/local/bin/gitleaks`; Python 3.14; Docker works; `leorna-test-pg` is up (Postgres 18.6); images `mirror.gcr.io/clickhouse/clickhouse-server:25.8` and `mirror.gcr.io/library/mongo:7.0.48` are local (the second was pulled today, 1.19 GB); `github.com/BurntSushi/toml` v1.6.0 is in the Go module cache; WSL interop runs Windows test programs; `systemctl --user` is running. **Missing:** `oasdiff` (API compatibility is read on the PR), `psql` on the host (use `docker exec … psql`), a Windows C compiler (so the Windows tests here are the cgo-free packages only; the full Windows program is built as in story 1's live check). Gates: control plane `make check` and `bash ./scripts/test-module-add.sh`; client `make check`, then `node --test scripts/*-ui.test.cjs`, then `make lint audit`. Keep `TMPDIR` short and real. A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under the memory cap. Never let a failing assertion print whole chats (compare lengths and hashes first).

## Tasks — Part 1: control plane (builder 1)

Worktree and branch `feat/1k5ntzu0b0p-background-chat-upload` from story 1's head `b3c8dfd…` (read story 1's branch again first; if it moved, start from its new head and say so; never from `main`). One commit per task, `feat(1k5ntzu0b0p): …`, each green (`go build ./... && go vet ./...` plus the task's tests). Write each test first and see it fail for the stated reason. No `.github/` change. Leave the untracked `deploy/local/` and `=40` alone.

- **P1. Contract.** D9 at its three anchors; `make generate`; add the two operations where the server stub and `packages/contracts/roundtrip_test.go` list operations; the two handlers answer 503 in this commit so the build is green. `make contracts-check` passes. `git diff <base> -- packages/contracts/controlplane.gen.go | grep '^-'` shows only reworded description lines and the embedded-spec blob.
- **P2. Migration and store.** D8's files and store functions. Tests in `./internal/store/postgres/`: `TestChatUploadMigrationUpDownUp` (S2: fill a row before the migration, apply, check, down, up), the store half of `TestChatUploadIsTenantAndOwnerIsolated` (S1), the upsert on a row being deleted, `ChatUploadTotals`.
- **P3. Upload rules.** D10's new order in `internal/web/context_ingest.go`. Tests: `TestIngestAsksForTheWholeChatWhenItHasNone` (S4), switch off refuses before the body is read (a body over 2 MiB still gets 403), a chat being deleted answers 503, `last_ingested_at` moves on every upload.
- **P4. Read-time summary and project.** `GetSessionContext` and `CreateContextShare` (D10). Test `TestSessionSummaryCoversEveryStoredMessage` (S6): two uploads of one chat, the summary holds the first and the last message; `projectId` is filled. Update existing tests that pinned the stored summary, and say which.
- **P5. Purge.** `SystemDeleteSession` in `internal/knowledge/clickhouse` and `internal/knowledge/mongo`; package `internal/knowledge/retention` with `Purger`. Test `TestPurgeSessionRemovesEverythingForOneTenantOnly` (S3) against real ClickHouse and MongoDB (`LEORNA_TEST_CLICKHOUSE_URL`, `LEORNA_TEST_MONGO_URL`): two companies with the same chat id, purge one, every store of the other is unchanged; run it twice. Add the MongoDB part's test name to `scripts/run-mongodb-integration-tests.sh` (and to `scripts/test_mongodb_ci.py` if it pins that list), so CI requires it.
- **P6. Delete route.** D10. Tests in `./internal/web/`: owner deletes (204, then 404 on read), another person and another company get 404 (web half of S1), purge failure gives 503 and a later run finishes it, audit row `chat.delete` names the person.
- **P7. Policy route.** `{uploadEnabled, retentionDays: 365}`; follows the switch.
- **P8. Daily clean-up.** `retention.Service` (`RunOnce` with an injected clock, `RunScheduler`), `SystemDeleteExpiredShares`, wiring in `cmd/control-plane/main.go`. Tests: 366 days goes, 364 days stays, a stuck `deleting_at` row is finished, `TestSharedCopiesExpireAfterOneYear` (S7), the scheduler's next-run time.
- **P9. Admin page.** D10's page and two posts, home link, audit words. Tests: `TestChatUploadSwitchAdminOnlyWithPostgres` (S5: a member gets 403, a missing or wrong CSRF value is refused, the audit row's actor cell is the admin, a second admin of another company sees only their own numbers); keep `TestEveryConsolePageIsReachableFromAdminHome`, `TestAdminHomeGroupsPagesUnderHeadings` and `TestChangeHistoryWordsEveryRecordedAction` green. One screenshot of the page (no address bar).
- **P10. Docs and record.** D13's control-plane parts. Draft the PR's migration, rollback and security notes.
- **P11. Gates.** `make check` and `bash ./scripts/test-module-add.sh` with their real exit codes. Stop at `ready-for-review`.

## Tasks — Part 2: client (builder 2)

Worktree and branch `feat/1k5ntzu0b0p-background-chat-upload` from story 1's client head `8170bb8…` (same rule: follow story 1's branch, never `main`). Needs builder 1's head and a binary built from it.

- **C1. Contract.** Copy the control plane's contract file byte for byte to `api/control-plane.openapi.yaml`; `make generate`; `cmp` the two files.
- **C2. Secret remover.** `go get github.com/BurntSushi/toml@v1.6.0`, `go mod vendor`; `scrub/gitleaks.toml` (check its sha256 against "Proved here" 3; if you take a newer gitleaks file instead, say which and re-run the parity test); `scrub/scrub.go` per D6. Tests: one case per row of D6's table and per sample kind in "Proved here" 1 (fake values built at run time from parts; a stride that keeps them high-entropy; no vowels-only words like "false" inside them), clean text unchanged, overlap joining, a parity test that runs the installed `gitleaks stdin` on each sample and requires every gitleaks finding to be removed (skips with a clear line when gitleaks is absent; the gates here have it). Add `scrub` and `chatupload` to the `fmt` folder list in `Makefile:11`. Notices in `THIRD_PARTY_NOTICES.md`.
- **C3. `handoff`.** Scrub in `contextEvents` and the Share title; `UploadNew`, `UploadPolicy`, `DeleteChat`, the error kinds, the new 403 wording (D7). Tests with the package's existing fake server: numbering starts at `firstSeq`; a marker never empties a message; each status maps to its error kind; existing `Upload` and `Share` tests stay green (fix fixtures that held secret-shaped text, and say which).
- **C4. Tail readers.** D4 in `toolconnector/claudecode` and `toolconnector/codex`, with the old readers moved onto the same per-line code. Tests: chunked read equals whole read (random chunk sizes, both tools, both Codex formats, the duplicate rule across a chunk border); a half-written last line waits; a replaced file restarts; a 40 MiB file is read in parts (made at run time, removed after); `AllChatFiles` ignores deeper sub-agent files and links.
- **C5. `chatupload/sources`.** Local and WSL listers (D4). The WSL half compiles only on Windows; its test is AC10 (see the table for how to run it) plus a unit test of the UTF-16 decoding and the `docker-desktop` filter that runs everywhere.
- **C6. Store and rules.** `chatupload/store.go`, `settings.go`, `decide.go` (D5). Tests: one case per row of the `Decide` table and the orderings that matter (private beats picked; pause beats all; folder `off` beats mode `all`; a picked older chat in an `off` folder uploads); `SetMode` sets the choice time once; two processes writing the store at once do not fail (busy wait).
- **C7. Runner.** D7. Unit tests with a fake API for the failure table (each status, back-off times on an injected clock, `Retry-After`, the 24-hour skip, the restart reset, the per-cycle limits).
- **C8. Process.** `chatupload.Main`, the lock, the hand-over, the commands, the log (D2); `cmd/leorna-chat-helper/main.go`; the branch in `cmd/leorna-client/main.go`. Compile the desktop program once with the tags the repo's own build uses and record the command and result.
- **C9. Start at login.** `chatupload/startup` (D3); `Ensure` called from `desktop.Bridge.Startup` through an injectable function, with a `desktop` test that it is called once and never blocks start. Supporting Windows receipt `TestWindowsRunEntryRoundTrip` through interop, under the test key only.
- **C10. End-to-end and live driver.** D12; the 14 AC tests exactly as "What each AC test asserts" says; one terminal screenshot per AC (command, pass lines, exit line; no address, no email).
- **C11. Docs.** D13's client parts.
- **C12. Gates.** `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, `GOOS=windows go vet` as `leorna/references/gates.md` says, `GOOS=darwin go vet ./chatupload/... ./scrub/...`. Stop at `ready-for-review`.

## Tasks — Part 3: live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Install.** An agent installs the reviewed control-plane candidate on Justin's own live server in local image mode, as the shared live notes say. Never Christian's or Yan's servers. The address stays in the mode-600 file under `<evidence>/live/` and in no log, picture, chat or card.
- **L2. Per-AC live checks.** One agent runs every "Live check (agent)" line above: the live driver from a scratch HOME for the client side, a real browser for the admin pages, with the demo sign-in. One screenshot per check with the address bar hidden, saved under `<evidence>/live/`. It puts back what it changed and deletes nothing by hand. A check that cannot run is reported as not run, with the reason.
- **L3. Whole-app click-through walk.** After L2, one agent walks the whole admin console in a real browser like a user (every page linked from the admin home, the new "Chat upload" page, Change history, "Signed-in computers"), read-mostly, and reports any error on screen, broken link or page that looks wrong. It changes nothing it does not put back.
- **L4. Justin's own check.** AC15, with the checklist below.

## Live checklist (Justin; AC15; can be done together with story 1's AC11)

It needs your Windows PC, this story's Windows app and a server running this story. The server's address stays out of chat, ClickUp and screenshots.
1. Open the app and sign in once. Close the window.
2. In a terminal: `leorna-client.exe --chat-upload-helper mode all`.
3. Restart Windows. Do not open Leorna. Open WSL, write one message in a Claude Code chat there. Write one message in a Claude Code or Codex chat on Windows.
4. After about five minutes open the admin page "Chat upload": "Chats stored" went up by 2.
5. Optional: let the app update itself once while the helper runs; the update finishes and the helper still uploads.
6. `leorna-client.exe --chat-upload-helper pause on` when you want it quiet again.

## Security and privacy notes (for the PR texts)

- **What leaves the computer:** only user and assistant text of chats the user allowed, after secret removal, plus the tool name, the tool's chat id, message times, token counts and, when the folder is tied to one, the project id. Never folder names, file paths, tool calls, tool results, thinking, titles of private chats, or anything about chats that are skipped.
- **Where it goes:** the company's own Leorna server, under the person's own account. Private to that person until they share. Admins see counts and Change history lines, not chat text. The nightly AI summary (when the company enabled it) now gets text that was scrubbed first.
- **Control the user has:** nothing uploads before a choice; folders; private chats; pause; delete; `remove`.
- **Control the company has:** the switch; one-year deletion that cannot be set longer.
- **Deletion is complete:** messages, search vectors, pack, summary, digest, cursor and every rollup built from the chat. A shared copy is its own thing: the person deletes it with the existing share delete, or it expires after a year.
- **Secrets on disk:** the helper keeps no copy of chat text. `chats.db` holds ids, folder names, counters and hashes; it is mode 600. The sign-in stays in the system's secure storage (story 1).
- **New inputs the server reads:** one path id on delete (length-checked, resolved only through the caller's own rows) and two admin forms (CSRF-checked). No new input reaches SQL or ClickHouse except as a bound parameter.
- **Data residency:** unchanged; chats stay on the company's own server and its own databases.

## OS caveats

- **Windows:** the Run entry is per user and needs no admin rights. A program built for the window system prints to a pipe or a file but not to a console window; `status` is read with `> file` or from PowerShell. Tool homes set only in a shell profile (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`) are not seen by a program started at login; only the default folders and variables set for the whole user are.
- **WSL:** only running WSL systems are read; non-default tool homes inside WSL are not seen; chats in WSL folders get no project in this story; reading goes through Windows' WSL file share, which is slower than a local disk (84 ms for 17 files here).
- **macOS:** not proved in this session (no Mac). The LaunchAgent text is tested as text; the first real load is a follow-up check on Justin's Mac. A macOS privacy prompt for files under the home folder is not expected for `~/.claude` and `~/.codex`.
- **Linux:** the headless helper needs the system's secret storage for sign-in (story 1). A desktop without systemd uses the autostart file.
- **File watching:** none. The helper compares size and time every cycle. This works the same on all three systems and over the WSL share, and costs one folder listing per cycle.

## Risks

- **Scale (a million engineers; no load test in this story, as agreed):**
  - Renewal is limited to 1,000 a minute per server process (`handler.go:209`); with one-hour passes that is about 60,000 signed-in computers per process. The helper makes every computer renew every hour, all day. Raise or shard the limit before a big company (follow-up 3).
  - Upload has no limit on the server. The helper spreads its calls (random start, ± 30 s, back-off, `Retry-After`), but a server restart at 9 am still gets every computer within minutes. A per-person limit on the upload route is follow-up 3.
  - The nightly AI summary now sees every chat, not only handed-off ones: cost grows with all chat text. It can be turned off per server today (no key); a per-company budget is follow-up 4.
  - Storage grows with every engineer's daily chat text for one year. ClickHouse deletes are background rewrites; many deletes at once are heavy. The clean-up runs in batches of 200 with a 30-minute stop.
  - The hand-off read builds the summary from all messages each time and reads at most 100,000 messages a chat.
- **A missed secret reaches the server.** Mitigated by D6's rules, the limits said in the README, private chats, delete and the switch. It cannot be made zero.
- **Too much is removed** and a handed-off chat reads oddly. The marker names the rule, so the cause is visible.
- **Two computers continue one chat.** Both number messages from their own file; the later upload replaces the earlier one's numbers. Accepted (your decision); a delete on one computer can be undone by the other computer's next upload.
- **A tool rewrites its chat file** (compaction, a new format). The head hash catches a replaced file and restarts the chat; a new line shape is skipped like today. A format change in Claude Code or Codex needs the readers updated, as today.
- **The helper and the updater.** Proved only by AC8's test with a copied test program, not with the real updater; step 5 of the live checklist covers it.
- **The copied test harness** now exists three times (`selfupdate`, `login`, `chatupload`). Story 1's follow-up for a shared package gets more urgent.
- **`BurntSushi/toml`** is a new dependency in the client. It is small and well known; `make audit` covers it.
- **Size of the story.** If builder 2's part runs long, the natural cut is: C1–C8 and C10 first (upload works when started by hand), then C9 (start at login). Ask before cutting.

## Choices made (say if you want any changed)

1. The helper is the app's own program with a flag, plus a tiny window-less twin for tests and Linux. No new release file.
2. No file watcher; a look every 3 minutes.
3. The queue is a position per chat, not a copy of the chats.
4. The cut-off for "older chats" is the moment the user first chose a mode, not the install time. With part 5's setup card these are the same minute.
5. A folder is the chat's exact working folder. Sub-folders are their own folders.
6. A picked older chat uploads even when its folder is off (the pick is the more exact wish). Private and pause still win.
7. A chat the server refuses (400) is skipped for 24 hours, not forever.
8. A deleted chat is marked private on the computer, so it does not come back.
9. A user's own delete writes one Change history line with no chat text.
10. The admin page shows counts only. No list of chats, no names of chats.
11. The helper refuses to upload to a server without this story (no policy route).
12. The one-year length is fixed in code.
13. Sub-agent transcripts and archived Codex chats are not uploaded.

## Assumptions (for the PR texts)

- "Every few minutes" = 3 minutes.
- Claude Code's chat file name is its session id (as today's reader assumes).
- The demo person on the live server can open at least one project (AC14's live check).
- CI's ClickHouse and MongoDB versions are the ones production uses.
- A CI gap is not fixed here: the client's CI does not run the end-to-end tests (they need a control-plane binary); they run locally, as in story 1.

## Follow-ups (not in this story; I propose cards, I create none)

1. A macOS and a Linux release of the client (and with it a Linux helper inside WSL, if you ever want B of Q1).
2. A sign-in for WSL and headless Linux (story 1's follow-up 4); story 3's `leorna switch` inside WSL needs it too.
3. Server limits per person on the chat routes, and a renew limit that scales.
4. A per-company budget or switch for the nightly AI summary.
5. "List my uploaded chats" route (parts 3 and 5 will want it).
6. Clean-up of chats stored before owner rows existed (legacy rows with no owner).
7. A shared end-to-end harness package in the client (story 1's follow-up, now three copies).
8. An uninstaller step that runs `remove`.
9. Updating `scrub/gitleaks.toml` as a routine (for example with each gitleaks release).

## Other things found (not fixed here unless noted)

- The stored summary covers only the last request of a chat. Today's client already hits this for chats over 1,000 messages. **Fixed here** (D10, S6).
- `internal/knowledge/README.md:83` is out of date (unknown chat → 404, not 200). **Fixed here** (D13).
- Chats over 32 MiB cannot be handed off by hand today (`claudecode/chats.go:164`, `codex/chats.go:133`); 2 of 17 Claude Code chats on this desktop are that big. The helper is not affected (D4). The manual hand-off keeps its limit; story 3 should know.
- The control-plane main checkout has an untracked file named `=40`. Not mine; left alone.

## Completion contract

Each builder returns: branch, head SHA, base SHA (the story-1 head it started from), the diff stat against story 1's branch (`git diff --stat feat/1k5ntzu0b0k-persistent-sign-in...HEAD`), the gate results with real exit codes, one line per AC or supporting test it added (name → result), anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write, no merge of `main`. The story is ready for hand-over only when both repos have a clean review on their current heads, the verifier and the blind auditor accept the 14 agent-run ACs on the client head with the control-plane head named, and `ac-check.sh --reviews` prints `READY FOR THE USER` (AC15 owed to Justin). The live checks of Part 3 follow when the live server is up; their results go to `<evidence>/live/`.

## Justin's answers (2026-12-18)
"yes go": every ⭐ answer. Q1 A (Windows helper reads WSL folders), Q2 nothing uploads until a mode is chosen, Q3 the switch stops every chat upload, Q4 one year from the last upload (whole chat), Q5 one remover (gitleaks 8.30.1 rules + 7 own, `BurntSushi/toml`), Q6 build/test all three systems, ship Windows only, Q7 two builders in a row (control plane, then client), Q8 AC15 with story 1's AC11 and the other live checks. Stacking rule: never merge or bring in `main`; bases are story 1's branches.

## Pipeline state (main session, 2026-12-18, for resuming)
- Approved; `evidence/1k5ntzu0b0p/plan-approved.md` installed. Worktrees made on story 1's heads: control plane `.claude/worktrees/1k5ntzu0b0p-background-chat-upload` at `b3c8dfd`, client same path at `8170bb8`.
- Builder 1 (control plane) dispatched: `briefs/1k5ntzu0b0p-background-chat-upload-builder-cp.md`. Next: builder 2 (client) from builder 1's head → review loop per repo → verifier → auditor → `ac-check.sh --base 8170bb8…` → live checks on the 2026-12-18 server → finisher.
- Live server setup agent dispatched in parallel (`briefs/1k5ntzu0b0k-live-server-setup.md`), installs story 1's cp `b3c8dfd` on Justin's own Scaleway project; address only in `evidence/1k5ntzu0b0k/live/server.env`.
- **Builder 1 ready (2026-12-18):** control plane `539b8b4` (13 commits on b3c8dfd), make check 0, S1–S8 pass, migration 000041. Contract sha256 7ab32032…; markers in builder-cp report (`evidence/1k5ntzu0b0p/builder-cp/INVENTORY.md`). Next: builder 2 (client) + cp review-1 in parallel.
- **Control plane MOVE ON (2026-12-18):** review-2 clean at `249e35d` (fixer 1 fixed R1-1 delete/upload race). P3s in `evidence/1k5ntzu0b0p/follow-ups.md`. Waiting on builder 2 (client); then client review loop → verifier → auditor → live checks.
- **Builder 2 ready (2026-12-18):** client `29b7ee6` (17 commits on 8170bb8), AC1–AC14 pass against cp `249e35d`, 47 mutants. 31 rulings in `evidence/1k5ntzu0b0p/builder/INVENTORY.md`. Next: client review-1 (Fable, full 8170bb8..29b7ee6).
- **Client review-1 (2026-12-18):** REVIEW AGAIN at 29b7ee6: R1-1 P1 (folder switch ignores WSL chats), R1-2…R1-6 P2 (Windows replacement unseen in first 15 s; windowsgui commands print nothing; private/delete before a chat is found; redis://:pw@host missed; AC10 stopped-WSL clause cannot fail). Fixer 1 client dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-fixer-1-client.md`). Next: client review-2 (full, from 8170bb8).
- **Client fixer 1 done (2026-12-18 night):** head `8690d79`, R1-1…R1-6 (+R1-12) fixed, all gates and AC1–AC14 pass. Client review-2 (full from 8170bb8, Opus) next.
- **Client review-2 (2026-12-19 night):** REVIEW AGAIN at 8690d79: R2-1 P2 (`private`/`delete` confirm an id that matches nothing; from fix 3e904af). R1-1…R1-6 closed. Fixer 2 client dispatched; then review-3 (delta 8690d79..new head).
- **Client fixer 2 done:** head `4d79595` (R2-1 fixed; gates and AC1–AC14 pass; 17/17 mutants). Review-3 (delta 8690d79..4d79595) next.
- **Client MOVE ON (2026-12-19):** review-3 clean at `4d79595`. Verifier dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-verifier.md`).
- **Verifier (2026-12-19): not clean** at 4d79595: AC5 cited test lacks a private-key fixture (P2; code correct). 13/14 accepted, all gates 0, 16/16 finding mutants killed, migration proof OK. Fixer 3 client (test only) → review-4 delta → verifier-2 → auditor.
- **Fixer 3 done:** head `eae6a64` (AC5 test gets a private key; gates 0). Review-4 (delta + hand-over flake severity) next.
- **Client review-4 (2026-12-19):** ASK JUSTIN at eae6a64: only R4-1 (P2) left from round 3 on: the hand-over watch is armed after the lock and store open, so a program replaced in that window is never handed over (AC8 flakes 2/20 under load; product risk on update/roll-back). Fixer 3 AC5 change clean. Waiting for Justin: fix or follow-up (record in `evidence/1k5ntzu0b0p/review-4/justin.json`).
- **Justin 2026-12-19: "Go" → fix R4-1.** Fixer 4 client dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-fixer-4-client.md`).
- **Fixer 4 done:** head `06103af` (R4-1 fixed; RED 5/5 → green; gates 0; AC1–AC14 pass; 3 hand-over tests 20/20 under load). Review-5 delta next.
- **Client MOVE ON (2026-12-19):** review-5 clean at `06103af`. Verifier 2 dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-verifier-2.md`).
- **Verifier 2 (2026-12-19): clean** at 06103af / 249e35d (AC1–AC14 accepted; READY FOR THE USER self-check; P3s F1–F3 to follow-ups). Blind auditor dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-auditor.md`).
- **Auditor 1 (2026-12-19): not clean**; ac-check `NOT ACCEPTED: 5 of 15` at 06103af (AC5, AC8, AC9, AC11, AC13: cited tests leave out a clause; code correct). Fixer 5 client (tests only) → review-6 → verifier-3 → auditor-2 → ac-check.
- **Fixer 5 done:** head `39a1b30` (5 cited tests strengthened, tests only; 34 mutants killed; gates 0; AC1–AC14 pass). Review-6 delta next.
- **Client MOVE ON (2026-12-19):** review-6 clean at `39a1b30` (P3s to follow-ups). Verifier 3 dispatched.
- **Verifier 3 (2026-12-19): clean** at 39a1b30 (AC1–AC14; auditor mutants all caught by cited tests). Blind auditor 2 dispatched.
- **Story 3 approved (2026-12-19):** starts when story 2 is ac-check-final (see 1k5ntzu0b0q plan).
- **Auditor 2 (2026-12-19): not clean**; ac-check `NOT ACCEPTED: 2 of 15` at 39a1b30 (AC8 default look interval unpinned; AC12 clean-up checked only by 404). Fixer 6 (tests only) → review-7 → verifier-4 → auditor-3.
- **Fixer 6 done:** head `55184f9` (AC8 default-interval run + pin; AC12 store counts; gates 0; AC1–AC14 pass). Review-7 delta next.
- **Client MOVE ON (2026-12-19):** review-7 clean at `55184f9`. Verifier 4 dispatched.
- **Verifier 4 (2026-12-19): clean** at 55184f9 (P3 F1 to follow-ups). Blind auditor 3 dispatched.
- **ac-check (2026-12-19): READY FOR THE USER 14 of 15 on 55184f9** (`ac-check-3-55184f9.txt`; verifier 4 + auditor 3 clean; AC15 owed). Live upgrade of the 2026-12-18 server to cp 249e35d dispatched (`briefs/1k5ntzu0b0p-background-chat-upload-live-upgrade.md`); then live checks L2/L3 → ClickUp upload + "in verification" → finisher drafts.
- 2026-12-19: Justin said "Forget AC15." AC15 (live, restart Windows without opening Leorna) dropped; not owed (evidence/1k5ntzu0b0p/justin-ac15.json).
- 2026-12-19: server upgraded to 249e35d; live check clean (13/14 live, AC14 not run live: no project for demo sign-in; AC5 helper path only); walk 111 pages; test team 'Live check 1k5ntzu0b0p' left for Justin to delete; 14 test chats on server. Card set to in verification; ClickUp poster dispatched.
- 2026-12-19: ClickUp evidence posted (30 images, comment 'Verified, not merged yet'), read back OK. Gap: no native Windows helper hand-over proven anywhere (AC8 ran on Linux; AC15 dropped) — offered to Justin.
- 2026-12-19: finisher ready (drafts in evidence/1k5ntzu0b0p/finisher/, PR bodies in ~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0p-*.md). Stage: code-reviewed, AC1–AC14 accepted, live-checked; not pushed.
