# MACBOOK RUN brief: 1k5ntzu13x7, switching chats from the terminal works on Mac

**STATUS: NOT READY. The branch was taken off GitHub again on 2026-12-23. If this line is still here, tell Justin "the PC is not ready yet" and stop.**

You are the Claude Code session on Justin's MacBook. For this job **you are the live checker, not the orchestrator**: you do the steps and the clicking yourself, because only this session is sure to have screen control. A fix in the code goes to a fixer agent (Opus 5.6, effort high) you start here. Ask for `/model opus` and `/effort high` if this session runs on something else. Talk to Justin in short, plain English.

**The three rules of this run:** (1) nothing opens his real Leorna, chats or settings; (2) after each step the guard says "all as before", or you put back what it names before you go on; (3) a question to him only where this paper says so, and all of them in one message.

**Read first:** the plan `~/.hermes/plans/leorna/1k5ntzu13x7-switch-on-mac.md` (approved 2026-12-23 with every ⭐ A), above all "The run on the MacBook" and "Design"; skills `leorna`, `systematic-debugging`; `leorna/references/live-acceptance-setup.md`.
**Branch:** `feat/1k5ntzu13x7-mac-joined`, head `4a2bbfb4e4a0c98086b98a58622427be555971d9`. It is the Mac work on top of the final version of the other cards, so what you test is what ships. The Mac work alone was `4aaaa6ae033f1049198b56480fe89011415993c2`; the old code for comparisons is `4477ecf73b679ccca569c6220a41bdc9d0351c1c`. Both are in the same file.

## How the branch gets onto the MacBook: one file
The branch is on no server. It is in one file on the PC, a git bundle (13MB, the whole history, nothing else is needed):
`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu13x7/1k5ntzu13x7-mac-joined-4a2bbfb.bundle`, in Windows' Explorer `\\wsl.localhost\Ubuntu\home\justin\.hermes\plans\leorna\evidence\1k5ntzu13x7\`. That folder does not sync. Justin copies the file (USB stick, AirDrop or a cloud drive of his; he has not chosen yet) to `~/Downloads` on the MacBook. It is the company's code: no public link, and he deletes the copy on the way afterwards. Then, in zsh:
```
F=~/Downloads/1k5ntzu13x7-mac-joined-4a2bbfb.bundle
REPO=~/Leorna/leorna-client; W=$REPO/.claude/worktrees
shasum -a 256 "$F"
git -C "$REPO" bundle verify "$F"
git -C "$REPO" fetch "$F" feat/1k5ntzu13x7-mac-joined:feat/1k5ntzu13x7-mac-joined
git -C "$REPO" worktree add "$W/1k5ntzu13x7-mac-joined" feat/1k5ntzu13x7-mac-joined
git -C "$W/1k5ntzu13x7-mac-joined" rev-parse HEAD
```
`shasum` must say `331176e413108d4656c390fbe371ce869a20eed756af090ebdcd9839c0cf088c`, and the last line `4a2bbfb4e4a0c98086b98a58622427be555971d9`. Another checksum or another head: stop, the copy is not whole or not the right one. The way back: `git -C "$REPO" worktree remove "$W/1k5ntzu13x7-mac-joined"`, then `git -C "$REPO" branch -D feat/1k5ntzu13x7-mac-joined`, only once the results and any fixes are on the PC. `main` stays as it is, and an older worktree `1k5ntzu13x7-switch-on-mac` too: don't use it. Go must be 1.27.5 (`go.mod` names it).

