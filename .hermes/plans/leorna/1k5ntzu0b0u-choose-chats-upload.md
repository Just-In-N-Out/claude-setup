# 1k5ntzu0b0u — Engineers choose which chats upload to Leorna

Plan only. Nothing is built yet. Planner: Fable 5.2, 2026-12-19. Part 5 of 5 of "autonomous context switching".

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. Three things on the card that I suggest to leave out of this story.** The card also lists a tray icon (Pause uploads, Open Leorna), a system notification for "Ask me for each new folder", and a "Continue in another tool" button on each chat.
- ⭐ **A. Leave these three out. Each becomes a follow-up card (follow-ups 1–3).** Why: (1) agents cannot see or click a tray icon or a Windows notification (no screen control here), so all of it would be yours to check by hand; (2) it is Windows-only code of a new kind inside the upload helper, and a bug there could stop uploads; (3) the story is already large. With A, "Ask me" asks **inside the app**: the Chats button says a folder is waiting, and the question is on the page. Until you answer, that folder's chats stay on the computer. The "Continue my chat" tab stays right beside the new tab, as today.
- B. Build all three here, Windows only. Then I amend this plan with about 3 more ACs, all `(live)`.

**Q2. The setup card: is one option already ticked?**
- ⭐ **A. "All new chats" is ticked when the card opens** (your decision of 2026-12-16: "upload by default: yes"). Nothing uploads until the user presses Save. One click for the common case.
- B. Nothing is ticked. The user must tick one, then Save. One click more, and the choice is fully the user's own (see "Security and privacy notes").

**Q3. Switching a folder off: what happens to its chats that are already in Leorna?**
- ⭐ **A. They stay in Leorna (as the card says). The switch works at once. The folder's row then says "3 chats from this folder are still in Leorna" with a button "Delete them".** Deleting asks once, because it cannot be undone.
- B. Ask every time a folder is switched off: "Keep them / Delete them".
- C. Delete them automatically when the folder is switched off.

**Q4. Changing later to a wider choice (for example from "Only folders I choose" to "All new chats"): which chats start to upload?**
- ⭐ **A. Part 2's rule stays: every chat started after your first choice, in folders that are not off. Before anything changes, the page says the number ("14 more chats in 5 folders will upload") and asks Switch or Cancel.**
- B. Only chats started from this moment. Chats written between your first choice and now stay on the computer unless you add them. This changes one rule of part 2 (the cut-off date moves when the choice gets wider). If you pick B, I amend AC2.

**Q5. Your own check (AC16, live).** ⭐ **Once at the end, together with the live checks of stories 1, 2 and 3**, on your Windows PC.

## Status and bases

