# "Continue my chat" and "Share with teammates" find Ubuntu (WSL) chats on Windows

Card 1k5ntzu0v99 · bug · Sprint 13 · Full pipeline · repo `leorna-client` only · size **M**
Planned 2026-12-21 on `bacd80cc82b8d5034770bae58b9d228e05a2add4`. The batch branch `feat/1k5ntzu0jhu-ctxsw-batch1` was at `5b3e71a` when this was saved; the commits between change test files only.

## Questions for Justin

**Q1. What should "Continue" do for a chat that lives in Ubuntu?**
- ⭐ **A. Open an Ubuntu window that continues the chat there.** One click. The window runs the `leorna switch` command you already have, for exactly that chat, and then Codex or Claude Code starts in the same window. If the chat was never allowed to upload, that window asks you first.
- B. Do the work inside the app and show a command to copy. You paste it into Ubuntu yourself. The app would upload the chat without that question, and the new file inside Ubuntu would not get its private file mode. It is also more code.

**Q2. "Import" (a teammate's chat into your own tool) has the same gap for an Ubuntu folder. Fix it here?**
- ⭐ **No, as its own card.** It has to write a new chat into Ubuntu and start the tool there. That is a different job from finding chats, about the same size as this one. Import stays exactly as it is.
- Yes, in this card. The card then becomes about twice as big and is ready later.

"Go" takes both ⭐ answers and the criteria below.

## Playback

You pick your Leorna folder, which is inside Ubuntu. "What uploads" shows the chats, but "Continue my chat" and "Share with teammates" say no chats were found. They must find those chats too. Continuing one must open it in Ubuntu, not in Windows.

## Root cause (proven)

There are two separate breaks. Fixing only one would still list nothing.

1. **The two pages look only in the Windows home folder.** `toolconnector/available/registry.go:80-86` builds the list of tools from the Windows user's home. Ubuntu's homes are never read. `desktop/bridge.go` gives this list to the page, and `desktop/handoff.go:125-159` lists from it. "What uploads" works because it uses another list, which adds every running WSL system (`chatupload/sources/default.go:11-22`, `chatupload/sources/sources.go:119-158`).
2. **The folder has two names.** Windows says `\\wsl.localhost\Ubuntu\home\you\Leorna`. The chat in Ubuntu recorded `/home/you/Leorna`. `toolconnector/internal/chat/chat.go:40` compares the two as text, so they are never equal. Claude Code's folder name differs too (`toolconnector/claudecode/chats.go:102-148`): `--wsl-localhost-Ubuntu-home-…` against `-home-…`.

Receipt (scratch test on `bacd80c`, one chat in a stand-in WSL home):

~~~~text
linux: What uploads' sources find 1 chat; Continue's registry lists 0
control, same chat in this user's own home: Continue lists 1
Claude folder names: picked "--wsl-localhost-Ubuntu-home-dev-app", recorded "-home-dev-app"
~~~~

On this PC (counted only, no text read): the Leorna folder has 3 Claude Code chats and 6 main Codex chat files in Ubuntu, plus 28 Codex helper threads that must stay out. The card says "What uploads" shows 3 Codex chats. I did not find out why that is 3 and not 6; the live check compares the two lists.

## Design

**Find.** Today's list of Windows chats stays as it is. On Windows only, the app adds the chats inside running WSL systems.

| You pick | What is listed |
|---|---|
| `\\wsl.localhost\Ubuntu\…` or `\\wsl$\Ubuntu\…` | that folder's chats in Ubuntu, plus Windows chats started in that same folder |
| a Windows folder, `C:\work\app` | the Windows chats, plus chats any running WSL system recorded as `/mnt/c/work/app` |
| a folder in a system that is not running | nothing; the page says so, and the system is not started |
| two systems with the same Linux path | only the picked system's chats |

- Each WSL chat shows its place, in the words "What uploads" uses: `Codex (WSL: Ubuntu) — Add caching (time)`.
- Same limits as today: the newest 20 chats for each tool, no helper threads, no chats without a message.
- The tool to continue in is offered only if it has been used in the same Ubuntu home.
- Files are read directly. No sign-in and no server is needed to list.
- One new file does this, `chatupload/window_wsl.go`. A single function, `folderKey`, gives a folder one name however it is written.
- A chat id gets the system's name behind it: `codex:<id>@Ubuntu`. One function, `splitChatID`, reads ids everywhere, the private check included. The app looks the chat up again on every click and never trusts the id for a place.

**Continue (Q1 A).** Check private → find the chat again → make sure the `leorna` command is in that system → open one terminal there running `leorna switch codex --chat <id>`. This is the route the usage-limit offer already uses (`chatupload/limits/start.go`, `limits/console.go`), without `--from-offer`, whose usage-limit sentence would be wrong here.

| | ⭐ A. open the switch in Ubuntu | B. the app writes into Ubuntu |
|---|---|---|
| Upload choice | the switch asks if the chat is not allowed yet | not asked, as on Windows today |
| Private mark | refused by the app, and again by the switch | refused by the app |
| New file in Ubuntu | made private (mode 600) by the script | written through the Windows share, default mode |
| Marked as a copy | yes | no |
| Page text | "A terminal window opened in Ubuntu. …" | a command to copy |

**Share.** Check private → find the chat again → read the whole file (32 MiB at most, as today) → today's share code. The warning and the approve button do not change.

**The one-list idea in the design review (proposal 3):** nothing of it is built here, but its "Continue in Codex" button can call this same route.

**Control plane:** no change. The app sends the same requests as today; it only reads more folders on this PC.

### Exact page texts

- Not running, or `wsl.exe` did not answer: `Leorna cannot list the chats inside Ubuntu: this WSL system is not running or did not answer. Open a terminal in Ubuntu, then click Refresh chats.`
- Terminal opened, heading `Continue in the new window`: `A terminal window opened in Ubuntu. Codex starts there with this chat. If Leorna asks you something first, answer in that window.`
- No terminal, heading `Continue in a terminal`: `Leorna could not open a terminal. Type this in a terminal in Ubuntu:` and the command with its Copy button.
- Nothing found stays: `No Claude Code or Codex chats were found in this folder.`

## Acceptance criteria (all proposed; the card has none)

- AC1 (proposed): Given a folder inside a running WSL system, picked as `\\wsl.localhost\…` or `\\wsl$\…`, when the chats are listed, then the list is exactly that folder's Claude Code and Codex chats in that system plus this computer's own chats of that folder, newest first, each WSL chat with its place, title, time and the other tool as target. Chats of another folder, of another system, with no message, and helper threads are not listed; a target tool never used in that system is not offered; at most 20 chats per tool. Listing sends nothing and changes no file.
  - Test: `TestAC1AFolderInsideWSLListsThatSystemsChats` (`desktop/wsl_chats_ac_test.go`)
  - Verification: compares the whole list, every request and every file before and after.
  - Live check (agent): covered by the live run of the last criterion.
- AC2 (proposed): Given a folder on a Windows drive, then the list holds the Windows chats and the chats any running WSL system recorded under `/mnt/<drive>/…` for that folder, whatever the letter case; another drive or a Linux folder with the same name is not listed. When WSL is missing or does not answer, the Windows chats are still listed.
  - Test: `TestAC2AWindowsFolderListsWindowsAndWSLChats` (`desktop/wsl_chats_ac_test.go`)
  - Verification: compares the whole list with two systems, then with a failing WSL list.
  - Live check (agent): covered by the live run of the last criterion.
- AC3 (proposed): Given a folder inside a WSL system that is not running, or when `wsl.exe` does not answer, then the list, Continue and Share each say the exact "not running" sentence above, nothing of that system is opened (so it is not started), no terminal opens and nothing is sent. Once the system runs, the next listing shows the chats and the sentence goes away.
  - Test: `TestAC3AStoppedWSLSystemIsSaidAndNeverStarted` (`desktop/wsl_chats_ac_test.go`)
  - Verification: counts opened systems, local reads, terminals and requests; also runs the page test "a sentence about a stopped WSL system goes away once the chats can be listed again".
  - Live check (agent): not run live, because it would stop Justin's own Ubuntu.
- AC4 (proposed): Given a chat inside a WSL system, when Continue is clicked, for Claude Code to Codex and for Codex to Claude Code, then exactly one terminal opens in that chat's system and folder with `leorna switch <tool> --chat <that id>`, after the `leorna` command was put in place there. The page shows the exact text above and never "Handoff complete." When no terminal can open, the page shows the command to type. The app itself sends nothing and changes no file. An id that was never listed opens nothing.
  - Test: `TestAC4ContinueOpensATerminalInsideTheChatsWSLSystem` (`desktop/wsl_chats_ac_test.go`)
  - Verification: the same chat exists in two systems and the second is chosen; also runs the two page tests about a chat inside WSL.
  - Live check (agent): covered by the live run of the last criterion.
- AC5 (proposed): Given the words Continue gives to the terminal, when the real `leorna` script runs them inside the WSL system for a chat that was never allowed to upload, then it asks first, sends that chat (not the newer one in the same folder), writes one Codex chat in that system's home with mode 600 and all messages, and starts Codex on it in that folder. The Claude Code chat's files stay as they were.
  - Test: `TestAC5TheTerminalOfContinueSwitchesThatChatInsideWSL` (`chatupload/window_wsl_ac_test.go`, needs the `LEORNA_E2E_*` servers)
  - Verification: real script, real control plane, stand-in Codex; reads the server's messages and the new file. The other direction is covered by the switch's own tests.
  - Live check (agent): the same body against Justin's own live server, as `TestLiveWindowAC5` (address from `evidence/1k5ntzu0b0k/live/server.env`).
- AC6 (proposed): Given a Claude Code or a Codex chat inside a WSL system, when it is shared, then the teammates' copy has that chat's title and all its messages in order, also past the first 1 MiB, and only that chat. No terminal opens and no file changes.
  - Test: `TestAC6ShareSendsAChatInsideWSL` (`desktop/wsl_chats_ac_test.go`)
  - Verification: compares every uploaded message, for each tool.
  - Live check (agent): covered by the live run of the last criterion.
- AC7 (proposed): Given a chat inside WSL that is marked private, Continue and Share both answer `This chat is private. Allow it in Chats > What uploads first.`; when the mark cannot be read, both answer `Leorna could not check whether this chat is private. Try again.` In both cases no terminal opens and nothing is sent. A chat beside it that is not private still continues and shares.
  - Test: `TestAC7APrivateChatInsideWSLIsNeverSent` (`desktop/wsl_chats_ac_test.go`)
  - Verification: uses the app's own chat view and database, for each tool.
  - Live check (agent): covered by the live run of the last criterion.
- AC8 (proposed) (live): Given the real Leorna app on Windows with the Leorna folder in Ubuntu picked, then "Continue my chat" and "Share with teammates" list every chat "What uploads" shows for that folder in Ubuntu (the newest 20 per tool); Continue on a test chat opens an Ubuntu window where the other tool starts with that chat; Share shares a test chat; a private test chat is refused by both.
  - Test: agent-run steps in the real app, with one screenshot per clause.
  - Verification: compare the two lists by count and id, never by chat text.
  - Live check (agent): an agent runs it **only with Justin's OK for that run**, with the app closed by Justin, a backup before and a restore after (the app writes to the registry, PATH and `~/.local/bin/leorna` at every start). It uses test chats made for it, never Justin's own.

## Tasks, in build order

Start on the batch's final accepted head, on branch `feat/1k5ntzu0v99-wsl-continue-chat`. Never merge or bring in `main`. The appendix holds a working prototype as a patch: use it as the reference, but build test first, one criterion at a time.

1. **Small openings in existing code**, with no behaviour change: `sources.go` gets `WSLOptions.Homes(distro)`, taken out of the `WSLSources` loop; `main.go`'s `wslShare` also captures the system's name; new `limits/open_switch.go` with `OpenSwitch`. The existing tests of these packages stay green.
2. **Listing:** write the tests for the first three criteria and see them fail, then add `chatupload/window_wsl.go`, `splitChatID`, the `place` field, and the wiring in `desktop/bridge.go`. In `HandoffChats` the WSL list comes **first**: the Windows list resolves the picked folder, and that alone would start a stopped system.
3. **Private check:** its test first, then `refusePrivate` in `desktop/chats.go` reads ids with `splitChatID`. Do this before Continue and Share.
4. **Continue:** its test and the page tests first, then `continueInWSL`, the `started` field, and `handoff.js`.
5. **Share:** its test first, then `ReadChat` and the split of `ShareHandoffChat` into `localChat`.
6. **The end-to-end test** of the terminal's words, plus its live twin.
7. **README:** the "Context handoff" section says what is listed for WSL folders and that a WSL chat continues in its own terminal.
8. **Mutants, gates, evidence.** Gates: `make check`, `make lint`, `node --test scripts/*.cjs`, and `GOOS=windows` vet with the no-cgo SQLite stub (`leorna/references/gates.md`).

### Breaks each test must catch

All of these were tried on the prototype, and the named test failed each time.

| Test of | Deliberate break |
|---|---|
| criterion 1 | only `wsl.localhost` understood; all running systems read; recorded folder not compared; empty chats listed; limit 19 or 2000; target always offered; markup used as title; place missing; list not sorted |
| criterion 2 | drive letter case compared; `/mnt/d` treated as `C:`; `/mnt/c` not understood; a failing WSL list becomes an error |
| criterion 3 | the stopped system's homes read; Windows list read first; page keeps the old sentence |
| criterion 4 | wrong system in the terminal; system ignored when finding the chat; command not put in place; picked folder used instead of the recorded one; "Handoff complete." shown; command missing; `--from-offer` kept |
| criterion 6 | only the first 1 MiB sent |
| criterion 7 | the private check looks up the id with `@Ubuntu` still on it, so a private chat counts as not private |

Two breaks change nothing a user can see, so no test catches them: leaving the system out of `folderKey` (the systems are already narrowed before it), and skipping the early Codex folder check (a later check repeats it; the early one is only for speed). The breaks for criterion 5 were not tried: remove the script's `chmod 600`, drop `--chat`, and start in another folder.

## What was checked, and what was not

- The prototype passes the tests for criteria 1, 2, 3, 4, 6 and 7, the older `desktop`, `handoff` and `chatupload` tests, and all page tests. The linter reports no issues. It builds for Windows with the SQLite stub.
- On the old code the new Go tests do not build (the new code is missing) and the three new page tests fail.
- The end-to-end test compiles but was **not run**: it needs the test servers.
- Nothing was run on Windows itself. Speed and the real WSL share are only proven by the live run.

## Security and privacy

- The app reads chat files in the user's own WSL homes, which the upload helper already reads. Nothing new leaves the PC.
- The private check runs before anything else on both buttons, and refuses when it cannot be sure.
- Only known words, a checked chat id and a checked system name reach the terminal's command line (`limits/console.go` checks them again). The folder goes as its own argument.
- No log or error holds chat text.

## Windows and WSL notes

- Opening a file through the WSL share costs about 9 ms. With about 190 Codex files, the first listing takes about 2 seconds by that figure. The app remembers each file's folder, so later listings read much less.
- Drives are expected under `/mnt`, WSL's default.
- The terminal runs as the system's default user. Chats of another user in that system are listed, but the switch will not find them. The usage-limit offer has the same limit.
- Special `CLAUDE_CONFIG_DIR` or `CODEX_HOME` settings inside WSL are not seen, the same as in "What uploads".
- Docker's own WSL systems are skipped.

## Shared files and merge risk

The batch and this fix both touch `chatupload/main.go`, `chatupload/sources/sources.go`, `desktop/handoff.go`, `desktop/chats.go`, `desktop/bridge.go` and `handoff.js`. The build starts on the batch's finished head, so the risk is low. If a later batch fix touches one of these files, bring that fix in and rerun this story's tests.

## Risks

- A system started a moment ago by the folder picker may not have the `leorna` command yet. The app puts it there first; if that fails, the terminal shows the error and waits for Enter.
- If Windows opens the window but the switch then fails, the page has already said a window opened. The reason is in that window.
- A linked folder (symlink) inside Ubuntu is found only under the name the tool recorded.

## Assumptions

- The card has no criteria, so all of them are proposed here.
- Windows chats keep today's Continue: upload, write, copy the command.
- A chat started by a Windows tool inside a `\\wsl.localhost` folder counts as a Windows chat and continues on Windows.
- When WSL does not answer and a Windows folder is picked, the page does not mention WSL.

## Follow-ups (not built)

- Import into a WSL folder (Q2). Today `HandoffTeamTargets` and `ImportHandoffTeamChat` (`desktop/handoff.go:422-485`) use the same Windows-only list: they offer only Windows tools and write into the Windows home, or say no tool is installed. This is read from the code, not run.
- One chat list for upload, continue and share (design review, proposal 3).

## Done means

The agent-run criteria are accepted by the verifier and the blind auditor on one reviewed head, `ac-check.sh` says `READY FOR THE USER` or better, the gates are green, and the live criterion is run with Justin's OK or named as owed. Nothing is pushed, merged or posted unless Justin says so.

## Appendix: the prototype as a patch

Made against `bacd80c`. From the repo root: `git apply -p2 <file>`. It is a reference, not reviewed code.

~~~~diff
diff --git a/proto/chatupload/limits/open_switch.go b/proto/chatupload/limits/open_switch.go
new file mode 100644
index 0000000..c667a80
--- /dev/null
+++ b/proto/chatupload/limits/open_switch.go
@@ -0,0 +1,21 @@
+package limits
+
+import "context"
+
+// OpenSwitch opens one terminal window that runs `leorna switch` for a chat
+// the app's window names (story 1k5ntzu0v99): the terminal an accepted offer
+// opens, without an offer and without --from-offer, whose line about a usage
+// limit would be wrong here. offer holds the chat's place, id and folder;
+// nothing is kept in the offer file. command is the line to type when no
+// terminal opened.
+func OpenSwitch(ctx context.Context, offer Offer, start Starter) (command string, err error) {
+	words, err := Words(offer)
+	if err != nil {
+		return "", err
+	}
+	command = TypeCommand(offer)
+	if start == nil {
+		return command, ErrTypeIt
+	}
+	return command, start(ctx, offer, words[:4])
+}
diff --git a/src/chatupload/main.go b/proto/chatupload/main.go
index 16d9d95..47813c7 100644
--- a/src/chatupload/main.go
+++ b/proto/chatupload/main.go
@@ -403,7 +403,9 @@ func sessionID(tool tc.ToolID, typed string) (string, error) {
 	return id, nil
 }
 
-var wslShare = regexp.MustCompile(`(?i)^[\\/]{2}(?:wsl\.localhost|wsl\$)[\\/][^\\/]+(.*)$`)
+// wslShare is a folder reached through Windows' WSL file share: the system's
+// name and the rest of the path.
+var wslShare = regexp.MustCompile(`(?i)^[\\/]{2}(?:wsl\.localhost|wsl\$)[\\/]([^\\/]+)(.*)$`)
 
 // commandFolder is the folder the folder command names, in the form the
 // tools write a chat's working folder: a Linux path (/home/me/project) stays
@@ -413,7 +415,7 @@ var wslShare = regexp.MustCompile(`(?i)^[\\/]{2}(?:wsl\.localhost|wsl\$)[\\/][^\
 // folder (review R1-1).
 func commandFolder(typed string) (string, error) {
 	if match := wslShare.FindStringSubmatch(typed); match != nil {
-		return path.Clean("/" + strings.ReplaceAll(match[1], `\`, "/")), nil
+		return path.Clean("/" + strings.ReplaceAll(match[2], `\`, "/")), nil
 	}
 	switch {
 	case strings.HasPrefix(typed, "/"):
diff --git a/src/chatupload/sources/sources.go b/proto/chatupload/sources/sources.go
index 0508d73..1d35e1c 100644
--- a/src/chatupload/sources/sources.go
+++ b/proto/chatupload/sources/sources.go
@@ -129,32 +129,40 @@ func WSLSources(ctx context.Context, options WSLOptions) ([]Source, error) {
 	}
 	var result []Source
 	for _, distro := range DecodeDistroList(raw) {
-		var homes []string
-		if options.HomesRoots != nil {
-			for _, root := range options.HomesRoots(distro) {
-				entries, err := os.ReadDir(root)
-				if err != nil {
-					continue
-				}
-				for _, entry := range entries {
-					if entry.IsDir() {
-						homes = append(homes, filepath.Join(root, entry.Name()))
-					}
+		result = append(result, options.Homes(distro)...)
+	}
+	return result, nil
+}
+
+// Homes lists the tool homes inside one WSL system. Reading them starts a
+// system that is stopped, so the caller asks List first.
+func (options WSLOptions) Homes(distro string) []Source {
+	var homes []string
+	if options.HomesRoots != nil {
+		for _, root := range options.HomesRoots(distro) {
+			entries, err := os.ReadDir(root)
+			if err != nil {
+				continue
+			}
+			for _, entry := range entries {
+				if entry.IsDir() {
+					homes = append(homes, filepath.Join(root, entry.Name()))
 				}
 			}
 		}
-		if options.DirectHomes != nil {
-			homes = append(homes, options.DirectHomes(distro)...)
-		}
-		for _, home := range homes {
-			claude, codexHome := filepath.Join(home, ".claude"), filepath.Join(home, ".codex")
-			if !isDir(claude) && !isDir(codexHome) {
-				continue
-			}
-			result = append(result, Source{Label: "wsl:" + distro, ClaudeHome: claude, CodexHome: codexHome})
+	}
+	if options.DirectHomes != nil {
+		homes = append(homes, options.DirectHomes(distro)...)
+	}
+	var result []Source
+	for _, home := range homes {
+		claude, codexHome := filepath.Join(home, ".claude"), filepath.Join(home, ".codex")
+		if !isDir(claude) && !isDir(codexHome) {
+			continue
 		}
+		result = append(result, Source{Label: "wsl:" + distro, ClaudeHome: claude, CodexHome: codexHome})
 	}
-	return result, nil
+	return result
 }
 
 func isDir(path string) bool {
diff --git a/proto/chatupload/window_wsl.go b/proto/chatupload/window_wsl.go
new file mode 100644
index 0000000..bb0e003
--- /dev/null
+++ b/proto/chatupload/window_wsl.go
@@ -0,0 +1,310 @@
+package chatupload
+
+import (
+	"context"
+	"errors"
+	"os"
+	"path"
+	"path/filepath"
+	"regexp"
+	"sort"
+	"strings"
+	"sync"
+	"time"
+
+	"github.com/LeornaAI/leorna-client/chatupload/command"
+	"github.com/LeornaAI/leorna-client/chatupload/limits"
+	"github.com/LeornaAI/leorna-client/chatupload/sources"
+	tc "github.com/LeornaAI/leorna-client/toolconnector"
+	"github.com/LeornaAI/leorna-client/toolconnector/claudecode"
+	"github.com/LeornaAI/leorna-client/toolconnector/codex"
+)
+
+const (
+	windowListMax  = 20       // chats listed for one tool in one home, as the connectors list
+	windowChatMax  = 32 << 20 // the largest chat Share reads, as the connectors read
+	windowTitleMax = 80
+)
+
+// WSLWindow finds, for the window's "Continue my chat" and "Share with
+// teammates", the chats inside running WSL systems that belong to a folder
+// picked on Windows (story 1k5ntzu0v99). It reads files only: no sign-in, no
+// server, no chats.db. It opens nothing of a system that is not running, so
+// it never starts one.
+type WSLWindow struct {
+	Options sources.WSLOptions
+	Command CommandInstaller // puts the leorna command into a WSL system; may be nil
+	Start   limits.Starter   // opens the terminal window; nil opens none
+
+	heads sync.Map // a Codex file's path to its rolloutHead: a rollout's first line never changes
+}
+
+type rolloutHead struct{ id, folder string }
+
+// WSLChat is one chat inside a WSL system.
+type WSLChat struct {
+	Tool      tc.ToolID
+	SessionID string
+	Distro    string
+	Folder    string // as the tool recorded it: a Linux folder
+	Title     string // "" when its first message has none
+	UpdatedAt time.Time
+	Targets   []tc.ToolID // the other tool, when it was used in the same home
+
+	file sources.ChatFile
+}
+
+// WSLOpened is what Continue did.
+type WSLOpened struct {
+	Started  bool
+	Sentence string
+	Command  string // the line to type, when no terminal opened
+}
+
+// NewWSLWindow is the real one; nil outside Windows.
+func NewWSLWindow() *WSLWindow {
+	wsl, ok := sources.DefaultWSLOptions()
+	if !ok {
+		return nil
+	}
+	window := &WSLWindow{Options: wsl, Start: limits.DefaultStarter()}
+	if options, err := DefaultOptions(); err == nil {
+		window.Command = options.Command
+	}
+	return window
+}
+
+var (
+	errWSLChatGone  = uiSentence("That chat is no longer in this folder. Click Refresh chats.")
+	errWSLTooLarge  = uiSentence("This chat is larger than 32 MiB, so it cannot be shared.")
+	errWSLUnread    = uiSentence("Leorna could not read this chat. Try again.")
+	errWSLSameTool  = uiSentence("Choose the other tool to continue this chat in.")
+	wslDriveMount   = regexp.MustCompile(`^/mnt/([a-z])(/.*)?$`)
+	windowsDriveSet = regexp.MustCompile(`^([A-Za-z]):(.*)$`)
+)
+
+// errWSLClosed: the picked folder's system is not in the list of running
+// ones (stopped, or wsl.exe did not answer).
+func errWSLClosed(distro string) error {
+	return uiSentence("Leorna cannot list the chats inside " + distro + ": this WSL system is not running or did not answer. Open a terminal in " + distro + ", then click Refresh chats.")
+}
+
+// folderKey names one folder in one way, however Windows or a WSL system
+// writes it: a folder on a Windows drive is the same from Windows and from
+// every system (/mnt/c/...), in any letter case; a folder inside a system is
+// that system's own, reached there or through the WSL share. distro is the
+// system folder was recorded in, "" for Windows. "" is no such folder.
+func folderKey(distro, folder string) string {
+	if match := wslShare.FindStringSubmatch(folder); match != nil {
+		return folderKey(match[1], linuxFolder(folder))
+	}
+	if windowsDrive.MatchString(folder) {
+		return "drive|" + folderMatch(folder)
+	}
+	if distro == "" || !strings.HasPrefix(folder, "/") {
+		return ""
+	}
+	folder = path.Clean(folder)
+	if match := wslDriveMount.FindStringSubmatch(folder); match != nil {
+		return folderKey("", match[1]+":"+match[2]+"/")
+	}
+	return "wsl|" + strings.ToLower(distro) + "|" + folder
+}
+
+// linuxFolder is picked as a tool inside WSL records it.
+func linuxFolder(picked string) string {
+	if match := wslShare.FindStringSubmatch(picked); match != nil {
+		return path.Clean("/" + strings.ReplaceAll(match[2], `\`, "/"))
+	}
+	if match := windowsDriveSet.FindStringSubmatch(picked); match != nil {
+		return path.Clean("/mnt/" + strings.ToLower(match[1]) + "/" + strings.ReplaceAll(match[2], `\`, "/"))
+	}
+	return ""
+}
+
+// Chats lists the chats that tools inside running WSL systems started in
+// picked, newest first. A folder inside a system that is not running is an
+// error that says so; nothing of that system is opened.
+func (w *WSLWindow) Chats(ctx context.Context, picked string) ([]WSLChat, error) {
+	if w == nil || w.Options.List == nil {
+		return nil, nil
+	}
+	want := folderKey("", picked)
+	share := wslShare.FindStringSubmatch(picked)
+	if want == "" {
+		return nil, nil
+	}
+	raw, err := w.Options.List(ctx)
+	if err != nil && share == nil {
+		return nil, ctx.Err() // no WSL here, or it does not answer: the Windows chats stay listed
+	}
+	var systems []string
+	if err == nil {
+		systems = sources.DecodeDistroList(raw)
+	}
+	if share != nil {
+		var picked []string
+		for _, name := range systems {
+			if strings.EqualFold(name, share[1]) {
+				picked = append(picked, name)
+			}
+		}
+		if len(picked) == 0 {
+			return nil, errWSLClosed(share[1])
+		}
+		if strings.HasPrefix(want, "wsl|") {
+			systems = picked
+		}
+	}
+	var chats []WSLChat
+	for _, distro := range systems {
+		if !command.DistroName.MatchString(distro) {
+			continue
+		}
+		for _, home := range w.Options.Homes(distro) {
+			found, err := w.homeChats(ctx, home, distro, want, claudecode.ProjectFolderName(linuxFolder(picked)))
+			if err != nil {
+				return nil, err
+			}
+			chats = append(chats, found...)
+		}
+	}
+	sort.SliceStable(chats, func(i, j int) bool { return chats[i].UpdatedAt.After(chats[j].UpdatedAt) })
+	return chats, nil
+}
+
+func (w *WSLWindow) homeChats(ctx context.Context, home sources.Source, distro, want, claudeFolder string) ([]WSLChat, error) {
+	files, err := sources.Files(ctx, []sources.Source{home})
+	if err != nil {
+		return nil, err
+	}
+	sort.SliceStable(files, func(i, j int) bool { return files[i].UpdatedAt.After(files[j].UpdatedAt) })
+	listed := map[tc.ToolID]int{}
+	var chats []WSLChat
+	for _, file := range files {
+		if err := ctx.Err(); err != nil {
+			return nil, err
+		}
+		if listed[file.Tool] == windowListMax {
+			continue
+		}
+		if file.Tool == claudecode.ID && !strings.EqualFold(filepath.Base(filepath.Dir(file.Path)), claudeFolder) {
+			continue // Claude Code keeps a folder's chats under its folder name
+		}
+		if file.Tool == codex.ID {
+			start, ok := w.rolloutHead(ctx, file)
+			if !ok || folderKey(distro, start.folder) != want {
+				continue
+			}
+		}
+		read, err := readTail(ctx, file.Tool, file.Path, "", headBytes)
+		if err != nil || read.sessionID == "" || folderKey(distro, read.cwd) != want || len(read.events) == 0 && read.read < headBytes {
+			continue // unreadable, another folder with the same folder name, or no message yet
+		}
+		file.SessionID = read.sessionID
+		chat := WSLChat{Tool: file.Tool, SessionID: read.sessionID, Distro: distro, Folder: read.cwd, Title: windowTitle(read.events), UpdatedAt: file.UpdatedAt, file: file}
+		other, folder := codex.ID, home.CodexHome
+		if file.Tool == codex.ID {
+			other, folder = claudecode.ID, home.ClaudeHome
+		}
+		if info, err := os.Stat(folder); err == nil && info.IsDir() {
+			chat.Targets = []tc.ToolID{other}
+		}
+		chats = append(chats, chat)
+		listed[file.Tool]++
+	}
+	return chats, nil
+}
+
+// rolloutHead is a Codex file's id and folder, read once per program run:
+// through the WSL share one open costs about 9 ms, and the page lists again
+// each time the window gets the focus.
+func (w *WSLWindow) rolloutHead(ctx context.Context, file sources.ChatFile) (rolloutHead, bool) {
+	if known, ok := w.heads.Load(file.Path); ok {
+		return known.(rolloutHead), true
+	}
+	read, ok := head(ctx, file)
+	if !ok {
+		return rolloutHead{}, false
+	}
+	start := rolloutHead{id: read.sessionID, folder: read.cwd}
+	w.heads.Store(file.Path, start)
+	return start, true
+}
+
+// windowTitle is the first user message that is not markup a tool added.
+func windowTitle(events []tc.SessionEvent) string {
+	for _, event := range events {
+		text := strings.TrimSpace(event.Text)
+		if event.Role != "user" || text == "" || strings.HasPrefix(text, "<") {
+			continue
+		}
+		line, _, _ := strings.Cut(text, "\n")
+		line = strings.Join(strings.Fields(line), " ")
+		if runes := []rune(line); len(runes) > windowTitleMax {
+			return string(runes[:windowTitleMax-1]) + "…"
+		}
+		return line
+	}
+	return ""
+}
+
+// chat finds one listed chat again: the window's word is never taken for
+// where a chat is.
+func (w *WSLWindow) chat(ctx context.Context, picked string, tool tc.ToolID, sessionID, distro string) (WSLChat, error) {
+	chats, err := w.Chats(ctx, picked)
+	if err != nil {
+		return WSLChat{}, err
+	}
+	for _, chat := range chats {
+		if chat.Tool == tool && chat.SessionID == sessionID && chat.Distro == distro {
+			return chat, nil
+		}
+	}
+	return WSLChat{}, errWSLChatGone
+}
+
+// Continue opens one terminal window inside the chat's WSL system that runs
+// `leorna switch` for it. The window itself sends and writes nothing: the
+// switch does, after its own questions.
+func (w *WSLWindow) Continue(ctx context.Context, picked string, tool tc.ToolID, sessionID, distro string, to tc.ToolID) (WSLOpened, error) {
+	chat, err := w.chat(ctx, picked, tool, sessionID, distro)
+	if err != nil {
+		return WSLOpened{}, err
+	}
+	if len(chat.Targets) != 1 || chat.Targets[0] != to {
+		return WSLOpened{}, errWSLSameTool
+	}
+	if w.Command != nil {
+		// A system that started after the app may not have the command yet.
+		// A failure is not the end: an earlier copy may be there.
+		_ = w.Command.InstallWSL(ctx, distro)
+	}
+	line, err := limits.OpenSwitch(ctx, limits.Offer{Tool: chat.Tool, To: to, Place: "wsl:" + distro, Session: chat.SessionID, Folder: chat.Folder}, w.Start)
+	if line == "" {
+		return WSLOpened{}, errWSLChatGone
+	}
+	if err != nil {
+		return WSLOpened{Sentence: "Leorna could not open a terminal. Type this in a terminal in " + distro + ":", Command: line}, nil
+	}
+	return WSLOpened{Started: true, Sentence: "A terminal window opened in " + distro + ". " + toolTitles[to] + " starts there with this chat. If Leorna asks you something first, answer in that window."}, nil
+}
+
+// ReadChat is a listed chat with all its messages, for Share.
+func (w *WSLWindow) ReadChat(ctx context.Context, picked string, tool tc.ToolID, sessionID, distro string) (WSLChat, []tc.SessionEvent, error) {
+	chat, err := w.chat(ctx, picked, tool, sessionID, distro)
+	if err != nil {
+		return WSLChat{}, nil, err
+	}
+	if chat.file.Size > windowChatMax {
+		return WSLChat{}, nil, errWSLTooLarge
+	}
+	read, err := readTail(ctx, tool, chat.file.Path, "", windowChatMax)
+	if err != nil {
+		if errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
+			return WSLChat{}, nil, err
+		}
+		return WSLChat{}, nil, errWSLUnread
+	}
+	return chat, read.events, nil
+}
diff --git a/proto/chatupload/window_wsl_ac_test.go b/proto/chatupload/window_wsl_ac_test.go
new file mode 100644
index 0000000..f184a9d
--- /dev/null
+++ b/proto/chatupload/window_wsl_ac_test.go
@@ -0,0 +1,64 @@
+package chatupload
+
+import (
+	"context"
+	"os"
+	"path/filepath"
+	"regexp"
+	"slices"
+	"strings"
+	"testing"
+	"time"
+
+	"github.com/LeornaAI/leorna-client/chatupload/limits"
+	"github.com/LeornaAI/leorna-client/chatupload/sources"
+	"github.com/LeornaAI/leorna-client/toolconnector/codex"
+)
+
+// Plan AC5: the words the window's Continue gives to the terminal, run by
+// the real script inside the WSL system, end in the other tool there.
+func TestAC5TheTerminalOfContinueSwitchesThatChatInsideWSL(t *testing.T) {
+	h := newE2E(t)
+	w := newWSLEnv(t, h)
+	reader := h.client(h.signIn(newMemoryVault()))
+	folder := w.folder("my app")
+	id, words := claudeID(t), texts("AC5 from the window", 3)
+	w.homes.realClaudeChat(id, folder).add(time.Now().Add(-2*time.Minute), words...)
+	w.homes.realClaudeChat(claudeID(t), folder).add(time.Now().Add(-time.Minute), "a newer chat of the same folder")
+	claudeBefore, codexBefore := files(t, w.homes.claude), files(t, w.homes.codex)
+	var line []string
+	window := &WSLWindow{
+		Options: sources.WSLOptions{
+			List:       func(context.Context) ([]byte, error) { return []byte("Ubuntu-Test\n"), nil },
+			HomesRoots: func(string) []string { return []string{filepath.Dir(w.home)} },
+		},
+		Start: func(_ context.Context, _ limits.Offer, words []string) error { line = slices.Clone(words); return nil },
+	}
+	opened, err := window.Continue(context.Background(), `\\wsl.localhost\Ubuntu-Test`+strings.ReplaceAll(folder, "/", `\`), "claude-code", id, "Ubuntu-Test", codex.ID)
+	if err != nil || !opened.Started {
+		t.Fatalf("Continue: %+v, %v", opened, err)
+	}
+	if status, _, _ := h.stored(reader, id); status != 404 {
+		t.Fatalf("before the terminal's question the server already answers %d for the chat", status)
+	}
+	code, screen, _, _ := w.inWholeTerminal(folder, [][2]string{{"Choose 1, 2 or 3 [3]: ", "1\n"}}, line...)
+	if code != 0 || !strings.Contains(screen, "Leorna has not uploaded this chat.") || strings.Contains(screen, "limit") {
+		t.Fatalf("the terminal ended with %d and showed:\n%s", code, screen)
+	}
+	if status, held, _ := h.stored(reader, id); status != 200 || !slices.Equal(held, words) {
+		t.Fatalf("the server holds %d messages of the chat (status %d)", len(held), status)
+	}
+	written := newFiles(codexBefore, files(t, w.homes.codex))
+	if len(written) != 1 || len(newFiles(claudeBefore, files(t, w.homes.claude))) != 0 {
+		t.Fatalf("files written: %d in the Codex home; the Claude Code home must stay as it was", len(written))
+	}
+	cwd, got := copyTexts(t, codex.ID, written[0])
+	info, _ := os.Stat(written[0])
+	if cwd != folder || !slices.Equal(got, words) || info.Mode().Perm() != 0o600 {
+		t.Fatalf("the Codex chat is in %q with %d messages, mode %v", cwd, len(got), info.Mode().Perm())
+	}
+	started := readStarted(t, w.started)
+	if len(started) != 1 || started[0].name != "codex" || started[0].folder != folder || !regexp.MustCompile(`^resume [0-9a-f-]{36}$`).MatchString(started[0].args) || !strings.Contains(filepath.Base(written[0]), strings.TrimPrefix(started[0].args, "resume ")) {
+		t.Fatalf("tools started: %+v", started)
+	}
+}
diff --git a/src/cmd/leorna-client/frontend/dist/handoff.js b/proto/cmd/leorna-client/frontend/dist/handoff.js
index 13e87a0..e562898 100644
--- a/src/cmd/leorna-client/frontend/dist/handoff.js
+++ b/proto/cmd/leorna-client/frontend/dist/handoff.js
@@ -15,6 +15,7 @@
   let busy = false;
   let setup = {};
   let chats = [];
+  let listFailed = false;
 
   const textError = (error, fallback) => {
     const text = typeof error === 'string' && error.trim() ? error : fallback;
@@ -68,7 +69,7 @@
       option.value = chat.id;
       option.title = chat.title;
       const time = when(chat.updatedAt);
-      option.textContent = chat.toolName + ' — ' + chat.title + (time ? ' (' + time + ')' : '');
+      option.textContent = chat.toolName + (chat.place ? ' (' + chat.place + ')' : '') + ' — ' + chat.title + (time ? ' (' + time + ')' : '');
       return option;
     });
     chatSelect.replaceChildren(placeholder, ...options);
@@ -76,11 +77,12 @@
     if (previous && !chatSelect.value) result.replaceChildren();
   };
 
-  const renderResult = (value) => {
+  const renderResult = (value, chat) => {
     const box = document.createElement('article');
     box.className = 'sync-result';
     const title = document.createElement('h4');
-    title.textContent = 'Ready in ' + value.targetName;
+    title.textContent = !chat.place ? 'Ready in ' + value.targetName
+      : value.started ? 'Continue in the new window' : 'Continue in a terminal';
     const detail = document.createElement('p');
     detail.textContent = value.message;
     box.append(title, detail);
@@ -116,12 +118,14 @@
     }
     try {
       renderChats(await bridge.HandoffChats());
-      if (!quiet || !chats.length) {
+      if (!quiet || !chats.length || listFailed) {
         feedback(chats.length
           ? 'Choose a chat to continue in another tool.'
           : 'No Claude Code or Codex chats were found in this folder.', chats.length ? '' : 'info');
       }
+      listFailed = false;
     } catch (error) {
+      listFailed = true;
       renderChats([]);
       feedback(textError(error, 'Chats could not be listed. Try again.'), 'failed');
     } finally {
@@ -133,10 +137,12 @@
     if (busy || !chat) return;
     setBusy(true);
     result.replaceChildren();
-    feedback('Uploading the chat and handing it to ' + target.name + '…', 'info');
+    feedback(chat.place ? 'Opening a terminal…' : 'Uploading the chat and handing it to ' + target.name + '…', 'info');
     try {
-      renderResult(await bridge.HandOffChat(chat.id, target.id));
-      feedback('Handoff complete.', 'success');
+      renderResult(await bridge.HandOffChat(chat.id, target.id), chat);
+      // A chat inside WSL goes on in its own terminal: nothing is complete yet.
+      if (chat.place) feedback('');
+      else feedback('Handoff complete.', 'success');
     } catch (error) {
       feedback(textError(error, 'The chat could not be handed off. Try again.'), 'failed');
     } finally {
diff --git a/src/desktop/bridge.go b/proto/desktop/bridge.go
index f4c7997..85d71c8 100644
--- a/src/desktop/bridge.go
+++ b/proto/desktop/bridge.go
@@ -12,6 +12,7 @@ import (
 
 	"github.com/LeornaAI/leorna-client/api"
 	"github.com/LeornaAI/leorna-client/application"
+	"github.com/LeornaAI/leorna-client/chatupload"
 	"github.com/LeornaAI/leorna-client/distribution"
 	"github.com/LeornaAI/leorna-client/login"
 	"github.com/LeornaAI/leorna-client/onboarding"
@@ -99,6 +100,7 @@ func New(app *application.Application, resolver onboarding.Resolver) *Bridge {
 				return wailsruntime.OpenDirectoryDialog(ctx, wailsruntime.OpenDialogOptions{Title: "Choose the project folder"})
 			},
 			registry: available.DefaultProjectRegistry,
+			wsl:      chatupload.NewWSLWindow(),
 		},
 	}
 }
diff --git a/src/desktop/chats.go b/proto/desktop/chats.go
index cfcdec7..c8eb1ac 100644
--- a/src/desktop/chats.go
+++ b/proto/desktop/chats.go
@@ -4,7 +4,6 @@ import (
 	"context"
 	"errors"
 	"path/filepath"
-	"strings"
 	"time"
 
 	"github.com/LeornaAI/leorna-client/chatupload"
@@ -269,11 +268,11 @@ var (
 
 // refusePrivate stops the window's Continue and Share buttons before they
 // send a chat the user marked private (plan AC15). chatID is
-// "<tool>:<session>" as HandoffChats lists it; a malformed one is left to
+// an id as HandoffChats lists it (splitChatID); a malformed one is left to
 // the caller's own check.
 func (b *Bridge) refusePrivate(chatID string) error {
-	tool, sessionID, ok := strings.Cut(chatID, ":")
-	if !ok || tool == "" || sessionID == "" {
+	tool, sessionID, _, ok := splitChatID(chatID)
+	if !ok {
 		return nil
 	}
 	view := b.chatView()
diff --git a/src/desktop/handoff.go b/proto/desktop/handoff.go
index 55739cf..c4b5580 100644
--- a/src/desktop/handoff.go
+++ b/proto/desktop/handoff.go
@@ -8,12 +8,16 @@ import (
 	"errors"
 	"path/filepath"
 	"runtime"
+	"slices"
+	"sort"
 	"strings"
 	"sync"
 	"time"
 
 	"github.com/LeornaAI/leorna-client/api"
 	"github.com/LeornaAI/leorna-client/application"
+	"github.com/LeornaAI/leorna-client/chatupload"
+	"github.com/LeornaAI/leorna-client/chatupload/command"
 	"github.com/LeornaAI/leorna-client/handoff"
 	"github.com/LeornaAI/leorna-client/login"
 	"github.com/LeornaAI/leorna-client/toolconnector"
@@ -34,6 +38,7 @@ type handoffState struct {
 	remoteProject   func(context.Context) (string, string, error)
 	teamProjectID   string
 	shareAttempts   map[string]handoff.ShareAttempt
+	wsl             *chatupload.WSLWindow // the chats inside WSL systems; nil outside Windows
 }
 
 type HandoffSetup struct {
@@ -50,6 +55,7 @@ type HandoffChat struct {
 	ID        string          `json:"id"`
 	Tool      string          `json:"tool"`
 	ToolName  string          `json:"toolName"`
+	Place     string          `json:"place"` // "WSL: Ubuntu"; "" for this computer
 	Title     string          `json:"title"`
 	UpdatedAt string          `json:"updatedAt"`
 	Targets   []HandoffTarget `json:"targets"`
@@ -60,6 +66,7 @@ type HandoffResult struct {
 	TargetName string `json:"targetName"`
 	Message    string `json:"message"`
 	Command    string `json:"command"`
+	Started    bool   `json:"started"` // a terminal window opened; it does the rest
 }
 
 type TeamChatSetup struct {
@@ -129,6 +136,12 @@ func (b *Bridge) HandoffChats() ([]HandoffChat, error) {
 	defer b.handoff.mu.Unlock()
 	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
 	defer cancel()
+	// The WSL systems first: a folder inside one that is not running ends
+	// here, before anything reads that folder and so starts the system.
+	inWSL, err := b.handoff.wsl.Chats(ctx, b.handoff.root)
+	if err != nil {
+		return nil, handoffError(err)
+	}
 	registry, err := b.handoffRegistry()
 	if err != nil {
 		return nil, err
@@ -155,9 +168,35 @@ func (b *Bridge) HandoffChats() ([]HandoffChat, error) {
 			Title: title, UpdatedAt: chat.UpdatedAt.UTC().Format(time.RFC3339), Targets: targets[chat.Tool],
 		})
 	}
+	for _, chat := range inWSL {
+		row := HandoffChat{
+			ID: string(chat.Tool) + ":" + chat.SessionID + "@" + chat.Distro, Tool: string(chat.Tool), ToolName: application.ToolName(chat.Tool),
+			Place: "WSL: " + chat.Distro, Title: chat.Title, UpdatedAt: chat.UpdatedAt.UTC().Format(time.RFC3339), Targets: []HandoffTarget{},
+		}
+		if row.Title == "" {
+			row.Title = "Untitled chat"
+		}
+		for _, id := range chat.Targets {
+			row.Targets = append(row.Targets, HandoffTarget{ID: string(id), Name: application.ToolName(id)})
+		}
+		result = append(result, row)
+	}
+	sort.SliceStable(result, func(i, j int) bool { return result[i].UpdatedAt > result[j].UpdatedAt })
 	return result, nil
 }
 
+// splitChatID reads an id HandoffChats listed: "<tool>:<session>", with
+// "@<system>" behind it for a chat inside a WSL system. Every use of an id
+// goes through it, the private check too.
+func splitChatID(chatID string) (tool, session, distro string, ok bool) {
+	tool, rest, _ := strings.Cut(chatID, ":")
+	session, distro, inWSL := strings.Cut(rest, "@")
+	if tool == "" || session == "" || inWSL && !command.DistroName.MatchString(distro) {
+		return "", "", "", false
+	}
+	return tool, session, distro, true
+}
+
 // HandOffChat uploads the chat chatID to the company's server, downloads it
 // back and writes it into target, the way handoff.Send does. chatID is
 // "<tool>:<session>" as HandoffChats lists it; only chats saved in the chosen
@@ -170,10 +209,13 @@ func (b *Bridge) HandOffChat(chatID, target string) (HandoffResult, error) {
 	if err := b.refusePrivate(chatID); err != nil {
 		return HandoffResult{}, err
 	}
-	tool, sessionID, ok := strings.Cut(chatID, ":")
-	if !ok || tool == "" || sessionID == "" {
+	tool, sessionID, distro, ok := splitChatID(chatID)
+	if !ok {
 		return HandoffResult{}, errors.New("choose a chat from the list")
 	}
+	if distro != "" {
+		return b.continueInWSL(toolconnector.ToolID(tool), sessionID, distro, toolconnector.ToolID(target))
+	}
 	registry, err := b.handoffRegistry()
 	if err != nil {
 		return HandoffResult{}, err
@@ -198,6 +240,18 @@ func (b *Bridge) HandOffChat(chatID, target string) (HandoffResult, error) {
 	return b.handoffResult(registry, to, pack)
 }
 
+// continueInWSL opens a terminal window in the chat's WSL system that runs
+// `leorna switch` for it; the app itself sends and writes nothing.
+func (b *Bridge) continueInWSL(tool toolconnector.ToolID, sessionID, distro string, to toolconnector.ToolID) (HandoffResult, error) {
+	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
+	defer cancel()
+	opened, err := b.handoff.wsl.Continue(ctx, b.handoff.root, tool, sessionID, distro, to)
+	if err != nil {
+		return HandoffResult{}, handoffError(err)
+	}
+	return HandoffResult{Target: string(to), TargetName: application.ToolName(to), Message: opened.Sentence, Command: opened.Command, Started: opened.Started}, nil
+}
+
 func (b *Bridge) handoffResult(registry *toolconnector.Registry, to toolconnector.ToolID, pack toolconnector.ContextPack) (HandoffResult, error) {
 	result := HandoffResult{Target: string(to), TargetName: application.ToolName(to)}
 	connector, err := registry.Lookup(to)
@@ -325,38 +379,19 @@ func (b *Bridge) ShareHandoffChat(chatID, expectedProjectID string) (TeamChat, e
 	if projectID != expectedProjectID {
 		return TeamChat{}, errors.New("the remote project changed; review sharing again")
 	}
-	registry, err := b.handoffRegistry()
-	if err != nil {
-		return TeamChat{}, err
-	}
-	tool, sessionID, ok := strings.Cut(chatID, ":")
-	if !ok || tool == "" || sessionID == "" {
+	tool, sessionID, distro, ok := splitChatID(chatID)
+	if !ok {
 		return TeamChat{}, errors.New("choose a local chat to share")
 	}
-	chats, err := handoff.Chats(ctx, registry)
-	if err != nil {
-		return TeamChat{}, handoffError(err)
-	}
 	var title string
-	var found bool
-	for _, chat := range chats {
-		if string(chat.Tool) == tool && chat.SessionID == sessionID {
-			title, found = chat.Title, true
-			break
-		}
-	}
-	if !found {
-		return TeamChat{}, errors.New("that chat is no longer in the selected local project")
+	var events []toolconnector.SessionEvent
+	if distro != "" {
+		var chat chatupload.WSLChat
+		chat, events, err = b.handoff.wsl.ReadChat(ctx, b.handoff.root, toolconnector.ToolID(tool), sessionID, distro)
+		title = chat.Title
+	} else {
+		title, events, err = b.localChat(ctx, toolconnector.ToolID(tool), sessionID)
 	}
-	connector, err := registry.Lookup(toolconnector.ToolID(tool))
-	if err != nil {
-		return TeamChat{}, handoffError(err)
-	}
-	source, ok := connector.(handoff.Source)
-	if !ok {
-		return TeamChat{}, errors.New("that tool cannot share chats")
-	}
-	events, err := source.ReadChat(ctx, sessionID)
 	if err != nil {
 		return TeamChat{}, handoffError(err)
 	}
@@ -387,6 +422,32 @@ func (b *Bridge) ShareHandoffChat(chatID, expectedProjectID string) (TeamChat, e
 		SourceTool: shared.SourceTool, CreatedAt: shared.CreatedAt.Format(time.RFC3339), Mine: true}, nil
 }
 
+// localChat is a listed chat of this computer's own tools, with its messages.
+func (b *Bridge) localChat(ctx context.Context, tool toolconnector.ToolID, sessionID string) (string, []toolconnector.SessionEvent, error) {
+	registry, err := b.handoffRegistry()
+	if err != nil {
+		return "", nil, err
+	}
+	chats, err := handoff.Chats(ctx, registry)
+	if err != nil {
+		return "", nil, err
+	}
+	at := slices.IndexFunc(chats, func(chat toolconnector.Chat) bool { return chat.Tool == tool && chat.SessionID == sessionID })
+	if at < 0 {
+		return "", nil, errors.New("that chat is no longer in the selected local project")
+	}
+	connector, err := registry.Lookup(tool)
+	if err != nil {
+		return "", nil, err
+	}
+	source, ok := connector.(handoff.Source)
+	if !ok {
+		return "", nil, errors.New("that tool cannot share chats")
+	}
+	events, err := source.ReadChat(ctx, sessionID)
+	return chats[at].Title, events, err
+}
+
 func (b *Bridge) HandoffTeamChats(query string) ([]TeamChat, error) {
 	if !b.handoff.mu.TryLock() {
 		return nil, errHandoffBusy
diff --git a/proto/desktop/wsl_chats_ac_test.go b/proto/desktop/wsl_chats_ac_test.go
new file mode 100644
index 0000000..cdeabc8
--- /dev/null
+++ b/proto/desktop/wsl_chats_ac_test.go
@@ -0,0 +1,485 @@
+package desktop
+
+import (
+	"context"
+	"encoding/json"
+	"errors"
+	"fmt"
+	"net/http"
+	"net/http/httptest"
+	"net/http/httputil"
+	"net/url"
+	"os"
+	"os/exec"
+	"path/filepath"
+	"regexp"
+	"slices"
+	"strings"
+	"sync"
+	"testing"
+	"time"
+
+	"github.com/LeornaAI/leorna-client/api"
+	"github.com/LeornaAI/leorna-client/chatupload"
+	"github.com/LeornaAI/leorna-client/chatupload/limits"
+	"github.com/LeornaAI/leorna-client/chatupload/sources"
+	"github.com/LeornaAI/leorna-client/handoff/handofftest"
+	"github.com/LeornaAI/leorna-client/toolconnector"
+	"github.com/LeornaAI/leorna-client/toolconnector/available"
+	"github.com/LeornaAI/leorna-client/toolconnector/claudecode"
+	"github.com/LeornaAI/leorna-client/toolconnector/codex"
+	"github.com/google/uuid"
+)
+
+// The window's Continue and Share for chats inside WSL (story 1k5ntzu0v99).
+// The WSL systems are scratch folders reached as the Windows program reaches
+// the real ones: a list of running systems and a homes folder for each.
+
+type wslPC struct {
+	t       *testing.T
+	bridge  *Bridge
+	root    string // <root>/<system>/home/<user> and <root>/windows (this computer's own tools)
+	project string // the folder of this computer's own chats
+	server  *handofftest.Server
+
+	mu       sync.Mutex
+	running  []string
+	listErr  error
+	opened   []string // systems whose homes were read
+	locally  int      // times this computer's own tools were read
+	seen     []string // every request, any route
+	prepared []string // systems the leorna command was put into
+	started  []wslStart
+	startErr error
+}
+
+type wslStart struct {
+	Offer limits.Offer
+	Words []string
+}
+
+func (p *wslPC) Install(context.Context, string) error { return nil }
+func (p *wslPC) Remove() error                         { return nil }
+func (p *wslPC) Report() []string                      { return nil }
+func (p *wslPC) InstallWSL(_ context.Context, distro string) error {
+	p.prepared = append(p.prepared, distro)
+	return nil
+}
+
+// newWSLPC is a PC with the running systems given and the folder picked. Its
+// bridge has the app's own database, chat view and tool registry.
+func newWSLPC(t *testing.T, picked string, running ...string) *wslPC {
+	t.Helper()
+	p := &wslPC{t: t, root: t.TempDir(), running: running, server: handofftest.New(t), bridge: &Bridge{runtimeContext: context.Background()}}
+	p.project = filepath.Join(p.root, "windows", "work", "app")
+	for _, dir := range []string{p.project, filepath.Join(p.root, "windows", ".claude"), filepath.Join(p.root, "windows", ".codex")} {
+		if err := os.MkdirAll(dir, 0o700); err != nil {
+			t.Fatal(err)
+		}
+	}
+	realChatWindow(t, p.bridge)
+	p.bridge.handoff.chooseDirectory = func(context.Context) (string, error) { return picked, nil }
+	// This computer's tools record the folder in this system's own form; on
+	// Windows that is the picked folder itself.
+	p.bridge.handoff.registry = func(string) (*toolconnector.Registry, error) {
+		p.locally++
+		return available.ProjectRegistry(filepath.Join(p.root, "windows"), "", "", p.project)
+	}
+	p.bridge.handoff.wsl = &chatupload.WSLWindow{
+		Options: sources.WSLOptions{
+			List: func(context.Context) ([]byte, error) {
+				p.mu.Lock()
+				defer p.mu.Unlock()
+				return []byte(strings.Join(p.running, "\r\n") + "\r\n"), p.listErr
+			},
+			HomesRoots: func(distro string) []string {
+				p.opened = append(p.opened, distro)
+				return []string{filepath.Join(p.root, distro, "home")}
+			},
+		},
+		Command: p,
+		Start: func(_ context.Context, offer limits.Offer, words []string) error {
+			p.started = append(p.started, wslStart{offer, slices.Clone(words)})
+			return p.startErr
+		},
+	}
+	backend, err := url.Parse(p.server.URL)
+	if err != nil {
+		t.Fatal(err)
+	}
+	proxy := httputil.NewSingleHostReverseProxy(backend)
+	front := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
+		p.mu.Lock()
+		p.seen = append(p.seen, r.Method+" "+r.URL.Path)
+		p.mu.Unlock()
+		if r.Method == http.MethodPost && r.URL.Path == "/v1/client/context/shares" {
+			var in api.ContextShareInput
+			_ = json.NewDecoder(r.Body).Decode(&in)
+			w.Header().Set("Content-Type", "application/json")
+			w.WriteHeader(http.StatusCreated)
+			_ = json.NewEncoder(w).Encode(api.ContextShare{Id: uuid.New(), ProjectId: in.ProjectId, OwnerName: "Test", SourceTool: "codex", Title: in.Title, CreatedAt: time.Now()})
+			return
+		}
+		proxy.ServeHTTP(w, r)
+	}))
+	t.Cleanup(front.Close)
+	client, err := api.NewClientWithResponses(front.URL, api.WithRequestEditorFn(func(_ context.Context, r *http.Request) error {
+		r.Header.Set("Authorization", "Bearer "+handofftest.Token)
+		return nil
+	}))
+	if err != nil {
+		t.Fatal(err)
+	}
+	p.bridge.handoff.client = func(context.Context) (*api.ClientWithResponses, error) { return client, nil }
+	if _, err := p.bridge.ChooseHandoffProject(); err != nil {
+		t.Fatal(err)
+	}
+	return p
+}
+
+func (p *wslPC) home(system string) string {
+	if system == "" {
+		return filepath.Join(p.root, "windows")
+	}
+	return filepath.Join(p.root, system, "home", "dev")
+}
+
+// chat writes one chat of tool, last changed minutes ago, whose texts are
+// said in turn by the user and the tool.
+func (p *wslPC) chat(system string, tool toolconnector.ToolID, id, folder string, minutes int, texts ...string) {
+	p.t.Helper()
+	var lines []string
+	add := func(value any) {
+		line, _ := json.Marshal(value)
+		lines = append(lines, string(line))
+	}
+	path := filepath.Join(p.home(system), ".claude", "projects", claudecode.ProjectFolderName(folder), id+".jsonl")
+	if tool == codex.ID {
+		path = filepath.Join(p.home(system), ".codex", "sessions", "2026", "12", "21", "rollout-2026-12-21T09-00-00-"+id+".jsonl")
+		add(map[string]any{"timestamp": "2026-12-21T09:00:00Z", "type": "session_meta", "payload": map[string]any{"id": id, "cwd": folder}})
+	} else {
+		add(map[string]any{"type": "system", "sessionId": id, "cwd": folder, "timestamp": "2026-12-21T09:00:00Z"})
+	}
+	for i, text := range texts {
+		at := time.Date(2026, 12, 21, 9, 0, i+1, 0, time.UTC).Format(time.RFC3339)
+		if tool == codex.ID {
+			add(map[string]any{"timestamp": at, "type": "event_msg", "payload": map[string]any{"type": []string{"user_message", "agent_message"}[i%2], "message": text}})
+			continue
+		}
+		role := []string{"user", "assistant"}[i%2]
+		add(map[string]any{"type": role, "sessionId": id, "cwd": folder, "timestamp": at, "message": map[string]any{"role": role, "content": text}})
+	}
+	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
+		p.t.Fatal(err)
+	}
+	if err := os.WriteFile(path, []byte(strings.Join(lines, "\n")+"\n"), 0o600); err != nil {
+		p.t.Fatal(err)
+	}
+	at := wslNow.Add(-time.Duration(minutes) * time.Minute)
+	if err := os.Chtimes(path, at, at); err != nil {
+		p.t.Fatal(err)
+	}
+}
+
+var wslNow = time.Date(2026, 12, 21, 12, 0, 0, 0, time.UTC)
+
+// rows are the listed chats, whole, in the page's words.
+func (p *wslPC) rows() []string {
+	p.t.Helper()
+	chats, err := p.bridge.HandoffChats()
+	if err != nil {
+		p.t.Fatalf("HandoffChats() error = %v", err)
+	}
+	rows := []string{}
+	for _, chat := range chats {
+		var targets []string
+		for _, target := range chat.Targets {
+			targets = append(targets, target.ID+"="+target.Name)
+		}
+		rows = append(rows, strings.Join([]string{chat.ID, chat.Tool, chat.ToolName, chat.Place, chat.Title, chat.UpdatedAt, strings.Join(targets, ",")}, " | "))
+	}
+	return rows
+}
+
+func (p *wslPC) want(what string, got, want []string) {
+	p.t.Helper()
+	if !slices.Equal(got, want) {
+		p.t.Fatalf("%s:\n got %s\nwant %s", what, strings.Join(got, "\n     "), strings.Join(want, "\n     "))
+	}
+}
+
+func (p *wslPC) requests() []string {
+	p.mu.Lock()
+	defer p.mu.Unlock()
+	return slices.Clone(p.seen)
+}
+
+const (
+	wslClaude  = "5e1f0c3a-0001-4111-8111-111111111111"
+	wslCodex   = "019a0000-0002-7222-8222-222222222222"
+	wslOther   = "5e1f0c3a-0003-4111-8111-111111111111"
+	winClaude  = "5e1f0c3a-0004-4111-8111-111111111111"
+	debCodex   = "019a0000-0005-7222-8222-222222222222"
+	wslMissing = "5e1f0c3a-0009-4111-8111-111111111111"
+)
+
+// Plan AC1.
+func TestAC1AFolderInsideWSLListsThatSystemsChats(t *testing.T) {
+	for _, picked := range []string{`\\wsl.localhost\Ubuntu\home\dev\my-app`, `\\wsl$\ubuntu\home\dev\my-app\`} {
+		p := newWSLPC(t, picked, "Ubuntu", "Debian", "docker-desktop")
+		const folder = "/home/dev/my-app"
+		p.chat("Ubuntu", claudecode.ID, wslClaude, folder, 3, "<command-name>/clear</command-name>", "ok", "Fix   the login\nplease")
+		p.chat("Ubuntu", codex.ID, wslCodex, folder, 1, "Add caching", "Done")
+		p.chat("", claudecode.ID, winClaude, p.project, 2, "Started on Windows")
+		// Not in this list: another folder that shares Claude Code's folder
+		// name, a folder below, a chat with no message, helper threads, and
+		// the same folder in another system.
+		p.chat("Ubuntu", claudecode.ID, wslOther, "/home/dev/my.app", 1, "another folder")
+		p.chat("Ubuntu", codex.ID, "019a0000-0006-7222-8222-222222222222", folder+"/sub", 1, "below")
+		p.chat("Ubuntu", claudecode.ID, "5e1f0c3a-0007-4111-8111-111111111111", folder, 1)
+		p.chat("Ubuntu", codex.ID, "019a0000-0008-7222-8222-222222222222", folder, 1)
+		p.chat("Debian", codex.ID, debCodex, folder, 1, "in Debian")
+		for id, run := range map[string]string{"01a291e3-60ee-7810-a99b-bd8d2bb590b1": "exec-fresh", "01a291e3-d643-7982-b649-823819d384db": "exec-inherit", "01a291f0-9f06-70a1-b59d-b217c4e8159a": "review"} {
+			placeCodexFixture(t, p.home("Ubuntu"), run, id, folder)
+		}
+		p.bridge.handoff.client = func(context.Context) (*api.ClientWithResponses, error) {
+			t.Error("listing chats asked for a server client")
+			return nil, errors.New("no")
+		}
+		before := filesUnder(t, p.root)
+		want := []string{
+			"codex:" + wslCodex + "@Ubuntu | codex | Codex | WSL: Ubuntu | Add caching | 2026-12-21T11:59:00Z | claude-code=Claude Code",
+			"claude-code:" + winClaude + " | claude-code | Claude Code |  | Started on Windows | 2026-12-21T11:58:00Z | codex=Codex",
+			"claude-code:" + wslClaude + "@Ubuntu | claude-code | Claude Code | WSL: Ubuntu | Fix the login | 2026-12-21T11:57:00Z | codex=Codex",
+		}
+		p.want("the list for "+picked, p.rows(), want)
+		p.want("the same list again", p.rows(), want)
+		p.want("systems opened", slices.Compact(p.opened), []string{"Ubuntu"})
+		p.want("files after listing", filesUnder(t, p.root), before)
+		p.want("requests", p.requests(), []string{})
+		// The other tool never used in that system: listed, with no button.
+		if err := os.RemoveAll(filepath.Join(p.home("Ubuntu"), ".codex")); err != nil {
+			t.Fatal(err)
+		}
+		p.want("without Codex in Ubuntu", p.rows(), []string{want[1], strings.TrimSuffix(want[2], "codex=Codex")})
+		// The newest 20 of a tool, as for this computer's chats.
+		for i := range 21 {
+			p.chat("Ubuntu", claudecode.ID, fmt.Sprintf("5e1f0c3a-1%03d-4111-8111-111111111111", i), folder, 10+i, fmt.Sprintf("chat %d", i))
+		}
+		rows := p.rows()
+		if len(rows) != 21 || !strings.Contains(rows[20], "| chat 18 |") { // 1 of Windows, 20 of Ubuntu: Fix the login and chat 0 to 18
+			t.Fatalf("with 22 chats of one tool in Ubuntu the list has %d rows, the last %q", len(rows), rows[len(rows)-1])
+		}
+	}
+	t.Log("a folder inside Ubuntu lists exactly the Ubuntu chats and this computer's chats of that folder; nothing written, nothing sent")
+}
+
+// Plan AC2.
+func TestAC2AWindowsFolderListsWindowsAndWSLChats(t *testing.T) {
+	p := newWSLPC(t, `C:\Work\app`, "Ubuntu", "Debian")
+	p.chat("Ubuntu", claudecode.ID, wslClaude, "/mnt/c/work/app", 1, "from Ubuntu")
+	p.chat("Debian", codex.ID, debCodex, "/mnt/c/Work/app", 2, "from Debian")
+	p.chat("", claudecode.ID, winClaude, p.project, 3, "from Windows")
+	p.chat("Ubuntu", codex.ID, "019a0000-0010-7222-8222-222222222222", "/mnt/d/Work/app", 1, "another drive")
+	p.chat("Ubuntu", codex.ID, wslCodex, "/Work/app", 1, "a Linux folder")
+	for _, home := range []string{p.home("Ubuntu"), p.home("Debian")} {
+		_ = os.MkdirAll(filepath.Join(home, ".claude"), 0o700)
+		_ = os.MkdirAll(filepath.Join(home, ".codex"), 0o700)
+	}
+	windows := "claude-code:" + winClaude + " | claude-code | Claude Code |  | from Windows | 2026-12-21T11:57:00Z | codex=Codex"
+	p.want("the list", p.rows(), []string{
+		"claude-code:" + wslClaude + "@Ubuntu | claude-code | Claude Code | WSL: Ubuntu | from Ubuntu | 2026-12-21T11:59:00Z | codex=Codex",
+		"codex:" + debCodex + "@Debian | codex | Codex | WSL: Debian | from Debian | 2026-12-21T11:58:00Z | claude-code=Claude Code",
+		windows,
+	})
+	// No WSL on this PC, or wsl.exe does not answer: the Windows chats stay.
+	p.running, p.listErr, p.opened = nil, errors.New("exec: wsl.exe not found"), nil
+	p.want("without WSL", p.rows(), []string{windows})
+	p.want("systems opened without WSL", p.opened, nil)
+}
+
+// Plan AC3.
+func TestAC3AStoppedWSLSystemIsSaidAndNeverStarted(t *testing.T) {
+	const sentence = "Leorna cannot list the chats inside Ubuntu: this WSL system is not running or did not answer. Open a terminal in Ubuntu, then click Refresh chats."
+	p := newWSLPC(t, `\\wsl.localhost\Ubuntu\home\dev\app`, "Debian")
+	p.chat("Ubuntu", codex.ID, wslCodex, "/home/dev/app", 1, "Add caching")
+	project := uuid.NewString()
+	p.bridge.handoff.remoteProject = func(context.Context) (string, string, error) { return project, "Team", nil }
+	for name, listErr := range map[string]error{"stopped": nil, "wsl.exe did not answer": errors.New("exit status 1")} {
+		p.listErr = listErr
+		_, listing := p.bridge.HandoffChats()
+		_, continuing := p.bridge.HandOffChat("codex:"+wslCodex+"@Ubuntu", "claude-code")
+		_, sharing := p.bridge.ShareHandoffChat("codex:"+wslCodex+"@Ubuntu", project)
+		for what, err := range map[string]error{"list": listing, "Continue": continuing, "Share": sharing} {
+			if err == nil || err.Error() != sentence {
+				t.Errorf("%s, %s: %v, want %q", name, what, err, sentence)
+			}
+		}
+	}
+	p.want("systems opened", p.opened, nil)
+	if p.locally != 0 || len(p.started) != 0 || len(p.prepared) != 0 || len(p.requests()) != 0 {
+		t.Fatalf("a stopped system: the folder was read %d times, %d terminals, %d preparations, %d requests; want none", p.locally, len(p.started), len(p.prepared), len(p.requests()))
+	}
+	p.listErr, p.running = nil, []string{"Debian", "Ubuntu"}
+	if rows := p.rows(); len(rows) != 1 || !strings.HasPrefix(rows[0], "codex:"+wslCodex+"@Ubuntu | ") {
+		t.Fatalf("once Ubuntu runs: %q", rows)
+	}
+	runPageTests(t, "a sentence about a stopped WSL system goes away once the chats can be listed again")
+}
+
+// Plan AC4.
+func TestAC4ContinueOpensATerminalInsideTheChatsWSLSystem(t *testing.T) {
+	for _, c := range []struct {
+		tool, to       toolconnector.ToolID
+		id, word, name string
+	}{{claudecode.ID, codex.ID, wslClaude, "codex", "Codex"}, {codex.ID, claudecode.ID, wslCodex, "claude", "Claude Code"}} {
+		p := newWSLPC(t, `C:\work\app`, "Ubuntu", "Debian")
+		for _, system := range []string{"Ubuntu", "Debian"} { // the same chat in two systems (a copied system)
+			p.chat(system, claudecode.ID, wslClaude, "/mnt/c/work/app", 1, "Fix the login", "ok")
+			p.chat(system, codex.ID, wslCodex, "/mnt/c/work/app", 2, "Add caching", "ok")
+		}
+		before := filesUnder(t, p.root)
+		id := string(c.tool) + ":" + c.id + "@Debian"
+		result, err := p.bridge.HandOffChat(id, string(c.to))
+		want := HandoffResult{Target: string(c.to), TargetName: c.name, Started: true,
+			Message: "A terminal window opened in Debian. " + c.name + " starts there with this chat. If Leorna asks you something first, answer in that window."}
+		if err != nil || result != want {
+			t.Fatalf("Continue in %s:\n got %+v, %v\nwant %+v", c.name, result, err, want)
+		}
+		start := wslStart{limits.Offer{Tool: c.tool, To: c.to, Place: "wsl:Debian", Session: c.id, Folder: "/mnt/c/work/app"}, []string{"switch", c.word, "--chat", c.id}}
+		if got, want := fmt.Sprintf("%+v", p.started), fmt.Sprintf("%+v", []wslStart{start}); got != want {
+			t.Fatalf("terminals opened:\n got %s\nwant %s", got, want)
+		}
+		p.want("the leorna command was put into", p.prepared, []string{"Debian"})
+		// The terminal cannot be opened: the line to type.
+		p.startErr = errors.New("CreateProcess failed")
+		result, err = p.bridge.HandOffChat(id, string(c.to))
+		want = HandoffResult{Target: string(c.to), TargetName: c.name, Message: "Leorna could not open a terminal. Type this in a terminal in Debian:", Command: "leorna switch " + c.word + " --chat " + c.id}
+		if err != nil || result != want {
+			t.Fatalf("Continue with no terminal:\n got %+v, %v\nwant %+v", result, err, want)
+		}
+		// Ids the list never gave out, and the chat's own tool.
+		p.started = nil
+		for bad, target := range map[string]toolconnector.ToolID{
+			string(c.tool) + ":" + wslMissing + "@Debian": c.to, string(c.tool) + ":" + c.id + "@Fedora": c.to,
+			string(c.tool) + ":" + c.id + "@": c.to, string(c.tool) + ":" + c.id + "@De bian": c.to, id: c.tool,
+		} {
+			if _, err := p.bridge.HandOffChat(bad, string(target)); err == nil {
+				t.Errorf("Continue took %q to %s", bad, target)
+			}
+		}
+		if len(p.started) != 0 {
+			t.Fatalf("refused ids opened %d terminals", len(p.started))
+		}
+		p.want("files", filesUnder(t, p.root), before)
+		p.want("requests the app itself sent", p.requests(), []string{})
+	}
+	runPageTests(t, "a chat inside WSL shows its place, and Continue says a terminal window opened", "a chat inside WSL shows the command to type when no terminal opened")
+}
+
+// Plan AC6.
+func TestAC6ShareSendsAChatInsideWSL(t *testing.T) {
+	for _, c := range []struct {
+		tool toolconnector.ToolID
+		id   string
+	}{{claudecode.ID, wslClaude}, {codex.ID, wslCodex}} {
+		p := newWSLPC(t, `\\wsl.localhost\Ubuntu\home\dev\app`, "Ubuntu")
+		texts := []string{"Fix the login", "ok"}
+		for i := range 60 { // past the first 1 MiB, which is all the list reads
+			texts = append(texts, fmt.Sprintf("part %d %s", i, strings.Repeat("words ", 5_000)))
+		}
+		p.chat("Ubuntu", c.tool, c.id, "/home/dev/app", 1, texts...)
+		p.chat("Ubuntu", c.tool, wslOther, "/home/dev/app", 2, "another chat")
+		project := uuid.NewString()
+		p.bridge.handoff.remoteProject = func(context.Context) (string, string, error) { return project, "Team", nil }
+		before := filesUnder(t, p.root)
+		shared, err := p.bridge.ShareHandoffChat(string(c.tool)+":"+c.id+"@Ubuntu", project)
+		if err != nil || shared.Title != "Fix the login" {
+			t.Fatalf("Share: %+v, %v", shared, err)
+		}
+		var sent []string
+		tools, sessions := map[string]bool{}, map[string]bool{}
+		for _, upload := range p.server.Uploads() {
+			sessions[upload.Batch.SessionId] = true
+			tools[upload.Batch.Tool] = true
+			for _, event := range upload.Batch.Events {
+				sent = append(sent, event.Content)
+			}
+		}
+		if !slices.Equal(sent, texts) || len(tools) != 1 || !tools[string(c.tool)] || len(sessions) != 1 {
+			t.Fatalf("shared %d messages of tools %v in %d uploads' sessions, want the chat's %d", len(sent), tools, len(sessions), len(texts))
+		}
+		if len(p.started) != 0 {
+			t.Fatal("Share opened a terminal")
+		}
+		p.want("files after sharing", filesUnder(t, p.root), before)
+	}
+}
+
+// Plan AC7.
+func TestAC7APrivateChatInsideWSLIsNeverSent(t *testing.T) {
+	const refusal = "This chat is private. Allow it in Chats > What uploads first."
+	const unknown = "Leorna could not check whether this chat is private. Try again."
+	for _, c := range []struct {
+		tool, to toolconnector.ToolID
+		id, open string
+	}{{claudecode.ID, codex.ID, wslClaude, wslOther}, {codex.ID, claudecode.ID, wslCodex, debCodex}} {
+		p := newWSLPC(t, `\\wsl.localhost\Ubuntu\home\dev\app`, "Ubuntu")
+		p.chat("Ubuntu", claudecode.ID, wslClaude, "/home/dev/app", 1, "secret plan")
+		p.chat("Ubuntu", codex.ID, wslCodex, "/home/dev/app", 1, "secret plan")
+		p.chat("Ubuntu", c.tool, c.open, "/home/dev/app", 1, "not private")
+		view := p.bridge.chatView().(*chatupload.View) // the view the app builds itself
+		company, err := view.Company(context.Background())
+		if err != nil {
+			t.Fatal(err)
+		}
+		store, err := chatupload.OpenStore(context.Background(), filepath.Join(view.Dir, "chats.db"))
+		if err != nil {
+			t.Fatal(err)
+		}
+		if err := store.SetPrivate(context.Background(), company, c.tool, c.id, true); err != nil {
+			t.Fatal(err)
+		}
+		_ = store.Close()
+		project := uuid.NewString()
+		p.bridge.handoff.remoteProject = func(context.Context) (string, string, error) { return project, "Team", nil }
+		refused := func(want string) {
+			t.Helper()
+			_, continuing := p.bridge.HandOffChat(string(c.tool)+":"+c.id+"@Ubuntu", string(c.to))
+			_, sharing := p.bridge.ShareHandoffChat(string(c.tool)+":"+c.id+"@Ubuntu", project)
+			if continuing == nil || continuing.Error() != want || sharing == nil || sharing.Error() != want {
+				t.Fatalf("Continue said %v, Share said %v; want %q", continuing, sharing, want)
+			}
+			if len(p.started) != 0 || len(p.requests()) != 0 {
+				t.Fatalf("a refused chat opened %d terminals and sent %q", len(p.started), p.requests())
+			}
+		}
+		refused(refusal)
+		p.bridge.chatUpload = &unknownPrivacy{}
+		refused(unknown)
+		p.bridge.chatUpload = view
+		if _, err := p.bridge.HandOffChat(string(c.tool)+":"+c.open+"@Ubuntu", string(c.to)); err != nil || len(p.started) != 1 {
+			t.Fatalf("the chat that is not private: %v, %d terminals", err, len(p.started))
+		}
+		if _, err := p.bridge.ShareHandoffChat(string(c.tool)+":"+c.open+"@Ubuntu", project); err != nil {
+			t.Fatalf("sharing the chat that is not private: %v", err)
+		}
+	}
+}
+
+// runPageTests runs the page's own tests by name.
+func runPageTests(t *testing.T, names ...string) {
+	t.Helper()
+	node, err := exec.LookPath("node")
+	if err != nil {
+		t.Fatalf("the window's page tests run with node, which is not on PATH: %v", err)
+	}
+	cmd := exec.Command(node, "--test", "--test-reporter=tap", "scripts/handoff-ui.test.cjs")
+	cmd.Dir = ".."
+	out, err := cmd.CombinedOutput()
+	for _, name := range names {
+		if err != nil || !regexp.MustCompile(`(?m)^ok \d+ - `+regexp.QuoteMeta(name)+`$`).Match(out) {
+			t.Fatalf("the page test %q did not pass: %v\n%s", name, err, out)
+		}
+	}
+}
diff --git a/src/scripts/handoff-ui.test.cjs b/proto/scripts/handoff-ui.test.cjs
index 9938ee2..6e2b8cd 100644
--- a/src/scripts/handoff-ui.test.cjs
+++ b/proto/scripts/handoff-ui.test.cjs
@@ -258,3 +258,55 @@ test('a hidden window or a running handoff does not refresh the list',async()=>{
   release({target:'codex',targetName:'Codex',message:'Done.',command:'codex resume x'});
   await pending;
 });
+
+const wslChat={id:'codex:019a0000-3333-7333-8333-333333333333@Ubuntu',tool:'codex',toolName:'Codex',place:'WSL: Ubuntu',title:'Add caching',updatedAt:'2026-10-16T08:00:00Z',targets:[{id:'claude-code',name:'Claude Code'}]};
+const wslBridge=extra=>bridge({HandoffSetup:async()=>({projectSelected:true,projectName:'Leorna'}),HandoffChats:async()=>[wslChat],...extra});
+
+test('a chat inside WSL shows its place, and Continue says a terminal window opened',async()=>{
+  const sentence='A terminal window opened in Ubuntu. Claude Code starts there with this chat. If Leorna asks you something first, answer in that window.';
+  let answer;
+  const {api}=wslBridge({HandOffChat:()=>new Promise(resolve=>{answer=resolve;})});
+  const elements=mount(api);
+  await flush();
+  const time=new Date(wslChat.updatedAt).toLocaleString();
+  assert.equal(elements['handoff-chat'].children[1].textContent,'Codex (WSL: Ubuntu) — Add caching ('+time+')');
+  select(elements,wslChat.id);
+  actionButtons(elements)[0].listeners.click();
+  assert.equal(elements['handoff-message'].textContent,'Opening a terminal…');
+  answer({target:'claude-code',targetName:'Claude Code',message:sentence,command:'',started:true});
+  await flush();
+  const box=elements['handoff-result'].children[0];
+  assert.deepEqual(box.children.map(part=>part.textContent),['Continue in the new window',sentence]);
+  assert.equal(elements['handoff-message'].textContent,'');
+  assert.equal(elements['handoff-message'].attributes['data-state'],undefined);
+});
+
+test('a chat inside WSL shows the command to type when no terminal opened',async()=>{
+  const sentence='Leorna could not open a terminal. Type this in a terminal in Ubuntu:';
+  const command='leorna switch claude --chat 019a0000-3333-7333-8333-333333333333';
+  const {api}=wslBridge({HandOffChat:async()=>({target:'claude-code',targetName:'Claude Code',message:sentence,command,started:false})});
+  const elements=mount(api,{ClipboardSetText:async()=>true});
+  await flush();
+  select(elements,wslChat.id);
+  actionButtons(elements)[0].listeners.click();
+  await flush();
+  const box=elements['handoff-result'].children[0];
+  assert.deepEqual(box.children.map(part=>part.textContent),['Continue in a terminal',sentence,command,'Copy command']);
+  assert.equal(elements['handoff-message'].textContent,'');
+});
+
+test('a sentence about a stopped WSL system goes away once the chats can be listed again',async()=>{
+  const sentence='Leorna cannot list the chats inside Ubuntu: this WSL system is not running or did not answer. Open a terminal in Ubuntu, then click Refresh chats.';
+  let stopped=true;
+  const {api}=wslBridge({HandoffChats:async()=>{if(stopped) throw sentence;return [wslChat];}});
+  const elements=mount(api);
+  await flush();
+  assert.equal(elements['handoff-message'].textContent,sentence);
+  assert.deepEqual(elements['handoff-chat'].children.map(option=>option.textContent),['No chats found']);
+  stopped=false;
+  elements.events.window.focus();
+  await flush();
+  assert.equal(elements['handoff-message'].textContent,'Choose a chat to continue in another tool.');
+  assert.equal(elements['handoff-message'].attributes['data-state'],undefined);
+  assert.equal(elements['handoff-chat'].children.length,2);
+});
~~~~
