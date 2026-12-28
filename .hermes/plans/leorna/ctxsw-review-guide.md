# Context switching: a guide for the reviewer

For Christian and the AI agent that reviews this branch.

## 1. The first screen

**What it is.** A person works on a chat in Claude Code, types `leorna switch codex`, and goes on in
Codex with the same messages on screen; the way back works too. The app does the same with buttons
(Continue, Share, Import), and a small helper uploads new messages in the background when the person
has allowed it. Every route goes through the company's Leorna server, and things that look like
secrets are removed on the computer first.

**Where it stands** (code of `503f4d3`; only commits of this guide come after it):

| Point | State |
| --- | --- |
| Built | 16 stories: 15 for Windows, Ubuntu inside Windows and Linux, and 1 for the Mac |
| Reviewed | Automated (AI) reviews only, repeated until nothing serious was left. **They are not a human approval.** |
| Checked a second time | The 15 stories were accepted on `4a2bbfb` by independent automated checks [notes] |
| Seen live | On `4a2bbfb`, on Windows with Ubuntu, with a test server that has since been deleted [notes] |
| The nine commits after `4a2bbfb` | Small fixes. Reviewed once, `make check` green. **Not** verified by a second pair, **not** seen live |
| Mac | Code is built and its tests pass on Linux. **Never run on a real Mac.** Paused by Justin |
| Pull request | None yet, in either repository |

**How to get both parts.** Both branches are on GitHub:

| Repository | Branch | Code head |
| --- | --- | --- |
| `LeornaAI/leorna-client` | `feat/1k5ntzu13x7-mac-joined` | `503f4d3`, with this guide's commits on top |
| `LeornaAI/leorna-control-plane` | `feat/1k5ntzu0xe6-revoke-deletes-copy` | `b712447` |

**What we ask of you**

1. Judge the design decisions in section 4, above all the ones about privacy.
2. Look hardest at the six places in section 6, "What to look at hardest".
3. Answer the questions in section 11.
4. Tell us which open items in section 8 must be fixed before a merge.

**Where to start reading**, in this order:

1. `README.md:1211` (Switch a chat from the terminal) and `README.md:895` (Background chat upload):
   the rules in words, each with a table that names its tests.
2. `chatupload/switch.go:562` `switchChat`: one switch from start to end, with numbered steps.
3. `chatupload/decide.go`: the two rule tables that say whether a chat may go up.
4. `handoff/allowed.go` and `handoff/upload.go:103`: the check before every request, and the sending.
5. `scrub/scrub.go`: how secrets are removed.
6. `chatupload/switch_back.go:88` and `toolconnector/internal/chat/add.go:94`: writing into a
   person's own chat file. This is the riskiest code.
7. `chatupload/terminal_pick.go:126`: which chat belongs to this terminal.
8. `api/control-plane.openapi.yaml`: the only link between the two repositories.

**How to read this guide.** `path:line` is this repository at `503f4d3`. `server:path:line` is
`leorna-control-plane` at `b712447`. **[notes]** marks a statement that comes from our own records and
can't be checked in the code.

## 2. Scope

**Size.** 873 commits and 818 changed files against `main` (`df3d620`): 177,170 lines added, 1,220
removed. Of the added lines about 130,000 are tests and test helpers, 34,000 are our Go program code,
1,200 are generated, 4,500 are vendored libraries, 1,900 are the app's pages and 5,100 are documents,
scripts and the like. Read by package, not by commit.

"Accepted" means accepted on `4a2bbfb` by the automated checks described above [notes].

| Card | Story | What it does | Main place | Status |
| --- | --- | --- | --- | --- |
| 1k5ntzu0b0k | Stay signed in | One sign-in per computer that renews itself; an administrator can end it | `login/`, server | Accepted |
| 1k5ntzu0b0p | Background chat upload | A helper sends new messages every 3 minutes, if allowed | `chatupload/runner.go`, server | Accepted |
| 1k5ntzu0b0q | `leorna switch` | The terminal command, also inside Ubuntu | `chatupload/switch.go`, `chatupload/command/` | Accepted |
| 1k5ntzu0b0t | The chat of this terminal | A hook in the tools notes which chat runs in which terminal | `chatupload/terminals/`, `chatupload/toolhooks/` | Accepted |
| 1k5ntzu0b0u | Choose what uploads | Folders, private chats, older chats, pause, delete | `chatupload/view*.go`, `desktop/` | Accepted |
| 1k5ntzu0jhu | The hook's switch in the app | Turn the hook on and off, and see its real state | `chatupload/toolhooks/switch.go` | Accepted |
| 1k5ntzu0jhv | Offers at a usage limit | At a plan's limit, offer the other tool | `chatupload/limits/` | Accepted |
| 1k5ntzu0jjv | No Codex helper threads | Codex's internal side threads are never uploaded or listed | `toolconnector/codex/` | Accepted |
| 1k5ntzu0v99 | Chats inside Ubuntu, in the app | Continue and Share for chats in WSL | `desktop/`, `chatupload/window_wsl*.go` | Accepted |
| 1k5ntzu0v9x | Word for word | The copy holds every message, not a summary | `toolconnector/internal/chat/` | Accepted |
| 1k5ntzu0vgc | Switching back goes on in your chat | New messages are added to the chat you came from | `chatupload/switch_back.go` | Accepted |
| 1k5ntzu0vgd | Codex chats that were rewound | Text a person took back is not copied | `toolconnector/codex/parts.go` | Accepted |
| 1k5ntzu0vge | Import into Ubuntu | A teammate's shared chat, into a folder in WSL | `chatupload/import.go` | Accepted |
| 1k5ntzu0vj1 | Small fixes | Three parts, about wrong chats, wrong words and missing choices | across | Parts 1 and 2 accepted. **Part 3 is the nine unverified commits** |
| 1k5ntzu0xe6 | Take back means deleted | Taking back a share deletes the server's copy | server, `handoff/share.go` | Accepted |
| 1k5ntzu13x7 | Switch on a Mac | The command, start entry and terminal key for macOS | `chatupload/command/mac.go`, `chatupload/terminals/key_darwin.go` | Built. **Not run on a Mac** |

