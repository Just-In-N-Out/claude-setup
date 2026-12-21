# Codex chats where you went back to an earlier message can be switched

Card 1k5ntzu0vgd · bug · Sprint 13 · Full pipeline · repo `leorna-client` only · size **M**
Planned 2026-12-21. Code read at `d0266371f0e55a5b0b87474860375864b61dadf9`. Siblings read at 1k5ntzu0v9x `6c49b76` and 1k5ntzu0v99 `0b1a019`; both are still being built.

**Real use: Justin works in Codex on a long chat that was compacted. He goes back to an earlier message, writes it differently and goes on. Later he goes back again, once to his very first message. Each time he runs `leorna switch claude` and reads the chat in Claude Code from top to bottom. Leorna's background upload is on the whole time.**

## Questions for Justin

"Go" takes the ⭐ answers and the criteria below.

**Q1. Chats made with `/fork` in Codex.** A forked chat also keeps its first part in another file. Today Leorna copies only the part after the fork.
- ⭐ **A. In this card the switch stops and says so. Joining them is a small card of its own.** A fork is a new chat. If you marked the first chat private, joining would upload its messages under the new chat's name. That needs its own rule and tests.
- B. Join them in this card too. About 150 lines more, with the private rule.

**Q2. Old chats, from Codex versions before "two files".** Codex 0.117 and 0.140 wrote a mark, "the last N turns were taken back", in the same file. Leorna ignores the mark, so it copies the taken-back messages too (read from the code, not run).
- ⭐ **A. The switch stops and says so.** You never get a wrong copy.
- B. Leave it as today: the copy works, but has extra messages in it.

## Playback

You go back to an earlier message in Codex. Codex starts a second file for the same chat. Leorna must treat the two files as one chat. The copy must show exactly what Codex shows. The server must not keep the messages you took back.

## The real format (proven with Codex 0.179.0)

Real Codex, scratch home, stand-in AI, made-up text. Receipts: `evidence/1k5ntzu0vgd/planner/codex-0179-files.txt` and `join-rule-on-real-files.txt`.

**The file name.** The first file is `rollout-<time>-<chat id>.jsonl`. Every later one is `rollout-<time>-<chat id>_<file id>.jsonl`. The chat id never changes.

| What he does | New file | First line's `history_base` | Screen after it |
|---|---|---|---|
| Goes back once | yes | first file, up to that point | messages before the point |
| Goes back again, in the new part | yes | the **second** file, up to that point; that file points to the first | the same rule, over three files |
| Goes back, sends nothing, closes, resumes | yes, with no message in it | the file before | messages before the point |
| Goes back to the **first** message | yes | **none** | empty, then only new messages |
| Resumes and writes | no | – | added to the newest file |
| Compacts before or after | no | – | nothing disappears |
| `/fork` | yes, with a **new chat id** | the first chat's file | the whole chat |
| `/side` (a side question) | yes, new chat id, `attached_thread: true` | the main chat's file | only the side question |

- Old files are never changed. The newest file is the chat.
- `history_base.thread_id` is a **file id**, not a chat id. The name misleads.
- Going back to the first message can only be seen in the file **name**. 1k5ntzu0v9x looks for `history_base`, so it misses this case.
- **First file moved to the archive folder:** Codex still opens the chat whole (run).
- **First file gone:** Codex refuses: "invalid paginated history lineage … missing source rollout" (run).
- **A chat Leorna wrote** cannot go back at all. Codex says "thread/revert only supports paginated threads" and changes nothing (run).
- **Older Codex** (read in its public source, not run): 0.160.1 and 0.165.0 already write two files. 0.117.0 and 0.140.0 write the mark of Q2.

## What happens today

I ran the code of `d026637` on these real files: `base-probe-d026637.txt`, test in `tools/base_probe_test.go.txt`. Codex shows Q1, Q2 edited, Q5, Q6, Q7 with their replies: 10 messages. The first four rows were run (the offer and the hook use the same `--chat` path); the last two are read from the code.

