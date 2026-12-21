# "Import a teammate chat" works for Ubuntu (WSL) folders on Windows

Card 1k5ntzu0vge · bug · Sprint 13 · Full pipeline · repo `leorna-client` only · size **S to M**
Planned 2026-12-21. Code read at `d0266371f0e55a5b0b87474860375864b61dadf9` and at the current head of 1k5ntzu0v99, `11843e3988f9e99d5e1188b0dab187d7319f5e6e` (committed, not accepted yet; its builder is still adding commits, `0b1a019` when this was saved).

**Real use: Justin has the Leorna app open on Windows. He picks his Leorna folder inside Ubuntu, searches a teammate's shared chat (several days long, summarized many times), chooses Codex and clicks Import. He reads the chat from top to bottom in Ubuntu and writes one message. Then he does the same into Claude Code, and once with a share made before the word-for-word fix.**

## Question for Justin

"Go" takes the ⭐ answer and the criteria below.

**Q1. Where does the import happen?**
- ⭐ **A. In an Ubuntu window that opens when you click Import.** The window downloads the chat, saves it as a private file for your Ubuntu user, and starts Codex or Claude Code with it. This is the same way "Continue" works for Ubuntu chats. If something fails, that window says why and waits for Enter.
- B. In the app. The app saves the chat into Ubuntu through the Windows file share, then shows a command to copy. Errors stay on the page. But the app has to guess which Ubuntu user is yours, and the file can be read by other Ubuntu users until an extra step closes it. It also needs new Windows-only code that our normal tests cannot run.

## Playback

You pick a folder inside Ubuntu and import a teammate's chat. Today the app looks only at the tools on Windows. The chat must go into Claude Code or Codex inside Ubuntu, and open there.

## What happens today (proven)

`HandoffTeamTargets` and `ImportHandoffTeamChat` (`desktop/handoff.go:422-485` at `d026637`) take their tools from `available.DefaultProjectRegistry` (`toolconnector/available/registry.go:80-86`). That is the Windows user's home, whatever folder you picked. 1k5ntzu0v99 does not change these two functions.

I ran the app's own functions with a stand-in Windows home and a stand-in Ubuntu home. Ubuntu had both tools.

| On Windows | Tools offered | Import into Codex |
|---|---|---|
| Codex is there | Codex only | the chat was written into the **Windows** Codex folder; Ubuntu got nothing; the page said "The chat is in Codex." |
| no tool is there | none | "the selected tool is not installed" |

Receipt: `evidence/1k5ntzu0vge/planner/red-base-d026637.log`, test `import_red_test.go.txt` beside it.

One more problem, from the code only: these functions look the folder up on disk first. For a stopped Ubuntu, that alone can start it.

## Design

**D1. Which tools are offered.** The app checks where the picked folder is.

| You pick | Destination tool shows |
|---|---|
| `\\wsl.localhost\Ubuntu\…` or `\\wsl$\Ubuntu\…`, running | only tools used inside Ubuntu, with the place: `Codex (WSL: Ubuntu)` |
| the same, no tool used there | nothing, and a sentence |
| the same, Ubuntu is stopped or does not answer | nothing, and a sentence; Ubuntu is not started |
| a Windows, Mac or Linux folder | exactly as today |

"Used" means the tool's folder (`.claude`, `.codex`) is in a home of that system. 1k5ntzu0v99 uses the same rule. The place shows the system's name as `wsl.exe` lists it, not as the folder spells it.

**D2. The click (Q1 A).** Check the system and the tool again → check the remote project, as today → save a small note → put the current `leorna` command into Ubuntu → open one terminal there, in the picked folder, with `leorna import <note id>`.

**D3. The note.** A file in the Leorna settings folder, `imports/<random id>.json`, for this user only. It holds the share's id, the project's id, the tool, the system and the time. No title and no chat text. It works for one hour. It is deleted when the chat has been written. A failed import keeps it. The next click removes notes older than one hour.