## 3. Architecture

### The parts

| Part | What it is | Where |
| --- | --- | --- |
| The app | A Wails window. The page calls Go functions of the bridge | `cmd/leorna-client/`, `desktop/`, pages in `cmd/leorna-client/frontend/dist/` |
| The `leorna` command | The same code under another program name | `chatupload/switch.go:153` `CommandName`, `:162` `CLI`, `cmd/leorna` |
| The helper | The app's program started with `--chat-upload-helper`. One per person, started at sign-in to the computer | `chatupload/runner.go`, `chatupload/process.go`, `chatupload/startup/` |
| The Ubuntu script | A small `sh` program at `~/.local/bin/leorna` in each running WSL system. It runs the Windows program, then opens the Linux tool | `chatupload/command/wsl.go:65` |
| The hook | One `SessionStart` entry in Claude Code's `settings.json` and Codex's `hooks.json`. It writes one line and sends nothing | `chatupload/toolhooks/items.go`, `chatupload/terminals/notes.go` |
| Tool connectors | They read and write the tools' own chat files | `toolconnector/claudecode/`, `toolconnector/codex/`, shared code in `toolconnector/internal/chat/` |
| The secret remover | Replaces anything with the shape of a secret | `scrub/` |
| Server endpoints | Under `/v1/client/`: context events, session context, shares, upload policy, device sessions | `api/control-plane.openapi.yaml`, `server:internal/web/context_*.go` |

### A switch

```mermaid
sequenceDiagram
    participant P as Person
    participant L as leorna switch
    participant F as Chat files
    participant S as Leorna server
    P->>L: leorna switch codex
    L->>F: which chat is in this terminal or folder?
    L->>S: may this company upload? (policy)
    L->>P: ask, when the person's rules don't already allow it
    L->>S: new messages, secrets removed
    S-->>L: the whole chat, as the server has it
    alt the other tool already has this chat and it fits
        L->>F: add the new messages at the end
    else
        L->>F: write a new chat file in the other tool's format
    end
    L->>P: open the other tool with that chat
```

Before the consent step the switch has sent nothing about the chat (`chatupload/switch.go:647`).
What the switch writes is what the server gave back, not the local text.

### Background upload

```mermaid
flowchart TD
    A[Every 3 min, plus or minus 30 s] --> S{Signed in?}
    S -- no --> W[Nothing happens until the next round]
    S -- yes --> K[Clean-up of older versions, see below]
    K --> B{Company switch on?<br/>Mode chosen? Not paused?}
    B -- no --> Z[No chat text is read for upload or sent]
    B -- yes --> C[Look at the chat files]
    C --> D{Rule table for each chat<br/>decide.go}
    D -- skip or ask --> Y[Nothing is sent]
    D -- upload --> E[Read only the new lines]
    E --> F[Remove secrets]
    F --> G{Still allowed?<br/>asked before every request}
    G -- yes --> H[Send with message numbers]
    H --> I[Save the position only after the server's OK]
```

**The clean-up runs before the choices are checked** (`chatupload/runner.go:251`, `:259`). So it also
runs while uploads are paused, when the company switched them off, and before a mode is chosen:

- It deletes Codex helper threads that an older Leorna uploaded (`chatupload/helper_threads.go`).
- When Leorna knows of chats with nothing sent, it reads the first lines of the chat files to find which
  chats a copy names. It asks the server for up to 20 of those chats per round, **by chat id, private
  chats included** (`chatupload/sent_before.go:13`, `:65`). No chat text is sent.

The comment at `chatupload/runner.go:268` ("no chat file is even listed") says more than the code does.

Limits: 16 MiB per chat and 64 MiB per round, 60 seconds per round (`chatupload/runner.go:60`). After
a failure it waits 3, 6, 12, 24, then 30 minutes.

### Share, import, take back

```mermaid
sequenceDiagram
    participant A as Sharer
    participant S as Server
    participant T as Teammate
    A->>S: a snapshot of the chat under a new private id
    A->>S: publish it to one project
    S->>S: store the fixed copy, delete the snapshot upload
    T->>S: list and open shares of that project
    S-->>T: the messages
    T->>T: write a new chat in their own tool
    A->>S: take back
    S->>S: delete the copy, its title, summary and messages
    Note over T: a copy that was imported before stays
```

### What the app puts on a computer at every start

A release build does this before the person has chosen anything (`desktop/helper_entry_production.go:19`):

| What | Where |
| --- | --- |
| Start at sign-in, and the helper itself | Windows: the user's `Run` key. Mac: a LaunchAgent. Linux: a systemd user unit (`chatupload/startup/entries.go`) |
| The `leorna` command | Windows: `%LOCALAPPDATA%\Leorna\bin`, and that folder on the user's PATH. **Every running WSL system:** `~/.local/bin/leorna`. Mac: a link in `~/.local/bin` |
| The name and link of notifications (Windows) | The user's registry: `AppUserModelId\Leorna.Client` and `leorna-offer` (`chatupload/limits/notify_windows.go:49`) |

