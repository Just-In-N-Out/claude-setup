# Engineers switch a chat to another coding tool with one terminal command (1k5ntzu0b0q)

Part 3 of 5 of "autonomous context switching". Plan only: nothing is built yet.

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. How does the `leorna` command get onto the PC?** Today the app is one downloaded file, `leorna-client.exe`. There is no installer and nothing on the PATH. The app is also a window program, and a window program cannot talk in a terminal (proved again here, probe P1).
- ⭐ **A. The app makes the command itself.** At its start the app writes a copy of itself, `leorna.exe`, into `%LOCALAPPDATA%\Leorna\bin`, marked as a terminal program (two bytes in the file header differ; the rest is the same program). It adds that folder to your user PATH once. For each running WSL system it writes a small script `~/.local/bin/leorna` that calls the Windows program. No new download, no release change, no CI change. After an app update the copy is replaced at the next app start.
- B. Ship a second file `leorna.exe` in every release. Cleaner in the long run (needed once the app is code-signed), but it changes the release script, CI and the self-updater. You said no CI changes, so I made it follow-up 1.
- C. A `leorna.cmd` wrapper around the app. No copy, but Ctrl+C in the tool then shows Windows' "Terminate batch job (Y/N)?", and Git Bash cannot find a `.cmd` by its short name.

**Q2. The first switch of a chat that was never allowed to upload.** The card says: ask once "upload this chat / always for this folder / no".
- ⭐ **A. As the card says, with "no" as the answer when you just press Enter.** "1) this chat" uploads only this chat (and its copies). "2) always this folder" also turns the folder on for background upload. If you never chose an upload mode, both answers set the smallest one ("only the folders I pick"), so nothing else starts uploading.
- B. Only yes or no for this one chat. Simpler, but you are asked again for every chat in the folder.

**Q3. A chat you said no to: marked private, its folder turned off, or upload paused.** Every switch goes through the server, so such a chat cannot switch without being uploaded. It must not go up silently.
- ⭐ **A. Ask every time, default no.** One line says why it is blocked, then "Send it this one time? [y/N]". On yes it is uploaded for this switch and stays stored like your other chats (secrets removed). Nothing else changes: the chat stays private, the folder stays off, pause stays on, and the copy of a private chat is private too. Without a terminal it is never sent.
- B. The same, but Leorna deletes the server copy right after the switch. More private, more moving parts (a failure in between leaves the copy on the server). Follow-up 9 if you want it later.
- C. Never ask: refuse and show the command that allows the chat.

**Q4. Two or more chats of this folder changed in the last 10 minutes** (for example two Claude Code windows in one repo).
- ⭐ **A. Show a short numbered list, newest first. Enter takes the newest.** One key press, and you never switch the wrong chat without seeing it.
- B. Always take the newest and only print which one it was.

**Q5. How much of a long chat does the other tool get?** I measured all 208 chats on this desktop. 206 hold under 256 KiB of text. The largest holds 1.86 MiB (about 470,000 tokens), which does not fit in any tool's memory.
- ⭐ **A. The first message plus the newest messages, up to 256 KiB of text (about 65,000 tokens).** A line in the chat says how many messages were left out. The server always holds the whole chat. 206 of 208 chats here go over whole.
- B. Always everything. The two largest chats here would then open in a tool that cannot hold them.

**Q6. May agents run Windows checks on this desktop that touch only scratch places?** The checks for Q1 need a real Windows run: a scratch registry key under `HKCU\Software\Leorna\Test\<random>` (deleted after), scratch folders, and one scratch folder inside the Ubuntu home. Never your real PATH, Run key, tool homes or sign-in.
- ⭐ **A. Yes** (the same kind of yes as story 1's Q3).
- B. No: then AC9 and the Windows half of AC10 become yours to check by hand.

**Q7. Your own check (AC11) needs your Windows PC, your real sign-in and your real Claude Code and Codex.**
- ⭐ **A. Once at the end, together with the live checks of stories 1 and 2.**
- B. Right after this story is built.

## Status and bases

**Status:** APPROVED by Justin 2026-12-19 ("After user story two finishes start 3 ok"), with every ⭐ answer (Q1–Q7 = A); build starts once story 2's code is final. Card: [Engineers switch a chat to another coding tool with one terminal command](https://app.clickup.com/t/1k5ntzu0b0q), Sprint 13, status "to do", no comments, no dependencies, **no ACs on the card**. All ACs below are proposed.

**Bases (read again 2026-12-18 22:55 EST):**
- **leorna-client:** new branch `feat/1k5ntzu0b0q-leorna-switch` from story 2's branch `feat/1k5ntzu0b0p-background-chat-upload` = `8690d79ac82fb397c322ffffaf4cf6bfc8df1c16`. That head moved twice while I planned (`3e904af` → `4e280fe` → `8690d79`, story 2's fixer 1). The two new commits add `chatupload/console_windows.go` and touch `chatupload/main.go`; this plan uses them. **The builder reads the head again before branching.**
- **leorna-control-plane:** **no change in this story** (see "Contract and migration changes"). The tests run against a binary built from story 2's control-plane branch `feat/1k5ntzu0b0p-background-chat-upload` = `249e35df0cc9fa17e4ac785d1b9f403905632bdb`.
- The shared main checkouts and story 2's worktree were not touched. I read with `git show` and `git archive` copies only.

**Stacking rule (Justin, 2026-12-18):** these branches never merge `main` and never bring `main` in. Story 3 follows story 2: if story 2's client branch gets a new commit, merge **that branch** into the story-3 branch (a merge, never a rebase), then run the gates and every AC test again. So `ac-check.sh --base` is story 2's client head that the branch started from, and diff stats are `git diff --stat feat/1k5ntzu0b0p-background-chat-upload...HEAD`.

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0b0q/`. The live server's address lives only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600) and is never written here, in a log, a picture, chat or a card.

## Playback

You want one terminal command. In a project folder you type `leorna switch codex` (or `leorna switch claude`). Leorna takes the chat you were in with the other tool, makes sure its newest messages are on your company's server, downloads the chat back from the server, writes it into the tool you named and opens that tool on the chat, in the same terminal. It must work when Claude has hit its usage limit. It must be frictionless: no list in the normal case, no browser, and the sign-in from story 1 is reused. Only chats the user allowed may be uploaded (story 2's rules); a private or switched-off chat never goes up silently. Claude Code and Codex only. Windows and WSL first.

## Summary and size

- **One repo: leorna-client.** No control-plane change, no contract change, no migration.
- New: the `switch` command inside package `chatupload` (it shares story 2's local database, rules, upload path and test harness); a small cgo-free package `chatupload/command` that puts the command on the PC; one new write function each in `toolconnector/claudecode` and `toolconnector/codex`; `application.RunToolHere`; `cmd/leorna`.
- Reused, not redone: `login.Manager` (story 1), `chatupload.Store`/`Decide`/the runner's upload step, the tail readers and `scrub` (story 2), `handoff.Fetch`, `nativewrite`.
- Size: about 3,000 lines with tests. One builder.
- Not here: hooks (part 4), the upload settings screen (part 5), Cursor.

**What the user will notice (say if any of it is wrong):**
- The switched chat comes back from the server. So secrets in it read `[removed secret: <rule>]`.
- Only what the user and the assistant wrote travels. Tool calls, tool output and thinking do not (as in today's hand-off).
- Each switch makes a new chat in the other tool. The old chat stays where it was.
- The command looks at the exact folder you are in. It does not look in parent folders.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test and one "Live check (agent)" line. "The server count" is the number "Chats stored" on the admin page "Chat upload".

- AC1 (proposed): Given a signed-in engineer whose Claude Code chat in a folder is allowed to upload and has messages the server does not have yet, when they type `leorna switch codex` in that folder, then only the missing messages are sent, the chat is downloaded from the server, a new Codex chat for that folder holds its messages in order with any secret shown as a removed-secret marker, and Codex starts in the same terminal in that folder resumed on that chat, while Claude Code is never started. Test: `TestAC1SwitchSendsNewMessagesAndOpensCodexWithTheChat`
  - Verification: `go test -count=1 -v -run '^TestAC1SwitchSendsNewMessagesAndOpensCodexWithTheChat$' ./chatupload/` with the `LEORNA_E2E_*` variables set; pass line present, no skip.
  - Live check (agent): run the live driver's step `TestLiveSwitchAC1` from a scratch HOME against the live server. It must print that Codex was started on the new chat. In the browser the server count is 1 higher than before the step.
- AC2 (proposed): Given the same for a Codex chat, when they type `leorna switch claude` in that folder, then only the missing messages are sent, the chat is downloaded from the server, a new Claude Code chat for that folder holds its messages in order, and Claude Code starts in the same terminal in that folder resumed on that chat, while Codex is never started. Test: `TestAC2SwitchFromCodexOpensClaudeCodeWithTheChat`
  - Verification: `go test -count=1 -v -run '^TestAC2SwitchFromCodexOpensClaudeCodeWithTheChat$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC2` against the live server. It must print that Claude Code was started on the new chat. The server count is 1 higher.
