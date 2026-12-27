# MACBOOK RUN brief: 1k5ntzu13x7, switching chats from the terminal works on Mac

**STATUS: NOT READY. The branch was taken off GitHub again on 2026-12-23. If this line is still here, tell Justin "the PC is not ready yet" and stop.**

You are the Claude Code session on Justin's MacBook. For this job **you are the live checker, not the orchestrator**: you do the steps and the clicking yourself, because only this session is sure to have screen control. A fix in the code goes to a fixer agent (Opus 5.6, effort high) you start here. Ask for `/model opus` and `/effort high` if this session runs on something else. Talk to Justin in short, plain English.

**Read first:** the plan `~/.hermes/plans/leorna/1k5ntzu13x7-switch-on-mac.md` (approved 2026-12-23 with every ⭐ A), above all "The run on the MacBook" and "Design"; skills `leorna`, `systematic-debugging`; `leorna/references/live-acceptance-setup.md`.
**Branch:** `feat/1k5ntzu13x7-mac-joined`, head `4fadde17628f6b8c7ff6c875a12c8235f5cc4361`. It is the Mac work on top of the final version of the other cards, so what you test is what ships. The Mac work alone was `4aaaa6ae033f1049198b56480fe89011415993c2`; the old code for comparisons is `4477ecf73b679ccca569c6220a41bdc9d0351c1c`. Both are in the same file.

## How the branch gets onto the MacBook: one file
The branch is on no server. It is in one file on the PC, a git bundle (13MB, the whole history, nothing else is needed):
`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu13x7/1k5ntzu13x7-mac-joined-4fadde1.bundle`, in Windows' Explorer `\\wsl.localhost\Ubuntu\home\justin\.hermes\plans\leorna\evidence\1k5ntzu13x7\`. That folder does not sync. Justin copies the file (USB stick, AirDrop or a cloud drive of his; he has not chosen yet) to `~/Downloads` on the MacBook. It is the company's code: no public link, and he deletes the copy on the way afterwards. Then, in zsh:
```
F=~/Downloads/1k5ntzu13x7-mac-joined-4fadde1.bundle
REPO=~/Leorna/leorna-client; W=$REPO/.claude/worktrees
shasum -a 256 "$F"        # 2b093307ab65d4a4d5de81919cb7a7e87391a4b2e6bddfb4f178422914fee30c
git -C "$REPO" bundle verify "$F"
git -C "$REPO" fetch "$F" feat/1k5ntzu13x7-mac-joined:feat/1k5ntzu13x7-mac-joined
git -C "$REPO" worktree add "$W/1k5ntzu13x7-mac-joined" feat/1k5ntzu13x7-mac-joined
git -C "$W/1k5ntzu13x7-mac-joined" rev-parse HEAD      # 4fadde17628f6b8c7ff6c875a12c8235f5cc4361
```
Another checksum or another head: stop, the copy is not whole or not the right one. `main` stays as it is, and an older worktree `1k5ntzu13x7-switch-on-mac` too: don't use it. Go must be 1.27.5 (`go.mod` names it).

## This run is M0, the first look
Do the plan's section "M0, in this order", points 1 to 7, and "The tests, in this order" below as its point 1. Nothing else is judged yet. For each point: **works, broken or confusing**, with the measured facts.
The builder's list of 18 facts only a Mac can answer (file, line, what changes for each answer): `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/open-for-the-mac.md`. Its line numbers are those of the Mac work alone; the functions have the same names. Answer each one you can; **rows 17 and 19 first** (row 19 to 21 are new, below).
Write down in any case, because the PC waits for these answers:
1. How long `leorna version` takes through the link (20 times, the middle one). Over 0.5 s: stop there and report.
2. The probe's output in two tabs each of Terminal, iTerm2 if it is there, VS Code and tmux; from the hook of the real Claude Code; from the hook of two real Codex screens. Does Codex run its hooks inside the screen's own process or in a background program?
3. The access time of `/dev/ttys<nnn>`: does it move when something is typed there?
4. Which spelling of the folder each tool writes down after `cd` with the wrong letter case.
5. The names and forms of the fields in Claude Code's note of a running chat (no values); whether `flock` sees Codex's lock.
6. The read-only check: what an app started from a disk image and from Downloads reports.
7. Every question macOS asked, by picture.
8. Rows 19 to 21 below.
9. The main use at the top of the plan, once, like a person: a made-up chat of 20 MB or more, several days old, summarized; two tabs; the older chat is the one that must be taken. A picture of each step.