## This run is M0, the first look
Do the plan's section "M0, in this order", points 1 to 7, and "The tests, in this order" below as its point 1. **First do "Before anything starts" and "The scratch home" below.** Where the plan and this paper differ, this paper counts. Nothing else is judged yet. For each point: **works, broken or confusing**, with the measured facts.
The builder's list of 18 facts only a Mac can answer (file, line, what changes for each answer): `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/open-for-the-mac.md`. Its line numbers are those of the Mac work alone; the functions have the same names. Answer each one you can; **rows 17 and 19 first** (rows 19 to 22 are new, below).
Write down in any case, because the PC waits for these answers:
1. How long `leorna version` takes through the link (20 times, the middle one). Over 0.5 s: stop there and report.
2. The probe's output in two tabs each of Terminal, iTerm2 if it is there, VS Code and tmux; from the hook of the real Claude Code; from the hook of two real Codex screens. Does Codex run its hooks inside the screen's own process or in a background program?
3. The access time of `/dev/ttys<nnn>`: does it move when something is typed there?
4. Which spelling of the folder each tool writes down after `cd` with the wrong letter case.
5. The names and forms of the fields in Claude Code's note of a running chat (no values); whether `flock` sees Codex's lock.
6. The read-only check: what an app started from a disk image and from the hidden place reports (the safe way is in "The scratch home").
7. Every question macOS asked, by picture, with the name of the program it names.
8. Rows 19 to 22 below; for row 19 above all **what went up**, not only what was held.
9. The main use at the top of the plan, once, like a person: a made-up chat of 20 MB or more, several days old, summarized; two tabs; the older chat is the one that must be taken. A picture of each step.

## What this head has and hasn't
- Build with `scripts/build-mac-app.sh` (makes `build/bin/Leorna.app`). Starting the app writes `~/.local/bin/leorna`, `~/Library/LaunchAgents` and, only when a new tab doesn't find the folder, three lines at the end of the shell's start file. **So always start it with the scratch home**, by its program file in a scratch tab, never by a double click or `open` (those use his real home). Undo in that scratch home: `<app>/Contents/MacOS/leorna-client --chat-upload-helper remove`. The entry it writes there is never loaded as it is: launchd ignores the scratch home, and the helper would start with his real chats. Row 19 loads a copy, in the one safe way.
- The terminal hook, folders in every spelling and all Mac tests (`TestMacAC1` to `TestMacAC10`) are in; on Linux they are green, on a Mac nothing has run yet. Stop and report if row 8 or row 14 of the builder's list is wrong.
- New since the Mac work alone: a folder's answer also counts below it and behind links, forks of a private or switched-off chat are held, a switch says when it could not read something, and Leorna goes back into his own chat instead of making a copy each time. These were made for Windows and Linux; on a Mac they are checked with made-up spellings only.
- Never built or run on a Mac before today: a build error is a finding, not your mistake. Type check and `go vet` for both kinds of Mac were clean on the PC.

## Four more facts only the Mac can answer
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 19 | The helper may look at the entry of a project folder in Documents, Desktop or Downloads, and of a folder below it, without a question and without a refusal. For each folder a chat names it follows links, part by part (`os.Lstat`, `os.Readlink`) | `chatupload/below.go`, `follow` | **It asks:** as row 17, one more place. **It is refused** ("operation not permitted"): the folder counts as unknown. Then some chats are held that should go up, and some may go up that should not. Both are measured in "Row 19" below. |
| 20 | `/tmp`, `/var` and `/etc` are links to the same names in `/private`, so looking behind them finds the same folder and nothing is held | `below.go`, `throughLinks`; `toolconnector/mac_folder.go` | A chat in `/tmp/x` would count as one that a link leads out of. `TestMacAC7…` shows it. |
| 21 | When Leorna opens no tool itself, the line "Ready. Continue with: …" has no `cd` in front if the folder differs only in spelling; Claude Code finds the chat all the same, because the disk ignores letter case | `chatupload/switch.go`, `ready` | Claude Code says that there is no such chat. Then put the `cd` there on a Mac. |
| 22 | A project path with an accent is found whichever of its two forms the folder window, the shell and the tools use | `toolconnector/claudecode/chats.go`, `MacProjectOf`; `toolconnector/mac_folder.go` | Continue and Share show no Claude Code chat of that project. In zsh make `$S/home/a/$'B\u00fccher'` and `$S/home/b/$'Bu\u0308cher'`, one made-up chat with each tool in each. Choose each folder in the app's own folder window: both lists must show the chat, and `leorna switch` in each must take it. Write down which form each of them recorded (`ls ~/.claude/projects` in the scratch home: `B-cher` or `Bu-cher`). |

## Row 19, step by step
macOS protects only his **real** Documents, Desktop and Downloads. A made-up "Documents" in the scratch home would say "asks nothing" and prove nothing. So this step needs one new, empty folder in his real `~/Documents`, and only with his yes (question 2). No yes: leave row 19 out, and write "not measured".