- AC3 (proposed): Given a chat that was switched to Codex and continued there, when the engineer types `leorna switch claude` in the same folder, then nothing is asked, the Claude Code chat that opens holds the old messages and the ones written in Codex, and the copy kept the first chat's upload choice, so its new messages also upload in the background. Test: `TestAC3SwitchingBackCarriesWhatWasSaidInTheOtherTool`
  - Verification: `go test -count=1 -v -run '^TestAC3SwitchingBackCarriesWhatWasSaidInTheOtherTool$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC3` against the live server. The chat read back from the server after the second switch must end with the message written in Codex. The server count is 2 higher (the chat and its Codex copy).
- AC4 (proposed): Given the server cannot be reached, or it answers with an error, or the engineer is not signed in, or the company turned chat upload off, when they type `leorna switch codex`, then one plain line says why and what to do, the exit code is 1, no file is written into Codex and no tool is started; and when the server is back the same command switches the chat. Test: `TestAC4WithoutTheServerNothingIsWrittenOrOpened`
  - Verification: `go test -count=1 -v -run '^TestAC4WithoutTheServerNothingIsWrittenOrOpened$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC4`. The agent turns chat upload off on the admin page when the driver asks, sees the driver report the refusal, and turns it on again. Change history must show both clicks. The server count moves only after it is on again.
- AC5 (proposed): Given a chat that was never allowed to upload (no upload mode chosen yet, or its folder not turned on, or the chat is older than the choice), when the engineer types the switch in a terminal, then they are asked once to upload this chat, to always upload this folder, or to stop; on "stop", on plain Enter, or with no terminal, nothing about the chat is sent (not its text, its id or its folder) and nothing is written; on "this chat" the chat is sent and switched and the same chat is not asked about again; on "this folder" the folder is also turned on, so another chat in it switches with no question. Test: `TestAC5AChatNeverAllowedIsAskedOnceBeforeItIsSent`
  - Verification: `go test -count=1 -v -run '^TestAC5AChatNeverAllowedIsAskedOnceBeforeItIsSent$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC5`. The server count must not move after the answer "stop" and must be 1 higher after the answer "this chat".
- AC6 (proposed): Given a chat the engineer said no to (marked private, or its folder turned off, or upload paused), when they type the switch in a terminal, then a yes-or-no question is asked every time with no as the default; on no, or with no terminal, nothing about the chat is sent and nothing is written; on yes the chat is sent for this switch only, so the chat is still private, the folder still off and pause still on afterwards, and the copy of a private chat is private. Test: `TestAC6APrivateOrOffChatIsNeverSentWithoutAYes`
  - Verification: `go test -count=1 -v -run '^TestAC6APrivateOrOffChatIsNeverSentWithoutAYes$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC6`. The server count must not move after "no" and must be 1 higher after "yes"; after a helper cycle it must not rise again (the copy stayed private).
- AC7 (proposed): Given several chats on the computer, when the engineer types `leorna switch codex` in a folder, then the Claude Code chat of exactly this folder that changed last is taken and its title and age are printed; a chat of a parent, child or other folder is never taken; when two or more chats of this folder changed in the last 10 minutes a short numbered list is shown newest first and Enter takes the newest; with no terminal it stops and names `--chat`; `--chat <session id>` takes that chat with no list; and with no chat in this folder it says so and names up to three folders that have chats. Test: `TestAC7SwitchTakesTheNewestChatOfThisFolder`
  - Verification: `go test -count=1 -v -run '^TestAC7SwitchTakesTheNewestChatOfThisFolder$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC7`. The chat read back from the live server must end with the last message of the newest chat of the folder, not of the other chats the driver made. The server count is 1 higher.
- AC8 (proposed): Given a Claude Code chat whose file is larger than 32 MiB and whose messages hold more than 1 MiB of text, when the engineer switches it, then the switch works, the file is read in steps of at most 16 MiB, the server holds every message, and the Codex chat holds the first message, a line saying how many messages were left out, and the newest messages, with at most 256 KiB of message text in total. Test: `TestAC8ALargeChatSwitchesAndTheCopyStaysSmall`
  - Verification: `go test -count=1 -v -run '^TestAC8ALargeChatSwitchesAndTheCopyStaysSmall$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveSwitchAC8` (a made-up 40 MiB chat). The number of messages read back from the live server must equal the number in the file, and the driver must print how many the Codex copy left out. The server count is 1 higher.
- AC9 (proposed): Given Windows and an app file that is a window program, when the app's start step runs, then `leorna.exe` exists in the Leorna `bin` folder, equals the app file except that it is marked as a console program, and prints its answer when run; the folder is on the user's PATH exactly once, also after a second start, and the PATH value keeps its type and its other entries; a newer app file replaces the copy even while the old copy is running; and the helper's `remove` takes the copy and the PATH entry away. Test: `TestAC9WindowsGetsTheLeornaCommandOnThePath`
  - Verification: build with `GOOS=windows CGO_ENABLED=0 go test -c -o <scratch>/command.test.exe ./chatupload/command/` and run it through WSL interop with `-test.v -test.run '^TestAC9WindowsGetsTheLeornaCommandOnThePath$'`; pass line present, no skip.
  - Live check (agent): on this Windows desktop, with the test program built from the reviewed head, run the install step into a scratch folder and a scratch registry key, then start the copy inside a real hidden console window. The copy's own report must say it wrote to a console. No server is involved.
- AC10 (proposed): Given a folder inside WSL with a Claude Code chat made inside WSL, when the engineer types `leorna switch codex` in the WSL terminal, then the `leorna` script passes the Linux folder, the system's name and whether a terminal is there to the Leorna program, any question is asked and answered in that terminal, the program sends and downloads the chat through the server and writes the Codex chat into the WSL Codex home under the Linux folder name, and the script starts the Linux Codex in the same terminal in that folder resumed on that chat. Test: `TestAC10TheWSLCommandSwitchesThroughTheWindowsProgram`
  - Verification: `go test -count=1 -v -run '^TestAC10TheWSLCommandSwitchesThroughTheWindowsProgram$' ./chatupload/`; pass line present, no skip. The Windows-only parts are the supporting receipts W1–W3 below.
  - Live check (agent): run `TestLiveSwitchAC10` against the live server (the real script, a scratch WSL-style home). It must print that the Linux Codex was started on the new chat. The server count is 1 higher.
- AC11 (proposed) (live): Given your Windows PC with this story's app, your real sign-in and your real Claude Code and Codex, when you open a new terminal, go to a project folder where you used Claude Code and type `leorna switch codex`, then Codex opens on that chat with no browser and no list; `leorna switch claude` brings you back with what you wrote in Codex; the same works in your WSL terminal; and the same works at a moment when Claude says you hit your usage limit (checklist in "Live checklist").

### What each test asserts (for the builder, reviewers, verifier and auditor)

"Harness" is `chatupload/e2e_harness_test.go`: a real control plane on loopback, a counting network, scratch tool homes. Every test uses made-up chats and a fake tool program that records its arguments and its working folder.

