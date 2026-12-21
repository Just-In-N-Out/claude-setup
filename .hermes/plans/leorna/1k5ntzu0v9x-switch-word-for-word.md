# Plan: a switched chat reads the same, word for word (1k5ntzu0v9x)

Planned 2026-12-21. Bug, Full pipeline, first priority. Repo: `leorna-client` only.
Base: `bacd80cc82b8d5034770bae58b9d228e05a2add4`. Branch: `feat/1k5ntzu0v9x-switch-word-for-word`. Built before 1k5ntzu0v99.
Tested with: **Codex 0.179.0** and **Claude Code 2.1.354** in scratch homes, with a stand-in for the AI. All chats were made up.

**Real use: Justin switches a Claude Code chat of several days (62 MB, summarized 13 times, 170 of his messages, 20 of them typed while the tool worked, and 407 replies) to Codex with `leorna switch codex`, reads it from top to bottom, writes two messages, and switches back with `leorna switch claude`. An agent does the same with a made-up chat of that size and shape, and with a chat that real Claude Code made and summarized twice.**

## Questions for Justin

"Go" takes the ⭐ answers.

1. **A long chat: what does the AI get?** You will see every message in all cases. This is only about what the new tool's AI reads.
   - ⭐ **A. The newest part (256 KiB of text, about 65,000 tokens) plus the chat's own last summary.** This is how both tools treat a long chat themselves. It costs the same as today, and there is room left to work.
   - B. Everything. The text you can see in your chat is 483 KB, so about 120,000 tokens. Codex has 272,000 for this model, so over 40% is gone before you type. A chat three times as long does not fit at all.
2. **"Continue my chat" and "Share" refuse a chat file over 32 MiB, so they refuse your 60 MB chat.** Fix it here?
   - ⭐ **A. Yes.** Most of such a file is tool output that is never copied. The limit moves to the text of the messages.
   - B. No, a separate card.
3. **A Codex chat where you went back to an earlier message.** Codex 0.179.0 then starts a second file, and Leorna reads only one of the two. Joining them also changes the background upload.
   - ⭐ **A. In this card the switch stops and says so. Joining the files is its own card, right after.** You never get a wrong copy.
   - B. Join them in this card. It gets clearly bigger, and the main fix comes later.

## What was asked

Justin switched a long Claude Code chat to Codex. The copy was not the same chat. He wants the same messages, in the same order, nothing he never saw, and a clear word when anything is missing.

## What I found

**The words of each copied message were right.** The coordinator compared his real copies: 207 of 207 and 217 of 217 were the same, character for character. The problem is which messages are copied and which are shown. There are six causes. The live checker measured the first switch of his real chat (`evidence/ctxsw-real-use-2026-12-21/report.md`, steps 1 and 2); those are the numbers here.

1. **Hidden text is copied as his message.** `chatEvent` in `toolconnector/claudecode/chats.go:194` keeps every `user` line that is not `isMeta` or `isSidechain`. Claude Code also writes its hidden summaries, interrupted markers, agent notices and command output as `user` lines. The chat has 13 summaries. His copy held 5 of them, 109 KB, plus 2 notices, 1 interrupted marker and 2 raw commands.
2. **Old messages are cut.** `chatupload/switch_budget.go` keeps the first message and the newest that fit in 256 KiB. His copy had 49 of 170 messages and 163 of 407 replies. The summaries took 42% of that room. Without them about 310 of his 577 messages would fit (estimate), so removing them is not enough. Each switch of a full copy also dropped its oldest message again.
3. **Codex 0.179.0 folds replies in the copy.** When several replies follow one message, it shows only the last one and a line "▸ 2 previous messages". In a made-up copy, 254 of 389 replies were folded away. The cause is a missing mark: `renderRollout` (`toolconnector/codex/inject.go:121`) writes replies without `phase: final_answer`. With the mark, all 389 show. **This is new: a full copy would still look incomplete without it.**
4. **Messages typed while a tool runs are lost.** Claude Code shows them as his, but saves them as an `attachment` line (`queued_command`). The reader skips that type. He lost all 20 of them, and they were never uploaded.
5. **Messages he took back are copied.** After Esc Esc and "Restore conversation" they leave the screen but stay in the file.
6. **A reply he never saw is copied.** Claude Code writes "No response requested." for itself, as a reply with the model `<synthetic>`, and never shows it.

