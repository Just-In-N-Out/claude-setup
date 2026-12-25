# Part 2 of the last card: what uploads, what he reads, linked folders

Card: [1k5ntzu0vj1](https://app.clickup.com/t/1k5ntzu0vj1), part 2. Repo `leorna-client` only, no server change, no `.github/` change.
**Approved by Justin 2026-12-25 02:36** ("go"), with one new thing: the safety check (AC28 below).
Branch `feat/1k5ntzu0vj1-small-fixes`, from `feat/1k5ntzu0vj1-context-switching-joined` (never from `main`, and `main` is never merged in).
Approved plan of the whole card: `evidence/1k5ntzu0vj1/plan-approved.md` ("approved plan" below; its designs D1, D2, D4 to D12 and D18 are not repeated here). Part 1 has its own plan. Read `notes-for-the-builder.md`, `part1/follow-ups.md` and `evidence/ctxsw-joined/combine-1/later-merges.md` first.
Files and functions were checked on 2026-12-25 on the joined branch at `23a7ef1`. It holds all stories: `c38197c`, `bb129c3`, `0e4d8c1`, `34df7f9` and the cure `7d55655`. Where a line number stands, it is of that commit.

## Decided

- **Q1 A:** his messages and the tool's answers both count. The first one from a switched-off folder stops the chat and is not sent, also when the tool itself went into that folder.
- **Q2 A:** with "ask me for each new folder" a chat waits while he has not decided about the folder. "On" sends the rest, "Off" stops the chat. (With "only the folders I switch on", a folder that is not on counts as switched off.)
- **Q3 A:** after Ctrl+C the last line says what did not happen: "Stopped. Nothing was switched.", "Stopped. Nothing was imported.", for `leorna private` "Stopped. Nothing changed."
- **The safety check, A:** after each copy Leorna counts the messages a second, independent way. When one is missing, the switch is finished and he is told. It never blocks a switch.

**One small thing to ask him** (it stops nobody but task 16's last row): at the delete question of `leorna private` the chat is already marked private when he presses Ctrl+C. "Stopped. Nothing changed." would be untrue there. ⭐ Recommended for that one question: "Stopped. The copy stays in Leorna." His own words stay everywhere else.

## Sentences

S1 to S17 are approved with the plan. S18 to S23 belong to the safety check; the words "1 message could not be placed" are his.

| | When | He reads |
| --- | --- | --- |
| S1 | List of chats, one could not be opened | "Leorna could not open every chat of this folder, so it does not know which one you mean:" |
| S2 | The name of such a chat | "A chat Leorna could not open" |
| S3 | A list of one | "Use this chat? (y/n)" |
| S4 | "What uploads", a chat stopped by a switched-off folder, with a copy in Leorna | "12 messages · no longer updated: you also wrote in it from <folder>, where upload is off" |
| S5 | The same, nothing in Leorna | "you also wrote in it from <folder>, where upload is off" |
| S6 | The same, while the folder waits for his answer (Q2 A) | "Leorna waits for your answer about <folder>" |
| S7 | `leorna switch` of such a chat | "You also wrote in this chat from <folder>, where upload is off. A switch sends it to your company's Leorna server (secrets are removed first). Send it this one time? [y/N]: " (from "A switch" on it is today's text) |
| S8 | A message over 1 MB, after a switch or Continue | "One message was longer than 1 MB. The copy has only the end of it." With more: "3 messages were longer than 1 MB. The copy has only the end of each." |
| S9 | Share of a chat with such a message (nothing is sent) | "One message in this chat is longer than 1 MB, so the chat cannot be shared." |
| S10 | The server answered and refused the chat | "Leorna's server refused this chat, so nothing was switched." Today it says wrongly that the server cannot be reached. |
| S11 | `leorna switch`, a link Windows cannot follow | "Leorna cannot read the Claude Code chats inside Ubuntu: a link there is in the way, which a Windows program cannot follow. Nothing was switched." |
| S12 | The app: Continue's list, and "What uploads" above the folders | "Leorna cannot read the Claude Code chats inside Ubuntu: a link there is in the way, which a Windows program cannot follow." |
| S13 | `leorna private`, Ubuntu is stopped | "The WSL system Ubuntu is not running, so its chats cannot be read. Nothing changed." |
| S14 | `leorna private`, Leorna cannot tell whether a copy is there (also when its list of chats fails right after the mark) | "Marked private: … Nothing more of it is uploaded." as today, then "A copy of this chat may be in Leorna. To delete it: leorna delete <tool> <id>" |
| S15 | `leorna switch`, the list of chats is locked | "Leorna could not read its list of chats on this computer. Close other Leorna windows, then run this again." |
| S16 | Both commands, the list is from an older Leorna | "Leorna's list of chats is from an older version. Open the Leorna app once, then run this again." |
| S17 | `leorna private`, he chooses none | "Nothing changed." (today "Nothing was sent.") |
| S18 | A new copy after `leorna switch`, one message missing | "Copied 41 messages of this chat, but 1 message could not be placed and is not in the copy. It is still in your Claude Code chat. Tool steps and pictures are not copied." |
| | Several | "Copied 40 messages of this chat, but 2 messages could not be placed and are not in the copy. They are still in your Claude Code chat. Tool steps and pictures are not copied." |
| S19 | The second line for a long chat, one or more missing | "The chat is long: Codex works from the newest 30 messages and a summary." (without "the copy has all of it, and") |
| S20 | Added to a chat that was there | "Added 3 new messages from Claude Code to your own Codex chat. 1 message could not be placed and is not there. It is still in your Claude Code chat. Tool steps and pictures are not copied." Several: "2 messages could not be placed and are not there. They are still in your Claude Code chat." |
| S21 | That chat had everything else already | "Nothing was added to your Codex chat. 1 message could not be placed and is not there. It is still in your Claude Code chat." (instead of "already has every message") |
| S22 | Continue in the app | "The chat is in Codex, but 1 message could not be placed and is not in the copy. It is still in your Claude Code chat. Run this in a terminal to continue it there:" |
| S23 | Import, in the app and in the terminal | S22 and S18 without the sentence "It is still in your … chat." |

When nothing is missing, all these lines are today's, word for word. When the second count could not be made, "all" is left out ("Copied 42 messages of this chat. …", and S19) and nothing else is said.
In all of them the names change with the case: Claude Code or Codex, the Ubuntu system's own name.

**A zero byte in a message** (a character nobody can see) is left out without a sentence. Today it stops the whole chat.

## Playback

Three things. **Privacy:** a chat stops uploading when he goes on in it from a switched-off folder; text he took back does not stay on the server after Continue; linked tool folders in Ubuntu are found by every way that reads chats. **One long message** no longer blocks a chat. **What he reads is true**, also when a message was lost on the way (the safety check), plus the rest of the small fixes he approved on 2026-12-21 and 22.

## State of the approved criteria on today's code

"Open" = nothing of it is built. Checked by reading; the builder's first step in each task is to run the test red on the joined head.

| Criterion | State | Changed by another story |
| --- | --- | --- |
| the first | **Partly built** by 1k5ntzu0v9x, 1k5ntzu0vgc and 1k5ntzu0vgd: every upload is noted at once (`notePart`, `View.Arrived`, `noteNumbers`), also a broken one, and a later upload repeats nothing. **Open:** the right number (after Continue the row has `countUnsure`, so the window says no number), "Keep private" after it (`CanKeepPrivate` wants 0 messages), and the time in `leorna status` (`noteUpload` is called only by "Upload now"). D1's `NoteSent` is not needed any more: finish `Arrived` | words still fit |
| the second | **Open.** The reader it needs is there (`readOrigin`, `originOf`) | words still fit |
| the fourth | **Open** | words still fit; with 1k5ntzu0vgc the switch can add to an existing chat, and the same line is said there |
| the fifth | **Partly built:** `lineStopped`, and Ctrl+C in the Ubuntu script (1k5ntzu0v9x, 1k5ntzu0vge). **Open:** Ctrl+C at a question waits for Enter (`answer` blocks), and `place` has one sentence for "stopped" and "no answer" | the new last lines are in it now (Q3 A). Part 1 has rewritten the question code |
| the sixth | **Open.** `pick` prints "Chats exist for: …" with folders only | words still fit; the lines take the form part 1 gives a list line |
| the seventh | **Open.** `folderList`, `Chats`, `Older` and `status` list every saved row | words still fit; a Codex chat can lie in several files now (1k5ntzu0vgd): deleted means all of them are gone |
| the eighth | **Open.** `handoffState.root` is only in memory | words still fit |
| the ninth | **Open.** `sync.js` has the whole sentence in one place and the old one in another; `team-handoff.js` has the old one | his later answer (Q6 A) is in it now |
| the tenth (live) | **Open**, last step. Its model and level are built in part 1 | words still fit |
| the eleventh | **Open** in all three: `integrations.js`, `login.js` and `tools.js` take only plain text as a reason | words still fit |
| the seventeenth | **Partly built** by 1k5ntzu0vge: `HandoffTeamTargets` and `HandoffChats` let the lock go early. **Open:** every call still begins with `TryLock` and can answer `errHandoffBusy` | words still fit |

Of the new ones, AC26 is **partly built** on the joined branch: `99d87f5` added `View.Emptied`, which clears the taken-back text after the copy was written and says nothing when that fails. **Open:** clearing before the copy is written, saying so when it fails, and the older Leorna's upload. The others are open.

## Approved criteria of 2026-12-21 and 22

Word for word from `plan-approved.md`, but for the fifth (Q3 A) and the ninth (Q6 A). The third and the twelfth to sixteenth are part 1's.

- AC1: Given an older chat of 2,500 messages, a chat in a folder that is off, and a chat Leorna has not seen before, when each is continued in the app, then "What uploads" says "In Leorna" with the right number of messages and offers Delete, the folder count goes up, "Keep private" then says "A copy (N messages) is still in Leorna.", and Delete removes it from the server. The same is true when writing the copy fails after the upload, and with the 1,000 messages the server took when the second part of an upload fails, in the app and in the helper. When the folder is switched on later, the server holds each message once. `leorna status` shows a time, not "never", after only a Continue and after only a switch.
  - Test: `TestSmallFixesAC1EverySentChatIsShownInLeorna` (`desktop/small_fixes_ac_test.go`)
  - Verify: the server stand-in's stored messages, numbers included, and the window's rows are compared whole after each step.
  - Live check (agent): on the live server, continue an older chat in the app, see "In Leorna", delete it, and see the chat count on the server go down by one.
- AC2: Given three chats that an older Leorna sent with Continue (one now private, one deleted from the server since) and a chat that was never sent, all with their copies on this computer, when the helper starts, then the first two show their copy with the right number and the other two do not change. The server is asked only about chats named in a copy, at most 20 in one round, once per start. With no answer from the server nothing changes, and the next start repairs them. No chat text is written to disk or to the log.
  - Test: `TestSmallFixesAC2TheHelperFindsChatsAnOlderLeornaSent` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the list of requests is compared whole; 21 candidates give 20 requests in the first round.
  - Live check (agent): make the old state with the base build, start the new helper, and see "In Leorna" with Delete.
- AC4: Given a chat whose last answer is not finished (Claude Code: his message is last, or a tool step is last; Codex: a started turn without an end), when it is switched, then the switch goes on and says the D4 line once, with the right tool's name. A finished chat and an interruption that the tool wrote down do not get the line, in both tools.
  - Test: `TestSmallFixesAC4SaysWhenTheLastAnswerWasNotFinished` (`chatupload/small_fixes_ac_test.go`)
  - Verify: four unfinished and four finished files, with line shapes taken from the real tools (task 2).
  - Live check (agent): switch from a second terminal while the real tool is answering slowly.
- AC5: When he presses Ctrl+C at the list of chats, at each of the two upload questions and at the delete question of `leorna private`, then the command ends within 1 second without Enter, says as its last line "Stopped. Nothing was switched." (`leorna switch`), "Stopped. Nothing was imported." (`leorna import`) or "Stopped. Nothing changed." (`leorna private`; at its delete question, where the chat is already private: "Stopped. The copy stays in Leorna."), ends with exit code 1, sends nothing, writes no copy and changes no setting. It never says "not connected to your company". When Windows gives no answer about Ubuntu, the switch says the D6 sentence; when Windows says Ubuntu is not running, it says the old one.
  - Test: `TestSmallFixesAC5ACtrlCStopsAndTheReasonIsTrue` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the real program in a terminal made by the test, with a real Ctrl+C.
  - Live check (agent): the same by hand in an Ubuntu terminal.
- AC6: Given a sub-folder and a git worktree with no chat of their own, and chats in 4 other folders (2 in one of them), when he types `leorna switch codex` there, then he sees the 3 newest folders' newest chats with id, title, folder and age, and the command with `--chat`. That command with a shown id switches that chat. With no chats at all, no list and no command are shown. Nothing is sent before he chooses.
  - Test: `TestSmallFixesAC6NoChatHereShowsWhichOnesThereAre` (`chatupload/small_fixes_ac_test.go`)
  - Verify: the printed lines are compared whole.
  - Live check (agent): in a real git worktree.
- AC7: Given chats deleted in Claude Code and in Codex, when the helper has looked again or he presses Refresh, then a deleted chat with no copy in Leorna is gone from the folder's list, its count, "Add older chats" and `leorna status`. One with a copy stays as "Chat deleted on this computer" and Delete works. A private chat whose file comes back is still private and is not uploaded. Chats in an Ubuntu that is stopped stay listed, and it is not started.
  - Test: `TestSmallFixesAC7DeletedChatsLeaveTheList` (`chatupload/small_fixes_ac_test.go`)
  - Verify: rows and counts are compared whole before and after; every path opened is recorded.
  - Live check (agent): delete a test chat in each tool and press Refresh.
- AC8: Given one Ubuntu folder used from Windows and from Ubuntu, then its two rows say "For chats you start from Windows." and "For chats you start inside Ubuntu.", and a folder with one row, or the same path in two different systems, says neither. Given a folder picked in Continue, when the app is closed and opened, then it is still picked and its chats are listed; a folder that is gone is not picked and gives no error; an Ubuntu folder starts no stopped system.
  - Test: `TestSmallFixesAC8FoldersAreExplainedAndRemembered` (`desktop/small_fixes_ac_test.go`)
  - Verify: two bridges, one after the other, on the same settings folder.
  - Live check (agent): close and open the app window.
- AC9: Share, Import and Sync show the whole D11 sentence when there is no project. The Terminal page and the card after sign-in show the whole sentence "Then a switch takes the chat of the terminal you type in, also when several terminals are open. With Codex, Leorna cannot always tell which terminal a chat is in, and on Windows it never can. If it could be more than one chat, it shows a list and you choose.", and the old one is nowhere in the app or the README. A click on Chats before the saved company and the sign-in are loaded ends on Chats when he is signed in, and on Account & tools when he is not. Connecting another company opens Account & tools.
  - Test: `small fixes: page texts and the first click` (`scripts/small-fixes-ui.test.cjs`)
  - Verify: the page scripts run with answers given in each order.
  - Live check (agent): click Chats right after opening the window; one picture of each page.
- AC10 (live): In the real Windows app with his real Ubuntu and his real Codex sign-in, a new copy opens with the same model and level as a new Codex chat, and Ctrl+C at the list of chats ends the switch at once.
  - Verify: an agent runs it, with his OK for each place it writes, as in the earlier Windows checks. Only his real account shows which model names Codex offers.
- AC11: Given the app's own bridge, when Integrations cannot load or an action there fails, when any sign-in call fails (check, start, finish, sign out), or when installing a tool fails, then the page shows the reason Leorna's program gave, word for word, without "Error:" before it. On Integrations and sign-in it starts with a capital letter, as today. Only an empty reason shows the page's general sentence. (amended 2026-12-21)
  - Test: `small fixes: three more pages say the real reason` (`scripts/small-fixes-errors-ui.test.cjs`) (amended 2026-12-21)
  - Verify: the three page scripts run behind `wailsBridge` from `scripts/wails-bridge.cjs`; each whole message is compared, for each call. (amended 2026-12-21)
  - Live check (agent): in the scratch app window, stop the test server and press Check on Integrations, then sign in; both show the real reason. Install tools: with an installer that fails. (amended 2026-12-21)
- AC17: Given a chosen folder with chats and a chosen team project, when the Share page waits for the server (its setup, a search or a new project choice) or looks for the tools, and at that moment he loads the page, comes back to the window, clicks Refresh chats, chooses another project or clicks Continue, Share, Import or Revoke (as far as the page lets him), then each does its work, the list and his chosen chat stay, and "A handoff is already running; wait for it to finish" is not shown. While a real Continue, Share, Import or Revoke runs, a second one is refused with that sentence and sends nothing; coming back to the window changes neither the lists nor the messages, and a Share that worked ends with "Shared “…” with …". (amended 2026-12-22)
  - Test: `TestSmallFixesAC17OnlyARealHandoffSaysOneIsRunning` (`desktop/small_fixes_running_ac_test.go`)
  - Verify: the stand-in server holds its answer until the test lets it go, so nothing depends on luck. Each waiting call is paired with each other call, on the real Go bridge, with the race detector on; answers and the server's requests are compared whole. After an error in each of the five real ones, the next one works. The same test runs new cases of the two real page scripts (`runPageTests`, `scripts/team-handoff-ui.test.cjs`, where only the Go side is made up): list, chosen chat and both messages are compared whole. The verifier also runs the real page on the real bridge 250 times, as in `repeat.log`: 0 false sentences.
  - Live check (agent), in the real app on his Windows, with test chats and a test project: choose the project under Share, then 30 times: go to another window, come back, click Refresh chats or Continue at once. The list is never empty and the sentence never comes. Share a test chat, change windows while it runs, and see "Shared". Revoke it at the end. The same steps on the old app first, for the picture before.

## New criteria

Each "Live check" is done by an agent with test chats and made-up text, before and after, with a picture.

- AC18: Given a chat in Claude Code and one in Codex that began in a folder that uploads, when a message in it comes from a folder that is switched off (or, with "only the folders I switch on", not switched on), then the helper sends everything before that message and nothing from it on, in one run or in several, also after he goes back to the first folder, after Leorna starts again, after he goes back in the chat, and when Leorna sends the chat from its start again. A chat an older Leorna already sent past that message gets nothing more, and what is in Leorna stays. With "ask me for each new folder", a new folder is put in the list for his answer and the chat waits: "On" sends the rest once, "Off" stops it. Other chats of both folders go on as today.
  - Test: `TestSmallFixesAC18AChatStopsAtTheFirstMessageFromASwitchedOffFolder` (`chatupload/small_fixes_left_folder_ac_test.go`)
  - Verify: the table "A folder is closed for a chat" as 12 cases for each tool; the server's whole list is compared after each run. Fixtures: the first message from B is his, or the tool's; B's message last, in the middle, right behind a read limit; a sub-folder of B without an answer (stops, Justin 2026-12-25), one he switched on himself (goes on); a chat only in A beside it. Red today: all 8 probe cases send everything.
  - Live check (agent): real Codex and real Claude Code, folder two switched off, begin in one, go on in two: the message count on the server does not move.
- AC19: Given a chat stopped that way, then "What uploads" shows S4, S5 or S6 with the folder's name, `leorna status` does not count it as uploading, and it stays stopped when he switches the folder on, chooses "all folders", or marks it private and public again. When he presses "Upload now", also with a copy in Leorna, the server has the whole chat once, new messages from both folders go on, a message from a third switched-off folder stops it again, and switching the folder off again stops it too.
  - Test: `TestSmallFixesAC19AStoppedChatStaysOffUntilHeTurnsItOn` (`chatupload/small_fixes_left_folder_ac_test.go`)
  - Verify: each row of the "Step" table once, with rows, counts, status line and the server's list compared whole; two stores open at once (window and helper); a picked older chat with messages from B before the pick.
  - Live check (agent): see the sentence in the window, press "Upload now", see the count go up.
- AC20: Given a stopped chat, when he runs `leorna switch` for it, also from a usage-limit offer, then S7 is asked before anything is sent; no, Enter or no terminal sends nothing; yes sends it this one time. The copy, or the existing chat it is added to, is stopped too and none of its messages is uploaded by the helper; the first chat stays stopped.
  - Test: `TestSmallFixesAC20ASwitchAsksAndItsCopyStaysStopped` (`chatupload/small_fixes_left_folder_ac_test.go`)
  - Verify: both directions; the first message from B is in the last of several read steps and nothing was sent before the question; then three helper runs, and the server has no chat with the copy's id. The copy found by the helper before and after the mark.
  - Live check (agent): switch such a chat, wait for two helper runs, look for the copy on the server.
- AC21: Given a stopped chat, when he clicks Continue or Share in the app, then it is sent this one time as a chat of a switched-off folder is today, "What uploads" shows the copy in Leorna with S4, the helper sends nothing more of the chat, and Continue's copy is stopped too.
  - Test: `TestSmallFixesAC21ContinueAndShareSendAStoppedChatOnce` (`desktop/small_fixes_left_folder_ac_test.go`)
  - Verify: both tools, a helper run after each click, the server's chats and shares compared whole.
  - Live check (agent): in the scratch app window, both clicks.
- AC22: Given an Ubuntu whose `~/.claude`, `~/.codex` or home is a link, when Leorna's helper on Windows runs and he opens "What uploads" or Continue's list, then the chats there are listed and uploaded like all others, once each, under the folder names he uses. With no link Ubuntu is asked nothing. With one it is asked once, and again only when the link changed, the real folder cannot be opened, or an hour passed. A stopped Ubuntu is not started and its rows stay. A link Windows cannot follow shows S12, and the other tool's chats are still there.
  - Test: `TestSmallFixesAC22ChatsBehindALinkedToolFolderUpload` (`chatupload/small_fixes_links_ac_test.go`)
  - Verify: the stand-in for the share refuses links as the real one does (`chattest.Share`); every question to Ubuntu is recorded with its time: 0 in 21 runs without a link, 1 in 60 minutes with one, 2 after 61. A native Windows test has the real share.
  - Live check (agent): a scratch home in his real Ubuntu with linked tool folders and made-up chats, the helper started for that home only.
- AC23: Given the same links, when he runs `leorna switch` in Ubuntu or in a Windows terminal, or continues such a chat from the app, then the chat is found, the copy is written into the real folder with mode 600, the tool opens it, and every line names the folders as he spells them. Where Windows cannot follow the link, S11 is said and nothing is sent or written.
  - Test: `TestSmallFixesAC23ASwitchWorksWithALinkedToolFolder` (`chatupload/small_fixes_links_ac_test.go`)
  - Verify: each row of the link table for the source's folder, the target's folder and both; both tools; the real script in `sh`; the privacy mark of the copy is on the name the helper finds it by.
  - Live check (agent): the same scratch home, both directions, once from the Ubuntu terminal and once from PowerShell.
- AC24: Given a list in which a chat could not be opened, then `leorna switch` and `leorna private` show S1 as its heading and S2 as that chat's name; a list of one asks S3, where only y or yes takes the chat and Enter, n or anything else ends with today's last line. Lists without such a chat keep today's heading and names.
  - Test: `TestSmallFixesAC24AListSaysWhichChatsCouldNotBeOpened` (`chatupload/small_fixes_words_ac_test.go`)
  - Verify: lists of 1, 2 and 5, with the unreadable chat first, last or alone, both commands, both tools; printed lines compared whole. "Untitled chat" stays for a chat that was read and has no name.
  - Live check (agent): a test chat file without read rights, both commands.
- AC25: Given a chat of either tool with one message of exactly 1,048,576 bytes, then it is copied and uploaded whole. With 1,048,577 bytes, 9 MB, or two-byte letters across the limit, the helper, `leorna switch`, a later switch back and Continue send the chat with that message's end, all other messages are whole, S8 is said after the switch and in the app, and the switch back goes on in the same chat; Share sends nothing and says S9. With a zero byte in a message all of them work, Share too, and the copy has the message without it. When the server refuses a chat for another reason, the switch says S10, never that the server cannot be reached.
  - Test: `TestSmallFixesAC25OneLongMessageNoLongerStopsAChat` (`desktop/small_fixes_long_message_ac_test.go`)
  - Verify: the real server program for each size; the stand-in server gets the same two limits, checked against the real one; a chat of which a part is already there; two long messages in one chat.
  - Live check (agent): paste a 1.2 MB made-up log into a test chat, switch it, and see the count on the server.
- AC26: Given background upload is off or paused and a Codex chat he continued in the app, when he goes back in that chat and continues it again, then the server's list has no text he took back, the copy has only what Codex shows, and the next helper run or switch sends nothing it need not. When the last request fails, Continue says so, no copy is written, and the next Continue or run clears it.
  - Test: `TestSmallFixesAC26ContinueLeavesNoTextHeTookBack` (`desktop/small_fixes_taken_back_ac_test.go`)
  - Verify: the server's whole list after each step, with the real server program; gone back once, twice, to the first message, and longer again after it; an older Leorna's upload before it. On the joined branch only the last sentence is still open (seen by reading, not run): a failed last request is not said, and the copy is there. The rest is proven red on `6114254`, the commit before `99d87f5`.
  - Live check (agent): the same with a test chat, background upload off, and the chat's page on the server.
- AC27: In each case of S13 to S17 the command says that sentence word for word and nothing false beside it, starts no stopped Ubuntu, and ends with the exit code it has today.
  - Test: `TestSmallFixesAC27EachReasonIsTheTrueOne` (`chatupload/small_fixes_words_ac_test.go`)
  - Verify: `leorna.db` locked by a second program, one of an older version, `chats.db` failing right after the mark, a stopped system; each for the commands the table names.
  - Live check (agent): the stopped system and "he chooses none".
- AC28: Given a chat in which a message that still belongs to it by the tool's own file did not come into the copy, when it is copied by `leorna switch` in either direction (a new copy, one that was there already, or added to his own chat), from a usage-limit offer, or by Continue in the app, then the copy is written and opened as always, and he reads S18 to S22 with the right numbers and never "all" or "every message". After Import, in the app and in the terminal, the copy is counted against the list that was downloaded, and he reads S23. When no message is missing, every line is today's, also for a chat in which he went back, and for hidden notices, helper threads, summaries, answers he stopped, a shortened long message, a copied chat, and a chat that grows while it is copied. When the second count cannot be made, "all" is left out and nothing else changes. The count never stops or changes a copy, and adds less than a second for a chat of 50 MB on the PC's own disk; it names a number and never a text, on the screen, in a file or in the log; and a message he took back is in no copy because of it.
  - Test: `TestSmallFixesAC28AMessageThatCouldNotBePlacedIsSaid` (`desktop/small_fixes_second_count_ac_test.go`)
  - Verify: printed lines, the window's sentence and the written copies compared whole. Missing on purpose, each for one and for two messages: a Claude Code chat open in two windows (he went back in one and typed on in the other), a finished Codex turn whose answer has no line for the screen, and a line taken out of the copy between writing and counting. Quiet: one chat with every kind of line of each tool (`chattest.ClaudeEveryKind`, `CodexEveryKind`), the recorded order of Claude Code 2.1.310, and each row of the table "No false alarm".
  - Live check (agent): one long real chat of each tool, several days old and summarized, switched there and back: today's lines. Then a test chat in Claude Code open in two windows: the number in the line equals what is missing in Codex.

## Rules for the new criteria

### A chat that moved into a switched-off folder

**Today:** a chat has one folder, the first one (`TailState.apply` in `toolconnector/claudecode/tail.go`: `if s.Cwd == ""`; `TailState.head` in `toolconnector/codex/tail.go`: only `session_meta`). `scan` and `upload` in `chatupload/runner.go` never look at a message's own folder. **Proven by a test on today's code** (`c38197c`, stand-in server, `probes/folder-today.log`): begun in A, one message in B, one in A again: all five messages arrive, for both tools, and for each of "all folders" with B off, "ask me" with B off, "ask me" with B never answered, and "only the folders I switch on" with B not on.

**Where a message's folder comes from.** Claude Code: `cwd` of its own line. Codex: `cwd` of the last `turn_context` line before it, in the file or in the parts it goes on from; `session_meta` until the first one (`evidence/1k5ntzu0vgd/fixer-7/r8-5.md`: Codex keeps the first folder in `session_meta`, also in later files). A line without one: the folder of the line before. Compared with `folderMatch` and looked up with `folderStates.state` and the chat's source, as the first folder is today: and with the two rules on subfolders below.

**A folder is closed for a chat** when a chat begun there would not upload:

| His choice | on | off | waits for his answer | new |
| --- | --- | --- | --- | --- |
| all folders | open | closed | open | open |
| ask me for each new folder | open | closed | waits (Q2 A) | asked, then waits |
| only the folders I switch on | open | closed | closed | closed |
| nothing chosen yet | nothing uploads at all, as today | | | |

**Subfolders** (Justin, 2026-12-25, "yes"; wins over "compared exactly" and over the table above): a folder with no answer of its own, below a folder this chat already uses and that is open, counts as that folder, a worktree below it too. It is not asked for and does not stop the chat. A subfolder he switched off himself is closed.

**Subfolders of a switched-off folder** (Justin, 2026-12-25, "yes"; wins over "exact folder" and over the table above): switching a folder off covers every folder below it that has no answer of its own, a worktree below it too, for the first folder of a chat and for every later message, in all three choices. It is not asked for. The nearest folder at or above that has his own answer decides whether this "off" reaches a folder: a subfolder he switched on himself is open, and the "off" above it does not reach what is below that one. **Only "off" reaches down to the first folder of a chat, never "on":** a chat that begins in a folder without an answer below a switched-on one is as today (all folders: sent; ask me: asked; only the folders I switch on: not sent). This closed answer wins over the rule before it: a folder the chat already uses doesn't open a folder that lies below a nearer switched-off one.

**What is remembered per chat and folder** (new table `chat_folders` in `chats.db`, made with `CREATE TABLE IF NOT EXISTS` like `sending`; `storeVersion` stays 1, so an older Leorna still opens the file). Key: company, server, source, tool, chat, folder. State:
- `seen`: he wrote there while it was open. The chat is off while that folder is closed, and goes on when it is open again (as for the first folder today).
- `left`: a message from there was read while it was closed. The chat is off until he turns it on himself, whatever the folder's switch says later.
- `ok`: he turned the chat on himself after writing there. That folder no longer stops it, until he switches that folder off again (then `seen`, in `holdPicks`).

| Step | The chat | Sent | "What uploads" |
| --- | --- | --- | --- |
| Begun in A (open), next message from B (closed) | `left` for B | everything before the first message from B, nothing from it on | S4 or S5 |
| Goes back to A | stays off | nothing | the same |
| Switches B on, or chooses "all folders" | stays off | nothing | the same |
| "Upload now", or picks it under "Add older chats", or answers 1 or 2 at `leorna switch`'s first question | on; B is `ok` | the whole chat, also what he wrote in B | "stays up to date" |
| After that: more messages from B | on | yes | |
| After that: a message from another closed folder C | `left` for C | nothing from it on | S4 |
| After that: switches B off again | off while B is closed | nothing | S4 |
| Wrote in B while it was open, then switches B off | off while B is closed, also for new messages from A | nothing | S4 |
| Begun in a closed folder, goes on in an open one | off, as today | nothing | "its folder is off" |
| Begun and moved while Leorna was off or paused | the same as when it ran: it is decided by the messages, not by when Leorna looks | | |
| B waits for his answer (Q2 A) | waits | everything before the first message from B | S6 |
| Private | private wins, as today; "private off" does not take `left` away | nothing | "Private" |
| Older than his choice, not picked | "older chat", as today | nothing | |
| He picked an older chat that already has messages from B | the pick counts for all folders he wrote from before it | the whole chat | |
| Went back past the messages from B | stays off | nothing | S4 |

**Chats from before this version, half or whole on the server:** the readers' `rules` number goes up in both tools, so every chat is read once from its start. One that has a message from a closed folder is `left` at that moment, and nothing more is sent. What is on the server stays there, with its Delete button.
**Known limit:** Leorna cannot know whether B was still on when an old message was written. Such a chat stops too. He sees why, and "Upload now" turns it on.

**The other ways** (each is his own click or answer for this one time, as for a chat of a switched-off folder today):

| Way | A stopped chat |
| --- | --- |
| `leorna switch`, also from a usage-limit offer | asks S7, default no. Yes sends the whole chat once and does not turn it on. No terminal: exit code 3, as today. |
| Continue in the app | the click sends the whole chat once and does not turn it on; noted in "What uploads" |
| Share | the click sends the copy for the team, as today; his own chat stays off |
| "Upload now" | turns it on. The button is there for every stopped chat, also when a copy is in Leorna (`CanUpload`, `errInLeornaNow`). |
| **The copy made by a switch or Continue, and an existing chat a switch adds messages to** | **stopped too, with the same folders.** Its own lines all name one folder, so reading it would not show it. Without this the helper would upload the text from B through the copy. |
| A fork or branch made by the tool itself | its lines keep their own folders, so it is stopped by the same rule |

**Both computers' homes and Ubuntu:** each source looks up its own folder states, and `AnySource` for the rest, as `folderStates.state` does today. A folder used from Windows and from Ubuntu stays two folders with two switches (approved Q2 A).

**Before a switch asks,** it reads the chat to its end for the folders (from the saved position when there is one). Only then it knows which question is right, and no part goes out before the answer.

### Linked folders in Ubuntu, seen from Windows

Windows follows no Linux link below `\\wsl.localhost` (`evidence/1k5ntzu0vge/verifier-3/links.md`). `command.RealFolders` (1k5ntzu0vge) gives the real names in one call of about 0.15 s.

| What is a link | Background upload, "What uploads", Continue's list | `leorna switch` in Ubuntu | `leorna switch` and `leorna private` in a Windows terminal |
| --- | --- | --- | --- |
| nothing | no question to Ubuntu at all | the script asks `readlink` itself, no extra start | no question |
| `~/.claude` or `~/.codex` | works by the real name | works, real names passed by the script | works, one question |
| the home itself | works by the real name, notes of the hook too | works | works |
| only `projects` or `sessions` | S12 | S11 | S11; `private` as part 1 does it: cannot be read, so it asks |
| a link to a Windows drive | S12 | S11 | the same |
| a link that leads nowhere | nothing: no tool was used there | "No Claude Code chat …", as today | as today |
| Ubuntu does not answer | the last known real name; none known: as "could not be read", asked again next run | the sentence of approved D6 | the same |
| Ubuntu is stopped | **not started**, nothing opened, rows stay | cannot happen | the sentence of a stopped system |

**How often Ubuntu is asked:** only when `os.Lstat` shows a link at the home or at one of the two folders. The helper keeps the answer and asks again only when the link's own time changed, the real folder cannot be opened, or an hour passed. The running list of Windows is asked right before each question. The window asks once per listing, as 1k5ntzu0vge does.
**What he sees stays his spelling:** folders, resume commands and result lines keep the names he uses. Only opening and writing use the real name, as `usedHome` does for the import. Rows in `chats.db` have the real path; the source, the tool and the id stay the key, so nothing appears twice.
**Out of scope:** links at `projects` and `sessions` stay not followed; Leorna's hook is not put into a linked tool folder (a follow-up); `leorna private` in a Windows terminal keeps part 1's rule where a link cannot be followed.

### One message that is too long, or has a zero byte

Server: at most 1,048,576 bytes a message, no zero byte (`internal/knowledge/model.go`); otherwise 400 for the whole request. `fit` in `handoff/upload.go` only cuts to 1.5 MB of encoded text. `Runner` then rests the chat for 24 hours, again and again; `failed` in `chatupload/switch.go` says the server cannot be reached. **Measured again with a part of the chat already there** (`probes/run1.log`, real server program): 1,048,576 bytes goes whole. One byte more, two-byte letters 2 bytes over, or a zero byte: the helper's run says "rejected", the two older messages stay and nothing after them arrives, also not the short messages behind the long one; Continue says "the server rejected the chat"; Share says "too large to share without shortening a message", and with a zero byte "the server rejected the chat".

| Message, after secrets are removed | Upload, switch, Continue | Share |
| --- | --- | --- |
| 1,048,576 bytes | whole | whole |
| more | "…" and its end, 1,048,576 bytes with the mark, never half a letter; S8 after a switch or Continue | S9, nothing sent |
| zero bytes in it | left out, the rest whole, no sentence | the same |
| both | first the zero bytes, then the length | the same |

The other messages of the chat are whole and keep their numbers. The background upload says nothing (the count is right). A later switch back compares the shortened and cleaned form on both sides (`compare` in `chatupload/switch_back.go`, `sameMessage`), or every switch would make a new chat. "Copied all N messages" stays true for the number; S8 follows it. The mark and the cut must be the same function for upload and comparison.

### Text he took back, after Continue

**Proven with the real server program** (`c38197c`, upload paused, `probes/run1.log`): he continued a Codex chat, went back in it, wrote one new question and continued it again. The server then has "two again" and still "three, TAKEN BACK" with its answer. The probe calls `handoff.Send` as `HandOffChat` does; `HandOffChat` has no step after it that empties numbers, also not at `458afe9` (read). Since then `99d87f5` added `View.Emptied` (`chatupload/rewound.go`), called in `HandOffChat` after the copy and after `Copied`: it sends the chat as a switch does, which empties the numbers, and keeps its error to itself.
What is left to do: the same step before the copy is written. After the last message `handoff.Send` empties the numbers the chat no longer has (`sentNumbers.empty` in `chatupload/rewound.go`, with `codex.LongestList` and the note in the row's tail), asked before each request like the rest. `Send` cannot import `chatupload`, so the bridge passes the step in as a function through the context, as `handoff.MaySend` does, and the row gets the helper's note. A chat he did not go back in is still sent once. `theWindowAsksAndMarks` pins the order of the calls: change it with this. If emptying fails, Continue ends with an error and no copy is written, as a switch does; the next run or Continue empties again. Claude Code needs nothing: its list only grows, and messages taken back keep their number and are marked.

### The second count (the safety check)

**Why:** real Claude Code 2.1.310 saved a first answer above its question. The reader took it for taken back, the copy lacked it, and the terminal said "Copied all 42 messages" (`evidence/ctxsw-joined/combine-1/first-answer/`; cured in `7d55655`). The next surprise of that kind has to be told, not hidden.

**Missing = (a) + (b), numbers only, no text compared:**
- **(a) left out by the reader.** A message on the second way through the file that the reader's own way leaves out. Only messages the copy should have count: below the number the chat was sent up to.
- **(b) lost after the reader.** The copy's file is read back and has fewer messages than were handed to the writer. For a chat that was added to: fewer than the switched chat has.

**The second way, Claude Code** (new `toolconnector/claudecode/placed.go`; it shares with the reader only how a line is parsed and which text is a message). Every line names the line it follows. Take the last line he sent (typed, a command, or `/compact`), then the last line in the file that follows it, directly or through others. From there go from parent to parent to the start. A summary's line has no parent: go on at its `logicalParentUuid`. Lines a summary keeps (`preservedMessages`) stand below it: when they are first met above their summary, they do not count. A line that is there twice counts once. The reader (`trail`) goes the other way, from the top, and decides at each line he sent what was taken back; so one wrong decision shows. It runs in the same pass as `Rewound`: same bytes, no second read.
**The second way, Codex** (new `toolconnector/codex/placed.go`). Codex names no parents, but writes each message twice: once for the screen (`event_msg`, the only form Leorna reads) and once for its AI (`response_item`). Per turn, for his messages and for answers: more for the AI than on the screen means missing. For the AI count: every `assistant` message; a `user` message only with the mark `user.text` in `content_item_kinds` (Codex 0.165 and later), or without any mark outside a turn in a file Leorna began (`cli_version` 0.0.0). Everything else there is Codex's own (environment, AGENTS.md, notices).

**No false alarm.** The reason each line is left out:

| What | Why it stays quiet |
| --- | --- |
| Messages he took back | not on the way from the last line (Claude Code); in no part of the chat (Codex) |
| Hidden notices, summaries, tool steps, empty texts | no message for both ways |
| Helper threads | `isSidechain` lines are on no way; a Codex helper's file is never copied |
| The answer in which Codex writes its summary | stands for the AI only, before the `compacted` line of its turn: does not count (found in a real 0.179.0 file; a plain count would have said "1 message" there) |
| An answer he stopped | a turn with `turn_aborted` does not count missing answers |
| The chat grows meanwhile | Claude Code: both ways see the same bytes. Codex: a last turn without its end does not count, nor does the newest message until its screen form is there. Both: only up to the number that was sent |
| A shortened message, a removed secret | numbers are compared, not texts |
| A chat copied by Leorna, and copied back | its lines have parents, or both forms |
| A line whose parent is not in the file | the way ends there; what is above is not counted |

**Tried by the planner** with a prototype on `23a7ef1` (`planner-part2/tools/second-count/`, `probes/second-count.md`):
- Claude Code: 84 kept recordings of the real tool (60 different files; in 33 of the 84 something was taken back): today's reader, 0 alarms. The reader before `7d55655`: exactly the 2 files with the lost first answer, "1 message". Cut after its lines, as a chat that grows (5,536 cuts): 0 alarms, and with the old reader only those two files.
- Codex: 56 kept chats (0.22 to 0.179, and Leorna's copies): 0 alarms. With one message left out on purpose, each of 752 in turn: 658 noticed, 94 not. Cut after its lines (737 cuts): 0 alarms.
- Through the made-up chats of the tests of `chatupload`, `desktop` and `handoff` (short run): 17,798 reads, 0 alarms. In the readers' own tests 3 alarms in 20,465 reads, all from the case with two windows below, where it is right to speak.
- **One test turned red by the prototype,** `TestAListReadsEachRolloutFolderOnce`: the Codex count looked for the chat's parts again. The real one takes the parts the reader already has, and runs only for a copy, never for a list.
- **Not tried:** (b), reading the copy back and comparing, and the sentences. Tasks 27 and 28 prove them.
- Cost: Claude Code, 101 MB and 25,500 lines: 0.39 s with and without it. Codex, one more read: 0.30 s for 96 MB, so about 0.15 s for 50 MB. Reading a copy of 33 MB of text back: 0.13 to 0.33 s. All on the PC's own disk; through Windows' share to Ubuntu it is not measured yet: task 27 does it.

**Where it holds, and what it cannot see:**

| Place | (a) | (b) |
| --- | --- | --- |
| `leorna switch`, both directions, new copy or added; the usage-limit offer (the same switch) | yes | yes |
| Continue, also into Ubuntu (it runs `leorna switch`) | yes | yes |
| Import of a teammate's chat, in the app and in a terminal | **no:** this computer has only the server's list, not the teammate's file. A message their Leorna left out when sharing cannot be seen here | yes, against that list |
| Share, and the background upload | no: they write no copy on a computer | no |

- **Both tools:** a right number of messages in a wrong order or with a wrong text; a message the tool itself never saved.
- **Claude Code:** a message beside the way, as with two tool steps at the same time (the reader keeps it, the second way never meets it); anything above a line the file lacks.
- **Codex:** what stands in one form only (`!` commands, plans), his messages in a Codex older than 0.165, answers in a stopped or a summary turn, and a wrong joining of a chat's files: both counts read the same parts.
- **It is right to speak** when one chat was open in two windows and he went back in one of them: Claude Code shows the older messages again, the copy keeps the newer ones (`TestRewoundIsWhatThePersonTookBack`, "a parent that was taken back"). Changing what is copied there is not part of this.

**Privacy:** only a number leaves the count. It is not logged with a chat's name, not saved and not sent. The missing message is never fetched, shown or added, so a wrong second way can never bring back what he took back.

## Tasks

Each task: its test first, red for the right reason on the joined head, smallest change, focused tests, one commit `fix(1k5ntzu0vj1): …`. Paths are under `chatupload/` unless they say more. Every new read of a chat file wraps its error in `ReadFailed`, and `WSLRun` returns bytes and an error (`later-merges.md`).

**Lane 1, "what uploads" (builder 1)**

1. **The folder of each message.** `Folder` on `toolconnector.SessionEvent` (not sent, not in a copy), filled in `toolconnector/claudecode/tail.go` and `toolconnector/codex/tail.go` (and `parts.go`, for a chat in several files); `rules` one higher in both; the current folder is saved in `TailState`. A pack from the server has none. First step: ten minutes with the real Claude Code and Codex in a scratch home without network (`evidence/1k5ntzu0vgd/fixer-7/tools/` has the way): change folder with a command, resume from a second folder, and Claude Code's own worktree switch; write down which `cwd` each line gets. A shape that differs from "Where a message's folder comes from" → stop, tell the main session.
2. **`chat_folders`** in a new `left_folder.go`: the table, `seen`/`left`/`ok`, one function `chatFolder(settings, states, chat)` that gives the state all rules use. Its table of states is the test.
3. **All rules use it:** `scan` in `runner.go`, `standing` in `allowed.go`, `Status` in `status.go`, `Choose` in `view.go`, `folderList` and `listedChat` in `view_actions.go`, `chatState` and `notUploadedReason` in `view_rules.go`, `olderRows` in `view_older.go`, `holdPicks` and `freeFoundPick` in `pick_hold.go`. Find them again with `grep -n 'Decide(\|SwitchConsent(\|\.state(\|FolderOff'`: a place that is left out is the mistake to expect here.
4. **The stop itself:** `upload` in `runner.go` cuts what it read at the first message from a closed folder, saves `left` before it sends, and saves a position that is not past that message. Cut after 1k5ntzu0vgc's `look`, never before it: `look` compares the file with what went out, and a list cut too early looks like a chat that lost its end. AC18's test green.
5. **Turning on:** `UploadNow`, `CanUpload`, `AddOlderChat`, `allow`; S4 to S6 in `chat-upload.js`. AC19's test green.
6. **Copies:** `MarkCopy`, `saveFound`, `forgetMark` and `View.Copied` hand the folders over; the row of `AnySource` carries them for a copy not found yet.
7. **Long messages and zero bytes:** one function in `handoff/upload.go`, used by `contextEvents`, `fit` and, exported, by the comparison in `switch_back.go`; how many were cut comes back to the caller; the same limits in `handoff/handofftest/server.go`; the check in `handoff/share.go` with S9.
8. **The emptying as a function** `handoff.Send` can be given (`handoff/send.go`, `handoff/again.go`), made from what `View.Emptied` does today (`rewound.go`), with its error handed back.
9. **The right number and the last time** (rest of the first criterion; the note of a send and `Emptied` are there, build on them): `notePart` with the number the server confirmed whole, `noteUpload` after a Continue and a switch, `CanKeepPrivate`.
10. **Repair of old Continue uploads** (approved D2, the second criterion): new `sent_before.go`.
11. **Deleted chats** (approved D8, the seventh criterion): `discover.go`, `runner.go`, `view_actions.go`, `view_older.go`, `status.go`. After task 3, same functions.

27. **The second count** (AC28), the counting only: `toolconnector/claudecode/placed.go`, fed in `readFile` (`toolconnector/claudecode/chats.go`), its result from `Rewound` and as a mark on the events of `ReadChat`; `toolconnector/codex/placed.go`, with the parts the reader already found (`TestAListReadsEachRolloutFolderOnce` stays green); reading a copy back as a number; `handoff.Send` gives the caller the number missing. Its own tests: the table "No false alarm", the random chats of `early_answer_test.go` (what is in the chat is kept beside the file) and a run over the kept recordings, whole and cut after each line, when their folder is named, with the reader's old rule as a break. After task 1. Measure through the Windows share in a native test.

**Lane 2, "what he reads and where chats lie" (builder 2)**

12. **Pages** (approved D11, D12; the ninth and eleventh criteria): `integrations.js`, `login.js`, `tools.js`, `sync.js`, `app.js`, `navigation.js`, `index.html`, the one sentence in `team-handoff.js`, `README.md`.
13. **Only a real handoff counts** (approved D18, the seventeenth): `desktop/handoff.go`, `team-handoff.js`, `scripts/team-handoff-ui.test.cjs`. Look here at the false "took too long; check your connection" with 40 big chats (`handoffError`): a time limit that ran out while only files on this PC were read must not name the connection. If the sentence needs new words, ask with the measurement; no speed work.
14. **Remember the folder, explain the two rows** (approved D9, D10, the eighth): `desktop/handoff.go`, new `desktop/continue_folder.go`, `chat-upload.js` for the line under a row (lane 1 touches that file in task 5: this line is a commit of its own, joined last).
15. **Real tools' last lines** (approved task 2), then the unfinished answer (approved D4, the fourth): a small reader in each connector, `switch.go`.
16. **Ctrl+C and the true reason** (approved D5, D6, the fifth; the last lines of Q3 A): `answer` in `switch.go` no longer waits for Enter, for every question of the three commands; `place` with two sentences.
17. **No chat here** (approved D7, the sixth): `pick` in `switch.go`, `switch_locate.go`.
18. **The list and its words** (S1 to S3, S13 to S17; AC24 and AC27): `moreThanOne` and `number` in `terminal_pick.go`, the name in `switch_locate.go`, `private_here.go`.
19. **Linked folders, the reading side** (AC22): `WSLOptions` gets a way to ask for real names, with the memory of the last answer; `Homes` and its three users (`WSLSources`, `CheckFolder` and `search` in `window_wsl.go`); S12.
20. **Linked folders, the switch** (AC23): in `command/wsl.go` the block with `leorna_real` moves out of `if [ "$verb" = import ]`, plus the home's real name; `usedHome`, `linuxFile` and `keepPrivate` in `switch.go` and `private_share.go`; from a Windows terminal the question goes through `Options.WSLRun`. The script's marker line stays, so an old script is replaced.

**After both lanes are one branch (one builder, one after the other)**

21. **The switch and a stopped chat** (AC20): folders read before `consent`, S7, the copy and the added-to chat (`choose`, `mark`, `chooseAgain` in `switch_back.go`), offers.
22. **The app and a stopped chat** (AC21): `HandOffChat`, Share.
23. **S8 and S10 in the switch and in the app** (AC25), and task 8's function handed over in `HandOffChat` (AC26).
28. **What he reads of the second count** (AC28): S18 to S23 in `sayCopied` and `alreadyThere` (`switch.go`, `switch_back.go`: `added`, and where a chat has every message), `import.go`, `handoffResult` and `ImportHandoffTeamChat` (`desktop/handoff.go`). The count comes after the copy is written and before its line; its error only takes "all" away. The recorded words in the README and in the older tests stay.
24. **The first criterion's own test,** through the window, the helper and the switch.
25. **Small things without a criterion** (one commit each, below).
26. README, changelog lines, one picture per criterion. **First live run** (a fresh agent, before review 1): his real flow with long, several days old, summarized chats.

**The small things of task 25.** Already in the joined branch, nothing to do: the test servers' ports (`6114254`), `newE2E` when the server ends early, `WaitDelay` at every start of `wsl.exe`, R6-1 (`terminal_pick.go:281`), and the silent wrong pick after much that Leorna added (`880a13a`).

| What | Where |
| --- | --- |
| Test time at GitHub | `part1/fixer-2/ci-time.md`: ways 1, 2 and 6, then measure `make check` on 2 processors with an empty cache. Nothing in `.github/` |
| Two rows in "a chat no note names" (`aChatNoNoteNames`, `small_fixes_pick_unnoted_ac_test.go`), for AC12 and AC16 | a copy by Leorna, and a `/branch`, made before the earlier chat had any answer, then gone on with: the copied part holds only his words. The program is right (`part1/verifier-3/breaks/no-answer.txt`, 12 of 12); breaks `k-branch-answers-only` and `k-leorna-answers-only` must turn red |
| Enter right behind typed text | the helper in `real_tools_ac_test.go`, tried in `evidence/1k5ntzu0vgc/builder-2/tools/diag/enter_race_test.go`; places in `evidence/1k5ntzu0vgc/follow-ups.md` |
| `TestWSLScriptStartsNoToolOnAMalformedResult` with a strict umask | `os.Chmod` 0o644 after the write (1k5ntzu0vgd fixer 6) |
| New kinds of lines from 1k5ntzu0vgd's reader | their lines in `internal/chattest/chats.go`, a break each |
| Test gaps R6-2 to R6-5, R7-1 to R7-5, G1, G3, G5 to G7 | one row each, only where it costs no more than that (`evidence/ctxsw-test-gaps-ruling.md`) |
| Codex shows "2 warnings" at every copy | try `--model` and the level both ways with the real Codex; no change without his word, because the third criterion names `-c model=`: one picture, one question |

## Who builds what, and in which order

| | Files only this lane touches | Can start |
| --- | --- | --- |
| Lane 1 | all of `toolconnector/` but the small readers of task 15 (new files), `runner.go`, `store.go`, `decide.go`, `allowed.go`, `pick_hold.go`, `rewound.go`, all `view_*.go`, `status.go`, `discover.go`, `switch_sync.go`, `switch_back.go` (only the comparison), `handoff/` | see "can start now" |
| Lane 2 | `switch.go`, `switch_locate.go`, `terminal_pick.go`, `private_here.go`, `private_share.go`, `sources/`, `window_wsl.go`, `command/`, `toolhooks/`, `desktop/`, the page scripts except `chat-upload.js` | see "can start now" |

- Both lanes run side by side from the same commit, each in its own worktree. The two shared files are `chat-upload.js` (tasks 5 and 14, different functions) and `README.md` (task 26 only).
- Order in lane 1: 1, 27, 2, 3, 4, then 5 and 6; 7, 8, 9, 10 in any order; 11 last. In lane 2: 12, 13, 14 (the desktop files), then 15 to 18 (`switch.go`), then 19, 20.
- Tasks 21, 22, 23, 28 and 24 wait for both lanes, in this order: they change the same places in `switch.go`, `switch_back.go`, `import.go` and `desktop/handoff.go`. Task 25 can fill waiting time in either lane, except its rows in files of the other one.
- **Can start now, while the last test round of the joined branch still runs** (new files, or files a red round is not likely to change; each worktree starts at `23a7ef1` and merges the joined branch in when it moves): in lane 1 tasks 1, 27, 7 and 10 (its new file), in lane 2 tasks 12, 15 (the recordings and the small readers, not `switch.go`) and 19.
- **Wait until that round is green:** 2 to 6, 8, 9 and 11 (`store.go`, `runner.go`, `rewound.go`, the window's rows), 13 and 14 (`desktop/handoff.go`), 15's part in `switch.go`, 16 to 18 and 20 (the switch and its lists), and 25. After both lanes: 21, 22, 23, 28, 24, 26.
- One review, verifier and blind check for the whole part, on the joined result of both lanes.

**The app part of [taking back a share](https://app.clickup.com/t/1k5ntzu0xe6)** (its sixth criterion, and the words for shared chats in `leorna private`): **side by side with lane 1's readers and rules yes, with lane 2 no.** Both change `desktop/handoff.go`, `team-handoff.js`, `scripts/team-handoff-ui.test.cjs` (task 13) and `private_here.go` (task 18). `handoff/share.go` and `handoff/handofftest` are shared with task 7. Best: right after task 18, by builder 2, as commits of its own card.

## Breaks each test must catch

| Break | Must fail in the test of |
| --- | --- |
| Take only the chat's first folder; only Claude Code's; only his own messages (Q1 A); read `session_meta` of the later Codex file; send the first message from B; stop only this run; forget `left` after a restart, at going back, or at a send from the start; treat "not on" as open; send while the folder waits | the eighteenth |
| Bring the chat back when the folder is switched on, at a mode change, at "private off"; count it in status; hide "Upload now" when a copy is there; let the pick cover a third folder; keep `ok` after the folder is switched off again; leave one of the places of task 3 on the first folder (one break each) | the nineteenth |
| Ask after the first part went out; ask only from the first folder; let the yes turn the chat on; give the copy, or the chat added to, no folders; lose them when the helper finds the copy | the twentieth |
| The same two for Continue; let the click clear `left` | the twenty-first |
| Ask Ubuntu each run; without a link; never again; ask a stopped one; list a chat twice under both names; drop the other tool; swallow the refused link | the twenty-second |
| Real name in a printed line; write through the link; mark the copy private under the wrong name; one tool only; leave the `if` around the script's block | the twenty-third |
| The old heading; the old name; S3 with Enter as yes; S1 also without such a chat | the twenty-fourth |
| Limit one byte lower and higher; cut before the secrets are removed; cut half a letter; keep the beginning; Share cuts instead of refusing; compare uncut with cut; a refusal says "cannot be reached"; zero byte only at the start | the twenty-fifth |
| No emptying; emptying after a failed upload; the copy written although it failed; no note, so the next run empties for nothing; one number too few | the twenty-sixth |
| Each old sentence back in its place | the twenty-seventh |
| Put the reader's rule from before `7d55655` back: the recorded chat must say "1 message", not "all"; count the taken-back branch; start at the file's last line; do not go on above a summary; count the lines a summary keeps twice, or above it; count hidden notices; count a helper's lines; Codex: count the summary's answer, the stopped turn, the open last turn, the newest message with one form only, the environment text; look for the chat's parts a second time; only his messages, only answers; the writer leaves out the first, the last or a middle message and nobody says so; count messages above the number that was sent; stop the switch when one is missing or the count fails; "all" beside a missing message, in each of the five places; one for several; the text or the chat's name in a log | the twenty-eighth |

The breaks for the approved criteria are in the approved plan.

## Security and privacy

- The stop is decided before a request, from saved state, and asked again before each one (`handoff.Allowed`). When `chat_folders` cannot be read or written, nothing of the chat is sent (`errLocal`), never "no folder known".
- Folder names stay on this computer. They are in `chats.db` already for the first folder. No chat text is written to disk or to the log.
- Message folders are data from a file: compared, never opened. In the window they are set as text, as today.
- Real names from Ubuntu are checked by `RealFolders` (absolute, no line break) and only opened below that system's own share root.
- The message for a refused chat never repeats the server's own text.

## Risks

- **The biggest one: a place that still looks only at the first folder.** Task 3 lists them, each has its own break, and review 1 gets the list.
- Raising `rules` makes the helper read every chat once from its start and send it again. The server replaces by number. With many big chats that is some runs of work; the limits per run stay.
- An older Leorna on the same computer ignores `chat_folders` and would upload as today. After an update there is one helper, so only a downgrade meets it.
- 1k5ntzu0vgc adds to existing chats: a chat he used in both tools now stops in both. That is meant (the text from B is in both).
- **An alarm that is wrong is worse than none:** he would stop believing it. New versions of the tools can bring new lines. So the second count only speaks about lines it knows, and the live check runs it on long real chats.
- Reading a chat to its end before the question costs one read of the file. Measure it with a 176 MB made-up chat; over 3 seconds → tell the main session.
- Lane 2 changes `switch.go` in four tasks; do them one after the other.

## Size

28 tasks: 12 in lane 1, 9 in lane 2, 7 after both. The heavy ones are 2 to 4 (the stop), 13 (the lock), 19 and 20 (links) and 27 (the second count).

## Assumptions

- Not proven yet: how the real Claude Code writes `cwd` when the folder changes inside a session. No kept test chat shows it. Task 1 begins with it. For Codex it is proven with the real tool.
- "Switched-off folder" is the folder of the message exactly, as for a chat's first folder today. Sub-folders have their own switch.
- Continue and Share of a stopped chat ask nothing extra, because they ask nothing for a chat of a switched-off folder today.
- A cut long message is not mentioned in "What uploads".
- The other computer has its own list of folders and chats, as today: switching a folder off on the Mac says nothing to the PC.
- The safety check does what he chose (A); its exact words, S18 to S23, are the planner's around his example, and are shown to him with the plan.
- The safety check says a number at every switch of such a chat, not only the first time, and Leorna keeps no note of it.
- Share stays as it is: it writes no copy on a computer, and telling him there was not decided.
- When the second count fails, he reads no error: only "all" is left out.
- The server keeps its two limits. No control-plane change.

## Follow-ups, not in this part

R6-4 of 1k5ntzu0vgd and compressed Codex files (his decision of 2026-12-24); links at `projects`, `sessions` and to Windows drives; Leorna's hook in a linked tool folder; sign-in slow on an overloaded disk; the speed of the list with 40 big chats; what a clock that jumps does to the order of two notes (the tests are cured since `bb129c3`); the wait after a refused share request (`1k5ntzu0xe6/follow-ups.md`).

## Done means

All criteria above accepted on one reviewed head by `ac-check.sh` with this plan, each seen live; the tenth is live only. For AC28 also: 0 alarms on all kept recordings. Part 1's tests green on the same head. `make check` green, with its time on 2 processors written down.

## Receipts

`evidence/1k5ntzu0vj1/planner-part2/`: `tools/zz_pplan2_test.go.txt` (the probes), `tools/probe.sh` (how they ran), `probes/run1.log` (what they said). Real server program 249e35d with its three stores, made-up text, on `c38197c`. For the safety check: `tools/second-count/` (the prototype, never merged), `probes/second-count.md`, on `23a7ef1`.
