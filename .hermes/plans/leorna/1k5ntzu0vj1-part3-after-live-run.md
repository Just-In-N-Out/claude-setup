# Plan, part 3 of 1k5ntzu0vj1: three small fixes after the big live run

Written 2026-12-27 by a fresh planner. Plan only: nothing is built. Mini pipeline: one builder, one full review, fixes until clean, verifier, blind auditor.

**Base:** `4a2bbfb4e4a0c98086b98a58622427be555971d9`, branch `feat/1k5ntzu13x7-mac-joined`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`. The stories stack: never bring in main, never rebase. Client only: no server change, no API change, nothing under `.github/`.
**How far this is proven:** by reading the code, the tests and the live run's records. The PC was in use by the live run, so no test, build or probe ran. The builder's first step proves each cause with a red test.

**Real use:** Justin has two Codex tabs open in one project folder on Windows. He turned Leorna's hook on, but chose "Continue without trusting" in Codex. He thinks for a quarter of an hour, then types `leorna switch claude` in his tab. Later he makes a chat private, and he wonders who can read what he uploads.

## Questions for Justin

"go" approves the plan, the criteria, the amendments and every ⭐.

**Q1. A tab in which Leorna has noted no chat yet (Claude Code or Codex, hook on and working).** Today Leorna says "Leorna has no record of a … chat in this terminal. It looks at the newest chats of this folder." and takes the newest chat when no other changed in the last 10 minutes. So the same mix-up can happen, for chats that were already open when he turned the hook on. It ends as soon as each chat is opened again.
- ⭐ A: leave it. The line says so first, and the chat's name is shown. A list would come up in every new empty tab of a folder with several old chats.
- B: a list there too, like the one for Codex.

**Q2. `leorna private` in a Codex tab, while a Claude Code chat runs in another tab of the folder (Codex has not run the hook).** Today, when that Claude Code chat was used last, `leorna private` marks it, although Leorna knows it belongs to the other tab.
- ⭐ A: a chat that Leorna knows is another tab's does not count here. It then looks at the Codex chats: one is taken, several give the list.
- B: leave it.

**Q3. Deleting several chats of a folder at once in the app.** The approved sentence says "this chat", which is wrong for "Delete these 3 chats from Leorna?".
- ⭐ A: there it says: "If you shared one of these chats, your team still has that copy until you take the share back." With one chat it is the approved sentence.
- B: no such sentence when several chats are deleted.

## What was asked

1. **A list instead of the newest chat** when Leorna isn't sure which Codex chat is meant.
2. **One sentence on the page where he chooses what uploads** is not true and gets replaced.
3. **One sentence when he makes a chat private or deletes it**, in the app and in the terminal.
4. **A test that is red by chance** is repaired. No change to the program.

The two sentences, word for word as approved on 2026-12-27:

- **W1 (page):** "Your teammates can't read your chats unless you share them. The people who run your company's Leorna server can. If your company turns on AI summaries, an AI service gets the text too."
- **W2 (private, delete):** "If you shared this chat, your team still has that copy until you take the share back."
- **W3 (only with Q3 A):** "If you shared one of these chats, your team still has that copy until you take the share back."

## Causes

**1. The wrong tab's Codex chat** (live run step B6, `evidence/ctxsw-live-final/pics/partB/b06-took-other.png`)
- `chatupload/terminal_pick.go:317-319`: no Codex note in the notes file gives the state `whyNeverRan`.
- `terminal_pick.go:396`: only "settings unsure" and "notes unreadable" set `r.older`. This state does not.
- `switch_locate.go:314`: without `older` the search stops at the first chat that is quiet for more than 10 minutes, once it has one it could read. His own chat, quiet for longer, is never seen.
- `switch.go`, `pick`: one chat found means `return list[0]`, with no question. `terminal_pick.go:403` had already set "no default", but there is no list to ask about.
- `private_here.go:301-322` and `:371` (`newestTool`) keep only the newest Codex chat, so `leorna private` has the same fault.
- **Why it was built so:** 1k5ntzu0b0t AC4 (2026-12-19) asks for the folder's newest chat "after Codex never ran the hook". 1k5ntzu0vj1 part 1 AC12 (2026-12-22) asks for the list, "also when his own was quiet for 11 minutes or for a day". Its design D13 only thought of chats *with* a note. The newer criterion wins (approved 2026-12-27).

**2. The page** `cmd/leorna-client/frontend/dist/index.html:289`: "Only you can read your chats." stands only there (searched in the page files, scripts, Go code and README). The server's operators can read the store, and the server can have a chat model write summaries (`internal/knowledge/README.md` in the control plane).

**3. Private and delete** say nothing about shares. A share is an upload of its own with its own id, and `leorna private` does not know of it (README, "A share made before stays with the team").

**4. The test** `chatupload/switch_back_real_tools_ac_test.go`, `answerAboveItsQuestion`, the case `answer != "" && line.UUID != "" && !ended`: it drops every line after the answer. Claude Code 2.1.310 sometimes writes the answer before the notices it hangs on. Those are dropped too, so the answer's parent is missing from the file. Red 2 of 5; files in `evidence/ctxsw-final/real-tools/red-chat-files/`.

## Every state in which the hook is on and Leorna can't know

| State | Today | This part |
| --- | --- | --- |
| **Codex never ran the hook** (not trusted); Codex only, Claude Code has no such step | the line, then the newest chat, or a list of the last 10 minutes | **the list, however old the chats are (D19)** |
| No note of this terminal, both tools | the "no record" line, then as above | stays (Q1) |
| This terminal's last chat is of another folder | the "belongs to" line, then as above | stays: Leorna knows what ran here, and it was not a chat of this folder |
| Several Codex screens, or a Windows note that names no tab | a list with those chats, any age, no default | stays, already right |
| Notes, settings or a chat can't be read | a list, any age, no default | stays, already right |
| No terminal is known (an agent; on a Mac with its own line) | newest chat, or ids and exit 3 | stays (Justin, 2026-12-24). Codex "never ran" can't come up there, the notes aren't read |
| The hook is off, or Codex' hooks are off in `config.toml` | as before the hook existed | stays (D13: "With the hook off, nothing changes") |

`leorna switch`, `leorna private` and `leorna private off`, on Windows, in Ubuntu through the script (`--terminal`) and on a Mac, run through the same functions. A usage-limit offer and Continue in the app name the chat, so they never come here.

## Design

(The numbers go on from part 2.)

**D19. Codex never ran the hook: the folder's tab chats are the list.** Hook on, terminal known, no Codex note.
- **In the list:** the Codex chats of this folder changed in the last 10 minutes, as today; the folder's newest one, as today; **and** every older one that a tab made (maker `codex-tui` or `leorna`, by the existing `maker`). Newest first, at most 5 (`listMax`).
- An older chat made by `codex exec` or an editor is not added. It belongs to no terminal (Justin, 2026-12-22), and five scripted runs could push his own chat out.
- **One chat:** taken, with today's line. **Two or more:** the existing question: no default, Enter asks once more, the second Enter ends with "Nothing was sent." ("Nothing changed." for private), exit code 1. The heading is "More than one Codex chat of this folder could be the one you mean:" when one is older than 10 minutes, otherwise today's. With nobody to answer: the ids, exit code 3.
- The line above stays as it is and is true: "… Until then Leorna looks at the newest chats of this folder."
- **How:** a field of its own in `folderLocator` (for example `tabs bool` and `since time.Time`), set through `switchRun` in the `whyNeverRan` branch. Don't reuse `older`: it means "nobody could read it", also lists scripted chats, and changes the private rule for both tools.

**What a person sees:** in a folder with one open Codex chat and many old ones, each `leorna switch claude` shows up to 5 lines and he types a number, until he has trusted the hook once. The line above tells him how. A chat older than the fifth is taken with `--chat <id>`. A terminal's start time can't be used to shorten the list: a chat of last week that he just resumed and hasn't typed in would be left out, and the wrong one taken silently again.

**D20. `leorna private` in that state.**
- No chat of this terminal is known: D19's list for Codex. With Q2 A, a Claude Code chat that a note places in another terminal doesn't compete for "the newest".
- A Claude Code chat of this terminal is known: only Codex chats used after it was surely used here (`own.surely()`) matter. None: his own chat, as today. Exactly one: as today (it is taken with the line, or asked about when his own is open elsewhere too). Two or more: they join `rivals`, so the existing question comes with his own chat in it. Codex chats from before that moment are never listed.

**D21. The page** (W1): the sentence is replaced in place; the sentences around it stay. The README says the same.

**D22. W2 in the terminal.** One Go constant beside `lineFromNowOn`. It is a line of its own, printed once per command, right after the line that says what was done.

| Way | W2? |
| --- | --- |
| `leorna private` | yes, after "Marked private: …" and **before** the question about the copy, so it is there for y, no and Ctrl+C |
| `leorna private <tool> <id> on` | yes |
| `leorna delete <tool> <id>`: "chat deleted from Leorna; …" and "Leorna has no messages of this chat, …" | yes: the chat is private from then on |
| an id Leorna finds no chat for | no: there is no chat it could speak of |
| nothing chosen, Ctrl+C at the list, any failure before the mark | no: nothing happened |
| the mark is saved and only the delete fails | `leorna private`: yes. `leorna delete`: no, it says only why it failed |
| `leorna private off`, `… off` | no |

The sentence begins with "If you shared". So it is also true for a chat that was never in Leorna and for an imported copy. Leorna never knows for certain that a chat wasn't shared, so there is no case to leave out for that.

**D23. W2 in the app.** One constant in `chat-upload.js`; text only, never markup.
- **Delete from Leorna:** at the end of the existing question, so he reads it before he clicks Delete.
- **Delete them** (a folder): the same place. One chat: W2. Several: W3 (Q3).
- **Keep private:** in that chat's row, after it worked (`role="status"`). Not on the message line above the list: in a long list that is off the screen. It goes away with the next action in the list, and stays when the page renews itself every 30 seconds. A failure shows only today's error.
- **Allow upload, Upload now, Cancel:** nothing.

**D24. The repaired test.** `answerAboveItsQuestion` drops only the lines that descend from the answer (follow `parentUuid`), and fails when a `parentUuid` it leaves in the file has no line. A new plain test, `TestAnswerAboveItsQuestionKeepsWhatTheAnswerHangsOn`, runs it on two made-up chats: answer after its notices, and answer before them (the shape in `red-chat-files/`, with made-up words, never the real file).

## Acceptance criteria

Justin's rule: a criterion counts only when it was also seen live. Pictures show the result alone, with no banner.

- AC29 (approved in words 2026-12-27): Given Leorna's hook is on, Codex has never run it, and a folder has two Codex chats made in tabs, when he types `leorna switch claude` or `leorna private` in a terminal, then the line about the hook comes first and the list shows both, whether his own was quiet for 9 or 11 minutes or for a day. Enter picks nothing, a second Enter ends with exit code 1 and nothing is sent or marked; a number takes that chat. With nobody to answer both are named with their ids, exit code 3. One chat is taken as today. Of six the newest five are shown. An older chat made by `codex exec` is not added. With this terminal's own Claude Code chat known, `leorna private` takes it when no Codex chat was used after it, and asks with his own in the list when two were. A Claude Code chat noted in another terminal is not taken (Q2 A).
  - Test: `TestSmallFixesAC29CodexNeverRanTheHookShowsTheList` (`chatupload/small_fixes_never_ran_ac_test.go`)
  - Verify: whole printed lines, exit code, and what is marked or sent. Rows for the Windows note, Linux, and the Ubuntu script; both commands. Harness: `newUnsurePC`, `codexTab`, `says`, `untouched`, `madeByExec`.
  - Picture: `ac29-list.png`, the list in his tab after 11 quiet minutes.
  - Live check (agent): L1 below.
- AC30 (approved in words 2026-12-27): Given a person who has not chosen yet, when the card "Choose which chats upload to Leorna" is shown, then it says W1 word for word between "Secrets are removed first." and "Nothing uploads until you choose.", and "Only you can read your chats" stands nowhere in the app or the README.
  - Test: `small fixes: the card says who can read your chats` (`scripts/small-fixes-sharing-ui.test.cjs`)
  - Verify: the card's whole paragraph is compared; all page, script and Go files and the README are searched, as in `scripts/small-fixes-ui.test.cjs`.
  - Picture: `ac30-card.png`, the card at the app's normal window size, nothing cut off.
  - Live check (agent): L3.
- AC31 (approved in words 2026-12-27): Given a chat, when he makes it private or deletes it in the terminal in one of the ways marked "yes" in D22, then W2 stands word for word on its own line, once, and with `leorna private` before the question about the copy, also when he answers y or no or presses Ctrl+C there. In the ways marked "no" it does not stand.
  - Test: `TestSmallFixesAC31PrivateAndDeleteSayAShareStays` (`chatupload/small_fixes_share_line_ac_test.go`)
  - Verify: one row for each line of D22's table; whole output compared.
  - Picture: `ac31-terminal.png`, `leorna private` with the question, and `leorna delete`.
  - Live check (agent): L4.
- AC32 (approved in words 2026-12-27; the sentence for several chats: Q3): Given "What uploads", when he clicks "Delete from Leorna", then the question ends with W2 before anything is deleted; when he clicks "Delete them", it ends with W2 for one chat and W3 for two or more; when he clicks "Keep private" and it worked, W2 stands in that chat's row, also after the page renewed itself, and is gone after the next action. A failed Keep private, Allow upload, Upload now and Cancel show no such sentence.
  - Test: `small fixes: the app says that a share stays` (`scripts/small-fixes-sharing-ui.test.cjs`)
  - Verify: the page script with a stand-in bridge, as in `scripts/chat-upload-ui.test.cjs`; whole texts; 1, 2 and 3 chats.
  - Picture: `ac32-delete.png` (the question) and `ac32-private.png` (the row).
  - Live check (agent): L4.

Each named test must be red on the base for its own reason. So the new test files use no name that this part adds: they spell the sentences out.

### Deliberate breaks

Every one must turn its criterion's named test red.

| No. | Break | Criterion |
| --- | --- | --- |
| K1 | never-ran no longer widens the search (today's code) | 29 |
| K2 | it widens for `leorna switch` only | 29 |
| K3 | the list has 4 or 6 places | 29 |
| K4 | older `codex exec` chats are added | 29 |
| K5 | the maker `leorna` (a chat Leorna wrote for a tab) is left out | 29 |
| K6 | Enter takes the first | 29 |
| K7 | one chat alone is asked about | 29 |
| K8 | it widens with the hook off, or in the "no record" state | 29 |
| K9 | `since` is dropped: Codex chats from before his own chat are listed | 29 |
| K10 | with two later Codex chats his own Claude Code chat is missing from the list | 29 |
| K11 | another terminal's Claude Code chat competes again | 29 |
| K12 | the 10 minutes of the heading become 9 or 12 | 29 |
| K13 | the old sentence is back, or one of W1's three sentences is missing | 30 |
| K14 | W2 only after the question about the copy | 31 |
| K15 | W2 twice after "y" | 31 |
| K16 | W2 missing for each "yes" row of D22, one at a time | 31 |
| K17 | W2 also for `off`, for an unknown id, or after a failure | 31 |
| K18 | W3 for one chat, or W2 for two | 32 |
| K19 | the Keep private sentence also after a failure, or gone after the 30-second renewal | 32 |
| K20 | the sentence stays after the next action, or stands in another chat's row | 32 |

### Both sides of each number

| Number | Just inside | Just outside |
| --- | --- | --- |
| 10 minutes (which heading; both list both chats) | 9 min 30 s | 11 min 30 s, and 25 h |
| 5 lines | five chats, all shown | six, the oldest missing |
| one or several chats | 1: taken | 2: asked |
| Codex chats used after his own Claude Code chat | 0: his own; 1: as today | 2: asked |
| "after it was surely used here" | 1.2 s after | the same second |
| chats deleted at once in the app | 1: W2 | 2: W3 |

## Amendments of older criteria (for the same "go")

Old text → new text. The installed copies `evidence/<id>/plan-approved.md` get them as on 2026-12-27 (`evidence/ctxsw-final/amendments/`), each changed line ending with "(amended 2026-12-27, part 3)". Test names and ids stay.

| Where | Old | New |
| --- | --- | --- |
| 1k5ntzu0b0t, AC4, the sentence | "… or whose last noted chat belongs to another folder, or after Codex never ran the hook, then one plain line says which of these it is and the switch then behaves exactly as story 3 (newest chat of this folder, the short list, `--chat`)" | "… or whose last noted chat belongs to another folder, then one plain line says which of these it is and the switch then behaves exactly as story 3 (newest chat of this folder, the short list, `--chat`); after Codex never ran the hook, the line says that, and with more than one Codex chat of the folder the list of 1k5ntzu0vj1 AC29 follows" |
| 1k5ntzu0b0t, "Test of AC4", (c) | the "Codex has not run" line | the same, with one chat in the folder; several chats are AC29's test |
| 1k5ntzu0vj1 part 1, D13, first point | the list holds the last 10 minutes and "every chat of this folder whose note may belong to this terminal" | add: "When Codex never ran the hook there are no notes: then every Codex chat of this folder that a tab made (part 3, D19)." AC12's own sentence stays: it already asks for this |
| 1k5ntzu0b0u, the card's text (its line 81) | "Only you can read your chats." | W1 |
| 1k5ntzu0b0u, the delete questions (its line 367) | "… so it is not uploaded again." and "… They stay on this computer and become private." | each followed by W2, or W3 for several chats |
| 1k5ntzu0b0u, AC14, the sentence | "then the newest chat of that folder (the chat `leorna switch` would take) is marked private and no run sends it" | "then the chat `leorna switch` would take is marked private, after its list when Leorna is not sure, no run sends it, and W2 is said" |

No change of the sentence, only of printed lines in the test: 1k5ntzu0b0u AC6 and AC10; 1k5ntzu0jjv AC2; 1k5ntzu0vgd AC5; 1k5ntzu0vj1 AC12, AC16, AC24, AC27; 1k5ntzu13x7 AC4. 1k5ntzu13x7 AC5 stays true as written ("or may be this terminal's").

**Approved tests that change in more than the added line** (two; a third one is reported to the main session before it is touched):
1. `chatupload/small_fixes_pick_unnoted_ac_test.go`, "he always declines Codex's hooks, 3 tabs" (11, 12 and 13 minutes): today the first is taken, now the list of three. The row with 1 tab stays.
2. `chatupload/small_fixes_pick_unread_ac_test.go`, `nothingToAsk`, "no notes yet", the Codex case (2 hours and 40 minutes): now asks, so it moves to the rows that ask. The Claude Code case stays.

**These must stay green unchanged in what is chosen:** `terminalAC4`, `privateNewerChatTheNotesCannotPlace`, `oneToolHasNoNotes`, `TestAC6HookSwitchShowsTheRealStateAfterChangesElsewhere`.

**Tests that get the added line W2** (about 60 places, mostly through the constants `markedAs`, `marks`, `kept`, `marked`). In `chatupload/`: `commands_test.go`, `main_test.go`, `helper_threads_commands_ac_test.go`, `mac_no_terminal_test.go`, `mac_terminals_ac_test.go`, `continue_noted_test.go`, `private_here_test.go`, `choose_private_ac_test.go`, `private_id_off_test.go`, `private_midway_test.go`, `private_wsl_linux_test.go`, `rewound_codex_choice_ac_test.go`, `rewound_whole_test.go`, `rewound_pick_test.go`, `small_fixes_words_ac_test.go`, `small_fixes_time_ac_test.go`, the `small_fixes_pick_*` files. In `desktop/`: `private_midway_test.go`. The page's questions: `chatupload/choose_delete_ac_test.go:112, 260, 307` and `scripts/chat-upload-ui.test.cjs:166, 190`. The Mac files build only on a Mac: change them by reading, check with `GOOS=darwin go vet` where cgo allows it, and say in the report that they did not run.

## Tasks

Skills: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`. Read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. Test first in every task; commits `fix(1k5ntzu0vj1): …`, no AI attribution. Heavy runs under the memory cap.

