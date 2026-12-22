# Plan, part 1 of 1k5ntzu0vj1: a switch takes the right chat, opens it the right way, and an offer is not lost

(amended 2026-12-22) Part 1 was only the third criterion. It now also has AC12 to AC15, from the live run on Windows. **AC3 is approved (2026-12-21) and unchanged. AC12 to AC15 are approved (2026-12-22, "Yeah go": Q3 A, Q4 A, Q5 A) and unchanged. AC16, from the second live run, is approved too (2026-12-22, "go").**
The designs and criteria are word for word from `1k5ntzu0vj1-small-fixes.md`. That plan is the full one: read its "The Codex copy opens on another setting", "The live run on Windows", "The second live run on Windows", "Base, order and shared files", "Security and privacy" and "Risks". This file exists so that `ac-check.sh` can check part 1 alone.

**Real use:** Justin has two Codex tabs open in one folder on Windows and long chats of several days. He types `leorna switch claude` in a tab that was quiet for a while. He continues a chat in the app and pastes the line into PowerShell. He hits his limit and clicks the notification. In Codex he goes on with the model and level he always uses.

## Questions for Justin

**Answered on 2026-12-22: Q3 A, Q4 A, Q5 A.** No question is open for part 1. (Q6 in the full plan is about a page text of part 2.) (amended 2026-12-22)

**Q3. The sentence for a long chat.** Today: "The chat is long: you see all of it, and Claude Code works from …". That is not always true: Claude Code's classic screen draws only the newest 200 messages of any chat.
- ⭐ A: "The chat is long: the copy has all of it, and Claude Code works from the newest 348 messages and a summary."
- B: keep "you see all of it".

**Q4. The line to copy in the app on Windows.** Today it does not work in your PowerShell.
- ⭐ A: it says "Run this in PowerShell", and works there. PowerShell is what Windows Terminal opens by default.
- B: one longer line for PowerShell and Command Prompt. It is not proven yet, and it breaks on some folder names.

**Q5. Enter, when Leorna does not know which chat belongs to your tab.**
- ⭐ A: Enter picks nothing. You type the number. The list also shows chats that were quiet for a while.
- B: Enter keeps taking the newest chat. That can be the chat of your other tab.

## Design

**D3. Codex opens a new copy with his settings.** Leorna adds `-c model=<model> -c model_reasoning_effort=<level>` to `codex resume <id>`. The values come from the newest chat Codex itself wrote in the same Codex home (its last `turn_context`; not a Leorna copy, not a helper thread). None there → the top-level `model` and `model_reasoning_effort` in `config.toml`. None there either → no flags, as today. Each value must match `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`, or it is left out.
Used in all places that open or print the command: the switch, the script inside Ubuntu (one new result line `settings: <model> <level>`, checked by the script with the same pattern), Continue and Import in the app, and "Ready. Continue with:". For a new copy, and for a copy whose Codex turns have no level saved (below). (amended 2026-12-21)
Permissions are never read, written or passed.
Proven with real Codex 0.179.0: both flags together work, and the copy keeps model and level when it is opened again without flags. (amended 2026-12-21)
**A copy he already opened** has turns with no level saved. When Leorna opens such a chat again, its last `turn_context` names no level, so it gets the flags too. Only a chat whose last `turn_context` names a level keeps its own settings. (amended 2026-12-21)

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

## Acceptance criteria

**Justin's live rule: a criterion counts as proven only when it was also seen live.** Each "Live check" line must be done, with a picture.

- AC3 (proposed): Given Codex chats of his with model A and level xhigh, a newer Leorna copy and a newer helper thread, when a chat is switched to Codex, then Codex is started with `resume <id> -c model=A -c model_reasoning_effort=xhigh`, in this terminal, through the Ubuntu script, and in the command the app and "Ready. Continue with:" show. With no chat of his own the values come from `config.toml`; with none there, no flags are added. A value with a space, a quote, a `;` or 65 characters is left out, and one of 64 is used. The copy's file holds no `turn_context` and no permission. A switch to Claude Code gets no flags.
  - Test: `TestSmallFixesAC3CodexOpensTheCopyWithHisSettings` (`chatupload/small_fixes_settings_ac_test.go`)
  - Verify: the started command lines are compared whole; the script runs in a real `sh` with a stand-in `codex`.
  - Live check (agent): real Codex 0.179.0 with the AI stand-in: the request of a new chat and of a copy name the same model and level.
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

**The third criterion, live in his real Windows tools too.** Its approved live check uses a stand-in for the AI. Because of the live rule, part 1 also does this: in his real Codex on Windows, start a new test chat, then switch a test chat to Codex. Both screens show the same model and level.

Breaks each test must catch:

