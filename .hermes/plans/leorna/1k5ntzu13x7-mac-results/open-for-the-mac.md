# 1k5ntzu13x7: what only the Mac can answer (builder, for M0 and the fixer there)

Each row is one fact about macOS that the code takes for granted. "Right" means nothing changes. Paths are in the worktree. The `_macprobe` of the plan (M0 step 3) answers rows 1 to 8.

## The terminal
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 1 | `kern.bootsessionuuid` can be read without rights, is the same in every process, and is new after a restart | `chatupload/terminals/key_darwin.go:16` (`Boot`) | Empty: no terminal is ever known, and the command says so first. Then take another id of the start in this one function. |
| 2 | A normal user may read `kern.proc.pid` and `getsid` of root's `login`, the first process of a Terminal tab | `key_darwin.go:72` (`readProcess`) | The start time in the key becomes 0: a closed tab is then never "ended", and a new tab with the same number could take its chat. Take the start time of the first process of the tab that may be read. |
| 3 | `kern.proc.uid` lists all processes of the user with a name | `key_darwin.go:57` (`OpenScreens`) | No Codex screen is found: a Codex terminal always gets the "no record" line. |
| 4 | The process name of Codex is `codex`, or starts with `codex-aarch64` or `codex-x86_64` (Homebrew's file) | `chatupload/terminals/mac.go:33` (`isCodex`) | Add the name that is really there. One line and its table row in `mac_test.go`. |
| 5 | Codex runs its hooks from a background program with no terminal; the walk stops there | `mac.go:59` (`keyFrom`) | If each screen runs its own hook, the walk finds the terminal by itself and nothing changes. If the background program *has* a terminal, two screens get the same key: `keyFrom` must then stop at it as well. Look at the hook of the **second** screen. |
| 6 | The access time of `/dev/ttysNNN` moves when somebody types | `key_darwin.go:98` (`typedAt`) | It returns 0 or an old time: two Codex screens in one folder always give the list, never a guess. Nothing wrong is taken. |
| 7 | `proc_info` gives the current folder of another process of the user (2352 bytes, path at 152) | `key_darwin.go:108` (`folderOf`) | "" for every process: as row 3. |
| 8 | Terminal, iTerm2, VS Code and tmux give each tab a session of its own | `mac.go:82` (`sessionKey`) | Two tabs with one key would take each other's chat. **Stop and report.** |

## The command and the app
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 9 | A disk image and the hidden place of an app opened in Downloads are mounted read-only (`MNT_RDONLY`) | `chatupload/startup/readonly_darwin.go:11` | The app would leave an entry and a link to a place that goes away. Add the test for `/AppTranslocation/` in this one function. |
| 10 | `leorna version` through the link starts in under 0.5 s (the program loads the window's libraries) | `chatupload/command/mac.go`, `scripts/build-mac-app.sh` | Over 0.5 s in the middle: the app brings the small `cmd/leorna` along (one more `go build` in the script, and the link points to it). |
| 11 | zsh, asked by the app without a terminal, prints the same PATH as a new tab | `chatupload/command/mac_shell_unix.go:44` | If its start files wait for a terminal, the question ends after 5 seconds without an answer. Leorna then adds its lines to `~/.zshrc` all the same (plan D2; they change nothing when the folder is on the PATH already). Only with `ZDOTDIR` set in such a start file would that be the wrong file. |
| 12 | The helper stays able to run from a read-only place without an entry (it is still started, as before) | `chatupload/startup/entries.go` (`Ensure`) | It can keep a disk image busy, so that it does not eject. Then do not start it from such a place. |

## The tools
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 13 | Claude Code's record of a running chat has a start time in a form not seen yet; until then any program with that number counts | `toolconnector/internal/chat/add_other.go:15` (`programRuns`) | With the form known: `add_darwin.go` compares it with the process's start. Today Leorna can at worst ask about a chat that is closed. |
| 14 | Codex locks an open chat so that `flock` sees it | `toolconnector/internal/chat/add_unix.go:29` (`tryLock`) | If it uses another lock, the switch back can write into an open chat. **Stop and report.** |
| 15 | A folder entered in the wrong case or accent form is recorded as typed, by both tools; Leorna compares the names without case and in one accent form | `toolconnector/mac_folder.go`; `chatupload/switch.go:1091` (`folder`) | If a tool records the real spelling, nothing changes: both compare equal. |
| 16 | Claude Code names a chat's folder after the spelling it recorded | `toolconnector/claudecode/chats.go` (`MacProjectOf`; until 2026-12-26 `projectFolderNames` in `chatupload`) | Another name: the chat is not found from the other spelling. Add the name there. |

## What macOS asks
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 17 | The helper causes no question about Documents, Desktop or Downloads | `chatupload/runner.go:575` asks `ProjectAt`, which does `os.Stat` and `EvalSymlinks` on the **project folder** (`application/usage_binding.go:16`, `application/sync_store.go:221`) | **The likeliest open point for criterion 10.** Looking at a folder's own entry normally asks nothing, but it is the one place where the helper touches a project. If macOS asks: on a Mac compare the text only, and leave the folder alone. |
| 18 | Sign-in works in a scratch home once a keychain was made there | the plan's "The keychain is the catch" | See the plan: put the lists back and stop. |

## The tests themselves
- `LEORNA_MAC_APP=<whole path of Leorna.app>` must be set for `TestMacAC9…`, or its part about the app file is **skipped**. `LEORNA_REAL_TOOLS=1` (and `LEORNA_REAL_TOOLS_SCRATCH`, a folder outside the home) must be set for `TestMacAC8…`. A SKIP is no proof.
- `TestMacAC9…` runs the window's own code with the Dock's PATH and pastes the shown line into zsh. It does not click: Continue, Share and Import by clicking are the live check.
- `TestMacAC10…` loads a copy of the entry as `com.leorna.chat-upload.test-<number>` and takes it out again. If it stops half-way: `launchctl bootout gui/$(id -u)/<label>`. It cannot see whether macOS asked something, and its stand-in sign-in has no `ProjectAt`, so row 17 is **not** in it: only the built app shows that.
- The old code for the red half of criteria 4 to 6 and 8 to 10 is `4477ecf` with these test files laid over it. With `SRC` (this branch's checkout) and `OLD` (a new folder) set, in bash or zsh:
  ```
  NEW=$(git -C "$SRC" rev-parse HEAD)
  git clone -q --no-checkout "$SRC" "$OLD" && cd "$OLD" && git checkout -q --detach 4477ecf
  rm chatupload/private_terminal_linux_test.go chatupload/switch_terminal_linux_test.go chatupload/terminal_linux_test.go
  git checkout "$NEW" -- $(git diff --name-only --diff-filter=AMR 4477ecf "$NEW" -- ':(glob)chatupload/*_test.go' ':(glob)desktop/*_test.go' | grep -vE '/mac_(folder_ac|no_terminal|hooks|remove)_test\.go$')
  ```
  The four files it leaves out, and the tests in the smaller packages, use new parts of the program and do not compile there: their old side is in the lists of deliberate breaks (`breaks-*.py`). Type-checked here for both Macs; not run on one. Criterion 10 may be green on the old code, because the entry and the helper were there already; what was missing is the app.
- Hard links: the tests give the test program the name `codex` with a hard link, or a copy when the temporary folder is on another disk (`chatupload/pty_darwin_test.go:57`). A symbolic link would not do.
- The locale `en_US.UTF-8` (`pty_darwin_test.go:17`) and `kern.procargs2` with the environment of the user's own programs (`:84`) are needed for the clean-up after the real tools.