| Route | What it does | Where |
|---|---|---|
| `leorna switch` in the folder | only the part after going back: 8 of 10 messages, no first message | `chatupload/switch_locate.go:109-157`, `toolconnector/codex/tail.go:138-203` |
| `leorna switch --chat <id>`, the usage-limit offer, the terminal hook | the **old** chat, with the taken-back messages | `ByID`, `switch_locate.go:159-177`: the name must end in `-<id>.jsonl` |
| Continue and Share | the **old** chat; the list shows the chat once per file | `toolconnector/codex/chats.go:23-77`, name rule at `:101` |
| Background upload | the two files fight for one place. Every run sends the other one again, from number 0. The server changes back and forth for ever, and can hold a mix of both | `chatupload/store.go:210` (one path per chat), `runner.go:472-474` |
| What uploads | one line per chat, but each look moves it to the other file | `chatupload/discover.go:32-78` |
| `leorna private codex <file name>` | takes `<chat id>_<file id>` as the id, so the mark never fits a chat | `chatupload/main.go:377-402` |

**Root cause:** Leorna takes one file for one chat. Nothing reads the file id in the name, or `history_base`.

**Claude Code:** going back (Esc Esc) stays in one file, and 1k5ntzu0v9x covers it (its D5 and sixth criterion).

## Design

**D1. One chat, one entry.** `codex.AllRolloutFiles` returns one file per chat: the one with the greatest file id. File ids are made from the time, so the greatest is the newest; a changed clock or time zone in the name does not matter. The entry also says how many files the chat has. All routes use this list: switch, offer, hook, What uploads, background upload, and the WSL window of 1k5ntzu0v99. `Connector.rolloutFiles` uses it too.