## What this head has and hasn't
- Build with `scripts/build-mac-app.sh` (makes `build/bin/Leorna.app`). Starting the app writes `~/.local/bin/leorna`, `~/Library/LaunchAgents` and, only when a new tab doesn't find the folder, three lines at the end of the shell's start file. **So always start it with the scratch home**, by its program file in a terminal, never by a double click or `open` (those use his real home). Undo in that scratch home: `<app>/Contents/MacOS/leorna-client --chat-upload-helper remove`. The start-at-login entry isn't loaded with `launchctl`.
- The terminal hook, folders in every spelling and all Mac tests (`TestMacAC1` to `TestMacAC10`) are in; on Linux they are green, on a Mac nothing has run yet. Stop and report if row 8 or row 14 of the builder's list is wrong.
- New since the Mac work alone: a folder's answer also counts below it and behind links, forks of a private or switched-off chat are held, a switch says when it could not read something, and Leorna goes back into his own chat instead of making a copy each time. These were made for Windows and Linux; on a Mac they are checked with made-up spellings only.
- Never built or run on a Mac before today: a build error is a finding, not your mistake. Type check and `go vet` for both kinds of Mac were clean on the PC.

## Three more facts only the Mac can answer
| # | The code takes for granted | Where | If it is not so |
|---|---|---|---|
| 19 | The helper may look at the entry of a project folder in Documents, Desktop or Downloads, and of a folder below it, without a question and without a refusal. For each folder a chat names it now follows links, part by part (`os.Lstat`, `os.Readlink`) | `chatupload/below.go`, `follow` | **It asks:** as row 17, one more place. **It is refused** ("operation not permitted"): the folder counts as unknown. A chat with a `cd` into a folder below its project is then held as soon as *any* folder is switched off, or always with "only the folders I switch on". Measure it with the built app's helper, started by launchd: a made-up project in Documents, a chat with `cd sub`, once with no folder off and once with another folder off. |
| 20 | `/tmp`, `/var` and `/etc` are links to the same names in `/private`, so looking behind them finds the same folder and nothing is held | `below.go`, `throughLinks`; `toolconnector/mac_folder.go` | A chat in `/tmp/x` would count as one that a link leads out of. `TestMacAC7…` shows it. |
| 21 | When Leorna opens no tool itself, the line "Ready. Continue with: …" has no `cd` in front if the folder differs only in spelling; Claude Code finds the chat all the same, because the disk ignores letter case | `chatupload/switch.go`, `ready` | Claude Code says that there is no such chat. Then put the `cd` there on a Mac. |

## The tests, in this order
In the new worktree; `S` is a new scratch folder outside his home's tool folders (`S=$(mktemp -d /private/tmp/leorna-XXXX)`). The programs get an empty home, Go itself keeps its caches:
```
T() { rm -rf "$S/h"; mkdir -p "$S/h"; env -u CLAUDE_CONFIG_DIR -u CODEX_HOME go test -mod=vendor -count=1 -exec "env HOME=$S/h" "$@"; }
T ./chatupload/command ./chatupload/terminals ./chatupload/startup ./chatupload/toolhooks ./toolconnector/...
T -v -run '^TestMac' ./chatupload ./desktop
T -timeout 40m ./chatupload
T -timeout 40m ./desktop
```
1. The small packages first: they also run what only a Mac can run.
2. `TestMac…`: `LEORNA_MAC_APP=<whole path of Leorna.app>` for the part of AC9 about the app file; `LEORNA_REAL_TOOLS=1` and `LEORNA_REAL_TOOLS_SCRATCH=<folder outside the home>` for AC8. Without them they **skip, and a skip is no proof**. AC8 starts the real tools: only after the check of the connections below.
3. All of `./chatupload` and `./desktop`. Most files of the other cards were only ever run on Linux and Windows, and some of them now run on a Mac for the first time. Tests that need a server of their own (`LEORNA_E2E_…`) skip here; they ran on the PC. A red one: note its name, its lines and whether the Mac or the test is wrong. Don't repair a row of tests in M0.

