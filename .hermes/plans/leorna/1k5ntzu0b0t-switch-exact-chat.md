# Leorna switch picks the exact chat of the terminal it runs in (1k5ntzu0b0t)

Part 4 of 5 of "autonomous context switching". Plan only: nothing is built yet.

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. May Leorna write one line into the user's Claude Code and Codex settings?** This is a change to the user's own tool folders (`~/.claude`, `~/.codex`), so here is all of it.
- *What is written.* One list item under "when a chat starts" (`SessionStart`):
  - Claude Code: in `settings.json` of the Claude Code folder, under `hooks` → `SessionStart`.
  - Codex: in `hooks.json` of the Codex folder, under `hooks` → `SessionStart`. If Codex has no `hooks.json` yet, Leorna makes one with only this item.
  - The item runs `leorna hook claude-code` (or `codex`). The exact text is in D9.
- *What the hook does.* It notes "this chat id started in this terminal" in a small file on the computer. It never gets chat text (the tools do not pass any at a chat's start). It prints nothing, sends nothing and takes a few milliseconds.
- *Your other hooks.* They are not touched. Leorna adds its item at the end of the list. Every other byte of the file stays as it was. The file as it was just before is kept beside it as `<file>.leorna.bak`.
- *Codex asks you once.* Codex does not run a new hook until you trust it. The next time Codex starts it shows "Hooks need review" and you choose "Trust all and continue" or review it. Your hooks that are already trusted stay trusted (proved here, P2b). Leorna never writes Codex's trust record itself: that would go around Codex's own safety check.
- *How it is undone.* `leorna hooks off` takes out only Leorna's item and the file is again what it was. Removing Leorna (`leorna-client.exe --chat-upload-helper remove`) does the same. You can also delete the item by hand; Leorna does not put it back.
- *Your own setup.* Your `~/.claude/settings.json` and `~/.codex/hooks.json` are synced to your Mac. The Leorna item travels with them. On a computer without Leorna it does nothing (the WSL form ends in `|| true`).
- ⭐ **A. Yes, as described, after the user says yes once (Q2).**
- B. Leorna never writes. `leorna hooks show` prints the item and the user pastes it. Safer, but most users will not do it, and then every switch uses the fallback.

**Q2. When does Leorna ask?**
- ⭐ **A. Once, at the first `leorna switch` typed in a terminal.** A short text says what is added, then `[y/N]`. Enter means no. The answer is kept: Leorna never asks again. `leorna hooks on` and `leorna hooks off` change it later. With no terminal it never asks and never adds.
- B. Never by itself. Only `leorna hooks on` adds it. The fallback line mentions the command.

**Q3. Codex only: two Codex screens open in the same folder at the same time.** Codex runs its hooks from one background program shared by all Codex screens (proved here, P2b). So the hook cannot see which terminal a Codex chat is in. Leorna can still tell in most cases: it looks which Codex screens are open at that moment. One screen in the chat's folder: that is the terminal. Two or more in the same folder: it needs one more clue.
- ⭐ **A. Take the screen that was typed in during the last 40 seconds, when that is exactly one. When it is not, say so and show the short list.** Never a silent guess.
- B. Always show the short list in that case.
- Claude Code does not have this problem. Its hook runs under the terminal's own Claude Code, so it is always exact.

**Q4. The last chat of this terminal belongs to another folder than the one you stand in.** (You ran Claude Code in project A, then `cd` to project B and type the switch.)
- ⭐ **A. Take the newest chat of this folder, as today, and say why in one line.** The command keeps its rule "the folder you stand in".
- B. Take the terminal's chat and open the tool in its own folder.

**Q5. May agents run real-tool and Windows checks that touch only scratch places?** The same kind of yes as story 3's Q6: a scratch registry key, scratch folders, one scratch folder inside the Ubuntu home. New here: the real `claude` and `codex` programs (Linux, and `claude.exe` / `codex` on Windows) started with a scratch settings folder, a scratch HOME and no sign-in, so no model is called. Never your real `~/.claude`, `~/.codex`, PATH or sign-in.
- ⭐ **A. Yes.**
- B. No: then AC10, AC11, AC12 and task W0 become yours to check by hand.

**Q6. Your own check (AC13) needs your Windows PC, your real sign-in, your real tool folders and one click in Codex.**
- ⭐ **A. Once at the end, together with the live checks of stories 1 to 3.**
- B. Right after this story is built.

## Status and bases

**Status:** APPROVED by Justin 2026-12-19 ("You can start story 4 and story 5 on go"): the plan, every proposed AC and every ⭐ answer (Q1–Q6 = A). Card: [Leorna switch picks the exact chat of the terminal it runs in](https://app.clickup.com/t/1k5ntzu0b0t), Sprint 13, status "to do", **no ACs on the card**. All ACs below are proposed.

**Bases (read again 2026-12-19 11:55 EST):**
- **leorna-client:** new branch `feat/1k5ntzu0b0t-switch-exact-chat` from story 3's branch `feat/1k5ntzu0b0q-leorna-switch` = `6f124cc406ef87e4687f2f709ee1e94fd57cba8f`. That head moved once while I planned (`77fe353` → `6f124cc`, a test-only commit). Story 3 is still in its pipeline, so it will move again. **The builder reads the head again before branching.** File and line numbers below are from `6f124cc`.
- **leorna-control-plane:** **no change in this story.** Tests run against a binary built from story 2's control-plane branch `feat/1k5ntzu0b0p-background-chat-upload` = `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (story 3 does not change it).
- Story 3's worktree and the shared main checkouts were not touched. I read with `git show` and `git grep` only.

**Stacking rule (Justin, 2026-12-18):** these branches never merge `main` and never bring `main` in. Story 4 follows story 3: when story 3's client branch gets a new commit, merge **that branch** into the story-4 branch (a merge, never a rebase), then run the gates and every AC test again. `ac-check.sh --base` is the story-3 client head the branch started from (or was last merged with).

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/`. The live server's address lives only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600) and is never written here, in a log, a picture, chat or a card.

## Playback

You want no list and no guess. The user types `leorna switch codex` (or `claude`) in the terminal where they were chatting. Leorna takes the chat that was in **that terminal**, never the chat of another terminal in the same folder. For this, Leorna may add a small hook to Claude Code and Codex, but it asks first and it can be turned off. In a terminal where Leorna knows no chat, story 3's way stays (newest chat of the folder, or the short list) and one line says why. Claude Code and Codex only. Windows and WSL first. The hook must not upload or leak anything.

## Summary and size

- **One repo: leorna-client.** No control-plane change, no contract change, no migration.
- New: a package that notes and reads "which chat started in which terminal" (`chatupload/terminals`), a package that adds and removes the hook in the tools' settings (`chatupload/toolhooks`), the commands `leorna hook` and `leorna hooks on|off|status`, a new first step in story 3's chat picker, and a longer WSL script.
- Reused, not redone: story 3's picker and `--chat` lookup, its command line, its WSL script and installer, its test harness; `nativewrite` for writes into tool folders.
- Size: about 3,500 lines with tests. One builder. The Windows-only parts (D12) start with a probe (task W0) and have a stop rule.
- Not here: part 5 (choosing which chats upload, the settings screen), Cursor, installing the command on macOS or plain Linux.

**What the user will notice (say if any of it is wrong):**
- The first `leorna switch` asks one more question, once.
- Codex asks once to trust the new hook.
- The hook works for chats started after it was added. A chat that was already open is found the old way until it is opened again.
- With the hook on, the line says `Switching this terminal's … chat`. Without a record it says why and then behaves as today.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test and one "Live check (agent)" line. "The server count" is the number "Chats stored" on the admin page "Chat upload". "The hook is on" means Leorna's item is in the tool's settings and the tool ran it for the chat.

- AC1 (proposed): Given the hook is on and two terminals stand in the same folder, each with its own Claude Code chat, when the engineer types `leorna switch codex` in the first terminal, then the first terminal's chat is switched although the other chat changed later, the line says it is this terminal's chat, and no list and no question is shown; and typed in the second terminal, the second terminal's chat is switched. Test: `TestAC1SwitchTakesTheChatOfThisTerminal`
  - Verification: `go test -count=1 -v -run '^TestAC1SwitchTakesTheChatOfThisTerminal$' ./chatupload/` with the `LEORNA_E2E_*` variables set; pass line present, no skip.
  - Live check (agent): run the live driver's step `TestLiveTerminalAC1` from a scratch HOME against the live server. The chat read back from the live server must end with the last message of the first terminal's chat, not of the newer one. In the browser the server count is 1 higher than before the step.
- AC2 (proposed): Given the hook is on and Codex ran it from its shared background program, when a Codex chat was started in a terminal while that was the only Codex screen open in the chat's folder, and the engineer later types `leorna switch claude` in that terminal, then that chat is switched with no list, also when a newer Codex chat of the same folder was made in another terminal afterwards, and also when Codex screens were open in other folders. Test: `TestAC2SwitchTakesTheCodexChatOfThisTerminal`
  - Verification: `go test -count=1 -v -run '^TestAC2SwitchTakesTheCodexChatOfThisTerminal$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveTerminalAC2` against the live server. The chat read back must end with the last message of this terminal's Codex chat. The server count is 1 higher.
- AC3 (proposed): Given two Codex screens are open in the same folder at the same time, when a chat starts in one of them, then Leorna takes the screen that was typed in during the last 40 seconds when that is exactly one, so `leorna switch claude` in that terminal takes that chat with no list; and when both screens were typed in during those 40 seconds, the switch says it cannot tell, shows story 3's short list and never takes a chat silently. Test: `TestAC3TwoCodexScreensInOneFolderAreToldApartOrListed`
  - Verification: `go test -count=1 -v -run '^TestAC3TwoCodexScreensInOneFolderAreToldApartOrListed$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveTerminalAC3` against the live server. After the "exactly one" case the chat read back is that terminal's chat and the server count is 1 higher; in the "cannot tell" case the driver must print the list and the count must not move before an answer.
- AC4 (proposed): Given the hook is on, when the engineer types the switch in a terminal that has no noted chat, or whose last noted chat belongs to another folder, or after Codex never ran the hook, then one plain line says which of these it is and the switch then behaves exactly as story 3 (newest chat of this folder, the short list, `--chat`); and when the hook is off or was refused, no such line is printed and the switch behaves exactly as story 3. Test: `TestAC4WithoutARecordSwitchSaysSoAndUsesTheFolder`
  - Verification: `go test -count=1 -v -run '^TestAC4WithoutARecordSwitchSaysSoAndUsesTheFolder$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveTerminalAC4` against the live server. The driver must print the "no record" line and then switch the newest chat of the folder; the server count is 1 higher.
- AC5 (proposed): Given any input a tool can pass to the hook (a chat start, a resumed chat, a sub-agent's start, a prompt event that holds chat text, broken JSON, 10 MiB of data, a folder it cannot write), when `leorna hook claude-code` or `leorna hook codex` runs, then it prints nothing, its exit code is 0, it opens no network connection and reads no chat file, and its file on the computer (mode 600) gains at most one line that holds only the tool's name, the chat id, the time and numbers about processes, never a folder name, a file path or chat text; and only a chat start or resume of a main chat adds a line. Test: `TestAC5TheHookNotesOnlyTheChatIdAndSendsNothing`
  - Verification: `go test -count=1 -v -run '^TestAC5TheHookNotesOnlyTheChatIdAndSendsNothing$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): no server is involved. On this desktop the agent runs the hook command of the reviewed head (the program and the WSL script) with the same inputs in a scratch home and shows the file's lines and the empty output in a terminal capture.
- AC6 (proposed): Given Claude Code and Codex settings that already hold the user's own hooks, when the engineer types the first `leorna switch` in a terminal, then Leorna asks once whether to add its hook; on "n", on plain Enter, or with no terminal, both settings files stay byte for byte the same and the question never comes again; on "y", each file gains exactly one item at the end of its chat-start list, every other byte of each file is unchanged, the file as it was is kept beside it, `leorna hooks status` says on, a second `leorna hooks on` changes nothing, and the switch itself goes on in the same run. Test: `TestAC6TheHookIsAddedOnlyAfterAYes`
  - Verification: `go test -count=1 -v -run '^TestAC6TheHookIsAddedOnlyAfterAYes$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveTerminalAC6` (scratch tool homes, the live server for the switch part). The driver must print the question, the "added" lines and the switched chat; the server count is 1 higher. The agent shows the two scratch settings files before and after.
- AC7 (proposed): Given the hook was added, when the engineer types `leorna hooks off` (or the helper's `remove` runs), then only Leorna's item is taken out; a file the user did not edit in between is byte for byte what it was before the hook was added (also when Leorna had made the list, the `hooks` key or the whole Codex file); a file the user edited keeps every edit; the noted-chats file is deleted; and the next switch asks nothing and behaves as story 3. Test: `TestAC7HooksOffGivesTheSettingsFilesBack`
  - Verification: `go test -count=1 -v -run '^TestAC7HooksOffGivesTheSettingsFilesBack$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): no server is involved. The agent runs `hooks on`, then `hooks off` of the reviewed head on scratch tool homes and shows `cmp` of each file with its copy from before: equal.
- AC8 (proposed): Given a settings file Leorna cannot change safely (not valid JSON, a symbolic link, a `hooks` value that is not an object, a chat-start value that is not a list, or a file that changed while Leorna was writing), or a tool whose folder does not exist, when the hook is turned on, then that file is not changed and no tool folder is made, one line names the file and the reason and shows the item to add by hand, the other tool still gets its hook, and `leorna hooks status` shows which one is missing. Test: `TestAC8ASettingsFileLeornaCannotChangeSafelyIsLeftAlone`
  - Verification: `go test -count=1 -v -run '^TestAC8ASettingsFileLeornaCannotChangeSafelyIsLeftAlone$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): no server is involved. The agent runs `hooks on` of the reviewed head on a scratch home with a broken Claude Code settings file and a good Codex one and shows the refusal line, the unchanged file and the status.
- AC9 (proposed): Given a WSL-style home where the hook is on, when Claude Code starts a chat in a WSL terminal, then the `leorna` script notes the chat inside WSL without starting the Windows program; and when the engineer types `leorna switch codex` in that terminal, the script passes the terminal's key to the Leorna program, which reads the notes from the WSL home, takes that terminal's chat although a newer chat of the folder exists, and the script starts the Linux Codex on the copy. Test: `TestAC9InsideWSLTheScriptNotesAndFindsTheTerminal`
  - Verification: `go test -count=1 -v -run '^TestAC9InsideWSLTheScriptNotesAndFindsTheTerminal$' ./chatupload/`; pass line present, no skip.
  - Live check (agent): run `TestLiveTerminalAC9` against the live server (the real script, a scratch WSL-style home). It must print that the Linux Codex was started on the copy of this terminal's chat. The server count is 1 higher.
- AC10 (proposed): Given Windows and two console windows, when the hook program is started in the first console the way a tool starts it (as a child of a child, with no console of its own), then `leorna` run in the first console finds that note as its terminal's, `leorna` run in the second console does not, and a note whose process ids were reused by later programs is not taken. Test: `TestAC10WindowsTellsTerminalsApart`
  - Verification: build with `GOOS=windows CGO_ENABLED=0 go test -c -o <scratch>/terminals.test.exe ./chatupload/terminals/` and run it through WSL interop with `-test.v -test.run '^TestAC10WindowsTellsTerminalsApart$'`; pass line present, no skip.
  - Live check (agent): no server is involved. On this Windows desktop the agent runs the test program built from the reviewed head inside two real hidden console windows and shows its report.
- AC11 (proposed): Given a running WSL system whose Claude Code and Codex folders hold settings files with the user's own hooks, when the hook is turned on from the Leorna program on Windows, then each file inside WSL gains the one item, keeps its owner and its mode, has no other byte changed and keeps the earlier file beside it; a file that is a link is left alone; a stopped WSL system is never started; and `hooks off` gives each file back byte for byte. Test: `TestAC11HooksGoIntoARunningWSLSystem`
  - Verification: build with `GOOS=windows CGO_ENABLED=0 go test -c -o <scratch>/toolhooks.test.exe ./chatupload/toolhooks/` and run it through WSL interop with `LEORNA_TEST_WSL_HOME` set to a scratch folder of this Ubuntu and `-test.v -test.run '^TestAC11HooksGoIntoARunningWSLSystem$'`; pass line present, no skip.
  - Live check (agent): no server is involved. The agent runs the same program from the reviewed head against a scratch folder inside this Ubuntu and shows `ls -l` and `cmp` from the Linux side.
- AC12 (proposed): Given the real Claude Code and the real Codex on this computer, each with a scratch settings folder, a scratch HOME and no sign-in, when Leorna's hook is added there with `leorna hooks on` and each tool starts a chat and then resumes it, then each tool runs the hook, the noted chat id is the id the tool itself reports, the resumed chat is noted with the same id, and each tool's own output shows no hook error. Test: `TestAC12RealClaudeCodeAndCodexRunTheHook`
  - Verification: `LEORNA_REAL_TOOLS=1 go test -count=1 -v -run '^TestAC12RealClaudeCodeAndCodexRunTheHook$' ./chatupload/`; pass line present, no skip (it skips without the variable; the verifier and the auditor set it on this desktop).
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on this desktop and shows each tool's version line and the noted ids in a terminal capture.
- AC13 (proposed) (live): Given your Windows PC with this story's app, your real sign-in and your real Claude Code and Codex, when you answer "y" to the question, trust the hook in Codex once, open two terminal tabs in the same project folder and chat with Claude Code in both, then `leorna switch codex` in each tab opens that tab's chat with no list; `leorna switch claude` in the tab brings you back with what you wrote in Codex; the same works in two WSL tabs; no window flashes when a chat starts; and after `leorna hooks off` your two settings files are what they were (checklist in "Live checklist").

### What each test asserts (for the builder, reviewers, verifier and auditor)

"Harness" is story 3's: `chatupload/e2e_harness_test.go`, `switch_harness_test.go` (`switchEnv` `:31`, `switchHere` `:191`, `fakeTools` `:224`), the pseudo-terminal helper `openPTY` (`switch_wsl_test.go:33`) and the command mode of the test program (`LEORNA_E2E_COMMAND=1`, `ac_process_test.go:38-41`). A "terminal" in a test is a real pseudo-terminal with its own session. A "fake Claude Code" is the test program started in that terminal: it reads the scratch settings file, finds the chat-start items and starts each command **the way the real tool does (proved in P1 and P2): in a new session, with no terminal, with the chat-start JSON on standard input**. A "fake Codex screen" is a process named `codex` that holds the terminal while a second process, a child of no terminal process, runs the hook (as Codex's background program does). Use a script with a `#!` line named `codex` for it: a renamed copy of `sleep` does not run on Ubuntu (P3b).

- Test of AC1: folder `/work/app`. Terminal 1 starts chat A (5 messages), terminal 2 starts chat B, and B's file is touched to be 1 minute newer than A's (both inside story 3's 10-minute window, so story 3 alone would show a list). `leorna switch codex` in terminal 1 with an input that fails the test if read: the uploaded and downloaded chat is A, the Codex copy holds A's texts, the output holds `Switching this terminal's Claude Code chat` and A's title, and no line of the list. The same in terminal 2 gives B. A third terminal with no chat is the AC4 test's.
- Test of AC2: terminal 1 runs a fake Codex screen in `/work/app` and starts chat X1 (the hook has no terminal above it; one screen in this folder; a second fake screen is open in `/work/other`). The screen in terminal 1 ends. Terminal 2 then runs a fake Codex screen in `/work/app` and starts X2, newer than X1. `leorna switch claude` in terminal 1 takes X1 with no list; in terminal 2 it takes X2. A chat whose first line names another maker than the Codex screen or Leorna (`originator` neither `codex-tui` nor `leorna`) is not matched this way.
- Test of AC3: two fake Codex screens in `/work/app` on two terminals at once. Case 1: only terminal 1's terminal device got input in the last 40 seconds (the test writes a key to its pseudo-terminal and sets the other device's read time 2 minutes back with `os.Chtimes`, or waits where that is refused): the note names terminal 1, and the switch in terminal 1 takes that chat with no list, while the switch in terminal 2 does not take it. Case 2: both got input in the last 40 seconds: the switch in terminal 1 prints the "cannot tell" line of D6, then story 3's list; with no terminal it exits 3; nothing is uploaded before an answer. Case 3 (Q3 B would change this): none.
- Test of AC4: four states, each asserted on the whole line of D6 and on story 3's result after it. (a) hook on, terminal with no note: the "no record" line, then the newest chat of the folder. (b) the terminal's only note is a chat of `/work/other`: the "belongs to" line with that folder, then the newest chat of this folder. (c) Codex's item is added but no Codex note ever arrived: the "Codex has not run" line. (d) hook off, and hook refused with "n": the output equals story 3's output for the same chats, compared line by line with a run of story 3's picker (`folderLocator`), and holds none of D6's lines. A note from an earlier start of the computer (another boot id), and a note whose terminal's first process ended and whose number was taken by a later one, count as "no note".
- Test of AC5: runs the hook two ways: through `Options.CLI(ctx, []string{"hook", tool})` with a `Connect` that fails the test when called and a `Sources` that fails the test when called, and as the real script text (`command.WSLScript`) under `sh`. Inputs: Claude Code's and Codex's real chat-start JSON from P1 and P2 (`source` `startup`, `resume`, `fork`, `clear`, `compact`), the same with `agent_id` (a sub-agent), a `UserPromptSubmit` input holding the marker text `MARKER-CHAT-TEXT`, broken JSON, an empty input, 10 MiB of `a`, and a notes folder that is a file. For every run: standard output is 0 bytes, standard error is 0 bytes, exit code 0. The notes file gains a line only for the five chat-start inputs without `agent_id`. Every line parses as JSON with exactly the keys of D3; no value holds `/`, `\`, the scratch folder's name or the marker. The file's mode is 600 and its folder's is 700 (Linux). The script text holds none of `curl`, `wget`, `nc `, `/dev/tcp`, and its `hook` branch ends before the line that names the Windows program (checked on the text).
- Test of AC6: both scratch settings files are fixtures with the user's own hooks: Claude Code's holds `permissions`, `env`, and `hooks` with `PreToolUse` and one `SessionStart` item; Codex's `hooks.json` holds one `SessionStart` item and `Stop`. Answer "n", an empty line, and no terminal (three fresh environments): the files' bytes are equal to the fixtures, no `.leorna.bak` exists, a second switch prints no question (for "n" and Enter), exit codes are story 3's. Answer "y": the question is printed once and holds the texts of D7; each file parsed as JSON has one more item at the end of `hooks.SessionStart` equal to D9's item; the file's bytes equal the fixture's bytes with only the inserted text added (the test cuts the inserted span out and compares); `<file>.leorna.bak` equals the fixture; `leorna hooks status` prints "on" for both; `leorna hooks on` again leaves both files byte-equal; the switch in the same run uploaded and opened the chat.
- Test of AC7: for each fixture shape (no `hooks` key; `hooks` without `SessionStart`; `SessionStart` with the user's items; no Codex file at all; tabs for indent; Windows line ends; no line end at the end of the file): `hooks on`, then `hooks off`: the file's bytes equal the fixture's (the Codex file that did not exist is gone again). With an edit in between (the user adds an item after Leorna's and changes `env`): after `off` the file equals the edited file minus Leorna's item, compared as bytes. The notes file is gone. The next switch with a terminal prints no question and equals story 3's output. The helper's `remove` does the same as `off`.
- Test of AC8: one case per reason. Each: the file's bytes and mode are unchanged, no `.leorna.bak`, no new folder anywhere under the scratch home (walk before and after), the line of D8 for that reason is printed whole with the file's path, the other tool's file has the item, and `hooks status` names the tool as "not added" with the reason. "Changed while writing": the test swaps the file between Leorna's read and write (a hook in the write function); Leorna reads again and adds its item to the new content, and after three swaps in a row gives up with the line.
- Test of AC9 (Linux): as story 3's AC10 test, with the real script text and the test program as "the Windows program". The fake Claude Code in a pseudo-terminal runs the hook item written for a WSL home (`"$HOME/.local/bin/leorna" hook claude-code 2>/dev/null || true`): the notes file appears under the scratch home at `.local/state/leorna/terminals.jsonl`, and the "Windows program" was not started (it writes a mark file when it runs). Then `leorna switch codex` through the script in the same terminal: the program received `--terminal <key>`; it took the terminal's chat although a newer chat of the folder exists; the fake `codex` got `resume <id>`. In a second terminal: the "no record" line. A `--terminal` value that does not match the pattern of D11 is refused with exit code 2.
- Test of AC10 (Windows only, `//go:build windows`, package `chatupload/terminals`): the test program starts itself in a new hidden console as "shell 1", which starts a child "tool", which starts a grandchild "hook" with no console (`CREATE_NO_WINDOW`) that writes a note. Then "shell 1" starts "leorna" as its child: it finds the note as this terminal's. "shell 2" in a second hidden console: it does not. A note whose listed processes all carry a start time that differs from the live process with the same id is not taken.
- Test of AC11 (Windows only, package `chatupload/toolhooks`): `LEORNA_TEST_WSL_HOME` is a scratch folder inside this Ubuntu holding `.claude/settings.json` (mode 600) and `.codex/hooks.json` (mode 644) fixtures. `On` for the target "this WSL system, this home": read back from Linux (`wsl.exe … stat`, `cat`), each file has the item of D9, its mode and owner are the fixture's, the bytes are the fixture's plus the item, `.leorna.bak` equals the fixture. A file that is a symbolic link is unchanged and reported. A system name that is not running is reported and `wsl.exe` was not asked to start it (the test counts the calls). `Off` gives both files back byte for byte.
- Test of AC12: skips unless `LEORNA_REAL_TOOLS=1`. For each tool found on the PATH (both must be found, else fail): a scratch HOME outside the test's own folder, `env` cleared to `HOME`, `PATH`, `TERM` and the tool's home variable. `leorna hooks on` (the test program in command mode) writes the item. Claude Code: `claude -p hi --output-format json` (no sign-in: it answers "Not logged in"; no model is called), then `claude -p hi --resume <id> --output-format json`. Codex: a loopback stand-in model that answers 400 (as P2), `codex exec --dangerously-bypass-hook-trust --skip-git-repo-check -s read-only hi </dev/null`, then `codex exec … resume <id> hi`. The bypass flag is allowed here only because the scratch home holds nothing but Leorna's own hook. Asserts: one note per run, its chat id equals the id the tool printed, the second note has the same id, the tool's output has no "hook" error line. Afterwards the test stops any background Codex program it started (by process id, after checking its command line names the scratch home).

### Supporting tests (not ac-check rows; the verifier runs them and names the head)

- S1 `TestWhichTerminalTable`: every row of D4's rule as a pure function, plus the mutants below.
- S2 `TestSpliceKeepsEveryOtherByte`: the JSON text edit on 20 file shapes (nested objects, strings holding `]` and `}`, escaped quotes, a byte-order mark refused, duplicate keys refused).
- S3 `TestNotesFileIsTrimmed`: past 1 MiB the file keeps its newest 256 KiB and stays valid lines.
- S4 `TestHookItemTextNeverChanges`: the item texts equal pinned strings (a changed text makes Codex ask for trust again).
- S5 `TestStartStepAddsOnlyWhereNeverWritten`: with the answer "yes", a tool folder that appears later gets the item at the next start; a file where the user deleted Leorna's item by hand is not touched and `status` says so.
- S6 `TestStory3TestsStillPass`: not a new test: the builder runs every story-3 AC and supporting test unchanged and records the tally against the base tally.
- S7 `TestWSLScriptParses`: `dash -n` accepts the script; the marker line equals story 3's marker byte for byte.
- S8 `TestTerminalFlagIsChecked`: `--terminal` values with spaces, quotes, `..`, a line break or 300 characters are refused before use.
- W1 (Windows, interop) `TestHookProgramShowsNoWindow`: the hook program started from a process with no console opens no visible window (the test lists top-level windows of the process).
- R1 (receipt, not a Go test): the Codex screen with the real background program, driven in a private `tmux` server in a scratch home as P2b: the trust question appears, after "trust" the hook runs at the first prompt, the note has no terminal of its own and lists one screen, and `leorna switch claude` (dry run against the local control plane) takes that chat. The verifier repeats it and keeps the capture.

### Mutants the builder must kill (mutation-testing-discipline, under the 4 GB cap)

M1 the picker takes the newest note of any terminal (AC1). M2 the folder check on a noted chat is dropped (AC4). M3 the boot and start-time checks are dropped (AC4). M4 the hook prints a line (AC5). M5 the hook exits 1 on broken input (AC5). M6 the hook notes a prompt event (AC5). M7 the hook notes a sub-agent's start (AC5). M8 the hook writes the folder as text (AC5). M9 Enter counts as yes (AC6). M10 no terminal counts as yes (AC6). M11 the item replaces the user's chat-start list (AC6). M12 `off` removes the first item of the list, not Leorna's (AC7). M13 `off` leaves the keys Leorna made (AC7). M14 a link is followed (AC8). M15 a missing tool folder is made (AC8). M16 with several screens the last typed one is taken even when two were typed in (AC3). M17 the screen rule ignores the chat's folder (AC2). M18 the maker check of the chat's first line is dropped (AC2). M19 the script's hook branch starts the Windows program (AC9). M20 the Windows matcher takes any console (AC10). M21 the WSL write changes the file's mode (AC11). M22 the "no record" line is printed when the hook is off (AC4).

## What exists today (client lines from `6f124cc`)

- **The command.** `chatupload.Options.CLI` (`chatupload/switch.go:101`) knows `switch`, story 2's settings commands, `version` and `help`. Anything else prints the usage and returns 2 (`:121-122`). So `leorna hook` and `leorna hooks` do not exist: a test that calls them through `Options.CLI` fails on the base with its own `--- FAIL` line.
- **How the chat is picked.** `switchChat` builds `folderLocator` (`switch.go:296`) and calls `pick` (`:297`, body `:413-465`). `pick` takes `--chat <id>` first (`:415-423`). Otherwise `Locate` (`switch_locate.go:109-150`) returns the newest chat recorded in exactly this folder and the other chats of the folder changed in the last 10 minutes (`recentWindow`, `:20`). With others, `pick` shows the numbered list (`switch.go:441-464`); with no terminal it stops with exit code 3 (`:443-448`). **This is the fallback part 4 keeps.**
- **The plug-in point story 3 left.** `chatLocator` (`switch_locate.go:47-53`) with the comment "A later source (a hook that reports the chat) is one more implementation" (`:45-46`). `ByID` (`:152-167`) finds a chat of a tool by its session id and reads its recorded folder and title. Story 3's plan D14 also names `--chat`, `--no-open`, the result lines and exit code 3.
- **Nothing ties a chat to a terminal today.** Neither tool writes the terminal into its chat file. Claude Code keeps a chat at `projects/<folder name>/<session id>.jsonl` (P1: the hook's `transcript_path`). Codex keeps it at `sessions/<year>/<month>/<day>/rollout-<time>-<session id>.jsonl`; its first line holds `id`, `cwd` and `originator` (`toolconnector/codex/inject.go:76-84`): `codex-tui` for the Codex screen, `codex_exec` for `codex exec` (P2b), `leorna` for a copy Leorna wrote (`:160`).
- **The WSL script** (`chatupload/command/wsl.go:27-52`) sends every command except `switch` straight to the Windows program (`:36`). Its installer treats a file as Leorna's only when line 2 equals the marker exactly (`:10`, `:67`). **So the marker line must not change**, or old scripts are never replaced.
- **Where things are put on the PC.** The app's start step (`desktop/helper_entry_production.go:18-27`) and the helper's `install` call `Command.Install`; `leorna.exe` runs the command when the program's name is `leorna` (`cmd/leorna-client/main.go:31-32`); `cmd/leorna/main.go:13-15` is the plain program for Linux and macOS.
- **Settings Leorna keeps** are per company in `chats.db` (`chatupload/store.go:37-45`). The hook answer is per computer and must work with no sign-in, so it does not fit there.
- **Writing into tool folders** goes through `toolconnector/nativewrite`: it refuses links, stages the new file beside the old one with mode 600, rolls back on failure and keeps the earlier file as `<path>.leorna.bak` (`toolconnector/nativewrite/README.md`). It does not merge user files: the merge is new here.
- **The window-program rule** (`~/.claude/skills/leorna/references/gates.md`, "linked `-H windowsgui`"): `leorna-client.exe` prints nothing in a terminal. The command is story 3's console copy `leorna.exe`. The hook item must name that copy, never `leorna-client.exe`.

## Proved here (planner, 2026-12-19, scratch only under `~/.cache/b0t-planner/`; the repos, the real `~/.claude` and `~/.codex`, the sign-in and the live server were not touched)

Scripts and a short log: `~/.cache/b0t-planner/` (`PROBES.txt`, `p1/hook.sh`, `p2/srv.py`, `p3/leorna-hook-draft.sh`). The brief let me write only this plan file, so they are not in the evidence folder. Copy them to `evidence/1k5ntzu0b0t/planner/probes/` if you want to keep them. Tools: Claude Code 2.1.353, Codex CLI 0.165.0 (Codex's newest is 0.179.0; not installed here).

- **P1, Claude Code's hook.** With a scratch settings folder and no sign-in, `claude -p hi` ran a `SessionStart` hook before it answered "Not logged in". Both forms ran: `command` + `args` (no shell) and one command string. The hook got `session_id`, `transcript_path`, `cwd`, `hook_event_name`, `source` (`startup`). No chat text. `--resume` and `--continue` gave the **same** `session_id` with `source` `resume`; `--fork-session` gave a new id with `source` `fork`. **The hook runs in its own session with no terminal; its parent is Claude Code (or `sh -c` under it); Claude Code itself holds the terminal.**
- **P2, Codex's hook with `codex exec`.** An untrusted hook is skipped without a word. With `--dangerously-bypass-hook-trust` (scratch home only) the hook got `session_id`, `transcript_path`, `cwd`, `hook_event_name`, `model`, `permission_mode`, `source`. `exec resume <id>` gave the same id with `source` `resume`. The hook's parent is the Codex program, which holds the terminal.
- **P2b, the Codex screen.** At start Codex shows: "Hooks need review. 1 hook is new or changed. 1. Review hooks 2. Trust all and continue 3. Continue without trusting (hooks won't run)". After trust, Codex writes `[hooks.state."<hooks.json path>:session_start:0:0"] trusted_hash = …` into its `config.toml`. The hook runs at the **first prompt** of a chat, not when the screen opens. `/new` gives a new id. **The hook's parent is `codex app-server --listen unix:// --managed-daemon`: a background program with no terminal, started once and shared by every Codex screen of that Codex folder.** No process above the hook has a terminal, and its environment is the first screen's. A second item added to the list: Codex says "1 hook is new or changed" and still runs the first one, so trust is kept per item.
- **P3, the terminal key on Linux and WSL.** Draft script `p3/leorna-hook-draft.sh` (`dash -n` accepts it). The key is: the computer's boot id, the session number of the nearest process at or above the hook that has a terminal, and the start time of that session's first process. Two pseudo-terminals gave two different keys. In each, the note the "tool" wrote holds the same key the terminal's shell computes later, also from a nested shell and from a child that has no terminal. The hook printed 0 bytes. A prompt event stored nothing.
- **P3b, open Codex screens.** With no terminal above the hook, the draft listed two processes named `codex` on two terminals with their terminal key, folder and the time their terminal was last typed in ("typed 10s before the hook" and "typed 1s before the hook" after one key press). Linux updates that time in steps of 8 seconds.
- **Docs read** (Codex hooks page, Claude Code hooks page, 2026-12-19): Codex: "Non-managed hooks must be reviewed and trusted before they run"; text printed by a chat-start hook "is added as extra developer context"; an optional `commandWindows` exists. Claude Code: text printed by a chat-start hook is added to what Claude sees; exit code 2 does not block a chat start; edits to settings are picked up by running sessions; `disableAllHooks` and `allowManagedHooksOnly` switch user hooks off.
- **Base check** (by reading `switch.go:101-123` on `6f124cc`): `hook` and `hooks` are unknown commands there and return 2.
- **Not proved here:** anything on Windows outside WSL (how `claude.exe` and Codex start a hook there, whether Codex uses the background program there, whether a window flashes). That is task W0, before any Windows code.

## Design

### D1. The idea in plain words

1. When a chat starts, the tool runs `leorna hook <tool>`. The hook appends one line to a file on the computer: tool, chat id, time, and which terminal (D3).
2. `leorna switch` first asks: which chats were noted for **the terminal I run in**? If one of them belongs to this folder, it takes it. No list (D5).
3. Otherwise it says why in one line and does what story 3 does (D6).
4. The hook is added only after the user said yes once (D7 to D10).

Only "a chat started" is noted. That is enough: a tool changes the chat of a terminal only by starting, resuming, forking or clearing a chat, and each of these runs the chat-start hook (P1, P2).

### D2. The command line

```
leorna hook claude-code|codex            (run by the tools; reads the tool's JSON on standard input)
leorna hooks on | off | status           (for the user)
leorna switch <claude|codex> [--chat <session id>] [--no-open]     (unchanged)
```

- `hook` always exits 0 and prints nothing, whatever happens. It does not open the sign-in, the database or the network.
- `hooks on` and `hooks off` print one line per place (D8). `hooks status` prints one line per place and tool. Exit codes: 0 done, 1 when nothing could be changed, 2 wrong usage.
- New flag set only by the WSL script: `--terminal <key>` (D11).
- The usage text gains the `hooks` line. `hook` is not shown in the usage.

Code: two new cases in `Options.CLI` (`switch.go:106`). New `Options` fields carry what tests replace: the hook installer (nil: never ask, never add, as `Command` is today), the "which terminal am I" function, and the notes file's place. Story 3's tests build `Options` without them, so they run unchanged.

### D3. The notes file

- **Where.** Windows: `terminals.jsonl` in Leorna's settings folder (beside `chats.db`). Inside WSL: `~/.local/state/leorna/terminals.jsonl` in the WSL home, written by the script. Plain Linux: beside `chats.db`. Mode 600, its folder 700.
- **One line per chat start**, JSON, version 1:

```
{"v":1,"at":1797698960,"tool":"claude-code","session":"<chat id>","boot":"<boot id>","term":"<key>","screens":[]}
{"v":1,"at":1797699100,"tool":"codex","session":"<chat id>","boot":"<boot id>","term":"","screens":[{"term":"<key>","pid":4242,"start":7141140,"folder":"<sha-256 of the folder's name>","typed":1797699099}]}
```

  - `term`: the terminal the hook itself belongs to, or `""` when no process above it has a terminal (D4).
  - `screens`: only for Codex, only when `term` is empty: the Codex screens open at that moment.
  - On Windows the line holds `chain` (a list of `<process id>.<start time>`) in place of `term`, also inside each screen (D12).
  - No folder name, no file path, no title, no text. The folder of a screen is stored as a SHA-256 so it can be compared with the chat's folder later without being readable.
- **What the hook reads from the tool's JSON:** only `hook_event_name` (must be `SessionStart`), `session_id` (must look like a session id, `claudecode.ValidSessionID`) and whether `agent_id` is there (a sub-agent: no line). At most 64 KiB of input is read.
- **Trimming.** When the file passes 1 MiB, the hook keeps its newest 256 KiB. `leorna switch` reads the newest 256 KiB only.
- **Deleting.** `hooks off` deletes the file.

### D4. Which terminal does a note belong to (one pure function, mutation-tested)

First match wins.

| # | The note | Result |
|---|---|---|
| 1 | is from an earlier start of the computer (boot id differs; on Windows: no listed process is alive with the same start time) | no terminal |
| 2 | has its own terminal (`term`, or `chain` on Windows) | that terminal |
| 3 | is not Codex's, or the chat's first line names a maker other than `codex-tui` or `leorna` | no terminal |
| 4 | lists exactly one screen whose folder is the chat's folder | that screen's terminal |
| 5 | lists no screen in the chat's folder and exactly one screen at all | that screen's terminal |
| 6 | lists several candidates (those of row 4, else all), and exactly one was typed in at most 40 seconds before the note's time (Q3 A) | that screen's terminal |
| 7 | anything else | cannot tell (the candidates' terminals are remembered for D6's line) |

- Row 6's 40 seconds: Linux moves a terminal's "last typed" time in steps of 8 seconds, and Codex runs the hook right after the prompt's Enter. 40 seconds leaves 30 for a slow start of the hook. A wrong pick would need the hook to start more than 30 seconds late **and** key presses in the other screen. On Windows there is no "last typed" time, so row 6 never matches there.
- "This terminal" on Linux and WSL: the key of D11/P3 is equal. On Windows: D12.

### D5. The picker (the plug-in point)

`pick` (`switch.go:413`) gets one new step between `--chat` and `Locate`:

1. `--chat <id>`: as today.
2. **New.** If the hook is on: read the notes (newest first) for the source tool. For each note whose terminal (D4) is this terminal: find the chat with `locator.ByID` (`switch_locate.go:152`). Skip it when the file is gone or has no message yet. When its recorded folder is this folder (`folderMatch`): **take it. No list, no question about which chat.** When it is another folder: remember that folder and go on to older notes.
3. Nothing taken: print the line of D6 that fits, then `Locate` as today (newest of this folder, the list, exit code 3 with no terminal).

- The taken chat is the newest **note** of this terminal for this folder, not the newest file. So a chat continued later in another terminal is still this terminal's chat.
- The consent questions of story 3 (D5 there) come after the pick, unchanged.
- Code shape: a small type in `chatupload` (`terminalChats`) with `Find(ctx, tool, folder) (chat located, why reason)`; `pick` calls it. `chatLocator` and `folderLocator` do not change.

### D6. What the user reads (each line is asserted whole in the test named)

| When | Line | Test |
|---|---|---|
| this terminal's chat is taken | `Switching this terminal's Claude Code chat "<title>" (changed <age> ago) to Codex.` | AC1 |
| hook on, no note for this terminal | `Leorna has no record of a Claude Code chat in this terminal. It looks at the newest chats of this folder.` | AC4 |
| this terminal's noted chat is in another folder | `The last Claude Code chat in this terminal belongs to <folder>. Leorna looks at the newest chats of this folder.` | AC4 |
| Codex's item was added and no Codex note ever arrived | `Codex has not run Leorna's hook yet. Open Codex once and trust the hook when Codex asks. Until then Leorna looks at the newest chats of this folder.` | AC4 |
| D4 row 7 named this terminal as a candidate | `Leorna cannot tell which Codex chat belongs to this terminal: several Codex screens were open in this folder when it started. It looks at the newest chats of this folder.` | AC3 |
| hook off, refused or never asked | (no new line) | AC4 |

After each line except the first, story 3's own lines follow as today. The tool names follow the direction of the switch. No line holds a chat id, a token, the server's address or the tenant id.

### D7. The question (Q2 A)

Asked at the start of `leorna switch`, before the chat is picked, only when all of these hold: an installer is set, a terminal is there, no answer is stored, and at least one tool folder exists.

```
Leorna can remember which chat each terminal is in. Then a switch always takes the chat of the terminal you type in.
For this it adds one line (a "hook" that runs when a chat starts) to the settings of Claude Code and Codex on this computer.
The hook notes the chat's id in a file on this computer. It sends nothing. Turn it off any time with: leorna hooks off
Add it? [y/N]: 
```

- "y" or "yes": `hooks on` runs and prints its lines (D8), then `It works for chats you start from now on.` The switch goes on.
- Anything else: `Not added. To add it later: leorna hooks on`. The answer "no" is stored. The switch goes on.
- With no terminal: nothing is asked, nothing is stored.

### D8. `leorna hooks on | off | status`

**Places.** On Windows: this user's Claude Code folder and Codex folder (as story 3's `sources.Default` finds them), and the same two folders in the home of each **running** WSL system that has Leorna's script. A stopped WSL system is never started. On plain Linux: this user's two folders.

**`on`** stores the answer "yes", then for each place and tool:

| Outcome | Line |
|---|---|
| added | `Claude Code: added to <file>.` / `Codex: added to <file>. Codex asks you once to trust it the next time it starts.` |
| already there | `Claude Code: already in <file>.` |
| tool folder missing | `Codex is not used on this system. Nothing was added for it.` |
| not valid JSON | `Leorna did not change <file>: it is not valid JSON. To add the hook by hand, put this into its SessionStart list: <item>` |
| a link | `Leorna did not change <file>: it is a link. To add the hook by hand, put this into its SessionStart list: <item>` |
| wrong shape | `Leorna did not change <file>: its hooks are not in the form Leorna knows. To add the hook by hand: <item>` |
| kept changing | `Leorna did not change <file>: another program kept changing it. Try again: leorna hooks on` |

**`off`** stores "no", removes Leorna's item from every place it can reach, deletes the notes files, and prints `Claude Code: removed from <file>.` per file. A WSL system that is not running: `<name> is not running. Start it and run leorna hooks off again.`

**`status`** prints per place and tool one of: `on, last chat noted <age> ago`, `on, no chat noted yet`, `on, waiting: Codex has not run it yet`, `off`, `not added: <reason>`, `you removed Leorna's line from <file>`.

**The app's start step and the helper's `install`** (where `Command.Install` is called today): when the answer is "yes", add the item in places where Leorna never wrote before (a tool installed later, a WSL system seen running for the first time). Never re-add in a file where the user removed Leorna's item by hand. The helper's `remove` runs `off`.

**State.** `hooks.json` in Leorna's settings folder, mode 600: the answer, when it was given, and per place and tool: the file, when Leorna wrote, the SHA-256 of the file before and after, and which keys Leorna made (for an exact undo).

### D9. Exactly what is written

One item at the **end** of `hooks.SessionStart`. No `matcher` (every kind of chat start). Timeout 5 seconds.

- Claude Code on Windows (no shell; needs a Claude Code that knows `args`, as 2.1.353 does):

```json
{"hooks": [{"type": "command", "command": "C:\\Users\\<user>\\AppData\\Local\\Leorna\\bin\\leorna.exe", "args": ["hook", "claude-code"], "timeout": 5}]}
```

- Claude Code inside WSL and on Linux:

```json
{"hooks": [{"type": "command", "command": "\"$HOME/.local/bin/leorna\" hook claude-code 2>/dev/null || true", "timeout": 5}]}
```

- Codex inside WSL and on Linux:

```json
{"hooks": [{"type": "command", "command": "\"$HOME/.local/bin/leorna\" hook codex 2>/dev/null || true", "timeout": 5}]}
```

- Codex on Windows: `"command": "\"C:\\Users\\<user>\\AppData\\Local\\Leorna\\bin\\leorna.exe\" hook codex"`. Which shell Codex uses on Windows is not proved; task W0 fixes this text (or uses `commandWindows`) before it is pinned.
- On plain Linux (tests, `cmd/leorna`) the path is the program's own path in place of `$HOME/.local/bin/leorna`.
- **The texts are constants and never change** (S4). A changed text is a new hook for Codex, and Codex would ask for trust again.
- Leorna's item is recognised by its `command` (and `args`) being equal to one of these constants. Nothing else is ever removed.

### D10. Changing a settings file safely (package `chatupload/toolhooks`, no cgo)

- **Read and check.** The file must be a regular file (no link), valid JSON with no byte-order mark and no duplicate keys on the path, `hooks` an object when present, `SessionStart` a list when present. Anything else: refuse (D8), write nothing.
- **Edit the text, not the data.** Find the byte position of the list's closing `]` by walking the JSON tokens (`json.Decoder` with `InputOffset`) and insert the item's text there, with the comma and the indent the neighbours use. Missing keys are added the same way, at the end of their object. **Every byte outside the inserted text stays.** Removing cuts the same text out again; keys and a file that Leorna made are removed when they are empty again (the state says which).
- **Write.** Local files: through `nativewrite.Apply` with the tool folder as root and the one file as bundle. It refuses links, stages beside the file, rolls back on failure and leaves the earlier file as `<file>.leorna.bak`. Just before the write the file is read again; if it changed, the edit is done again on the new content (three tries, then the "kept changing" line).
- **Inside WSL (from the Windows program).** Read the file through the WSL share. Write with a small `sh` program run by `wsl.exe -d <name> -e sh -s` (as story 3's script installer does, `chatupload/command/wsl.go:58-77`): it refuses a link, checks the file's SHA-256 is still the one that was read, writes a temporary file with the old file's mode beside it, copies the old file to `<file>.leorna.bak` and renames. Owner and mode stay (a write through the share would make mode 644, story 3's P3).
- **Never** creates a tool folder. **Never** touches Codex's `config.toml` (the trust record is Codex's and the user's).

### D11. Linux and WSL: the terminal key and the script

- **Key** (proved, P3): `<boot id>.<session number>.<start time of that session's first process>`, taken from the nearest process at or above the asking process that has a terminal. Read from `/proc/<pid>/stat` and `/proc/sys/kernel/random/boot_id`. The hook starts at its parent; `leorna switch` starts at itself. With no such process the key is empty: the hook then lists the screens (D3), the switch has no terminal identity and goes to the fallback.
- **The script** (`command.WSLScript`) keeps its marker line byte for byte and gains two things, taken from the proven draft `p3/leorna-hook-draft.sh`:
  1. A `hook` branch **before** the check for the Windows program: pure `sh`, reads standard input, appends the line of D3 to `~/.local/state/leorna/terminals.jsonl` (umask 077), trims the file, exits 0. It never starts the Windows program and uses no network tool.
  2. In the `switch` branch: `--terminal "$(key)"` is added to the flags it passes.
  Everything else (`hooks on`, `status`, …) still goes straight to the Windows program.
- **The Windows program with `--wsl-*` flags** reads the notes at `<--wsl-home>/.local/state/leorna/terminals.jsonl` through the WSL share and compares `--terminal` with the notes' keys. `--terminal` must match `^[0-9a-f-]{1,64}\.[0-9]{1,10}\.[0-9]{1,20}$` or be empty; anything else is refused with exit code 2 before use.
- **Plain Linux** (`cmd/leorna`, tests): the same rule in Go (`chatupload/terminals`, reading `/proc`). macOS: the functions exist and answer "unknown terminal", so the fallback is used (built and tested as text only; story 3 does not install the command on macOS).

### D12. Windows outside WSL (not proved here; task W0 comes first)

- **Planned rule.** The hook lists the processes above itself with their start times (`chain`, from a process snapshot: at most 32, stopping where a parent is younger than its child). `leorna switch` lists the processes attached to its own console (`GetConsoleProcessList`) with their start times. A note belongs to this terminal when one process of its `chain` is in that list with the same start time. A terminal window program (Windows Terminal, the console host) is not attached to the console, so two tabs never match each other. For Codex screens the note lists the other `codex.exe` processes with their chains; D4's rows 4 to 7 apply, without the folder and "typed" clues unless W0 finds a cheap way.
- **Task W0 (before any Windows code): probe on this desktop with scratch homes (Q5).** (1) The rule above with a small test program in two hidden consoles (this becomes the AC10 test). (2) The real `claude.exe` with a scratch settings folder and no sign-in: does it run the `command` + `args` item, with which parent, and does a window flash? (3) Codex on Windows with a scratch home: which shell runs `command`, is the hook's parent the Codex program or a background program, does a window flash?
- **Stop rule.** If (1) fails, stop and report: Windows outside WSL then keeps the fallback and AC10 is taken out by a plan amendment. If (2) or (3) shows the item cannot run cleanly for a tool on Windows, `hooks on` does not add it for that tool there, says so in its line, and the builder reports it. WSL (D11) does not depend on W0.

### D13. Tests and the live driver

- AC tests and S-tests live in package `chatupload` and reuse story 3's harness. New helpers go in a new file `terminal_harness_test.go`: the fake tools (above), "run in terminal N", and fixtures for settings files (`testdata/hooks/`).
- Drive the commands through `Options.CLI` or the command mode of the test program, with names that exist on the base where that is cheap, so the base run fails per test. Where a test must name a new symbol, the base run is a build failure, which `ac-check.sh` accepts (as in story 3).
- Tests in packages `chatupload/terminals` and `chatupload/toolhooks` are cgo-free. The Windows ones (AC10, AC11, W1) run as `GOOS=windows CGO_ENABLED=0 go test -c` programs through WSL interop, as story 3's AC9 does.
- `chatupload/live_test.go` gets `TestLiveTerminalAC1`, `AC2`, `AC3`, `AC4`, `AC6` and `AC9`: the same bodies against the live server (story 2's `newLive`: the mode-600 server file, a scratch HOME, scratch tool homes, made-up chats, fake tools). `LEORNA_LIVE_DRY_RUN=1` runs them against the local control plane. They print no address, token, tenant id or email. They are not ac-check rows.
- Never let a failing assertion print whole chats or whole settings files: compare lengths and hashes first.
- A real-tool run can leave a background Codex program and its updater running in the scratch home. Stop them by process id after checking their command line names the scratch home (P2b).

### D14. Docs

README: a new part "The chat of this terminal" inside "Switch a chat from the terminal — 1k5ntzu0b0q" (what the hook is, what is written and where, the question, Codex's trust step, `leorna hooks on|off|status`, the fallback lines, the limits of D4 for Codex, WSL). `toolconnector/claudecode/README.md` and `toolconnector/codex/README.md`: one paragraph each on the item Leorna may add to user settings, since Sync still skips `hooks`.

### D15. What part 5 (the settings screen) can build on

`toolhooks` has `On`, `Off` and `Status` with no terminal code in them, so a switch in the app can call the same functions. This story adds no screen.

## Contract and migration changes

**None.** No new call to the server. `contracts/control-plane.openapi.yaml` and the client's copy stay byte-identical (`make contracts-check`). No migration after `000041`. `chats.db` keeps its columns: the hook state is a file. If the builder finds it needs a server change after all, it stops and reports.

## Skills

Every role: `leorna`, then `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`. Builder: `test-driven-development`, plus `mutation-testing-discipline` for the guards (the mutant list above); mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. `api-contract-drift-guard` is not needed while the contract does not change.

## Verification mechanics (orchestrator)

- One repo. `ac-check.sh --repo <client worktree> --base <story 3's client head the branch started from> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers the twelve agent-run criteria. The last one is owed to Justin, so the wanted last line is `READY FOR THE USER`.
- The base is **not** `origin/main`. `review-check.sh --base` takes the same story-3 head.
- The verifier and the auditor each build the control-plane binary from `249e35d`, start their own ClickHouse and MongoDB containers and their own database as in stories 2 and 3, and run the Linux tests there, the two Windows tests through interop, and the real-tool test with `LEORNA_REAL_TOOLS=1`. Base logs: the same tests on the base head with head's test files copied in.
- If story 3's client head moves and is merged in (stacking rule), the base becomes that new head and every AC test runs again.
- Live checks come after `ac-check.sh` is satisfied, when Justin says his live server is up.
- The session sits in neither repo's story worktree: every writing agent starts in its own worktree, brought up to the named head first.

## Host prerequisites (checked 2026-12-19 on the WSL desktop)

As story 3's: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`; golangci-lint and govulncheck in `~/.local/leorna-toolchain/bin`; gcc; gitleaks; Docker with story 2's images; WSL interop (`wsl.exe`, `cmd.exe`, `powershell.exe`); `dash`, `script`, `tmux`. New for this story: Claude Code 2.1.353 (`~/.local/bin/claude`) and Codex CLI 0.165.0 (npm) inside WSL; `claude.exe` (`C:\Users\<user>\.local\bin`) and Codex (npm) on Windows. **Missing:** a Windows C compiler, so Windows tests are the cgo-free packages only. Gates: `make check`, then `node --test scripts/*-ui.test.cjs`, then `make lint audit`, then `GOOS=windows CGO_ENABLED=0 go vet ./chatupload/command/ ./chatupload/terminals/ ./chatupload/toolhooks/ ./toolconnector/... ./application/...`. Keep `TMPDIR` short and real (`~/.cache/b0t-<role>/t`). A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under the memory cap. No kill in the last 2 hours while planning.

## Tasks — client (one builder, in this order, one commit a task, each green)

Each task is test first: write the named test, see it fail for the right reason, make it pass, run the package.

1. **Branch.** Read story 3's client head again. `feat/1k5ntzu0b0t-switch-exact-chat` from it, in the builder's own worktree. Run `make check` and every story-3 AC test once and record the tally (the base line for "nothing else broke").
2. **Task W0** (D12): the Windows probes with scratch homes. Write what was found into the hand-over. Apply the stop rule.
3. **Package `chatupload/terminals`, the notes file** (D3): the line format, append, read newest 256 KiB, trim, delete; reading the tool's JSON (64 KiB, the three fields). Unit tests, S3.
4. **The rule of D4** as a pure function with S1.
5. **The terminal key on Linux** (D11) in Go with tests on real pseudo-terminals; the "unknown" answer for other systems.
6. **`leorna hook`** in `Options.CLI` (D2), with the test of the hook criterion (the Go half).
7. **Package `chatupload/toolhooks`, the text edit** (D10) with S2 and the fixtures.
8. **`On`, `Off`, `Status` and the state file** for local folders through `nativewrite` (D8, D9), with S4.
9. **`leorna hooks on|off|status` and the question** (D7) in the switch, with the tests of the "asks first", "gives the files back" and "left alone" criteria, one commit each.
10. **The picker step** (D5) and the lines of D6, with the tests of the Claude Code, Codex, two-screens and fallback criteria, one commit each. S6 after each.
11. **The WSL script** (D11): the `hook` branch and `--terminal`; the flag's check; S7, S8; the script half of the hook criterion; the test of the WSL criterion.
12. **Windows identity** (D12) with the test of the Windows criterion and W1 through interop.
13. **Hooks into a running WSL system** (D10) with its test through interop.
14. **Wire the start step, `install` and `remove`** (D8) with S5.
15. **The real-tool test** and receipt R1.
16. **The live driver** (D13), proven with `LEORNA_LIVE_DRY_RUN=1`.
17. **Mutants** M1–M22 under the memory cap; a table in the hand-over (mutant → test that failed).
18. **Docs** (D14).
19. **Gates** on the final head, real exit codes kept; one terminal capture per criterion rendered to a picture (no banner, no address, no email); the builder's receipt last. Stop at `ready-for-review`.

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Server.** This story changes no server code. An agent only confirms that Justin's own live server runs story 2's reviewed control-plane head. If it is behind, it installs that head in local image mode as the shared live notes say. Never Christian's or Yan's servers. The address stays in the mode-600 file.
- **L2. Per-criterion live checks.** One agent runs every "Live check (agent)" line above: the live driver from a scratch HOME, a real browser for the admin page with the demo sign-in, and the no-server checks on this desktop. One screenshot per criterion it accepts, `<evidence>/live/ac<N>-live.png`, with no address bar, domain, tenant id, token or email, plus its log. It puts back what it changed and deletes nothing by hand. A check that cannot run is reported as not run, with the reason, and that criterion stays NOT VERIFIED (live).
- **L3. Whole-app click-through walk.** After L2, one agent walks the app like a user in a real browser: every page linked from the admin home, "Chat upload", "Signed-in computers", Change history, the knowledge and usage pages, and the sign-in pages. Read-mostly. It reports any error on screen, broken link or page that looks wrong, with pictures. It changes nothing it does not put back.
- **L4. Justin's own check.** The last criterion, with the checklist below.

## Live checklist (Justin; the (live) criterion)

It needs your Windows PC, this story's Windows app, your real sign-in and a server running story 2. The server's address stays out of chat, ClickUp and screenshots.
1. Start the app once (signed in). Open a **new** Windows Terminal tab with Ubuntu. Go to a project folder. Type `leorna switch codex`. Leorna asks to add the hook. Answer `y`. It names the two files it changed. (It then switches a chat the old way; that is fine.)
2. Open Codex once. It says "Hooks need review". Choose "Review hooks", look at the Leorna line, trust it. Your six own hooks must not ask for review again. Leave Codex.
3. Open two Ubuntu tabs in the same project folder. Start `claude` in both and write one different message in each. Leave both.
4. In tab 1 type `leorna switch codex`. Codex opens on tab 1's chat. No list. Do the same in tab 2: tab 2's chat.
5. In tab 1 write one message in Codex, leave it, type `leorna switch claude`. Claude Code opens with your Codex message. No list.
6. Do steps 3 and 4 in two PowerShell tabs with the Windows Claude Code. Watch that no window flashes when a chat starts.
7. Open a third tab in the folder and type `leorna switch codex`: one line says Leorna has no record for this terminal, then the list or the newest chat.
8. Type `leorna hooks off`. Compare `~/.claude/settings.json` and `~/.codex/hooks.json` with how they were (`git diff` in your setup repo shows nothing).
9. Note for your setup: between steps 1 and 8 your `sync.sh` would carry the Leorna line to the Mac. It does nothing there.

## Security and privacy notes (for the PR text)

- **The hook sends nothing.** It has no network code path: it does not open the sign-in, the database or a connection. The hook criterion's test fails if `Connect` is called, and the script's hook branch is checked to hold no network tool and to end before the Windows program is named.
- **The hook stores no chat text and no names.** It reads only the event name, the chat id and the sub-agent mark from the tool's JSON, and stores the tool, the chat id, the time and process numbers. Folders of open Codex screens are stored as SHA-256. The file is mode 600 in a mode-700 folder and is deleted by `hooks off`.
- **Nothing new is uploaded.** The picker only changes **which** chat `leorna switch` takes. Story 2's and 3's rules (company switch, the user's choices, the consent questions, the scrubber as the only door) run after the pick, unchanged. A private chat picked by its terminal is still asked about every time.
- **The hook cannot disturb the tool.** It always exits 0 and prints nothing: text printed by a chat-start hook would be added to what the model sees (both tools), so "prints nothing" is a tested rule. It reads at most 64 KiB and has a 5-second limit in the item.
- **Asking first.** The item is added only after "y" in a terminal, or `leorna hooks on`. Enter and "no terminal" are no. The question says what is added and how to turn it off.
- **The user's files.** Only one item is added, at the end of one list; every other byte stays; links, broken files and unknown shapes are refused; no tool folder is made; the earlier file is kept; `off` removes only Leorna's item. Codex's trust record is never written by Leorna.
- **Starting programs.** The item names Leorna's own program by a fixed text. The hook starts no other program on Windows; in WSL it uses only `sh` and the standard tools `cat`, `head`, `tr`, `grep`, `sed`, `od`, `stat`, `readlink`, `date`, `sha256sum`, `tail`, `mv`.
- **Paths from the WSL script** are checked before use, as in story 3; the new `--terminal` value is checked against a pattern and only ever compared, never used as a path.
- **Process information.** The hook reads process ids, start times and (Linux) the folder and terminal time of processes named `codex` that belong to the same user. It reads no other program's memory or files.
- **Agents** never touch the real `~/.claude`, `~/.codex`, PATH, registry Run key or sign-in. Tests use scratch homes. The real-tool test runs the real programs with scratch homes and no sign-in.

## OS caveats

- **Windows terminal, the window-program rule:** the item must name the console copy `leorna.exe`. `leorna-client.exe` prints nothing in a terminal and would look like success (`gates.md`, "linked `-H windowsgui`"). A console program started by a program that has no console can flash a window: W0 and W1 check it, and the checklist's step 6 looks for it.
- **Windows, which terminal:** Windows has no terminal number. The rule of D12 uses the console's process list. Git Bash's own window (mintty) is not tested; when the rule finds nothing, the fallback is used.
- **Windows, Claude Code's item** has no shell in it (`command` + `args`). An old Claude Code that does not know `args` would run `leorna.exe` with no arguments at each chat start (it prints the usage to its error output; the chat still starts). The README names the oldest version W0 proved.
- **WSL:** the hook is the script itself and needs no Windows program. The switch still goes through the Windows program (story 3). Hooks are added only in running WSL systems and only in the default tool folders of the WSL home (`~/.claude`, `~/.codex`); a tool folder set with `CLAUDE_CONFIG_DIR` or `CODEX_HOME` inside WSL is not seen (story 2's caveat).
- **Codex:** the screen runs hooks from a shared background program (D4). `codex exec` and Claude Code do not. A newer Codex (0.179.0 exists) may differ; rows 2 to 7 of D4 cover both ways. Codex asks for trust once per system (Windows and each WSL system have their own Codex folder).
- **Linux "last typed" time** moves in steps of 8 seconds (D4 row 6).
- **tmux and screen:** each pane is its own terminal with its own session, so it has its own key. A program that makes its own terminal inside a tab (`script`) hides the chat from the tab's key: fallback.
- **VS Code's Claude Code panel** (not its terminal) has no terminal: its chats are noted with no terminal and never match one.
- **macOS and plain Linux:** built and tested; the command and the hook are not installed there (story 3's follow-up 4).
- **Restart of the computer or of WSL:** notes from before are ignored (boot id). The first switch after a restart uses the fallback until a chat is started again.

## Risks

- **Story 3 is still in its pipeline.** Its client head moved once during planning. The builder starts from the newest head; later commits come in by a merge of story 3's branch.
- **The tools can change how they run hooks.** Claude Code could move hooks to a background program as Codex did. Then its notes get no terminal of their own and D4's screen rows would be needed for it too. The real-tool test and the checklist catch it; the rule is in one function.
- **Codex's trust step is friction.** Until the user trusts the hook, Codex chats use the fallback. The line of D6 says so. A change of Codex's `hooks.json` by another program (your own `setup-codex.sh`) can drop Leorna's item; `status` shows it and `hooks on` adds it again.
- **Two Codex screens in one folder** is the weakest case: with Q3 A it works when only one was typed in during 40 seconds, else the list. On Windows outside WSL it is always the list.
- **The first chat after `hooks on`.** Chats already open have no note. The "no record" line explains it.
- **Editing a file the tool also writes.** Claude Code rewrites `settings.json` when the user changes settings in it. Leorna reads again just before it writes and retries; a lost race leaves either Leorna's item missing (status shows it) or the tool's last change in the `.leorna.bak` file.
- **A hand-edited settings file with comments or a trailing comma** is not valid JSON. Leorna refuses it and shows the item to paste.
- **Windows work can fall out** by the stop rule of D12. WSL and Linux do not depend on it.
- **Size.** This is a large story (about 3,500 lines). The task order builds the Linux and WSL path first, so a cut at task 11 would still be a working story for WSL.

## Choices made (say if you want any changed)

1. Only "a chat started" is noted. No hook runs per message, so nothing with chat text is ever passed to Leorna's hook.
2. Leorna does not note the chats it opens itself. A hook-free "I opened this chat here" note would go stale after `/new` or `/resume` inside the tool and could then pick a wrong chat. The hook reports the truth each time.
3. The notes are a plain file, not `chats.db`: the hook must be fast, must work with no sign-in, and inside WSL it is a shell script.
4. One answer for the whole PC: "yes" adds the hook for Windows and for every running WSL system that has Leorna's script.
5. Leorna's item goes at the end of the list and has no `matcher`.
6. The earlier settings file is kept as `<file>.leorna.bak` (what `nativewrite` does for every file it writes).
7. A link is refused, not followed. People who manage their settings with links get the item to paste.
8. `leorna hook` is not shown in the usage text; `leorna hooks` is.
9. Exit code 3 and the other codes stay story 3's.
10. Probe files stayed in scratch, because the brief let me write only the plan.

## Assumptions (for the PR text)

- The card has no ACs; all thirteen are proposed here and approved with "go".
- Claude Code 2.1.353 and Codex 0.165.0 are the versions proved. Other versions are expected to behave the same; the real-tool test names the versions it ran.
- Windows and WSL ship; Linux and macOS are built and tested only; no CI change (the real-tool and Windows tests do not run in CI; they skip there).
- Cursor is out.
- The live server already runs stories 1 and 2; this story needs nothing new from it.

## Follow-ups (not in this story; I propose cards, I create none)

1. A switch in the app's settings for the hook (part 5 can call `toolhooks.On` and `Off`).
2. Install the command and the hook on macOS and plain Linux (with story 3's follow-up 4), and the terminal key for macOS.
3. Tool folders set by `CLAUDE_CONFIG_DIR` or `CODEX_HOME` inside WSL.
4. Git Bash's own window on Windows.
5. For two Codex screens in one folder on Windows: a clue like "last typed".
6. When this terminal's chat belongs to another folder: offer to switch it anyway (Q4 B).
7. Show the short list only with the chats that may be this terminal's, when Leorna cannot tell.

## Other things found (not fixed here)

- Codex 0.165.0's screen starts a background program and an updater in the Codex folder and keeps them running after the screen closes. A test that starts the real screen must stop them.
- Codex writes `source: "vscode"` into the first line of chats made by its own screen; `originator` is the field that tells the screen (`codex-tui`) from `codex exec`.
- Story 3's script installer compares line 2 with the marker exactly, so the marker cannot carry a version number that changes.

## Completion contract

The builder returns: branch, head SHA, base SHA (story 3's client head it started from), `git diff --stat feat/1k5ntzu0b0q-leorna-switch...HEAD`, the gate results with real exit codes, one line per criterion and supporting test (name → result, and for the Windows ones that they ran as Windows programs), what W0 found and whether the stop rule was used, the mutant table, anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write, no write into the real `~/.claude` or `~/.codex`. The story is ready for hand-over only when a fresh review is clean on the current head, the verifier and the blind auditor accept the twelve agent-run criteria on that head with the control-plane head named, `ac-check.sh --reviews` prints `READY FOR THE USER` (the last criterion owed to Justin), and the live checks L1–L3 ran or are named as not run.


## Justin's answers (2026-12-19)

"Hey I just got on my laptop and I just started the installation of the server. You can start story 4 and story 5 on go but again I don't want it to affect other stories and cause conflicts. Just make sure you're managing the agents right with that" → "go": the plan, all proposed ACs (the `(live)` one is Justin's, at the end with the other stories' live checks) and every ⭐ (Q1–Q6 = A).

## Pipeline state

- 2026-12-19: approved. Stories 4 (1k5ntzu0b0t) and 5 (1k5ntzu0b0u) build in parallel, each in its own worktree from story 3's head `6f124cc` (story 3 in review). Story 5 merges story 4's branch in (a merge, never a rebase) once story 4 is accepted; story 3's later fix commits are merged into both the same way. Never `main`.
- 2026-12-19: builder dispatched (Opus xhigh), worktree ~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0t-switch-exact-chat from 6f124cc; ClickUp card set to "in progress" and read back.
- 2026-12-19: builder ready-for-review at 8700f76 (29 commits on 6f124cc; 45/46 mutants killed, M3c equivalent; safety incident: real Codex 'Update now' started npm install -g, interrupted, nothing installed); round-1 review dispatched (Fable high).
- 2026-12-19: review 1 REVIEW AGAIN at 8700f76 (P1 R1-1 AC9 false on Windows; P2 R1-2 AC9 test blind, R1-3 hand-added hook never read, R1-4 console opened from a shell); P3 R1-5..7 to follow-ups; fixer 1 dispatched (Opus high).
- 2026-12-19: fixer 1 → facce2b (R1-1..R1-4 fixed test-first; R1-3 ruling: notes read when Leorna's item is in the file, through a link, unless answer no); review 2 (full, Opus high) dispatched.
- 2026-12-19: review 2 REVIEW AGAIN at facce2b (P2 R2-1 stale note after the item is removed by hand; P2 R2-2 hooks off on a link prints the add line and leaves it on, absorbs R1-5); P3 R2-3/R2-4 to follow-ups; fixer 2 dispatched.
- 2026-12-19: fixer 2 → 6f6156f (R2-1 Noting needs the item in the file and hooks on; R2-2 off's own lines; 22/22 mutants killed); review 3 (delta) dispatched.
- 2026-12-19: review 3 MOVE ON at 6f6156f (P3 R3-1..3 to follow-ups); verifier dispatched.
- 2026-12-19: verifier NOT clean at 6f6156f (V-1 AC4 short-list clause only in siblings; V-2 AC6/AC12 production hook wiring untested, V08 survives); fixer 3 dispatched.
- 2026-12-19: fixer 3 → cd6bda0 (test-only: AC4 list/--chat after D6; production hook wiring pins in AC6/7/8/12 and AC11 Windows); review 4 (delta) dispatched.
- 2026-12-19: review 4 at cd6bda0: pins accepted; R4-1 P2 (AC4 interactive list unasserted) → standing fix; fixer 4 dispatched with a full clause sweep. R4-2/R4-3 P3.
- 2026-12-19: fixer 4 → 6097841 (test-only: R4-1 terminal list; AC5 seccomp/inotify; AC3 case 4; AC12 stream-json; CLAUSES.md 75 clauses, 110 killed/12 expected survivors); review 5 (delta) dispatched.
- 2026-12-20: review 5 at 6097841: R5-1 (AC4 clock flake) + R5-2 (lost off during Install) P2; ASK JUSTIN (no-progress brake) → 'Fix both in story 4'; fixer 5 dispatched.
- 2026-12-20: fixer 5 → 07caf2d (R5-1 clock fix; R5-2 cross-process file lock on On/Off/Install/Refuse, ErrBusy after 30 s); review 6 (delta) dispatched.
- 2026-12-20: review 6 clean (MOVE ON 07caf2d; P3 R6-1..3). Bring-in of story 3 (14c64ae) dispatched (conflicts wsl.go, switch_command_test.go) + R6-2/R6-3 test-only fixes.
- 2026-12-20: bring-in-3 → merge b2055c3 + a0a2788 (R6-3), f4c88aa (R6-2), 5329358 (AC9 fixture for story 3's tty rule); head 5329358; review 7 dispatched.
- 2026-12-20: review 7 clean (MOVE ON 5329358); verifier 2 dispatched (base now 14c64ae).
- 2026-12-20: verifier 2 clean at 5329358 (READY FOR THE USER 12/13); blind auditor 1 dispatched (base 14c64ae).
- 2026-12-20: auditor 1 NOT ACCEPTED AC4 (N4a, refused-with-item case only in a sibling); fixer 6 dispatched (test-only + sibling sweep).
- 2026-12-20: fixer 6 → e19f082 (AC4 refused/linked-with-item states; N4a killed by AC4 alone); review 8 dispatched (also rates AC3 whole-machine screen count).
- 2026-12-20: review 8 ASK JUSTIN (P2 R8-1, AC3 counts whole-machine screens) → fix (medium standing); fixer 7 dispatched.
- 2026-12-20: fixer 7 → f393bba (AC3 counts only its folder's screens; 17/17 AC3 mutants killed at clause lines); review 9 dispatched. Removed fixer 6's leftover ~/.cache/b0t-f6 (held a password file).
- 2026-12-20: review 9 clean (MOVE ON f393bba); verifier 3 dispatched.
- 2026-12-20: verifier 3 clean at f393bba (READY FOR THE USER 12/13); blind auditor 2 dispatched.
- 2026-12-20: auditor 2 clean; ac-check --reviews: READY FOR THE USER: 12 of 13 ACs proven on f393bba (AC13 Justin). Live check dispatched.
- 2026-12-20: live check clean (AC1–AC12 live/desktop, ac-live.json); status → in verification; ClickUp poster dispatched.
- 2026-12-20: ClickUp posted (24 images, comment 1800650000108993), status in verification; finisher dispatched.
- 2026-12-20: finisher ready (PR text ~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0t-client.md; finisher/steps-for-justin.md). Done on our side; AC13 owed. Note: while AC13 has the hook in WSL ~/.claude/settings.json, sync.sh would carry it to the Mac.
