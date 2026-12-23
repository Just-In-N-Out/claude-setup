# Switching chats from the terminal works on Mac

Card 1k5ntzu13x7 · story · Sprint 13 · Full pipeline · repo `leorna-client` only, no server change · size **M**
Planned 2026-12-23. Code read at `0674732` (branch of 1k5ntzu0vgc, with uncommitted work of its builder) and `daefacf` (1k5ntzu0vj1). No Mac was reachable: everything only a Mac can tell is marked **[Mac]** and measured first (task M0).

**Real use: on his MacBook Justin has two Claude Code chats open in one folder, in two tabs of Terminal; one is days old, long and summarized. In that tab he closes Claude Code, types `leorna switch codex`, writes in Codex, types `leorna switch claude` and is back in the same old chat, not in the newer one of the other tab. He never typed a password, and the app was started from the Dock.**

## Questions for Justin

"Go" takes the ⭐ answers and the proposed criteria below.

**Q1. May the branch go to GitHub, without a pull request?** The MacBook has to get the code. A branch alone starts no checks there (`.github/workflows/ci.yml:2-6`: only pull requests, `main` and version tags do).
- ⭐ **A. Yes: agents may push this one branch, now and after each fix, until the Mac test is over.** No pull request, no merge.
- B. No. Then you copy one file from the PC to the MacBook, and again after each fix.

**Q2. Who clicks in the app on the MacBook?** Claude Code can see and click the screen on a Mac. You must allow that in System Settings, and it is a strong permission: on the newest macOS the terminal app may then control the whole Mac.
- ⭐ **A. The agent clicks. You allow it before the test and take it away after.**
- B. You click, about ten clicks from a list, and the agent checks the result. No extra permission.

**Q3. May Leorna add three lines to your terminal's start file (`~/.zshrc`)?** Only when your terminal does not find the `leorna` command without them. "Remove" takes them out again and leaves the file exactly as it was.
- ⭐ **A. Yes, by itself, only when needed.** On Windows Leorna does the same with the PATH.
- B. Never. Leorna shows the line and you add it.

**Q4. Is a Leorna app that is built on the Mac itself enough for this card?** Today Leorna is only given out as one Windows program. A Mac app that colleagues can download needs a paid Apple developer account of the company, and Apple's check of each version.
- ⭐ **A. Yes. The download for others is a follow-up.**
- B. No, include it. Then somebody at Leorna must first get that account.

## Acceptance criteria

All are **proposed**: the card says "The exact acceptance criteria come with the plan." Each names one test. "Runs on" says where; every one is also done live on the MacBook (section "The run on the MacBook").

