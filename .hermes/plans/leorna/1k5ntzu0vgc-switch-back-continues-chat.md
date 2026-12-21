# Switching back continues your own chat, and each chat has a clear name

Card 1k5ntzu0vgc · story · Sprint 13 · Full pipeline · repo `leorna-client` only · size **M to L**
Planned 2026-12-21. Code read at `d0266371f0e55a5b0b87474860375864b61dadf9`. The branch of 1k5ntzu0v9x was read at `6c49b76`; it is still being built.
Tested with real **Claude Code 2.1.354** and **Codex 0.179.0** in scratch homes, with a stand-in for the AI and made-up text.

**Real use: Justin has a Claude Code chat of several days (62 MB, summarized 13 times). He closes it, runs `leorna switch codex`, writes there, runs `leorna switch claude`, writes, and does the whole round three times. Each time he reads the chat from top to bottom. Once he forgets to close the Claude Code window. Then he opens "What uploads" and looks for his chat. An agent does this with a made-up chat of that size and shape.**

## Questions for Justin

"Go" takes the ⭐ answers and the criteria below.

**Q1. A chat that you started in Codex.** Codex keeps strict bookkeeping in its own chats. When I added simple lines to one, Codex could not open that chat at all any more. With lines in Codex's own internal shape it worked, but a Codex update can change that shape.
- ⭐ **A. Leorna never writes into a chat that Codex made.** The first time you come back you get one new Codex chat, and from then on it is always that one. Your first Codex chat stays as it was. So you get one extra chat, once.
- B. Write into it too. No extra chat, but after a Codex update a chat of yours might not open until it is repaired.

Chats that you started in Claude Code always continue in place, in both answers.

**Q2. You wrote in both tools after the switch.** Then each chat has messages the other one does not have.
- ⭐ **A. Leorna leaves your own chat alone and makes a new one with everything from the other tool.** It says so. Nothing is mixed.
- B. Add the other tool's messages at the end of your own chat. One chat, but it is no longer in the order you wrote it.

## Playback

You go from Claude Code to Codex and back. You should land in your own chat, with the new messages at the end. Today you get a third chat, and all of them have the same name. In your real window, seven switches made seven more chats.

## What happens today

| What | Where |
|---|---|
| Every switch writes a new file. An existing file is never added to | `toolconnector/claudecode/switched.go:34-48`, `toolconnector/codex/switched.go:40-56` |
| The new chat's id is made from its messages, so one new message gives another id and another chat | `claudecode/handoff.go:31-48`, `codex/inject.go:40-68` |
| The switch never looks for the chat a copy came from | `chatupload/switch.go:423-437` |
| The copy does say where it came from, in a hidden note: "Leorna handed over this conversation from claude-code session <id>." Nothing reads it | `claudecode/handoff.go:167`, `codex/inject.go:182` |
| The list shows the first message and the minutes only | `chatupload/switch.go:501-513`, `switch_locate.go:95-107` |
| "What uploads" shows the first message only | `chatupload/view_actions.go:361-374`, `:399-413` |
| Claude Code's own list shows "Handoff from codex: …" | `claudecode/handoff.go:185-189` |

Seen in real use: findings 8 and 9 of `evidence/ctxsw-real-use-2026-12-21/report.md`, finding 4 and "Copies" of `evidence/ctxsw-real-window-2026-12-21/report.md`.

## Is it safe to add to a chat file? What the real tools did

Receipts: `evidence/1k5ntzu0vgc/planner/claude-2.1.354-adding.txt`, `codex-0.179.0-adding.txt`, `add-in-wsl.txt`. The scripts are in `tools/` there.

| Case | Result |
|---|---|
| Claude Code chat, closed, lines added | **Works.** All messages on the screen in order, the AI gets them, the next message follows them, going back (Esc Esc) works. Old bytes unchanged |
| Claude Code chat, **open**, lines added, then he types | Nothing is lost from the file, but **the added messages are on no screen** |
| Codex chat that Leorna wrote, closed, lines added | **Works**, on the screen and for the AI |
| Codex chat that Codex made, simple lines | **The chat cannot be opened any more** |
| Codex chat that Codex made, **open**, lines in Codex's shape | **His own typed message disappeared from the screen** after a restart |