**Status:** APPROVED by Justin 2026-12-19 ("You can start story 4 and story 5 on go"): the plan, every proposed AC and every ⭐ answer (Q1–Q5 = A). Card: [Engineers choose which chats upload to Leorna](https://app.clickup.com/t/1k5ntzu0b0u), Sprint 13, status "to do", no comments, no dependencies, **no ACs on the card**. All ACs below are proposed.

**One repo: leorna-client. No control-plane change, no contract change, no migration** (see "Contract and migration changes").

**Bases (read 2026-12-19 11:43 EST):**
- **leorna-client:** new branch `feat/1k5ntzu0b0u-choose-chats-upload`. It starts from part 4's branch (`feat/1k5ntzu0b0t-…`) once that exists. Part 4 is being planned now, and no such branch exists yet. This plan does not depend on part 4: everything here is designed on part 3's code. **The builder reads the heads again before branching** and starts from part 4's head, or, if you say "build 5 before 4", from part 3's head.
- Heads I read (with `git show`, nothing checked out): part 2 `feat/1k5ntzu0b0p-background-chat-upload` = `55184f97162874815246de62b600b2915e5268c1`; part 3 `feat/1k5ntzu0b0q-leorna-switch` = `6f124cc406ef87e4687f2f709ee1e94fd57cba8f` (it moved from `77fe353` while I planned; the one new commit only changes a test). File and line numbers below are from `6f124cc`.
- **leorna-control-plane:** unchanged. Tests run against a binary built from part 2's branch `feat/1k5ntzu0b0p-background-chat-upload` = `249e35df0cc9fa17e4ac785d1b9f403905632bdb`.
- For the record only (never used): GitHub `main` is client `df3d620`, control plane `8f1ec09`.

**Stacking rule (Justin, 2026-12-18):** these branches never merge `main` and never bring `main` in. If the branch below gets a new commit, merge **that branch** in (a merge, never a rebase), then run the gates and every AC test again. `ac-check.sh --base` is the head this branch started from.

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0b0u/`. The live server's address lives only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600). It is never written here, in a log, a picture, chat or a card.

## Playback

You want the user to choose, in the Leorna app, which chats upload, and to change it any time. After the first sign-in a setup card explains chat upload and offers three choices: only folders I choose, ask me for each new folder, all new chats. The Chats view gets a new part: the three choices and a Pause switch, a list of every folder where Claude Code or Codex saved chats with an on/off switch each, the chats of a folder with their state (in Leorna, not uploaded, private), and "Add older chats". Chats from before the first choice never upload unless the user picks them. It must be friendly: few clicks, plain words. It must say clearly what stopping does to chats that are already on the server. Claude Code and Codex only. Windows first.

Part 2 already built the rules, the storage and the helper. Part 3 built the `leorna` command. This story adds the screens on top, and the few things the screens need that parts 2 and 3 left out.

## Summary and size

- New in `chatupload`: finding chats without uploading (so the list is full before a choice is made), a small "view" layer the window calls, one status rule, and `leorna private` with no id.
- New in `desktop`: thin bridge methods that pass the window's calls to that layer, and a guard on the old Continue and Share buttons.
- New in the window: the setup card and a fourth tab "What uploads" in Chats.
- New for tests: a "window harness" that opens the app's real page in headless Chrome, clicks it, and takes the screenshot. Proved here (see "Proved here").
- Size: large. About 3,000 lines with tests. One builder, about 8–12 hours.
- 16 proposed ACs: 15 run by agents, 1 `(live)` for you.

## What stopping does (the page says this in the same words)

| What the user does | New messages | Copies already in Leorna |
| --- | --- | --- |
| Pause uploads | wait on the computer; they go up after pause is off | stay |
| Switch a folder off | are not uploaded | stay; the row offers "Delete them" (Q3) |
| Choose a narrower option | follow the new option | stay |
| Keep a chat private | are never uploaded | there is none (the button is only on chats that are not in Leorna) |
| Delete a chat from Leorna | are never uploaded again (the chat becomes private) | deleted: messages and summaries |
| Sign out | nothing uploads | stay |
| The company admin turns chat upload off | nothing uploads | stay |
| Nothing, for one year after a chat's last upload | — | deleted by the server (part 2) |

A deleted chat always stays on the computer. "Allow upload" on a private chat sends it again from its first message.

## The screens (sketch)

**Setup card**, at the top of "Account & tools", shown while the user is signed in and has not chosen yet:

```
+--------------------------------------------------------------------------+
| Choose which chats upload to Leorna                                      |
| Leorna can keep your Claude Code and Codex chats on your company's       |
| Leorna server. Then you can continue them in another tool. Secrets are   |
| removed first. Only you can read your chats. Nothing uploads until you   |
| choose.                                                                  |
|                                                                          |
|  ( ) Only folders I choose      You switch folders on. The rest stays    |
|                                 on this computer.                        |
|  ( ) Ask me for each new folder Leorna asks once per folder.             |
|  (•) All new chats              Every new chat, except folders you       |
|                                 switch off and chats you keep private.   |
|                                                                          |
| Chats from before today stay on this computer unless you add them.       |
| You can change all of this later in Chats > What uploads.                |
|                                                   [Not now]  [Save]      |
+--------------------------------------------------------------------------+
```

**Chats view**, new fourth tab:

```
[Continue my chat] [Share with teammates] [Import a teammate chat] [What uploads]

What uploads to Leorna                                   Pause uploads [ off ]
Uploads are on. Last upload: today 11:20.

Upload:  ( ) Only folders I choose  ( ) Ask me for each new folder  (•) All new chats
Chats from before 19 Dec 2026 stay on this computer unless you add them.  [Add older chats]

New folders waiting for your answer (1)
  C:\work\billing              2 chats          [Upload]  [Don't upload]

Folders (4)                                               [Add folder]  [Refresh]
  [on ]  C:\work\api            This computer   12 chats · 9 in Leorna      > chats
  [off]  C:\work\secret         This computer    4 chats · 2 still in Leorna  [Delete them]
  [on ]  /home/me/app           WSL: Ubuntu     31 chats · 30 in Leorna     > chats
  v C:\work\api
     Claude Code  "Fix the login test"    2 hours ago   In Leorna · stays up to date      [Delete from Leorna]
     Codex        "Add retry to client"   yesterday     Not uploaded · older chat         [Upload now] [Keep private]
     Claude Code  "Rotate keys"           3 days ago    Private                           [Allow upload]
```

The Chats button on the left says "1 folder waits for your answer" while a question is open.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test and one "Live check (agent)" line. "The window" means the app's real page (`cmd/leorna-client/frontend/dist`), opened by the window harness and clicked like a user. "A run" means one run of part 2's helper loop. "The choice" means the moment the user first picked an option. "The server count" is the number "Chats stored" on the admin page "Chat upload".

- AC1 (proposed): Given a signed-in engineer who has not chosen yet and a chat written before, when "Account & tools" opens, then the setup card shows the three options and says nothing uploads until they choose, and no run sends anything; when they tick an option and press Save, then the card goes away and stays away, a chat started after that uploads at the next run, and the chat written before does not. Test: `TestAC1SetupCardSavesTheFirstChoiceAndNothingUploadsBefore`
  - Verification: `go test -v -count=1 -run '^TestAC1SetupCardSavesTheFirstChoiceAndNothingUploadsBefore$' ./chatupload/` with the variables of "Per-AC detail" set; pass line present, no skip. Screenshot `ac1-window.png`.
  - Live check (agent): run the live driver's step `TestLiveChooseAC1` from a scratch HOME against the live server; it saves `ac1-live.png` (the card, then the saved state). In the browser the server count is 1 higher than before the step.
- AC2 (proposed): Given the option "Only folders I choose" and 2 chats started after the choice in 2 folders that are not switched on, when the user picks "All new chats" in "What uploads", then the page first says that 2 more chats in 2 folders will upload and nothing is saved or sent; on Cancel the option is unchanged and a run sends nothing; on Switch the option is saved and the next run sends exactly those 2 chats; and when they pick "Only folders I choose" again, then it is saved at once and the page says the chats already in Leorna stay there. Test: `TestAC2WiderModeSaysHowManyChatsWillUploadFirst`
  - Verification: same command form with this test name; pass line, no skip. Screenshot `ac2-window.png` (the question with the number).
  - Live check (agent): run `TestLiveChooseAC2`; the server count is unchanged after Cancel and 2 higher after Switch.
- AC3 (proposed): Given uploads are on and a chat that keeps growing, when the user switches "Pause uploads" on, then the status line says uploads are paused and runs send nothing; when they switch it off, then the next run sends exactly the messages written meanwhile, none missing and none twice. Test: `TestAC3PauseSwitchInTheWindowStopsAndResumesUpload`
  - Verification: same form; pass line, no skip. Screenshot `ac3-window.png` (paused).
  - Live check (agent): run `TestLiveChooseAC3`; the chat read back from the live server is complete after pause is off; the driver leaves pause off.
- AC4 (proposed): Given Claude Code and Codex chats in three folders on this computer and one folder inside a WSL system, and a Cursor chat, when "What uploads" opens, before a choice is made and also after, then every one of the four folders is listed once with its place ("This computer" or "WSL: name"), its number of chats and how many are in Leorna, the Cursor chat is not counted, and no request to the server is made to build the list. Test: `TestAC4EveryFolderWithChatsIsListedAndNothingIsSent`
  - Verification: same form; pass line, no skip. Screenshot `ac4-window.png`.
  - Live check (agent): run `TestLiveChooseAC4`; the list shows the four scratch folders and the server count does not move.
- AC5 (proposed): Given the option "Only folders I choose", when the user switches a folder on, then a chat started in it after the choice uploads at the next run and its chat from before the choice does not; when they switch the folder off, then new messages in it are not sent, its chat already in Leorna is still on the server, and the folder's row says that 1 chat from this folder is still in Leorna and offers "Delete them". Test: `TestAC5FolderSwitchStartsAndStopsUploadAndKeepsLeornasCopies`
  - Verification: same form; pass line, no skip. Screenshot `ac5-window.png` (the folder off, "still in Leorna").
  - Live check (agent): run `TestLiveChooseAC5`; the server count rises by 1 after "on" and stays the same after "off"; the chat read back still has its messages.
- AC6 (proposed): Given a folder that is off with 2 chats in Leorna and another folder with 1 chat in Leorna, when the user clicks "Delete them" on the first folder and confirms, then the server no longer has those 2 chats, their messages or their summaries, both show as private on the computer, and the other folder's chat is untouched; and given the server fails for one of them, then the row says 1 chat is still in Leorna and a second click deletes it. Test: `TestAC6DeleteAFoldersChatsFromLeorna`
  - Verification: same form, also with `LEORNA_E2E_PSQL` set (store counts); pass line, no skip. Screenshot `ac6-window.png`.
  - Live check (agent): run `TestLiveChooseAC6`; the server count drops by 2; Change history shows two lines "Deleted one of their uploaded chats".
- AC7 (proposed): Given the option "Only folders I choose", when the user clicks "Add folder" and picks a folder that has no chat yet in the system's folder picker, then the folder is listed and switched on, a chat started there later uploads at the next run, and the window itself never passes a folder path to the program (the path comes only from the picker). Test: `TestAC7AddFolderSwitchesOnAFolderFromThePickerOnly`
  - Verification: same form; pass line, no skip. Screenshot `ac7-window.png`.
  - Live check (agent): run `TestLiveChooseAC7` (the driver answers the picker with a scratch folder); the server count rises by 1 after the chat is written there.
- AC8 (proposed): Given the option "Ask me for each new folder", when chats start in two new folders and the helper runs, then nothing of them is sent, the Chats button says that 2 folders wait for an answer, and "What uploads" asks about each; when the user clicks "Upload" for the first, then its chat is sent at the next run; when they click "Don't upload" for the second, then its chat is never sent and the folder is not asked about again. Test: `TestAC8NewFolderIsAskedInTheWindowAndAnsweredOnce`
  - Verification: same form; pass line, no skip. Screenshot `ac8-window.png` (the two questions).
  - Live check (agent): run `TestLiveChooseAC8`; the server count rises by 1, not by 2.
- AC9 (proposed): Given a folder with one chat in Leorna, one chat the rules allow that was not sent yet, one chat from before the choice and one private chat, when the user opens that folder's chats, then each chat shows its tool, its title (the first line of its first user message, at most 60 characters), when it last changed, and its state "In Leorna", "Uploads soon", "Not uploaded · older chat" or "Private"; a title that holds HTML is shown as plain text; and no request to the server is made to build the list. Test: `TestAC9ChatListShowsEachChatsUploadState`
  - Verification: same form; pass line, no skip. Screenshot `ac9-window.png`.
  - Live check (agent): run `TestLiveChooseAC9`; the four states show for the four scratch chats.
- AC10 (proposed): Given a chat that is not in Leorna in a folder that is on, when the user clicks "Keep private", then it shows "Private" and no run ever sends it; given a chat in Leorna, when they click "Delete from Leorna" and confirm, then the server no longer has the chat, its messages or its summaries, it shows "Private" and no run sends it again; and when they click "Allow upload" on a private chat, then the next run sends it from its first message. Test: `TestAC10KeepPrivateDeleteFromLeornaAndAllowAgain`
  - Verification: same form, also with `LEORNA_E2E_PSQL` set; pass line, no skip. Screenshot `ac10-window.png`.
  - Live check (agent): run `TestLiveChooseAC10`; the server count drops by 1 after the delete and rises by 1 after "Allow upload"; Change history shows the delete line with the demo person's name.
- AC11 (proposed): Given a chat from before the choice that holds a made-up secret, when the user clicks "Upload now", then the whole chat is sent right away from its first message with the secret removed, it shows "In Leorna", and a later run sends only its new messages; given uploads are paused or the company turned upload off, then "Upload now" cannot be clicked and the page says why; and given the server cannot be reached, then the page says the chat uploads when the server is back and the first good run sends it. Test: `TestAC11UploadNowSendsOneChatRightAway`
  - Verification: same form; pass line, no skip. Screenshot `ac11-window.png`.
  - Live check (agent): run `TestLiveChooseAC11`; the chat read back from the live server starts with its first message and holds the removed-secret marker, not the made-up value.
- AC12 (proposed): Given three chats from before the choice, one private chat from before the choice and one chat started after it, when the user opens "Add older chats", then it lists exactly the three older chats, grouped by folder, with none ticked; when they tick two and click "Upload 2 chats", then exactly those two upload whole over the next runs and the third is never sent. Test: `TestAC12AddOlderChatsUploadsOnlyThePickedOnes`
  - Verification: same form; pass line, no skip. Screenshot `ac12-window.png` (the list with two ticked).
  - Live check (agent): run `TestLiveChooseAC12`; the server count rises by 2; both chats read back have their first message.
- AC13 (proposed): Given each of these states in turn: the company's server is too old for chat upload, the company turned chat upload off, no choice was made yet, uploads are paused, the helper is not running, the server cannot be reached, and everything is fine, when "What uploads" opens, then the status line says that state in plain words (the seven lines in D6), and the first five say that nothing uploads. Test: `TestAC13StatusLineSaysWhyNothingUploads`
  - Verification: same form; pass line, no skip. Screenshot `ac13-window.png` (company off).
  - Live check (agent): in the browser turn the company switch off on the admin page; run `TestLiveChooseAC13`; the window says the company turned chat upload off; turn the switch on again and leave it on.
- AC14 (proposed): Given a terminal in a project folder on Windows, and the same for a folder inside WSL, when the user types `leorna private`, then the newest chat of that folder (the chat `leorna switch` would take) is marked private and no run sends it; given that chat is in Leorna, then the command asks whether to delete its copy too, deletes it on "y" and keeps it on Enter; given no terminal, then it marks the chat and prints the command that deletes the copy; and `leorna private off` allows the chat again. Test: `TestAC14LeornaPrivateMarksTheChatOfThisTerminal`
  - Verification: `go test -v -count=1 -run '^TestAC14LeornaPrivateMarksTheChatOfThisTerminal$' ./chatupload/` with the `LEORNA_E2E_*` variables set; pass line, no skip. Terminal capture `ac14-terminal.png`.
  - Live check (agent): run `TestLiveChooseAC14`; after the "y" answer the server count is 1 lower.
- AC15 (proposed): Given a chat the user marked private, when they pick it in "Continue my chat" and click "Continue in Codex", or click "Share selected chat", then no request carries the chat to the server and the page says the chat is private and where to allow it; and a chat that is not private still continues and shares as before. Test: `TestAC15WindowNeverSendsAPrivateChat`
  - Verification: `go test -v -count=1 -run '^TestAC15WindowNeverSendsAPrivateChat$' ./desktop/`; pass line, no skip. Terminal capture `ac15-terminal.png`.
  - Live check (agent): run `TestLiveChooseAC15`; the server count does not move for the private chat.
- AC16 (proposed) (live): Given your Windows PC with this story's app and a server running part 2, when you sign in, choose on the setup card, switch on one real folder (one inside WSL too), write a message in a chat there, and then delete that chat from Leorna in the window, then the window shows each step as the checklist says and the admin page's count goes up and down with it; steps in "Live checklist".

### Supporting receipts (not ac-check rows; "go" approves them too)

- S1. The state rule: every row of D5's table, as a pure function. `TestChatStateTable`
- S2. Finding chats: all chats are found before a choice is made, only the start of each file is read, a second look reads nothing again, and no network call is made. `TestDiscoverFindsChatsWithoutUploading`
- S3. The window's ids: a chat id or folder id that is unknown, malformed, or shaped like a path is refused and changes nothing. `TestViewRefusesIdsItDidNotHandOut`
- S4. Every view call has a bridge method that forwards it unchanged. `TestBridgeForwardsEveryChatUploadCall` (in `./desktop/`)
- S5. The page's own script: `node --test scripts/chat-upload-ui.test.cjs` (the confirm steps, disabled buttons, text only through `textContent`).
- S6. Parts 2 and 3 still hold: all their AC tests pass unedited on this story's head (a delete now also forgets the chat's upload position; see D4).

### Per-AC detail

Common environment for every command (from the client worktree):
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/b0u-<role>/t"; mkdir -p "$TMPDIR"
export LEORNA_E2E_CONTROL_PLANE_BIN=<binary built from control plane 249e35d> LEORNA_E2E_CONTROL_PLANE_MANIFEST=<its manifest>
export LEORNA_E2E_DATABASE_URL=<a fresh database in leorna-test-pg>
export LEORNA_E2E_CLICKHOUSE_URL=… LEORNA_E2E_CLICKHOUSE_DATABASE=… LEORNA_E2E_CLICKHOUSE_USER=… LEORNA_E2E_CLICKHOUSE_PASSWORD=…
export LEORNA_E2E_MONGO_URL=… LEORNA_E2E_MONGO_DATABASE=…
export LEORNA_E2E_PSQL='docker exec -i leorna-test-pg psql -U <user> -d <same database> -v ON_ERROR_STOP=1 -q'
export LEORNA_TEST_CHROME_BIN=<wrapper script, see "Host prerequisites">
export LEORNA_E2E_SNAPSHOT_DIR=<evidence folder of the role>      # where acN-window.png is written
```
These are part 2's variables (its plan, "Per-AC detail") plus Chrome. A test that cannot find its variables prints `--- SKIP`. **A skip is a failed check**, never a pass.

| Test (run only this one) | Package | Why it fails on the base (part 3's or part 4's head) |
| --- | --- | --- |
| `TestAC1SetupCardSavesTheFirstChoiceAndNothingUploadsBefore` to `TestAC13StatusLineSaysWhyNothingUploads` (13 tests) | `./chatupload/` | The test files use the new view (`NewView`, `Discover`): the package fails to build with `undefined:`. By behaviour too: the page has no setup card and no "What uploads" tab (the verifier runs the harness's page-only check once on the base and says so). |
| `TestAC14LeornaPrivateMarksTheChatOfThisTerminal` | `./chatupload/` | It lives in its own file that uses only names the base has. On the base `leorna private` with no id prints the usage and returns 2 (`chatupload/switch.go:109`, `chatupload/main.go:250`): a real `--- FAIL` line. |
| `TestAC15WindowNeverSendsAPrivateChat` | `./desktop/` | It lives in its own file and reaches the guard through `HandOffChat` and `ShareHandoffChat`, which exist. On the base both upload the private chat: a real `--- FAIL` line. |

### What each AC test asserts

Every window test uses: part 2's end-to-end harness (the real control-plane binary, the recording network, a file vault, scratch tool homes, an injected clock, `chatupload/e2e_harness_test.go`); the real `Runner` for "a run"; the real view; and the window harness of D8 (the real page in headless Chrome). Clicks are real clicks on the real buttons. Chat files are written by the test in the tools' real formats (`chatupload/fixtures_test.go`). Fake secrets are built from parts at run time. Each test body is a function `chooseACn(t, h)` so the live driver can run the same steps (as parts 2 and 3 do).

- For AC1: one chat written at T−1h. Open the page: `#chat-setup` is visible and holds the three option labels and the sentence "Nothing uploads until you choose."; a run sends 0 requests. Click an option and Save: `Settings().Mode` is that option and `ChosenAt` is the clock's now; the card is hidden; a second page load does not show it. Write a chat at T+1m, run: the recorded uploads hold only that chat. With Q2 A the test also asserts "All new chats" is ticked when the card opens, and clicks another option to prove the click decides.
- For AC2: choice at T with `folders`; chats at T+1m in folders B and C (no state). Click "All new chats": the page shows the exact sentence "2 more chats in 2 folders will upload."; `Settings().Mode` is still `folders`; a run sends 0 requests. Click Cancel: unchanged. Click again, then Switch: mode `all`; the next run's uploads are exactly the two chats. Click "Only folders I choose": saved with no question; the page shows "Chats already in Leorna stay there."
- For AC3: mode `all`, a chat with 3 messages uploaded. Click the pause switch: the status line equals D6's paused line; append 2 messages; 2 runs send 0 requests. Click it again: the next run's upload holds exactly `seq` 3 and 4.
- For AC4: tool homes with chats in folders A, B, C (both tools, two chats share A) and a second source labelled `wsl:Test` with folder D; a Cursor database in a scratch Cursor home. Open the tab with no mode chosen: four rows; each row's place, chat count and "in Leorna" count are asserted; the network recording holds no request to any `/v1/client/context/` route made by the page. Choose a mode and reload: the same four rows.
- For AC5: mode `folders`; folder A has a chat from T−1h and one from T+1m. Click A's switch: `Folders()` has A `on`; a run sends only the newer chat. Click it again: A is `off`; append a message to the uploaded chat; a run sends 0 requests; `GET` of the chat still returns its messages; A's row holds "1 chat from this folder is still in Leorna" and a visible "Delete them" button.
- For AC6: folder A (off) with chats a1 and a2 uploaded, folder B with b1 uploaded. Click "Delete them", then the confirm button: `GET` of a1 and a2 answers 404; part 2's store-count helpers (`chatInStores`) show no message, pack or summary left for them; both rows are private; b1 is complete. Second half: the harness network fails the delete of one chat with 503 once; the row says "1 chat from this folder is still in Leorna"; a second click and confirm removes it.
- For AC7: mode `folders`. The view's folder picker is the test's function returning scratch folder E (the page calls `ChatUploadAddFolder()` with no argument; the test asserts the recorded bridge call has an empty argument list). E is listed and `on`. A chat written in E at T+1m uploads at the next run. A second case: the picker returns "" (cancelled) and nothing changes.
- For AC8: mode `ask`; chats at T+1m in new folders F and G; a run: 0 uploads; `Folders()` has both `pending`. The page's Chats button text holds "2 folders wait for your answer"; the tab lists both with "Upload" and "Don't upload". Click "Upload" on F, run: F's chat is uploaded. Click "Don't upload" on G, two runs: G's chat is not uploaded, G is `off`, and the questions list is gone.
- For AC9: folder A holds: u (uploaded), w (after the choice, allowed, not sent yet), o (before the choice), p (private). Its first user message is given; one title is `<img src=x onerror=alert(1)> hello` and one is 80 characters long. Open A's chats: four rows with tool name, title, and the state texts of D5; the long title is cut to 59 characters plus "…"; the page has no `img` element inside the list and the title's text equals the raw string; no `/v1/client/context/` request was made by the page.
- For AC10: mode `folders`, folder A on. n: after the choice, not sent. Click "Keep private": row private; 2 runs with new messages send nothing. u: uploaded. Click "Delete from Leorna" and confirm: `GET` 404; store counts zero; row private and its saved position is 0; 2 runs send nothing; the admin Change history page (harness admin session) has "Deleted one of their uploaded chats". Click "Allow upload" on u: the next run sends it from `seq` 0, complete.
- For AC11: chat o from T−1h with a made-up secret in its second message. Click "Upload now": when the button's call returns, `GET` returns every message in order with the marker `[removed secret: ` and without the value; the row says "In Leorna"; append 1 message, run: the upload holds only that `seq`. Paused: the button is `disabled` and the page shows "Uploads are paused."; company off (admin form post): `disabled` and "Your company turned chat upload off." Offline (`setOffline(true)`): click on another older chat: the page shows "Saved. It uploads when Leorna can reach the server."; back online, one run uploads it whole.
- For AC12: o1, o2 (folder A) and o3 (folder B) from before the choice; p private from before; n after. Click "Add older chats": exactly o1, o2, o3 listed under A and B; no checkbox is checked; the upload button is disabled. Tick o1 and o3: the button reads "Upload 2 chats". Click it; runs until quiet: o1 and o3 are on the server from `seq` 0; o2 has 0 upload requests; p and n are unchanged by the click.
- For AC13: seven sub-tests, each opening the tab and comparing the status line with D6 whole: the policy route answered 404 (harness `failNext`); the admin switch off; a fresh store; pause on; the helper's lock not held; offline after one failed run; all good after one upload (the line holds the upload time).
- For AC14: through `Options.CLI` with part 3's switch harness (`switchEnv`): folder P holds two Claude Code chats and a Codex chat; the newest is the Codex one. `leorna private` with a terminal: that chat's row is private; the other two are not; the line names the chat's title. It was uploaded before: the prompt "Delete its copy from Leorna too? [y/N]: " is written; answer "y": `GET` 404. A second chat, answer Enter: still on the server, private. No terminal: marked, and the line holds `leorna delete codex <id>`. `leorna private off`: not private. WSL case: the current folder is `\\wsl.localhost\Test\home\me\p` and a source `wsl:Test` holds a chat recorded in `/home/me/p`: that chat is marked. Two chats changed in the last 10 minutes with no terminal: exit code 3 and the list, nothing marked.
- For AC15: in `desktop`, with the package's existing hand-off fixtures and fake server (`desktop/handoff_test.go`): a chat marked private in a scratch `chats.db`. `HandOffChat` returns the error "This chat is private. Allow it in Chats > What uploads first." and the fake server received 0 requests; the same for `ShareHandoffChat`. A second, not private chat: both calls succeed as before.

## What exists today (client lines from part 3's head `6f124cc`; the upload rules are unchanged since part 2's `55184f9`)

**Part 2's rules and storage (all stay as they are):**
- Settings per company in `<config folder>/Leorna/chats.db`: mode (`''`, `folders`, `ask`, `all`), pause, the time of the first choice, the company switch as last read, the last good upload and the last problem (`chatupload/store.go:36-59`, `chatupload/settings.go:17-46`). Folder states `on`, `off`, `pending` per place (`store.go:46-49`). One row per chat with `private`, `older_picked` and the upload position (`store.go:50-58`).
- What the screens can already call: `SetMode` (the first choice sets the cut-off time once, `settings.go:67`), `SetPaused` (`:76`), `Folders` (`:90`), `SetFolder` (`:110`), `SwitchFolder` (all places at once, `:197`), `Chats` (`:262`), `SetPrivate` (`:282`), `AddOlderChat` (`:337`), `Status` (`chatupload/status.go:29`), `Delete` (`status.go:93`).
- The rule `Decide`, 11 rows, first match wins (`chatupload/decide.go:57`). Part 3 added `SwitchConsent` beside it.
- Defaults: no mode means nothing uploads (part 2, Q2). Chats from before the first choice stay unless picked (`decide.go`, row 5).
- Delete rules: a user's delete removes the chat, its messages and summaries from the server, and marks it private on the computer so it never comes back (`status.go:93`). Switching a folder off, pausing, or changing the mode delete nothing. The server deletes a chat one year after its last upload.

**What part 2 left to part 5:**
- **There is no screen.** Today the only way to choose is the command line: `leorna mode|folder|private|pause|delete …` (`chatupload/main.go:28`, `:176-320`; `chatupload/switch.go:38`, `:101-110`). The app's page has no "Chat upload" part at all: the Chats view has three tabs, Continue, Share and Import (`cmd/leorna-client/frontend/dist/index.html:125-131`), and "Account & tools" has company, account, tools and integrations (`index.html:190-225`).
- **The helper lists no chats until uploads can run.** With no mode, with pause on, or with the company switch off, a run returns before it looks at any chat file (`chatupload/runner.go:223-234`, "no chat file is even listed"). So before the user chooses, `chats.db` is empty, and a screen would show no folders and no chats.
- **A waiting folder is only a row.** In mode `ask` the helper records a new folder as `pending` (`runner.go:343`, `settings.go:234`). Nothing shows it to the user.
- **A chat has no title in the store** (on purpose: `chats.db` holds no chat text). Part 3 reads titles from the files when it needs them (`chatupload/switch_locate.go:85-108`, `:172`).
- **After a delete the chat's row still holds its old upload position** (`status.go:93-98`). So the store alone cannot tell "private, deleted from Leorna" from "private, a copy is still in Leorna".
- **`leorna private` needs an id** (`main.go:250`). The card wants it for "the current chat".
- **The window's old Continue and Share buttons ignore the private mark.** `HandOffChat` and `ShareHandoffChat` upload whatever chat is picked (`desktop/handoff.go:165-196`, `:308`). Only the company switch stops them (part 2).

**The window:**
- One page, plain scripts, no framework: `index.html`, `navigation.js` (the four left buttons and the Chats tabs, `navigation.js:1-68`), `handoff.js`, `login.js`. The page calls Go through `window.go.desktop.Bridge.<Method>()`. Text is written with `textContent` and `createElement` (for example `handoff.js:64-78`).
- A fixed rule in the bridge: "The webview never supplies a filesystem path" (`desktop/handoff.go:100`). Folders come only from the system's folder picker.
- The bridge is one struct, `desktop.Bridge`, made in `desktop.New` (`desktop/bridge.go:76`); `Startup` writes the helper's start entry (`bridge.go:97-99`).
- Page tests are Node tests with a fake page (`scripts/navigation-ui.test.cjs`, `scripts/login-ui.test.cjs`). No test opens the real page in a browser today.

**The admin page "Chat upload"** (control plane `249e35d`, `internal/web/chat_upload_admin.go:17-146`): the company switch, "Chats stored: N, from M people", "Chats are deleted one year after their last upload", and "Delete expired chats now". Counts only: no chat names, no folders. **It does not change in this story.** Admins keep seeing only what was uploaded.

## Proved here (planner, 2026-12-19, scratch only under `~/.cache/b0u-planner/`; nothing in the repos, the tool homes or the sign-in was touched)

The brief let me write only this plan file, so the probe files stay in scratch: `~/.cache/b0u-planner/proto/` (`harness/main.go`, `chrome.sh`, `probe-window-harness.log`, `probe-window-harness-slow.log`, `shot1.png`, `shot2.png`). Copy them to the evidence folder if you want to keep them.

1. **The app's real page can be opened, clicked and photographed with no new dependency.** A small Go program (standard library only, 150 lines) served part 3's `frontend/dist` unchanged, answered the page's `window.go.desktop.Bridge` calls over HTTP, and ran Chrome for Testing 156 headless with its own `--screenshot` flag. A short script added to the page clicked the real "Chats" button and the real "Share with teammates" tab, waited for the texts, and reported what it saw. Result: 20 bridge calls answered, the driver's report came back, a 1100×900 picture of the Chats view in 6.0 s.
2. **The picture is taken after the clicks, however long they take.** The page's load is held open by one small image the test server answers only when the driver is done. With a driver that waits 12 s and then clicks "Account & tools", Chrome waited 17.6 s and the picture shows "Account & tools". No timer guesses and no "virtual time" flag are needed.
3. **Part 3's code can list titles and folders by reading only the start of each file** (`switch_locate.go:85-108`): reused, not proved again here.
4. **No test of parts 2 or 3 pins a chat's upload position after a delete** (`git grep` over `chatupload/*_test.go` at `6f124cc`), so D4's small change to `Delete` breaks no cited test. The builder still runs them all (S6).
5. **Not proved here:** the new page parts themselves (they do not exist yet); the harness on the live server; anything on macOS; the real Windows window (AC16).

## Design

### D1. The idea in plain words

- The window only shows and changes what part 2 already stores. Every button ends in one of part 2's functions. `Decide` and the helper's loop do not change.
- A new small layer, `chatupload.View`, turns the store into what the page needs (rows with plain words) and the page's clicks into store calls. The bridge in `desktop` only forwards.
- The page never sends a path, a session id it made up, or chat text. It sends ids the view handed out, and the view checks each one.
- Nothing new goes to the server. The lists are built from the computer's own files and `chats.db`.

### D2. Finding chats without uploading (`chatupload/discover.go`)

```go
// Discover records every chat file of sources that chats.db does not know yet:
// its session id, folder and start time, read from the start of the file only
// (part 3's head). It sends nothing and needs no sign-in. It stops after budget
// and reports whether files are left for the next call.
func Discover(ctx context.Context, store *Store, company Company, all []sources.Source, budget time.Duration) (found int, more bool, err error)
```
- It uses `sources.Files` and `saveFound`, as a run does (`runner.go:357-370`). A chat found this way has position 0. A later run uploads it from its start if the rules allow, exactly as for a chat the run found itself (`runner.go:331-347`).
- "From before the choice" is read from the chat's own first message time, so it does not matter when a chat was found.
- The view calls it when "What uploads" opens and on "Refresh", with a 10-second budget. If files are left, the page says "Still looking for chats…" and asks again.
- Cursor is never listed: `sources` reads only Claude Code and Codex homes.

### D3. The view (`chatupload/view.go`, `view_actions.go`)

```go
// View is what the app's window shows and changes about chat upload.
type View struct {
	Dir        string                                          // the Leorna settings folder: chats.db and the helper's lock
	Company    func(ctx context.Context) (Company, error)      // the saved company, or ErrNoWorkspace
	Connect    func(ctx context.Context) (*Session, error)     // the signed-in client, or ErrSignedOut
	Sources    func(ctx context.Context) []sources.Source
	PickFolder func(ctx context.Context) (string, error)       // the system's folder picker; "" means cancelled
	Now        func() time.Time
}
func NewView(dir string) *View // the real one; the caller sets the functions
```

| Method (the bridge adds the prefix `ChatUpload`) | What it does | Part 2/3 function behind it |
| --- | --- | --- |
| `Overview() (Overview, error)` | state and its line (D6), mode, pause, the cut-off date, counts, the waiting folders | `Settings`, `Folders`, `chatRows`; reads the company policy itself when the stored answer is older than 15 minutes |
| `Choose(mode string, confirmed bool) (ModeChange, error)` | saves the option; when more chats would upload and `confirmed` is false, it saves nothing and returns the numbers | `SetMode` |
| `Pause(on bool) (Overview, error)` | the pause switch | `SetPaused` |
| `Folders(refresh bool) (FolderList, error)` | runs `Discover` when `refresh`; one row per place and folder | `Folders`, `chatRows` |
| `SetFolder(folderID string, on bool) (FolderList, error)` | switches one folder; also answers a waiting folder | `SetFolder` |
| `AddFolder() (FolderList, error)` | opens the picker, turns the pick into the form the tools write (`commandFolder`, `main.go:363`), switches it on everywhere | `SwitchFolder` |
| `Chats(folderID string) ([]ChatRow, error)` | the folder's chats, newest first, at most 200, each with title and state | `chatRows`, part 3's `head` and `switchTitle` |
| `Older() ([]OlderGroup, error)` | chats from before the choice that are not private, not picked and not in Leorna, by folder | `chatRows` |
| `AddOlder(chatIDs []string) (int, error)` | picks those chats; each must be in `Older()`'s list | `AddOlderChat` |
| `KeepPrivate(chatID string) (ChatRow, error)` | marks a chat that is not in Leorna private | `SetPrivate(true)` |
| `Allow(chatID string) (ChatRow, error)` | un-marks it; it uploads again from its first message | `SetPrivate(false)` |
| `UploadNow(chatID string) (UploadResult, error)` | refuses when paused or off by company; picks the chat; sends what is missing now; offline: keeps the pick and says "later" | `AddOlderChat`, part 3's `syncChat` (`switch_sync.go:64`) |
| `Delete(chatID string, confirmed bool) (ChatRow, error)` | deletes one chat from Leorna | `chatupload.Delete` |
| `DeleteFolder(folderID string, confirmed bool) (DeleteReport, error)` | the same for every chat of the folder that is in Leorna; reports deleted and failed | `chatupload.Delete` |
| `Private(tool, sessionID string) bool` | for AC15's guard | `chatRows` |

- **Ids.** A chat id is `<place>|<tool>|<session id>`. The view accepts it only when the tool is `claude-code` or `codex`, the session id passes `chat.ValidSessionID`, and a row with exactly these three values exists. A folder id is the first 24 hex characters of the SHA-256 of place and folder (in part 2's compare form, `folderMatch`, `settings.go:159`); the view finds it again by going over its own folder list. Anything else is refused with "This list is out of date. Press Refresh." (S3).
- **`confirmed`.** `Delete`, `DeleteFolder` and a widening `Choose` do nothing unless `confirmed` is true. The page sets it only after the user clicked the second button.
- **Counting "more chats" for `Choose`:** the number of known chats whose `Decide` result changes from not-upload to upload when only the mode changes (pause and the company switch left aside), and the number of different folders they are in. The first choice ever never asks (every known chat is older than the choice).
- **Errors** are whole plain sentences. None holds a token, the server's address, the tenant id or chat text.
- The store is opened for each call and closed again (5-second busy wait, as the commands do, `main.go:384`).

### D4. One small change to part 2's `Delete`

After the server confirmed the delete (or answered that it has no such chat), `Delete` also sets the chat's saved position back to 0 (`tail`, `next_seq`, file size and time, last upload time). Then "position above 0" always means "a copy is in Leorna, as far as this computer knows", and the list can say so. Nothing else changes: the chat is private, so no run reads the position. "Allow upload" already starts from 0 (`settings.go:282`).

### D5. A chat's state (one pure function, `chatupload/view_rules.go`, mutation-tested, S1)

`chatState(settings, row, folderState) (state, detail string)`, first match wins:

| # | When | State | Detail |
| --- | --- | --- | --- |
| 1 | private and position above 0 | `Private` | `A copy (N messages) is still in Leorna.` (the row gets "Delete from Leorna") |
| 2 | private | `Private` | |
| 3 | position above 0 and `Decide` says upload | `In Leorna` | `N messages · stays up to date` |
| 4 | position above 0 otherwise | `In Leorna` | `N messages · no longer updated: <reason>` |
| 5 | `Decide` says upload | `Uploads soon` | `within a few minutes` |
| 6 | anything else | `Not uploaded` | `<reason>` |

`Decide` is asked with the company switch on and pause off, so the state shows the user's own choices; pause and the company switch are said once, in the status line. The reason is the first that fits: `older chat` (began before the choice and not picked), `its folder is off`, `Leorna waits for your answer about its folder`, `its folder is not switched on`, `the server refused it; Leorna tries again tomorrow`, `choose what uploads first`.

Buttons by state: `In Leorna` → "Delete from Leorna". `Uploads soon` and `Not uploaded` → "Upload now", "Keep private". `Private` → "Allow upload" (and "Delete from Leorna" in row 1).

A folder's switch shows on when its state is `on`, or when the mode is `all` and its state is not `off`. A `pending` folder is listed under the questions.

### D6. The status line (`Overview.State`, first match wins; each line is asserted whole in AC13)

| State | Line |
| --- | --- |
| `too-old` (the server has no policy route) | `Your company's Leorna server is too old for chat upload. Nothing uploads.` |
| `company-off` | `Your company turned chat upload off. Nothing uploads. Your choices are kept.` |
| `no-choice` | `Nothing uploads yet. Choose what uploads.` |
| `paused` | `Uploads are paused. Nothing uploads. New messages wait on this computer.` |
| `helper-stopped` (nobody holds `chat-upload.lock`) | `Leorna's background helper is not running, so nothing uploads. Restart Leorna to start it.` |
| `trouble` (the helper's last problem is offline, unavailable or server) | `Leorna cannot reach the server right now. It keeps trying. Nothing is lost.` |
| `on` | `Uploads are on. Last upload: <local date and time>.` or `Uploads are on. Nothing was uploaded yet.` |

The helper check takes `login.FileLock` on the helper's lock file with no wait and lets go at once (part 2 D2: the running helper holds it).

### D7. The bridge and the page

- `desktop/chats.go`: one method per row of D3's table, named `ChatUpload<Method>`, each with a time limit (10 s; 30 s for `Folders`, `Chats` and `DeleteFolder`; 10 min for `UploadNow`) and nothing else. `desktop.New` builds the view: `Company` from the app's saved workspace, `Connect` from the bridge's own `login.Manager` (one manager per program, so sign-in renewals stay in one place), `Sources` = `sources.Default`, `PickFolder` = the Wails folder dialog. The bridge holds the view behind a small interface so `desktop` tests use a recording fake (S4).
- The guard (AC15): at the top of `HandOffChat` and of `ShareHandoffChat` (`desktop/handoff.go:165`, `:308`), after the chat id is split: if `view.Private(tool, sessionID)` → return `this chat is private. Allow it in Chats > What uploads first.` before any client is opened.
- `index.html`: the setup card `<section id="chat-setup" hidden>` as the first child of `#workspace-settings` (`:190`); a fourth button `data-chat-action="uploads"` (`:131`) and its panel `<div id="chat-uploads" class="chat-action-panel" hidden>` inside `#handoff-panel`. New script `chat-upload.js`, loaded like the others.
- `navigation.js`: the tab list gains `uploads`; on that tab the "Project setup" block, the chat picker and `#handoff-message` are hidden.
- `chat-upload.js` (plain script, same style as `handoff.js`): loads `ChatUploadOverview()` at start, on `login-changed` and `company-changed`, and every 30 seconds while signed in; shows the setup card when the state is `no-choice` and the user did not press "Not now" in this session; sets the Chats button's small line to "1 folder waits for your answer" / "N folders wait for your answer" when there are questions; draws the tab. All text goes in with `textContent`. Titles and folder names are data from disk, never markup.
- Confirm steps are inline, not a browser dialog: the row shows the question and two buttons. Texts: `Delete this chat from Leorna? It stays on this computer and becomes private, so it is not uploaded again.` [Delete] [Cancel]; `Delete these N chats from Leorna? They stay on this computer and become private.`; `N more chats in M folders will upload.` [Switch] [Cancel].
- After Save on the setup card: `Saved. You can change this any time in Chats > What uploads.` and, for "Only folders I choose", a button "Choose folders" that opens the tab.
- The switch reuses the existing toggle style (`.auto-sync-toggle`, `style.css:161-165`) with `aria-pressed` and a label that says what it does. Every button is a real `<button>`, reachable with the keyboard; status texts are in `role="status"` elements, as on the other panels.
- **Part 4's hook question:** the card says the setup card also asks part 4's hook permission. Part 4 owns that question and its wording. If part 4's branch has an in-app question when this story is built, the builder moves it into `#chat-setup` under the three options (layout only, no new logic) and says so in its report. If not, the card has only the three options.

### D8. The window harness (`chatupload/window_harness_test.go`, from the probe)

- A test-only HTTP server on `127.0.0.1:0` serves `../cmd/leorna-client/frontend/dist` from disk, unchanged, with two additions to `index.html` made in memory: a script after `<head>` and a 1-pixel image before `</body>`.
- The script sets `window.go.desktop.Bridge` to a proxy: each call is a POST to `/__bridge/<name>` with the arguments as JSON; the answer is `{result}` or `{error}` (a rejected promise with the error text, as Wails does). It also sets a small `window.runtime`.
- `/__bridge/ChatUpload<X>` calls the real view's method `<X>` (one table in the harness; S4 proves the real bridge forwards the same names). Every call is recorded with its arguments. Other names get the zero answer the real method gives when nothing is set up, from one table: `LoginStatus` → signed in as "Engineer"; `Workspace` → a made-up company name and `leorna.example.com`, so no real address is ever on a picture.
- The driver: the test gives a list of steps: `click <selector>`, `text <selector> has <text>`, `gone <selector>`, `disabled <selector>`, `read <selector>` (returns the visible texts), `show <selector>` (scroll into view), and `go <name>` (calls back into the test, for example to run a helper cycle between two clicks). Each step waits up to 5 s. The driver posts its report to `/__done`.
- Chrome: `$LEORNA_TEST_CHROME_BIN --headless=new --disable-gpu --disable-software-rasterizer --no-first-run --hide-scrollbars --window-size=1100,1400 --user-data-dir=<os.MkdirTemp, removed after> --screenshot=<file> <url>`, with a 90-second limit. The image's answer is held until `/__done`, so the picture is the end state. The picture goes to `$LEORNA_E2E_SNAPSHOT_DIR/ac<N>-window.png`; without that variable it goes to the test's scratch folder. No banner, no test name and no address on the picture.
- A failed step fails the test with the step and the page's visible text of that part (never a whole chat).
- No new module: only the standard library. The client's `vendor/` does not change.

### D9. `leorna private` for the current chat

- `leorna private` and `leorna private off`, with no tool and no id (`Options.CLI`, `switch.go:109`, routes them to a new `Options.PrivateHere`; the form with tool and id stays as it is).
- The folder is the current folder as part 3 reads it (`Options.folder`, `switch.go:728`), except that a folder on the WSL share (`\\wsl.localhost\<name>\…`) is turned into its Linux path with `commandFolder` instead of being refused. (Inside WSL the `leorna` script passes every command but `switch` straight to the Windows program, `chatupload/command/wsl.go:36`, so this is the folder it sees.)
- The chat: part 3's picker, asked for both tools; the newest wins. If another chat of the folder changed in the last 10 minutes: the numbered list with a terminal, or exit code 3 and the list without one (as `switch` does, `switch.go:413-462`). **The builder calls the same picker `leorna switch` uses on its base**, so when part 4's exact-chat source is there, `leorna private` gets it too.
- Lines: `Marked private: <tool> chat "<title>". It is never uploaded.`; when a copy is in Leorna and there is a terminal: `A copy of this chat is in Leorna. Delete its copy from Leorna too? [y/N]: ` → `Deleted from Leorna.` or `The copy stays in Leorna.`; without a terminal: `A copy of this chat is in Leorna. To delete it: leorna delete <tool> <id>`; for off: `No longer private: <tool> chat "<title>". It uploads again from its first message when your choices allow it.`
- Usage texts (`cliUsage`, `switch.go:38`) gain `private [off]`. Part 3's test that pins the usage text is updated in the same commit (say which).

### D10. Live driver

`chatupload/live_test.go` gains `TestLiveChooseAC1` … `TestLiveChooseAC15`, each calling the same `chooseACn(t, newLive(t))` body as the local test, as parts 2 and 3 do. They skip unless `LEORNA_LIVE_SERVER_FILE` is set. They use only a scratch HOME, scratch tool homes and made-up chats, they never print the address, and they put back what they change (company switch on, pause off). The window harness writes `ac<N>-live.png` into the steps folder.

### D11. Docs

- Client `README.md`: a new section "Choose which chats upload" (the setup card, the tab, the table "What stopping does", `leorna private`), and the chat-upload command list points to it.
- `handoff/README.md`: one line that the app's Continue and Share refuse a private chat.

## Contract and migration changes

- **Contract: none.** Every server call the screens need exists since part 2: upload, policy, delete (`contracts/control-plane.openapi.yaml` at `249e35d`, operations `ingestContextEvents`, `getContextUploadPolicy`, `deleteSessionContext`). The client's copy `api/control-plane.openapi.yaml` is not touched; `make contracts-check` must pass unchanged.
- **Migration: none.** The newest is `000041_chat_upload` (part 2). If an amendment ever needs one here: it takes the next free number after part 4's (part 4 may take `000042`). If two stories end up with the same number, the later one renames its pair, moves the two pins (`internal/store/postgres/migration_version_test.go`, `cmd/devdeploy/main_test.go`) and greps its own tests for the old number.
- **Local store:** `chats.db` keeps version 1. No new column.

## Skills

Every role: `leorna`, then `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`. Builder: `test-driven-development`, `ux-frontend-workbench`, `frontend-testing-workflow`, plus `mutation-testing-discipline` for the guards (D3's ids and `confirmed`, D5's table, the AC15 guard, "Upload now" while paused or off, "Add older chats" picks only what was ticked); mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

Mutants the builder must kill, each by the test named: M1 a widening `Choose` saves without `confirmed` (the AC2 test). M2 the "more chats" number counts older chats (AC2). M3 `Delete` or `DeleteFolder` works without `confirmed` (S3). M4 a delete shows "Private" but skips the server call (AC10, AC6). M5 a deleted chat is not marked private (AC10). M6 "Upload now" ignores pause or the company switch (AC11). M7 `AddOlder` picks a chat that was not ticked (AC12). M8 `Older` lists a private or a new chat (AC12). M9 a folder id is used as a path (S3, AC7). M10 `Discover` or a list call talks to the server (AC4, AC9, S2). M11 switching a folder off deletes its chats (AC5). M12 the hand-off guard is dropped, for Continue and for Share (AC15). M13 two rows of D6 swap places (AC13). M14 `leorna private` takes the newest chat of any folder (AC14). M15 a title is written as HTML (AC9). M16 row 1 of D5 is dropped (S1). M17 the setup card shows again after a choice (AC1).

## Host prerequisites (WSL desktop)

As part 2's plan lists (Go 1.27.5 toolchain, `leorna-test-pg`, the ClickHouse and MongoDB images, gitleaks, Node for the page tests), plus Chrome: `LEORNA_TEST_CHROME_BIN` is a wrapper script that exports `LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and runs `env -u DISPLAY -u WAYLAND_DISPLAY $HOME/.cache/chrome-for-testing/chrome-linux64/chrome "$@"` (Chrome for Testing 156; the bare program dies on a missing `libnspr4.so`). Keep `TMPDIR` short and real (`~/.cache/b0u-<role>/t`): Chrome fails with a long one. A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under the memory cap. Never let a failing assertion print whole chats.

## Tasks (one builder, leorna-client)

Worktree and branch `feat/1k5ntzu0b0u-choose-chats-upload` from the base named in "Status and bases" (read the heads again first, and say which head you started from). One commit per task, `feat(1k5ntzu0b0u): …`, each green (`go build ./... && go vet ./...` plus the task's tests). Write each test first and see it fail for the stated reason. No `.github/` change. Build the control-plane binary from `249e35d` once, as part 2's client builder did.

1. **The state rule.** `chatState` and the folder switch rule (D5) with `TestChatStateTable` (S1): one case per row and per reason, and the orderings that matter (private beats everything; row 1 before row 2).
2. **Finding chats.** `Discover` (D2) with `TestDiscoverFindsChatsWithoutUploading` (S2).
3. **The harness and the first slice.** `window_harness_test.go` (D8). Then the first AC end to end: the AC1 test (it fails: no `#chat-setup`), `View.Overview` and `View.Choose` for the first choice, the bridge methods, the setup card in the page. Green.
4. **The tab, mode and pause.** The fourth tab, `navigation.js`, the status line (D6), the option buttons with the widening question, the pause switch. Tests for AC2, AC3, AC13. Update `scripts/navigation-ui.test.cjs` for the fourth tab in the same commit.
5. **Folders.** `View.Folders`, `SetFolder`, `AddFolder`, the folder rows, the questions list and the Chats button line. Tests for AC4, AC5, AC7, AC8, and S3's folder half.
6. **Chats of a folder.** `View.Chats`, the rows with title and state. Test for AC9, and S3's chat half.
7. **Private, delete, allow.** D4's change to `Delete`; `KeepPrivate`, `Allow`, `Delete`, `DeleteFolder`; the inline confirms. Tests for AC10 and AC6. Run all of part 2's and part 3's AC tests (S6).
8. **Upload now.** `View.UploadNow` on part 3's `syncChat`. Test for AC11.
9. **Add older chats.** `View.Older`, `AddOlder`, the picker. Test for AC12.
10. **The old buttons' guard.** `View.Private`, the two checks in `desktop/handoff.go`, the AC15 test in its own file, and `TestBridgeForwardsEveryChatUploadCall` (S4).
11. **`leorna private`.** D9, with the AC14 test in its own file (it must fail on the base with its own `--- FAIL` line; prove it on a `git archive` copy of the base and keep the log).
12. **The page's own tests.** `scripts/chat-upload-ui.test.cjs` (S5).
13. **Live driver.** D10. Run it once in dry-run mode (`LEORNA_LIVE_DRY_RUN=1`).
14. **Docs.** D11.
15. **Gates, mutation proof, evidence.** `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, `GOOS=windows go vet` as `leorna/references/gates.md` says, `GOOS=darwin go vet ./chatupload/...`; the mutants above; one screenshot per AC (`ac1-window.png` … `ac13-window.png` from the harness, `ac14-terminal.png`, `ac15-terminal.png`), each opened and checked: made-up chats only, no address, no email, no banner. Stop at `ready-for-review`.

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Server.** The live server already runs part 2's control plane (this story changes nothing on the server). An agent confirms the version; it installs nothing unless the server is behind `249e35d`, and then only in local image mode as the shared live notes say. Never Christian's or Yan's servers.
- **L2. Per-AC live checks.** One agent runs every "Live check (agent)" line: the live driver from a scratch HOME (it opens the app's real page and clicks it), and a real browser with the demo sign-in for the admin pages "Chat upload" and Change history. One picture per AC under `<evidence>/live/` (`ac<N>-live.png`), no address bar. It puts back what it changed. A check that cannot run is reported as not run, with the reason.
- **L3. Whole-app click-through walk.** After L2, one agent walks like a user: (a) the whole client page through the harness against the live server: all four left buttons, every tab of Chats, every button of "What uploads" on scratch chats, the setup card; (b) the whole admin console in a real browser: every page linked from the admin home, "Chat upload", Change history, "Signed-in computers". It reports any error on screen, broken button or page that looks wrong, with pictures, and changes nothing it does not put back.
- **L4. Justin's own check.** AC16, with the checklist below.

## Live checklist (Justin; AC16; together with the other stories' live checks)

It needs your Windows PC, this story's Windows app and a server running part 2. The server's address stays out of chat, ClickUp and screenshots.
1. Open the app and sign in. "Account & tools" shows the setup card. Choose "Only folders I choose" and press Save. The card goes away.
2. Open Chats > What uploads. Your real folders are listed, the ones inside WSL too (WSL must be running). Nothing is "In Leorna" yet.
3. Switch one Windows folder and one WSL folder on. Write one message in a Claude Code or Codex chat in each.
4. After about five minutes press Refresh: both chats say "In Leorna". The admin page "Chat upload" shows 2 more chats.
5. Click "Add folder": Windows' own folder picker opens. Cancel it.
6. Open one of the two chats' folder, click "Delete from Leorna", confirm: it says "Private". The admin count is 1 lower.
7. In the WSL terminal, in the other chat's folder, type `leorna private` and answer `y`: Refresh shows "Private", and the admin count is 1 lower again.
8. Switch "Pause uploads" on when you want it quiet again.

## Security and privacy notes (for the PR text)

- **What leaves the computer: nothing new.** The lists are built from the tools' own files and `chats.db`. The only server calls the screens make are part 2's: read the company switch, upload a chat the user picked, delete a chat. No folder name, file path or title is ever sent (part 2's rule, unchanged).
- **The page is treated as untrusted input.** It cannot pass a path (folders come from the system's picker). Ids are checked against the program's own lists. Deletes and a widening choice need a second, explicit step. Titles and folder names are written as text, never as markup (a chat can hold any text).
- **Finding chats is local.** `chats.db` now gets a row for every chat found, also for chats that never upload: session id, folder, start time. It still holds no chat text, and it is mode 600. Titles are read from the files when a list is shown and are stored nowhere.
- **Private means private in every path of the app now:** the helper (part 2), `leorna switch` (part 3, asks every time), and the window's Continue and Share (this story: refused).
- **Delete is complete on the server** (part 2: messages, summaries, search data) and writes one Change history line, "Deleted one of their uploaded chats", with the person's name and no chat text. A copy shared with teammates is its own thing (part 2).
- **Admins see only what was uploaded.** The admin page does not change. Nothing about a chat that stays on the computer is sent.
- **The first choice (Q2).** With A, one option is ticked before the user acts, and nothing uploads until Save. With B the user must tick it. The company's own switch and the one-year deletion apply either way.
- **Screenshots and logs** show made-up chats, a made-up company name and no address, token or email.
- **The harness** listens on 127.0.0.1 only, in tests only. No test hook is added to the shipped program.

## OS caveats

- **Windows:** folder names are compared without letter case (`folderMatch`). "Add folder" uses Windows' folder dialog through Wails. The real window is checked by you (AC16); agents check the same page in headless Chrome.
- **WSL:** WSL folders are found only while that WSL system runs (part 2). Once found they stay listed. They show with the place "WSL: name" and their Linux path. A folder picked through `\\wsl.localhost\…` is stored as its Linux path. `leorna private` works in a WSL terminal through the Windows program (D9).
- **macOS and Linux:** the page and the view are the same code. Built and tested on Linux here; `GOOS=darwin go vet` only for macOS (no Mac in this session). Shipping stays Windows-only (part 2, Q6).
- **Tool homes set only in a shell profile** (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`) are not seen by the app when it is started from the Start menu (part 2's caveat): chats there are not listed.

## Risks

- **Size.** 15 agent-run ACs and a new kind of test. If the builder runs long, the natural cut is: tasks 1–10 and 12–15 first, then task 11 (`leorna private`). Ask before cutting.
- **The window harness is new.** The probe proves the mechanism on today's page. Its Chrome start can be slow under load: 90-second limit, and a start failure is reported as such, not as a failed AC.
- **Part 4 under this branch.** Part 4 will change `chatupload` (the picker, perhaps the CLI usage text and the setup card). The builder starts from part 4's head and reads its approved plan first. If part 4 changes after this story started, merge its branch in and rerun everything.
- **The state is this computer's knowledge.** "In Leorna" means this computer uploaded it and did not delete it. A chat the server deleted after one year, or deleted from another computer, still shows "In Leorna" here until its next upload try. A "list my uploaded chats" route would fix it (follow-up 4).
- **Many chats.** A first look reads the start of every chat file (up to 1 MiB each for Claude Code). It is bounded by the 10-second budget per call and continues on the next call. A folder's list shows at most 200 chats.
- **D4 touches part 2's `Delete`.** Small, and no cited test pins the old value, but it is part 2's accepted code: S6 runs all of part 2's and part 3's AC tests on this head.
- **"Upload now" on a very large chat** can take minutes (16 MiB per step). The button shows "Uploading…" until it is done; the rest of the page stays usable.
- **Q4 A can surprise:** a wider choice reaches back to the first choice. The number and the question are the guard.

## Choices made (say if you want any changed)

1. The upload screens are a fourth tab in Chats, "What uploads", not a new left button. The setup card is in "Account & tools", as the card says.
2. "Keep private" is offered only on chats that are not in Leorna. A chat that is in Leorna gets "Delete from Leorna", which also makes it private. So "Private" on the page means "not in Leorna", except the one case the page names itself (a copy sent by a switch you allowed, or a delete that failed).
3. "Upload now" also works for a chat in a folder that is off (part 2's rule: the pick is the more exact wish). It does not work while paused or off by the company.
4. The window's Continue and Share refuse a private chat. They do not ask "send this one time?" as the terminal does. A folder that is off, or pause, does not stop them: the click is the user's own, and the page already says it uploads.
5. `leorna private` asks before it deletes the copy; Enter keeps it.
6. The widening question appears only when the number is above 0.
7. Confirm steps are on the page, not a system dialog.
8. Titles are read from the files each time; they are not stored.
9. The AC tests click the real page in headless Chrome. The other panels of the page get canned answers in that harness.
10. Folder switches are per place: the same path on this computer and inside WSL are two rows.
11. No "select all older chats" button for everything at once; there is one tick box per folder.

## Assumptions (for the PR text)

- Part 4's hook question belongs to part 4 (D7).
- The helper runs in the background as part 2 built it; the app does not upload by itself, except for "Upload now".
- "Few clicks": the first choice is 1 or 2 clicks; a folder is 1 click; a chat action is 1 click, 2 for a delete.
- A CI gap is not fixed here: the client's CI does not run the end-to-end tests or the window harness (they need a control-plane binary and Chrome). They run locally, as in stories 1–3.
- The demo person on the live server can upload chats (as in story 2's live checks).

## Follow-ups (not in this story; I propose cards, I create none)

1. Tray icon for the helper on Windows: Pause uploads, Open Leorna (Q1).
2. A Windows notification for "Ask me for each new folder", so the app does not need to be open (Q1; needs follow-up 1's icon).
3. A "Continue in another tool" button on each chat, built on `leorna switch`'s engine, so the app's Continue also follows the upload rules, handles large chats and keeps the list's state true (Q1). Today the app's Continue re-sends the whole chat and refuses chats over 32 MiB (part 2, "Other things found").
4. "List my uploaded chats" on the server (part 2's follow-up 5), so the window shows the server's truth, also across computers.
5. Uninstall: stop the helper and remove its start entry (part 2's follow-up 8).
6. One shared end-to-end harness package in the client (story 1's follow-up; this story adds the window harness to the copy in `chatupload`).

## Other things found (not fixed here unless noted)

- The window's Continue and Share upload a chat marked private. **Fixed here** (AC15).
- After a delete, the store still said the chat had messages on the server. **Fixed here** (D4).
- The app's Continue does not record what it uploaded in `chats.db`, so a chat sent that way still shows "Not uploaded" in the new list. Not fixed here: follow-up 3.
- A copy made by Share lives on the server under its own id for a year (part 2's note). The new list does not show it. Not fixed here.

## Completion contract

The builder returns: branch, head SHA, the base SHA it started from (and whether it was part 4's or part 3's head), `git diff --stat <base branch>...HEAD`, the gate results with real exit codes, one line per AC and supporting test (name → result), the mutants and which test killed each, the screenshots it saved, anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write, no merge of `main`. The story is ready for hand-over only when a fresh review is clean on the current head, the verifier and the blind auditor accept AC1–AC15 on that head with the control-plane head `249e35d` named, and `ac-check.sh --reviews` prints `READY FOR THE USER` (AC16 owed to Justin). The live checks follow when the live server is up; their results go to `<evidence>/live/`.

Forecast and receipt (planner): planned for 60–90 minutes, took about 100. Comparable receipts used: part 2's and part 3's plans (same harness, same pipeline). The extra time went into proving the window harness, which removes the main unknown for the builder.


## Justin's answers (2026-12-19)

"Hey I just got on my laptop and I just started the installation of the server. You can start story 4 and story 5 on go but again I don't want it to affect other stories and cause conflicts. Just make sure you're managing the agents right with that" → "go": the plan, all proposed ACs (the `(live)` one is Justin's, at the end with the other stories' live checks) and every ⭐ (Q1–Q5 = A).

## Pipeline state

- 2026-12-19: approved. Stories 4 (1k5ntzu0b0t) and 5 (1k5ntzu0b0u) build in parallel, each in its own worktree from story 3's head `6f124cc` (story 3 in review). Story 5 merges story 4's branch in (a merge, never a rebase) once story 4 is accepted; story 3's later fix commits are merged into both the same way. Never `main`.
- 2026-12-19: builder dispatched (Opus xhigh), worktree ~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0u-choose-chats-upload from 6f124cc; ClickUp card set to "in progress" and read back.
- 2026-12-19: builder ready-for-review at 01216fd (17 commits on 6f124cc; 36 mutants killed; 29 rulings); round-1 review dispatched (Fable high).
- 2026-12-19 (story 4 review 1, trial merge 8700f76 + 01216fd): one conflict, `chatupload/switch.go` (usage line; `switchRun` fields `mine` and `private`), keep both; builds and vets. At combine time decide: `leorna private` calls `pick`, so after the merge it goes through story 4's terminal step (takes this terminal's chat with the hook on, can print story 4's no-record line); story 5's tests build Options without Hooks, so add a test then.
- 2026-12-19: review 1 REVIEW AGAIN at 01216fd (P1 R1-1 hand-added chat keeps uploading after its folder is switched off — Justin's decision; P2 R1-2 Allow upload forgets a real copy); P3s to follow-ups.
- 2026-12-19 (Justin, R1-1): a folder switched off AFTER a chat was picked (Add older chats / Upload now) stops that chat's new messages; a chat picked while its folder is already off still uploads (part 2's rule kept for that case). Fixer 1 dispatched for R1-1 + R1-2.
- 2026-12-19: fixer 1 → c63b797 (R1-1 hold picks on switch-off, R1-2 window Allow keeps the copy); review 2 (full, Opus high) dispatched.
- 2026-12-19: review 2 ASK JUSTIN at c63b797 (P1 R2-1 two drive-letter spellings lose the window's answer/off; P2 R2-2 `leorna private off` forgets a kept copy; P2 R2-3 a switch copy mark escapes the folder-off hold). Justin: fix all three; **D9 wording change approved**: `leorna private off` on a chat whose copy is still in Leorna says "No longer private: <tool> chat "<title>". Its copy stays in Leorna; new messages upload when your choices allow it." (chats with no copy keep the D9 line; AC14's sentence unchanged; its test step 4 changes to match). Fixer 2 dispatched.
- 2026-12-19: fixer 2 → a8136ea (R2-1 one state across spellings; R2-2 approved private-off line; R2-3 hold switch copy marks); review 3 (delta) dispatched.
- 2026-12-19: review 3 at a8136ea: R2-1..R2-3 fixed; R3-1 P2 (id form of private off forgets a copy) → standing 'medium gets fixed'; fixer 3 dispatched, reusing Justin's approved private-off line. R3-2 P3 to follow-ups.
- 2026-12-19: fixer 3 → 339aa23 (R3-1: id form off through allowHere; copy line 'chat no longer private: its copy stays in Leorna; new messages upload when your choices allow it'); review 4 (delta) dispatched.
- 2026-12-19: review 4 clean at 339aa23 (MOVE ON); verifier dispatched.
- 2026-12-19: verifier NOT clean at 339aa23 (AC4/AC7/AC14/AC15 production wiring unpinned: W1–W4b survive; story 2 AC8 helper-exit timing only on head 3/17); fixer 4 dispatched.
- 2026-12-20: fixer 4 → ad28b36 (AC4/7/14/15 wiring pins; story 2 AC8 timing = pre-existing flake); review 5 (delta 339aa23..ad28b36) dispatched.
- 2026-12-20: review 5 clean (MOVE ON ad28b36; P3 R5-1..4 to follow-ups); verifier 2 dispatched.
- 2026-12-20: verifier 2 NOT clean at ad28b36 (AC4, AC7, AC14: wiring hops chatView/newChatView path/CLI/Main unpinned in own tests); fixer 5 dispatched (pins + ENTRY-CHAIN sweep). Merge plan changed: story 5 merges story 4's final head (which will hold story 3) once, not story 3 separately.
- 2026-12-20: fixer 5 → 050d5af (entry-chain pins: nested desktop tests, built programs; 55/55 hop mutants killed); review 6 (delta) dispatched.
- 2026-12-20: review 6 clean (MOVE ON 050d5af; P3 R6-1..3). Waiting for story 4 review 7: if MOVE ON, bring story 4's head (with story 3) into story 5, plus R6-1 test fix, then review → verifier → auditor.
- 2026-12-20: bring-in of story 4 (5329358, holds story 3) dispatched; conflict switch.go; plus R6-1 test fix.
- 2026-12-20: bring-in-4 → merge c235348 + f4c5432 (ownChat: leorna private takes this terminal's own chat) + docs + tests; head 71cfe0d. Open: WSL leorna private gap (asked Justin); make check e2e >600 s. Review 7 dispatched.
- 2026-12-20: review 7 ASK JUSTIN (P2 only R7-1..3) → fix (medium standing; R7-2 Justin chose fix in story 5); fixer 6 dispatched.
- 2026-12-20: fixer 6 → 102191c (R7-1 ownChat, R7-2 WSL private, R7-3 syncMu, R7-4); review 8 dispatched.
- 2026-12-20: review 8 clean (MOVE ON 102191c). Holding for story 4's final head (fixer 7 on AC3 running), then bring-in + R8-1 P3 pins.
- 2026-12-20: bring-in-5 (story 4 f393bba) + R8-1 pins + R8-2 README dispatched.
- 2026-12-20: bring-in-5 → merge 02363c6 (f393bba) + S1/S4/S3/S8 pins + README; head 7b7652f; review 9 dispatched.
- 2026-12-20: review 9 clean (MOVE ON 7b7652f); verifier 3 dispatched (base f393bba).
- 2026-12-20: verifier 3 clean on 7b7652f (15/15 agent ACs; P3 V3-1 M9 mapping, V3-2 AC8 flake under load). Blind auditor dispatched (Opus xhigh, base f393bba).
- 2026-12-20: Justin OK'd the live check using the app's real page in hidden Chrome against the live server ("that is fine then as long as it runs the live server and everything"); no WebView2 debugging-port route. AC16 (real window) stays his.
- 2026-12-20: blind auditor NOT ACCEPTED AC4, AC6, AC9, AC13 (test gaps; product correct); fixer 7 dispatched.
- 2026-12-20: fixer 7 → cf06076 (test-only AC4/6/9/13). Review 10 (delta) dispatched.
- 2026-12-20: review 10 P2 R10-1 (AC13 too-old row unpaired) → "fix" (standing); fixer 8 dispatched.
- 2026-12-20: fixer 8 → 3f83b0c (AC13 pair too-old/no-choice; 36 row moves graded). Review 11 (delta) dispatched.
- 2026-12-20: review 11 clean (MOVE ON at 3f83b0c). Verifier 4 dispatched.
- 2026-12-21T00:13:00Z verifier 4 CLEAN on 3f83b0c (15/15, AC16 live owed); selfcheck READY FOR THE USER. Next: blind auditor 2.
- 2026-12-21T00:13:33Z blind auditor 2 dispatched (Opus xhigh, auditor-2/, head 3f83b0c).
- 2026-12-21T00:59:43Z auditor 2 clean 15/15; ac-check-3f83b0c.txt: REVIEWS CLEAN, READY FOR THE USER 15/16 (AC16 owed). Next: live check.
- 2026-12-21T01:00:44Z live check dispatched (Opus high, live/, brief 1k5ntzu0b0u-choose-chats-upload-live-check.md).
- 2026-12-21T01:20:49Z live check clean: AC1–AC14 accepted live; AC15 no live step (plan named TestLiveChooseAC15, build lacks it) → asking Justin; AC16 owed.
- 2026-12-21T01:21:38Z Justin: AC15 'Accept locally (Recommended)': live step missing recorded as follow-up; proceed to ClickUp + finisher.
- 2026-12-21T01:31:12Z finisher ready: drafts in finisher/ (pr-client.md, review-prompt, team-message SEND AFTER MERGE, steps-for-justin). No PR (Justin).
- 2026-12-21T01:31:38Z ClickUp: 35 images + comment 1800650000109201 posted (poster); status set to in verification. Story 5 handed over; AC16 owed to Justin.
