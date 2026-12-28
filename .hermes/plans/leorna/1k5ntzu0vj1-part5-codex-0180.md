# Plan, part 5 of 1k5ntzu0vj1: Codex goes on in a chat he left, and Leorna takes that one

Written 2026-12-28 by a fresh planner. Plan only: nothing is built. Mini pipeline: one builder, a first live run, one full review, fixes until clean, verifier, blind auditor.

**Base:** `0b5f73c` (part 4, reviewed clean, "MOVE ON"), branch `feat/1k5ntzu13x7-mac-joined`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined` (program code as at `751b502`; the probes ran on `38ef8d1`, and only one test, one scripts list and the CTO's guide changed since). Never bring in main, never rebase. Client only: no server change, no API change, nothing under `.github/`. Never `sync.sh`.

**How far this is proven:** the bug was seen on the base with the real Codex 0.180.0 and 0.179.0, on Linux, in a closed network with made-up chats. The cure was tried in a throwaway copy: 45 to 48 and 50 to 53 are red on the base and green with it, and the real tools were asked again with it. 49 is not written yet; its cases are the probes `new-busy-180`, `new-busy-179` and `quit-busy`. Probes, logs, the tried cure and a first version of the tests: `evidence/1k5ntzu0vj1/part5/planner/` (`probes/prototype.patch` and `probes/review-tasks.patch` are a sketch, not the code to commit). Not tried: anything on Windows itself.

**Real use:** Justin gives Codex a long task. While it answers he types `/new` and asks something else there. A minute later the long answer is ready in the first chat. He leaves Codex and types `leorna private` for the chat on his screen. Today Leorna marks the other one, says so in one line, and goes on uploading the one he meant.

## Questions for Justin

"go" approves the plan, the criteria, the amendments and the ⭐.

**Q1. You go back to an older Codex chat and type nothing in it.** Then nothing on the PC says which chat is on your screen: Codex writes nothing down, in 0.179.0 as in 0.180.0. Leorna takes the chat you typed in last. It is wrong then, but it is named: `Marked private: Codex chat "…"`.
- ⭐ A: leave it so, and say it in the README. Type one message first, or name the chat with its id.
- B: `leorna private` asks each time two Codex chats were used in one terminal. Then it is never wrong, and it asks on most days.

## What was asked

His words, 2026-12-28: go on with the rest of the open work, Codex 0.180.0 included. His rule of 2026-12-25: an everyday wrong chat and anything about privacy is fixed now, and no new card. The main session, the same day: this is the last small version before the final check, so six small findings of part 4's review come along (`evidence/1k5ntzu0vj1/part4/review-1/review.json`). The wrong chat stays first.

## Causes

**1. An answer counts as being there.** Leorna takes the chat that was "surely used here last" (`chatupload/terminal_pick.go:103`, `surely`; the choice in `:126`, `inThisTab`). That moment is the chat's last message, his **or the AI's** (`chatupload/chat_time.go:76`, `toolconnector/codex/chats.go:202`). It was true as long as an answer only came in the chat on the screen. Codex 0.180.0 lets him type `/new` and `/resume` while an answer comes, and the answer goes on in the chat he left. It ends later than his last message in the new chat, so the old chat wins, without a question. `leorna switch` and `leorna private` use the same function, so both are wrong.
- **0.179.0 has it too**, by another way: Ctrl+C during an answer, then "Run in background", then `codex` again. (0.179.0 refuses `/new`: "'/new' is disabled while a task is in progress.")

**2. A summary counts as opening the chat.** When Codex sums up the chat he left, it runs Leorna's hook again with `"source":"compact"`. `ParseInput` (`chatupload/terminals/notes.go:82`) and the Ubuntu script (`chatupload/command/wsl.go:181`, `leorna_hook`) don't look at the source. So the chat he left gets the newest note.

**3. His own words can come late as well.** Words he typed with Enter while an answer came are written into the chat only when the answer lets them in: 30 seconds later in the probe, after his first message in the new chat. So "his last message" alone isn't a safe moment either. Such words don't begin a turn; every other message does (Codex writes `task_started` right above it).

**4. Empty chats in the list.** Codex opened and left with nothing typed: about a minute later Codex writes a file for that chat with its first line only, both versions. `leorna private` then asks, with a row "Untitled chat" for a chat nobody ever saw, even when only one chat was used here (`chatupload/switch_locate.go:465` and `:395`: only `leorna switch` leaves chats without a message out).

**Not touched by this:** a usage-limit offer names its chat by id, and Continue, Share and "What uploads" in the app take the chat he clicks. None of them calls `inThisTab`.

**Claude Code doesn't have it.** Real 2.1.358 and 2.1.310: `/clear` and `/resume` typed during an answer wait until the answer is there ("Queued"), and each writes its note then. `/bg` moves the answer into a new chat in the background; with a new chat in the same terminal Leorna took the new one, both versions. Nothing changes for Claude Code.

**From part 4's review** (small, all older than part 4 or left by it; each seen on the base):
- **R1-1, privacy:** Codex never ran the hook, and the folder's Claude Code chat has no note because it was open before the hook. `leorna private` then takes the chat used last, a script's too (`chatupload/private_here.go:403`, `:358`), although nothing says it is his.
- **R1-3, privacy, ids only:** a round reads "paused" and the company's switch once, at its start (`chatupload/runner.go:242`). He pauses after the first question about a chat sent before, and the others still go out, 6 of 6 in the test (`chatupload/sent_before.go:62`; the deletes in `chatupload/helper_threads.go:87` too).
- **R1-4:** the count for the 16 MB limit takes 1 MiB of each message (`toolconnector/internal/chat/chat.go:33`), but of a message with many `<`, `>` or `&` less is sent. Eighteen pasted web pages would fit and are refused.
- **R1-6:** `leorna status` says "off by company" for a server from before chat upload (`chatupload/status.go:48`): only "off" is stored, not why.
- **R1-2, R1-5, R1-8:** a sentence in the CTO's guide, missing rows in two tests, a test row that can skip itself.

## What Codex says in each case

"Taken", "asks" and "wrong" are what `leorna switch claude` and `leorna private` do in the terminal he left Codex in. Logs: `logs/<name>-<version>.log`.

| Case | What the chat file and the hook say | Base | With this plan |
| --- | --- | --- | --- |
| `/new` while the answer comes, one message there; the old answer ends after it (0.180.0; `new-busy`) | the old chat's answer is the newest line; notes: old, new | **wrong**: the old chat, both commands | asks, both chats |
| the same, and he types in the new chat after the old answer | his message in the new chat is the newest | the new chat | the new chat |
| the same in 0.179.0 | Codex refuses `/new` | can't happen | can't happen |
| "Run in background", then `codex` and a new chat (`quit-busy`, both versions) | as the first row | **wrong**, both commands | asks |
| he left the chat, and it sums itself up in the background (`bg-compact`) | the hook runs again, `compact` | **wrong**, both commands | the new chat; asks once the old answer ends after his last message |
| `/compact` or a summary in the chat on the screen (`compact`) | the hook runs with his next message, `compact` | right | right: his message counts, the note isn't needed |
| `/resume` by name or id, then a message there (`back-busy-typed`) | that message begins a turn; for a chat that wasn't loaded the hook runs too | right | right |
| back to a chat whose answer still comes, nothing typed (`back-busy`; by name `resume-name`) | nothing at all | the chat with the last line, right or wrong by chance | asks |
| back to a quiet chat, nothing typed (`resume-quiet`, both versions) | nothing at all | the chat he typed in last | the same, named in the line (Q1) |
| `/fork`, nothing typed in it (`fork`) | the new chat's file is there at once, with two lines and no message; no hook, no note | `leorna switch`: the chat it was made from; `leorna private`: asks, the copy as "Untitled chat" | the same: this one can be on the screen, so it stays in the list |
| words typed with Enter during an answer, then `/new` (`queued`) | the words stand in the old chat 30 s later, with no turn of their own | **wrong**: `leorna switch` | asks |
| words put in the queue with Tab, then `/new` (`queued-tab`) | Codex drops them: they never come | **wrong**, because of the late answer | asks |
| Esc, then `/new` (`esc`) | the old chat gets `turn_aborted`, no late answer | `leorna switch`: right; `leorna private`: asks, only because of an empty chat (last row) | right, no question |
| the overview, `/agents` (`agents`) | choosing a chat there only shows it: nothing is written, both versions | as "back to a chat" above | as above |
| a side chat, `/side` (`side`) | the hook runs (`fork`), and the file's first line says that it is a side chat | passed over: the main chat | the same (read in the code and its tests; the probe could not leave the side chat) |
| pasted text | an ordinary message | right | right |
| a helper thread of Codex | its start has an `agent_id`: no note, as today | right | right |
| `codex exec` | belongs to no terminal, as today | right | right |
| `leorna switch` twice | what Leorna wrote doesn't count, as today; a copy with nothing typed keeps the time of its note | right | right |
| one chat open in two terminals, then `/new` in the first and a message in the second (`two-tabs`) | the second terminal gives no note, because Codex has the chat loaded already | **wrong** in the first terminal | the same: not cured, see "Not in this part" |
| Codex opened and left with nothing typed (`empty-left`, both versions) | a file with one line, a minute later; Codex wrote such files in ordinary runs too (`esc`, `resume-quiet`, `resume-name`) | `leorna private` asks, with "Untitled chat" | no question |

## Design

(The numbers go on from part 4.)

**D36. In Codex, being there means: he began a turn.** The last moment a chat was *surely* used here is the message with which he began its last turn, or its note, whichever is later. Not an answer, and not words he typed into a running answer. The last moment it *can have been* used here stays the last message of either side. Leorna then asks by the rule it has: the surest chat is taken, and when another one can have been used later, both are in the list.
- **So it asks exactly when** the other chat went on after he began his last turn in this one. In every other case nothing changes.
- **Why not simply his last message for both?** Tried and dropped: when he went back to look at the old answer and typed nothing, Leorna would take the new chat without a question.
- **Why not Codex' own list of what he typed** (`history.jsonl`)? It can be switched off, and it holds text of all chats.
- **How:** `LastTyped` beside `LastOwnMessage`, in `toolconnector/codex/chats.go`, `chatupload/sources/sources.go` and the `chatLocator` interface. For Claude Code it is `LastOwnMessage`. It reads back from the end as today, at most 32 MB. Messages Leorna wrote don't count. A chat in which no line says where a turn begins (older Codex) gives its last typed message. A chat whose last message nobody can date keeps its note's time, as today.

**D37. A summary in Codex makes no note.** In the program and in the Ubuntu script. No start gets lost: when a chat is opened and then summed up, Codex runs the hook for both. In Claude Code it still makes one: after `fg` and `/compact` it is the only sign that this chat is in front.
- The hook's entry in Codex's `hooks.json` stays the same, so nobody has to trust it again.
- **Until Leorna's new script is in Ubuntu**, the old one goes on writing such notes. The app and the helper replace it at their next start, as with every change of the script.

**D38. An empty Codex chat is no choice.** A Codex chat whose file has its first line only is left out of the list and causes no question, in `leorna private` too. It can't be the chat on the screen, because Codex writes that file only after the chat was closed. A chat he took back to its first message, and a copy made with `/fork` in which nothing is typed yet, have more lines and stay, as today: they can be on the screen.

**D39. The tests wait for "Astra default".** 0.179.0 writes "GPT-6-Astra default", 0.180.0 "GPT-6 Astra default" (`chatupload/real_tools_ac_test.go:281`, `chatupload/mac_real_tools_ac_test.go:187`).

**D40. A Claude Code chat without a note, and Codex never ran the hook** (R1-1; `leorna private` only). No chat of this tab is known, and the newest Claude Code chat that isn't another tab's has no note:
- a Codex chat made in a tab, and both changed in the last 10 minutes: ask with both, whichever was used last. That is Leorna's 10-minute rule, now across the two tools.
- only scripts' Codex chats, and one was used last: ask with both. A script's chat is on no screen.
- else as today: the one used last is taken and named (part 3, Q1, his ⭐ A). So an old Claude Code chat doesn't bring up a list each time.
- Not a question for Justin: both halves are rules he approved, used where they were missing.

**D41. A pause counts at once** (R1-3). Before each request that names a chat (a question, a delete) the round reads the settings on this PC again and ends that step when uploads are off. The company's switch counts as soon as this PC has read it, as everywhere else: no extra question to the server.

**D42. The count stops where the sending stops** (R1-4). `TooLong` goes through a message from its end and stops at what `handoff` sends of it (1532 KiB in the request, where `<`, `>` and `&` take six bytes). It still never counts more than the server needs.

**D43. "Too old" is stored** (R1-6). In `policy_enabled` the value -1 stands for a server without rules. Every older Leorna reads it as off, so the file needs no new version. The app says it too when it can't ask the server.

## The sentences

One new piece of a line, in `leorna status` with a server from before chat upload; "off by company" stays for a company that switched it off:

```
chat upload: mode folders, not paused, server too old; 3 chats found, …
```

Everything else is there already. The list is the one of part 1:

```
More than one Codex chat of this folder changed in the last 10 minutes:
  1) "Plan the trip", last: "and now all hotels" (changed 1 minute ago)
  2) "Fix the login" (changed 2 minutes ago)