- AC1 (proposed): Given a Mac where Leorna was never set up, when the app starts, then `leorna` works in a new terminal tab without an administrator password: `~/.local/bin/leorna` leads to the app's program, three marked lines are added to the shell's start file only when the shell does not find that folder, a second start changes no byte, and a `leorna` file that is not Leorna's is left alone and named by `status`. Test: `TestMacAC1TheAppPutsTheCommandInTheTerminal` (Linux and Mac)
- AC2 (proposed): Given the command, the terminal hook and the start-at-login entry are there, when `remove` runs, then all three are gone and the shell's start file and the two tools' settings files have exactly the bytes they had before, also when the file had no line break at its end; lines he added later stay. Test: `TestMacAC2RemovingPutsEveryFileBack` (Linux and Mac)
- AC3 (proposed): Given the command is there, when the app was updated or moved and is started again, then `leorna` runs the app at its new place; and when the app runs from a read-only place (a disk image, or the hidden place macOS uses for an app opened in Downloads), then it writes no command and no start-at-login entry and `status` says to move it to Applications. Test: `TestMacAC3TheCommandFollowsTheApp` (Linux and Mac)
- AC4 (proposed): Given the hook is on and two terminals in one folder each have their own Claude Code chat, when `leorna switch codex` or `leorna private` is typed in the terminal with the older chat, then it takes that terminal's chat, and in the other terminal the other one; a new terminal that got the same device name as a closed one does not take the closed one's chat. Test: `TestMacAC4EachTerminalTakesItsOwnChat` (Mac)
- AC5 (proposed): Given the hook is on, when one Codex screen is open in the folder, then `leorna switch claude` in its terminal takes its chat; when Leorna cannot be sure (two Codex screens in one folder, a terminal with no noted chat, a command started by an agent without a terminal), then it says so first and follows the rule Windows has: a list when more than one chat of the folder changed in the last 10 minutes or may be this terminal's, else the newest; it never takes another terminal's chat without saying that it was not sure. Test: `TestMacAC5NotSureIsNeverSilent` (Mac)
- AC6 (proposed): Given a Mac, when the hook is switched on in the app (Chats > Terminal) or with `leorna hooks on`, then the page and `leorna hooks status` say it is on for Claude Code and for Codex, each tool's settings file has Leorna's line once, that line prints nothing and stops nothing when Leorna is not there, and off takes it out again. Test: `TestMacAC6TheHookGoesOnAndOff` (Mac)
- AC7 (proposed): Given a chat of the folder `~/Project`, when the switch or `leorna folder … off` is typed from the same folder spelled another way (`~/project`, `/tmp/x` for `/private/tmp/x`, an accent stored in the other Unicode form), then the switch finds the chat, and a folder that is off stays off in every spelling: nothing of it is uploaded. Test: `TestMacAC7AFolderIsTheSameInEverySpelling` (Linux and Mac)
- AC8 (proposed): Given the real Claude Code and the real Codex on a Mac and a chat of at least 20 MB that was summarized, when he switches to Codex, writes, switches back, writes, and does that three times in the terminal of that chat while a newer chat of the folder is open in another terminal, then each time the chat of this terminal opens with every message in order, and there is one chat in each tool, not one per switch. Test: `TestMacAC8TheRoundTripWithTheRealTools` (Mac, `LEORNA_REAL_TOOLS=1`)
- AC9 (proposed): Given the Mac app built with one command and started with the short PATH the Dock gives, when he uses Continue my chat, Share and Import in the app, then each works with a long chat, and Continue shows a command that opens the chat when it is pasted into Terminal. Test: `TestMacAC9TheBuiltAppContinuesSharesAndImports` (Mac)
- AC10 (proposed): Given that app and a folder whose chats upload, when the app is closed, then new messages still upload, macOS starts the helper from the start-at-login entry, and the helper causes no question of macOS about Documents, Desktop or Downloads, also for a project in Documents. Test: `TestMacAC10TheHelperUploadsWithoutTheApp` (Mac)
- AC11 (proposed) (live): Given Justin's own MacBook with the app set up, when he restarts it, and later closes the lid for ten minutes, then a chat he writes in afterwards uploads without the app being opened. Only he can check it: an agent's session ends with the restart.

Windows, WSL and Linux must stay as they are. That is no criterion of its own (the old code passes it); the existing suites prove it at the end.

## Playback

On Windows the app puts `leorna` on the computer and the hook tells which chat is in which terminal. On a Mac neither exists. The switch itself is there but was never tried on a real Mac. This card adds both, checks everything else on the MacBook, and fixes what the MacBook shows.

## What is there today

**Why the Mac was left out:** the client "ships only as one Windows program today" (`~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md:28-29`, `scripts/release.py:176`), so each story built and type-checked the Mac parts and listed installing as a follow-up (`1k5ntzu0b0q-leorna-switch.md:480`, `1k5ntzu0b0t-switch-exact-chat.md:341` and `:493`). It was a choice of order, not a technical obstacle.