**First the copy of the entry**, with its own label and the scratch home written into it. A harmless program tries it first, because the helper would open his real `chats.db` in the moment it starts with the wrong home:
```
L=com.leorna.chat-upload.m0; U=gui/$(id -u); ENTRY="$S/home/Library/LaunchAgents/com.leorna.chat-upload.plist"
cp "$ENTRY" "$S/$L.plist"
plutil -replace Label -string "$L" "$S/$L.plist"
plutil -replace EnvironmentVariables -json "{\"HOME\":\"$S/home\",\"CFFIXED_USER_HOME\":\"$S/home\"}" "$S/$L.plist"
cp "$S/$L.plist" "$S/$L-try.plist"
plutil -replace Label -string "$L-try" "$S/$L-try.plist"
plutil -replace ProgramArguments -json "[\"/bin/sh\",\"-c\",\"echo \$HOME > $S/home-said\"]" "$S/$L-try.plist"
plutil -p "$S/$L.plist"; plutil -p "$S/$L-try.plist"
```
Read both before the next lines:
```
launchctl bootstrap "$U" "$S/$L-try.plist"; sleep 3; cat "$S/home-said"; launchctl bootout "$U/$L-try"
```
`home-said` must be exactly `$S/home`. Anything else, or no file: stop, load nothing more.

**Then the helper.** The app in the scratch home is closed and its helper stopped by its number, or the new one ends at once with "already running":
```
launchctl bootstrap "$U" "$S/$L.plist"; sleep 3
PID=$(launchctl print "$U/$L" | awk '$1=="pid"{print $3; exit}'); lsof -p "$PID" | grep -E 'chats\.db|Application Support/Leorna'
```
Every line must lie in `$S/home` (or `/private` in front of it). One line outside, or no line: `launchctl bootout "$U/$L"` at once, then the guard. The way back in any case: `launchctl bootout "$U/$L"`, and `launchctl print "$U/$L"` must then say that it could not find the service.

**Then the project and the measuring.** `D=~/Documents/leorna-m0-try; mkdir "$D" "$D/open" "$D/secret"`. If the name is there already, take another one. The folders stay empty: no real or made-up chat is written there. When this `mkdir` makes macOS ask, it asks for the *terminal* program, not for Leorna: Justin answers that one with yes, and it does not count. A shortcut in the scratch home: `ln -s "$D/secret" "$S/home/short"`. Write the made-up chats as files in the scratch home: copy one that a tool made there, give it a new id (`uuidgen`, in lower case, in the name and in the lines) and put the new folder in place of the old one. So no tool has to open Documents, and only Leorna can be what macOS asks about.

Each row with a chat of Claude Code and one of Codex, all new, and with the uploads of the scratch helper set to `mode all`:

| Chat works in | Switched off | Must be | Write down |
|---|---|---|---|
| `$D/open`, then `cd` to `$D/open/sub` (not there) | nothing | goes up whole | sent / held |
| the same | another folder, `$S/home/other` | goes up whole | sent / held |
| `$D/secret` | `$D/secret` | nothing goes up | how many went up |
| `$S/home/short`, from its first message | `$D/secret` | nothing goes up | how many went up |
| `$D/open` | only this one switched **on**, `mode folders` | goes up whole | sent / held |

"Went up" is what the server has: look at "What uploads" and the chat's page, not only at the helper's words. Anything that went up in rows 3 or 4 is the most important find of the whole run: stop the helper, tell Justin.

**When macOS asks for Leorna:** take a picture and touch nothing. Justin presses **Don't Allow**; then all five rows once more with new chats. That is the case the PC cannot make: which chats go up, and which are held, when macOS refuses. Look then as well at two known holes, which are expected to go up: a shortcut *inside* Documents (`ln -s "$D/secret" "$D/short"`, chat in `$D/short`, `$D/secret` off), and the folder switched off by the shortcut's name (`$S/home/short` off, chat in `$D/secret`). **When macOS does not ask,** these refused rows cannot be made: write "macOS never asked, nothing was refused". Don't look for another way to get a refusal.