**He was told too quietly.** One terminal line says "The chat is long…" (`chatupload/switch.go:428`), and the tool's full screen covers it after about 2 seconds. Its end, "All of it is stored in Leorna.", is also not true: messages typed while the tool worked, pictures and tool work are not there. The sentence inside the copy goes only to the AI.

**Why the limit exists.** Story 1k5ntzu0b0q, plan Q5, D7 and AC8, commit `81baf6b`. The largest chat then was 1.86 MiB of text, about 470,000 tokens, which fits in no tool. The reason is right for the AI. It was wrong to apply it to what he sees.

**The flashing is closed.** An old Codex screen (0.165.0) was talking to a newer Codex background server (0.179.0). It stopped when both were 0.179.0. A long copy keeps Codex no busier than an empty chat: 0% of a core and 0 bytes to the screen in 40 idle seconds, on both versions. No AC.

### Why every earlier check missed this

- `switchAC1` to `switchAC8` (`chatupload/switch_ac_test.go`), and the live tests that run the same bodies, use short made-up chats with plain text and tool results. None has a summary, a queued message, a paste, a command, an interruption or a rewind.
- `copyTexts` (`chatupload/switch_harness_test.go:336`) reads the copy with the same Leorna reader that read the original. A mistake in the reader is on both sides, so it cancels out.
- The old AC8 (1,200 messages) checked that the cut happens. It approved the bug.
- Nobody compared the two screens.

**How this plan closes it:** the tests read the files as raw lines, never with Leorna's reader. AC8 drives the real tools and compares their screens. The first live run comes before review 1.

## What counts as the chat he sees

Checked on the screen of real Claude Code after `--resume`.

| Line in Claude Code's file | On his screen | Today | After |
|---|---|---|---|
| Typed message | his message | copied | copied |
| Typed while a tool ran (`attachment`, `queued_command`) | his message | **lost** | copied |
| Reply text | reply | copied | copied |
| Pasted text | the text, without tags | tags copied | text only |
| Slash command | `/compact keep names` | raw tags | `/compact keep names` |
| `!` command | `! git status` | raw tags | `! git status` |
| Hidden summary | nothing | **as his message** | hidden, for the AI only |
| "[Request interrupted by user]" | a small notice | as his message | not copied |
| Agent or background notice | a small notice | as his message | not copied |
| Output of a command | under the command | as his message | not copied |
| "No response requested." (`<synthetic>`) | nothing | as a reply | not copied |
| "API Error: …" (`isApiErrorMessage`, `<synthetic>`) | a small notice | as a reply | not copied |
| Any other `<synthetic>` reply, such as the ones Leorna writes | reply | copied | copied |
| Messages he took back | gone | copied | not copied |
| Tool steps and results, thinking | folded | not copied | not copied |
| Picture | `[Image #2]` in his text | text only | text only |

| Line in Codex's file | On his screen | Today | After |
|---|---|---|---|
| Typed, also while it works; replies, also before a tool | shown | copied | copied |
| `!` command (`CommandExecution`, `source: user_shell`) | "You ran git status" | lost | `! git status` |
| "Context compacted", interrupted, settings, tool steps | notices | not copied | not copied |
| Second file after going back (`history_base`) | one chat | one of two files is read | question 3 |

Secrets stay replaced by `[removed secret: …]`. That is on purpose.

## Design