The hook isn't in this list: it needs a yes (D8). `leorna-client.exe --chat-upload-helper remove` takes the
Windows parts away and leaves the scripts in WSL; the next start of the app writes everything again
(`README.md:1339`).

### Which data lies where

| Data | Where | How long | Protection |
| --- | --- | --- | --- |
| The original chats | The tools' own folders on this computer | As long as the tool keeps them | Unchanged by us, except for additions (section 4, D4 and D5) |
| Upload choices and progress | `chats.db` in the app's settings folder. Ids, folder names, counters and hashes, no chat text (`chatupload/store.go:32`) | Until deleted | File mode 600 |
| Terminal notes | `terminals.jsonl`: chat id, time, terminal, process numbers, and for open Codex screens a hash of the folder name and when the terminal was last typed in (`chatupload/terminals/notes.go:47`). Inside Ubuntu it lies in `~/.local/state/leorna` | Trimmed to the newest 256 KiB once past 1 MiB | Mode 600, never sent |
| Offers | `limit-offers.json`: ids, folder, times, no title or text | Pruned (`chatupload/limits/book.go:192`) | Mode 600, never sent |
| Sign-in | Windows Credential Manager, macOS Keychain or Linux Secret Service (`login/store.go`) | Until signed out | The system's own store; at most 2,048 bytes |
| Uploaded messages | Server, ClickHouse table `session_messages_v1` (`server:internal/knowledge/clickhouse/store.go`) | One year after the chat's last upload (`server:internal/knowledge/retention/purge.go:15`) | Owner-only through the API. Stored as plain text |
| Summary and pack | Server, MongoDB | Same | Same |
| Nightly digests: one per chat, **and one per day and per project that mix the chats of several people** | Server, MongoDB (`server:internal/knowledge/compaction/memory.go:56`, `:66`). Made without an AI key too | Deleting a chat also deletes the mixed digests it fed | No page and no client request returns the mixed ones (`server:internal/web/context_memory.go:82`) |
| Search vectors of the digests | Server, ClickHouse. Only with an AI key | With the digests | Same |
| Who owns a chat | Server, Postgres `context_private_sessions` | Same | Same |
| Shared copies | Server, Postgres `context_shares` and its messages | One year after sharing, or until taken back | Project members |
| Computers signed in | Server, Postgres `client_device_sessions`: **the computer's name**, its system, sign-in and last renewal in plain text; the secret and the proofs only as SHA-256 hashes | Until signed out, then 30 days | An administrator sees them with the person's name and email, and can end them |

**On the way.** The app accepts only an `https` server address (`onboarding/resolve.go:51`), and every
request with chat data carries a one-hour pass. A chat's folder is not sent as a field, but a path that
stands inside a message goes along as text.

## 4. Design decisions

**D1. A new chat file in the other tool's own format, not a summary.**
*Why:* the person sees the same messages and can scroll; a summary loses detail and can be wrong.
*Turned down:* a pasted summary as the first message.
*Cost:* we depend on two undocumented file formats (section 5).
*Where:* `toolconnector/codex/switched.go:25`, `toolconnector/claudecode/switched.go:29`, `chatupload/switch.go:935`.

**D2. Text only: no tool steps, no pictures.**
*Why:* a tool step of one program means nothing to the other, and tool output is where file contents
and secrets are. *Turned down:* translating tool calls. *Cost:* the other AI doesn't see which files
were read. *Where:* the two readers, `toolconnector/codex/chats.go` and `toolconnector/claudecode/`.

**D3. The person sees everything, the AI gets the newest part.**
On screen every message is there. The AI is given up to 256 KiB: the newest text and, inside that
limit, up to 32 KiB of the chat's own summary. *Why:* a long chat would fill the other model's window at once. *Where:*
`toolconnector/internal/chat/split.go:14` and `:48`.

**D4. Through the server, not straight from file to file.**
*Why:* the same path serves switching, sharing and going on from another computer; the company's
switch holds for all of them; and secrets are removed once, in one place. *Turned down:* a local
copy. *Cost:* no switch without the server or a connection, and every switched chat has a copy there.
*Where:* `chatupload/switch.go:633`, `:698`, `:707`. This is the decision most worth your opinion.

**D5. Going back adds to the person's own chat, and only under strict conditions.**
Leorna finds the chat it came from through a hidden sentence in the copy
(`toolconnector/internal/chat/origin.go:28`), compares the two message by message
(`chatupload/switch_back.go:182`), and adds the new ones after the last byte. The file must be closed,
exactly as long as when it was compared, end with a whole line and be no link. Leorna takes a lock,
hashes the old bytes before and after, and cuts off its own lines if anything went wrong
(`toolconnector/internal/chat/add.go:75` to `:94` says the rules). In every doubt it writes a new
chat. *What remains:* a power cut or a kill in the middle of that one write can leave a part of a line. *Turned down:* always a new chat (people ended up with a row of copies), and rewriting the file.

**D6. Never write into a chat that Codex made.**
Codex numbers the lines of its own chats and can't open one any more once it holds a line without a
number. So the first way back into Codex makes one new chat; after that, Leorna adds to that one.
*Where:* `toolconnector/internal/chat/add.go:378`, `chatupload/switch_back.go:57`.