So: adding is safe only when the chat is closed, and never in a chat that Codex made.

**How Leorna knows a chat is open:**
- **Claude Code** does not keep the file open. It keeps a small record, `~/.claude/sessions/<pid>.json`, with the chat's id. The record goes away on `/exit`, stays after a crash, and follows `/clear`. So Leorna reads the record and checks that this program still runs, with the same start time.
- **Codex:** not the screen but Codex's background server holds the chat. It holds a lock, `~/.codex/thread-writer-locks/<id>.lock`, and lets go about **one minute** after you close Codex. Leorna takes the same lock while it writes. If you open the chat in that moment, Codex shows "This conversation is open in another app" and damages nothing.
- **Leorna cannot tell** (an older tool without these files, a program in a container): it counts as open, and Leorna does not write.

### The ways compared

| Way | Good | Bad |
|---|---|---|
| ⭐ **a. Add the new messages to the original** | It is your own chat. The AI still knows every tool step. No new file | Needs the checks below |
| b. New chat, and hide the older one | Never writes into your file | Not your chat: tool steps and pictures are gone. Leorna cannot hide a chat in Claude Code's own list |
| c. Open the original and give it the new part as one big message | Never writes into the file itself | One wall of text as if you typed it. Costs an AI turn. Codex messages look like yours |

## Design

**D1. Which chat belongs to which.** The hidden note is already in every copy, also in old ones. Leorna reads it. No new database, so it works after a restart, a new install, or when the files move to another PC.
- Going from chat S to tool T, Leorna looks at: the T chat that S's note names, and T chats whose note names S. Only in the same place (this PC, or the same Ubuntu) and the same folder.
- A note counts only in a file Leorna wrote: Claude Code first line `version: 0.0.0` and `isMeta`; Codex first line `originator: leorna` and `cli_version: 0.0.0`.
- To find Codex copies it reads the start of Codex files dated since the chat began, never the whole folder.

**D2. Compare, then decide.** Leorna compares the messages themselves, in order: role and text, after the secret check on both sides. This is the same list the copy would hold (1k5ntzu0v9x), without messages he took back.

| The T chat | What Leorna does |
|---|---|
| holds the start of S | adds the rest |
| holds all of S, or more | adds nothing and opens it |
| has something S does not have, and S too | leaves it, makes a new chat (Q2) |
| is gone, or made by Codex and needs new messages (Q1) | makes a new chat |

With several fits, the longest wins; if equal, the chat that is not a copy. So three or more switches always use the same two chats. A bad old copy (cut, or with hidden summaries) never fits, so it is never continued. A good old copy fits and is used.

**D3. Adding, only at the end.** All in one step, under Codex's lock where there is one:
1. The chat is closed. The file is exactly as long as when it was compared. Its last line is whole. It is no link.
2. Remember the hash of the old bytes. Write all new lines in one piece at the end. Never rewrite, never replace the file.
3. Check: the old bytes have the same hash and the end is what was written. If the disk was full, cut only Leorna's own bytes off again.

That is why no backup copy is needed: the old bytes are never touched, and it is checked each time. (A backup would be 62 MB per switch.)

**D4. The added lines.** The same line writers as a new copy.
- First one hidden line for the AI: "Leorna added the next 12 messages from codex session <id>. They continue this conversation. Tool steps are not included." The switch reads S's *first* note only, so this line never confuses D1.
- Claude Code: the first line hangs on the last chained line of the main chat. Typed lines carry `origin: {kind: human}`, like real ones. Without it, 1k5ntzu0v9x's reader hides a typed text that looks like a notice, and does not see it when he goes back in the added part.
- Codex: the simple lines, with `phase: final_answer`.
- When the new part is over 256 KiB of text, Leorna makes a new chat, where 1k5ntzu0v9x's split applies.

**D5. When it is open.** Leorna asks (D7) and checks again after Enter. For Codex it first waits up to 75 seconds by itself. Without a terminal it asks nothing and makes a new chat.

**D6. Ubuntu from Windows.** The Windows program cannot see Ubuntu's programs or locks. So the whole of D3 runs inside Ubuntu, as one small `sh` program through `wsl.exe`, the way the `leorna` command is installed today (`chatupload/command/wsl_windows.go:56-70`). Prototype: `tools/add-in-wsl.sh`; it gave the right answer in all 11 cases. On plain Linux, macOS and Windows it is Go code. On Windows, Leorna also opens a Codex chat for itself alone; that fails while Codex has it open.