| Break | Must fail in the test of |
| --- | --- |
| Take the newest file, also a Leorna copy or helper thread; skip `config.toml`; pass values unchecked; limit 63 or 65; leave the flags out in the script, the app or the printed line (three breaks); write a `turn_context` | the third |
| Put the default back; leave the quiet chat out; list it only up to a day; remove the default also with the hook off; ask when there is only one chat; let `leorna private` keep the old way; use the Windows rule for Claude Code notes too (amended 2026-12-22) | the twelfth |
| The fixed order again; the bare name `claude`; `.exe` for the npm install; the short name when another program has it first; start a program from an unknown PATH folder; no doubled `'`; leave out the model and level (amended 2026-12-22) | the thirteenth |
| Used at the click; never given back; given back after a copy; given back after "no"; no renewal while he is asked; a second notification; the script ends with 0 (amended 2026-12-22) | the fourteenth |
| The old sentence for one of the two tools; the sentence also for a chat that fits (amended 2026-12-22) | the fifteenth |
| Use only the file's time; use only the time inside (a new copy sinks); fix the order but not the 10 minutes, or not "changed … ago"; leave out `leorna private`, Continue, "What uploads", the third criterion or the offer (five breaks); take the first line's time; accept a time in the future; do it for one tool only; open files through the Ubuntu share too (amended 2026-12-22) | the sixteenth |

One more test, beside the third criterion: a copy that was opened before and has no level saved gets the flags; one with a level saved gets none.

## Tasks, in this order

Each task: test first, red on the base for the right reason, smallest change, focused tests, one commit `fix(1k5ntzu0vj1): …`.

1. **The time of a chat** (D17), first, because the next two use it. Step 1, on Windows, 10 minutes: a scratch program keeps a scratch file open and adds lines, while a second one lists the folder. Is the listed size old? Yes → the size part of D17, with its own Windows test. No → leave it out and write that down. Step 2: new `toolconnector/internal/chat/changed.go` with a small public way in for `chatupload`; one call each in `switch_locate.go` (`files`), `codex/chats.go` and `claudecode/chats.go` (`Chats`), `view_actions.go` (`lastChange`), `limits/watch.go` (first look). Start with the ready test `evidence/1k5ntzu0vj1/planner/tools/file-time_test.go.txt`. (amended 2026-12-22)
2. **Model and level** (D3). New `toolconnector/codex/settings.go`: his newest own chat's model and level, then `config.toml`, with the pattern check. It uses `AllRolloutFiles` and does not change `codex/tail.go`. Then `chatupload/switch.go` (start line and "Ready" line), `chatupload/command/wsl.go` (the `settings:` line, checked again in the script), `desktop/handoff.go` (the command on the page).
3. **The right tab's chat** (D13). `chatupload/terminal_pick.go` collects the chats that may be this terminal's; `pick` in `switch.go` asks. Apart from task 1's one call, `switch_locate.go` stays as it is: noted chats are found with `ByID`. Start with the ready test `evidence/1k5ntzu0vj1/planner/tools/silent-pick_test.go.txt` (four of four cases red on `06d220f`, see `silent-pick.txt`). Approved tests that change: `terminal_pick_ac_test.go:292` and `:521`. `:641` and `switch_ac_test.go:549-631` have the hook off and must stay green unchanged.
4. **The command and the program on Windows** (D14), and **the long-chat sentence** (D16). `application/open_tool_windows.go`, `run_tool_windows.go`, a new `application/tool_command*.go`, `desktop/handoff.go`, `switch.go:465`, `:475`, `:480`, `:782`; tests `desktop/handoff_test.go:202`, `:239`, `:310` and `word_for_word_ac_test.go:558-576`.
5. **Offers** (D15). Read `evidence/1k5ntzu0vj1/notes-for-the-builder.md` first: two ways a call between Windows and Ubuntu fails. `limits/book.go`, `limits/start.go`, `switch_offer.go`, the end of `switchChat`, `command/wsl.go:63`; `limit_switch_ac_test.go:254` stays `used` after a copy.
6. README: the switch, `leorna private`, the command on Windows (`:747-749`), the offers. Focused tests, then `make check` behind the memory gate.
7. First live run before review 1, in his real Windows tools with test chats: the "Real use" line, before and after. The Codex scripts are in `evidence/1k5ntzu0vj1/planner/tools/`.

Line numbers are from `06d220f`, those of task 1 from `af6784a`; read each one again on the real base.

## Base and shared files

**Base:** the joined head `feat/ctxsw-joined`, once it is accepted, with the join tasks J1 to J4 in. Not today's `06d220f`. **Branch:** `feat/1k5ntzu0vj1-codex-settings`. **Evidence:** `evidence/1k5ntzu0vj1/part1/`. `main` is never merged in. Nothing is pushed or posted without Justin's word.

| Other work | Files it shares with part 1 | Rule |
| --- | --- | --- |
| J1, big Ubuntu share | none | – |
| J2, one name for a chat | `desktop/handoff.go` | must be in the base before task 4 |
| J3, README | `README.md` | must be in the base before task 6 |
| J4, hidden messages (in 1k5ntzu0v9x) | none | in the base |
| 1k5ntzu0vgd, being built now (`c9050ba`) | `switch.go` (`pick` and its lines), `desktop/handoff.go`, `switch_locate.go` and `codex/chats.go` (one call each from task 1), perhaps one line in `codex/tail.go` | **part 1 builds the sixteenth criterion.** The one that ends last takes the other in, keeps "no default", and runs the tests of both |
| 1k5ntzu0vgc | `switch.go` (`pick`, the names in the list, the end of `switchChat`) | after 1k5ntzu0vgd, the same rule |
| 1k5ntzu0vge | `switch.go`, `command/wsl.go`, `desktop/handoff.go` | after 1k5ntzu0vgc |

If the accepted head comes without J2 or J3, tasks 1 to 3 can start; the others wait.

**Done** when the six criteria are accepted on one reviewed head and each was seen live in his real Windows tools, with a picture.