**D7. The chat of a terminal is known from a hook, and in doubt Leorna asks.**
*Why:* "the newest chat of this folder" takes the wrong chat as soon as two tabs are open. A list has
no default answer when Leorna isn't sure: Enter takes nothing. *Turned down:* reading other programs'
memory or windows. *Known gap:* on Windows, Codex runs its hook from one background program, so the
terminal can't be told; a list is shown. *Where:* `chatupload/terminals/rule.go:58`,
`chatupload/terminal_pick.go:126`, `:384`, `:501`.

**D8. The hook is added only after a yes.**
It is one entry, put into the text of the settings file without touching the rest, with a
`.leorna.bak` copy beside it. Codex asks the person once to trust it; Leorna never answers for them.
The hook always ends with success, so it can't block a tool. *Turned down:* adding it at install.
*Where:* `chatupload/toolhooks/splice.go:232`, `chatupload/toolhooks/items.go:63`; test
`TestAC6TheHookIsAddedOnlyAfterAYes`.

**D9. Nothing uploads until the person has chosen.**
Three modes: only folders I choose, ask me for each new folder, all new chats. **"All new chats" is
ticked when the card opens** (`cmd/leorna-client/frontend/dist/index.html:294`); nothing counts until
Save. The company's switch is on by default
(`server:internal/store/postgres/migrations/000041_chat_upload.up.sql:2`). On top: pause, private
chats, folders that are off, and older chats that are only sent when picked. One table decides
(`chatupload/decide.go:60`); a second one says what a switch asks (`:120`). Tests:
`TestDecideFollowsTheTableInOrder`, `TestSwitchConsentTable`.

**D10. The permission is asked again before every request that sends a chat.**
A person can mark a chat private while it is being sent. So each request asks first, and once more
when its body starts to go out. No answer means no (`handoff/allowed.go:24`). Test:
`TestEveryRequestThatSendsAChatAsksFirst`.

**D11. Forks, copies and links inherit the "no".**
A fork of a private chat holds its text. Leorna follows a fork back to its first chat and takes over
the marks; when it can't prove where a message is from, it holds the chat back. *Cost:* some harmless
forks are held back. *Where:* `chatupload/fork_held.go:33`, `chatupload/fork_folders.go`,
`chatupload/below.go`.

**D12. Secrets are removed by their shape, on the computer.**
The gitleaks rules plus our own for environment lines, passwords in addresses, authorization headers
and labelled passwords (`scrub/scrub.go:296` to `:310`). If the rules can't be read, the whole text is
replaced (`:37`). *Turned down:* removing them on the server, which is too late. *Cost:* a password in
a plain sentence isn't found.

**D13. At a usage limit Leorna offers, it never switches by itself.**
The helper reads what the tools wrote every 20 seconds and looks for their own limit records
(`chatupload/limits/scan.go:84`, `:145`). *Turned down:* switching automatically, because it would send
a chat without a yes.

**D14. On Windows, the Windows program serves Ubuntu too.**
Sign-in, choices and the server connection exist once. Ubuntu's files are read through the Windows
share; anything that writes into an existing chat there runs inside Ubuntu, because Windows can't see
Linux locks (`toolconnector/internal/chat/add.go:94`, `chatupload/command/wsl_add.go`). A stopped
Ubuntu is never started. *Turned down:* a second full install inside Ubuntu.

**D15. Taking back a share deletes it.**
Before, it was only hidden. The server now deletes the row and its messages in one transaction
(`server:internal/store/postgres/context_shares.go:212`) and says so in a header; the app says
"deleted" only when the header is there (`handoff/share.go:191`).

**D16. Sizes.**

| Limit | Value | Where |
| --- | --- | --- |
| Text of a chat that can be copied | 32 MiB | `toolconnector/errors.go:99` |
| Text the server reads back for one chat | 16 MiB (this one is reached first, see O1) | `server:internal/knowledge/clickhouse/store.go:113` |
| One message | 1 MiB; a longer one keeps its end | `handoff/long.go:14` |
| One request | 1,000 messages, 1.5 MiB (the server reads 2 MiB) | `handoff/upload.go:22`, `:29` |
| A share | 100,000 messages, 32 MiB, and no shortened message | `handoff/share.go:54` |

**D17. A sign-in renews itself and notices a stolen copy.**
Each renewal swaps a one-time proof. If the same proof is used twice with different next proofs, the
server ends that computer's sign-in. Several Leorna programs share one sign-in through a lock file.
At most 20 computers per person. *Turned down:* a long-lived token. *Where:* `login/renew.go:120`,
`server:internal/store/postgres/client_auth.go:259`,
`server:internal/clientauth/service.go:45`.

## 5. Assumptions

Neither tool documents its chat files. We tested with Claude Code 2.1.358 and 2.1.310 and with Codex
0.179.0 [notes]. **Codex 0.180.0 is out and was not tried.**