1. **Repair the test** (D24). First the new plain test, red on the old helper; then the helper. The real-tools test five times in a row, all green. No other file.
2. **The list** (D19). The first rows for criterion 29, red on the base with "Switching the Codex chat" of the other tab; then `switch_locate.go` and `terminal_pick.go`. Then the two older rows named above.
3. **`leorna private`** (D20): `private_here.go`, `ownChat` and `newestTool`. Keep the doc comment of `ownChat` true.
4. **The terminal's sentence** (D22): the constant, `private_here.go`, `main.go`, then the older tests' lines.
5. **The app** (D21, D23): `index.html`, `chat-upload.js` (and its style file only if the row needs it), `scripts/small-fixes-sharing-ui.test.cjs`, the older page tests.
6. **README, docs and records:** "Which chat" (about line 1217), "Codex asks once" (about 1597: no longer "uses the folder's newest chats") and "When there is no chat of this terminal"; the card and who can read uploaded chats (about 905 and 1000); `leorna private`, the table "What stopping does" and the rows `private` and `delete` (W2).
7. **Gates and pictures:** `make check`, all page tests, `GOOS=windows go vet`, the breaks K1 to K20 with their results, one picture for each criterion. If `TestSmallFixesAC29…` needs a row in `scripts/big-tables.txt`, add it there.