**The way back:** the helper out (above); in Leorna delete the uploaded made-up chats, by their exact ids; `rm "$D/short"` if you made it; `rmdir "$D/open" "$D/secret" "$D"`. Only `rmdir`: it refuses when something is in there, and then you ask. If Justin pressed something for Leorna, the answer stays in System Settings → Privacy & Security → Files and Folders. With his yes, and only if Leorna was not in that list before: `tccutil reset SystemPolicyDocumentsFolder com.leorna.client`. That forgets Leorna's answer about Documents and no other program's.

## The tests, in this order
In the new worktree, with `S` from "The scratch home". The programs get an empty home, Go itself keeps its caches. The variables `T` takes away lead past that home; VS Code's own terminal sets `ZDOTDIR` to his real one, and then a test would write into his `~/.zshrc`. So run a test only through `T`:
```
T() { rm -rf "${S:?}/h"; mkdir -p "$S/h"; env -u CLAUDE_CONFIG_DIR -u CODEX_HOME -u ZDOTDIR -u XDG_CONFIG_HOME -u BASH_ENV -u ENV go test -mod=vendor -count=1 -exec "env HOME=$S/h" "$@"; }
T ./chatupload/command ./chatupload/terminals ./chatupload/startup ./chatupload/toolhooks ./toolconnector/...
T -v -run '^TestMac' ./chatupload ./desktop
T -timeout 40m ./chatupload
T -timeout 40m ./desktop
```
1. The small packages first: they also run what only a Mac can run.
2. `TestMac…`: `LEORNA_MAC_APP=<whole path of Leorna.app>` for the part of AC9 about the app file; `LEORNA_REAL_TOOLS=1` and `LEORNA_REAL_TOOLS_SCRATCH=<folder outside the home>` for AC8. Without them they **skip, and a skip is no proof**. AC8 starts the real tools: only after the check of the connections below.
3. All of `./chatupload` and `./desktop`. Most files of the other cards were only ever run on Linux and Windows, and some of them now run on a Mac for the first time. Tests that need a server of their own (`LEORNA_E2E_…`) skip here; they ran on the PC. A red one: note its name, its lines and whether the Mac or the test is wrong. Don't repair a row of tests in M0.
4. Then the guard's `check`. `TestMacAC10…` loads an entry `com.leorna.chat-upload.test-<number>` and takes it out itself; `launchctl list | grep com.leorna` must not show one any more. If it does: `launchctl bootout gui/$(id -u)/<that label>`, never the one without `.test-`.

**The old code**, for the red half of criteria 4 to 6 and 8 to 10: the recipe at the end of the builder's list, with one change. Not this head's test files but those of the Mac work alone, because the newer ones use parts the old code does not have. So `SRC` is this worktree, `OLD` a new folder, and the first line is `NEW=4aaaa6ae033f1049198b56480fe89011415993c2`. Type-checked on the PC for both kinds of Mac.

## Before anything starts: his own things stay untouched
**One message to Justin with every question** (then none until the sign-in):
1. "I copy your shell's start files, the settings files of Claude Code and Codex and Leorna's own folder to a folder on this Mac only you can read, so that I can put them back if something goes wrong. I don't look into them, and at the end I delete the copy. Is Leorna closed?"
2. "May I make one empty folder `leorna-m0-try` in your Documents, and delete it at the end? Without it I can't find out whether macOS asks about Documents." (If his Documents are in iCloud, the empty folder shows up there too for that time.)
3. "The real Codex tries two addresses of its own when it starts, `chatgpt.com` and `raw.githubusercontent.com`, from a made-up home without your sign-in and without a real chat. May it?" No answer: leave out what needs the real Codex and say so.
4. Only if `tmux` is missing: "May I run `brew install tmux`?"

And tell him: "If macOS asks something, don't press anything; I tell you what it is."