| We assume | If it's wrong | What would show it |
| --- | --- | --- |
| The formats of both tools' chat files stay as they are | Messages missing in a copy, or the tool can't open it | `TestAC8RealToolsShowTheSameChatOnScreen`, `TestAC7RealToolsShowOneContinuedChat` (real tools) |
| Codex marks a rewound chat with later files and numbers | Taken-back text is copied | `TestAC6RealCodexAndClaudeCodeShowTheSameRewoundChat` |
| Codex marks its internal helper threads in the first line | They are uploaded or listed | `TestAC8RealCodexHelperThreadsAreLeftOut` |
| Both tools run a `SessionStart` hook with the chat id | Leorna shows a list more often | `TestAC12RealClaudeCodeAndCodexRunTheHook` |
| Codex locks an open chat in `thread-writer-locks`; Claude Code notes open chats in `sessions/<pid>.json` | Leorna could add to an open chat. If the folder is missing it counts as "unknown" and nothing is written | `TestAC2AnOpenOrChangedChatIsNeverWritten` |
| Usage limits are written as `usage_limit_reached` and `usage_limit_exceeded` | No offer comes | `TestAC12RealClaudeCodeAndCodexLimitRecordsAreNoticed` |
| Codex accepts the model settings we pass on the command line. It already warns that the way is out of date [notes] | Codex may refuse to start with them | `TestSmallFixesAC3CodexOpensTheCopyWithHisSettings` checks only what we pass |
| `wsl.exe --list --running` and the `\\wsl.localhost` share work | Ubuntu's chats aren't found | `TestAC10WindowsHelperFindsChatsInsideWSL` (Windows only) |
| The server has Postgres, ClickHouse and MongoDB | It answers 503 and the client tries again later | The end-to-end tests |
| The server is awake at the clean-up hour (04:00 UTC by default) | Expired chats stay longer | `TestRetentionSchedulerHourAndNextRun` (server) covers only the clock |
| Each company is one tenant, and every query for a person names it. The nightly digests and the clean-up go through all companies on purpose | Data could cross companies | `TestChatUploadIsTenantAndOwnerIsolated`, `TestClientDeviceSessionsAreTenantIsolated` (server) |

## 6. Security and privacy

### Who can read what

| Who | Can read |
| --- | --- |
| The person | Their own uploaded chats |
| A teammate | Nothing, unless a chat is shared to a project they can open. Then the whole shared copy |
| An administrator, in the console | How many chats and people, the list of signed-in computers, with names and emails, and the titles of shares in the change history (`server:internal/store/postgres/context_shares.go:90`). A title is usually the start of the first message. No page shows the rest of a chat |
| **Whoever runs the server or its databases** | **All stored text.** It isn't encrypted by the application |
| **The AI service, if the company sets `LEORNA_GENAI_API_KEY`** | Up to 96 KiB of each chat, for summaries (`server:internal/knowledge/compaction/model.go:22`); the digests, for search vectors; and what a person types into context search. Off without the key |
| The other tool's maker | The part of the chat its AI is given, as if the person had typed it there |

The app now says the two bold lines on the card where a person chooses
(`cmd/leorna-client/frontend/dist/index.html`, "Choose which chats upload to Leorna"). Before
`ab3afa2` it said "Only you can read your chats", which was too much.

### What to look at hardest

1. **Ownership on the server.** What a person reads or deletes goes through their own row:
   `server:internal/store/postgres/context_private_sessions.go`. Shared copies, the nightly digests and
   the clean-up have their own paths. Is there another path to messages?
2. **Shares.** `server:internal/web/context_shares.go`: project access is checked for create, list,
   open and take back. Only the sharer may take back, or an administrator once the sharer has lost access.
3. **Delete racing with an upload.** `server:internal/web/context_ingest.go` checks ownership again
   after storing, and purges if the chat was deleted meanwhile. Test:
   `TestUploadRacingAChatDeleteLeavesNothingStored`.
4. **Writing into a person's chat file.** `toolconnector/internal/chat/add.go`.
5. **Changing the tools' settings.** `chatupload/toolhooks/splice.go` edits a file that belongs to
   another program.
6. **The rule tables and what feeds them.** `chatupload/decide.go`,
   `chatupload/fork_held.go`, `chatupload/below.go`, `chatupload/allowed.go`.
   A wrong "yes" here sends text that should have stayed.

## 7. Limitations

In most of these nothing is lost: the chat stays whole in the tool where it was typed. The exceptions
say so. Measured numbers are [notes].

### (a) What people meet in normal use

| | Limit |
| --- | --- |
| A1 | Tool steps and pictures aren't copied. Something that only looks like a secret can be replaced too |
| A2 | On Windows, Leorna can't tell which Codex chat is in which tab, so it shows a list |
| A3 | The AI works from the newest 256 KiB and a summary, though the person sees everything |
| A4 | Sometimes switching back makes a new chat: both sides have new messages, a rewind, more than 256 KiB new, or the first way back into Codex |
| A5 | Only chats started in exactly this folder are found; others are named with their ids |
| A6 | Some forks are held back although nothing in them is private |
| A7 | Going back with Esc Esc doesn't work in a Codex chat that Leorna wrote. Codex refuses it |
| A8 | Some Codex chats can't be copied: made with `/fork`, rewound by an older Codex, or with a missing part. Leorna says why |
| A9 | "What uploads" can show an old state until the folder's list is opened again |
| A10 | Codex shows two warnings when Leorna opens it |
| A11 | A Codex chat counts as open for about a minute after closing; Leorna waits up to 75 seconds |
| A12 | With nothing typed yet, Leorna still means the chat before, and names it |
| A13 | Only Windows shows a notification at a usage limit. Other systems show a command in the app |
| A14 | The same Claude Code chat open in two terminals: the copy holds one terminal's messages |
| A15 | Large and many chats are slow the first time: 25 s for a folder with 41 chats, some very large; about 430 MB of memory for a 100 MB chat. Continue and Share from Windows refuse with more than about 1,050 Claude Code chats in Ubuntu |
| A16 | A line needs about 50 KB/s up and 30 KB/s down |
| A17 | The start of a message over 1 MB is cut off; Share refuses such a chat |
| A18 | A shown command doesn't work in every window (PowerShell, old Command Prompt, Ubuntu) |
| A19 | Small wording slips in the app |
| A20 | Continue in a folder that was deleted opens the tool in the home folder |
| A21 | The hook: `.leorna.bak` stays; a project or company that switched hooks off isn't noticed |
| A22 | A stopped Ubuntu stays stopped, and its chats wait |
| A23 | The same chat on two computers: one overwrites the other **on the server** |
| A24 | A "not found" page in front of the server, or a 21st computer, signs a computer out |
| A25 | An import can't say what the sharer's Leorna left out, and doesn't repair a damaged copy |
| A26 | **Over about 15 to 16 MB of text a chat uploads but can't be switched,** and the message wrongly blames the connection |
| A27 | Over 32 MB of text Leorna refuses at once and says why |