**D7. What he reads.** Exact words, before the tool opens and again after it closes. "Claude Code" and "Codex" change places.

| Case | Line |
|---|---|
| Added, his own chat | `Added 12 new messages from Codex to your own Claude Code chat. Tool steps and pictures are not copied.` |
| Added, a chat Leorna made | `Added 12 new messages from Claude Code to the Codex chat you had before. Tool steps and pictures are not copied.` |
| Nothing new | `Your Claude Code chat already has every message. Nothing was added.` |
| Codex lets go slowly | `Codex is still closing this chat. This can take a minute.` |
| Still open | `This chat is still open in Claude Code. Close it there, then press Enter. Or type n for a new chat: ` |
| He typed n, or no terminal | `Your open Claude Code chat stays as it is. Leorna made a new one.` |
| Cannot tell | `Leorna could not check that your Claude Code chat is closed, so it left it as it is and made a new one.` |
| Both have new messages | `Both chats have new messages. Your Claude Code chat stays as it is. Leorna made a new one with everything from Codex.` |
| Could not add | `Leorna could not add to your Claude Code chat. Every line you had in it is still there. Leorna made a new one.` |
| New part too long | `The new part is too long to add. Your Claude Code chat stays as it is. Leorna made a new one.` |
| Made by Codex (Q1) | `Leorna does not write into a chat that Codex made. It made a new Codex chat, and uses that one from now on.` |
| The first chat is gone | `The Claude Code chat this one came from is not on this computer. Leorna made a new one.` |
| Private goes along | `Your Claude Code chat is private now too, because the Codex chat is.` |

After every "made a new one", the "Copied all …" line of 1k5ntzu0v9x follows.

**D8. Names.** From now on there is one chat per tool, so the list is mostly gone by itself. For the rest:
- **The `leorna switch` list:** `1) "Fix the login page", last: "now run the tests" (changed 1 minute ago)` and `2) "Fix the login page", last: "ok go on" (copy from Codex, changed 4 minutes ago)`. "last" is the last thing he typed, 40 characters at most. If two lines would still read the same, the last 4 characters of the chat's id are added.
- **What uploads:** the same name, "copy from Codex", and "last: …" when another row of the list has the same name.
- **No raw paste tags.** 1k5ntzu0v9x takes out the tags of the chat's own pastes. An old copy still holds the tags of the *first* chat, so names drop any `<pasted_content …>` tag.
- **Claude Code's own list:** a new copy is called `Fix the login page (from Codex)`, not "Handoff from codex: …". Your own chat keeps its name.
- **Codex's own list:** Codex makes the name. I tried to set one and Codex ignored it. It shows the first message.
- **Copies you already have** stay where they are. Leorna deletes and renames nothing. They now show "copy from …" and their last message.

**D9. Uploads.** Two chats on the server, one per tool, however often you switch. Your own chat goes on in the same server chat; only the new numbers are sent. One server chat for both tools would need a server change; left out. Choices: the private mark of S goes to the T chat **before** a line is added, because the helper could upload in between. If the mark cannot be saved, nothing is added. A mark is only ever set, never taken away, as today (`switch_sync.go:96-125`).

**Control plane: no change.** It sees new messages at the end of a chat it already has.

## Acceptance criteria (all proposed; the card has none)

Shared rules for the tests: expected lists and lines are written out in the test and compared whole and in order. Chat files are read as raw JSON lines, never with Leorna's reader. "Unchanged" is a before and after of every file in both tool homes. The chats hold tool steps, a hidden summary, a paste, a secret, and a typed text that looks like a notice.

- AC1 (proposed): Given a chat started in Claude Code, when he switches to Codex and back three times and writes two messages in each tool each time, then every way back opens his own chat's id and every way out opens the same Codex chat. The first bytes of both files stay as they were, the shown messages are all of them once and in order, and no other chat file exists. Given a chat started in Codex, the same holds, except that the first way back makes exactly one new Codex chat, the first Codex chat never changes, and later switches use the new one. A copy that Leorna made before this story, and that is whole, is continued too.
  - Test: `TestAC1SwitchingBackContinuesYourOwnChat` (`chatupload/switch_back_ac_test.go`). Three cases.
  - Verify: the test prints the ids, file lists and message lists per switch.
  - Live check (agent): the same round on the live server; compare both screens from top to bottom.
  - Mutants that must fail: always write a new chat; add to the newest chat of the folder instead of the right one; add everything again; leave out the last message; hang the added lines on the first line; read only S's own note, not the notes that name S; write into the chat Codex made; drop `origin`.