**The guard** is `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0-guard.sh`. Read it once; it was tried on the PC in made-up homes and with the Mac's old bash (3.2), not yet on a Mac. It works on his real files, so it is the only thing that runs with his real home:
- `m0-guard.sh before`, after his yes and after the setup was pulled, before anything is built or started. It copies the files to `~/leorna-m0-backup` and notes the checksums, the two keychain settings and the number of chats. A start or settings file of his that is a link (into a dotfiles folder) is copied with the file it leads to, and `back` puts both back. "Only the link itself can be put back" names what it cannot do that for: Leorna's own command is expected there; for anything else tell him the name and ask before you go on. "NOT whole" or "has its folder open": stop there ("NOT whole": `m0-guard.sh done` takes the half copy away again). If only Leorna's helper still runs, ask him; he can close it with `launchctl bootout gui/$(id -u)/com.leorna.chat-upload` and gets it back with `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.leorna.chat-upload.plist`.
- `m0-guard.sh check` **after each step**: after the build, the tests, the keychain, the first start of the app, each real tool, row 19, and at the end. Among its places are the window's own data in `~/Library` (`WebKit`, `Caches`, `HTTPStorages`, `Preferences`, `Saved Application State`), which macOS may keep by account and not by home: if one of these changes, that is a finding for `m0.md`.
- Something is different: stop your programs. If Justin may have changed it himself (or Claude Code its own `settings.json`), ask him. Otherwise `m0-guard.sh back "<name>"`, then `check` again, and write down which step did it. `back` sets aside what was there, in the backup folder. "NOT put back": stop and tell him.
- `chats` among the names means that chats are gone. Claude Code itself deletes its chats after 30 days, so this can be nobody's fault: ask him; there is no copy of chats.
- `m0-guard.sh done` at the very end. It deletes the copy only when all is as before and nothing is set aside. Otherwise it names what is different and each version set aside (`found/…`) and stops. Ask him about all of them in one message, by name: is it your own change, and may the version set aside go? A version set aside that he wants: he copies it out of `~/leorna-m0-backup` himself. Then `m0-guard.sh done "<name>" "<name>"` with exactly the names he said yes to. Never a name he has not answered.

- Everything else runs in the scratch home, with made-up chats and stand-ins for the AI. His real `~/.claude`, `~/.codex`, `~/.zshrc`, chats and Leorna settings: never written, never printed, and copied by the guard alone. **Leorna's own folder above all:** this version writes its `chats.db` in a newer form, so it must never open his real one.
- Never run `claude` or `codex` with his real HOME, not even `--version`; this session itself is the only exception. Don't update his tools: Claude Code gets `DISABLE_AUTOUPDATER=1` and `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1` each time.
- A test tool never gets a way to the real AI services: base addresses to the stand-in, `check_for_update_on_startup = false` for Codex, and look at the connections once (`lsof -i -a -p <pid>`). If one goes out: stop that program and say so. **Known from the PC:** even with a made-up home and the stand-in, Codex tries two addresses of its own at its start, `chatgpt.com` (its remote control) and `raw.githubusercontent.com` (a tip to show). On the PC it ran in a closed network and got nowhere; the MacBook has no such thing yet. That is question 3 above; without his yes no real Codex starts.
- **Keychain:** in "The scratch home" below, with the guard right after it.
- Stop only programs you started, by number. No restart, no sleep, no change in System Settings; Justin does those himself. A question of macOS is answered by him, never by a click of yours.
- No admin password, no `sudo`.