Choose 1 to 2: 
```

Enter: "Type a number from 1 to 2.", asked once more; a second Enter: "Nothing was sent." or "Nothing changed.", exit code 1. A chat older than 10 minutes in it: "… could be the one you mean:". With nobody to answer: the ids, exit code 3.

## Acceptance criteria

Justin's rule: a criterion counts only when it was also seen live. Pictures show the result alone, with no banner. Each named test must be red on the base for its own reason, so its file uses no name this part adds. A first version of the tests for 45 to 48 is `probes/small_fixes_left_chat_ac_test.go.txt`: red and green are in `logs/ac-red-on-base-38ef8d1.log` and `logs/ac-green-on-prototype.log`.

- AC45 (proposed): Given two Codex chats of this terminal, and an answer in the first that ends after he began his last turn in the second, when he types `leorna switch claude` or `leorna private`, then Leorna shows both, newest first; Enter picks nothing, a second Enter ends with exit code 1 and nothing sent or marked, and a number takes that chat; with nobody to answer both are named with their ids, exit code 3. When he began another turn in one of them after that, or the answer was there before he left, then the chat he typed in last is taken with no question.
  - Test: `TestSmallFixesAC45ALateAnswerInTheChatHeLeftAsks` (`chatupload/small_fixes_left_chat_ac_test.go`)
  - Verify: whole printed lines, exit codes, what is marked, no sign-in asked for. Six cases, each as on Linux and as on Windows: the old answer last; the new chat's answer last; typed in the new one after it; typed in the old one after it; answered before he left; an older Codex that marks no turns.
  - Picture: `ac45-list.png`.
  - Live check (agent): L14.
- AC46 (proposed): Given a Codex chat he left that sums itself up, when Codex runs Leorna's hook for the summary, then no note is written, by the program and by the script in Ubuntu, and the chat he typed in last is taken with no question. A summary in Claude Code still makes a note, and so does every other start in Codex.
  - Test: `TestSmallFixesAC46ASummaryIsNoStartOfAChat` (`chatupload/small_fixes_left_chat_ac_test.go`; make the script's half, a function of its own in the first version, a part of it)
  - Verify: the lines of the notes file, for both tools, sources `startup`, `resume`, `fork`, `clear`, `compact`, with and without spaces around the colon, and a folder that has the words "source" and "compact" in its name.
  - Picture: `ac46-taken.png`.
  - Live check (agent): L15.
- AC47 (proposed): Given words he typed into a running answer in Codex, which Codex writes down only after he began a turn in another chat, when he types `leorna switch claude` or `leorna private`, then Leorna asks about both chats as in the 45th; when that answer's own turn began after everything he typed in the other chat, then its chat is taken with no question.
  - Test: `TestSmallFixesAC47WordsCodexWroteDownLaterAsk` (`chatupload/small_fixes_left_chat_ac_test.go`)
  - Verify: as in the 45th, both cases, Linux and Windows.
  - Picture: `ac47-list.png`.
  - Live check (agent): L16.
- AC48 (proposed): Given Codex was opened and left with nothing typed, when he types `leorna private` a minute later, then that chat causes no question and is in no list; a chat that has more than its first line, and one he typed in without the hook having run, are still asked about.
  - Test: `TestSmallFixesAC48AnEmptyCodexChatIsNoChoice` (`chatupload/small_fixes_left_chat_ac_test.go`)
  - Verify: four cases (the first line only; the settings line of a `/fork` as the second): alone beside his chat; beside the list of the 45th (two rows, not three); more than the first line and no message; typed in it.
  - Picture: `ac48-no-question.png`.
  - Live check (agent): L17.
- AC49 (proposed): Given the real Codex, 0.180.0 and 0.179.0, when he leaves a chat during its answer (with `/new` in 0.180.0, with "Run in background" in both), sends a message in a new chat and waits until the old answer is there, then `leorna switch claude` and `leorna private` ask about both chats and take neither with Enter; after one more message in the new chat both take that one.
  - Test: `TestSmallFixesAC49RealCodexAsksAboutTheChatHeLeft` (`chatupload/small_fixes_left_chat_real_ac_test.go`, needs `LEORNA_REAL_TOOLS=1`)
  - Verify: run once with each version in front on PATH, through `nonet-codex.sh`, with made-up chats and an empty HOME; the test logs the version. With 0.179.0 it wants the refusal of `/new` word for word instead of that case, never a silent skip. Harness: `realTools`, as the steps `new-busy.txt` and `quit-busy.txt` use it.
  - Picture: `ac49-real-list.png`, one for each version.
  - Live check (agent): L14 and L18.

The next four are part 4's review findings. First version of their tests: `probes/small_fixes_review_ac_test.go.txt` and `probes/sent_ac_test.go.txt`; `logs/review-tasks-red-on-base.log`, `logs/review-tasks-green.log`.

- AC50 (proposed): Given Codex never ran the hook, no chat of this terminal is known and no note names the folder's newest Claude Code chat, when he types `leorna private`, then it asks with that chat and the Codex chat when the Codex chat was made in a tab and both changed in the last 10 minutes, or when a script made it and it was used last; nothing is marked before he chose. Otherwise the chat used last is marked and named with no question.
  - Test: `TestSmallFixesAC50PrivateAsksAboutAClaudeChatWithoutANote` (`chatupload/small_fixes_review_ac_test.go`)
  - Verify: eight cases on Linux, Windows and through the Ubuntu script: both orders, 9 and 10 minutes, tab and script; whole lines, exit codes 0, 1 and 3, what is marked.
  - Picture: `ac50-list.png`.
  - Live check (agent): L19.
- AC51 (proposed): Given a round that asks the server about several chats sent before, or deletes copies of several helper threads, when he pauses uploads or the app reads that the company switched them off after the first of them, then no other chat id leaves the PC in that round; when nothing changes, all are asked about.
  - Test: `TestSmallFixesAC51APauseStopsTheRoundAtOnce` (`chatupload/small_fixes_review_ac_test.go`)
  - Verify: the requests that name a chat: 1 of 6, and 6 of 6; questions and deletes.
  - Picture: `ac51-requests.png` (the test's list of requests).
  - Live check (agent): L20.
- AC52 (proposed): Given a chat with long pasted pages that have many `<`, `>` or `&`, when he switches, continues or shares it, then it goes through as long as the server's answer has at most 16 MiB, counted from what Leorna sends of each message; above that it is refused with part 4's sentence.
  - Test: `TestSmallFixesAC52OnlyWhatIsSentCounts` (`toolconnector/internal/chat/sent_ac_test.go`)
  - Verify: seven kinds of text, messages of 100 KiB, 1 MiB and 3 MiB, the most that fit and two more, against `handoff.Sent`. Part 4's 41st stays green.
  - Picture: `ac52-switch.png`.
  - Live check (agent): L21.
- AC53 (proposed): Given a server from before chat upload, when he types `leorna status`, then the line has "server too old" and not "off by company", whether the helper or the app asked the server; a company that switched uploads off still gives "off by company".
  - Test: `TestSmallFixesAC53StatusSaysThatTheServerIsTooOld` (`chatupload/small_fixes_review_ac_test.go`)
  - Verify: three servers, each read by the helper and by the app.
  - Picture: `ac53-status.png`.
  - Live check (agent): L22.

### Deliberate breaks

Every one must turn its criterion's named test red. All but K54 were run on the tried cure (`probes/breaks.py`, `probes/review-breaks.py`, `logs/breaks.log`, `logs/review-breaks.log`).

| No. | Break | Criterion |
| --- | --- | --- |
| K42 | an answer counts as being there again | 45, 47 |
| K43 | his last message counts, not the one that began the turn | 47 |
| K44 | a late answer doesn't compete: the chat typed in last is taken | 45, 47 |
| K45 | the program notes a summary of Codex | 46 |
| K46 | the script notes a summary of Codex | 46 |
| K47 | the script (and, one at a time, the program) drops Claude Code's summary too | 46 |
| K48 | the script finds the source only without spaces around the colon | 46 |
| K49 | an older Codex has no typed message | 45 |
| K50 | an empty chat causes a question | 48 |
| K51 | an empty chat has a row in the list | 48 |
| K52 | every chat without a message counts as empty | 48 |
| K53 | a chat whose last message nobody can date counts by his last typed one | part 1's 12th, "a message an hour ahead of this clock" |
| K54 | 45's rule for `leorna switch` only, or for `leorna private` only | 45, 49 |
| K55 | a tab's Codex chat and a Claude Code chat without a note never ask | 50 |
| K56, K57 | a script's chat never asks; it always asks | 50 |
| K58, K59 | the settings are not read again before a question; before a delete | 51 |
| K60, K61 | the count goes through the whole message; it stops at half | 52 |
| K62, K63 | the app stores only "off"; the helper does | 53 |

### Both sides of each number

| Number | Just inside | Just outside |
| --- | --- | --- |
| the old answer against his last turn in the new chat | in the same second, and after it: asks | 1 second before: no question |
| lines of an empty chat | 1: left out | 2: asked about |
| 10 minutes, a Claude Code chat without a note (50) | 9 and a half: asks | 10 and a half: takes the one used last |
| 16 MiB, long messages with `<` (52) | the most that fit: goes | two more: refused |
| 32 MB read for the message that began the turn | found at the edge | not found: the note's time counts, so it asks more, never less |

The first row belongs into 45's test (the first version has minutes only), the 32 MB into `TestLastTyped` in `toolconnector/codex`.

## Amendments of older criteria (for the same "go")

The installed copies `evidence/<id>/plan-approved.md` get them as before, each changed line ending with "(amended 2026-12-28, part 5)". Test names and ids stay.

| Where | Old | New |
| --- | --- | --- |
| 1k5ntzu0b0t, criterion 5 | "and only a chat start or resume of a main chat adds a line" | "and only a chat start or resume of a main chat adds a line (a summary of a chat adds one in Claude Code, none in Codex)" |
| part 1, `approved-later-words.md`, 2026-12-22 22:12 | "'a message later than that note' means a message … of his or of the AI" | the same, and: "In Codex an answer says only that the chat *can* have been on the screen; surely used here means the message with which he began a turn (part 5, D36)" |
| the same, 2026-12-23 03:25, "In one sentence" | "for each chat known here, the earliest and the latest moment it can have been used here last" | the same, and: "in Codex the earliest is the message that began its last turn, the latest its last message of either side" |
| part 1, D13 | "every chat of this folder whose note may belong to this terminal, whatever its age" | the same, and: "A Codex chat with nothing in it is not in the list (part 5, D38)" |
| part 3, Q1 ⭐ A and D20's table, "No note of this terminal, both tools: stays (Q1)" | "takes the newest chat when no other changed in the last 10 minutes" | the same, and: "With `leorna private`, while Codex has not run the hook, the 10 minutes count across both tools, and a script's chat used last is asked about (part 5, D40)" |
| part 4, criterion 42 | names `leorna switch`, "Upload now" and the switched-off button | stays; `leorna status` is the 53rd |

**These stay word for word, and hold:** part 1's 12th, 14th and 16th, part 3's 29th, part 4's 33rd and 34th, and 1k5ntzu0jhu ("a switch takes the chat of the terminal you type in … If it could be more than one chat, it shows a list and you choose"). This part makes 16 true where it wasn't.

**Approved tests that change.** Tried with the cure: every test of `chatupload` that runs without a server and without real tools, in two parts, with one red, the first row here (`logs/full-chatupload-first-part.log`, `logs/full-chatupload-the-rest.log`); the pick table ran with its old model. Any further one is reported to the main session before it is touched.

| Test | Change |
| --- | --- |
| `chatupload/terminal_hook_test.go:62`, `hookInputs` (1k5ntzu0b0t, 5: program and script) | "a chat compact" is noted for Claude Code only; the count in the last log line |
| `chatupload/terminals/notes_test.go:23` | the same, for the function that knows the tool |
| `chatupload/small_fixes_time_ac_test.go:71`, `says` (the made-up chats of part 1's 12 and 16) | **No expected answer changes.** For Codex it wrote one message, in turn his or the AI's, with no turn around it, so half of the stories were "an answer nobody asked for". It writes his words and the answer, both at that time. Without this about 60 cases turn red, with it none |
| `chatupload/small_fixes_pick_table_ac_test.go`, `tableLocator`, `pickStory` | the table gets a second time for each Codex chat, when he began its last turn (the same as the last message, or earlier). Its own answer in `lastHere` and `may` follows D36. New numbers in `tableSizes`: the complete table once with `LEORNA_FULL_TABLE=1`, then the short one. Five more named daily rows: the first five of the case table |
| `chatupload/terminal_script_note_test.go:28`, `listLocator` in `chatupload/small_fixes_pick_table_ac_test.go:1352` | the made-up locators get the new method |
| `chatupload/real_tools_ac_test.go:281`, `chatupload/mac_real_tools_ac_test.go:187` | "Astra default" |
| `chatupload/small_fixes_private_asks_ac_test.go:93` (part 4's 33rd; R1-8) | instead of `t.Skip` when the second goes over: make the PC and the note again, at most five times, then fail |
| `scripts/small-fixes-errors-ui.test.cjs:124` (part 4's 44th; R1-5) | a second, good action after an unread list says no more than its own line (J09, J10); two open folders, the second unread (J15) |
| `scripts/chat-upload-ui.test.cjs`, the hint on the button (part 4's 42nd; R1-5) | paused with an old server: "Uploads are paused." (J06) |

`desktop/rewound_codex_ac_test.go:146` calls `terminals.ParseInput(r)`: keep that signature. Known before this part: "a copy, used after the known one came, and Leorna added more than what is read" in part 1's 12th has 2 seconds of room and can turn red on a busy PC, for Claude Code as well.

**README** (line numbers of the base): 1643-1660, "Which chat is this terminal's": after "A message is what you or the AI wrote": "In Codex an answer can also come in a chat you have left (`/new`, `/resume`, "Run in background"). So there the message with which you began a turn says that you were in the chat, and an answer that came later says only that you may have been: then the list is shown." After it a new point: "**Going back in Codex without typing.** Codex writes nothing down when you go back to a chat. Until you type in it, Leorna takes the chat you typed in last, and names it. To mean the other one, type a message first or use `leorna private codex <id> on` or `--chat <id>`." 1578-1595, the hook: "Codex also runs it when it sums up a chat; that is not noted." And one sentence that an empty Codex chat is in no list.

**The CTO's guide** (`docs/context-switching-review-guide.md`), its own last commit, every `path:line` read again: line 321 ("Codex 0.180.0 is out and was not tried"), 328 (the hook: what `compact` is), B16 (426) and 493 (R1-2: "a chat that a script made is no longer taken" holds as long as the folder has a Claude Code chat; what stays: a chat opened before the hook was on, used more than 10 minutes apart), D-11 (463), line 505, the head and counts, and the known gap of "Not in this part".

## Tasks

Skills: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`. Read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. In every task: the named test first, red on the base for its reason, then the change, then the older tests of the table above. One commit each, `fix(1k5ntzu0vj1): …`, no AI attribution, never `CLAUDE.md`. At most 8 processors, heavy runs through `turn.sh` under the memory cap, an empty HOME.

