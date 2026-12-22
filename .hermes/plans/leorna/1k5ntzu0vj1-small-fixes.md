# Plan: 1k5ntzu0vj1 — Context switching: small fixes from the first real-use test

Card: [Context switching: small fixes from the first real-use test](https://app.clickup.com/t/1k5ntzu0vj1) (Sprint 13, bug, no ACs on the card). Repo: `leorna-client` only. No server change, no OpenAPI change.
Planned 2026-12-21. Code read at `d0266371f0e55a5b0b87474860375864b61dadf9`. Status: **approved by Justin on 2026-12-21** ("go": AC1 to AC10, Q1 A, Q2 A, Full). Changed the same day: AC11 added with his "yes", the build order, and the results of the four open Codex checks. AC1 to AC10 are word for word as approved. (amended 2026-12-21)
Pipeline: **Full** ⭐ (reason under "Size").

**Real use:** Justin continues a long, several days old chat of the Leorna folder in the app and with `leorna switch codex` from Ubuntu, looks it up in "What uploads", deletes test chats, and opens the app the next day. Data: long summarized chats in both tools, an older chat from before his upload choice, chats he deleted in the tool, his Ubuntu home used from Windows and from Ubuntu.

## Questions for Justin

Both answered on 2026-12-21: **Q1 A, Q2 A.** (amended 2026-12-21)

**Q1. The sentence on Chats > Terminal** (and on the card after sign-in). Today: "Then a switch always takes the chat of the terminal you type in, also when several terminals are open." That is not true for two Codex screens in one folder.
- ⭐ A: "Then a switch takes the chat of the terminal you type in, also when several terminals are open. With two Codex screens open in one folder, Leorna sometimes cannot tell which one you mean. Then it shows a list and you choose."
- B: only take out the word "always". Shorter, but it does not say when it fails.

**Q2. Your Ubuntu home is in the folder list twice**, once for chats started from Windows and once for chats started in Ubuntu. Each has its own switch.
- ⭐ A: keep two rows and say why under each: "For chats you start from Windows." and "For chats you start inside Ubuntu." What uploads does not change.
- B: one row with one switch. Today one of yours is on and one is off, so Leorna would have to pick one, and that changes what uploads.

## Playback

Thirteen small things from the first real test. The worst one: the app says a chat is "Not uploaded" while the whole chat is on the server, and there is no Delete button.

## What happens today

### The first item: "Not uploaded", but it is on the server

**Cause.** "Continue my chat" sends the whole chat (`handoff/send.go:105`), but `HandOffChat` (`desktop/handoff.go:165`, send at `:194`) never writes that down in `chats.db`. The window decides from that note alone: position above 0 means "a copy is in Leorna" (`chatupload/view_rules.go:44`, `view_actions.go:368-371`).

**What is wrong about his private data today**, for each chat he continued in the app and that does not upload by itself (an older chat, a folder that is off):

| Place | What it says or does | The truth |
| --- | --- | --- |
| What uploads | "Not uploaded · older chat", no Delete | The whole chat is on the server |
| "Keep private" | Then plain "Private" | A copy is still on the server and nothing says so (`view_chat_actions.go:89`) |
| Folder row | "0 in Leorna" (`view_actions.go`, `folderList`) | At least 1 |
| "Delete them" on a folder | Skips the chat (`view_chat_actions.go:200`) | It stays on the server |
| `leorna private` | Does not offer to delete the copy (`private_here.go:283`) | There is one |

Only `leorna delete <tool> <id>` still removes it. Nobody else can read the chat. The server deletes it a year after the last upload.

**The same mistake in a second place.** A long chat goes up in parts of at most 1,000 messages. When a later part fails, the parts before it are on the server, but `Runner.upload` returns without noting them (`runner.go:487-490`; `send` in `handoff/upload.go` does return the count).
**And a third:** when Continue fails after the upload (download or writing the copy, `send.go:108-114`), nothing is noted either.

**Chats already in that state.** This computer does not know them, and the server has no "list my chats" call. But every copy Leorna wrote names its source chat in its hidden note ("Leorna handed over this conversation from … session …"). So the computer can find the few chats that were handed over, and ask the server about those only (D2).

### The Codex copy opens on another setting: the AI really gets another setting

Tested with real Codex 0.179.0, a scratch home and a stand-in for the AI (`evidence/1k5ntzu0vj1/planner/codex-settings.txt`). Settings: GPT-6.3-Astra, xhigh.

| Opened | Screen says | Thinking level in the request to the AI |
| --- | --- | --- |
| New chat | GPT-6.3-Astra xhigh | `xhigh` |
| Copy as Leorna writes it today | GPT-6.3-Astra default | **`low`** |
| Same copy, opened with `-c model_reasoning_effort=xhigh` | GPT-6.3-Astra xhigh | `xhigh` |

**So it is not only the label. In every copy Codex thinks less than he set.**
**Cause.** Codex takes the thinking level of a reopened chat from the chat's own file (its last `turn_context` line). Leorna writes no such line (`codex/inject.go:121`, `renderRollout`). Codex then takes the model's default, not his setting. The copy then saves "no level" with each turn, so it stays like that.
**The other model name.** With GPT-6-Astra and xhigh in the settings file, a copy shows exactly what he saw: "GPT-6-Astra default". So a copy takes the model from the settings file and drops the level. (amended 2026-12-21)
What is still open is why his new chats show GPT-6.3-Astra. In my test a new chat showed the model in the settings file. I did not open his settings. So D3 looks at his newest own chat first, not at the settings file, and AC10 checks it on his PC. (amended 2026-12-21)
With no model and no level in the settings, a new chat and a copy are the same (GPT-6.3-Astra default, `low`). So adding no flags is right there. (amended 2026-12-21)

**Writing the line into the file is not the fix.** Codex ignores that line unless it also holds the permissions (approval and sandbox). With them, the copy keeps those permissions: my test copy ran as "read-only". Leorna must not choose his permissions. Two smaller lines without permissions were ignored by Codex.

### The other items

| Card item | Cause |
| --- | --- |
| Switch while the tool still answers | `switchChat` (`chatupload/switch.go:335`) copies what the file holds. The unfinished answer is not in the file yet, and nothing says so |
| Deleted chat stays as "Untitled chat" | `folderList` and `Chats` (`view_actions.go:131`, `:311`) list every saved row, also when the file is gone. Only the title gets lost (`:412`) |
| Ctrl+C at a question | Ctrl+C only ends a context (`switch.go:87`, `main.go:178`). `answer` (`switch.go:330`) keeps waiting for Enter. Then the empty answer means "chat 1", and the ended context is reported as "not connected to your company" (`app_cgo.go:24-31`, `:45-52`) |
| "Ubuntu is not running" | `switch.go:725`: a failed or slow `wsl.exe` and a stopped system share one sentence |
| "always takes the chat…" | `index.html:273` and `:311`, `README.md:1184`. `terminal_pick.go` itself says when it cannot tell |
| Ubuntu home twice | Rows are kept per place and folder (`folderStateKey`). `\\wsl.localhost\Ubuntu\home\justin` (place: this computer) and `/home/justin` (place: Ubuntu) are the same folder |
| Sub-folder or worktree | `Locate` (`switch_locate.go:109`) wants exactly the same folder. The message (`switch.go:485-491`) names folders and asks for `--chat <id>`, but shows no id |
| Continue forgets the folder | Kept in memory only (`desktop/handoff.go:26-30`, `:118`) |
| "No authorized projects…" | `team-handoff.js:90` and `sync.js:304` miss the next step; `sync.js:73` has it |
| "last upload never" | Clear from the code, not run by me: only the helper (`runner.go:252`) and "Upload now" (`view_upload.go:116`) save the time that `status.go:78` prints. `leorna switch` and Continue never do. So it says "never" as long as only those two uploaded |
| Jump to Account & tools | At start `app.js:13` sends `company-changed` when the saved company is loaded, and `navigation.js:38-41` then always opens Account & tools. A click before the sign-in is known is also refused (`navigation.js:20`) and then forgotten |
| Three pages hide the real reason (amended 2026-12-21) | Integrations (`integrations.js:18`), sign-in (`login.js:11`) and Install tools (`tools.js:32`) use the reason only when it is plain text. The app's own bridge (Wails) gives an Error object. So they show a general sentence, for example "Integrations could not be loaded. Try again." instead of "Sign in to Leorna again". Their page tests throw plain text, so they pass. Proof: `evidence/1k5ntzu0v99/fixer-1/other-pages/` (3 of 6 tests fail) |

### Already fixed by another card: not in this plan
- "Trust the hook" after off and on: fixer 8 of the batch.
- Raw `<pasted_content…` names: 1k5ntzu0v9x. Which copy is which: 1k5ntzu0vgc.
- Ubuntu chats missing in Continue and Share: 1k5ntzu0v99. Its Continue for Ubuntu chats runs `leorna switch`, so the first item cannot happen there.
- Continue cuts long chats differently: 1k5ntzu0v9x.

## Design

**D1. Every upload is noted, at once.** `handoff.Send` reports how many messages the server took, as soon as the upload ends, also when a later step fails. The bridge passes this to a new view call `NoteSent(tool, id, n)`. It records the chat if it is new, and sets the position to `n` only where it is 0. `Runner.upload` does the same when a first send breaks halfway. Continue and `leorna switch` also save the time of the last good upload.
**No message twice.** The note has no reading position. So the rule in `Runner.upload` becomes: no saved reading position → number from 0. The server replaces messages by number, so a later upload repeats nothing. Today such a row would number from `n` and store the chat twice.
Privacy choices do not change: a noted chat uploads later only when his own rules say so.

**D2. Repair of old ones, by the helper.** Once each time the helper starts, it reads the hidden note at the start of each copy on this computer (the reader from 1k5ntzu0vgc). For a source chat that is in `chats.db` with position 0, it asks the server for that chat. The server has it → D1's note. It does not (404) → nothing changes. No answer → next start. At most 20 questions per round. Only the chat's id is sent. The answer is counted in memory and dropped, never written or logged.
**Limit:** if he deleted the copy, the computer has no trace. Then only `leorna delete <tool> <id>` helps. This goes into the README.

**D3. Codex opens a new copy with his settings.** Leorna adds `-c model=<model> -c model_reasoning_effort=<level>` to `codex resume <id>`. The values come from the newest chat Codex itself wrote in the same Codex home (its last `turn_context`; not a Leorna copy, not a helper thread). None there → the top-level `model` and `model_reasoning_effort` in `config.toml`. None there either → no flags, as today. Each value must match `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`, or it is left out.
Used in all places that open or print the command: the switch, the script inside Ubuntu (one new result line `settings: <model> <level>`, checked by the script with the same pattern), Continue and Import in the app, and "Ready. Continue with:". For a new copy, and for a copy whose Codex turns have no level saved (below). (amended 2026-12-21)
Permissions are never read, written or passed.
Proven with real Codex 0.179.0: both flags together work, and the copy keeps model and level when it is opened again without flags. (amended 2026-12-21)
**A copy he already opened** has turns with no level saved. When Leorna opens such a chat again, its last `turn_context` names no level, so it gets the flags too. Only a chat whose last `turn_context` names a level keeps its own settings. (amended 2026-12-21)

**D4. A switch while the tool still answers** goes on, and says one more line: "Claude Code had not finished its last answer. The part it writes after this moment is not in the copy." (or "Codex …"). Unfinished means:
- Codex: a `task_started` with no `task_complete` or `turn_aborted` after it.
- Claude Code: the last message is his own, or the last answer line is a tool step. An interruption line counts as finished.
The line is also true when the tool was closed in the middle of an answer. So no guess about time is needed.

**D5. Ctrl+C** ends any question of `leorna switch` and `leorna private` at once: "Stopped. Nothing was sent.", exit code 1. After the sending began: "Stopped. Nothing was switched." A stopped command never says "not connected to your company".

**D6. Windows did not answer:** "Windows did not answer when Leorna asked about the WSL system Ubuntu. Try again." The old sentence stays only for a system that Windows says is not running.

**D7. No chat in this folder:** after "No Claude Code chat was found for this folder." come up to 3 newest chats of other folders, one per folder: id, title, folder, age. Then: "Go there, or type: leorna switch codex --chat <id>". Leorna does not take a chat of another folder by itself.

**D8. Deleted chats.** When the helper or Refresh lists the files, a row of a place that was read, whose file Windows or Linux says does not exist, gets an empty path. Such a row with no copy in Leorna is not shown and not counted, also not in "Add older chats" and `leorna status`. With a copy in Leorna it stays, named "Chat deleted on this computer", with its Delete button. The row and its private mark stay in `chats.db`. If the file comes back, the row comes back (`saveFound` sets the path again). A place that could not be read (a stopped Ubuntu) changes nothing and is not started.

**D9. Two rows for one folder** (Q2 A): both rows get a line under the name when both exist. Same folder is decided by `folderKey` from 1k5ntzu0v99.

**D10. Continue remembers the folder** in `continue.json` beside `chats.db` (only the path, mode 600). At start it is only read. A folder that no longer exists is forgotten without an error. For an Ubuntu folder nothing is opened before the running check of 1k5ntzu0v99.

**D11. Page texts and start.** Share, Import and Sync all say: "No authorized projects are available. Contact your administrator to get a project assigned." Loading the saved company at start does not change the page. A click made before the sign-in is known is kept, and opens that page when he turns out to be signed in. A real change of company still opens Account & tools.

**D12. The real reason on three more pages.** (amended 2026-12-21) Integrations, sign-in and Install tools read the reason the way the other pages do: the text itself, or the `message` of an Error object. An empty reason gives the general sentence they have today. Card 1k5ntzu0v99 already did this for Continue and Share. Its `scripts/wails-bridge.cjs` runs the shipped Wails runtime in a page test, and the new test uses it. The three pages' older tests move to it too. (amended 2026-12-21)

## Proposed acceptance criteria

- AC1 (proposed): Given an older chat of 2,500 messages, a chat in a folder that is off, and a chat Leorna has not seen before, when each is continued in the app, then "What uploads" says "In Leorna" with the right number of messages and offers Delete, the folder count goes up, "Keep private" then says "A copy (N messages) is still in Leorna.", and Delete removes it from the server. The same is true when writing the copy fails after the upload, and with the 1,000 messages the server took when the second part of an upload fails, in the app and in the helper. When the folder is switched on later, the server holds each message once. `leorna status` shows a time, not "never", after only a Continue and after only a switch.
  - Test: `TestSmallFixesAC1EverySentChatIsShownInLeorna` (`desktop/small_fixes_ac_test.go`)
  - Verify: the server stand-in's stored messages, numbers included, and the window's rows are compared whole after each step.
  - Live check (agent): on the live server, continue an older chat in the app, see "In Leorna", delete it, and see the chat count on the server go down by one.
- AC2 (proposed): Given three chats that an older Leorna sent with Continue (one now private, one deleted from the server since) and a chat that was never sent, all with their copies on this computer, when the helper starts, then the first two show their copy with the right number and the other two do not change. The server is asked only about chats named in a copy, at most 20 in one round, once per start. With no answer from the server nothing changes, and the next start repairs them. No chat text is written to disk or to the log.
  - Test: `TestSmallFixesAC2TheHelperFindsChatsAnOlderLeornaSent` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the list of requests is compared whole; 21 candidates give 20 requests in the first round.
  - Live check (agent): make the old state with the base build, start the new helper, and see "In Leorna" with Delete.
- AC3 (proposed): Given Codex chats of his with model A and level xhigh, a newer Leorna copy and a newer helper thread, when a chat is switched to Codex, then Codex is started with `resume <id> -c model=A -c model_reasoning_effort=xhigh`, in this terminal, through the Ubuntu script, and in the command the app and "Ready. Continue with:" show. With no chat of his own the values come from `config.toml`; with none there, no flags are added. A value with a space, a quote, a `;` or 65 characters is left out, and one of 64 is used. The copy's file holds no `turn_context` and no permission. A switch to Claude Code gets no flags.
  - Test: `TestSmallFixesAC3CodexOpensTheCopyWithHisSettings` (`chatupload/small_fixes_settings_ac_test.go`)
  - Verify: the started command lines are compared whole; the script runs in a real `sh` with a stand-in `codex`.
  - Live check (agent): real Codex 0.179.0 with the AI stand-in: the request of a new chat and of a copy name the same model and level.
- AC4 (proposed): Given a chat whose last answer is not finished (Claude Code: his message is last, or a tool step is last; Codex: a started turn without an end), when it is switched, then the switch goes on and says the D4 line once, with the right tool's name. A finished chat and an interrupted chat do not get the line, in both tools.
  - Test: `TestSmallFixesAC4SaysWhenTheLastAnswerWasNotFinished` (`chatupload/small_fixes_ac_test.go`)
  - Verify: four unfinished and four finished files, with line shapes taken from the real tools (task 2).
  - Live check (agent): switch from a second terminal while the real tool is answering slowly.
- AC5 (proposed): When he presses Ctrl+C at the list of chats, at each of the two upload questions and at the delete question of `leorna private`, then the command ends within 1 second without Enter, says "Stopped. Nothing was sent." as its last line, ends with exit code 1, sends nothing, writes no copy and changes no setting. It never says "not connected to your company". When Windows gives no answer about Ubuntu, the switch says the D6 sentence; when Windows says Ubuntu is not running, it says the old one.
  - Test: `TestSmallFixesAC5ACtrlCStopsAndTheReasonIsTrue` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the real program in a terminal made by the test, with a real Ctrl+C.
  - Live check (agent): the same by hand in an Ubuntu terminal.
- AC6 (proposed): Given a sub-folder and a git worktree with no chat of their own, and chats in 4 other folders (2 in one of them), when he types `leorna switch codex` there, then he sees the 3 newest folders' newest chats with id, title, folder and age, and the command with `--chat`. That command with a shown id switches that chat. With no chats at all, no list and no command are shown. Nothing is sent before he chooses.
  - Test: `TestSmallFixesAC6NoChatHereShowsWhichOnesThereAre` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the printed lines are compared whole.
  - Live check (agent): in a real git worktree.
- AC7 (proposed): Given chats deleted in Claude Code and in Codex, when the helper has looked again or he presses Refresh, then a deleted chat with no copy in Leorna is gone from the folder's list, its count, "Add older chats" and `leorna status`. One with a copy stays as "Chat deleted on this computer" and Delete works. A private chat whose file comes back is still private and is not uploaded. Chats in an Ubuntu that is stopped stay listed, and it is not started.
  - Test: `TestSmallFixesAC7DeletedChatsLeaveTheList` (`chatupload/small_fixes_ac_test.go`)
  - Verify: rows and counts are compared whole before and after; every path opened is recorded.
  - Live check (agent): delete a test chat in each tool and press Refresh.
- AC8 (proposed): Given one Ubuntu folder used from Windows and from Ubuntu, then its two rows say "For chats you start from Windows." and "For chats you start inside Ubuntu.", and a folder with one row, or the same path in two different systems, says neither. Given a folder picked in Continue, when the app is closed and opened, then it is still picked and its chats are listed; a folder that is gone is not picked and gives no error; an Ubuntu folder starts no stopped system.
  - Test: `TestSmallFixesAC8FoldersAreExplainedAndRemembered` (`desktop/small_fixes_ac_test.go`)
  - Verify: two bridges, one after the other, on the same settings folder.
  - Live check (agent): close and open the app window.
- AC9 (proposed): Share, Import and Sync show the whole D11 sentence when there is no project. The Terminal page and the card after sign-in show the whole sentence Justin picks in Q1, and the old one is nowhere in the app or the README. A click on Chats before the saved company and the sign-in are loaded ends on Chats when he is signed in, and on Account & tools when he is not. Connecting another company opens Account & tools.
  - Test: `small fixes: page texts and the first click` (`scripts/small-fixes-ui.test.cjs`)
  - Verify: the page scripts run with answers given in each order.
  - Live check (agent): click Chats right after opening the window; one picture of each page.
- AC10 (proposed) (live): In the real Windows app with his real Ubuntu and his real Codex sign-in, a new copy opens with the same model and level as a new Codex chat, and Ctrl+C at the list of chats ends the switch at once.
  - Verify: an agent runs it, with his OK for each place it writes, as in the earlier Windows checks. Only his real account shows which model names Codex offers.

- AC11 (proposed): Given the app's own bridge, when Integrations cannot load or an action there fails, when any sign-in call fails (check, start, finish, sign out), or when installing a tool fails, then the page shows the reason Leorna's program gave, word for word, without "Error:" before it. On Integrations and sign-in it starts with a capital letter, as today. Only an empty reason shows the page's general sentence. (amended 2026-12-21)
  - Test: `small fixes: three more pages say the real reason` (`scripts/small-fixes-errors-ui.test.cjs`) (amended 2026-12-21)
  - Verify: the three page scripts run behind `wailsBridge` from `scripts/wails-bridge.cjs`; each whole message is compared, for each call. (amended 2026-12-21)
  - Live check (agent): in the scratch app window, stop the test server and press Check on Integrations, then sign in; both show the real reason. Install tools: with an installer that fails. (amended 2026-12-21)

### Breaks that each test must catch

| Break | Must fail in the test of |
| --- | --- |
| Do not note Continue's upload; note it only when the copy was written; drop the count of a broken upload (app, helper: two breaks) | the first criterion |
| Number from the noted count when there is no reading position; save no upload time (switch, Continue: two breaks) | the first criterion |
| Ask about every "Not uploaded" chat; ask every round; no limit of 20; treat "no answer" as "not there"; skip private chats | the second |
| Take the newest file, also a Leorna copy or helper thread; skip `config.toml`; pass values unchecked; limit 63 or 65; leave the flags out in the script, the app or the printed line (three breaks); write a `turn_context` | the third |
| Look only at Codex, or only at Claude Code; treat an interruption as unfinished; ignore a last tool step; swap the names | the fourth |
| Wait for Enter; exit code 0; the company line on a stopped command; one sentence for both Ubuntu cases | the fifth |
| Show folders without ids; two chats of one folder; 2 or 4 lines; show the command with no chats | the sixth |
| Hide rows that have a copy; delete the row (private mark lost); treat a place that was not read as deleted; leave the count, the older list or status as it was (three breaks) | the seventh |
| Note on every row; compare paths without the system's name; do not save the folder; report an error for a missing one; open an Ubuntu path before the running check | the eighth |
| Old text on one of the pages; first load changes the page; forget the early click; ignore a real company change | the ninth |
| Accept only plain text, as today, on Integrations, sign-in or Install tools (three breaks); put "Error:" before the reason; show an empty line for an empty reason; run the test with plain text instead of the bridge (amended 2026-12-21) | the eleventh |

## Tasks, in build order

**Two parts, two branches.** (amended 2026-12-21)
- **Part 1, first:** task 5 with its test for the third criterion, then its own first live run, review, verifier and auditor. (amended 2026-12-21)
- **Part 2, later:** tasks 1 to 4 and 6 to 11, with all the other criteria. It also runs the third criterion's test again, because the cards in between change the same switch code. (amended 2026-12-21)

Each task: test first, see it fail for the right reason, smallest change, focused tests, one commit. Commits `fix(1k5ntzu0vj1): …`.

1. **Page texts and start** (D11, Q1): `index.html:273` and `:311`, `team-handoff.js:90`, `sync.js:304`, `app.js`, `login.js`, `navigation.js`, `README.md`, the constant in `hook_switch_ac_test.go:42`. Can be built early.
2. **Look at the real tools first** (for D4). The checks for D3 are done (`planner/codex-settings.txt`). (amended 2026-12-21) Real Claude Code and real Codex in a scratch home with the AI stand-in answering slowly. Save the last lines of a chat that is answering, in a tool step, interrupted and finished, as made-up fixtures. If a shape differs from D4, stop and tell the main session.
3. **Note every upload** (D1): `handoff/upload.go`, `handoff/send.go`, `desktop/handoff.go`, `desktop/chats.go`, `chatupload/runner.go`, `view_store.go`, a new `view_sent.go`, `switch.go`. The numbering rule goes in first, before anything writes a note.
4. **Repair** (D2): new `chatupload/sent_before.go`, called from the helper like `forgetHelperThreads`. Uses the note reader of 1k5ntzu0vgc.
5. **Codex settings** (D3), **built first, as part 1** (amended 2026-12-21): new `toolconnector/codex/settings.go`, `switch.go`, `command/wsl.go` (its marker line stays, so an old script is replaced), `desktop/handoff.go`.
6. **Terminal lines** (D4 to D7): `switch.go`, `switch_locate.go`, `private_here.go`, `switch_offer.go`, a small `Unfinished` reader in each connector.
7. **Lists** (D8, D9): `discover.go`, `runner.go`, `view_actions.go`, `view_older.go`, `status.go`, `chat-upload.js` for the line under a row.
8. **Remember the folder** (D10): `desktop/handoff.go`, new `desktop/continue_folder.go`.
9. README, changelog lines, evidence, one screenshot per criterion. In the README also correct any line that still shows a "trust" sentence fixer 8 replaced (follow-up p). (amended 2026-12-21)
10. **The three pages** (D12): `integrations.js`, `login.js`, `tools.js`, the new page test, and the three pages' older tests on the real bridge. Built together with task 1, because both change `login.js`. (amended 2026-12-21)
11. **First live run**, before review 1: a fresh agent does the "Real use" line with real tools and long chats of several days, before and after. (amended 2026-12-21)

Checks: the focused tests, then `make check`, page tests included, behind the desktop's memory gate and one at a time. Record the tally of the existing suites on the base first.

## Base, order and shared files

Stacking rule: `main` is never merged in.
- **Part 1 starts on the accepted head of 1k5ntzu0v9x**, branch `feat/1k5ntzu0vj1-codex-settings`. Not on today's `887c12a`: that head is not accepted yet. If 1k5ntzu0v99 is already combined into it by then, start on that combined head. (amended 2026-12-21)
- **Part 1 and 1k5ntzu0vgd** share two files, in different functions: `chatupload/switch.go` (here: the start line and the "Ready" line; there: which chat is taken and its sentences) and `desktop/handoff.go` (here: the command under "The chat is in Codex"; there: what Continue sends). Part 1 also reads the list of Codex files (`AllRolloutFiles` in `codex/tail.go`), which 1k5ntzu0vgd changes. It must not edit it. (amended 2026-12-21)
- **Order after that:** 1k5ntzu0v9x → part 1 → 1k5ntzu0vgd → 1k5ntzu0vgc → 1k5ntzu0vge → part 2. If part 1 is not accepted when 1k5ntzu0vgd can start, 1k5ntzu0vgd does not wait. Both then start on 1k5ntzu0v9x, and the one that ends last takes the other in and runs the third criterion's test again. (amended 2026-12-21)
- **Part 2 is a second branch**, `feat/1k5ntzu0vj1-small-fixes`, from the accepted head of 1k5ntzu0vge, with 1k5ntzu0v99 in. One branch cannot do both: the cards in between are built on part 1. (amended 2026-12-21)
- **Part 2 can start early** with tasks 1 and 10 only (pages), once the batch and 1k5ntzu0v99 are accepted: task 10 needs its `wails-bridge.cjs`. (amended 2026-12-21)
- **Part 2 must wait** for the rest: task 4 needs the reader of 1k5ntzu0vgc; tasks 3 and 6 change the same functions as 1k5ntzu0v9x and 1k5ntzu0vgd; tasks 7 and 8 need `folderKey` and the Ubuntu chats of 1k5ntzu0v99. (amended 2026-12-21)
- **Checking part 1 alone:** `ac-check.sh` wants every criterion of the plan it gets. So part 1 has its own short plan with only the third criterion, word for word: `1k5ntzu0vj1-part1-codex-settings.md`. Its evidence goes to `evidence/1k5ntzu0vj1/part1/`. (amended 2026-12-21)
- The builder reads each cited line again on the real base: line numbers will have moved.

| Card | Files it shares with this one |
| --- | --- |
| Batch, fixer 8 | `terminal_pick.go`, `toolhooks/switch.go`, `hook_switch_ac_test.go`, `README.md` |
| 1k5ntzu0v9x | `switch.go`, `switch_locate.go`, `view_actions.go`, `codex/inject.go`, both `tail.go` |
| 1k5ntzu0v99 | `desktop/handoff.go`, `desktop/chats.go`, `team-handoff.js`, `README.md`, `scripts/wails-bridge.cjs` (only used here) (amended 2026-12-21) |
| 1k5ntzu0vgd | `handoff/send.go`, `desktop/handoff.go`, `runner.go` |
| 1k5ntzu0vgc | `switch.go`, `switch_locate.go`, `view_actions.go`, `codex/inject.go`, the note reader |
| 1k5ntzu0vge | `switch.go`, `command/wsl.go`, `desktop/handoff.go`, `team-handoff.js` |

Heads when this was changed (2026-12-21 21:18): batch `a8059a6`, 1k5ntzu0v9x `887c12a`, 1k5ntzu0v99 `8f6c52f`, 1k5ntzu0vgd `8dd8dfd`, 1k5ntzu0vgc `4398987`. 1k5ntzu0vge has no branch yet. All five start at `d026637`; none is merged into another. (amended 2026-12-21)

## Security and privacy

- The first two criteria correct what the app says about private data. No new data is sent. The repair sends only ids of chats that Leorna itself handed over.
- The repair downloads a chat to count it, over the same signed-in call as today. Nothing of it is saved or logged.
- `continue.json` holds one folder path, mode 600, on this computer only.
- Model and level come from files on his computer and go into a command line. Only the checked pattern passes, on Windows and again inside Ubuntu.
- Leorna never sets Codex permissions.
- The reasons the three pages will show for sign-in and Integrations are fixed sentences in `login/manager.go` and `application/integrations.go`; I found no server address in them. The builder checks the installer's reasons the same way before showing them. (amended 2026-12-21)
- Hiding a row never deletes the private mark.

## Windows and WSL

- The Ubuntu script goes through `leorna.exe`. Ctrl+C reaches both the script and the program; the script ends with the program's exit code. On real Windows this is AC10's part.
- Reading a file in Ubuntu from Windows takes about 9 ms. The repair reads each copy once per helper start, never in the window. D8 asks only about files missing from a list that is read anyway.
- No step starts a stopped system.

## Risks

- **Why his new chats show GPT-6.3-Astra is not known** (see above). If his newest own Codex chat does not hold the model he sees, the copy still opens on another one. Only AC10 can show that. (amended 2026-12-21)
- **Codex flags can change** in a later Codex. Then the copy opens with an error. The criterion's live check uses the real program, and the README names the tested version.
- **"His newest Codex chat" can be one where he tried another model for once.** The copy then opens with that one. It is on the screen, and `/model` changes it.
- **An older chat noted by D1 and switched on later is sent again whole.** That is the cost of never storing a message twice.
- **Five cards before this one move the code.** The plan names functions; the builder checks each on the base.

## Size

**Full** ⭐. The code is small: about 25 files, roughly 600 lines plus tests. But the first item changes how messages are numbered on the server and what he is told about his private data, and six files are shared with cards that are still moving. Mini's single full review is too little for that.
**Left out on purpose:** one row for the Ubuntu home (Q2 B), and going through old copies on its own: a copy opened before is put right when Leorna opens it again (D3), or by him with `/model`. (amended 2026-12-21)
**If it must be smaller:** leave out the remembered folder and the two-rows line (the eighth criterion). Nothing depends on them.

## Assumptions

- The switch goes on while the tool answers. It says so and does not wait.
- The model follows his newest own Codex chat, because that is what a normal chat on his screen shows.
- A repaired chat is not uploaded again by the repair itself.
- Texts in quotes above are final unless Justin changes them with his "go".

## Follow-ups, not in this story

- A server call "list my chats". Then the window could always show the truth, also for a chat whose copy is gone. Control plane, own card.
- "Codex asks you once to trust it…" (`chatupload/terminal_hooks.go:89`, `terminal-hook.js:34`, `:178`) is not true after off and on: Codex already trusts the line (item o). These are approved texts and no criterion here covers them, so Justin decides. (amended 2026-12-21)
- The tables in the approved plans of 1k5ntzu0b0t and 1k5ntzu0jhu still show the two old "trust" sentences (the plan part of item p). They are records, so I leave them. The README part is in task 9. (amended 2026-12-21)
- One name for a chat that starts with a paste, in Continue and in "What uploads" (item r): belongs to 1k5ntzu0v9x (its fourth criterion) and 1k5ntzu0vgc (its fifth), which must share one name function. Not built here. This plan's lists use whatever name function they leave. (amended 2026-12-21)
- Item q is the eleventh criterion here. (amended 2026-12-21)
- Continue in the app could also say "the last answer was not finished". Today only the terminal and Ubuntu chats do.

## Completion contract

Part 1 is done when the third criterion is accepted on its own reviewed head and its live run is clean. (amended 2026-12-21)
The card is done when all criteria pass on one reviewed head of part 2, the first live run is fixed or clean, `ac-check.sh` says `READY FOR THE USER` (AC10 is live), and Justin has the diff, PR text and evidence draft. Nothing is pushed or posted without his word. (amended 2026-12-21)

## Receipts

`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/planner/`: `codex-settings.txt` (the Codex runs, both rounds) (amended 2026-12-21), `tools/` (the scripts to repeat them). Everything else is read from code at the named commit, not run.