**The old code**, for the red half of criteria 4 to 6 and 8 to 10: the recipe at the end of the builder's list, with one change. Not this head's test files but those of the Mac work alone, because the newer ones use parts the old code does not have. So `SRC` is this worktree, `OLD` a new folder, and the first line is `NEW=4aaaa6ae033f1049198b56480fe89011415993c2`. Type-checked on the PC for both kinds of Mac.

## Before anything starts: his own things stay untouched
- Everything runs in a scratch home (`HOME=<scratch>`, folder outside his own home's tool folders), with made-up chats and stand-ins for the AI. His real `~/.claude`, `~/.codex`, `~/.zshrc`, chats and Leorna settings: never written, never copied, never printed. Record their SHA-256 (settings and start files) and the number of chat files before and after; they must be the same. Record in the same way what is there now of `~/.local/bin/leorna`, `~/Library/LaunchAgents/com.leorna.*` and `~/Library/Application Support/Leorna` (names, sizes, times, checksums; no contents). **Leorna's own folder above all:** this version writes its `chats.db` in a newer form, so it must never open his real one.
- Never run `claude` or `codex` with his real HOME, not even `--version`; this session itself is the only exception. Don't update his tools.
- A test tool never gets a way to the real AI services: base addresses to the stand-in, `check_for_update_on_startup = false` for Codex, and look at the connections once (`lsof -i -a -p <pid>`). If one goes out: stop that program and say so. **Known from the PC:** even with a made-up home and the stand-in, Codex tries two addresses of its own at its start, `chatgpt.com` (its remote control) and `raw.githubusercontent.com` (a tip to show). On the PC it ran in a closed network and got nowhere; the MacBook has no such thing yet. So before the first real Codex (point 2, AC8): ask Justin whether these two may go out from the made-up home, which holds no sign-in of his and no real chat. No answer: leave out what needs the real Codex and say so.
- **Keychain:** as the plan says. First write down, as the backup of these two settings, `security list-keychains` and `security default-keychain`; make one inside the scratch home; compare after. **If they differ: put them back and stop.** If sign-in still doesn't work, stop and ask Justin.
- Stop only programs you started, by number. No restart, no sleep, no change in System Settings; Justin does those himself.
- No admin password, no `sudo`. If `tmux` is missing, ask Justin before `brew install tmux`.

## What Justin does
1. `/mcp` → `computer-use` → Enable, and allow the two permissions macOS asks for. Restart Claude Code if it says so.
2. Only when you get to the app's sign-in: he types the address of his own test server and presses "Approve" in the browser. You never write the address down, never picture it, and use only made-up chats there. Made-up chats you upload: note each exact id and take back or delete only those.
3. At the end he takes the permission away again. The restart and lid check (AC11) comes in a later run.

## Give the results back
- Evidence stays on the MacBook: `~/.hermes/plans/leorna/evidence/1k5ntzu13x7/mac-m0/`.
- For the PC: `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0.md` (the nine answers, versions of macOS, Claude Code, Codex and Go, what is broken, what is confusing) and a few small pictures, each looked at first: no address, email, computer name, user name or id in them. Then `~/.claude/setup/sync.sh`.
- Fixes: a small fault that stops M0 may be repaired by a fixer here (test first, commit `fix(1k5ntzu13x7): …`, no author override, no AI lines). **Nothing is pushed.** The commits go back as a file too: `git bundle create ~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/mac-fixes.bundle 4fadde17628f6b8c7ff6c875a12c8235f5cc4361..feat/1k5ntzu13x7-mac-joined`, which syncs with the results. Everything else goes into `m0.md`; the PC's session decides. Never a pull request, a merge or a post.
- At the end tell Justin in three sentences: what works, what doesn't, and "tell the session on your PC that the Mac results are there".