**D4. `leorna import <note id>`** (new file `chatupload/import.go`). The Ubuntu script passes the user's real home, folder and tool folders, as it does for `switch`. The Windows program then downloads the share with today's `handoff.FetchShare`, which checks the project again. It writes the chat with `WriteSwitched`, the same writer as the switch. The script sets mode 600 and starts the tool. Everything is downloaded before anything is written, and a failed write leaves no file.

**D5. Same words as 1k5ntzu0v9x.** Import uses that card's rules and code: all messages shown, the split for the AI at 256 KiB, `final_answer` on Codex replies, old shares cleaned of hidden summaries (its D8), and its "Copied all … messages" lines. There must be **one** function for "download a share and clean it", used by both today's Import and this one. If 1k5ntzu0v9x put the cleaning in `desktop/`, move it to `handoff/` first.

### Why A, compared

| | ⭐ A. window in Ubuntu | B. the app writes through the share |
|---|---|---|
| File owner | Ubuntu's default user | the same |
| Which home | the terminal's own `$HOME`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` | guessed from the folders under `/home` |
| Private file | 644 for a moment, then 600 by the script, as for a switch | 644 until an extra hidden `wsl.exe` call |
| Folder | the terminal's folder, links resolved, as the tool records it | the picked spelling; a linked folder would not match |
| Fails halfway | nothing written; the window says why | a written file can stay without its private mode |
| New Windows-only code | none | two hidden calls and a new way to start a tool |

### Exact texts