Source files: `switch_locate.go`, `terminal_pick.go`, `private_here.go`, `main.go`, maybe `switch.go`; `index.html`, `chat-upload.js`; README. That is more than Mini's usual three, but it is counted here and most of it is one line each. Escalate to Full only if the choice of the chat needs another rule than D19 and D20.

## Which stories are judged again

Judged anew by verifier and blind auditor on the new head: this part (29 to 32), and of the older stories the criteria whose code or test changes:

| Story | Criteria | Why |
| --- | --- | --- |
| 1k5ntzu0b0t | 4 | sentence, code |
| 1k5ntzu0b0u | 1, 6, 10, 14 | the card (test unchanged); the two delete questions; `leorna private` |
| 1k5ntzu0vj1 part 1 | 12, 16 | code and two rows; one printed line |
| 1k5ntzu0vj1 part 2 | 5, 24, 27 | Ctrl+C at the delete question (code beside it); printed lines |
| 1k5ntzu0jjv | 2 | printed line |
| 1k5ntzu0vgd | 5 | printed line |
| 1k5ntzu13x7 | 4, 5 | printed line; same choosing code. Mac only: they can't run on this PC |

For all other criteria the code and the tests stay the same. Their tests run again in `make check` on the new head. **For the main session:** `ac-check.sh` binds a report to one head, so for those stories either the reports on `4a2bbfb` stand with a short chain note, or all are run again. The choice is not made here.