- Test of AC1: the chat has 5 messages; 3 are already on the server (a helper cycle ran). One later message holds a made-up secret built from parts. After the switch: exactly one upload was sent and it carried message numbers 3 and 4 only; one download followed it; the Codex rollout file exists under the scratch Codex home, its recorded folder is the switch folder, and its user and assistant texts are the 5 messages in order, with the marker `[removed secret:` in place of the secret and the secret's text nowhere in the file; the fake `codex` was started once with `resume <id of that file>` in that folder; no `claude` program was started (none exists on the test's PATH). The exit code is the fake tool's (the test makes it 7 to prove it is passed on).
- Test of AC2: the mirror. The Claude Code file sits at `projects/<folder name as Claude Code writes it>/<id>.jsonl`; the fake `claude` was started with `--resume <id>`.
- Test of AC3: after AC1's steps the test appends two messages to the Codex copy (as Codex would). `leorna switch claude` with an input that would fail the test if read (no question). The upload carried only the copy's new messages (the helper had sent the rest, or the switch sent the copy from its start: both are counted and the server must hold the copy complete). The Claude Code chat's texts end with the two Codex messages. The copy's row in `chats.db` has the same `older_picked` and `private` values as the first chat's row. A helper cycle then uploads one more message appended to the Claude Code copy.
- Test of AC4: four cases, each on a fresh chat. Offline (the harness network fails every request); the server answers 503 to the upload; no saved sign-in (empty vault); the admin turned chat upload off. In each: exit code 1; the output holds the case's line from D4, whole; the scratch Codex home has no new file (walk it before and after); the fake tool was not started. Then the fault is taken away and the same command exits 0 with the chat in Codex. In the "off" case no upload request was sent at all.
- Test of AC5: three chat states (no mode chosen; mode "folders" and the folder not on; mode "all" and a chat older than the choice). For each: answer "3", an empty line, and no terminal. All three send no request whose bytes hold the chat's id, its folder or a marker word from its text (`e2eNetwork.everything()`), write nothing, start nothing; exit codes 1, 1 and 3. Then answer "1": the chat is on the server, Codex opened, the row is picked, and a second switch of the same chat reads no input. Then, for the first two states, answer "2" on a new chat: the folder is on (`Folders`), the mode is "folders" where none was chosen and is unchanged where one was, and a third chat of that folder switches with no question. The question is printed exactly once per run.
- Test of AC6: three states (private; folder off; paused). For each: answers "n", empty line and no terminal send nothing about the chat (same byte check), write nothing; exit codes 1, 1, 3. Answer "y": the chat is on the server and Codex opened; afterwards the row is still private / the folder still off / pause still on; a second switch asks again. For the private chat, the Codex copy's id is private in `chats.db` and a helper cycle sends nothing about the copy.
- Test of AC7: chats in `/work/app` (two, changed 3 hours and 20 minutes ago), `/work` and `/work/app/sub` (newer than both). The switch in `/work/app` takes the 20-minute chat and prints its title and "20 minutes ago". Then a third chat in `/work/app` changed 2 minutes ago and the second is touched to 5 minutes ago: with a terminal the list shows those two, newest first, and an empty line takes the newest, "2" takes the other; with no terminal exit code 3 and the text names `--chat`; `--chat <id of the 3-hour chat>` takes it with no list. In `/work/none`: exit code 1, the line says no chat was found and names `/work/app`. A `--chat` value that is not a session id is refused with exit code 2.
- Test of AC8: the file is 40 MiB: 1,200 messages of 1 KiB each between large tool-output lines (which carry no message text). After the switch: the harness saw at least 3 read steps and no step read more than 16 MiB (the command's own step report, also checked against upload counts); the server holds 1,200 messages; the Codex copy holds message 1, one note with the number left out, and the newest messages; the summed text of its messages is at most 262,144 bytes and at least 200,000 (so the budget is used); 1 + newest + left out = 1,200. The test compares lengths and hashes, never whole chats in a failure message.
- Test of AC9 (Windows only, `//go:build windows`, package `chatupload/command`): the "app file" is a copy of the test program with the header field set to "window program". `Ensure` into a scratch bin folder and a scratch registry key holding a made-up PATH of type REG_EXPAND_SZ with three entries. Then: the copy's bytes equal the test program's own bytes (so only the two header bytes differ from the "app file"); running the copy with `-test.run` of a helper test prints that helper's line through a pipe; the PATH value still has type REG_EXPAND_SZ, its three entries in order, and the bin folder once at the end; a second `Ensure` changes nothing (value bytes equal, copy's modified time equal). While the copy runs (a helper test that sleeps), `Ensure` with a different "app file" succeeds, the new copy's bytes are the new file's console form, and the running process still exits 0. `Remove` deletes the copy and the PATH entry and leaves the three entries. A file that is not a Windows program, or whose header field is neither 2 nor 3, is refused and nothing is written.
- Test of AC10 (Linux): the test writes the real script text (`command.WSLScript`) with the test program itself as "the Windows program" (started again in command mode, as story 2's AC7 does), and a fake `codex` on the PATH. The script runs under `sh` in the chat's folder with a pseudo-terminal for the question case and with plain pipes for the no-terminal case. Asserts: the program received `--tty 1` (or `0`), the system's name, the physical folder and the home; a consent answer typed into the script's terminal reached the program; the Codex chat sits in the scratch home under the Linux folder name and has mode 600 after the script ran; the fake `codex` got `resume <id>` in the folder; a non-switch command (`status`) passes straight through; a program that prints anything but a well-formed result line starts no tool.

### Supporting tests (not ac-check rows; the verifier runs them and names the head)

- S1 `TestSwitchConsentTable`: every row of D5's table, pure function, plus the mutants below.
- S2 `TestSwitchUploadsAgainWhenTheServerLostTheChat`: the server answers 404 on download, or holds fewer messages than were sent: the chat is sent once more from its first message and then switches; a second shortfall stops with exit code 1 and writes nothing.
- S3 `TestSwitchIgnoresStaleHigherNumberedMessages`: the server holds old messages with numbers above the chat's current end (story 2 follow-up R1-8): the copy holds none of them.
- S4 `TestSwitchTwiceWithNothingNewOpensTheSameCopy`: no second file is written.
- S5 `TestTheOldInjectOutputIsUnchanged`: `InjectSession` and `RenderSession`/`RenderRollout` write the same bytes as on the base for a pinned pack (golden files made on the base).
- S6 `TestSwitchRefusesAFolderInsideWSLFromWindows` and `TestSwitchRefusesAMissingToolHome`.
- S7 `TestLeornaCommandNames`: `leorna status`, `leorna pause on`… reach story 2's commands; `leorna run`, `leorna install`, `leorna remove` are refused; `leorna` alone prints the usage; exit codes 0, 1, 2, 3 as in D2.
- S8 `TestWSLFlagsAreChecked`: a system name with `\`, `/` or a space, the names `.` and `..`, a system that is not running, a relative or `..` folder, a NUL or a line break are refused before any path is built.
- S9 `TestWSLScriptQuotesTheProgramPath`: paths with spaces, `'`, `$`, backticks and `&`; `dash -n` accepts the script.
- W1 (Windows, interop) `TestWriteSwitchedThroughTheWSLShare`: both tools' `WriteSwitched` write under `\\wsl.localhost\<this system>\…\<scratch>` with a Linux folder name; read back from Linux the bytes equal the Linux run's.
- W2 (Windows, interop) `TestConsoleCopyTalksInARealConsole`: as probe P1, the copy is started inside a hidden console and reports "stdout is a console: true"; the window-program original reports false.
- W3 (Windows, interop) `TestWSLScriptIsInstalledExecutable`: `EnsureWSL` into a scratch folder of this Ubuntu: mode 755, the marker line, the right program path; a file without the marker is left alone.

### Mutants the builder must kill (mutation-testing-discipline, under the 4 GB cap)

M1 consent returns "allowed" for a private chat (the AC6 test fails). M2 the same for folder off, M3 for paused (AC6). M4 "never decided" counts as allowed (AC5). M5 the default answer is yes (AC5 and AC6). M6 no terminal counts as yes (AC5, AC6). M7 the company-off check is dropped on the client (AC4; the server's 403 must not be the only guard that makes it pass: assert no upload request). M8 the copy of a private chat is not marked private (AC6). M9 the copy does not take over `older_picked` (AC3). M10 the write happens before the download succeeded (AC4). M11 the picker takes the newest chat of any folder (AC7). M12 the 10-minute list is dropped (AC7). M13 the budget is not applied (AC8). M14 the whole file is read in one step (AC8). M15 the stale-number filter is dropped (S3). M16 the PATH entry is added without the duplicate check (AC9). M17 the header check accepts any file (AC9). M18 the script starts a tool on a malformed result line (AC10). M19 the system-name check is dropped (S8).

## What exists today (client lines from `8690d79`, control plane from `249e35d`)

- **Today's hand-off is a button in the app.** `desktop/handoff.go:101` picks a folder (kept only until the app closes), `:125` lists the 20 newest chats, `:165` `HandOffChat` calls `handoff.Send`, and `:204-211` shows a command to copy: `codex resume <id>` or `claude --resume <id>`. The user pastes it into a terminal.
- **`handoff.Send`** (`handoff/send.go:73`): `ReadChat` (`:98`, the whole file) → `Upload` (`:105`, the whole chat from message 0) → `Fetch` (`:108`) → `tc.Inject` (`:112`).
- **The whole-file read refuses large chats:** `toolconnector/claudecode/chats.go:163` refuses a file over `chat.MaxBytes` = 32 MiB (`toolconnector/internal/chat/chat.go:21`). A 176 MiB chat exists on this desktop.
- **Story 2 added the parts this story needs.** Position-based readers of any file size: `claudecode.ReadTail` (`toolconnector/claudecode/tail.go:62`), `codex.ReadTail` (`toolconnector/codex/tail.go:79`). Upload of only new messages: `handoff.UploadNew` (`handoff/upload.go:63`), with the scrubber as the only door (`numberedEvents`, `:271`). The policy read `handoff.UploadPolicy` (`:206`). The helper's upload step `(*Runner).upload` (`chatupload/runner.go:447`, 16 MiB a step, `:42`), its rule table `Decide` (`chatupload/decide.go`), its local database `chats.db` with `SetPrivate`, `SetFolder`, `SetMode`, `AddOlderChat` (`chatupload/settings.go`), and its command line `Options.Main` (`chatupload/main.go`).
- **`handoff.Fetch`** (`handoff/handoff.go:27`) reads `GET /v1/client/context/sessions/{id}`: all messages of the chat (the server caps at 100,000, `internal/knowledge/clickhouse/store.go:245`) plus a summary of at most about 32 KiB (`internal/knowledge/normalize.go:11`). There is no "newest part only" read. A 404 comes back as "unexpected server response".
- **Two sign-in clients:** `login.Manager.Client` (64 KiB answers, `login/manager.go:373`) and `HandoffClient` (32 MiB answers, `:379`, limit at `:28`). `chatupload.ConnectWith` (`chatupload/app_cgo.go:39`) gives only the small one today.
- **Writers:** `claudecode.RenderSession` (`toolconnector/claudecode/handoff.go:117`) needs a folder that is absolute **on the system the program runs on** (`:121`); `InjectSession` (`:217`) never creates the tool home and never changes an existing chat. `codex.RenderRollout` (`toolconnector/codex/inject.go:114`) and `InjectSession` (`:315`); its note carries the summary cut to 2,000 characters (`:177`). The id of a copy is a hash of the chat and the folder, so the same switch twice gives the same copy.
- **Finding the tools on Windows:** `application/open_tool_windows.go:300` `programsAt` knows where `claude.exe` and `codex.exe` live and never runs a `.cmd` (`:39`). Its starter opens a **new** console (`:408`); nothing starts a tool in the current one.
- **The app is a window program:** `scripts/build-windows-client.ps1:30` builds with `-H windowsgui`; the release holds one file (`scripts/release.py:176`). Story 2's fixer made helper commands print by joining the parent's console (`chatupload/console_windows.go`), and its README says the shell does not wait and the answer can appear after the next prompt. That is enough for one printed line. It is not enough for a command that asks a question and then runs a tool in the terminal.
- **The app's start step** for story 2's start-at-login entry is `desktop/helper_entry_production.go:14` (production builds only). The program's entry `cmd/leorna-client/main.go:50` branches to the helper before anything else of the app runs.

## Proved here (planner, 2026-12-18, scratch only under `~/.cache/b0q-planner/`; nothing in the repos, the registry, the PATH, the tool homes or the sign-in was touched)

Scripts and logs: `~/.cache/b0q-planner/probes/`. (The brief let me write only this plan file, so they are not in the evidence folder. Copy them there if you want to keep them.)

- **Sizes** (`probe-size.log`): all 208 Claude Code and Codex chats on this desktop read with story 2's readers in 7.5 s. Message text over 256 KiB: 2 chats. Over 1 MiB: 1. Over 32 MiB: 0. The largest file is 176.0 MiB and holds 1.86 MiB of text in 1,801 messages (largest single message 48 KB). So the download from the server is small in practice, and a budget for the copy is needed.
- **P1, console copy** (`probe-p1-console.log`): a Go program built with `-H windowsgui`, run in a real hidden console: "stdout write: 0 bytes, The handle is invalid", and the same for a child it starts. The same file with the header's subsystem field changed from 2 to 3 (one byte differs, checked with `cmp`): writes to the console, stdin and stdout are a console, and a child program it starts gets the same console.
- **P2, interop** (`probe-p2-interop.log`): a Windows program started from WSL gets pipes. It can print a question and read the typed answer, with plain pipes and inside a pseudo-terminal. It cannot see that a terminal is there, so the script must tell it.
- **P3, writing into WSL from Windows** (`probe-p3-wslwrite.log`): a Windows program read a chat through `\\wsl.localhost\Ubuntu\…` and wrote a Codex rollout into a scratch WSL home with a Linux folder name. The bytes equal the Linux run's. The file's owner is right; its mode is 644 (a Linux run gives 600). `claudecode.RenderSession` refuses the Linux folder name on Windows ("an absolute project folder is required").
- **P4, the script** (`probe-p4-shim.log`, `p4-wsl-shim-draft.sh`): the draft script passed the folder, the system's name and the terminal flag, the typed answer reached the Windows program, and the script then started a stand-in `codex resume <id>` in the folder. `dash -n` accepts it.
- **P5, installing the script** (`probe-p5-shim-install.log`): a Windows program wrote an executable script (mode 755) into a scratch folder of the running Ubuntu with `wsl.exe -d Ubuntu -e sh -s`, with the Windows program's path turned into its `/mnt/c/…` form, spaces included.
- **P6, a link inside the WSL tool home** (`probe-p6-symlink.log`): when `.codex/sessions` is a Linux symbolic link, the write through the share fails and writes nothing (the Linux run refuses it by name). Safe, but the Windows message is unclear ("Cannot create a file when that file already exists").
- **Base check** (`probe-red-base-8690d79.log`): on story 2's head `switch` is not a command: `Options.Main` prints the usage and returns 2. A test that drives the switch through `Options.Main` fails there with its own `--- FAIL` line.

## Design

### D1. The idea in plain words

`leorna switch codex` does these steps in order. Any failure stops it, and nothing is written into the other tool before the download succeeded.

1. Find the chat: the newest Claude Code chat of this folder (D3).
2. Check the other tool was used on this system (its home folder exists). If not, stop before anything is sent.
3. Open the saved sign-in and the company (story 1). No sign-in, no switch.
4. Ask the server whether the company allows chat upload. Off: stop.
5. Check the user's own rules for this chat (D5). Ask when needed.
6. Send the messages the server does not have yet (D6).
7. Download the chat from the server (D7).
8. Cut it to the budget (D7) and write it as a new chat of the other tool (D8).
9. Give the copy the first chat's upload choice (D9).
10. Start the other tool on the copy, in this terminal (D10).

### D2. The command line

```
leorna switch <claude|codex> [--chat <session id>] [--no-open]
leorna status | mode … | folder … | private … | pause … | delete …     (story 2's commands, unchanged)
leorna version | help
```

- `claude-code` is accepted for `claude`. The tool named is where the chat goes. The chat comes from the other one.
- `--no-open` writes the copy and prints the command to continue, and starts nothing.
- Exit codes: 0 done (with a tool started: the tool's own exit code); 1 refused or failed, with one plain line; 2 wrong usage; 3 an answer is needed and there is no terminal.
- The last lines on standard output are for programs (part 4's hooks, the WSL script): `resume: <claude|codex> <id>` and `file: <path of the new chat>`. Questions and progress go to standard error.
- Flags set only by the WSL script: `--tty 0|1`, `--wsl-distro`, `--wsl-cwd`, `--wsl-home`, `--wsl-claude-home`, `--wsl-codex-home` (D11).
- `run`, `install` and `remove` stay with `leorna-client.exe --chat-upload-helper`.

Code: `chatupload.CLI(args []string) int` beside `Main`. New `Options` fields carry what tests replace: the input, the progress writer, "is a terminal", the current folder, the tool starter, and the WSL path maker. The command and the helper share `chats.db` (SQLite with a 5-second busy wait, `chatupload/store.go:92`).

### D3. Which chat

- The folder is the physical current folder. It is compared with each chat's own recorded folder using story 2's `folderMatch` (Windows paths without case). Exact match only.
- Claude Code: the files in `projects/<folder name>/`, each confirmed by the folder recorded inside the file (two folders can share a folder name). Codex: rollouts sorted by change time, newest first, reading only each file's first line for its folder. Use the same listing the helper uses (`sources`), and read only file heads.
- The newest by change time wins. Sub-agent files are not chats (they sit one level deeper and are not listed).
- If another chat of this folder also changed in the last 10 minutes: the list (Q4). At most 5 lines: title (the first user message, cut to 60 characters) and age.
- `--chat <id>` (checked with `chat.ValidSessionID`) takes that chat of the source tool wherever it is. Its own recorded folder is used and printed.
- **Part 4 plugs in here:** a hook knows the session id and passes `--chat`. Inside the code the picker is one small interface (`Locate(ctx, tool, folder) (chat, others, error)`), so a later "chat the hook reported" source is one more implementation.

### D4. What the user reads (each line is asserted whole in the test named)

| When | Line | Code |
|---|---|---|
| chat picked | `Switching the Claude Code chat "<title>" (changed <age> ago) to Codex.` | |
| no chat here | `No Claude Code chat was found for this folder. Chats exist for: <up to 3 folders>. Go there, or name the chat with --chat <id>.` | 1 |
| tool never used | `Codex has not been used on this system yet. Start it once, then try again.` | 1 |
| not signed in | `You are not signed in to Leorna on this computer. Open the Leorna app, sign in once, then run this again.` | 1 |
| no company yet | `The Leorna app is not connected to your company yet. Open it once, then run this again.` | 1 |
| server not reachable or error | `Leorna's server cannot be reached. A switch always goes through the server, so nothing was switched. Try again when you are online.` | 1 |
| company off | `Your company turned chat upload off, so chats cannot be switched through Leorna.` | 1 |
| never allowed | `Leorna has not uploaded this chat. A switch sends it to your company's Leorna server (secrets are removed first).` then `  1) Upload this chat and switch`, `  2) Always upload chats in this folder, and switch`, `  3) No, stop`, `Choose 1, 2 or 3 [3]: ` | |
| said no before | `You marked this chat private.` or `Upload is off for this folder.` or `Chat upload is paused.` then ` A switch sends it to your company's Leorna server (secrets are removed first). Send it this one time? [y/N]: ` | |
| answer needed, no terminal | `Leorna needs your answer before it sends this chat. Run the command in a terminal.` | 3 |
| user said no | `Nothing was sent.` | 1 |
| long chat | `The chat is long: Codex gets the first message and the newest <n> of <total> messages. All of it is stored in Leorna.` | |
| `--no-open` | `Ready. Continue with: codex resume <id>` | 0 |
| tool program not found | `Codex was not found on this computer. Your chat is ready: run codex resume <id> in <folder>.` | 1 |

Option 2 is shown only when it would change something (not in mode "all"). No line ever holds a token, the server's address or the tenant id. The only chat text printed is the title, to the user's own terminal.

### D5. The consent rule (one pure function next to `Decide`, mutation-tested)

`SwitchConsent(DecideInput) Consent`, first match wins:

| # | State | Result |
|---|---|---|
| 1 | the company turned upload off | refuse |
| 2 | the chat is private | ask again (reason: private) |
| 3 | its folder is off | ask again (reason: folder off) |
| 4 | pause is on | ask again (reason: paused) |
| 5 | `Decide` says upload | allowed, no question |
| 6 | everything else (no mode, folder new or waiting, folder not on in mode "folders", older than the choice and not picked) | ask first (1, 2, 3) |

What the answers store:
- "1) this chat": `older_picked` for the chat. If no mode was ever chosen: mode "folders" (this also sets the moment of "the choice").
- "2) this folder": the same, plus the folder on.
- "yes" to "ask again": **nothing** in the settings. The upload of this one switch passes although the row is private, off or paused. The chat's upload position is saved, so a later yes sends only what is new.

`Decide` itself and the helper's behaviour do not change.

### D6. Sending what is missing

New `chatupload` function (working name `SyncChat`): makes sure the chat has its row, then repeats the runner's upload step from the saved position until the end of the file. Each step reads at most 16 MiB of file and sends batches as story 2 does (scrubbed, 1,000 messages or 1.5 MiB each). It prints one progress line per step. It reports the steps it took. Rules:
- `handoff.ErrRestart` (the server has none of the chat): reset the row and send from message 0, once.
- An "allow once" argument lets it pass a private row (rows 2–4 of D5 after a yes). Without it, story 2's last-moment private check stays.
- The helper may send the same messages at the same time. That is harmless: the server keeps one message per number.
- Errors keep story 2's kinds (`ErrSignedOut`, `ErrUploadDisabled`, `ErrUnavailable`, `ErrRejected`) and map to D4's lines.

### D7. Downloading and cutting to the budget

- `ConnectWith` also puts `manager.HandoffClient(company)` on the `Session`. `handoff.Fetch` reads the chat with it. A new error `handoff.ErrNoChat` names the 404.
- Keep only messages whose number is below the chat's local next number (stale higher numbers, S3).
- If the server answered 404, or returned fewer messages than were sent: reset the row, send the chat once more from message 0, download again. A second shortfall stops with D4's server line. The other tool never gets a chat with a hole.
- A server answer over 32 MiB is refused by the client limit, with D4's server line. No chat here is near it (follow-up 2).
- **Budget:** `switchBudgetBytes = 256 << 10` of message text. If the chat fits, all of it goes. If not: message 1 (cut to its first 8 KiB), then as many of the newest whole messages as fit. If the newest message alone is larger, its last part that fits. The copy's note says how many messages were left out.

### D8. Writing the copy (additive; `toolconnector.Connector` is not changed)

New function in each of `toolconnector/claudecode` and `toolconnector/codex`:

```go
// WriteSwitched writes pack as a new chat of this tool and returns its id and file.
// home is the tool's home as this program reaches it (it may be a \\wsl.localhost path).
// cwd is the folder as the tool itself records it (it may be a Linux path on Windows).
// left is how many earlier messages were left out (0: none).
func WriteSwitched(ctx context.Context, home, cwd string, pack tc.ContextPack, left int) (id, file string, err error)
```

- `cwd` must be absolute in its own style (`/…`, `X:\…` or `\\…`) and hold no NUL or line break. The folder name Claude Code uses is made from the `cwd` string as today (`projectDirName`).
- Everything else is today's writer: the home is never created, an existing chat is never changed, the write goes through `nativewrite.ApplyOrClean`, the id is the same hash (so the same switch twice opens the same copy).
- The note gets one more sentence when `left > 0`. With `left == 0` the bytes are today's (S5 pins this with golden files made on the base).
- Through the WSL share a failed write with a link in the way gets a plain message (P6).

### D9. The copy keeps the chat's own choice

After the write, a new store function (working name `MarkCopy`) gives the copy's id the first chat's `older_picked` and `private` values. It works before the helper has found the copy, the same way `SetPrivate` does since story 2's fix R1-4 (a mark row with source `*`); `saveFound` takes `older_picked` over from the mark as it already takes `private`. So a copy of an allowed chat uploads under the same rules, a copy of a picked chat is picked, a copy of a private chat is private. Folder rules need nothing: the copy is in the same folder.

### D10. Starting the tool in this terminal

New `application.RunToolHere(ctx, tool, args, dir) (exitCode int, err error)`:
- **Windows:** find the program with the existing `programsAt`/`resolve` (never a `.cmd`, fixed arguments, no shell). Start it as a child in `dir` with this console's input and output, ignore Ctrl+C in the parent while it runs (the tool handles it), wait, pass its exit code on.
- **Linux and macOS:** `exec.LookPath`, change to `dir`, then `syscall.Exec` (the command becomes the tool).
- Arguments are fixed: `codex resume <id>` and `claude --resume <id>`, the same as the app shows today. The id is a UUID the program made itself.
- With no terminal (rare: a script), nothing is started and the `--no-open` lines are printed.

### D11. Putting the command on the PC (package `chatupload/command`, no cgo; Q1 A)

**The console copy.** `consoleBytes` checks the file is a Windows program (`MZ`, `PE\0\0`, optional-header magic `0x10b` or `0x20b`) and that the subsystem field (2 bytes at optional header + 68) is 2 or 3, then sets it to 3. Anything else is refused. `Ensure(exe)`:
1. Target `<LocalAppData>\Leorna\bin\leorna.exe`. A stamp file beside it holds the app file's size, change time and SHA-256. Same size and time: done. Else hash; same hash: done.
2. Write `leorna.exe.new`, move a present `leorna.exe` aside to `leorna.exe.old-<n>` (a running program can be renamed, not overwritten), move the new one in, write the stamp, delete old ones that are no longer running (best effort).
3. PATH: read `HKCU\Environment\Path` and its type. If no entry equals the bin folder (compared after expanding variables, without case and without a trailing `\`), append the folder's full path at the **end**, write it back with the same type, and broadcast the "environment changed" message. If the value would pass 2,047 characters, do not write and report it in `status`.
4. `Remove` deletes the copy, the stamp and the PATH entry (only our own entry).

The entry point: `cmd/leorna-client/main.go` runs `chatupload.CLI` when the program's own file name is `leorna` (without `.exe`, any case), before the helper branch. `Ensure` is called where story 2's start entry is written (`desktop/helper_entry_production.go`, production builds only) and by the helper's `install`; `remove` calls `Remove`. New open terminals see the PATH; terminals that were already open do not.

**WSL.** For each running WSL system (story 2's `ListRunningWSL`; a stopped one is never started) `EnsureWSL` runs `wsl.exe -d <name> -e sh -s` (no window, 5 s limit) and writes `~/.local/bin/leorna`, mode 755, through a temporary file and a rename. A present file without our marker line is left alone and named in `status`. The app does it at start; the helper does it the first time it sees a system running. The script (final text is the builder's, from the proven draft `p4-wsl-shim-draft.sh`):

```sh
#!/bin/sh
# leorna-command v1 (written by the Leorna app; your changes are overwritten)
set -u
exe='<the /mnt/… path of leorna.exe, single-quoted by Go>'
if [ ! -x "$exe" ]; then
  echo "leorna: the Leorna program was not found on Windows. Open the Leorna app once, then try again." >&2
  exit 1
fi
if [ "${1-}" != "switch" ]; then exec "$exe" "$@"; fi
shift
tty=0; if [ -t 0 ] && [ -t 2 ]; then tty=1; fi
out=$("$exe" switch --no-open --tty "$tty" --wsl-distro "${WSL_DISTRO_NAME-}" --wsl-cwd "$(pwd -P)" --wsl-home "$HOME" \
  --wsl-claude-home "${CLAUDE_CONFIG_DIR-}" --wsl-codex-home "${CODEX_HOME-}" "$@") || exit $?
out=$(printf '%s\n' "$out" | tr -d '\r')
line=$(printf '%s\n' "$out" | grep -E '^resume: (claude|codex) [0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' | tail -n 1)
if [ -z "$line" ]; then printf '%s\n' "$out"; exit 0; fi
tool=${line#resume: }; id=${tool#* }; tool=${tool%% *}
file=$(printf '%s\n' "$out" | sed -n 's/^file: //p' | tail -n 1)
case "$file" in "$HOME"/*) [ -f "$file" ] && chmod 600 "$file" ;; esac
case "$tool" in
  claude) exec claude --resume "$id" ;;
  codex) exec codex resume "$id" ;;
esac
```

**The Windows program with the `--wsl-*` flags** works for the source `wsl:<name>` (story 2's label): it checks the name against the running systems and the pattern `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$` (so never `.` or `..`), checks every Linux path (absolute, no `..` part, no NUL, no line break), and reaches the files as `\\wsl.localhost\<name>\<path>`. It reads the chat there, sends and downloads as usual, writes the copy into that system's tool home with the Linux folder name (D8), and prints the result lines with the Linux path of the file. The script then makes the file private (mode 600) and starts the tool. One sign-in serves Windows and WSL: the one in Windows.

Typed in a Windows terminal while standing in a `\\wsl.localhost\…` folder, the command stops and says: `This folder is inside WSL. Run leorna switch in the WSL terminal.`

**Linux and macOS** (story 2's Q6 answer): the code builds and its tests run on all three systems, and `cmd/leorna` is the plain program for them. This story installs the command on Windows and in WSL only. No CI change.

### D12. Tests and the live driver

- AC tests and S1–S9 live in package `chatupload` and use story 2's harness (`e2e_harness_test.go`) and fixtures. New helpers go in a new file `switch_harness_test.go`: a fake tool program (the test program started again under the tool's name; it writes its arguments and folder to a file and exits with a given code), a "switch here" runner, and a walk of a tool home.
- Where it is cheap, an AC test drives the command through `Options.Main` or as its own process using only names that exist on the base. Then the base run fails per test (base check above). Where a test must name a new symbol, the base run is a build failure (`undefined: …`), which `ac-check.sh` accepts; the mutant list shows each test can also fail on its own assertion.
- `chatupload/live_test.go` gets `TestLiveSwitchAC1` … `TestLiveSwitchAC8` and `TestLiveSwitchAC10`: the same test bodies run against the live server (story 2's `newLive`: the mode-600 server file, a scratch HOME, scratch tool homes, made-up chats, the fake tool, the agent approves the sign-in in the browser with the demo sign-in). `LEORNA_LIVE_DRY_RUN=1` runs them against the local control plane. They print no address, token, tenant id or email. They are not ac-check rows.
- Windows tests (AC9, W1–W3) are cgo-free and run as `GOOS=windows CGO_ENABLED=0 go test -c` programs through WSL interop, as story 1's AC8 does. They use a scratch registry key and scratch folders only.
- Never let a failing assertion print whole chats: compare lengths and hashes first (the desktop froze on that once).

### D13. Docs

README: a new section "Switch a chat from the terminal" (the command, what is asked and when, what the copy holds, WSL, how to remove the command), and the hand-off section points to it. `handoff/README.md`: the new error and the budget. Story 2's README lines about typing `leorna-client.exe --chat-upload-helper …` gain "or `leorna …`".

### D14. What part 4 (hooks) and part 5 (settings screen) can build on

- `--chat <id>` and `--no-open`, the result lines `resume:` and `file:`, and exit code 3 ("an answer is needed"). A hook that already asked the user will need a way to pass the answer; that flag is part 4's to add (follow-up 8).
- The picker interface (D3) and `SwitchConsent` (D5).
- Part 5's screen changes the same settings the questions write (`SetMode`, `SetFolder`, `older_picked`, `SetPrivate`).

## Contract and migration changes

**None.** The client uses three calls that exist since story 2: the upload, `GET /v1/client/context/policy` and `GET /v1/client/context/sessions/{id}`. `contracts/control-plane.openapi.yaml` and the client's copy stay byte-identical (`make contracts-check`). No migration after `000041`. `chats.db` keeps its columns. If the builder finds it needs a server change after all, it stops and reports; it does not add one.

## Skills

Every role: `leorna`, then `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`. Builder: `test-driven-development`, plus `mutation-testing-discipline` for the guards (the mutant list above); mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. `api-contract-drift-guard` is not needed while the contract does not change.

## Verification mechanics (orchestrator)

- One repo. `ac-check.sh --repo <client worktree> --base <story 2's client head the branch started from> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers AC1–AC10. AC11 is owed to Justin, so the wanted last line is `READY FOR THE USER`.
- The base is **not** `origin/main`. `review-check.sh --base` takes the same story-2 head.
- The verifier and the auditor each build the control-plane binary from `249e35d` (or story 2's newer control-plane head, named in the report), start their own ClickHouse and MongoDB containers and their own database as in story 2, and run AC1–AC8 and AC10 on Linux and AC9 through interop. Base logs: the same tests on the base head with head's test files copied in.
- If story 2's client head moves after this branch started and is merged in (stacking rule), the base becomes that new head and every AC test runs again.
- Live checks come after `ac-check.sh` is satisfied, when Justin says his live server is up.
- The session sits in neither repo's story worktree: every writing agent starts in its own worktree, brought up to the named head first.

## Host prerequisites (checked 2026-12-18 on the WSL desktop)

Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`; golangci-lint and govulncheck in `~/.local/leorna-toolchain/bin`; gcc present; gitleaks at `/usr/local/bin/gitleaks`; Docker works with story 2's images; WSL interop runs Windows programs (`wsl.exe`, `cmd.exe`, `powershell.exe` reachable; `WSL_DISTRO_NAME=Ubuntu`); `dash` and `script` present. **Missing:** a Windows C compiler (no `x86_64-w64-mingw32-gcc`), so Windows tests here are the cgo-free packages only and the full Windows app comes from the story's normal Windows build, as in stories 1 and 2. Gates: `make check`, then `node --test scripts/*-ui.test.cjs`, then `make lint audit`, then `GOOS=windows CGO_ENABLED=0 go vet ./chatupload/command/ ./toolconnector/... ./application/...`. Keep `TMPDIR` short and real (`~/.cache/b0q-<role>/t`). A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under the memory cap. No kill in the last 2 hours while planning.

## Tasks — client (one builder, in this order, one commit a task, each green)

Each task is test first: write the named test, see it fail for the right reason, make it pass, run the package.

1. **Branch.** Read story 2's client head again. `feat/1k5ntzu0b0q-leorna-switch` from it, in the builder's own worktree. Run `make check` once and record the tally (the base line for "nothing else broke").
2. **Golden files for the old writers** (S5), made on the base before any writer changes.
3. **`WriteSwitched` in `claudecode` and `codex`** (D8), with unit tests for the folder styles, the note sentence, "home missing", "chat exists" and the link message. W1 on Windows through interop.
4. **`handoff.ErrNoChat`** and `Session` gets the hand-off client (D7).
5. **`SwitchConsent`** (D5) with S1.
6. **`SyncChat` and `MarkCopy`** (D6, D9) with unit tests on a fake server: restart, allow once, steps of 16 MiB, the mark before the chat is found.
7. **The picker** (D3) with unit tests: exact folder, shared folder names, the 10-minute rule, `--chat`.
8. **The budget** (D7) as a pure function with unit tests at the edges (fits exactly, one message over, first message over 8 KiB, newest message over the budget).
9. **`application.RunToolHere`** (D10) with tests using a fake tool program; the Windows file compiles under `GOOS=windows go vet`.
10. **The `switch` command** (D1, D2, D4): `chatupload.CLI`, the flow, the lines. Then the tests of AC1, AC2, AC3, AC4, AC5, AC6, AC7, AC8 in that order, one commit each with whatever the flow still needed. S2, S3, S4, S6, S7.
11. **`cmd/leorna`** and the name check in `cmd/leorna-client/main.go`.
12. **Package `chatupload/command`:** `consoleBytes`, `Ensure`, `Remove`, the PATH entry (D11) with the test of AC9 and W2 through interop.
13. **WSL:** the script text, `EnsureWSL`, the `--wsl-*` flags and their checks, with S8, S9, W3 and the test of AC10.
14. **Wire the start step:** `desktop/helper_entry_production.go` and the helper's `install`/`remove`/`status` (D11).
15. **The live driver** (D12), proven with `LEORNA_LIVE_DRY_RUN=1`.
16. **Mutants** M1–M19 under the memory cap; a table in the hand-over (mutant → test that failed).
17. **Docs** (D13).
18. **Gates** on the final head, real exit codes kept; one terminal capture per AC rendered to a picture (no banner, no address, no email); the builder's receipt last. Stop at `ready-for-review`.

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Server.** This story changes no server code. An agent only confirms that Justin's own live server runs story 2's control-plane head (the reviewed one). If it is behind, it installs that head in local image mode as the shared live notes say. Never Christian's or Yan's servers. The address stays in the mode-600 file.
- **L2. Per-AC live checks.** One agent runs every "Live check (agent)" line above: the live driver from a scratch HOME, and a real browser for the admin pages with the demo sign-in. One screenshot per AC it accepts, `<evidence>/live/ac<N>-live.png`, with no address bar, domain, tenant id, token or email, plus its log. It puts back what it changed (the company switch, pause) and deletes nothing by hand. A check that cannot run is reported as not run, with the reason, and that AC stays NOT VERIFIED (live).
- **L3. Whole-app click-through walk.** After L2, one agent walks the app like a user in a real browser: every page linked from the admin home, "Chat upload", "Signed-in computers", Change history, the knowledge and usage pages, and the sign-in pages. Read-mostly. It reports any error on screen, broken link or page that looks wrong, with pictures. It changes nothing it does not put back.
- **L4. Justin's own check.** AC11, with the checklist below.

## Live checklist (Justin; AC11)

It needs your Windows PC, this story's Windows app, your real sign-in and a server running story 2. The server's address stays out of chat, ClickUp and screenshots.
1. Start the app once (signed in). Close the window.
2. Open a **new** Windows Terminal tab. `leorna version` prints a version.
3. Go to a project folder where you talked to Claude Code today. Type `leorna switch codex`. If it asks, answer 1. Codex opens on that chat. No browser opened.
4. Write one message in Codex and leave it. Type `leorna switch claude`. Claude Code opens with the old chat and your Codex message. Nothing was asked.
5. Open your WSL terminal (Ubuntu), go to a project folder where you used Claude Code inside WSL, and do steps 3 and 4 there.
6. Any day Claude says you hit your usage limit: type `leorna switch codex` in that folder. Codex opens on the chat.
7. On the admin page "Chat upload", "Chats stored" went up by the chats you switched and their copies.

## Security and privacy notes (for the PR text)

- **Nothing goes up without a yes.** The only door to the server is story 2's upload with the scrubber in it. The switch checks the company switch and the user's rules first (D5), asks when a chat was never allowed or was refused, defaults to no, and never treats "no terminal" as yes. AC5 and AC6 check the request bytes for the chat's id, folder and text.
- **Private stays private.** A yes for one switch changes no setting. The copy of a private chat is private.
- **The server stays the source.** The copy is what the server returned, so it holds the scrubbed text. Nothing is written into the other tool before the download succeeded.
- **Sign-in.** Reused from story 1 through `login.Manager`. The command never prints a token. With no sign-in it stops and tells the user to open the app. No browser is opened by the command.
- **Starting programs.** Fixed arguments, an id the program made itself, no shell, never a `.cmd` on Windows. The WSL script starts a tool only on a result line that matches a strict pattern.
- **Paths from the WSL script** are checked before use: the system's name against a pattern and the running list (so no path to another computer can be built), every folder absolute with no `..`.
- **The PATH entry** is the user's own folder, added at the end, so it cannot hide another program. The copy is made from the app's own file, checked to be a Windows program.
- **Writing into tool homes** goes through `nativewrite` as today: no home is created, no existing chat is changed, links in the way are refused.
- **Data kept:** the server keeps the chat for 1 year (story 2). Each switch adds a copy as its own chat once the copy uploads.
- **Agents** never touch the real `~/.claude`, `~/.codex`, PATH, Run key or sign-in. Tests use scratch homes, a scratch registry key and made-up chats.

## OS caveats

- **Windows terminal:** the app file prints nothing useful in a terminal (window program). The command is the console copy. A terminal that was open before the app first started does not know the command yet: open a new one.
- **Windows, antivirus:** a program that writes a changed copy of itself can look odd to a virus scanner. The app is unsigned today, so the copy is no worse than the app. If the copy is blocked, `status` says the command is not installed, and the app's hand-off button still works. Once the app is code-signed the copy's signature would be invalid: follow-up 1 must land before signing.
- **Windows, Ctrl+C:** goes to the tool, not to Leorna.
- **WSL:** needs the Windows app installed and signed in, WSL interop on, and `~/.local/bin` on the PATH (Ubuntu's default profile adds it when the folder exists; a brand-new folder needs a new shell). The script is written only into running systems. Chats in WSL are not filed under a project (story 2's rule for WSL sources).
- **WSL files written from Windows** get mode 644; the script sets 600 on the new chat.
- **Git Bash on Windows:** runs `leorna.exe` like any program. Not tested here.
- **Linux and macOS:** built and tested, not installed (story 2's Q6). A real Linux desktop needs a keyring for the sign-in (story 1).
- **Folders:** exact folder only. Claude Code and Codex record the physical folder; the command uses the physical folder too.

## Risks

- **Story 2 is still in its fix rounds.** Its client head moved twice during planning. The builder starts from the newest head; later commits come in by a merge of story 2's branch.
- **Tool formats.** The copy is written in today's formats (already used by the app's hand-off). A tool update can change them. The live check and AC11 catch it; the fix is in one writer.
- **`codex resume <id>` / `claude --resume <id>`** are the commands the app shows today. If a tool renames one, D10 has one place to change.
- **Two programs on one database.** The command and the helper both write `chats.db`. SQLite waits up to 5 s. A double send is harmless.
- **A first switch of a huge chat takes time** (it must be uploaded first). Progress lines show it. The largest chat here needs about 2 MiB of upload.
- **A chat with more than 100,000 messages** cannot be downloaded (server cap). The user gets the server line. None exists here.
- **Copies add up on the server.** Each switch is a new chat whose first part repeats the old one, at most 256 KiB each. Follow-up 3.
- **The list (Q4) can appear often** for people who run many sessions in one folder. Enter takes the newest, and part 4's hooks pass the exact chat.
- **Windows Terminal and PATH:** some terminals pick up a new PATH only after a restart of the terminal app. The README says so.

## Choices made (say if you want any changed)

1. The command is `leorna`, and it also runs story 2's settings commands (`leorna status`, `leorna pause on`…).
2. The switch code lives in package `chatupload`, because it shares the database, the rules, the upload step and the test harness. A neutral package name is follow-up 10.
3. WSL uses the Windows program and the Windows sign-in (the same line as story 2's Q1). No Linux sign-in inside WSL.
4. The tool is opened on the system the folder is on. A WSL folder opens the Linux tool.
5. Exact folder match, no parent folders.
6. The copy takes over the first chat's own flags (picked, private), nothing more.
7. The first message is always kept in a cut copy (it usually holds the task).
8. No server change: the whole chat is downloaded and cut on the client.
9. The app's hand-off button keeps today's `handoff.Send` path. Moving it to the new path is follow-up 11.
10. Exit code 3 for "an answer is needed and there is no terminal".
11. Probe files stayed in scratch, because the brief let me write only the plan.

## Assumptions (for the PR text)

- The card has no ACs; AC1–AC11 are proposed here and approved with "go".
- "Always through the server" also holds on one computer (Justin, 2026-12-16).
- Windows and WSL ship; Linux and macOS are built and tested only; no CI change.
- Cursor is out.
- The live server already runs stories 1 and 2.

## Follow-ups (not in this story; I propose cards, I create none)

1. Ship a separately built `leorna.exe` in the release (and sign it) in place of the console copy. Needed before the app is code-signed.
2. A server read of "the newest part only" for chats whose text passes 32 MiB.
3. Mark copied messages so the server does not store the same text again in every copy.
4. Install the command on macOS and Linux.
5. A sign-in store for WSL without the Windows app (story 1's follow-up 4).
6. Carry tool calls and their output in a switched chat.
7. Look in parent folders or the git root when the exact folder has no chat.
8. A way for part 4's hooks to pass the user's answer.
9. Delete the server copy right after a one-time switch of a private chat (Q3 B).
10. Rename package `chatupload` now that it holds more than upload.
11. Move the app's hand-off button to the new path (new messages only, files over 32 MiB).

## Other things found (not fixed here unless noted)

- `handoff.Fetch` reports a missing chat as "unexpected server response (status 404)". **Fixed here** (D7), because the switch needs to tell it apart.
- Through the WSL share, `nativewrite` reports a link in the way as "Cannot create a file when that file already exists". Safe; **the message is improved here** for the switch (D8).
- Story 2's README says a helper command's answer can appear after the next prompt on Windows. With the console copy, `leorna status` behaves like a normal command.
- Story 2's helper does not file WSL chats under a project (`chatupload/runner.go:467`). Unchanged.

## Completion contract

The builder returns: branch, head SHA, base SHA (story 2's client head it started from), `git diff --stat feat/1k5ntzu0b0p-background-chat-upload...HEAD`, the gate results with real exit codes, one line per AC and supporting test (name → result, and for AC9 and W1–W3 that they ran as Windows programs), the mutant table, anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write. The story is ready for hand-over only when a fresh review is clean on the current head, the verifier and the blind auditor accept AC1–AC10 on that head with the control-plane head named, `ac-check.sh --reviews` prints `READY FOR THE USER` (AC11 owed to Justin), and the live checks L1–L3 ran or are named as not run.

## Justin's answers (2026-12-19)
- "After user story two finishes start 3 ok", given in reply to "Approve story 3's plan with the recommended answers, so its builder starts?" So the plan and AC1–AC10 (proposed), plus AC11 (live), are approved with every ⭐: Q1 A, Q2 A, Q3 A, Q4 A, Q5 A, Q6 A, Q7 A.
- **When to start:** the build begins once story 2's code is final, meaning ac-check says READY FOR THE USER or ALL ACCEPTED on story 2's client head. Its live checks and ClickUp upload can run alongside. The client worktree branches from story 2's final client head (stacked, never main).

## Pipeline state
- **2026-12-19:** Justin agreed to start before story 2 is final ("Ok"). Worktree `leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, branch `feat/1k5ntzu0b0q-leorna-switch` from story 2's client head `55184f9` (base for ac-check/review-check while story 2 doesn't move). Card set to "in progress". Builder dispatched (`briefs/1k5ntzu0b0q-leorna-switch-builder-client.md`). If story 2's client head moves (its auditor 3 may still change tests), merge story 2's branch in and move the base.
- 2026-12-19: builder ready-for-review at 6f124cc (26 commits on 55184f9); round-1 review dispatched (Fable high).
- 2026-12-19: review 1 → REVIEW AGAIN (R1-1, R1-2 P2; 7 P3 to follow-ups); fixer 1 dispatched. Rulings R3/R12/R13 accepted by the reviewer; still offered to Justin.
- 2026-12-19: fixer 1 → eba67a5 (R1-1, R1-2 fixed); review 2 (full, Opus high) dispatched. Stories 4/5 merge story 3 in only once it's accepted.
- 2026-12-19: review 2 MOVE ON at eba67a5 (3 P3 to follow-ups); verifier dispatched.
- 2026-12-19: verifier not clean at eba67a5 (AC4/AC5/AC7 clauses unasserted, V-F1..3); fixer 2 (tests) dispatched.
- 2026-12-19: fixer 2 → b4e8dd9 (tests only); review 3 (fix scope) dispatched.
- 2026-12-19: review 3 MOVE ON at b4e8dd9 (R3-1 P3 to follow-ups); verifier 2 dispatched.
- 2026-12-19: verifier 2 not clean at b4e8dd9 (AC7 10-minute window unpinned, V2-F1; new fact, not a repeat); fixer 3 (tests + number sweep + AC10 malformed line) dispatched.
- 2026-12-19: fixer 3 → fa704d8 (tests: AC7 window, number sweep AC4/AC7/AC8, AC10 malformed line); review 4 (delta) dispatched.
- 2026-12-19: review 4 MOVE ON at fa704d8 (clean); verifier 3 dispatched.
- 2026-12-19: verifier 3 clean at fa704d8 (READY FOR THE USER 10/11 self-check); N5 P3 to follow-ups; blind auditor dispatched (Opus xhigh).
- 2026-12-19: blind auditor NOT ACCEPTED at fa704d8 (AC1/AC2 source tool never started + same terminal unproven; AC9 REG_SZ PATH; AC10 same terminal); ac-check NOT ACCEPTED 4 of 11. Fixer 4 dispatched (tests).
- 2026-12-19 (story 4 review 2): story 3's newer head 8a0c247 conflicts with story 4 in `chatupload/command/wsl.go` (story 4's `key=` line vs story 3's `open=` line) and `chatupload/switch_command_test.go`; mechanical, but merge the WSL script lines with care when story 3 is merged into 4.
- 2026-12-19: fixer 4 → 8a0c247 (tests only: AC1/AC2 real starter on a pty + fakes of both tools, AC9 REG_SZ, AC10 same terminal + 644→600); review 5 (delta) dispatched.
- 2026-12-19: review 5 MOVE ON at 8a0c247 (P3 R5-1..4 to follow-ups); verifier 4 dispatched.
- 2026-12-19: verifier 4 NOT clean at 8a0c247: AC9 start-step wiring unproven (V4-1; G1/G1b/G2 survive); AC1-8, AC10 accepted. Fixer 5 dispatched.
- 2026-12-19: fixer 5 → b55be40 (AC9 start-step wiring: chatupload.InstallCommand + 2-line desktop change; read-only default-place pin; G1-G6, D1-D3 killed); review 6 (delta) dispatched. Story 4 merge: helper_entry_production.go conflicts with 4's Hooks block, keep both.
- 2026-12-19: review 6 MOVE ON at b55be40 (P3 R6-1, R6-2 to follow-ups); verifier 5 dispatched.
- 2026-12-19: verifier 5 clean at b55be40 (READY FOR THE USER 10/11 self-check; V5-1 P3); blind auditor 2 dispatched (Opus xhigh).
- 2026-12-19: auditor 2 NOT ACCEPTED at b55be40 (AC7 recorded-folder check only in a sibling: F01b; AC9 helper remove only in a Windows-skipped sibling: J17); fixer 6 dispatched with a full clause sweep (CLAUSES.md).
- 2026-12-19: fixer 6 → 4dd5bd4 (test-only: AC7 twin folder, AC9 helper remove, AC10 link folder; CLAUSES.md sweep AC1–AC10, 26 single-clause mutants killed); review 7 (delta) dispatched.
- 2026-12-19: review 7 clean at 4dd5bd4 (MOVE ON; R7-1/R7-2 P3); verifier 6 dispatched.
- 2026-12-19: verifier 6 clean at 4dd5bd4 (READY FOR THE USER 10/11); blind auditor 3 dispatched (Opus xhigh).
- 2026-12-19: auditor 3 NOT ACCEPTED at 4dd5bd4 (AC4 only: M10 download-step case missing; 9/10 accepted); fixer 7 dispatched (AC4 case + plan-mutant cross-check).
- 2026-12-20: fixer 7 → 14c64ae (AC4 download-step case; plan-mutant sweep 24/25 killed, 1 documented equivalent); review 8 (delta) dispatched.
- 2026-12-20: review 8 clean (MOVE ON 14c64ae); verifier 7 dispatched.
- 2026-12-20: verifier 7 clean at 14c64ae (self-check READY FOR THE USER 10/11); blind auditor 4 dispatched.
- 2026-12-20: auditor 4 clean at 14c64ae; ac-check --reviews: READY FOR THE USER: 10 of 11 ACs proven on 14c64ae; live ACs owed to the user: AC11

## Plan after story 3 accepted (2026-12-20)
- Story 3 accepted at 14c64ae (READY FOR THE USER; AC11 owed to Justin). Live check dispatched.
- Merge story 3 final (14c64ae) into story 4 after its review 6 gives MOVE ON, and into story 5 after its verifier 2 (story 5 also takes story 4 once accepted); each merge → fresh review → verifier → auditor on the merged head (saves a round on the pre-merge head).
- 2026-12-20: story 5 will take story 3 through story 4's final head (one merge).
- 2026-12-20: live check clean (AC1–AC10 live/native; AC11 owed). Poster dispatched; status → in verification.
- 2026-12-20: ClickUp posted (20 images + comment, read back OK); finisher dispatched.
- 2026-12-20: finisher ready (PR text, review prompt, team message, steps-for-justin incl. AC11 checklist; AC11 build comes from PR CI artifact). Story 3 done on our side.