| Part | Today on a Mac | Where |
|---|---|---|
| Putting the command there | Nothing: `Installer{}`, `ErrNotWindows` | `chatupload/command/installer_other.go:9-18`, `place_other.go:6-15` |
| The app as the command | Works already when its file or a link is named `leorna`, in any letter case | `cmd/leorna-client/main.go:36`, `chatupload/switch.go:109-115` |
| Which terminal | "Unknown"; the hook would note nothing | `chatupload/terminals/key_other.go:6-19` |
| The hook's on/off | No manager; the page says "not available on this computer yet" | `chatupload/hooks_other.go:9-13`, `toolhooks/switch.go:373` |
| Picking | The newest chat of the folder, or the list | `chatupload/switch_locate.go:187-250` |
| Folder names | Compared letter by letter; only Windows folders ignore case | `chatupload/settings.go:183-191`, `toolconnector/internal/chat/chat.go:42-47` |
| App start step | Runs in a release build; on a Mac it writes the LaunchAgent and starts the helper | `desktop/helper_entry_production.go:18-33`, `startup/entries_darwin.go:11-14` |
| A Mac app file | No build script, no `.app`, no icon; CI builds no Mac | `scripts/`, `.github/workflows/ci.yml` |
| Type check for a Mac | Passes for `chatupload`, `terminals` on Apple silicon and Intel; `cmd/leorna` cross-builds without cgo. Only `toolconnector/cursor` needs cgo | run 2026-12-23 at `0674732`; `evidence/1k5ntzu13x7/planner/darwin-check.txt` |

## Design

**D1. The command is a link.** `~/.local/bin/leorna` → `<app>/Contents/MacOS/leorna-client`. The program sees the name it was started by and is then the command (`main.go:36`). An update in place needs nothing; the signature stays whole, which a changed copy (the Windows way) would break; no password.
- Not `/usr/local/bin` (needs a password on Apple silicon), not Homebrew's folder (its own check complains), not `/etc/paths.d` (password).
- It is the same path as in WSL. So the hook's line has the same text on both computers, and Justin's synced `~/.claude/settings.json` and `~/.codex/hooks.json` fit both (`toolhooks/items.go:58-77`).
- **Ours** is a link whose target is the one in our record `leorna-command.json`, or whose target's name is `leorna-client`. Anything else is foreign: left alone, reported.
- **Trap:** the program inside the `.app` must never be named `Leorna`. `CommandName` ignores case, so the app would become the command and open no window. The build script's test pins the name.
- The start step sets the link right at each start, so a moved app is followed. A deleted app leaves a dead link: the shell says "command not found", and the hook's `2>/dev/null || true` keeps the tools quiet.

**D2. PATH, only when needed.** The app asks the user's own shell once, in the background: `$SHELL -ilc` printing `$PATH` between two marks, no input, own session, 5 seconds at most. When the folder is in it, nothing is written and that is recorded. Otherwise, or with no answer, Leorna adds at the end of the start file:

```sh
# >>> Leorna command >>>
case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) export PATH="$PATH:$HOME/.local/bin" ;; esac
# <<< Leorna command <<<
```

- zsh: `${ZDOTDIR:-~}/.zshrc` (ZDOTDIR is asked in the same call). bash: the first of `~/.bash_profile`, `~/.bash_login`, `~/.profile` that exists, else a new `~/.bash_profile`. fish: a file of our own, `~/.config/fish/conf.d/leorna.fish`. Another shell: nothing is written, `status` shows the line.
- At the end, so none of his own programs is hidden. It guards itself, so a needless copy does no harm.
- **Byte for byte back:** when the file did not end in a line break, the block starts with one and ends without one; that is how "remove" knows the break was ours. Proved with 9 file shapes and in bash: `evidence/1k5ntzu13x7/planner/shell-block-prototype.go.txt`. The record says when Leorna made the file; then an empty file is deleted.
- Written with `toolhooks.Local` (staged beside the file, a link is refused, "still the file I read" is checked; `toolhooks/files.go:46-104`). A start file that is a link (a dotfiles folder) is not touched; `status` shows the line. When he took the block out himself it is not added again.

**D3. Read-only places.** `unix.Statfs(<program>)` with `MNT_RDONLY` covers a disk image and macOS' hidden place for an app opened in Downloads **[Mac]**. Then neither the command nor `startup` writes anything; today the start-at-login entry would point into a folder that disappears. `status`: "Leorna runs from a place that is only for reading. Move it to Applications and open it again."