### (b) Privacy: what can go up, or stay up, unexpectedly

| | Limit |
| --- | --- |
| B1 | Text taken back in Claude Code stays in the person's own upload until the chat is deleted |
| B2 | Pause, a folder switched off, or "private" in the terminal stop new uploads; what is there stays |
| B3 | "Private" and "delete" don't take back a share. **Since `42da4a0` and `ab3afa2` Leorna says so** |
| B4 | Server operators and an AI service can read text. **Since `ab3afa2` the card says so** |
| B5 | Secrets are found by shape only. Names and addresses aren't removed |
| B6 | After `/clear` in a private chat, the new chat isn't private |
| B7 | Every switch leaves a second copy on the server, one per tool |
| B8 | Continue, Share and Upload now send a chat whose folder is off or while paused. The app doesn't ask; only "private" stops it (`desktop/handoff.go:320`, `:633`) |
| B9 | The other tool's maker gets the text |
| B10 | A share keeps what it had, and imported copies stay after taking back |
| B11 | A share that failed can leave a hidden copy for up to a year |
| B12 | Choices count for one computer |
| B13 | A chat deleted on one computer comes back when another uploads it |
| B14 | An imported chat uploads as the importer's own |
| B15 | Text is kept a year; the change history keeps a share's title; disks and backups follow later |
| B16 | `leorna private` can mark another chat than the one meant, in rare cases. **Partly cured** (`8de96e4`, `40e9170`): it now shows a list when Codex never ran the hook. See R1 in section 8 |
| B17 | Forks and copies listed before a chat was made private keep their old state |
| B18, B19 | A chat in a switched-off folder goes up when the folder was reached through a link that Leorna can't read, or that is gone |
| B20 to B27 | Chats that should be held back go up: rare forks whose first chat is gone, forks by older Claude Code versions, a clock set back |
| B28 | Text taken back in Codex can stay until the next message |
| B29, B30 | "Private" in the very second of sending; a part that went up and isn't shown after a crash |
| B31 | Deleting while the server works on the chat can leave text on its disk that no clean-up finds |
| B32 | If Leorna's own database can't be read, the check of Continue and Share takes a private chat for "not private" (`chatupload/view_private.go:18`). It is asked again before each request; never seen |
| B33 | Older test copies can be readable for other users of the same Ubuntu |
| B34 | An older Leorna doesn't know the newer stops; a very old server can't delete a chat; chats that early test versions uploaded without asking stay until deleted |
| B35 | Upload now works before a mode is chosen |
| B36 | Chat ids, private ones included, can go to the server while uploads are paused or off (section 3, "Background upload") |
| B37 | The nightly digests mix the chats of several people per day and per project, and exist without an AI key. They were on `main` before; background upload feeds them far more chats |

### (c) Rare cases, in short

A crash in the middle of a send; two messages missing after one lost answer in a rewound Codex chat;
one stuck chat that holds back others for up to 30 minutes; unusual line orders in Claude Code; two
files with one chat id; one unreadable Codex folder stops switches into Codex; a full disk is reported
without its reason; offers that come twice or late; an uninstall leaves the start entry, the Ubuntu
script and the `.leorna.bak` files; tool folders in unusual places; a hanging Ubuntu; Mac start files
without a last line break; on plain Linux the helper can stop after an update until the next sign-in.

### (d) Not proven yet

| | What |
| --- | --- |
| D-1 | Anything on a real Mac |
| D-2 | The recorded live run was on `4a2bbfb`, not on `503f4d3`. It showed 157 of 182 acceptance criteria and found one fault, which the nine later commits cure. 24 criteria were not shown: 11 need a Mac, the rest need things such as an older server, a stopped Ubuntu or a chat a year old [notes] |
| D-3 | A real usage limit in Codex; Claude Code's line was taken from real chats |
| D-4 | Two real companies on one server; only automated tests |
| D-5 | Many people at once: speed and the cost of the nightly work weren't measured |
| D-6 | *Now seen:* the way back on Windows after typing in Codex was part of the live run |
| D-7 | Signing out and in again by a person, on this version |
| D-8 | Offers that must not come: automated tests only |
| D-9 | Folder links on Windows |
| D-10 | Chats inside an editor such as VS Code |
| D-11 | Newer versions of both tools, Codex 0.180.0 first |
| D-12 | Plain Linux without Windows, with its password store |

## 8. What is still open