- AC2 (proposed): Given the chat to continue is open (a running Claude Code; Codex's lock is held), changed after it was compared, has a half-written last line, is a link, or cannot be checked, when he switches back, then no byte of it changes. When it is open he is asked; after closing it and Enter the messages are added; with `n`, or without a terminal, a new chat is made. A record left by a crash does not count as open. When the disk is full in the middle, the file is as before.
  - Test: `TestAC2AnOpenOrChangedChatIsNeverWritten` (`chatupload/switch_back_safe_ac_test.go`). Each case for both tools, through the Go code and through the `sh` program for Ubuntu.
  - Verify: the test prints the file's hash before and after each case.
  - Live check (agent): leave real Claude Code open, switch, take a picture of the question, close it, press Enter. The same with Codex.
  - Mutants: skip the open check for one tool; ignore the program's start time; count "cannot tell" as closed; skip the length check; skip the last-line check; leave a half-written part; take Codex's lock only after writing.
- AC3 (proposed): Given both chats have new messages, or he took back messages in his own chat that the other one still holds, or the first chat is gone, or the new part is one byte over 256 KiB, when he switches back, then he gets one new chat with everything from the other tool, and every older file is unchanged. A new part of exactly 256 KiB is added.
  - Test: `TestAC3WhenItDoesNotFitYouGetANewChat` (`chatupload/switch_back_ac_test.go`). One case per reason, for both target tools where it can happen.
  - Verify: the test prints the list of the new chat and the file comparison.
  - Live check (agent): write in both tools, switch, read both chats.
  - Mutants: add anyway when both moved on; compare only the number of messages; compare only the last message; limit one byte lower or higher; stop instead of making a new chat.
- AC4 (proposed): Given each case of the table in D7, when he switches, then the terminal shows exactly that line, with the right number and the right tool names, and no other new line. One new message reads "1 new message".
  - Test: `TestAC4TheTerminalSaysWhatHappenedToYourChat` (`chatupload/switch_back_words_ac_test.go`). Whole terminal text, one case per row, both tools where it can happen.
  - Verify: read the printed terminal texts.
  - Live check (agent): a picture before the tool opens and after it closes.
  - Mutants: total number instead of new messages; "your own" for a chat Leorna made; line printed after the tool started; two reasons swapped; no private line.
- AC5 (proposed): Given several chats with the same first message, one of them his own, one a copy, one an old copy whose first message is a paste with raw tags, and two that also end the same, when the `leorna switch` list or "What uploads" shows them, then no two lines are the same, each name has no tag in it, each copy says from which tool it is, and his own chat does not say it. A new copy is called `<first message> (from Codex)` in Claude Code's list.
  - Test: `TestAC5YouCanTellTheListedChatsApart` (`chatupload/chat_names_ac_test.go`). The whole list text, with and without a terminal; the whole answer of the What uploads view; the title line in the raw file.
  - Verify: the test prints both lists.
  - Live check (agent): a picture of the real terminal list and of the What uploads page in headless Chrome, with 11 chats as in the real-window report.
  - Mutants: no last message; no "copy from"; "copy from" on his own chat; no id for the two that end the same; tags kept; the old "Handoff from" title.
- AC6 (proposed): Given background upload is on, when he goes back and forth three times, then the server holds exactly two chats, each with its whole list once, and his own chat gets only the new numbers. Given he marked the Codex chat private and says yes to "this one time", then his own chat is private before a line is added, and no request ever holds the new text under his own chat's id. A chat he made private stays private.
  - Test: `TestAC6BackAndForthKeepsTwoChatsOnTheServer` (`chatupload/switch_back_upload_ac_test.go`). It reads every request, and runs one helper round between the mark and the adding.
  - Verify: the test prints the server's chats and the numbers sent.
  - Live check (agent): count the chats on the live server before and after three rounds.
  - Mutants: mark after adding; add although the mark was not saved; send the whole chat again; remove the private mark.
- AC7 (proposed): Given real Claude Code 2.1.354 and real Codex 0.179.0 and a chat with tool steps that Claude Code summarized, when it goes to Codex, back, to Codex and back, with two messages each time, then each screen, read from top to bottom, shows the same messages in the same order, with the new ones at the end, and the next request to the AI holds the added messages. When Codex was closed five seconds before, the switch waits and then adds.
  - Test: `TestAC7RealToolsShowOneContinuedChat` (`chatupload/switch_back_real_tools_ac_test.go`). It runs only with `LEORNA_REAL_TOOLS=1`: stand-in AI, scratch homes outside `/home/justin`, tmux. It reads screens and fails when a tool is missing.
  - Verify: run it with the switch set; keep all screen texts.
  - Live check (agent): the first live run does this on the live server.
  - Mutants: hang the added lines on the first line; add without waiting for Codex; add only the event lines in Codex, not the ones for the AI.
- AC8 (proposed) (live): Given the real Leorna program on Windows and a test chat in Ubuntu, when an agent runs `leorna switch codex`, writes, and runs `leorna switch claude` in the Ubuntu terminal, then the test chat continues with the new messages, the open question appears while its window is open, and What uploads shows two chats for it.
  - Test: agent-run steps in the real program, one picture per clause.
  - Verification: compare ids, sizes and hashes, never chat text. Only with Justin's OK for that run, with test chats made for it, never his own; backup before and restore after.

## Tasks, in build order

Failing test first, then the change, then the package's tests, then one commit `feat(1k5ntzu0vgc): …`. The criteria's tests must fail on the base, because the base always writes a new chat.

1. **The safe add** (`toolconnector/internal/chat/add.go`, one small file per system for the lock and the running program). Then the `sh` program (`chatupload/command/wsl_add.go`, `wsl_add_windows.go`), from `tools/add-in-wsl.sh`. Same table of cases for both. The new lines travel in the program's text, as in `installer` (`command/wsl.go`); 5 seconds is too short for a 62 MB file, so give this call 30.
2. **The note reader** (`origin.go` in both connectors): tool and chat id from a file Leorna wrote. Pin the sentence with the golden files, so nobody changes it by accident.
3. **The added lines** (`continue.go` in both connectors), sharing the line writers of `claudecode/handoff.go` and `codex/inject.go`. Also give new Claude Code copies `origin`, unless 1k5ntzu0v9x already did.
4. **Find and compare** (`chatupload/switch_back.go`): D1 and D2, with the list function of 1k5ntzu0v9x.
5. **The switch** (`chatupload/switch.go`, steps 8 to 10): private mark, open question, add, words. The result lines for the Ubuntu script stay the same.
6. **Names:** `switch_locate.go`, `switch.go` `pick`, `view_actions.go`, `cmd/leorna-client/frontend/dist/chat-upload.js` with its page test, and the title in `claudecode/handoff.go`.
7. **Older tests.** `TestSwitchTwiceWithNothingNewOpensTheSameCopy` and `TestAC3SwitchingBackCarriesWhatWasSaidInTheOtherTool` should pass unchanged. The three extra switches in 1k5ntzu0v9x's `TestAC2ALongSummarizedChatIsCopiedWhole` now go into the same two chats: same messages, but check what it says about the marker. Name every changed assertion in the commit.
8. **Real-tools test,** from `tools/`. Read each script first.
9. **README:** "Switch a chat from the terminal" (near line 999) says that a switch back continues the chat. Then full gates, and stop at `ready-for-review`.

**First step after the build, before review 1: the first live run.** A fresh agent follows the "Real use" line on the live server and writes `evidence/1k5ntzu0vgc/live-first/report.md`. A fixer gets the findings before review 1.

**Size:** about 750 lines of code and 1,400 lines of tests, in about 18 files.

## Base, order and shared files

- **Order: 1k5ntzu0v9x → 1k5ntzu0vgd → this card → 1k5ntzu0vge.** 1k5ntzu0v99 can come in at any point before this card. `main` is never merged in.
- **The build starts on the accepted head of 1k5ntzu0vgd,** branch `feat/1k5ntzu0vgc-switch-back-continues-chat`.
- **Can start now, from `d026637`:** tasks 1 and 2. They are new files only.
- **Must wait for 1k5ntzu0v9x:** tasks 3 to 9. The comparison needs its reader; with today's reader almost no real chat would fit.
- **Must it wait for 1k5ntzu0vgd?** Its plan says yes, because this card must write into the newest file of a Codex chat. I checked: with Q1 A that never happens. Only chats Codex made can have a second file, and Leorna does not write into those. (Its run showed that Codex refuses to go back in a chat Leorna wrote.) So nothing breaks without it. I still put it after, because both change the same switch files and because its reader gives the right list for a Codex chat that went back. If Q1 becomes B, it must wait.

| Card | Shared files |
|---|---|
| 1k5ntzu0v9x | `chatupload/switch.go`, `switch_locate.go`, `view_actions.go`, `claudecode/handoff.go`, `codex/inject.go` |
| 1k5ntzu0vgd | `chatupload/switch.go`, `switch_locate.go`; it changes `codex/tail.go`, which this card only calls |
| 1k5ntzu0v99 | none in the switch. Its Continue in Ubuntu runs `leorna switch`, so it gets this for free. Its window list may show the "copy from" word later |
| 1k5ntzu0vge | `chatupload/switch.go` (one new `case`), perhaps `command/` |

**For the builder of 1k5ntzu0v9x, now:** give the typed lines of a new Claude Code copy `origin: {kind: human}`. From its code at `6c49b76`: without it, a text he typed in Codex that starts like a notice is hidden after the next switch. Its rule for messages he took back also needs that mark, so going back inside a copy would not be seen.

## Security and privacy

- Leorna now writes into a chat the user made. Guards: only at the end, only when closed, only a chat that a note names, only when the messages fit, hash checked after.
- Chat ids from a note are checked for shape before a path is made, and are looked up only among the listed chats of the same tool home. A note cannot point outside it.
- No new text leaves the PC. The added text came back from the server with its secrets already removed.
- Private goes along before the first line is written.
- In the Ubuntu program, paths are quoted as in the installer, and the new lines cannot end the program's text: each one starts with `{`.
- Evidence holds made-up text only.

## Windows and WSL

- Justin's own way is the Windows program writing into Ubuntu. Only the last criterion proves it for real; the `sh` program itself is tested on Linux.
- Reading the starts of his 195 Codex files through the WSL share may cost 1 to 2 seconds (estimate). His switches took 9 to 35 seconds on a busy PC. Measure it in the first live run.
- That Codex uses the same kind of lock on Windows itself is not proven. That is why Leorna also opens the file for itself alone there.

## Risks

- **Undocumented files.** A tool update can move the record or the lock. Then Leorna "cannot tell" and makes a new chat, as today. If only the record's fields change, an open Claude Code chat could look closed; then the added messages are not on the screen, but nothing he wrote is lost (run).
- **A very full Claude Code chat** plus up to 256 KiB of new text (about 65,000 tokens) may be too much for the AI at once. I expect Claude Code to summarize by itself, but did not run it. The first live run checks it with the long chat.
- **A power cut in the middle of the write** can leave a half line at the end. The next switch sees it and does not write; Claude Code could still add its next line to that half one.
- **Undo of files:** Claude Code cannot undo file changes that Codex made. It says "No code restore" there.

## Assumptions

- The hidden line of D4 was not in my runs. Copies already start with such a line.
- Two tools in the same second (he opens the chat between the check and the write) is not guarded for Claude Code. The run with an open window shows the worst that happens.
- I did not run the sentence reader or any Go code; no build was allowed on this PC today.

## Left out, and follow-ups

- One server chat for both tools (server change).
- Deleted chats that stay as "Untitled chat" in What uploads: its own small fix.
- Chats from Share and Import: their note names a teammate's chat, which is not on this PC. They switch as any other chat.
- The "copy from" word in Continue and Share.
- Hiding or deleting old copies.
- Tool steps and pictures in the added part.

## Done means

- Criteria 1 to 7 pass on the reviewed head and fail on the base, each with a picture. The eighth is run with Justin's OK, or named as owed.
- The first live run is done, and its findings are fixed or listed.
- Full gates are green. No push, no PR and no ClickUp post without Justin's word.