**D1. The reader decides once what a line is.** All four routes use the same reader, so one fix covers `leorna switch`, the usage-limit offer, Continue my chat and Share. A new file `toolconnector/claudecode/seen.go` holds the rules. A working prototype is in `evidence/1k5ntzu0v9x/planner/tools/seen.go.txt`; its result matches the real screen line for line.
- A hidden line that has a number today keeps it, with the role `system`. So a chat never gets shorter on the server. The role must be exactly `system`: the server turns any unknown role into `user` (`internal/knowledge/model.go`, `NormalizeRole`).
- A line marked `origin.kind: human` is never hidden. Text he typed that only looks like a tag stays as he typed it. The one exception is a line that is nothing but command tags, because `/init` carries that mark too.
- A reply is hidden only when it has `isApiErrorMessage`, or when its model is `<synthetic>` and its whole text is "No response requested.". Never by the model alone: Leorna's own copies use `<synthetic>` for every reply. Seen on screen: `planner/synthetic-replies-on-screen.txt`. This rule is not in the prototype yet.
- **The chat's name.** `switchTitle` (`chatupload/switch_locate.go:182`) reads the same first message, so the paste tags leave the name too. It follows the same rule as the next line.
- `chat.FirstUserTitle` skips a message that is only a `/command` or `! command`. Otherwise the prototype titles a chat "/model" (`TestChatsListsTheProjectsConversationsNewestFirst` catches it).

**D2. Chats already on the server are sent again.** Both `TailState` types get `Rules int`. A saved state with an older number starts the chat again from message 0. The server replaces by number, and the list is never shorter, so nothing old stays. The background helper skips unchanged files, so it does this only when a chat changes. The switch always does it for its own chat.