### To decide by Justin

| | What | How bad | State |
| --- | --- | --- | --- |
| R1 | `leorna private` with a known Claude Code chat and **exactly one** Codex chat used after it takes the Codex chat without asking; two or more make a list (`chatupload/private_here.go:368`). It names the chat it took, but the one the person meant goes on uploading. It needs a Codex hook that was never trusted | Small, but it's privacy | Built as approved. We suggest asking there too: one condition, one test, one README sentence |

### Found and not fixed

| | What | How bad | State |
| --- | --- | --- | --- |
| O1 | The server reads at most 16 MiB of a chat and answers 503, "try again later"; the client promises 32 MiB | A long chat is stuck, with a wrong reason | Open, see question 6 |
| O2 | A 404 or 405 during renewal ends the sign-in, also when a proxy sent it (`login/renew.go:184`) | People sign in again | Open |
| O3 | One chat the server can't take holds back the ones behind it (`chatupload/runner.go:224`) | Late uploads | Open |
| O4 | On Linux the systemd unit restarts only after a failure, so a helper that ends itself for an update may stay off (`chatupload/startup/entries.go:144`) | Uploads stop until the next sign-in | Open; plain Linux isn't offered |
| O5 | "Delete expired chats now" can delete without a line in the history if the request breaks off (`server:internal/web/chat_upload_admin.go:119`) | Audit gap | Open |
| O6 | The yearly clean-up marks a chat without checking again that it is still expired (`server:internal/store/postgres/context_private_sessions.go:194`) | A chat renewed in that moment is deleted; the client sends it again | Open |
| O7 | If the ownership check after an upload fails, text of a deleted chat can stay with no owner (`server:internal/web/context_ingest.go:149`) | Rare, but nobody finds it | Open |
| O8 | Renew and sign-out share one limit of 1,000 calls a minute for the whole server (`server:internal/web/handler.go:214`) | A flood blocks renewals | Open |
| O9 | Large answers were sometimes cut off on connections that close after each answer; cause unknown [notes] | A failed download, tried again | Open |
| O10 | An uninstall leaves the helper's start entry and the Ubuntu script (`README.md:1339`) | Untidy | Open |
| R2 | Chats made by `codex_cli_rs` don't count as a tab's chat (`chatupload/switch_locate.go:473`) | The wrong chat, rarely | Last review, open |
| R3 | A second search makes `leorna private` slow with many Codex chats from Ubuntu (`chatupload/switch_locate.go:412`) | Seconds of waiting | Last review, open |
| R4 | A chat a script made with `codex exec` can be marked private instead of the person's own (`chatupload/private_here.go:356`) | Small; privacy | Last review, open |
| R5 | On Windows a closed Claude Code window still competes for "this terminal" (`chatupload/terminal_pick.go:263`) | Small; privacy | Last review, open |
| R6 | The sentence about a share is drawn new each time, so a screen reader may repeat or miss it (`cmd/leorna-client/frontend/dist/chat-upload.js:132`) | Accessibility | Last review, open |
| R7 | If only the list's refresh fails after Keep private, the page says it could not be kept private (`cmd/leorna-client/frontend/dist/chat-upload.js:201`) | Contradicting words | Last review, open |
| R8 | A gap in `TestSmallFixesAC29CodexNeverRanTheHookShowsTheList`: one wrong change to the code would stay green | Test only | Last review, open |
| O11 | From Ubuntu, `leorna switch claude` takes over 2 s with more than about 400 Codex chats [notes] | Slow | Open |
| O12 | Cosmetic, from the live run: the notification's sender reads "Leorna.Client" (`chatupload/limits/links.go:12`); an offer's Ubuntu window can ask for Enter twice (`chatupload/switch_offer.go:16`, `chatupload/limits/console.go:41`); two shares with one title look alike; "sent 1 new messages" | Cosmetic | Open |

### Still to do

| What | State |
| --- | --- |
| Independent check and a short live check of the nine commits after `4a2bbfb` | Not started; the live part needs a new test server |
| Everything on a real Mac | Paused by Justin |
| A real usage limit, seen live | Waits for one to happen |
| A run with Codex 0.180.0 | Not started |
| Steps only a person can do: sign out, and sign in again with a code | Open |
| `make check` took about 22 minutes in surroundings like GitHub's [notes]; the job stops at 20 (`.github/workflows/ci.yml:16`) | Proposal: split it into two jobs. Nothing was changed |
| Bringing `main` into the server branch, renumbering its migrations, two pull requests | See section 9 |

## 9. How the two repositories fit together

The client's `api/control-plane.openapi.yaml` is byte for byte the server branch's
`server:contracts/control-plane.openapi.yaml`. No Go code is shared (`scripts/check-boundary.py`).

**New in the contract:** start, renew and end a device session; delete a chat; read the upload policy.

### What a merge needs

**Server first:**

1. The branch is on GitHub; it has no pull request yet.
2. Bring in `main`: the branch is 34 commits behind and 43 ahead. Four files conflict:
   `server:cmd/devdeploy/main_test.go`, `server:delivery/stories.json`,
   `server:internal/store/postgres/migration_version_test.go`, `server:internal/store/postgres/store_test.go`.
3. **Renumber the migrations.** `main` has its own `000040_custom_guidance_snapshots`. Ours are
   `000040_client_device_sessions` and `000041_chat_upload`, so they become 41 and 42, and the two
   version tests move along. A database that already ran the old numbers would stop with a checksum
   error; the only one we know of was the deleted test server [notes].
