# Plan: 1k5ntzu0vj1 — Context switching: small fixes from the first real-use test

Card: [Context switching: small fixes from the first real-use test](https://app.clickup.com/t/1k5ntzu0vj1) (Sprint 13, bug, no ACs on the card). Repo: `leorna-client` only. No server change, no OpenAPI change.
Planned 2026-12-21. Code read at `d0266371f0e55a5b0b87474860375864b61dadf9`. Status: **approved by Justin on 2026-12-21** ("go": AC1 to AC10, Q1 A, Q2 A, Full). Changed the same day: AC11 added with his "yes", the build order, and the results of the four open Codex checks. AC1 to AC10 are word for word as approved. (amended 2026-12-21)
**Approved by Justin on 2026-12-22: AC12 to AC15, from the live run on Windows** ("Yeah go": Q3 A, Q4 A, Q5 A). AC1 to AC11 did not change. (amended 2026-12-22)
**Then the sixteenth criterion and Q6 A, from the second live run on Windows: approved by Justin on 2026-12-22** ("go"). AC1 to AC15 are word for word as approved. (amended 2026-12-22)
**New, waiting for Justin's "go": the seventeenth criterion** (part 2), found by the verifier of 1k5ntzu0v99. No question comes with it. The first sixteen are word for word as approved. (amended 2026-12-22)
Pipeline: **Full** ⭐ (reason under "Size").

**Real use:** Justin continues a long, several days old chat of the Leorna folder in the app and with `leorna switch codex` from Ubuntu, looks it up in "What uploads", deletes test chats, and opens the app the next day. Data: long summarized chats in both tools, an older chat from before his upload choice, chats he deleted in the tool, his Ubuntu home used from Windows and from Ubuntu.

## Questions for Justin

(amended 2026-12-22) No question is open. The seventeenth criterion needs only his "go". **Q6 was answered on 2026-12-22: A**, with "go" to the sixteenth criterion.

**Q6. The sentence on Chats > Terminal again.** (amended 2026-12-22) You picked one in Q1. It speaks of two Codex screens in one folder. The live run showed: on Windows Leorna never knows the tab of a Codex chat, also with one tab.
- ⭐ A: "Then a switch takes the chat of the terminal you type in, also when several terminals are open. With Codex, Leorna cannot always tell which terminal a chat is in, and on Windows it never can. If it could be more than one chat, it shows a list and you choose."
- B: keep the sentence of Q1. It is not true for Codex on Windows.

**Answered on 2026-12-22: Q3 A, Q4 A, Q5 A.** His "go" takes the ⭐ answers and the four new criteria (AC12 to AC15). It also changes one rule you approved before: a usage-limit offer is used up when the copy exists, not at the click (D15).

**Q3. The sentence for a long chat.** Today: "The chat is long: you see all of it, and Claude Code works from …". That is not always true: Claude Code's classic screen draws only the newest 200 messages of any chat.
- ⭐ A: "The chat is long: the copy has all of it, and Claude Code works from the newest 348 messages and a summary."
- B: keep "you see all of it".

**Q4. The line to copy in the app on Windows.** Today it does not work in your PowerShell.
- ⭐ A: it says "Run this in PowerShell", and works there. PowerShell is what Windows Terminal opens by default.
- B: one longer line for PowerShell and Command Prompt. It is not proven yet, and it breaks on some folder names.

**Q5. Enter, when Leorna does not know which chat belongs to your tab.**
- ⭐ A: Enter picks nothing. You type the number. The list also shows chats that were quiet for a while.
- B: Enter keeps taking the newest chat. That can be the chat of your other tab.

**Answered on 2026-12-21: Q1 A, Q2 A.**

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

### The live run on Windows: four more things

(amended 2026-12-22) Read again at `06d220f`. Sources: `evidence/ctxsw-windows-diagnosis/diagnosis.md`, `evidence/ctxsw-live-joined/report.md`.

**1. Leorna takes the chat of the other tab. The worst one, and it can happen without a question.**
- On Windows the hook sees only Codex's shared background program, not the tab (`terminals/key_windows.go`, `HookPlace`). So Leorna does not know which Codex chat is in this tab.
- Then it lists the chats changed in the last 10 minutes, and Enter takes the newest (`chatupload/switch.go:539-543`).
- **If your own chat was quiet for more than 10 minutes, there is no list at all.** `Locate` stops at that age (`switch_locate.go:125`) and `pick` asks only when there are others (`switch.go:528`). Leorna takes the other tab's chat.
- **Proven with a failing test** on the real code (`planner/silent-pick.txt`): your chat quiet for 9 minutes → a list, and Enter takes the other chat. Quiet for 11 minutes → no question, the other chat is taken. The same with two Codex screens in one folder on Linux. The test uses a made-up note with the shape seen on Windows; it did not run on Windows.
- **`leorna private` uses the same code** (`private_here.go:100`). In the same test it marked the other tab's chat private, without a question. His own chat goes on uploading.

**2. The command Leorna shows does not work in PowerShell, and Leorna opens another program than his terminal.**
- In PowerShell, `claude` and `codex` find npm's `.ps1` file. Windows refuses to run it. `claude.cmd` and `codex.cmd` work (seen live).
- Leorna starts the first program of a fixed list and never looks at PATH (`application/open_tool_windows.go:300-333`, `resolve` after it). On his PC that is Claude Code 2.1.310. His terminal finds 2.1.325 first.
- Four places show the bare name: `desktop/handoff.go:282-294` with `:606-608`, and `chatupload/switch.go:465`, `:475`, `:480`.

**3. An offer is used up without a copy.**
- The click marks the offer used before the window opens (`limits/start.go:75`, `book.go`, `Accept`). It comes back only when Windows cannot start the program at all (`start.go:91`).
- The window can close by itself without a word. The Ubuntu script ends with 0 when the Windows program says nothing (`command/wsl.go:63`). Also, "Press Enter to close" is part of the Ubuntu command (`limits/console.go:41`), so it is not there when `wsl.exe` itself fails. Seen once live; which of the two it was is not known.

**4. "You see all of it" is not always true** (`chatupload/switch.go:782`). See Q3.

### The second live run on Windows: the file's time is old

(amended 2026-12-22) Read at `af6784a` (1k5ntzu0v9x) and `3f217e2` (1k5ntzu0v99). Sources: `evidence/ctxsw-live-codex-hook/report.md`, `planner/file-time.txt`.

**What happens.** On Windows, Codex adds messages to its chat file, but the file's own time stays old. Leorna sorts by that time. Right after a message in one tab, `leorna switch claude` took an older chat, with no question. My test shows the same with the hook off.
**Opening the file does not help.** The live checker asked Windows for the time through the open file, five times: always the old time, also after Codex had stopped. So the time must come from inside the file. Why Codex leaves it old is not known. In Ubuntu 0 of 195 files were old.

**Every place that uses the file's time or size:**

| Place | Uses | With an old time |
| --- | --- | --- |
| Background upload (`runner.go:346`) | time **and** size | **No message is missed.** A new message changes the size, so the file is read. Run in a test: sent at the next run |
| The same, if the folder listing also gives an old **size** | time and size | The chat is skipped before it is opened. The message comes **late**: at the first run after the listing is right again. How late is not known, and whether Windows does this is not known either (task 16, step 1). A switch with very much new text could then stop after the first part (`switch_sync.go:90`) |
| "Upload now" (`view_upload.go:100`), and what a switch sends (`switch_sync.go:90`) | reads the file itself to its end | right |
| Which chat a switch takes, its list, the 10 minutes, "changed … ago" (`switch_locate.go:38`, `:78`, `:125`, `:145`) | time | **wrong** |
| `leorna private` (`private_here.go:212`, `:230`, `:237`, `:259`) | time | **wrong**: can mark another chat, also of the other tool |
| Continue: order, the newest 20, the time shown (`codex/chats.go:43`, `:119`, `claudecode/chats.go:91`, `handoff/send.go:46`) | time | **wrong**: a chat in use can be missing |
| "What uploads": order, the newest 200, the time shown (`view_actions.go:377`) | time | **wrong** order and time; the upload state is right |
| Ubuntu chats in Continue (`window_wsl.go:375`) | time | right: Linux keeps the time |
| Usage-limit offer, while the helper runs (`limits/watch.go:170`) | size | right |
| Usage-limit offer, first look after the helper starts (`limits/watch.go:166`) | time | **missed**, when the limit was hit in the 15 minutes before |
| The third criterion's "newest chat Codex itself wrote" | order of the list | would be **wrong**: model and level of an older chat |
| Which file of one chat is the newest (1k5ntzu0vgd) | the id in the file's name | right |
| The 3 seconds before the tool opens | no file time | right |

### "A handoff is already running" while nothing runs

(amended 2026-12-22) Read at `af143fa`. Seen by the verifier of 1k5ntzu0v99 in 9 of about 250 page loads (`evidence/1k5ntzu0v99/verifier-1/shots/repeat.log`).

**Cause, confirmed.** One lock (`desktop/handoff.go`, `handoffState.mu`) does two jobs: it protects the chosen folder and project, and it says "a handoff is running". All eleven calls that take it give up at once when it is taken. Some only read, and keep it during a server request:

| Call | Changes something? | Holds the lock | Gives the false sentence to others |
| --- | --- | --- | --- |
| `HandoffTeamSetup` (`:393`) | no | during a server request, up to 20 s, once a team project is chosen | **yes, this is the one seen** |
| `HandoffTeamChats`, the search (`:513`) | no | during server requests, up to 30 s | **yes** |
| `SelectHandoffTeamProject` (`:353`) | only the choice | during a server request, up to 20 s | **yes** |
| `HandoffTeamTargets` (`:545`) | no | while it looks for the tools; 1k5ntzu0vge lets go earlier | **yes** |
| `HandoffSetup` (`:101`), `HandoffChats` (`:140`) | no | for a moment | hardly, but they **get** it |
| Continue, Share, Import, Revoke, the folder picker | yes | until they end | right: something runs |

**When he sees it:** after he chose a team project under Share. Each time the window gets the focus, the Share panel asks the server (`team-handoff.js:178`) and Continue reads its list (`handoff.js:215`).
**Run with the two real page scripts and a stand-in bridge** (`planner/page-lock.txt`):
- The window gets the focus twice in a short time: the list is empty and his chosen chat is gone.
- He comes back and clicks "Continue in …" at once: the same sentence, and nothing happens.
- **Wrong too, while a real Share runs:** he looks at another window and comes back. The chat list is empty, both pages show the sentence in red, and after the Share worked the page says "Cannot read properties of null (reading 'remoteProjectName')" as an error. He may then share it twice.

When `HandoffSetup` gets it after a reload, the page says nothing and shows no folder (`handoff.js:235`, `.catch(() => {})`).
**Not affected:** the project list, "What uploads", the offers and the Terminal page. They do not take this lock, and the Terminal page's own lock is taken only by its three changes.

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

**D13. Never the wrong tab's chat.** (amended 2026-12-22) Only when the hook is on and Leorna found no chat for this terminal:
- The list holds the chats of this folder changed in the last 10 minutes, as today, **and** every chat of this folder whose note may belong to this terminal, whatever its age. On Windows that is each Codex note whose background program still runs and names no tab. On Linux and in Ubuntu it is each note that names this terminal, or names it as one of several Codex screens. Newest first, at most 5, as today.
- The question has no default: `Choose 1 to 2: `. Enter says "Type a number from 1 to 2." and asks once more. A second Enter ends with "Nothing was sent.", exit code 1.
- When a chat in the list is older than 10 minutes, the heading is "More than one Codex chat of this folder could be the one you mean:". Otherwise it is today's.
- Only one chat to choose from: it is taken, with today's line. With no terminal: the list with ids, and exit code 3, as today.
- `leorna private` gets the same, because it uses the same function.
- With the hook off, nothing changes.
- **Approved lines this replaces:** 1k5ntzu0b0q question 4 A and its seventh criterion, "Enter takes the newest", and 1k5ntzu0b0t's fourth criterion, "the switch then behaves exactly as story 3". Both only for this case.

**D14. The command that works, and the same program.** (amended 2026-12-22) Windows only.
- Each known place of a tool also gets its command name and its folder: `claude.exe` in `.local\bin` or WinGet's `Links`, `claude.cmd` in npm's folder, `codex.exe` or `codex.cmd` the same way. The known place whose folder comes first on PATH is taken. None on PATH: today's order. **Only the known places are ever started.** PATH changes the order, nothing else.
- `leorna switch` uses the PATH of the terminal it runs in. The app may have an old PATH, so it reads the saved one (computer, then user), as a new terminal does.
- One function makes the command for all four places. It uses the short name (`claude.cmd --resume <id>`) only when that name leads to the program Leorna opens. Otherwise it gives the full path: `& 'C:\…\claude.exe' --resume <id>`, with `'` doubled.
- The app says: "The chat is in Claude Code. Run this in PowerShell to continue it there:" with `Set-Location -LiteralPath '<folder>'; claude.cmd --resume <id>`. macOS and Linux keep "in a terminal". Ubuntu chats keep their Linux commands.
- The model and level of D3 are in the shown and in the opened command.
- **Approved lines this replaces:** in 1k5ntzu0b0q D4, the names in "Ready. Continue with: codex resume <id>" and "… run codex resume <id> in <folder>.", on Windows only. And `README.md:747-749`.

**D15. An offer is used up only when the copy exists.** (amended 2026-12-22)
- A click sets a new state, `started`. A second click then opens nothing.
- The switch that the window runs finds its offer by chat, tool and place. The command stays as approved. Copy written → `used`. He says no to the upload question → `declined`. Any other end → `open`.
- While that switch runs, also while it waits for an answer, it renews the time of `started` every 30 seconds. After 2 minutes without that, the offer counts as open again. This covers a window that never started the switch and a window he closed.
- The card then shows it again, as long as the limit has not reset. There is no second notification. A click on the old notification works again too.
- When the Ubuntu script gets no result line, it says "Leorna gave no answer, so nothing was opened. Try again." and ends with 1. The window then waits for Enter.
- On macOS and Linux Leorna opens no window. There the click shows the command and uses the offer up, as today.
- **Approved lines this replaces, in 1k5ntzu0jhv:** D6, "`Accept(id)` marks the offer used and asks the starter for one terminal." → "marks the offer started and …". D4 rule 6, "Accept changes `open` to `used` under the lock; only the first caller wins." → "`open` to `started`". D4's list of states gets `started`. In the fourth criterion, "the offer is marked used, and accepting it a second time starts nothing" stays true once the copy is written. The ninth stays as it is.

**D16. The long-chat sentence** (Q3 A). (amended 2026-12-22) "The chat is long: the copy has all of it, and <tool> works from <part>." The end of the sentence does not change. It replaces the sentence in D6 of 1k5ntzu0v9x, which that card's fourth criterion quotes.

**D17. The last message says how new a chat is.** (amended 2026-12-22)
- The time of a chat is **the later of two: the file's own time, and the time of the last whole line in it that has one.** The later one, because a copy Leorna just wrote holds only old messages and must still count as new.
- Leorna reads the end of the file: the last 64 KiB, and up to 1 MiB when no whole line with a time is in it. Nothing found, or a time in the future: the file's own time stays.
- **For both tools, with the hook on and off, for every file on this computer's own disk.** Only files read from Windows through the Ubuntu share are left out: Linux sets their time at each write (0 of 195 were old).
- **What it costs:** one open and one short read per file. A switch reads all Codex files of the Windows home (3 on his PC) and the Claude Code files of that one folder. Through the Ubuntu share one file takes about 9 ms, so his 195 Ubuntu files would cost about 1.8 seconds each time. That is the second reason to leave them out. The builder measures 500 files on Windows; more than 1 second → tell the main session.
- Used in every place marked wrong or missed in the table of "The second live run on Windows" (full plan), through one function in a new file. The upload keeps comparing the file's own time and size.
- **The size.** If the first step of this task shows that a folder listing on Windows gives an old size while Codex holds the file open, the list for the upload and for a switch asks each file itself (open it and `Stat`, not `DirEntry.Info`), on Windows' own disk only.

**D18. Only a real handoff counts as one.** (amended 2026-12-22)
- `handoffState.mu` protects only the fields. Every call waits for it and holds it only to copy or set them, never during a file read, a server request or a window. No `TryLock` is left in this file.
- A new field `running` says that something really runs. Only Continue, Share, Import, Revoke and the folder picker set it, and they clear it at every end. A second one of these gets today's sentence.
- The five reading calls take a copy of folder and project, and never look at `running`. This is safe: they change nothing, `HandoffChats` already reads its files without the lock, and the parts below it have their own locks.
- Choosing a team project does not set `running`. While something real runs it is refused, as today. If two choices overlap, the later one stays.
- Share and Import work with the copy taken at their start. The check that the project is still the one he reviewed stays.
- The Share page (`team-handoff.js`), three small changes: no reload on focus while it is busy, as Continue does; an answer asked for before he chose another project is dropped, and the menu shows his choice; Share keeps the project's name before it starts.
- **Same as today:** the sentence, and that a second click during a real handoff is refused. **Different during a real one:** the lists stay, and searching works.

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

(amended 2026-12-22) **Justin's live rule: a criterion counts as proven only when it was also seen live.** So a passing test is not enough: each "Live check" line must be done, with a picture, before the criterion is called proven. The first four below are from the first live run on Windows (approved 2026-12-22); the sixteenth is from the second and waits for his "go".

- AC12 (proposed): Given the terminal hook is on and two Codex chats of one folder, and Leorna cannot know which one is in this terminal, when he types `leorna switch claude` or `leorna private`, then the list shows both, also when his own was quiet for 11 minutes or for a day. The question is `Choose 1 to 2: `. Enter asks once more, and a second Enter ends with "Nothing was sent." and exit code 1: nothing is sent, copied or marked private. "2" takes the second chat. With no terminal both are named with their ids, and the exit code is 3. With one chat to choose from it is taken, as today. With the hook off, the 10 minutes, `[1]` and Enter are as today. (amended 2026-12-22)
  - Test: `TestSmallFixesAC12EnterNeverPicksAChatLeornaIsUnsureOf` (`chatupload/small_fixes_pick_ac_test.go`)
  - Verify: the printed lines are compared whole, for the Windows note, two Linux screens and the Ubuntu script; quiet for 9 minutes, 11 minutes and a day. The first version is written and red on `06d220f`: `planner/tools/silent-pick_test.go.txt`.
  - Live check (agent), in his real Windows tools: two Windows Terminal tabs in one folder, each with a real Codex test chat. Wait 11 minutes in tab 1 and write in tab 2. In tab 1: Enter twice switches nothing; the right number switches the chat of tab 1. Then the same with `leorna private`. Then one tab alone.
- AC13 (proposed): Given Windows with the native Claude Code and the npm one, when a chat is continued or imported in the app, or switched in the terminal, then the shown command and the program Leorna opens are the one that comes first on PATH. The shown line opens the chat in Windows PowerShell with its default script rule, also in a folder with a space and a `'` in its name. The same is true for Codex, for WinGet, for only one install, and for an install that is not on PATH (full path). A program with the same name in another folder on PATH is never started by Leorna, and never by the shown line. (amended 2026-12-22)
  - Test: `TestSmallFixesAC13TheShownCommandIsTheProgramThatOpens` (`application/small_fixes_command_windows_test.go`)
  - Verify: runs on Windows with scratch folders and stand-in programs that write down which one ran; real PowerShell 5.1 runs the shown line with the script rule `Restricted`. The whole texts are compared in `desktop/handoff_test.go`.
  - Live check (agent), in his real Windows tools: continue a test chat in the app, copy the line, paste it into a new PowerShell tab: his real Claude Code opens with the chat. `claude.cmd --version` and the version on the screen after `leorna switch claude` are the same. Then the same with Codex.
- AC14 (proposed): Given an open offer, when he clicks it on the card or in the notification and the window ends without a copy (the switch never began, it failed, he closed the window, or the Windows program said nothing), then the offer is on the card again at most 2 minutes later, without a second notification, and a new click works. While the switch still runs or waits for his answer, it does not come back, also after 3 minutes. After a copy, or after "no", it never comes back. A second click while the first one is starting opens nothing. (amended 2026-12-22)
  - Test: `TestSmallFixesAC14AnOfferIsUsedUpOnlyWhenTheCopyExists` (`chatupload/small_fixes_offer_ac_test.go`)
  - Verify: the offer file's states are compared after each step with a clock the test moves: 1:59 is not open, 2:01 is. The real script runs in `sh` with a stand-in program that says nothing: its line and exit code 1 are compared.
  - Live check (agent), in his real Windows tools: a made-up limit line in a test chat. Click the real Windows notification of an Ubuntu chat and close the window at once: the card shows the offer again within 2 minutes. Click it there: one copy, the offer is gone, and there is no second notification.
- AC15 (proposed): Given a long chat, when it is switched to Codex or to Claude Code, then the terminal says the whole D16 sentence with the right tool and part, for each of the four endings, and "you see all of it" is nowhere in the program or the README. A chat that fits gets no such line. (amended 2026-12-22)
  - Test: `TestSmallFixesAC15TheLongChatSentenceIsTrue` (`chatupload/small_fixes_long_chat_ac_test.go`)
  - Verify: the lines are compared whole. The old sentence in `word_for_word_ac_test.go:558-576` changes with it.
  - Live check (agent), in his real Windows tools: switch the copy of his long chat in PowerShell and read the sentence before Claude Code opens.
- AC16 (proposed): Given chats on this computer's own disk whose files keep an old time while new messages are added (seen with Codex on Windows), when he uses `leorna switch`, `leorna private`, Continue or "What uploads", with the hook on or off, then the chat with the newest last message comes first, counts for the 10 minutes, and "changed … ago" is the time of that message, for Codex and for Claude Code. The third criterion takes model and level from the Codex chat with the newest last message. A usage limit hit less than 15 minutes before the helper starts is offered. A copy Leorna just wrote counts from the moment it was written. A file with no time inside, a half-written last line or a time in the future falls back as D17 says. From Windows, no file is opened for this through the Ubuntu share. (amended 2026-12-22)
  - Test: `TestSmallFixesAC16TheLastMessageSaysWhichChatIsNewest` (`chatupload/small_fixes_time_ac_test.go`)
  - Verify: file times are set old by the test; the printed lines, the lists and every opened path are compared whole, one case per place. It also checks that the upload still sends a new message when the file's time did not change. The first version is written and red on `af6784a`: `planner/tools/file-time_test.go.txt`.
  - Live check (agent), in his real Windows tools: two real Codex tabs in one folder, hook off. Write in tab 1, wait 11 minutes, write in tab 2, and see that the file's time is old. `leorna switch claude` in tab 2 takes tab 2's chat and says "less than a minute ago". Continue and "What uploads" show it first, and `leorna private` in tab 2 names it. With Codex still open, the new message is on the server after the next run. A new Codex copy opens with the level tab 2 was started with. A test limit line in a test Codex chat with an old file time gives an offer after the helper starts again. Then the same switch with the hook on: the list has tab 2's chat first.
- AC17 (proposed): Given a chosen folder with chats and a chosen team project, when the Share page waits for the server (its setup, a search or a new project choice) or looks for the tools, and at that moment he loads the page, comes back to the window, clicks Refresh chats, chooses another project or clicks Continue, Share, Import or Revoke (as far as the page lets him), then each does its work, the list and his chosen chat stay, and "A handoff is already running; wait for it to finish" is not shown. While a real Continue, Share, Import or Revoke runs, a second one is refused with that sentence and sends nothing; coming back to the window changes neither the lists nor the messages, and a Share that worked ends with "Shared “…” with …". (amended 2026-12-22)
  - Test: `TestSmallFixesAC17OnlyARealHandoffSaysOneIsRunning` (`desktop/small_fixes_running_ac_test.go`)
  - Verify: the stand-in server holds its answer until the test lets it go, so nothing depends on luck. Each waiting call is paired with each other call, on the real Go bridge, with the race detector on; answers and the server's requests are compared whole. After an error in each of the five real ones, the next one works. The same test runs new cases of the two real page scripts (`runPageTests`, `scripts/team-handoff-ui.test.cjs`, where only the Go side is made up): list, chosen chat and both messages are compared whole. The verifier also runs the real page on the real bridge 250 times, as in `repeat.log`: 0 false sentences.
  - Live check (agent), in the real app on his Windows, with test chats and a test project: choose the project under Share, then 30 times: go to another window, come back, click Refresh chats or Continue at once. The list is never empty and the sentence never comes. Share a test chat, change windows while it runs, and see "Shared". Revoke it at the end. The same steps on the old app first, for the picture before.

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
| Put the default back; leave the quiet chat out; list it only up to a day; remove the default also with the hook off; ask when there is only one chat; let `leorna private` keep the old way; use the Windows rule for Claude Code notes too (amended 2026-12-22) | the twelfth |
| The fixed order again; the bare name `claude`; `.exe` for the npm install; the short name when another program has it first; start a program from an unknown PATH folder; no doubled `'`; leave out the model and level (amended 2026-12-22) | the thirteenth |
| Used at the click; never given back; given back after a copy; given back after "no"; no renewal while he is asked; a second notification; the script ends with 0 (amended 2026-12-22) | the fourteenth |
| The old sentence for one of the two tools; the sentence also for a chat that fits (amended 2026-12-22) | the fifteenth |
| Use only the file's time; use only the time inside (a new copy sinks); fix the order but not the 10 minutes, or not "changed … ago"; leave out `leorna private`, Continue, "What uploads", the third criterion or the offer (five breaks); take the first line's time; accept a time in the future; do it for one tool only; open files through the Ubuntu share too (amended 2026-12-22) | the sixteenth |
| Give one reading call the `running` check back (five breaks); let the project choice set `running`; hold the lock during the server request again; never set `running` in one of the five real calls; do not clear it after an error; let an old answer replace his new project; reload the Share page on focus while it is busy; read the project's name only after the Share (amended 2026-12-22) | the seventeenth |

## Tasks, in build order

**Two parts, two branches.** (amended 2026-12-21)
- **Part 1, first:** tasks 16, 5 and 12 to 15, in this order: the sixteenth criterion (the third and the twelfth use its time), the third, the twelfth, the thirteenth with the fifteenth, the fourteenth. Then its own first live run, review, verifier and auditor. They are together because each one stops a switch or sends it the wrong way. (amended 2026-12-22)
- **Part 2, later:** tasks 1 to 4, 6 to 11 and 17, with all the other criteria. Task 17 comes after tasks 1 and 10 and before tasks 3 and 8, which change the same functions. It also runs the tests of part 1 again, because the cards in between change the same switch code. (amended 2026-12-22)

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
11. **First live run**, before review 1 of each part: a fresh agent does the "Real use" line with real tools and long chats of several days, before and after. (amended 2026-12-21)
12. **The right tab's chat** (D13), part 1, second: `terminal_pick.go` collects the chats that may be this terminal's, `pick` in `switch.go` asks. `switch_locate.go` stays as it is: the noted chats are found with `ByID`, so 1k5ntzu0vgd can change that file. Approved tests that change: `terminal_pick_ac_test.go:292` (Enter took the newest) and `:521` (`[1]`). `:641` and `switch_ac_test.go:549-631` are cases with the hook off and must stay green unchanged. (amended 2026-12-22)
13. **The command and the program on Windows** (D14), part 1, third: `application/open_tool_windows.go`, `run_tool_windows.go`, a new `application/tool_command*.go`, `desktop/handoff.go`, three lines in `switch.go`, `desktop/handoff_test.go:202`, `:239`, `:310`. (amended 2026-12-22)
14. **The long-chat sentence** (D16), part 1, together with task 13: `switch.go:782`, `word_for_word_ac_test.go:558-576`. (amended 2026-12-22)
15. **Offers** (D15), part 1, last: `limits/book.go`, `limits/start.go`, `switch_offer.go`, the end of `switchChat`, `command/wsl.go:63`, `limit_switch_ac_test.go:254` (still `used` after a copy), the README part about offers. Read `evidence/1k5ntzu0vj1/notes-for-the-builder.md` first: two ways a call between Windows and Ubuntu fails. (amended 2026-12-22)
16. **The time of a chat** (D17), part 1, **first**. Step 1, on Windows, 10 minutes: a scratch program keeps a scratch file open and adds lines, while a second one lists the folder. Is the listed size old? Yes → the size part of D17, with its own Windows test. No → leave it out and write that down. Step 2: new `toolconnector/internal/chat/changed.go` with a small public way in for `chatupload`; one call each in `switch_locate.go` (`files`), `codex/chats.go` and `claudecode/chats.go` (`Chats`), `view_actions.go` (`lastChange`), `limits/watch.go` (first look). (amended 2026-12-22)
17. **Only a real handoff counts** (D18), part 2, after tasks 1 and 10, before tasks 3 and 8: `desktop/handoff.go`, `team-handoff.js`, `scripts/team-handoff-ui.test.cjs`, the new test. `desktop/handoff_test.go:276-281` takes the lock itself to play "busy": it must set `running` instead, or it waits for ever. `planner/tools/page-lock.cjs` shows the four cases on the old scripts. (amended 2026-12-22)

Checks: the focused tests, then `make check`, page tests included, behind the desktop's memory gate and one at a time. Record the tally of the existing suites on the base first.

## Base, order and shared files

Stacking rule: `main` is never merged in.
- **Part 1 starts on the joined head, once it is accepted**, branch `feat/1k5ntzu0vj1-codex-settings`. The joined head is `feat/ctxsw-joined`: the batch, 1k5ntzu0v99 and 1k5ntzu0v9x together, with the join tasks J1 to J4 in. Not on today's `06d220f`: it is not accepted, and the newer commits of both cards and J1 to J4 are missing there. (amended 2026-12-22)
- **Part 1 and the join tasks.** J2 (one name for a chat) changes `desktop/handoff.go`, as task 13 does. J3 changes `README.md`, as every task here does. J1 changes only `chatupload/window_wsl.go`, which part 1 does not touch. J4 (hidden messages in an older Claude Code) is built in 1k5ntzu0v9x and does not touch the sentence of D16. Because the base has all four, nothing is built twice. If the accepted head comes without J2 or J3, task 13 and the README lines wait for them; tasks 5 and 12 can start. (amended 2026-12-22)
- **Part 1 and 1k5ntzu0vgd** share two files, in different functions: `chatupload/switch.go` (here: the start line and the "Ready" line; there: which chat is taken and its sentences) and `desktop/handoff.go` (here: the command under "The chat is in Codex"; there: what Continue sends). Part 1 also reads the list of Codex files (`AllRolloutFiles` in `codex/tail.go`), which 1k5ntzu0vgd changes. It must not edit it. (amended 2026-12-21)
- **Part 1 and the next cards, since it is bigger now:** 1k5ntzu0vgd and 1k5ntzu0vgc both change `pick` and its lines in `switch.go`; 1k5ntzu0vgc also changes the names in that list; 1k5ntzu0vge changes `command/wsl.go` and `desktop/handoff.go`. They must keep D13's "no default" and run the twelfth criterion's test after they take part 1 in. (amended 2026-12-22)
- **Part 1 builds the sixteenth criterion, not 1k5ntzu0vgd.** 1k5ntzu0vgd is being built now (`c9050ba`) and changes `codex/tail.go`, `codex/chats.go` and `switch_locate.go`. Its plan and its checks do not know this criterion. In those files part 1 adds only one call each, plus one line in `codex/tail.go` if step 1 of task 16 says so. The rest is in a new file. The one that ends last takes the other in and runs the tests of both. 1k5ntzu0vgd itself is safe: it picks a chat's newest file by the id in the name, not by time. (amended 2026-12-22)
- **Order after that:** joined head → part 1 → 1k5ntzu0vgd → 1k5ntzu0vgc → 1k5ntzu0vge → part 2. If part 1 is not accepted when 1k5ntzu0vgd can start, 1k5ntzu0vgd does not wait. Both then start on the joined head, and the one that ends last takes the other in and runs the tests of part 1 again. (amended 2026-12-22)
- **Part 2 is a second branch**, `feat/1k5ntzu0vj1-small-fixes`, from the accepted head of 1k5ntzu0vge, with 1k5ntzu0v99 in. One branch cannot do both: the cards in between are built on part 1. (amended 2026-12-21)
- **Part 2 can start early** with tasks 1 and 10 only (pages), once the batch and 1k5ntzu0v99 are accepted: task 10 needs its `wails-bridge.cjs`. (amended 2026-12-21)
- **Part 2 must wait** for the rest: task 4 needs the reader of 1k5ntzu0vgc; tasks 3 and 6 change the same functions as 1k5ntzu0v9x and 1k5ntzu0vgd; tasks 7 and 8 need `folderKey` and the Ubuntu chats of 1k5ntzu0v99. (amended 2026-12-21)
- **Task 17 is not for part 1 or an earlier card.** Part 1 is built (`7ff5668`), and 1k5ntzu0vge changes the same two files now (`325177a`): its `HandoffTeamTargets` already lets go of the lock early, and its page already drops old answers for the tools (`targetsAsked`). Task 17 keeps both and uses the same way for the project. (amended 2026-12-22)
- **Checking part 1 alone:** `ac-check.sh` wants every criterion of the plan it gets. So part 1 has its own short plan with only its six criteria, word for word: `1k5ntzu0vj1-part1-codex-settings.md`. Its evidence goes to `evidence/1k5ntzu0vj1/part1/`. (amended 2026-12-22)
- The builder reads each cited line again on the real base: line numbers will have moved.

| Card | Files it shares with this one |
| --- | --- |
| Batch, fixer 8 | `terminal_pick.go`, `toolhooks/switch.go`, `hook_switch_ac_test.go`, `README.md` |
| 1k5ntzu0v9x | `switch.go`, `switch_locate.go`, `view_actions.go`, `codex/inject.go`, both `tail.go` |
| 1k5ntzu0v99 | `desktop/handoff.go`, `desktop/chats.go`, `team-handoff.js`, `README.md`, `scripts/wails-bridge.cjs` (only used here) (amended 2026-12-21) |
| 1k5ntzu0vgd | `handoff/send.go`, `desktop/handoff.go`, `runner.go` |
| 1k5ntzu0vgc | `switch.go`, `switch_locate.go`, `view_actions.go`, `codex/inject.go`, the note reader |
| 1k5ntzu0vge | `switch.go`, `command/wsl.go`, `desktop/handoff.go`, `team-handoff.js`, `scripts/team-handoff-ui.test.cjs` (amended 2026-12-22) |

Heads when this was changed (2026-12-21 21:18): batch `a8059a6`, 1k5ntzu0v9x `887c12a`, 1k5ntzu0v99 `8f6c52f`, 1k5ntzu0vgd `8dd8dfd`, 1k5ntzu0vgc `4398987`. 1k5ntzu0vge has no branch yet. All five start at `d026637`; none is merged into another. (amended 2026-12-21)
Heads on 2026-12-22 at 00:42: joined `06d220f`, batch `a8059a6`, 1k5ntzu0v9x `f9fe275`, 1k5ntzu0v99 `3b261d3`, 1k5ntzu0vgd `8dd8dfd`, 1k5ntzu0vgc `4398987`. 1k5ntzu0vge has no branch yet. At the second amendment of that day: 1k5ntzu0v9x `af6784a`, 1k5ntzu0v99 `3f217e2`, 1k5ntzu0vgd `c9050ba` (its lists are done). (amended 2026-12-22)

## Security and privacy

- The first two criteria correct what the app says about private data. No new data is sent. The repair sends only ids of chats that Leorna itself handed over.
- The repair downloads a chat to count it, over the same signed-in call as today. Nothing of it is saved or logged.
- `continue.json` holds one folder path, mode 600, on this computer only.
- Model and level come from files on his computer and go into a command line. Only the checked pattern passes, on Windows and again inside Ubuntu.
- Leorna never sets Codex permissions.
- The reasons the three pages will show for sign-in and Integrations are fixed sentences in `login/manager.go` and `application/integrations.go`; I found no server address in them. The builder checks the installer's reasons the same way before showing them. (amended 2026-12-21)
- Hiding a row never deletes the private mark.
- D13 also stops a privacy mistake: `leorna private` could mark the other tab's chat and leave his own uploading. (amended 2026-12-22)
- D14 starts only programs from the known places. A program someone puts in another folder on PATH is never started. Folder names and paths in the shown line are quoted. (amended 2026-12-22)
- D15 adds no chat text to the offer file, only a state and a time. An older Leorna reads `started` as "not open", so the file version stays 1. (amended 2026-12-22)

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

- **One more key press.** With the hook on, Windows and more than one Codex chat in the folder, he types a number each time, also with one tab open, because Leorna cannot see the tab there. The follow-up "exactly one Codex open" would remove most of that. (amended 2026-12-22)
- **A chat that began before the hook was on has no note.** If it was quiet for more than 10 minutes, it is still not in the list. The line "Leorna has no record of a Codex chat in this terminal" is then the only warning. (amended 2026-12-22)
- **A chat file with an old time that no one wrote to for long** costs one short read more at each switch. With thousands of Codex files on Windows a switch gets slower; the builder measures it (D17). (amended 2026-12-22)
- **A very slow PC:** if the window needs more than 2 minutes to start the switch, the card shows the offer again and a second click opens a second window. The second switch opens the copy the first one made. (amended 2026-12-22)
- **The app and his terminal can still differ** when he changes PATH only inside one terminal. (amended 2026-12-22)
- **Two things at once.** A list can now be read while a copy is written. The new chat may be missing until the next refresh, as today when a tool writes one. (amended 2026-12-22)

## Size

**Full** ⭐. The code is small: about 25 files, roughly 600 lines plus tests. But the first item changes how messages are numbered on the server and what he is told about his private data, and six files are shared with cards that are still moving. Mini's single full review is too little for that.
**Left out on purpose:** one row for the Ubuntu home (Q2 B), and going through old copies on its own: a copy opened before is put right when Leorna opens it again (D3), or by him with `/model`. (amended 2026-12-21)
(amended 2026-12-22) Part 1 grows from one criterion to six: about 17 files and 500 lines plus tests. It stays Full, because it changes which chat is sent and when an offer is used up.
(amended 2026-12-22) The seventeenth criterion adds about 80 changed lines in two files, plus about 250 lines of tests.
**If it must be smaller:** leave out the remembered folder and the two-rows line (the eighth criterion). Nothing depends on them.

## Assumptions

- The switch goes on while the tool answers. It says so and does not wait.
- With Q6 A, the ninth criterion's "the whole sentence Justin picks in Q1" is the sentence of Q6. (amended 2026-12-22)
- The model follows his newest own Codex chat, because that is what a normal chat on his screen shows.
- A repaired chat is not uploaded again by the repair itself.
- Texts in quotes above are final unless Justin changes them with his "go".

## Follow-ups, not in this story

- A server call "list my chats". Then the window could always show the truth, also for a chat whose copy is gone. Control plane, own card.
- "Codex asks you once to trust it…" (`chatupload/terminal_hooks.go:89`, `terminal-hook.js:34`, `:178`) is not true after off and on: Codex already trusts the line (item o). These are approved texts and no criterion here covers them, so Justin decides. (amended 2026-12-21)
- The tables in the approved plans of 1k5ntzu0b0t and 1k5ntzu0jhu still show the two old "trust" sentences (the plan part of item p). They are records, so I leave them. The README part is in task 9. (amended 2026-12-21)
- One name for a chat that starts with a paste, in Continue and in "What uploads" (item r): belongs to 1k5ntzu0v9x (its fourth criterion) and 1k5ntzu0vgc (its fifth), which must share one name function. Not built here. This plan's lists use whatever name function they leave. (amended 2026-12-21)
- Item q is the eleventh criterion here. (amended 2026-12-21)
- On Windows, find the tab when exactly one Codex is open. Needs its own test on Windows first. (amended 2026-12-22)
- `leorna private` in a tab where first Claude Code and then Codex ran on Windows: Leorna knows only the Claude Code chat and takes it (`private_here.go`, `ownChat`). It prints the name. Read from the code, not run. (amended 2026-12-22)
- Continue in the app could also say "the last answer was not finished". Today only the terminal and Ubuntu chats do.

## Completion contract

Part 1 is done when its six criteria (the third and the twelfth to the sixteenth) are accepted on one reviewed head, and each was seen live in his real Windows tools, with a picture. (amended 2026-12-22)
The card is done when all criteria pass on one reviewed head of part 2, the first live run is fixed or clean, `ac-check.sh` says `READY FOR THE USER` (AC10 is live), and Justin has the diff, PR text and evidence draft. Nothing is pushed or posted without his word. (amended 2026-12-21)

## Receipts

`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/planner/`: `codex-settings.txt` (the Codex runs, both rounds) (amended 2026-12-21), `silent-pick.txt` (the failing test of the wrong-tab bug, on `06d220f`) (amended 2026-12-22), `file-time.txt` (the failing test of the old file time and the upload check, on `af6784a`) (amended 2026-12-22), `page-lock.txt` (the false sentence, on the page scripts of `af143fa`) (amended 2026-12-22), `tools/` (the scripts to repeat them). Everything else is read from code at the named commit, not run.