**D3. Everything is shown; the AI gets less.** `fitBudget` no longer removes messages. It returns where the AI's part starts. When the text is over 256 KiB, the writers put the tool's own "summarized here" marker at that place:
- **Codex:** all messages as today, plus a `compacted` line whose `replacement_history` holds only the hidden note, then `event_msg` `context_compacted`. The screen shows "• Context compacted" there. Proven: 524 of 524 shown, and the request held the note and the newest 40 (the test's setting).
- **Claude Code:** a `compact_boundary` line, then an `isCompactSummary` line. **Trap:** Claude Code shows the older part only when that summary has the sentence "If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: <path>". Without it only the newest part shows. The path is the copy's own file, so the sentence is true, and the AI can look there. Proven: 524 of 524 shown, 211 messages sent.
- Every Codex reply gets `phase: final_answer`, on the `response_item` and the `event_msg`.
- The same split is used by Continue my chat and Import.

**D4. The hidden summary helps the AI only.** The newest one goes into `ContextPack.Summary`, which the Codex note already prints. Its limit rises from 2,000 bytes to 32 KiB, and it counts inside the 256 KiB. The Claude writer uses it in the `isCompactSummary` line. The Codex reader keeps the text of a `compacted` line the same way, so a summary survives switching back. With no summary, the note says only that the older part is in the file.

**D5. Messages he took back.** `Rewound` (prototype in the same folder) finds them: the next typed line has the same parent as the first one taken back. A 55 MB file takes 0.33 s. The switch leaves these numbers out of the copy. Continue and Share leave them out when they read.

**D6. What he is told.** These lines come before the tool opens. They are on the terminal again after he closes it.
- Always: `Copied all 577 messages of this chat. Tool steps and pictures are not copied.`
- When the AI gets less, also: `The chat is long: you see all of it, and Codex works from the newest 290 messages and a summary.` Without a summary the end is `the newest 290 messages.`
- `LeftOutSentence`, "gets the first message and the newest…" and "All of it is stored in Leorna." are removed. No line says what Leorna stores.
- I tried to show a notice inside the copy. Neither tool shows one after a resume.

**D7. Size limit (question 2).** `ReadChat` for both tools drops the 32 MiB file limit and refuses more than 32 MiB of message text instead.

**D8. Shares made before the fix** still hold summaries as his messages. Import drops a `user` message from Claude Code that starts with "This session is being continued from a previous conversation that ran out of context."

**Control plane: no change.** It already accepts `system`, replaces a message sent again with the same number, and keeps whole chats.

## Acceptance criteria (all proposed; the card has none)

- AC1 (proposed): Given a chat with one of every kind of line in the two tables, when it is switched, then the copy shows exactly the messages the first tool showed: same text byte for byte, same order, each once, and nothing else. Claude Code → Codex and Codex → Claude Code.
  - Test: `TestAC1SwitchCopiesExactlyWhatTheScreenShows` (`chatupload/word_for_word_ac_test.go`). One case per direction. The expected list is written out in the test. The copy is read as raw JSON lines. The Claude Code chat also holds "No response requested.", an API error and another `<synthetic>` reply. Texts include tabs, blank lines, a code block, a table, a list, emoji, Arabic, a 100 KB message, the same message twice, and typed text that looks like a tag.
  - Verify: run the test; compare its printed list with the table.
  - Live check (agent): make this chat in the real tools in a scratch home, switch it on the live server, compare both screens.
  - Mutants that must fail: keep the summary; drop the queued message; keep paste tags; keep the interrupted marker; hide a typed line that looks like a tag; join text with no line break; drop the Codex `!` command; keep "No response requested."; keep the API error; hide every `<synthetic>` reply.
- AC2 (proposed): Given a chat of 577 messages (170 typed, 20 of them while the tool worked, and 407 replies) with 483 KB of text and 13 hidden summaries, when it is switched, then all 577 are in the copy in order, no summary is among them, and every Codex reply carries `final_answer` in both of its lines. Three more switches back and forth lose and repeat nothing. Both directions.
  - Test: `TestAC2ALongSummarizedChatIsCopiedWhole` (`chatupload/word_for_word_ac_test.go`). Whole lists compared; counts read from the raw source file.
  - Verify: the test prints typed and reply counts for source and copy.
  - Live check (agent): the shape twin of his chat, both directions, first and last message and counts from the screen.
  - Mutants: bring the cut back; remove `phase` from either line; drop the first message; swap two messages; drop the oldest message on the third switch.
- AC3 (proposed): Given a long chat, when it is switched, then the new tool's AI gets the newest whole messages that fit in 256 KiB together with the chat's newest summary, and none of the older messages. A chat of exactly 256 KiB goes whole with no marker; one byte more gets the marker. Both targets.
  - Test: `TestAC3TheAIGetsTheNewestPartAndTheLastSummary` (`chatupload/word_for_word_ac_test.go`). It works out from the raw file what each tool sends: Codex from the last `compacted` line on, Claude Code from the last `compact_boundary` on. It also checks the "specific details from before compaction" sentence and that its path is the copy's file.
  - Verify: the test prints bytes and message counts on both sides of the marker.
  - Live check (agent): send one message in the copy with the stand-in AI and read the request.
  - Mutants: limit one byte higher and lower; an older summary; summary not counted; sentence or path changed; no marker.
- AC4 (proposed): Given a switch, then before the tool opens the terminal says exactly the D6 lines: one line for a chat that fits, two for a long chat, with the right numbers, and no line about what Leorna stores. The line "Switching the … chat" names the chat by the first words he typed or pasted, with no tag in it, and never by a command. For a Codex chat that went back to an earlier message it says "This Codex chat went back to an earlier message, and Leorna cannot copy such a chat whole yet. Nothing was copied.", writes no file and opens nothing.
  - Test: `TestAC4TheTerminalSaysWhatWasCopied` (`chatupload/word_for_word_ac_test.go`). Terminal text compared whole. Cases: chat that begins with a paste; chat that begins with `/model`; fits; long with summary; long without; both targets; the two-file Codex chat with a before/after list of every file.
  - Verify: read the captured terminal text.
  - Live check (agent): picture of the terminal before the tool opens and after it closes.
  - Mutants: wrong count; line printed after the start; long line on a chat that fits; two-file chat copied anyway; the "stored in Leorna" sentence back; name with a tag; name taken from a command.
- AC5 (proposed): Given a chat an older Leorna already uploaded, when it is switched without any new message, then the copy is right as in the first criterion, and the server holds the corrected list with no old text left. The next run sends nothing again.
  - Test: `TestAC5AChatUploadedByAnOlderVersionIsCorrected` (`chatupload/word_for_word_ac_test.go`). Uses a saved state as `bacd80c` wrote it (real offset and first-line hash) and the old list on the server, for both tools.
  - Verify: compare the server's list before and after.
  - Live check (agent): upload with a build of `bacd80c`, switch with the new build.
  - Mutants: ignore `Rules`; restart on every run; restart only one tool.
- AC6 (proposed): Given a Claude Code chat where he took back messages, when it goes through `leorna switch`, Continue my chat or Share and Import, then the messages taken back are not in the copy and all others are. This also holds when they were uploaded before he took them back.
  - Test: `TestAC6MessagesTakenBackAreNotCopied` (`desktop/word_for_word_ac_test.go`). One case per route, plus going back twice, and parallel tools with nothing taken back.
  - Verify: the test prints the list per route.
  - Live check (agent): Esc Esc in real Claude Code, then each route.
  - Mutants: hide one message too few; one too many; skip the rule in one route.
- AC7 (proposed): Given the chat from the first criterion in a file larger than 32 MiB, when it goes through the usage-limit offer, Continue my chat, or Share and then Import, then each copy shows the same messages as `leorna switch`. A share made before this fix is imported without its hidden summaries.
  - Test: `TestAC7EveryRouteCopiesTheSameMessages` (`desktop/word_for_word_ac_test.go`). One case per route and target tool, through the app's own bridge and the offer's own words, plus the old share. A chat with just over 32 MiB of message text is still refused.
  - Verify: the test prints one hash per route; all are equal.
  - Live check (agent): the real pages in headless Chrome with the long chat.
  - Mutants: file limit back; one route without the split; old share not cleaned.
- AC8 (proposed): Given a chat of at least 40 messages that **real Claude Code** made and summarized twice, with a queued message, a paste, a command and an interruption, when it is switched to real Codex, gets two more messages there, and is switched back, then each tool's screen, scrolled from top to bottom, shows the same messages in the same order as the screen before, and Codex shows no "previous messages" fold.
  - Test: `TestAC8RealToolsShowTheSameChatOnScreen` (`chatupload/real_tools_ac_test.go`). It runs only with `LEORNA_REAL_TOOLS=1`, with the stand-in AI, scratch homes and tmux. It reads the screens, not the files. It prints both versions and fails when a tool is missing.
  - Verify: run it with the switch set; keep both screen texts.
  - Live check (agent): the same on the live server, plus the shape twin of his chat.
  - Mutants: remove `phase`; remove the "specific details" sentence; keep the summary.
- AC9 (proposed) (live): Given the new version on Justin's PC, when he switches his own long chat to Codex, then he sees his first message at the top, no text he never saw, and the terminal line with the full count.

## Tasks, in build order

Each task: failing test first, then the change, then the package's tests, then one commit `fix(1k5ntzu0v9x): …`. Tasks 1 to 5 are the visible fix.

1. **Reader, Claude Code.** Add `seen.go` and the new `chatLine` fields; queued messages; local command lines; the two hidden replies; the title rule, also in `switchTitle`. Start from the prototype and `seen_ac_test.go.txt` (rename that test, it is a helper test). It fails on the base: `planner/reader-red-base-bacd80c.log`.
2. **Reader, Codex.** `!` commands; the `compacted` text as `system`; find the two-file chat (`history_base`).
3. **Codex writer.** `phase` on both lines. Update `testdata/switch-golden/codex-render.*`.
4. **Split instead of cut.** `switch_budget.go`, both `switched.go`, `inject.go`, `handoff.go` (`renderSession`), summary into the pack. Change `switch_budget_test.go`, both `switched_test.go` and the old `switchAC8`, which pins the cut. Say in the commit that this replaces AC8 of 1k5ntzu0b0q.
5. **Terminal lines.**
6. **Send again:** `Rules` in both states and in `readTail` (`chatupload/runner.go:515`).
7. **Messages taken back:** `Rewound`, used in `switch.go`, `ReadChat` and Share.
8. **Size limit and old shares.**
9. **Real-tools test,** from the scripts in `planner/tools/` (stand-in AIs, chat maker, screen reader). Read each script first. Put the scratch project **outside `/home/justin`**: inside it, Claude Code loads Justin's own `CLAUDE.md` into the chat file. Never save raw chat files as evidence.
10. **Docs:** `README.md` near lines 713, 748 and 1032. Then merge the batch's later commits, run the full gates, stop at `ready-for-review`.

**First step after the build, before review 1: the first live run.** A fresh agent follows the "Real use" line on the live server (address only in `evidence/1k5ntzu0b0k/live/server.env`), with the shape twin and the real-tools chat, twice and back again. It writes `evidence/1k5ntzu0v9x/live-first/report.md`. A fixer gets the findings before review 1.

**Size:** about 500 lines of code and 1,100 lines of tests, in about 15 files.

## Shared files and merge risk

- **The batch.** Between `bacd80c` and `5b3e71a` only these test files changed: `helper_threads_chat_flag_ac_test.go`, `helper_threads_delete_ac_test.go`, `helper_threads_upload_ac_test.go`, `helper_threads_window_ac_test.go`, `hook_switch_ac_test.go`, `hook_tip_ac_test.go`, `limit_ac_test.go`, `limit_switch_ac_test.go`, `limit_window_ac_test.go` (all in `chatupload/`) and `chatupload/limits/notify_ac_test.go`. This plan edits none of them, so I expect no text conflict. `hook_tip_ac_test.go` and `limit_switch_ac_test.go` call `copyTexts`: keep its name and results. Tests that compare all terminal text may need the new "Copied all…" line; add it after the merge.
- **1k5ntzu0v99** changes `desktop/handoff.go`, `desktop/chats.go`, `desktop/bridge.go`, `chatupload/main.go`, `chatupload/sources/sources.go` and `handoff.js`. This plan changes `desktop/handoff.go` a little (tasks 7 and 8). That card is built after this one. Its text "larger than 32 MiB, so it cannot be shared" must then follow question 2.

## Security and privacy

- Nothing new leaves the PC except queued messages. He typed them, and they pass the same secret check. Test a secret inside a queued message.
- Summaries were already uploaded, as his messages. Now they are marked `system`.
- Private chats, consent and folder choices do not change. Sending again must pass the same consent check as a first upload.
- The path in the Claude copy is on his own PC, in his own file.
- Evidence holds made-up text only.

## Windows and WSL

- The changes are in shared Go code, with no new system calls. The path in the Claude copy must be the one the **tool** sees: the Linux path when Windows writes into WSL. `switch.go` has `linuxFile` for this. Test it in the third criterion.
- Reading a 60 MB file twice through the WSL share is slower than my 0.33 s. Measure it in the live run.
- The background helper is a separate program. An old helper beside a new `leorna` would save a state without `Rules`. The switch then sends the chat again, which is safe.

## Risks

- **The formats are not documented.** A new tool version can change folding or the "specific details" sentence. All messages stay in the file, so nothing is lost, but some could be hidden. AC8's test is the alarm: run it when a tool updates.
- **The rewind rule was proven on two rewinds in one chat.** If the parent link is missing, nothing is hidden, as today.
- **A chat sent again** costs one full upload per long chat, once.
- **One message over 1 MiB** can still be shortened by the upload. Not changed here.

## Assumptions

- Command output, thinking and tool steps are not "the chat". They were never copied. The terminal now says so.
- 4 bytes per token. The 120,000 tokens come from the report's 483 KB.
- I did not find how the switch picks between the two files of a rewound Codex chat. The builder checks this first in task 2.

## Follow-ups, not in this card

- Join the two files of a rewound Codex chat (question 3).
- Copy pictures and a short line per tool step.
- A warning when Codex's screen and its background server have different versions.
- **Switching back continues his own chat (report, finding 9).** Today it makes a third chat. ⭐ Its own card, right after this one: Leorna would have to write into a chat file he may have open. Until then the copy back is whole, so he loses nothing.
- **Several chats with the same name in the "More than one chat changed" list (finding 8).** ⭐ In that same card: the list gets short by itself once switching back continues the same chat.
- The raw `<pasted_content` name (finding 7) is **in this card** ⭐: the reader fix removes it almost for free (AC4).
- The live checker is still working on step 3 and later. New findings are compared with this plan as they come.

## Done means

- Criteria 1 to 8 pass on the reviewed head and fail on the base, each with a picture. AC9 is owed to Justin.
- The first live run is done and its findings are fixed or listed.
- Full gates are green after the batch's later commits are merged in. No push, no PR and no ClickUp post without Justin's word.