Page (`Ubuntu` is the system's name):
- Stopped: `Leorna cannot import into Ubuntu: this WSL system is not running or did not answer. Open a terminal in Ubuntu, then click Search again.`
- No tool: `Neither Claude Code nor Codex has been used in Ubuntu yet. Start one of them there once, then click Search again.`
- While it opens: `Opening a terminal…`
- Opened, heading `Continue in the new window`: `A terminal window opened in Ubuntu. Codex starts there with your teammate's chat. If it cannot be imported, that window says why.` The page never says "Imported" here.
- No terminal, heading `Continue in a terminal`: `Leorna could not open a terminal. Type this in a terminal in Ubuntu:` and `cd '<folder>' && leorna import <note id>`.

Terminal:
- First line: `Importing your teammate's chat into Codex.` Then the "Copied all…" lines, then `Ready. Continue with: codex resume <id>`, then the tool.
- Revoked: `Nothing was imported: this chat is unavailable or was revoked.`
- No access: `Nothing was imported: you no longer have access to this project or chat.`
- No connection: `Nothing was imported: the shared chat could not be downloaded; check your connection and retry.` The switch's own line about "nothing was switched" is not used.
- Signed out: `You are not signed in to Leorna on this computer. Open the Leorna app, sign in once, then run this again.`
- This Ubuntu user never used the tool: `Codex has not been used on this system yet. Start it once, then try again.`
- A link is in the way: `The chat could not be written into the Codex folder inside Ubuntu: a link there is in the way, which a Windows program cannot follow. Nothing was imported.`
- Note used, older than one hour, or unknown: `This import is no longer open. Click Import again in the Leorna app.`
- Run outside that system: `This import belongs in a terminal in Ubuntu.`

**Control plane: no change.** The same request reads the share as today. The server already refuses people outside the project and revoked shares (`internal/web/context_shares_test.go`).

## Acceptance criteria (all proposed; the card has none)

- AC1 (proposed): Given a folder inside a running WSL system, picked as `\\wsl.localhost\…` or `\\wsl$\…` in any letter case, when a teammate's chat is chosen, then Destination tool lists exactly the tools used in that system, in the order Claude Code, Codex, each with its place. Tools that are only on Windows or in another system are not listed. For a folder on a Windows drive the list is as before, with no place. Listing sends nothing and changes no file.
  - Test: `TestImportAC1OffersTheToolsOfThePickedWSLSystem` (`desktop/import_wsl_ac_test.go`). Cases: both tools, only Claude Code, only Codex, each with the opposite tools on Windows and in a second system; both spellings; a `C:\` folder. Whole lists compared; every file before and after.
  - Verify: run it; read the printed lists. The page test "import shows where the tool is" reads the option text whole.
  - Live check (agent): covered by the live run of the last criterion.
  - Mutants: Windows tools added; all systems read; only `wsl.localhost` understood; name compared with letter case; place missing or spelled as the folder spells it; Codex offered always.
- AC2 (proposed): Given a WSL system that is stopped, that does not answer, or that has no tool, when a chat is chosen or Import is clicked, then the page shows exactly the sentence above for that case. A stopped system is not opened, so it is not started. No terminal opens, no note is written and nothing is sent. After the system runs, the next search and choice show the tools and the sentence is gone.
  - Test: `TestImportAC2AStoppedWSLSystemIsSaidAndNeverStarted` (`desktop/import_wsl_ac_test.go`). Cases: stopped before choosing; stopped between choosing and Import; `wsl.exe` fails; `wsl.exe` hangs; files hang; no tool. It counts opened systems, lookups by the Windows tools, terminals, requests and files.
  - Verify: run it, and the page test "a sentence about a stopped WSL system goes away".
  - Live check (agent): not run live, because it would stop Justin's own Ubuntu.
  - Mutants: Windows tools looked up first; system opened before the list is read; no second check on the click; no time limit; empty list instead of the sentence.
- AC3 (proposed): Given a tool of that system is chosen, when Import is clicked, then exactly one terminal opens in that system and folder with `leorna import <note id>`, after the current `leorna` command was put there. The page shows the exact "opened" text and never "Imported" or "Ready in". When no terminal can open, it shows the exact command, and that command works for a folder with a space and a quote in its name. The app itself downloads no chat and writes only the note. A remote project that changed, or a tool that was not offered, opens nothing.
  - Test: `TestImportAC3OpensOneTerminalInsideThePickedSystem` (`desktop/import_wsl_ac_test.go`). Both tools, two systems with the same folder, whole order of steps, whole request list, whole page result.
  - Verify: run it, and the two page tests about an import inside WSL.
  - Live check (agent): covered by the live run of the last criterion.
  - Mutants: wrong system; command put in place after the terminal, or not at all; folder left out; two terminals; "Imported" shown; unquoted folder; project not checked.
- AC4 (proposed): Given the words the app gives to the terminal, when the real `leorna` script runs them inside the WSL system, then the chosen tool's home there gets exactly one new chat, for that folder, with mode 600. It shows exactly the messages the share holds: same text byte for byte, same order, each once, as 1k5ntzu0v9x defines it. A share made before that fix comes in without its hidden summaries. The tool starts in that folder with that chat. The other tool's home and the Windows homes stay as they were, and the note is gone. Importing the same share again opens the same chat and writes no second one.
  - Test: `TestImportAC4TheTerminalImportsTheChatWordForWord` (`chatupload/import_wsl_ac_test.go`, needs the `LEORNA_E2E_*` servers). Four cases: shared from Claude Code or Codex, into Claude Code or Codex; plus an old share, and a chat over 256 KiB. The expected list is written out in the test and the new file is read as raw JSON lines, never with Leorna's reader. The stand-in for the share leaves files at 644.
  - Verify: run it; it prints message counts, mode, folder and the tool's start line for each case.
  - Live check (agent): the same body against Justin's own live server, `TestLiveImportAC4` (address only from `evidence/1k5ntzu0b0k/live/server.env`). It uses a project that is already there; if there is none, the row stays NOT VERIFIED live.
  - Mutants: a second writer or no split; `phase` missing; old share not cleaned; Windows home used; picked spelling used as the folder; script's `chmod` skipped for import; tool not started; the two tools swapped; note kept.
- AC5 (proposed): Given an import that cannot finish, then the terminal shows exactly the sentence above for that case, ends with a failure so the window waits for Enter, writes no chat file and starts no tool. After the cause is fixed, the same command works within the hour. When the chat was written but the tool's program is missing, the chat stays and the command to continue is on the screen.
  - Test: `TestImportAC5AFailedImportSaysWhyAndWritesNothing` (`chatupload/import_wsl_ac_test.go`, real script, stand-in server, no `LEORNA_E2E_*` needed). Cases: revoked, no access, no connection, signed out, tool not used by this user, a link in the way, note used, note 59 and 61 minutes old, unknown note, run outside the system, tool's program missing. Whole terminal text compared; every file before and after.
  - Verify: run it; it prints one sentence per case.
  - Live check (agent): revoke a test share between the click and the download, on the live server.
  - Mutants: note deleted on failure; hour limit changed to 58 or 62 minutes; exit code 0; the switch's sentence used; file left behind.
- AC6 (proposed): Given an import from click to open chat, then the teammate's text, the chat's title and the share's id are on no command line, in no file name, in no log and in no sentence on the page or in the terminal. The share's id is only in the note, which only this user can read, and which is gone after the import. Notes older than one hour are removed by the next click.
  - Test: `TestImportAC6NoCommandLineOrLogHoldsTheShare` (`chatupload/import_wsl_ac_test.go`). While the stand-in tool waits, it reads the words given to the terminal, the program's arguments, every process's command line, all files in the settings folder and all printed text. A helper test in `chatupload/limits/console_test.go` checks the full `wsl.exe` command made from those words.
  - Verify: run it; it prints how many places it searched, and fails when that number is zero.
  - Live check (agent): during the live run, look for the share's id in the Ubuntu process list.
  - Mutants: share's id on the command line; title in the first terminal line; note readable by others (644); note kept after success; old notes never removed.
- AC7 (proposed) (live): Given the real Leorna app on Windows with a folder in Ubuntu picked, when a test chat shared for this check is imported into Codex and then into Claude Code, then an Ubuntu window opens each time, the tool shows the whole chat from first to last message, and nothing new is in the Windows tool folders.
  - Test: agent-run steps in the real app, with one screenshot per clause.
  - Verify: compare the two screens with the text of the test chat, message by message.
  - Live check (agent): only with Justin's OK for that run, with his app closed by him, a backup before and a restore after. Best done in the same session as the live criteria of 1k5ntzu0v99 and 1k5ntzu0v9x.

## Branch and build order

- Branch `feat/1k5ntzu0vge-import-wsl-folders`. It starts from the first head that holds the **accepted** 1k5ntzu0v99 and the **accepted** 1k5ntzu0v9x together. Never merge or bring in `main`.
- **Can be built earlier**, on 1k5ntzu0v99's accepted head: tasks 1, 2 and 3.
- **Must wait** for 1k5ntzu0v9x: tasks 4 and 5. It changes `WriteSwitched`, the split and the share cleaning.
- **The two cards planned beside this one:** no dependency in either direction. They can be built at the same time. Combine in this order: 1k5ntzu0vgd (it changes the reader), then 1k5ntzu0vgc (it changes the switch), then this card, which only adds to them.

Shared files:

| File | Also changed by | What this card does there |
|---|---|---|
| `desktop/handoff.go` | v99, v9x | two early branches, one new field |
| `chatupload/window_wsl.go` | v99 | one new field; the rest is a new file |
| `chatupload/switch.go` | v9x, probably vgc | one new `case` and the usage text |
| `chatupload/command/wsl.go` | perhaps vgc | the script takes `import` as it takes `switch` |
| `team-handoff.js` | v99 | text and place |
| `toolconnector/*/switched.go`, `handoff/share.go` | v9x, probably vgc | calls them; moves the share cleaning only if needed |

## Tasks

Each task: failing test first, then the change, then the package's tests, then one commit `fix(1k5ntzu0vge): …`. The prototype `evidence/1k5ntzu0vge/planner/prototype.patch` shows a working version of tasks 1 to 4. It is a reference, not reviewed code. It lacks the final texts, the 1k5ntzu0v9x parts and the system's listed name.

1. **Offer the right tools.** New `chatupload/window_import.go` with the picked system and its tools, with 1k5ntzu0v99's time limits. `HandoffTeamTargets` asks it **before** it touches the Windows tools. Tests of the first two criteria.
2. **The note and the terminal.** Note writer and reader in new `chatupload/import.go`; new `chatupload/limits/open_import.go`; the click in `ImportHandoffTeamChat`. `WSLWindow` gets the settings folder. Test of the third criterion.
3. **The page.** `team-handoff.js` and its tests in `scripts/team-handoff-ui.test.cjs`.
4. **`leorna import`.** The command, the script's one-word change, the shared "download and clean" function. Tests of the fourth and fifth criteria. Add the live twin `TestLiveImportAC4`.
5. **Privacy test,** then try every mutant listed above.
6. **README:** "Share or import a teammate's chat", and the command list.
7. **Gates:** `make check`, `make lint`, `node --test scripts/*.cjs`, and `GOOS=windows` vet (`leorna/references/gates.md`). Stop at `ready-for-review`.

**First step after the build, before review 1: the first live run.** A fresh agent follows the "Real use" line against the live server, with real Claude Code and Codex in scratch homes, the shape twin of Justin's long chat, and one old-style share. It compares the screens, twice for each tool. It writes `evidence/1k5ntzu0vge/live-first/report.md`. A fixer gets the findings before review 1.

**Size:** about 270 lines of code and 750 lines of tests, in about 12 files.

## What was checked, and what was not

- Red on the base: the table above.
- The prototype on `11843e3`: the real script imported a made-up chat into both tools with a stand-in server. Text and order were right, the mode was 600, the folder was right, the tool started, and a second run of the same note was refused. Log: `green-prototype.log`.
- With the prototype, the import, handoff and WSL tests of `desktop` that I ran, all tests of `command` and `limits`, and all 29 page tests of both panels pass.
- **Not run:** anything on Windows, a real control plane, real Claude Code or Codex, the whole `chatupload` test package, the lint, and the mutants.

## Security and privacy

- The share's id alone opens nothing: the server checks the sign-in and the project each time. It is still kept off command lines, because the window's command stays in the process list as long as the chat is open, and a typed command stays in the shell history.
- The new chat's own id is on the tool's command line (`codex resume <id>`), as for every switch. It is made on this PC and is not the share's id.
- Only the word `import`, a checked random id, a checked system name and the folder (as its own argument) reach the terminal.
- The teammate's text goes from the server into the new chat file and nowhere else. The app's page never receives it.
- Errors never repeat what the server sent.

## Windows and WSL notes

- The window runs as Ubuntu's default user. If only another user there used the tool, it is offered, and the window then says it was not used. 1k5ntzu0v99 has the same limit.
- An Ubuntu folder that is a Windows drive (`\\wsl.localhost\Ubuntu\mnt\c\…`) is imported inside Ubuntu, because that is where it was picked.
- The script must be the new one. The app puts it in place before each import. If that fails, the old script gives the word to the Windows program, which answers "This import belongs in a terminal in Ubuntu." and writes nothing.

## Risks

- A shell profile that changes the folder at start would put the chat in that other folder.
- If the picked folder was deleted meanwhile, Windows closes the window with its own error. "Continue" has the same limit.
- 1k5ntzu0v9x is still being built. If its writer looks different at the end, task 4 follows it; the criteria stay the same.

## Assumptions

- The card has no criteria, so all of them are proposed here.
- "Installed" means used at least once, because the tool's folder must be there to write into. This is 1k5ntzu0v99's rule.
- One hour is enough between the click and a typed command.

## Left out, on purpose

- Offering Ubuntu's tools for a folder on a Windows drive. Such an import stays on Windows, as today.
- Moving Windows imports to the same window.
- An imported chat follows the normal upload rules of its folder, as on Windows today. This card does not change that.

## Done means

- Criteria 1 to 6 pass on one reviewed head and fail on the base, each with a picture. The seventh is run with Justin's OK, or named as owed.
- The first live run is done and its findings are fixed or listed.
- `ac-check.sh` says `READY FOR THE USER` or better, and the gates are green. No push, no PR and no ClickUp post without Justin's word.