## What must be seen live again

On a new Windows build of the reviewed head. Everything else that was seen on `4a2bbfb` stays seen, if the diff touches only the files named above.

| Step | Do | Minutes |
| --- | --- | --- |
| L1 (B6) | PowerShell, two tabs in one folder, a Codex chat in each, "Continue without trusting". Tab 1 quiet for 11 minutes, write in tab 2. Tab 1: `leorna switch claude`, Enter twice, then his number. Then `leorna private`, his number, `leorna private off`. Then a folder with one chat: no question | 7, and 11 of waiting |
| L2 | the same list in two Ubuntu tabs, in the same waiting time | 3 |
| L3 (B0) | the card in the app with a made-up setup that has not chosen yet | 3 |
| L4 (B6, B9) | `leorna private` with a copy in Leorna (Enter), `leorna delete`; in the app Keep private, Delete, and "Delete them" with two chats. Only made-up chats | 6 |
| L5 | no screen: the repaired real-tools test, five times | not measured |

That is about 30 minutes at the screen, waiting included. Saving and restoring his settings before and after comes on top (`evidence/ctxsw-live-final/RUN.md`: 15 minutes before, 30 after), unless the setup of the running live run is still in place.

## Risks

- **Time.** In the never-ran state the search goes on until 5 chats of the folder are found, so it can read the first line of every Codex file. On the PC's own disk that is little. Through the Ubuntu share it was about 9 ms a file, so about 1.8 s for 195 files. The builder measures both and reports more than 2 seconds.
- **More questions than before** for somebody who never trusts the hook. That is what was approved; the line above the list says how to end it.
- **The wrong chat made private** would be worse than a question: hence K9 to K11.
- **W1 speaks of the company's server.** It stays true with and without AI summaries because of its "If".
- **Older servers:** taking back a share deletes the copy only on a server that has 1k5ntzu0xe6. On an older one the team can no longer import it, which W2 still describes fairly.

## Finds of the live run

`RESULTS.md` read again at the end, 2026-12-27: criterion 12 of part 1 is its only row marked "fault". Several rows are still open because the run was not finished. A later find is not in this plan.

## Not in this part

"from another folder, where upload is off" for a damaged Claude Code file stays a follow-up (`evidence/1k5ntzu0vgc/follow-ups.md`): rare, and it asks first.