**D4. Which terminal** (`chatupload/terminals/key_darwin.go`). The same key and the same rule as on Linux, so `rule.go` and `terminal_pick.go` stay untouched. The whole file is in `evidence/1k5ntzu13x7/planner/key_darwin-prototype.go.txt`; it type-checks and links for both Macs without cgo. The builder takes it over, test first:

| Fact | From | Remark |
|---|---|---|
| This start of the computer | `sysctl kern.bootsessionuuid`, lower case | Not `kern.boottime`: it moves when the clock is set. Apple calls the UUID "not API"; when it is missing the terminal is unknown and Leorna asks |
| Parent, terminal, name, start time | `unix.SysctlKinfoProc("kern.proc.pid", pid)`: `Eproc.Ppid`, `Eproc.Tdev` (−1 is none), `P_comm`, `P_starttime` in microseconds | Also works for `login`, the first process of a Terminal tab, which belongs to root **[Mac]** |
| Session | `unix.Getsid(pid)` | |
| Key | `<uuid>.<session>.<start of its first process>` | Fits the pattern of `--terminal`. A device name used again has another first process, so another key |
| Open Codex screens | `kern.proc.uid`, name `codex`, with a terminal | |
| A screen's folder | the `proc_info` call (`SYS_PROC_INFO`, `PROC_PIDVNODEPATHINFO`), 10 lines, no cgo | When it fails the folder is unknown, and with several screens Leorna asks |
| When a screen was typed in | the access time of its device `/dev/ttys<nnn>` **[Mac]** | Not filled in when M0 shows it is wrong |

- "Ended" is only said when macOS answers that no such process exists; a refusal (a sandbox) is "nobody knows".
- **Hook:** starts at its parent and climbs to the first process with a terminal; for Codex it stops at a `codex` without one, as on Linux (`key_linux.go:57-73`), because its background program serves every screen. Whether Codex does that on a Mac too: **[Mac]**. If it runs hooks inside the screen's own process, the climb finds the terminal at once.
- Terminal, iTerm2, VS Code's terminal and tmux each give every tab or pane its own session. Two tmux windows showing the same pane are one terminal, which is right. **[Mac]**: all four, once.

**D5. The hook's manager.** `chatupload/hooks_darwin.go`: this user's two tool folders and `toolhooks.LinuxItems("")`, the text with `$HOME/.local/bin/leorna`. Not `exec.LookPath` as on Linux (`hooks_linux.go:38-52`): an app from the Dock has the PATH `/usr/bin:/bin:/usr/sbin:/sbin` and would find nothing. `Switch.Program` is that link, so the page says when the command is missing.

**D6. The same folder in every spelling.** A Mac disk ignores letter case, `/tmp` is `/private/tmp`, and an accent can be stored in two forms. Go's `os.Getwd` gives the folder as it was typed (`$PWD`), and `EvalSymlinks` does not correct the case. New `toolconnector.MacFolder(folder) string`, text only: drop `/private` before `/tmp`, `/var`, `/etc`; one Unicode form (`golang.org/x/text/unicode/norm`, already vendored, becomes a direct line in `go.mod`); lower case. Used on a Mac only, in four places: `folderMatch`, `chat.SameDir`, `FolderHash`, and the folder-name check in `switch_locate.go:195-202` (any case, both Unicode forms).
- Text only on purpose: the helper must not open project folders, or macOS asks about Documents.
- On a disk that does tell `A` from `a` (rare, chosen by hand) two such folders count as one, as on Windows. A folder that is off then switches both off.

**D7. The app file.** `scripts/build-mac-app.sh`: `go build -mod=vendor -tags desktop,production` with the version stamp of `scripts/build-windows-client.ps1`, into `build/bin/Leorna.app` with an `Info.plist` (id `com.leorna.client`, program `leorna-client`, macOS 13 or newer, which Go 1.27 needs) and a signature without an account (`codesign --force --sign -`). For the Mac it is built on. An app built on the same Mac has no quarantine mark, so it opens without Apple's check.