4. Run all gates again on the result.

**Then the client:**

1. This branch contains `b9e5933`, the one commit of the open pull request #55 ("Clarify client Sync,
   Restore, and chat workflows"). Merge #55 first, or accept that our pull request brings it along. If
   #55 changes or is closed, we have to follow.
2. The branch merges with the heads of the open pull requests #53 and #54 without a text conflict.
   Their tests weren't run together with ours.
3. **A merge to `main` publishes.** The release job puts out the rolling edge program for Windows after
   a push to `main` (`.github/workflows/ci.yml:134`, `:178`).

### Old and new together

| Pair | What happens |
| --- | --- |
| New client, old server | Sign-in falls back to one hour. Background upload stays off. `leorna switch` refuses and says that the company turned chat upload off, which isn't the true reason. Taking back a share only hides it, and the app doesn't say "deleted" |
| Old client, new server | The new endpoints are additions, and the old client sends whole chats from message 0, which the server still takes. If the company switches uploads off, it gets a 403. We read this in the code; it wasn't tried live |
| Server rolled back | A client with a renewing sign-in has to sign in again (`TestOlderServerEndsARenewingSignIn`) |

So the server goes first. Existing uploaded chats get the day of the migration as their last upload:
their year starts then (`server:internal/store/postgres/migrations/000041_chat_upload.up.sql`).

## 10. How to check it

**Build** (Go 1.27.5, see `go.mod`):

```bash
go build -o /tmp/leorna ./cmd/leorna        # the command alone, kept out of the repository
go test -mod=vendor -run '^$' ./...         # everything compiles, no test runs
scripts/build-windows-client.ps1            # the Windows app, on Windows
```

**Tests:**

```bash
go test -mod=vendor ./chatupload/ -run 'TestDecide|TestSwitchConsent'   # fast, the rules
go test -mod=vendor ./handoff/ ./scrub/ ./login/                        # sending, secrets, sign-in
go test -mod=vendor ./toolconnector/...                                 # reading and writing chat files
node --test scripts/*-ui.test.cjs                                       # the app's pages
make check                                                              # everything, about 20 minutes
make lint audit
```

**Against a server on your own computer.** Most acceptance tests start a real server and **skip
silently** without these settings, so look for `SKIP` before you trust a green run:

1. Build the server from its branch (`go build ./cmd/control-plane`), and have Postgres, ClickHouse and
   MongoDB running with empty databases.
2. Set `LEORNA_E2E_CONTROL_PLANE_BIN`, `LEORNA_E2E_CONTROL_PLANE_MANIFEST` (the server's
   `server:config/manifest.example.json` is a start), `LEORNA_E2E_DATABASE_URL`, `LEORNA_E2E_CLICKHOUSE_URL`,
   `_DATABASE`, `_USER`, `_PASSWORD`, `LEORNA_E2E_MONGO_URL` and `_DATABASE`. The list is in
   `chatupload/e2e_harness_test.go:457`. Tests that count what is left in the stores also use
   `LEORNA_E2E_PSQL`.
3. Run one criterion:
   `go test -mod=vendor -v ./chatupload/ -run TestAC1SwitchSendsNewMessagesAndOpensCodexWithTheChat`

The harness uses a throwaway home folder and points the server's update feeds and proxy at a dead
local port. A second, older server for the fallback tests: `LEORNA_E2E_OLD_CONTROL_PLANE_BIN` and
`LEORNA_E2E_OLD_DATABASE_URL`.

**With the real Claude Code and Codex.** Set `LEORNA_REAL_TOOLS=1` and `LEORNA_REAL_TOOLS_SCRATCH` to a
folder **outside your home** (the tests refuse one inside it); `tmux` is needed. The tools run with an
empty environment, a scratch home and a made-up key, and both are pointed at a stand-in for the AI on
the same computer (`chatupload/real_tools_ac_test.go:96` to `:137`). They don't read your chats, and
what is typed doesn't go to a real AI service.

**Counts.** 1,733 test functions in this repository (550 on `main`), 15 page test files, 1,745 test
functions on the server branch. They are counted by name in the source; table tests hold many more
cases.

**Not covered by the automated run on GitHub:**

- The end-to-end, real-tool and live tests: they need the settings above, and `make check` skips them.
- On Windows, GitHub runs only `./application ./login ./toolconnector/...`
  (`.github/workflows/ci.yml:78`). The Windows tests of `chatupload` and `desktop` run only by hand.
- No Mac job exists.
- How a copied chat looks on a real screen after a tool updates itself.

## 11. Questions for Christian

1. **Order.** Is it right to merge the server first, then #55, then this branch as one pull request? Or
   do you want the client branch in several parts, although the stories build on each other?
2. **Who can read chats.** Is it acceptable that operators of the server can read stored text, now that
   the app says so? Or do you want encryption or an access log first?
3. **AI summaries and digests.** With `LEORNA_GENAI_API_KEY` set, chat text goes to the AI service at
   night. Should a person have to agree to that separately? And should the digests that mix several
   people's private chats be made at all?
4. **Keeping time.** One year after the last upload is a constant. Does a company need to choose it?
5. **Release.** A merge to `main` publishes the edge program. Is that fine before the Mac has been
   tried, or should this stay behind a switch until then?
6. **Limits on GitHub and the server.** May we split `make check` into two jobs, and should we raise the
   server's 16 MiB read limit or lower the client's 32 MiB promise?