## The scratch home
```
S=$(mktemp -d /private/tmp/leorna-XXXX); mkdir -p "$S/home/Library/Preferences" "$S/home/Library/Keychains" "$S/tmp"
cat > "$S/tab" <<END
#!/bin/zsh
# a tab in the scratch home: nothing of his surroundings comes along
cd "$S/home" && exec env -i HOME="$S/home" CFFIXED_USER_HOME="$S/home" USER="$USER" LOGNAME="$USER" SHELL=/bin/zsh LANG=en_US.UTF-8 \\
  TERM="\${TERM:-xterm-256color}" TERM_PROGRAM="\$TERM_PROGRAM" TMPDIR="$S/tmp" PATH=/usr/bin:/bin:/usr/sbin:/sbin "\${@:-/bin/zsh}"
END
chmod 700 "$S/tab"; "$S/tab" /usr/bin/env
```
`HOME` must be the scratch home, and nothing of his is in the list.
- **Each new tab or window for the run starts with `$S/tab`**, typed as its first line; in VS Code and tmux too (`tmux -L m0`, started in such a tab, so that no session of his is touched). A tab without it is in his real home: there you type nothing of Leorna, Claude Code or Codex. Before each start look once: `echo $HOME`.
- The tools in the scratch home: `mkdir "$S/bin"`, in it links to the real `claude`, `codex`, `node` (if Codex needs it) and `tmux`, and `echo "export PATH=\"\$PATH:$S/bin\"" > "$S/home/.zprofile"`. Never put his `~/.local/bin` on that PATH: a `leorna` of his could be in there.
- `CFFIXED_USER_HOME` is meant for the window's own data. Not proven; the guard shows it.
- **The keychain**, before the first sign-in. Each line runs in the scratch home, and the guard comes right after the third:
  ```
  K="$S/home/Library/Keychains/m0.keychain-db"
  "$S/tab" /usr/bin/security create-keychain -p m0 "$K"
  "$S/tab" /usr/bin/security list-keychains -d user -s "$K"; ~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0-guard.sh check
  "$S/tab" /usr/bin/security default-keychain -d user -s "$K"; ~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0-guard.sh check
  "$S/tab" /usr/bin/security unlock-keychain -p m0 "$K"
  ```
  The guard names `keychains`: `m0-guard.sh back keychains`, and stop the sign-in part. If sign-in still doesn't work with all as before, stop it too and ask Justin; nothing runs in his real home instead. The way back: `"$S/tab" /usr/bin/security delete-keychain "$K"`.
- **The read-only check without `open`.** `open` would start Leorna with his real home. Disk image: `hdiutil create -srcfolder build/bin/Leorna.app -format UDRO "$S/leorna.dmg"`, `hdiutil attach -readonly -nobrowse -mountpoint "$S/image" "$S/leorna.dmg"`, start the program in it from a scratch tab, `status`, then close it, stop its helper by number, `hdiutil detach "$S/image"`. The hidden place: `security translocate-create <whole path of a copy of Leorna.app in "$S">` prints such a place; start the program there from a scratch tab in the same way. If this macOS does not know that command or refuses it, write "not shown". Don't try a double click, and don't take a download mark off or put one on.

## What Justin does
0. He answers the one message of "Before anything starts", and any question macOS asks.
1. `/mcp` → `computer-use` → Enable, and allow the two permissions macOS asks for. Restart Claude Code if it says so.
2. Only when you get to the app's sign-in: he types the address of his own test server and presses "Approve" in the browser. You never write the address down, never picture it, and use only made-up chats there. Made-up chats you upload: note each exact id and take back or delete only those.
3. At the end he takes the permission away again. The restart and lid check (AC11) comes in a later run.

## Give the results back
- Evidence stays on the MacBook: `~/.hermes/plans/leorna/evidence/1k5ntzu13x7/mac-m0/`.
- For the PC: `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0.md` (the nine answers, versions of macOS, Claude Code, Codex and Go, what is broken, what is confusing) and a few small pictures, each looked at first: no address, email, computer name, user name or id in them. Then `~/.claude/setup/sync.sh`.
- Fixes: a small fault that stops M0 may be repaired by a fixer here (test first, commit `fix(1k5ntzu13x7): …`, no author override, no AI lines). **Nothing is pushed.** The commits go back as a file too: `git bundle create ~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/mac-fixes.bundle 4a2bbfb4e4a0c98086b98a58622427be555971d9..feat/1k5ntzu13x7-mac-joined`, which syncs with the results. Everything else goes into `m0.md`; the PC's session decides. Never a pull request, a merge or a post.
- **Clean up, in this order:** the made-up chats out of Leorna by their ids; row 19's way back; `remove` in the scratch home; your programs stopped by number; the scratch keychain deleted; disk images detached (`mount | grep "$S"` shows nothing); the guard's `check`, then `done` (it may need his word for some names, see the guard above); `rm -rf "${S:?}"`; `launchctl list | grep com.leorna` as before the run. The app in `build/bin`, the worktree and the bundle in Downloads stay until the PC has the results; then Justin deletes the bundle.
- At the end tell Justin in three sentences: what works, what doesn't, and "tell the session on your PC that the Mac results are there".