**D8. No new window opening.** Continue shows the command with "Copy", as on Windows (`desktop/handoff.go:333`, `:668-674`). The usage-limit card shows its command. Opening a Terminal window for it is a follow-up.

**D9. What the MacBook decides.** After M0 the builder writes each answer into the README part and removes the branch that is not needed. What M0 may add, small: Claude Code's own note of a running chat (`~/.claude/sessions/<pid>.json`) has a start time in a form not seen yet (`toolconnector/internal/chat/add_other.go:12-21`); without it Leorna at worst asks about a closed chat. With the form known, `add_darwin.go` compares it with `P_starttime`.

### Every place with a rule per system

| Place | A Mac today | This card |
|---|---|---|
| `command/installer_other.go`, `place_other.go` | nothing | `installer_darwin.go`, `mac.go` (logic without a build tag) |
| `terminals/key_other.go` | unknown | `key_darwin.go` |
| `chatupload/hooks_other.go` | no hook | `hooks_darwin.go` |
| `chatupload/entry.go:39` | would say "leorna.exe and its PATH entry are gone" | words that fit a Mac |
| `startup/entries_darwin.go` | writes the LaunchAgent, does not load it; runs at the next login | refuses a read-only place |
| `startup/launch_other.go` | own session, outlives the app | same |
| `settings.go:183`, `switch_locate.go:195`, `chat.go:42`, `rule.go:189` | exact spelling | D6 |
| `application/run_tool_other.go` | the switch becomes the tool, found on the terminal's PATH | same; M0 looks |
| `application/tool_command_other.go`, `desktop/handoff.go:668` | command to copy | same |
| `application/open_tool_other.go` | "Open tool" of Integrations: "available on Windows" | follow-up |
| `limits/start_other.go`, `notify_other.go`, `replace_other.go` | card with a command, no notification | same, follow-up |
| `console_other.go`, `wsl_other.go`, `sources/wsl_other.go` | nothing to do | same |
| `terminal_darwin.go`, `terminal_unix.go` | a person at the terminal? | same |
| `internal/chat/add_other.go`, `add_unix.go` | adding to a chat with Codex's lock (`flock`); any program with the noted number counts as running | M0 looks, then D9 |
| `internal/chat/listed_other.go`, `login/filelock_unix.go`, `selfupdate/state.go`, `nativewrite/write.go:742` | right for a Mac | same |
| `nativewrite/write.go:823` | two file names that differ only in case count as two | follow-up (Sync, not switching) |
| `selfupdate/*`, `desktop/selfupdate.go:284` | checks in, never replaces itself | same, follow-up |
| `toolinstall/run_other.go`, `install.go:25` | "requires Windows" | same |
| Sign-in | the login keychain through `/usr/bin/security`, so the app, the helper and the command share it | M0 looks for questions of macOS |
| Finding the tools from the app | by their folders `~/.claude`, `~/.codex`, not the PATH (`claudecode.go:92-95`) | same |
| `cursor/usage.go:23` | has the Mac's place | same |
| Helper and sleep | the wait between rounds stands still in sleep; the first round without a network is tried again | the live criterion |

## Where the builder starts

