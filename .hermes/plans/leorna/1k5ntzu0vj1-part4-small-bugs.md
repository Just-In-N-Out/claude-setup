# Plan, part 4 of 1k5ntzu0vj1: the rest of the known small bugs

Written 2026-12-28 by a fresh planner. Plan only: nothing is built. Mini pipeline: one builder, a first live run, one full review, fixes until clean, verifier, blind auditor.

**Base:** `893049328d96e048e0b452be4d9fe147ed6aa3ae`, branch `feat/1k5ntzu13x7-mac-joined`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (program code as at `503f4d3`; two commits of the CTO's guide on top). Never bring in main, never rebase. Client only: no server change, no API change, nothing under `.github/`. Never `sync.sh`.

**How far this is proven:** every bug below was seen on the base with a probe, or read where a probe can't show it (named there). Every cure was tried in a throwaway copy. Probes, logs and the tried cures: `evidence/1k5ntzu0vj1/part4/planner/` (`probes/prototype.patch` is a sketch, not the code to commit; what turned red with it: `logs/suites.txt`). Not tried: anything on Windows itself, and the tests that need a real server.

**Real use:** Justin runs Claude Code in one tab and Codex in another, in the same folder, and never trusted Leorna's hook in Codex. He types `leorna private` for his Claude Code chat. Another day he pauses uploads and expects that nothing about his chats goes out. Later a very long chat won't switch, and Leorna should say why.

## Questions for Justin

"go" approves the plan, the criteria, the sentences, the amendments and every ⭐.

**Q1. Private chats and old copies.** When uploads are on, Leorna still asks the server about one kind of private chat: one that has a copy on this PC which Leorna itself made through the server. So the server saw that chat before. Leorna asks to be able to tell you: "a copy is still in Leorna", with a Delete button. Only the chat's id goes out, no text.
- ⭐ A: keep asking, but only while uploads are on, never while paused, switched off or before you chose.
- B: never ask about a private chat. Then an old copy of it can stay in Leorna and nothing tells you.

**Q2. The live run on Windows.** Your cloud test server is gone, so the run uses a Leorna server on this PC. The Windows app only accepts a secure address (https). Windows must therefore trust one made-up certificate, for one made-up name, for the length of the run. Windows asks once, and you click Yes. It is taken out at the end.
- ⭐ A: yes, do that.
- B: a new cloud test server instead. That needs your sign-in and costs money.

## What was asked

His words, 2026-12-28, after the list of small bugs: "Okay, can you spin up an agent to continue doing the rest of it". What he was told about the first one, and wants: "Leorna shows both chats and you pick the right one. Pressing Enter picks nothing."

| No. | Bug | Result of the check | Criterion |
| --- | --- | --- | --- |
| 1 | `leorna private` takes the one later Codex chat (R1-1) | true, cured here | 33 |
| 2 | The background round sends chat ids while paused, off or not chosen | true, cured here | 35 |
| 3a | A script's chat or another tab's chat is marked without a question (R1-4) | true, cured here | 34 |
| 3b | An older Codex version's chat is missing from the list (R1-2) | true, cured here | 36 |
| 3c | `leorna private` reads every Codex file once too often (R1-3) | true, cured here | 37 |
| 3d | "could not be kept private" although it is (R1-7) | true, cured here | 44 |
| 3e | One gap in a test (R1-8) | true, one row more; no change to the program | task 2 |
| 4 | Notifications come from "Leorna.Client" | true, cured here | 38 |
| 5 | An Ubuntu offer window asks for Enter twice | true, cured here | 39 |
| 6 | Two shares with one title look alike | true; the server sends the date | 40 |
| 7 | Chats over 16 MB: wrong promise, wrong reason | true, cured here | 41 |
| 8 | An old server is called "turned off" | true, in three places | 42 |
| 9 | "1 new messages" | true, and "1 chats found" | 43 |

## Causes

**1. One later Codex chat is taken (R1-1).** `chatupload/private_here.go:376` asks only from two later chats on (`len(later) > 1`). With one, the code below it lets the newest chat win. Built as approved in part 3 (D20, "exactly one: as today").

**2. The background round** (`chatupload/runner.go`, `cycle`). `forgetHelperThreads` (`:251`) and `noteSentBefore` (`:259`) run before the server's rule is read and before the check for pause, company switch and nothing chosen (`:270`).

What goes out in one round, by probe (`logs/round-base.log`, `logs/round-cure.log`):

| State | Base | With the cure |
| --- | --- | --- |
| uploads on | delete of 1 helper thread, 3 questions with a chat id, the rule | the same, the rule first |
| paused | the same 5 | the rule only |
| the company's switch is off | the same 5 | the rule only |
| nothing chosen yet | the same 5 | the rule only |

- **Why it stands there:** two promises. 1k5ntzu0jjv: a helper thread an older Leorna uploaded is deleted (its design D6: "at the start of a cycle, after sign-in and the back-off check"). 1k5ntzu0vj1 part 1, criterion 2: a chat an older Leorna sent is shown as being in Leorna, so that he can delete it. Neither promise needs it while uploads are off. Both hold at the first round with uploads on.
- **Is an id of a private chat sent that Leorna never sent?** No, by reading. `noteSentBefore` asks only about chats that a copy names, and such a copy is written only after the chat went through the server (`chatupload/switch.go:937`, `:939`). An import carries a made-up id (`handoff/share.go:179`). One exception stays: with a second company on the same PC, its server can be asked about an id that only the first one knows.

**3a. (R1-4)** `private_here.go:356`: in the never-ran state another tab's Claude Code chat is passed over as soon as the folder has any Codex chat, also when `codex exec` made it. The reviewer's smaller cure (pass over only when a Codex chat is of a tab) then marks the other tab's chat instead: tried, it only swaps one wrong chat for the other. So it asks.
**3b. (R1-2)** `chatupload/switch_locate.go:473`, `ofATab`: knows the makers `codex-tui` and `leorna`. Older Codex versions wrote `codex_cli_rs` for a tab, and a resumed chat keeps it.
**3c. (R1-3)** `switch_locate.go:412`: when nothing is found, `elsewhere` reads the files again to name three other folders. `leorna private` throws those names away. Counted by the kernel: 40 chats of two other folders are opened 120 times; with the cure 80 times (`logs/reads-base.log`, `logs/reads-cure.log`).
**3d. (R1-7)** `chat-upload.js`, `chatAction` and `uploadNow`: one catch for two steps, so a failed reading of the list gets the words for a failed action.

**4. The sender.** `chatupload/limits/links.go:12`: the program names itself to Windows as `Leorna.Client`, with the shown name "Leorna" in the registry. Windows showed "Leorna.Client" in the final live run and "Leorna" in an earlier one with the same code (`evidence/ctxsw-live-final/pics/partB/b10-notice.png`, `evidence/ctxsw-live-joined/pics/21-usage-limit-notification.png`). **Why Windows changes is not proven.** The cure doesn't depend on it: the id itself becomes "Leorna", so both show the same.

**5. Enter twice.** The Ubuntu window's own command waits for Enter after a failure (`chatupload/limits/console.go:41`), and so does the program inside it (`chatupload/switch_offer.go:33`). The shell's wait must stay: it is the only one when the program never started. By a probe with a real shell it also holds the window after Ctrl+C.

**6. Shares.** `cmd/leorna-client/frontend/dist/team-handoff.js`, `renderChats`: title, person and tool only. `createdAt` is already in the answer, required in the API file, and passed on by `desktop/handoff.go:711`.

**7. 16 or 32 MB.** The server reads at most 16 MiB for one chat, counted in its answer, not in text (`leorna-control-plane` at `b712447`, `internal/knowledge/clickhouse/store.go:113`). Above that it answers 503, which the client calls a bad connection. The client's own limit is 32 MiB of text (`toolconnector/errors.go:99`). Measured before (`evidence/ctxsw-live-final/limit-16mb.md`): an answer of 14,724,290 bytes goes through, one of 17,196,765 doesn't. Line breaks, quotes, tabs and slashes count double there.

**8. Old server.** `chatupload/switch.go:637` and `failed()`, and `chatupload/view_upload.go:68` and `:115`, treat "this server has no such rule" like "the company switched it off". So does the button's hint in `chat-upload.js:150`. The status line in the app is already right.

**9. One.** `switch.go:692` and `chatupload/status.go:87`. All other counted lines were read: they have a form for one.

## Design

(The numbers go on from part 3.)

**D25. One later Codex chat asks too.** In `ownChat`, `len(later) > 0`. The list is the one part 3 built: his own chat and the later one, newest first, no default, a second Enter ends it with "Nothing changed.", exit code 1; with nobody to answer the ids, exit code 3. Replaces "Exactly one: as today" of D20.
- No later Codex chat: his own chat, as today, no question.
- A chat used in the same second in which his own was noted is not "later", as today.
- **Codex's or Claude Code's hooks switched off in their own settings:** stays as it is (see "Not in this part").

**D26. Neither chat is this tab's: ask.** Codex never ran the hook, no chat of this tab is known, all found Codex chats are scripts', and the newest Claude Code chat belongs to another tab: the list has both, no default. As soon as one of the Codex chats was made in a tab, D20 holds: the other tab's Claude Code chat isn't in the list.

**D27. The round looks before it acts.** Both clean-up steps move behind the check, right before the search for chats. The comment "no chat file is even listed" is then true. Order in a round: sign-in, back-off, the rule, pause/off/not chosen, clean-up, chats.
- **What it costs:** while uploads are off, an old helper thread's copy stays in Leorna, and "What uploads" doesn't yet show chats an older Leorna sent. Both come right at the first round with uploads on.

**D28. Older Codex versions.** `codex_cli_rs` counts as a tab's chat in `Locate`'s list only, not in `madeInATab` (which decides for chats that have notes).

**D29. No second reading.** With `after` set, `Locate` ends without `elsewhere`.

**D30. The name "Leorna".** `AUMID = "Leorna"`. `Install` and `Remove` also delete the old entry `HKCU\Software\Classes\AppUserModelId\Leorna.Client`, and only for the real name, so a test's made-up name never touches it.
- **PCs that have the old entry:** the next start of the app or the helper writes the new one and deletes the old one. A notification already on the screen keeps the old name; its buttons work, because the link `leorna-offer` stays. Windows may keep its own switch for the old sender in its settings list; it does nothing. Somebody who had silenced "Leorna.Client" there gets notifications again. No released version has this feature, so only test PCs are concerned.

**D31. One Enter.** The program doesn't wait when it runs for an Ubuntu window (`r.request.wsl.given`); the shell does. On Windows nothing changes.

**D32. The date of a share.** Behind the tool: `, shared ` and the date in the PC's own form, as the app shows dates elsewhere (`when()` in `handoff.js`). No date, or one that can't be read: nothing is added.

**D33. 16 MB, counted as the server counts.** `TooLong` counts the answer: for each message 168 bytes and its text of at most 1 MiB (longer ones are cut before sending), one more byte for each quote, backslash, slash, line break, tab, return, backspace and form feed, five more for each other control character. More than 16 MiB (16,777,216) is too long.
- **Never too strict:** 168 is the least the server was seen to need around a message, so a chat it would give back is never refused.
- **A small gap stays:** up to 212 bytes around a message were seen. A chat of 1,200 messages that is less than about 50 KB under the limit still gets the old words.
- It holds for `leorna switch`, the usage-limit offer, Continue and Share, because all go through `TooLong`. Nothing is sent before it. An import isn't touched.
- The quick way out for small files becomes half the limit, because text can double.
- If the server's limit is raised one day, this constant goes up with it. That is question 6 to the CTO.
- `handoff/share.go:54` keeps its own 32 MiB: it can't be reached any more.

**D34. An old server is named as such**, in the three places. The exit codes stay.

**D35. After something that worked, a failed list says only that.** For Upload now, Keep private, Allow upload and Delete. A failed action keeps today's words.

## The new sentences, word for word

| Where | Old | New |
| --- | --- | --- |
| Notification, sender | Leorna.Client | Leorna |
| "Shared chat" list | Login page — Owner (claude-code) | Login page — Owner (claude-code), shared 12/27/2026, 9:05:00 AM |
| Terminal, chat too long | This chat has more than 32 MiB of message text, and Leorna cannot copy such a chat. Nothing was copied. | This chat is too long: Leorna's server gives back at most 16 MB of one chat. Nothing was copied. |
| App, chat too long | the chat has more than 32 MiB of message text | the chat is too long: Leorna's server gives back at most 16 MB of one chat |
| Terminal, old server | Your company turned chat upload off, so chats cannot be switched through Leorna. | Your company's Leorna server is too old for chat upload, so chats cannot be switched through Leorna. |
| App, Upload now, old server | Your company turned chat upload off. Nothing uploads. | Your company's Leorna server is too old for chat upload. Nothing uploads. |
| App, the button's hint, old server | Your company turned chat upload off. | Your company's Leorna server is too old for chat upload. |
| Terminal, one message | … sent 1 new messages. | … sent 1 new message. |
| Terminal, status, one chat | 1 chats found | 1 chat found |
| App, the list can't be read again | The chat could not be kept private. … (and the like) | Done, but the list could not be read again. Click Refresh. |

No new sentence for bugs 1, 2, 3a, 3b, 3c and 5.

## Acceptance criteria

Justin's rule: a criterion counts only when it was also seen live. Pictures show the result alone, with no banner. Each named test must be red on the base for its own reason, so its file uses no name this part adds and spells the sentences out.

- AC33 (proposed): Given Codex never ran Leorna's hook and this terminal's own Claude Code chat is known, when exactly one Codex chat of the folder was used after it and he types `leorna private`, then the line about the hook comes first and the list shows both chats, newest first, whether the Codex chat was made in a tab or by a script. Enter picks nothing, a second Enter ends with exit code 1 and marks nothing; a number marks that chat. With nobody to answer both are named with their ids, exit code 3. When no Codex chat was used after it, his own chat is marked with no question.
  - Test: `TestSmallFixesAC33PrivateAsksAboutOneLaterCodexChat` (`chatupload/small_fixes_private_asks_ac_test.go`)
  - Verify: whole printed lines, exit code, what is marked. Rows for Windows, Linux and the Ubuntu script. The later chat 1.2 s after his own was noted (asks) and in the same second (no question). Harness: `newNeverRanPC`, `here`, `tab`, `exec`, `asks`, `takes`.
  - Picture: `ac33-private-list.png`.
  - Live check (agent): L1, the changed end.
- AC34 (proposed): Given Codex never ran the hook, no chat of this terminal is known, the folder's only Codex chat was made by `codex exec` and its newest Claude Code chat belongs to another tab, when he types `leorna private`, then it asks with both, whichever was used last, Enter picks nothing, and nothing is marked before he chose. With a Codex chat made in a tab beside them, the other tab's Claude Code chat is not in the list.
  - Test: `TestSmallFixesAC34PrivateAsksWhenNoChatIsOfThisTab` (same file)
  - Verify: both orders of use; the row with a tab's chat; whole lines, exit codes 1 and 3, marks.
  - Picture: `ac34-list.png`.
  - Live check (agent): L6.
- AC35 (proposed): Given an older Leorna left behind an uploaded helper thread, a chat sent before and a private chat sent before, when the background round runs while uploads are paused, while the company has them switched off, or before he chose, then the only request it sends is the question for the company's rule, no chat id leaves the PC and no chat file is opened; when uploads are on again, then the next round deletes the helper thread's copy and finds the two chats sent before; and a private chat that no copy names is never asked about.
  - Test: `TestSmallFixesAC35NoChatIdLeavesWhileUploadsAreOff` (`chatupload/small_fixes_round_ac_test.go`)
  - Verify: the test server's list of requests, method and path, compared whole, for each of the three states and for the company's switch already known; then switched on; then a second round, which asks nothing more. File openings counted by the kernel, as in `probes/zz_p4_reads_test.go`.
  - Picture: `ac35-requests.png`, the request list of the three states and of "on".
  - Live check (agent): L7.
- AC36 (proposed): Given Codex never ran the hook, his own Codex chat was made by an older Codex version (maker `codex_cli_rs`) and was quiet for more than 10 minutes, and another tab's chat was used 2 minutes ago, when he types `leorna switch claude` or `leorna private`, then the list shows both and Enter picks nothing. An older chat made by `codex exec` is still not added.
  - Test: `TestSmallFixesAC36AnOlderCodexVersionsChatIsInTheList` (`chatupload/small_fixes_private_asks_ac_test.go`)
  - Verify: his own quiet for 9 min 30 s, 11 min 30 s and 25 h; both commands; whole lines.
  - Picture: `ac36-list.png`.
  - Live check (agent): L6.
- AC37 (proposed): Given this terminal's own Claude Code chat is known, Codex never ran the hook, and 40 Codex chats of two other folders were used after it, when he types `leorna private`, then his own chat is marked and no Codex file is opened more than twice (today three times).
  - Test: `TestSmallFixesAC37PrivateDoesNotReadTheFilesAgain` (`chatupload/small_fixes_private_reads_ac_test.go`)
  - Verify: openings counted by the kernel (inotify), 40 and 80 chats; never by time.
  - Picture: `ac37-reads.png`, the counts before and after.
  - Live check (agent): L6, the seconds from Ubuntu.
- AC38 (proposed): Given a Windows PC on which an earlier Leorna registered "Leorna.Client", when the app or its helper starts and a usage-limit notification comes, then Windows names "Leorna" as the sender, the old entry is gone from the registry, the new one is there, and both buttons work; when the helper's remove step runs, neither entry is there.
  - Test: `TestSmallFixesAC38NotificationsComeFromLeorna` (`chatupload/limits/small_fixes_name_windows_test.go`, run on Windows itself like 1k5ntzu0jhv's tenth criterion)
  - Verify: the real install and remove steps with the real names, but the test process's registry root pointed at a scratch key (`RegOverridePredefKey`), so nothing real is written; rows: old entry there, not there, install twice; the notifier's sender.
  - Picture: `ac38-sender.png`, the notification.
  - Live check (agent): L8.
- AC39 (proposed): Given a usage-limit offer for an Ubuntu chat, when its window ends without a copy (he says no, the switch fails, he presses Ctrl+C), then "Press Enter to close this window." stands there once and one Enter closes it; also when the program never started. For a chat in a Windows folder it stands there once too, as today. After a copy nothing asks for Enter.
  - Test: `TestSmallFixesAC39TheOfferWindowAsksForEnterOnce` (`chatupload/small_fixes_enter_ac_test.go`)
  - Verify: the real shell command with the program's real words (`ubuntuWindow`, `offerWaitsOnFailure` on), the sentence counted, the shell ended after one line typed.
  - Picture: `ac39-window.png`.
  - Live check (agent): L9.
- AC40 (proposed): Given two shares with the same title from the same person, when he opens "Shared chat", then each line ends with ", shared " and its own date and time, and choosing one imports that one. A share without a readable date has no such ending.
  - Test: `small fixes: two shares with one title show when they were shared` (`scripts/small-fixes-sharing-ui.test.cjs`)
  - Verify: whole option texts; dates one minute apart, a missing one, a broken one; text only, never markup; the id that goes to the bridge.
  - Picture: `ac40-shares.png`.
  - Live check (agent): L10.
- AC41 (proposed): Given a chat whose answer from the server would have more than 16 MiB, when he switches it, takes a usage-limit offer, continues it in the app or shares it, then nothing is sent and the new sentence for the terminal or the app stands there, exit code 1 in the terminal; a chat of exactly 16 MiB goes through and its copy has every message. The connection is not blamed, and "32" stands nowhere for this limit.
  - Test: `TestSmallFixesAC41AChatTheServerCannotGiveBackIsRefusedFirst` (`desktop/small_fixes_long_chat_ac_test.go`)
  - Verify: both sides by one byte; plain text, text where every second character is a quote, and one message of 20 MB (goes: only its last 1 MB is sent); both tools; requests that carried the chat: 0. The terminal's words are run in the same test, as in 1k5ntzu0v9x's seventh criterion.
  - Picture: `ac41-too-long.png`, terminal and app.
  - Live check (agent): L11.
- AC42 (proposed): Given a server from before chat upload, when he types `leorna switch`, or clicks "Upload now" in the app, or points at the switched-off button, then the new sentence says that the server is too old, and nothing is sent; given a new server whose company switched uploads off, then today's words stay.
  - Test: `TestSmallFixesAC42AnOldServerIsNotCalledSwitchedOff` (`chatupload/small_fixes_old_server_ac_test.go`)
  - Verify: both servers beside each other, for the first question and for an answer in the middle of a switch; exit code 1; requests. The button's hint is a row in `scripts/chat-upload-ui.test.cjs`, named `small fixes: the button says that the server is too old`.
  - Picture: `ac42-old-server.png`.
  - Live check (agent): L12.
- AC43 (proposed): Given one new message, when a switch sends it, then the line ends with "sent 1 new message."; given one chat, then `status` says "1 chat found"; with none or several, "messages" and "chats".
  - Test: `TestSmallFixesAC43OneIsNotSeveral` (`chatupload/small_fixes_one_ac_test.go`)
  - Verify: 1 and 2 messages, 0, 1 and 2 chats; whole lines.
  - Picture: `ac43-one.png`.
  - Live check (agent): L11.
- AC44 (proposed): Given Upload now, Keep private, Allow upload or Delete worked and only the list after it can't be read, when the page answers, then it says "Done, but the list could not be read again. Click Refresh." and never that the action failed; when the action itself failed, today's words stay.
  - Test: `small fixes: a list that cannot be read is not a failed action` (`scripts/small-fixes-errors-ui.test.cjs`)
  - Verify: all four buttons, each with a failed list and with a failed action; after Refresh the list is there and the sentence is gone.
  - Picture: `ac44-list.png`.
  - Live check (agent): L13. The app can't be made to fail at that moment by hand; what is seen live is said there.

### Deliberate breaks

Every one must turn its criterion's named test red.

| No. | Break | Criterion |
| --- | --- | --- |
| K21 | `> 1` is back | 33 |
| K22 | his own chat is missing from the list of two, or Enter takes the first | 33 |
| K23 | it asks also with no later Codex chat, or for one of the same second | 33 |
| K24 | the script's chat is taken again; or the other tab's Claude Code chat instead | 34 |
| K25 | the other tab's Claude Code chat is in the list also beside a tab's Codex chat | 34 |
| K26 | the helper-thread step is back before the check; the sent-before step alone is back | 35 |
| K27 | the clean-up is behind only one or two of: pause, company, not chosen | 35 |
| K28 | the clean-up is gone altogether | 35 |
| K29 | it asks about every chat of which nothing is known, not only those a copy names | 35 |
| K30 | `codex_cli_rs` is left out again; or every maker counts | 36 |
| K31 | `elsewhere` runs again after his own chat | 37 |
| K32 | the old id; the old entry stays after install; or after remove | 38 |
| K33 | the program waits in Ubuntu again; or no longer waits on Windows; or the shell doesn't wait | 39 |
| K34 | the date is missing, or a broken date is printed ("Invalid Date") | 40 |
| K35 | the limit is 1 byte more or less, 15 or 32 MiB | 41 |
| K36 | doubled characters, the 168 bytes, or the 1 MiB of one message aren't counted | 41 |
| K37 | the quick way out for small files is the whole limit again | 41 |
| K38 | old server and company switch have one sentence again, one place at a time; or swapped | 42 |
| K39 | "1 messages", "2 message", "0 chat" | 43 |
| K40 | the failed list gets the action's words, one button at a time; a failed action says "Done" | 44 |
| K41 | every Claude Code chat with a note is passed over, not only other tabs' (R1-8) | 29, its new row |

### Both sides of each number

| Number | Just inside | Just outside |
| --- | --- | --- |
| later Codex chats | 0: no question | 1: asked |
| "later" | 1.2 s after his own was noted | the same second |
| 10 minutes, older Codex version's chat | 9 min 30 s | 11 min 30 s, 25 h |
| openings of one file | 2 | 3 (base) |
| 16 MiB of answer | 15 messages of 1 MiB and one that fills it to exactly 16,777,216 bytes | the same and one letter |
| half the limit (small files aren't read) | a file of 8 MiB | 8 MiB and one byte, nearly all quotes |
| 1 MiB of one message | one message of 20 MB goes | 17 messages of 1 MiB don't |
| one | 1 message, 1 chat | 0 and 2 |

## Amendments of older criteria (for the same "go")

Old text → new text. The installed copies `evidence/<id>/plan-approved.md` get them as before, each changed line ending with "(amended 2026-12-28, part 4)". Test names and ids stay.

| Where | Old | New |
| --- | --- | --- |
| 1k5ntzu0vj1 part 3, criterion 29, the sentence | "… `leorna private` takes it when no Codex chat was used after it, and asks with his own in the list when two were." | "… `leorna private` takes it when no Codex chat was used after it, and asks with his own in the list when one or more were." |
| part 3, D20 | "Exactly one: as today (…). Two or more: they join `rivals` …" | "One or more: they join `rivals` … (part 4, D25)" |
| part 3, D19, first point | "that a tab made (maker `codex-tui` or `leorna`, by the existing `maker`)" | "that a tab made (maker `codex-tui`, `leorna` or, of older Codex versions, `codex_cli_rs`)" |
| 1k5ntzu0jjv, D6 | the clean-up runs "at the start of a cycle, after sign-in and the back-off check" | "in a cycle with uploads on, before the search for chats" |
| 1k5ntzu0jhv, line 325 | "under the name "Leorna" (`HKCU\Software\Classes\AppUserModelId\Leorna.Client`)" | "… (`HKCU\Software\Classes\AppUserModelId\Leorna`)" |
| 1k5ntzu0v9x, D7 | "refuses more than 32 MiB of message text instead" | "refuses a chat for which the server's answer would have more than 16 MiB (1k5ntzu0vj1 part 4, D33)" |
| 1k5ntzu0v9x, the test line of its seventh criterion (line 171) | "A chat with just over 32 MiB of message text is still refused." | "A chat for which the server's answer would have just over 16 MiB is refused." |
| 1k5ntzu0v99, line 67 | "read the whole file (32 MiB at most, as today)" | "read the whole file (the limit of 1k5ntzu0vj1 part 4, D33)" |
| 1k5ntzu0b0q, D4's table (line 249) | "company off" for both cases | a second row "old server" with the new sentence, exit code 1 |

The sentences of 1k5ntzu0jjv's sixth and seventh, 1k5ntzu0jhv's tenth, 1k5ntzu0v9x's seventh ("a file larger than 32 MiB" stays true: files may be larger, text not), 1k5ntzu0b0q's fourth and eighth, 1k5ntzu0b0u's eleventh, thirteenth and fourteenth criterion, and of 1k5ntzu0vj1's second, twelfth, fourteenth and sixteenth stay as they are.

**Approved tests that change in what they expect.** All were red with the tried cures and with nothing else; any further one is reported to the main session before it is touched.

| Test | Change |
| --- | --- |
| `chatupload/small_fixes_never_ran_ac_test.go` (29) | "one Codex chat used after it": asks. "in the second in which his chat came": asks with his own and the second chat, not with the first. Plus one new row, Linux, for R1-8: a Claude Code chat whose note doesn't say where is still taken |
| `chatupload/small_fixes_pick_table_ac_test.go`, `oneToolHasNoNotes` (12, and 16 which repeats it) | only the rows "Codex has not run the hook" with "the other chat is newer" and "… went on in another tab, the other was used last": from "bare" to "ask". The rows "Claude Code's hooks are off" stay |
| `chatupload/private_terminal_test.go`, `privateNewerChatTheNotesCannotPlace` (1k5ntzu0b0u, fourteenth) | "Codex has not run the hook yet" with the Codex chat newest (2 of its 3 rows): exit 3 with both ids, nothing marked. Needs a server; not run by the planner. The case "hooks switched off in config.toml" stays |
| `chatupload/small_fixes_ac_test.go` (2) | "the server is not reached": the first round asks about 0 chats, not 1 (it stops at the rule); the next round with a server asks |
| `chatupload/small_fixes_offer_ac_test.go` (14) | rows in Ubuntu: the program ends without asking for Enter, the offer is open again as before. The sentence and the size of "the chat is too long" |
| `chatupload/switch_offer_test.go`, `TestFromOfferWordAroundTheSwitch` | one row more, in Ubuntu: no wait |
| `chatupload/server_down_test.go`, `TestNothingOfANewChatIsSentWhileTheServerIsDown`, `TestHowOftenTheRulesAreReadBeforeFirstParts` | "a server without the rules": the new sentence |
| `scripts/chat-upload-ui.test.cjs:225` | the button's hint, one row for the old server |
| `chatupload/main_test.go:75` | "1 chat found" (`gone_test.go:69` and `small_fixes_ac_test.go:581` build their own text and stay) |
| `chatupload/limit_links_test.go:72`, `chatupload/limits/ac10_windows_test.go:330, 363, 364, 388` | the name "Leorna" |
| `toolconnector/internal/chat/chat_test.go:88`, `toolconnector/claudecode/tail_test.go:173`, `chatupload/rewound_wsl_test.go:66`, `desktop/wsl_chats_ac_test.go:949-968`, `desktop/word_for_word_ac_test.go:563-745` | 16 MiB as counted in D33, and the new sentence. `chat_test.go`'s test gets a name without "32MiB". `chatupload/switch_ac_test.go:656-696` (a file of over 32 MiB with 1 MiB of text still switches) stays |

**README** (line numbers of the base): 933-945 "at the helper's next run" → "at the helper's next run with uploads on"; before 1068 "one Codex chat used after … is taken, or asked about when …; with two or more it asks" → "with one or more Codex chats used after this terminal's Claude Code chat it asks, and that chat is in the list", and the sentence about another terminal's Claude Code chat gets "unless a script made that Codex chat: then it asks"; 1179 and 1197 the name, and that the old entry is deleted; 1246 an old server beside the company's switch; 1276-1278 the 16 MB, what counts, and that the server sets it; the older Codex version where the list is described. `handoff/README.md:26-27` and `toolconnector/claudecode/README.md:228`: the same limit.

## The CTO's guide (`docs/context-switching-review-guide.md`)

It is on GitHub, so it must be true again after this part. Its own commit, last, with every `path:line` read again.

| Place | Change |
| --- | --- |
| "Where it stands", line 13, 29, 52 | the new code head; how many commits after `4a2bbfb`; what was verified and seen live since |
| Section 3, "Background upload", the drawing and lines 143-153 | the clean-up comes after the check; asked only with uploads on; the sentence about the comment goes |
| Line 182 | `AppUserModelId\Leorna` |
| D16, lines 304-311 | one limit: 16 MiB of the server's answer, refused before sending |
| A26, A27 | together: over about 15 to 16 MB of text Leorna refuses at once and says why |
| B16 | cured for one later chat too; what stays is R5 and hooks switched off in the tool's own settings |
| B36 | gone: no ids while paused, off or not chosen. What stays: the second company (cause 2) |
| D-2 (line 457) | the new head and what was seen |
| Section 8: R1, R2, R3, R4, R7, R8, O12 | moved to "done", with the commit. **R5 and R6 stay open** |
| O1 | the client refuses with a true reason; the server's limit stays the question |
| Line 548, "New client, old server" | the switch now says that the server is too old |
| Question 6 (line 626) | only the server's limit: raise it or keep it |

## Tasks

Skills: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard` for tasks 1 and 2. Read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. In every task: the named test first, red on the base for its reason, then the change, then the older tests of the table above. One commit each, `fix(1k5ntzu0vj1): …`, no AI attribution, never `CLAUDE.md`. At most 8 processors, heavy runs under the memory cap, an empty HOME.

1. **The background round** (35): `runner.go`, the doc comments in `helper_threads.go` and `sent_before.go`.
2. **`leorna private` and the list** (33, 34, 36, 37): `private_here.go`, `switch_locate.go`; keep the doc comments of `ownChat` and `ofATab` true; the new row for R1-8 with its break K41.
3. **16 MB** (41): `toolconnector/errors.go` (constant, sentence, the two comments that name it), `toolconnector/internal/chat/chat.go`, `chatupload/switch.go` (sentence, `tooLong`). On the builder's own server one chat just under and one just over the limit, to see that the count agrees with it.
4. **Old server, and one** (42, 43): `switch.go`, `view_upload.go`, `status.go`, `chat-upload.js`.
5. **Notification and Enter** (38, 39): `links.go`, `notify_windows.go`, `switch_offer.go`. First a small try on Windows that `RegOverridePredefKey` really turns the test's writes away from the real registry. If it doesn't, the old name becomes a field of `Links` that a test fills with a made-up name, and the main session is told before the test's shape changes. Native Windows runs: `~/.claude/skills/leorna/scripts/win-state.py` before and after.
6. **The app's pages** (40, 44): `team-handoff.js`, `chat-upload.js`.
7. **README and the smaller READMEs.** Then the CTO's guide, as the last commit.
8. **Gates and pictures:** `make check` (about 20 minutes), all page tests, the tests that need a server with the builder's own (`evidence/1k5ntzu0vj1/part3/builder/tools/servers.sh`, `with-server.sh`), `GOOS=windows go vet`, the Windows test on Windows, the breaks K21 to K41, one picture for each criterion. A test with much text (41) may need a row in `scripts/big-tables.txt`.

The tried cures add 95 lines in 13 program files; most of the work is tests and words. Escalate to Full only if the choice of the chat needs another rule than D25 and D26.

## Which stories are judged again

Judged anew by verifier and blind auditor on the new head: this part (33 to 44), and of the older stories the criteria whose code or test changes:

| Story | Criteria | Why |
| --- | --- | --- |
| 1k5ntzu0vj1 part 3 | 29 | sentence, code, rows |
| 1k5ntzu0vj1 part 1 | 2, 12, 14, 16 | the round; rows; the offer's window |
| 1k5ntzu0jjv | 6, 7 | the clean-up moved |
| 1k5ntzu0jhv | 10 | the name; the tests of the offer's window run again |
| 1k5ntzu0v9x | 7 | the limit |
| 1k5ntzu0v99 | 6 | Share from Ubuntu, the limit |
| 1k5ntzu0b0q | 4, 8 | the old server's words; the size check |
| 1k5ntzu0b0u | 11, 13, 14 | Upload now, the status words beside it, `leorna private` |
| 1k5ntzu13x7 | 5 | the same choosing code. Mac only, can't run on this PC |

For all others code and tests stay the same and run again in `make check`. As in part 3, whether the older reports stand with a chain note is the main session's choice.

## What must be seen live

On a new Windows build of the reviewed head, with the steps and rules of `evidence/1k5ntzu0vj1/part3/builder/live-steps.md`. **L1 to L4 were never run on a screen**, so they are due too; L5 was green five times at the last builder.

### The server on this PC

His cloud test server is deleted, and with it his app's sign-in. What the run needs:

| Need | Where from |
| --- | --- |
| The server program at `b712447` | `leorna-control-plane`, branch `feat/1k5ntzu0xe6-revoke-deletes-copy`, own copy, `env -u GOWORK GOFLAGS= go build -buildvcs=true ./cmd/control-plane` |
| Postgres, ClickHouse 25.8, MongoDB 7 with empty databases | `leorna-test-pg` runs already; the two others as in `evidence/ctxsw-live-final/tools/local/stores.sh`. Remove them at the end |
| Settings and start | `tools/local/srv.sh`: demo sign-in on, a random key, no address outside this PC, a stand-in for the AI, the nightly jobs 12 hours away |
| A secure address | the app accepts only `https://<name>`. As in part A of the last run: a made-up name (`demo.leorna.invalid`), a small line on 127.0.0.1 that ends the encryption, and the app started with `HTTPS_PROXY` set to it (`startapp-proxy.sh`, `ENVF`). No entry in the hosts file, no open port to the network |
| Trust on Windows | Q2 A: one certificate for that one name only, not one that can sign others, valid for days, its key only in a private folder, in his user's list, removed at the end and checked gone. The Linux programs need no such entry (`SSL_CERT_FILE`) |
| The terminals | each tab sets `HTTPS_PROXY` itself; in Ubuntu also `WSLENV=HTTPS_PROXY`. A window opened by a click on a notification gets no such setting, so offers are taken **on the app's card** |
| A sign-in | the app's own, in a settings folder of its own (as in L3); the agent approves the code on the server's page. Signed out at the end, so that no entry stays in Windows' store |
| Data | one made-up team and project, made-up chats only |
| An old server for L12 | the same way, a build of `origin/main` (`802e1e5`) with its own empty database. Read in its source: it has no such rule (`GET /v1/client/context/policy`); check it once on the running server |

**First, 10 minutes before his screen is needed:** `curl.exe` from Windows reaches the server through the line, the app signs in, one short chat uploads. If that fails, the run stops there. None of this was tried from Windows yet; part A of the last run did it with Linux programs.

### The steps

| Step | Do and see | Criterion |
| --- | --- | --- |
| L1, changed | After the switch, `leorna private` in tab one: it now **asks** with both chats when one Codex chat was used after the Claude Code chat. Enter twice: "Nothing changed.", nothing marked. Then his number. The sentence "otherwise it takes that chat, or the one Codex chat used since … All of these are right (D20)" in the old steps no longer holds | 33 |
| L2 to L5 | as written | 29 to 32 |
| L6 | A folder with one chat of the real `codex exec` and a Claude Code chat open in another tab: `leorna private` in a third tab asks with both. A made-up chat with the older maker, 11 minutes quiet, beside a new one: both in the list. From Ubuntu, with 600 made-up Codex chats of two other folders in a tool folder of its own: the seconds before and after | 34, 36, 37 |
| L7 | No screen needed. Everything the helper sends is kept by the line in front of the server (`tap.py`). One round each: paused, company switch off, nothing chosen: only the question for the rule. Then on: the old copies are found. The old helper thread and the older Leorna's chat are put there first with made-up data | 35 |
| L8 | `reg.ps1` before: the old entry is there (put it there if not). Start the app, let a made-up chat hit its limit: picture of the notification, sender "Leorna"; `reg.ps1` after: only the new entry. Press "Not now" on the notification. After the remove step neither is there | 38 |
| L9 | The card's "Continue" for an Ubuntu chat with uploads paused, answer no: one line about Enter, one Enter, the window is gone. The same with Ctrl+C, and once for a chat in a Windows folder | 39 |
| L10 | Share the same chat twice, two minutes apart: two lines with two times; import the older one | 40 |
| L11 | A made-up chat of 15 MB switches to the real Codex and has every message; one of 17 MB is refused in the terminal, in Continue and in Share, and the server's count stays. Then one more message and a switch: "sent 1 new message." | 41, 43 |
| L12 | The app and `leorna switch` on the old server: the new words, nothing sent. Then the company's switch on the new server: the old words | 42 |
| L13 | Keep private, Allow upload, Upload now and Delete in the real app, all good. The failed list is shown with the real page in a real browser whose second call fails; **not in the app itself**, and the report says so | 44 |

His settings are saved before and compared after, as in `evidence/ctxsw-live-final/RUN.md`; new places to compare: the certificate list of his user, and both registry entries.

## Risks

- **More questions from `leorna private`** for somebody who never trusts the hook. That is what he asked for; the line above the list says how to end it.
- **A private chat's id** still goes out in one case (Q1). It is written in the guide, not hidden.
- **The sender's name** can only be proven on the screen (L8), because Windows' own rule for it isn't known.
- **A chat between 16 and 32 MB that is already in Leorna** stays there and goes on uploading; only copying it is refused. A chat that grew past the limit in Codex can't come back to Claude Code. That was so before; now the reason is right.
- **An older server with another limit:** the number 16 is the server's of today.
- **Two companies on one PC:** see cause 2.

## Not in this part

- **R1-5** (a closed Claude Code window on Windows still competes): not cheap, it changes the rule by which every terminal's chat is chosen.
- **R1-6** (screen readers): it would say the approved sentence twice or change what part 3's criteria 31 and 32 say, and it needs a real screen reader to judge.
- **Hooks switched off in the tool's own settings** (`config.toml`, `settings.json`): one later chat is still taken there, and nobody is asked. The same harm as bug 1, but only for somebody who switched the hooks off by hand. Asking there too would change at least 5 more approved rows (tried, `logs/suites.txt`) and part 1's rule "with the hook off, nothing changes".
- **Raising the server's 16 MB:** question 6 to the CTO.
- **From the older follow-up lists** (parts 1 to 3): no extra one is taken.
  - "Background upload ends for good when Leorna's list is busy at its start" is already cured: commit `4e1d02f`, `chatupload/process.go:94-101`, test at `process_test.go:156`.
  - Rare, unproven or waiting for a decision, so they stay: the Import page's words about refreshing, Share's words for a file that can't be opened (`desktop/handoff.go:671`), Continue in a deleted folder opening the home folder, the offers card after the PC slept, more than about 400 Codex chats from Ubuntu.