**D2. The join rule** (the same as Codex's own). New file `toolconnector/codex/parts.go`.
1. Start with the newest file. Its messages come last.
2. If its first line has `history_base`, find the file with that file id, first in `sessions`, then in `archived_sessions`. Take only its first `end_byte_offset` bytes.
3. Do the same for that file. Stop at a file with no `history_base`.
4. Check each join: the file is long enough, the part ends with a full line, and that line's `ordinal` is `end_ordinal_exclusive - 1`. A file is never used twice.

I ran this rule on all 8 real files. Seven results match what I saw on the Codex screens. The eighth is the `/side` file, where Codex hides the main chat on purpose (D6).

**D3. The reader.** `ReadTail` walks the parts in order. Its saved state gets the file id it is in. While it is still in an older part, it reports position 0 for the newest file, so the upload knows it is not finished. `ReadChat` (Continue, Share) uses the same reader. So the switch, Continue and Share cannot differ.

**D4. What the server must hold.** Exactly the joined list. Numbers only go up on the server, and it cannot make a list shorter. So:
- A new file for a chat starts the upload again from number 0. The server replaces by number.
- When the joined list is shorter than what was sent before, the numbers that are left over get an **empty** message with the role `system`. Later messages overwrite them.
- How many are left over? The saved number is not enough: after today's back and forth it can be too small. Leorna counts the longest list that any file of this chat gives. No version ever sent more than that.
- One more empty message goes at a higher number than ever before. Without it the server keeps its own summary of the chat, made from the old messages.
- The position is saved only after the empty messages were accepted.
- **Chats already uploaded wrongly:** the saved state remembers how many files the chat had. A chat with two or more files and no such note is sent once more, even if no file changed.
- The switch already ignores numbers above its own count (`heldBelow`, `switch.go:645`). Continue does not (`handoff/send.go:73`): it must keep only the numbers it just sent.

**D5. When Leorna cannot join.** It writes nothing, sends nothing and opens nothing. These sentences replace the one of 1k5ntzu0v9x:
- First part missing or changed: `This Codex chat went back to an earlier message, and the file with its first part is missing or changed. Nothing was copied.`
- `/fork` (Q1 A): `This Codex chat was made with /fork, and Leorna cannot copy such a chat whole yet. Nothing was copied.`
- Old mark (Q2 A): `This Codex chat went back to an earlier message in an older Codex, and Leorna cannot copy such a chat whole yet. Nothing was copied.`

The background upload skips a chat with a missing part, and the server keeps what it has. Forked and old-mark chats upload as today.

**D6. `/side` is not a chat to switch to.** It has the newest file, so `leorna switch` would pick it and then stop. The switch passes over files with `attached_thread: true`. Codex's own list does the same.

**D7. Upload choices stay.** The choice belongs to the chat id, so "private" holds for all its files. A chat's start time becomes the time of its first joined message, never later than the saved one, and the choice is checked again before anything is sent. A pasted file name gives the chat id without `_<file id>`.

**Control plane: no change.** It replaces a message sent again with the same number, and it accepts an empty text and the role `system` (`internal/knowledge/model.go`, `ValidMessage`).

## Acceptance criteria (all proposed; the card has none)

Shared rules for the tests: fixtures have the real format of `codex-0179-files.txt` (ids, ordinals, byte offsets worked out by the fixture itself). The expected lists are written out in the test. Copies are read as raw JSON lines, never with Leorna's reader. The switch direction is Codex → Claude Code; the other direction never reads a Codex chat.

- AC1 (proposed): Given a Codex chat where he went back once, twice inside the new part, with nothing sent after it, or to the first message, also with a compaction before and after, and also with the first file in the archive folder, when he runs `leorna switch claude` in the folder or with `--chat <id>`, then the copy holds exactly the messages Codex shows, each once and in order, and the chat is offered once.
  - Test: `TestAC1ARewoundCodexChatIsCopiedAsCodexShowsIt` (`chatupload/rewound_codex_ac_test.go`). One case per situation, each run both ways. A `/side` file newer than the chat is in one case. All files in the Codex home are compared before and after.
  - Verify: the test prints each list; compare with the table above.
  - Live check (agent): make the chat in real Codex, switch it on the live server, compare both screens from top to bottom.
  - Mutants that must fail: take the oldest file; cut one message early; cut one late; follow only one `history_base`; ignore the archive; join the first file after going back to the first message; pick the `/side` file; list the chat once per file.
- AC2 (proposed): Given background upload is on, when he goes back once, twice or to the first message and writes on, then after the next run the server holds exactly the joined list, no number holds a taken-back text, its highest number is higher than before, and the run after that sends nothing. The same is true, without any new message, for a chat that an older Leorna already uploaded wrongly.
  - Test: `TestAC2TheServerKeepsNoTakenBackMessage` (`chatupload/rewound_codex_ac_test.go`). The old state is made as `d026637` leaves it: both file orders, with the real saved position. One case has a joined list shorter than the old one. One case stops the server between the messages and the empty ones. One case needs several runs because of the read limit.
  - Verify: the test prints the server's list, number by number, before and after.
  - Live check (agent): upload with a build of `d026637`, then run the new helper; look at the chat on the server's pages.
  - Mutants: no empty messages; one too few; trust the saved number; save the position before the empty ones; no higher number; no resend of an unchanged old chat; send again on every run.
- AC3 (proposed): Given the chat that went back twice, when it goes through the usage-limit offer's own words, the terminal hook's id, Continue, Share and then Import, or the WSL window's list and Share, then each result holds the same messages as the first criterion's list, also when the server still held the longer old chat. Continue, What uploads and the WSL window show the chat once, with its real first message as title.
  - Test: `TestAC3EveryRouteTakesTheWholeRewoundChat` (`desktop/rewound_codex_ac_test.go`). One case per route, through the app's own bridge. Lists compared whole with the written-out list.
  - Verify: the test prints one list per route.
  - Live check (agent): the real pages in headless Chrome, each route once.
  - Mutants: the old name rule in `ByID`; the old name rule in `ReadChat`; Continue keeps the server's extra numbers; one list not grouped.
- AC4 (proposed): Given a Codex chat Leorna cannot join (first part missing, cut short, or changed at the join; made with `/fork`; with the old mark), when he uses `leorna switch`, Continue or Share, then he reads exactly the D5 sentence for that case, no file is written, nothing is sent and nothing opens. For a missing part the background upload leaves the server's list as it was.
  - Test: `TestAC4AChatThatCannotBeJoinedIsNeverHalfCopied` (`desktop/rewound_codex_refused_ac_test.go`). One case per reason and route. Text compared whole; every file, every request and the server's list before and after.
  - Verify: read the printed sentences.
  - Live check (agent): move the first file away, run the switch, take a picture, put it back.
  - Mutants: copy the newest part alone; skip the length check; skip the `ordinal` check; swap two sentences; ignore the old mark; background sends the newest part alone.
- AC5 (proposed): Given a chat marked private, by its id or by the name of its second file, or a chat that began before he chose "new chats only" and that Leorna first finds after he went back, when the background upload runs, then no message of it is sent. When he then picks the older chat, the whole joined list is sent.
  - Test: `TestAC5GoingBackChangesNoUploadChoice` (`chatupload/rewound_codex_choice_ac_test.go`). It reads every request body.
  - Verify: the test prints the number of requests per chat.
  - Live check (agent): mark the chat private by file name, go back, wait for a run, look at the server.
  - Mutants: keep `_<file id>` in the id; use the second file's start time; check the choice before the start time is corrected.
- AC6 (proposed): Given real Codex 0.179.0 and real Claude Code, when a chat with a compaction goes back twice, then once to the first message, and is switched each time, then the Claude Code screen, read from top to bottom, shows the same messages in the same order as the Codex screen.
  - Test: `TestAC6RealCodexAndClaudeCodeShowTheSameRewoundChat` (`chatupload/rewound_real_tools_ac_test.go`). It runs only with `LEORNA_REAL_TOOLS=1`: stand-in AI, scratch homes, tmux. It reads screens, not files, and fails when a tool is missing.
  - Verify: run it with the switch set; keep the screen texts.
  - Live check (agent): the first live run does this on the live server.
  - Mutants: the mutants "cut one message early" and "take the oldest file".

There is no `(live)` criterion: an agent can check everything.

## Tasks, in build order

Failing test first, then the change, then the package's tests, then one commit `fix(1k5ntzu0vgd): …`. The planned tests must fail on the base; `base-probe-d026637.txt` shows the wrong results for the first three.

1. **Names and parts** (`toolconnector/codex/parts.go`, unit tests): read the ids from a name, group files, find a file by its id, build and check the chain. Start from `tools/join.py`.
2. **Reader** (`tail.go`): walk the parts; the state's new fields; the reason a chat cannot be joined; the old mark; `attached_thread`.
3. **List** (`AllRolloutFiles`, `Connector.rolloutFiles`, `Chats`, `ReadChat`, `sources.go`).
4. **Switch** (`switch_locate.go`, `switch.go`): `ByID` by chat id; pass over `/side`; the D5 sentences. Change the two-file case in 1k5ntzu0v9x's `TestAC4TheTerminalSaysWhatWasCopied`: that chat is now copied. Say so in the commit.
5. **Upload** (`runner.go`, `switch_sync.go`, `discover.go`, `handoff/upload.go`): start again on a new file, empty messages, resend of old chats, start time and choice.
6. **Continue and Share** (`handoff/send.go`, `desktop/handoff.go`): keep only the numbers just sent; the sentences on the page.
7. **`private` and `delete` by file name** (`main.go`).
8. **Real-tools test**, from `tools/` (`cx.sh`, `t.sh`, `back.sh`, `mk.sh`, `dump.py`). Read each script first.
9. **README**, then full gates. Stop at `ready-for-review`.

**First step after the build, before review 1: the first live run.** A fresh agent follows the "Real use" line on the live server, with a long chat shaped like Justin's, and writes `evidence/1k5ntzu0vgd/live-first/report.md`. A fixer gets the findings before review 1.

**Size:** about 450 lines of code and 1,000 lines of tests, in about 14 files.

## Base, order and shared files

- **The build starts on the accepted head of `feat/1k5ntzu0v9x-switch-word-for-word`**, with 1k5ntzu0v99 combined in. `main` is never merged in.
- **Can start now:** task 1 only, from `d026637`. It is one new file and touches nothing else.
- **Must wait for 1k5ntzu0v9x:** tasks 2 to 9. That card changes `tail.go`, `runner.go`, `switch.go`, `ReadChat` and the stop sentence.
- **Must wait for 1k5ntzu0v99:** the WSL part of the third criterion. Its `window_wsl.go` reads through `sources.Files` and `readTail`, so it needs no fix of its own.

| Sibling | Shared files | Order |
|---|---|---|
| 1k5ntzu0vgc (switching back) | `switch.go`, `switch_locate.go`, `codex/tail.go`, `codex/inject.go` | **After this card.** It writes into the original chat, so it must write into the newest file |
| 1k5ntzu0vge (Import for WSL) | `desktop/handoff.go`, other functions | Any order |

The plan of 1k5ntzu0vgc was not written yet when this was saved. Its files here are my guess.

**For the builder of 1k5ntzu0v9x, now:**
- Its stop looks at `history_base`. So it also fires after `/fork` and `/side`, with the wrong words. After `/side`, a plain `leorna switch` stops although the main chat is fine.
- It does not fire after going back to the first message. The background upload still goes back and forth there.
- Continue downloads all numbers the server has. When the list got shorter, the taken-back end comes back (`handoff/send.go:73`). This can break its sixth criterion for Claude Code too.

## Security and privacy

- Taken-back messages leave the server's current list. The database removes the replaced rows later, by itself.
- Nothing is sent that Codex does not show. All text still passes the secret check.
- Files are looked up by id, only inside this Codex home, without following links. An id that is not a plain id is refused.
- Leorna only reads the chat files. It never changes, joins or deletes them on disk.
- Evidence holds made-up text only.

## Windows and WSL

- Shared Go code, no new system calls.
- Finding an older part means reading the folder names again. This happens only for chats with `history_base`. Through the WSL share it is slower; measure it in the live run.
- An older helper program beside a new `leorna` would go back to the old way until it is replaced. The app replaces both together.

## Risks

- **Codex can change this format.** Then the checks of D2 stop the copy with a sentence, and the sixth criterion's test shows it. Run it when Codex updates.
- **Each time he goes back, the whole chat is sent once more.** Fine for text; tool output is never sent.
- **The server's own summary of a chat** is made again only when the highest number grows. After he goes back in a long chat, it can be behind until the chat is long again. The copy does not use it.
- **Empty messages** count in the server's message numbers. Look at the chat's page in the live run.

## Assumptions

- The greatest file id is the file Codex opens. True in all my runs. Codex itself keeps the path in a small database, which Leorna does not read.
- Going back to the first message and sending nothing: the chat is empty, the switch says it has no messages, and the server keeps the old list until he writes.
- I did not run forking in Claude Code. I expect it to copy all lines into a new file, which Leorna reads whole.
- I did not run the older Codex versions, or a real control plane with empty messages. Both are from their code.

## Left out, and follow-ups

- `/fork` chats joined, with the private rule (Q1).
- The old "last N turns" mark followed exactly (Q2).
- Going back inside a chat Leorna wrote: Codex refuses, because Leorna writes the older format.
- Compressed files (`.zst`): off in Codex 0.179.0. A compressed first part counts as missing.
- The usage counters (`usage/items_codex.go`, `usage/measurements.go`) read all files, as today.

## Done means

- All six criteria pass on the reviewed head and fail on the base, each with a picture.
- The first live run is done, and its findings are fixed or listed.
- Full gates are green. No push, no PR and no ClickUp post without Justin's word.