- From the newest head of `feat/1k5ntzu0vgc-switch-back-continues-chat` that holds `daefacf` (1k5ntzu0vj1) and has a clean review. At planning time it does not (`0674732`; its builder merges `82479c7` and then vj1's head next). If the joined branch of all five cards exists by then, from that one. `main` is never merged in.
- Branch `feat/1k5ntzu13x7-switch-on-mac`, own worktree.
- Tasks 1 to 6 touch files of their own, so they can start on "go" from `0674732` and be moved up later.
- Files other cards still change: `terminal_pick.go`, `switch.go`, `switch_locate.go`, `sources/sources.go`, `toolconnector/codex/chats.go`, `claudecode/chats.go`, `internal/chat/changed.go`, `origin.go`. This card changes only `switch_locate.go` of these, about 8 lines, in task 6.

## Tasks

Test first, one commit a task. Tests without a build tag run on Linux too, with scratch homes.

**M0. The first look at the MacBook, right after tasks 1 to 3** (they give a first working build). See "The run on the MacBook". Nothing after task 3 is final before M0's answers are in.

1. **`scripts/build-mac-app.sh`** (D7) and `scripts/test_build_mac_app.py`: the program's name is not `leorna` in any case, the plist reads as XML, the version words are the ones of the Windows script. `go build` itself only on a Mac.
2. **`terminals/key_darwin.go`** (D4); `key_other.go` gets `&& !darwin`. `key_darwin_test.go`: on a pseudo-terminal of its own (`/dev/ptmx` with `TIOCPTYGRANT`, `TIOCPTYUNLK`, `TIOCPTYGNAME`; no cgo, no new package), the cases of `key_linux_test.go`. Type check from Linux: `CGO_ENABLED=0 GOOS=darwin GOARCH=arm64 go vet ./chatupload/terminals ./chatupload`, and `amd64`.
3. **`command/mac.go`** (link, block, record, foreign file, read-only place, `Report`) and `installer_darwin.go`; `installer_other.go` and `place_other.go` get `&& !darwin`. The tests of the first three criteria, in `chatupload/command/mac_test.go` and, for `remove` as a whole, `chatupload/mac_remove_test.go`. `mac.go` takes the home, the shell, the asking of the shell and the read-only check as fields, so Linux runs it all.
4. **`hooks_darwin.go`** (D5), `hooks_other.go` gets `&& !darwin`; the words in `entry.go`; `pinProductionHooks` in `hooks_wiring_other_test.go:16-23` now expects a manager on a Mac; the skip in `desktop/terminal_hook_window_test.go:28`.
5. **`startup/entries_darwin.go`** refuses a read-only place (D3).
6. **`toolconnector/mac_folder.go`** (D6) and its four callers behind one variable `onMac`, which tests set. Table test with ASCII, accents in both forms, `/private/var`, a folder named `/privateer`.
7. **The Mac side of the shared test tools:** `switchInTerminal`, `privateTakesThisTerminalsChat` and the real-tool helpers have a Linux build tag because they use `/proc` and Linux pseudo-terminals (`switch_terminal_other_test.go`, `private_terminal_other_test.go`, `real_tools_ac_test.go:1`). Give them a Mac version; keep the test names. tmux drives the real tools there too.
8. **The Mac tests** of criteria 4 to 6 and 8 to 10, in files that use no new symbol, so the old code fails test by test. In the test of criterion 8 the chat of this terminal is the older one of two, so taking the newest fails. The test of criterion 10 loads a copy of the written entry with another label and a scratch home, `launchctl bootstrap gui/<uid>`, and always `bootout`s it.
9. **README:** the parts "macOS and Linux", "Later" and the hook's; what M0 showed.
10. **Gates** on the PC: `make check`, `node --test scripts/*-ui.test.cjs`, the Windows vet as before, both Mac vets. On the MacBook: `make check` with `TMPDIR` in a real folder (known: a test fails on `/var` against `/private/var`), compared by name with the same run on the old code.

Deliberate breaks that must turn a test red: the device name as the key; `kern.boottime`; no stop at `codex`; "refused" taken for "ended"; the link not renewed; the block added twice; the last line break lost; a foreign file overwritten; `/privateer` cut; case ignored on Linux; the read-only check gone; `LookPath` for the hook.

## The run on the MacBook

This session can't reach the MacBook. Claude Code on the MacBook does the run; the orchestrator writes its brief `briefs/switch-on-mac-mac-run.md` after "go" (this plan syncs, `evidence/` does not).

**What Justin does by hand**
1. On the PC: "go", and "push" for the branch (Q1).
2. On the MacBook, in Terminal: `cd ~/Leorna/leorna-client && claude`, then one line: `Read ~/.hermes/plans/leorna/briefs/switch-on-mac-mac-run.md and do it.` The setup is pulled when the session starts.
3. For Q2 A: type `/mcp`, choose `computer-use`, Enable, and allow the two permissions macOS asks for (seeing the screen, controlling the Mac). Start Claude Code again if it says so. Allow the Leorna app when the agent asks.
4. In the Leorna window: type the address of your own test server and press "Approve" in the browser. The agent can only look at browsers, and the address is never written down.
5. At the very end: restart the MacBook, write in a chat, close the lid for ten minutes, write again, and look at "What uploads" (the live criterion).
6. Take the permission of step 3 away again.

**What the agent on the MacBook checks and installs:** macOS 14 or newer (screen control needs it; docs read 2026-12-23), an interactive session on a Pro or Max plan, `xcode-select -p` (Apple's command line tools), `go version` (any since 1.21 fetches 1.27.5 itself), `tmux` (`brew install tmux`), Claude Code and Codex with their versions. Notes say Go and an earlier client build worked on this Mac in October; Apple silicon. Wails' own tool is not needed. The branch comes with `git fetch` into a new worktree; `main` stays.

**How it stays away from his own chats**
- A scratch home, `HOME=<scratch>`, for the app, the helper, both tools and the shells; made-up chats; stand-ins for the AI as in `real_tools_ac_test.go`; `check_for_update_on_startup = false` for Codex.
- The Dock's surroundings are copied with `env -i HOME=… USER=… SHELL=/bin/zsh PATH=/usr/bin:/bin:/usr/sbin:/sbin`.
- **The keychain is the catch.** With a scratch home macOS finds no keychain, and sign-in fails (proven 2026-10-22). So M0 first makes one inside the scratch home (`security create-keychain`, `list-keychains -s`, `default-keychain -s`, `unlock-keychain`, all with that `HOME`) and compares his real `security list-keychains` and `default-keychain` before and after. **If they differ: put them back and stop.** If sign-in still fails, ask Justin before anything runs in his real home.
- Real tools can start helpers of their own: stop them by number at the end; nothing else is stopped.

**M0, in this order**
1. The gates on the old code, so later failures can be told apart.
2. Build the app. Start the command through a link and time `leorna version` 20 times: it loads the window's libraries too **[Mac]**. The hook has 5 seconds; above 0.5 seconds in the middle, stop and report, because then the app should bring the small `cmd/leorna` along.
3. The terminal facts with this program (`_macprobe/main.go`, never committed), run in two tabs each of Terminal, iTerm2 if there, VS Code and tmux; from the hook of a real Claude Code; and from the hook of two real Codex screens:

```go
package main

import (
	"encoding/json"
	"os"
	"syscall"

	"github.com/LeornaAI/leorna-client/chatupload/terminals"
)

func main() {
	typed, _ := os.Getwd()
	real, _ := syscall.Getwd()
	_ = json.NewEncoder(os.Stdout).Encode(map[string]any{
		"boot": terminals.Boot(), "here": terminals.ThisTerminal(), "claude": terminals.HookPlace("claude-code"),
		"codex": terminals.HookPlace("codex"), "screens": terminals.OpenScreens("codex"), "typed": typed, "real": real})
}
```

   Expected: two tabs, two keys; the hook's key is its tab's key; the boot id is the same in every terminal and at every run, and another one after a restart (the agent notes it before Justin's step 5 and reads it again in the next session).
4. `cd` into a folder with the wrong case and start both tools: which spelling do they record?
5. Claude Code's record of a running chat: the names and forms of its fields, no values of his. Codex's lock file: does `flock` see it?
6. The main use at the top of this plan, once, as a person would, with a chat of 20 MB or more, several days old and summarized. A picture of each step.
7. Which questions macOS asked, by picture. Expected: a notice that Leorna can run in the background, nothing about Documents.

M0's report says for each point: works, broken or confusing. A fixer on the MacBook repairs, commits and pushes (Q1), and the PC's session goes on with the next review.

**Later runs:** the first live run before review 1, then after the reviews the verifier and the blind auditor. For criteria 4 to 6 and 8 to 10 these two run on the MacBook, each as a fresh agent there, with the old code in a second worktree for the red half. Criteria 1 to 3 and 7 run on both. Only the main session on the MacBook is sure to have screen control; whether its agents have it too is not written in the docs, so it does the clicking.

**Evidence** stays on the MacBook in `~/.hermes/plans/leorna/evidence/1k5ntzu13x7/`. What the PC needs (test logs, `ac.json`, a few small pictures without address, email or computer name) goes to `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/`, which syncs.

**Live check (agent), per criterion**

| Criterion | On the MacBook, real app, Justin's test server |
|---|---|
| 1 | Start the app, open a new tab, `leorna version`; the start file before and after |
| 2 | `remove`, then compare the files' SHA-256 with those from before the first start |
| 3 | Move the app to another folder and start it; start it from a read-only disk image made with `hdiutil` |
| 4 | Two tabs, two Claude Code chats, switch in the older one; then `leorna private` |
| 5 | Two Codex screens in one folder; a new tab; the command from an agent's shell |
| 6 | Switch it on in the app, start both tools, `leorna hooks status`, off |
| 7 | The switch from `~/project` for `~/Project`; that folder off, new message, count on the server unchanged |
| 8 | The main use at the top, three rounds, read top to bottom |
| 9 | Continue, Share, Import by clicking |
| 10 | Close the app, write, count on the server; the entry loaded by `launchctl` |
| 11 | Justin |

## What this PC can prove, and what only a Mac can

- **PC:** link, block, remove, record, read-only rule, folder spelling, the pick with made-up facts; type check and linking for both Macs.
- **Only a Mac:** everything about terminals, the hook with the real tools, the app window, keychain, launchd, macOS' questions, the time a start takes. An Intel Mac is built (`GOARCH=amd64` on the MacBook), not used.
- CI has no Mac and stays as it is, so a later story can break the Mac without a red light: follow-up 5.

## Risks

- **M0 may turn something over.** Most likely: the keychain in the scratch home, the start time of the command, how Codex runs hooks. Each has its way out above; none leads to a wrong chat.
- **The id of a computer's start is not promised by Apple.** Missing means Leorna asks.
- **The hook's line is synced between Justin's computers.** Off on one computer takes it off the other at the next sync. True today between PC and Mac; he should know.
- **A new Mac app without an Apple account** can make macOS ask again after each new build. Only on test computers.
- **Uncommitted work next door:** `switch_locate.go` moves while this is built; this card's part there comes last.

## Assumptions

- "Mac" is Apple silicon with macOS 14 or newer for the test, macOS 13 or newer for the app.
- zsh is his shell; bash and fish are covered by tests, not live.
- "If Leorna cannot be sure, it shows a list" (card) is taken as the rule that Windows and WSL have today (`chatupload/switch.go:666-690`, `terminal_pick.go:336-370`): with only one chat changed lately it says it is not sure and takes the newest. Another rule for the Mac alone would confuse the team.
- `remove` stays a command, as on Windows; no button. The app writes everything again at its next start, as there.
- Codex asks once to trust the hook; that is Codex's own question.

## Follow-ups (no new cards)

1. A Mac app to download: Apple developer account, signature, Apple's check, Intel and Apple silicon in one file, icon, release script.
2. Leorna updates itself on a Mac.
3. The usage-limit notice as a macOS notification, and opening Terminal from it; "Open tool" in Integrations.
4. Tidying up when the app is dragged to the Trash.
5. The Mac type check in `make check`.
6. Sync: two file names that differ only in letter case on a Mac.
7. The command and the hook on plain Linux.

## Size

About 600 lines of program and 900 of tests, 12 new files, about 10 small edits. The writing is the short part; the checks and the runs on the MacBook take most of the time. For scale: 1k5ntzu0vj1's full chain of checks alone is planned at 2 to 2.5 hours on this PC (hand-off note, 2026-12-23 11:22).