1. **The tests' text** (D39): two lines, so that every real-tool test runs with both versions.
2. **The made-up chats** (`says`): alone, all of part 1's 12 and 16 green on the base's program.
3. **Being there** (45, 47): `LastTyped` with its own table test `TestLastTyped` in `toolconnector/codex` (his message; an answer after it; words typed into an answer; a turn with no words of his; a command with `!`; Leorna's messages, one and many, at the end and in the middle; no turn marks; a time ahead of the clock; 32 MB), then `surely`, the interface, the pick table with its complete run.
4. **The summary** (46): `terminals/notes.go`, `terminal_hook.go`, `command/wsl.go`.
5. **Empty chats** (48): `switch_locate.go`, two places, and `toolconnector/codex/split.go`.
6. **The real tools** (49), with both versions.
7. **Which chat, without notes** (50, R1-1): `private_here.go`.
8. **A pause at once** (51, R1-3): `sent_before.go`, `helper_threads.go`.
9. **The count** (52, R1-4): `toolconnector/internal/chat/chat.go`.
10. **The old server in `status`** (53, R1-6): `store.go`, `settings.go`, `runner.go`, `view.go`, `status.go`.
11. **The test rows** (R1-5, R1-8): tests only. Break the page as J06, J09, J10 and J15 did: each must be red now.
12. **README, the smaller READMEs, then the CTO's guide** (with R1-2) as the last commit.
13. **Gates and pictures:** `make check`, the page tests, the tests that need a server, `GOOS=windows go vet`, the breaks K42 to K63, the real-tool tests of the older stories once with 0.180.0 (they were green but for the text), one picture for each criterion.

Order: 1 to 6 first, 7 to 11 each its own commit. The tried cure adds about 120 lines in 9 program files for the wrong chat and about 70 in 9 for tasks 7 to 10; most of the work is the table and the real-tool test. Escalate to Full only if the choice of the chat needs another rule than D36 and D40.

## Which stories are judged again

| Story | Criteria | Why |
| --- | --- | --- |
| 1k5ntzu0vj1 part 1 | 12, 14, 16 | the rule for the chat used last; the made-up chats; 14 only because its switch uses the same choice |
| 1k5ntzu0vj1 part 3 | 29 | same list |
| 1k5ntzu0vj1 part 4 | 33, 34 | same list, `own.surely()` decides what "used after it" is, D40 stands beside D26; 33's test changes |
| 1k5ntzu0vj1 part 4 | 35, 41, 42, 44 | the round, the count, the stored rule; 42's and 44's page tests get rows |
| 1k5ntzu0b0t | 1 to 5, 9 | the hook, the script, the chat of this terminal |
| 1k5ntzu0b0u | 14 | `leorna private` |
| 1k5ntzu13x7 | 5 | the same choosing code. Mac only, can't run on this PC |

If part 4 isn't judged yet when this is built, 29, 33 and 34 are judged once, on the joined head. For all others code and tests stay the same and run again in `make check`.

## What must be seen live

On a new Windows build of the reviewed head, added to `evidence/1k5ntzu0vj1/part4/builder/live-steps.md`, with its server, rules and clean-up. **Both versions of Codex are needed**, each in a folder of its own that only the test's terminals have on PATH; his own Codex isn't updated or changed. The answers must come late: a task like "count slowly to 200, one line each", or the stand-in for the AI that waits.

| Step | Do and see | Criterion |
| --- | --- | --- |
| L14 | Windows, Codex 0.180.0, folder Trip. A long task; `/new`; a short question; wait until the first answer is there (its file grows and ends). Leave Codex. `leorna switch claude`: both chats, Enter twice: "Nothing was sent.", the server's count stays. `leorna private`: both chats, his number marks the right one; check it in "What uploads". Then `codex resume` of the second, one more message, leave: no question, that chat | 45, 49 |
| L15 | The same with a chat long enough that Codex sums it up in the background (or `/compact` typed in it right before `/new`). The notes file gets no line for it. Once in PowerShell, once in Ubuntu | 46 |
| L16 | A long task, words with Enter while it answers, `/new` at once, a question there. When the words stand in the old chat: asks | 47 |
| L17 | One chat, leave Codex, open it again, type nothing, leave, wait 90 seconds: `leorna private` marks the chat with no question. No "Untitled chat" anywhere | 48 |
| L18 | Codex 0.179.0, once in Ubuntu: Ctrl+C during the answer, "Run in background", `codex`, a question, wait: asks | 49 |
| L19 | Hook on, Codex says "Continue without trusting", a Claude Code window opened before the hook was on. `codex exec` in the folder, then `leorna private`: both chats. The same with a Codex tab a minute later: both chats | 50 |
| L20 | Several older chats with copies, the helper started, and Pause clicked at once: the server's log names at most the one chat already asked about. If the click comes too late, start the helper again; the test's picture proves the exact moment | 51 |
| L21 | A chat with 16 pasted web pages of 1 MB each: `leorna switch codex` brings all of it; with 25 pages part 4's sentence | 52 |
| L22 | `server.py` answering as an old server: `leorna status` says "server too old" | 53 |
| L1, L6 again | the lists of part 4 look as before | 29, 33, 34 |

## Risks

- **A list when both tools were used in the last 10 minutes** and Codex never ran the hook: it goes away when he trusts the hook, as the line above the list says.
- **More questions.** Everybody who lets Codex work in one chat and types in another gets a list when an answer ended after his last message. On Windows that also holds for two tabs in one folder, because Codex's notes there name no tab: today Leorna takes the chat with the last answer, right or wrong by chance.
- **Codex's lines may change.** `task_started` and `source` are not documented. If a later version stops writing the first, D36 falls back to his last typed message; if it stops the second, the summary is noted again as today. The real-tool test of 49 would show the first.
- **The file of a chat on the screen:** D38 stands on Codex writing it only with the first message, seen in both versions. Should a later version write it at once, a chat with nothing in it is still nothing to keep private; his first message brings the note.

## Not in this part

- **One chat open in two terminals** (`two-tabs`): he opens the same Codex chat in a second terminal, goes on with `/new` in the first and types in the second. In the first terminal Leorna then takes the chat of the second, and names it. Codex runs no hook for the second opening, so no note says it. 0.179.0 does the same. Rare, so it goes to the follow-ups, not to a new card.
- **Going back without typing:** Q1.
- **A chat's traces while Codex has it loaded** (`shell_snapshots`, `thread-writer-locks`): they would show some of the cases of Q1, but Codex removes them a minute after the chat is left, and nothing describes them.
- **Raising the version Leorna names as tested:** the tester's run of 2026-12-28 with 0.180.0 decides that, not this part.
- **R1-7** (the old name's registry entry) stays on the follow-up list. **R1-9** is about `live-steps.md`, outside the repository: whoever adds L14 to L22 there corrects L6's heading ("… changed in the last 10 minutes:"), adds "after any abort: do After", and lets `down` delete `cert.pem` as well.
