# Engineers turn the terminal hook on and off in the Leorna app (1k5ntzu0jhu)

Plan only. Nothing is built yet. Planner: Fable 5.2, 2026-12-19. Follow-up to "autonomous context switching" (parts 4 and 5). **Plan now, build later:** the builder starts only after stories 3, 4 and 5 are accepted and combined (see "Status and bases").

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. Is this wording right?** This is what the user reads. The same block is in the setup card and in the Chats view.

```
Switch tools from your terminal
Type  leorna switch codex  (or  leorna switch claude)  in a terminal to continue
your chat in the other tool.

Let Leorna know which chat is in which terminal                         [ off ]
Then a switch always takes the chat of the terminal you type in, also when
several terminals are open.

What turning this on does
 • Leorna adds one line (a "hook") to the settings of Claude Code and Codex on
   this computer.
 • Claude Code and Codex run it each time a chat starts.
 • It only notes "this terminal = this chat" in a file on this computer. It reads
   no chat text and sends nothing.
 • Turning it off removes only Leorna's line. Your own hooks stay as they are.
 • Codex asks you once to trust it ("Hooks need review"). Choose "Trust all and
   continue".

You can change this any time in Chats > Terminal.                 [Keep it off]
```

After the click on the switch: `It is on. It works for chats you start from now on. Codex asks you once to trust it: open Codex and choose "Trust all and continue".`
- ⭐ **A. Yes, as written.**
- B. Change it (say what).

**Q2. Where is the switch in the Chats view?**
- ⭐ **A. A new fifth tab "Terminal", after "What uploads".** It has room for the explanation and for one line per tool ("On", "Waiting for Codex", "Not added: why"). It keeps "What uploads" only about uploads, so nobody thinks the hook uploads something.
- B. At the bottom of the first tab, "Continue my chat". No new tab, but the user must scroll, and that tab is about the old buttons.
- C. Inside "What uploads". Fewer tabs, but the hook uploads nothing, so the place is misleading.

**Q3. The setup card after sign-in: its own card, or inside the upload card?**
- ⭐ **A. Its own small card, right under "Choose which chats upload to Leorna". The switch is off until the user clicks it. One click turns it on. "Keep it off" is one click too.** Why: (1) writing into the user's own Claude Code and Codex settings is a different yes than uploading chats, so each gets its own click; (2) people who already chose what uploads (you, on your PC) never see the upload card again, but they still see this one; (3) part 5's Save button does not change.
- B. One card with one Save, the hook ticked when the card opens. One click less for a new user. But the hook would be ticked before the user did anything, existing users would need a second card anyway, and part 5's accepted Save code would change.

**Q4. What does `leorna switch` do in the terminal for a user who never answered in the app?**
- ⭐ **A. It never asks. The first time only, it prints one line: `Tip: Leorna can take the exact chat of this terminal. Turn it on in the Leorna app (Chats > Terminal) or type: leorna hooks on`. Then the switch goes on as today.** This is what the card asks for: no settings question in the middle of a switch. It changes one accepted thing of story 4 on purpose: its AC6 ("asks once at the first switch") and that test's question cases. `leorna hooks on|off|status` stay as they are.
- B. Keep story 4's question for users who never answered in the app. No change to story 4. But a user who skipped the card still gets the question in the middle of a switch. If you pick B, I amend AC5.

**Q5. May agents run one Windows check that touches only scratch places?** The same kind of yes as story 4's Q5: a scratch folder in Windows' temp folder and one scratch folder inside the Ubuntu home. Never your real `~/.claude`, `~/.codex`, PATH, registry or sign-in.
- ⭐ **A. Yes.**
- B. No: then AC8 becomes yours to check by hand.

**Q6. Your own check (AC9) needs your Windows PC, the real app window and your real tool folders.**
- ⭐ **A. Once at the end, together with the live checks of stories 1 to 5.**
- B. Right after this story is built.

## Status and bases

**Status:** waiting for Justin's "go". Card: [Engineers turn the terminal hook on and off in the Leorna app](https://app.clickup.com/t/1k5ntzu0jhu), Sprint 13, status "to do", no comments, no dependencies, **no ACs on the card**. All ACs below are proposed.

**One repo: leorna-client. No control-plane change, no contract change, no migration.**

**Bases (read 2026-12-19 21:30 EST with `git show` and `git grep` only; nothing checked out, no worktree touched):**
- Story 4, client `feat/1k5ntzu0b0t-switch-exact-chat` = `6097841567438f81a53384355747cd3840c02ffd`. Lines named "story 4" below are from this head.
- Story 5, client `feat/1k5ntzu0b0u-choose-chats-upload` = `cf96d650647743586379431eb4bb5ded7203a64a`. It moved once while I planned (`c1d35e7` → `cf96d65`, two test files only). Lines named "story 5" are from this head.
- Story 3, client `feat/1k5ntzu0b0q-leorna-switch` = `4dd5bd46058d027b0cca8ff61ca70d81a43df689`. It is not yet inside story 4's or story 5's branch.
- Control plane: unchanged. Tests that need a server use story 2's `feat/1k5ntzu0b0p-background-chat-upload` = `249e35df0cc9fa17e4ac785d1b9f403905632bdb`.
- **The base of this story does not exist yet.** It is story 5's final branch with the final branches of stories 3 and 4 merged in (the combine, a separate step before this build). A trial merge of the two heads above in memory (`git merge-tree`) has one conflict: `chatupload/switch.go` (the usage text and one field; story 5's review 2 already named it, R2-4). **The builder reads the combined head again before branching and names it.** New branch: `feat/1k5ntzu0jhu-hook-switch-in-app`.

**Stacking rule (Justin, 2026-12-18):** never merge `main`, never bring `main` in. If the combined branch gets a new commit, merge that branch in (a merge, never a rebase) and run the gates and every AC test again. `ac-check.sh --base` and `review-check.sh --base` take the combined head this branch started from, never `origin/main`.

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/`. The live server's address lives only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env` (mode 600). It is never written here, in a log, a picture, chat or a card.

## Playback

You want a switch in the Leorna app that turns Leorna's terminal hook on and off, and that says in plain words what the hook does. Today the hook question comes at the first `leorna switch` in a terminal (`[y/N]`). That is the wrong moment for three reasons: the chat the user is in started before the hook, so the first switch cannot find it exactly; the question interrupts a user who just hit Claude's limit; and Codex's own "Hooks need review" screen then shows up in the middle of the switch. Asking in the app first fixes all three. The switch is in the setup card after the first sign-in and in the Chats view. It shows the real state, also when the hook was changed from the terminal or by hand. It shows why a settings file was left alone. Once the app has the answer, the terminal never asks. Windows first, the WSL systems included. Friendly, few clicks, the same look as the Chats view.

## Summary and size

- **Almost all the hard parts exist.** Story 4 built adding, removing and reporting the hook (`toolhooks.Manager`: `On`, `Off`, `Status`) and wrote in its plan that a switch in the app can call the same functions (its D15). Story 5 built the page parts, the bridge style and the test harness that clicks the real page.
- New: a small layer that turns the manager's answers into what the page shows (`toolhooks.Switch`), three bridge methods, one card and one tab in the page with one small script, and the tip that replaces the terminal question (Q4).
- One small hardening of story 4's code, proved needed here: an "off" that comes while the app's start step adds the hook is lost today (see "Proved here", P1).
- Size: medium. About 1,400 lines with tests. One builder, about 4 to 6 hours.
- 9 proposed ACs: 8 run by agents, 1 `(live)` for you.

**What the user will notice:**
- After sign-in, a second small card under the upload card. One click on the switch turns the hook on.
- A new tab Chats > Terminal with the same switch and one line per tool.
- `leorna switch` never asks about the hook any more.

## What is already there (your question about card 5)

Card 1k5ntzu0b0u's text listed "the hook permission from part 4" in the setup card. **It was not built.** Story 5's approved plan left it to part 4 (its D7: "If part 4's branch has an in-app question … the builder moves it into `#chat-setup` … If not, the card has only the three options"), and part 4 built its question only in the terminal. Checked on story 5's head: the word "hook" appears nowhere in the page, the bridge file or the view (`git grep -i hook` over `cmd/leorna-client/frontend/dist`, `desktop/chats.go`, `chatupload/view.go`: no hit). The setup card holds the three upload options, "Not now" and "Save" (story 5 `index.html:259-274`).

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test, a verification line and a "Live check (agent)" line. "The window" means the app's real page (`cmd/leorna-client/frontend/dist`), opened by story 5's window harness in headless Chrome and clicked like a user. "The two settings files" are Claude Code's `settings.json` and Codex's `hooks.json` in scratch tool folders that already hold the user's own hooks. "Leorna's line" is the one item story 4 adds under `hooks` → `SessionStart`. "The switch" is the on/off button with the label "Let Leorna know which chat is in which terminal".

- AC1 (proposed): Given a signed-in engineer on a computer where Claude Code or Codex is used and the hook question was never answered, when "Account & tools" opens, then a card "Switch tools from your terminal" shows the switch in the off position and says in plain words that Leorna adds one line to the settings of Claude Code and Codex, that the tools run it each time a chat starts, that it only notes which chat is in which terminal on this computer and sends nothing, that turning it off removes only Leorna's line, and that Codex asks once to trust it; before any click both settings files are byte for byte unchanged and no answer is stored; and the card does not show when the user is signed out, when the question was already answered, when neither tool is used on this computer, or when the hook is not available on this computer. Test: `TestAC1HookCardExplainsTheHookAndChangesNothingByItself`
  - Verification: `go test -count=1 -v -run '^TestAC1HookCardExplainsTheHookAndChangesNothingByItself$' ./chatupload/` with the variables of "Per-AC detail" set; pass line present, no skip. Screenshot `ac1-window.png` (the card).
  - Live check (agent): no server is involved. On this desktop the agent runs the same test from the reviewed head with scratch tool homes and `LEORNA_E2E_SNAPSHOT_DIR=<evidence>/live`, opens the picture and checks it shows the card with the switch off; it saves it as `ac1-live.png`.
- AC2 (proposed): Given that card, on a computer with two places (this computer, and one WSL system), when the engineer clicks the switch, then each settings file in each place gains exactly Leorna's line, the same bytes `leorna hooks on` writes, with every other byte unchanged and the file as it was kept beside it; the card says it is on, that it works for chats started from now on, and that Codex asks once to trust it; the card is gone at the next open; Chats > Terminal shows the switch on with one line per tool under "This computer" and under "WSL: <name>"; and the page passed nothing but "on" to the program. Test: `TestAC2HookSwitchOnAddsExactlyLeornasLine`
  - Verification: `go test -count=1 -v -run '^TestAC2HookSwitchOnAddsExactlyLeornasLine$' ./chatupload/`; pass line present, no skip. Screenshot `ac2-window.png` (the Terminal tab, on).
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on scratch tool homes, shows `cmp` of each settings file with its twin written by `leorna hooks on` (equal), and saves the picture as `ac2-live.png`.
- AC3 (proposed): Given the hook is on, when the engineer clicks the switch in Chats > Terminal, then only Leorna's line is taken out; a settings file the user did not edit in between is byte for byte what it was before the hook was turned on, the user's own hooks included, and a file Leorna had made is gone again; a file the user edited in between keeps every edit; the noted-chats file is deleted; the page says it is off; and a second click turns it on again. Test: `TestAC3HookSwitchOffRemovesOnlyLeornasLine`
  - Verification: `go test -count=1 -v -run '^TestAC3HookSwitchOffRemovesOnlyLeornasLine$' ./chatupload/`; pass line present, no skip. Screenshot `ac3-window.png` (the Terminal tab, off).
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on scratch tool homes, shows `cmp` of each file with its copy from before (equal), and saves the picture as `ac3-live.png`.
- AC4 (proposed): Given the card of AC1, when the engineer clicks "Keep it off", then nothing is written into either settings file, the answer "no" is stored, the card goes away and is not shown at the next open, and Chats > Terminal shows the switch off and lets them turn it on later with one click; and given the hook was turned on from the terminal after the card was shown, when they click "Keep it off" on that old card, then nothing is changed and the page shows the hook is on. Test: `TestAC4KeepItOffStoresTheAnswerAndWritesNothing`
  - Verification: `go test -count=1 -v -run '^TestAC4KeepItOffStoresTheAnswerAndWritesNothing$' ./chatupload/`; pass line present, no skip. Screenshot `ac4-window.png` (kept off).
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on scratch tool homes, shows both settings files unchanged (`cmp`) and saves the picture as `ac4-live.png`.
- AC5 (proposed): Given a terminal and any state of the hook answer, when the engineer types `leorna switch codex`, then no question about the hook is printed and no input is read for it; given the question was never answered, then the first switch prints one line that points to the Leorna app and to `leorna hooks on`, a later switch does not print it again, and both settings files stay unchanged; given the hook was turned on with the switch in the app, then no such line is printed, and a chat started after that in this terminal is switched as this terminal's chat with no list, although another terminal's chat in the same folder changed later; and given "Keep it off" was clicked in the app, then no such line is printed and the switch behaves as story 3. Test: `TestAC5SwitchNeverAsksAboutTheHookInATerminal`
  - Verification: `go test -count=1 -v -run '^TestAC5SwitchNeverAsksAboutTheHookInATerminal$' ./chatupload/` with the `LEORNA_E2E_*` variables set; pass line present, no skip. Screenshot `ac5-window.png` (the card answered) and terminal capture `ac5-terminal.png`.
  - Live check (agent): run the live driver's step `TestLiveHookAC5` from a scratch HOME against the live server. The driver must print no hook question in any of the three cases; the chat read back from the live server in the "on" case must end with the last message of the first terminal's chat; in the browser the number "Chats stored" on the admin page "Chat upload" is 3 higher than before the step.
- AC6 (proposed): Given Chats > Terminal is open and shows the hook is off, when the hook is turned on from the terminal with `leorna hooks on`, then after "Check again", and also after opening the tab again, the switch shows on with one line per tool; when Leorna's line is then taken out of one settings file by hand, then that tool's line says Leorna's line was taken out of this file and offers "Add it again", the other tool stays on, and a click on "Add it again" puts it back; when a chat was noted for a tool, then its line says how long ago, and Codex's line says it waits for Codex and how to trust the hook until Codex has run it; when the tool has every hook switched off in its own settings, then its line says so; and when the hook is turned off from the terminal with `leorna hooks off`, then after "Check again" the switch shows off. Test: `TestAC6HookSwitchShowsTheRealStateAfterChangesElsewhere`
  - Verification: `go test -count=1 -v -run '^TestAC6HookSwitchShowsTheRealStateAfterChangesElsewhere$' ./chatupload/`; pass line present, no skip. Screenshot `ac6-window.png` (one tool on with "last chat noted", one "taken out").
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on scratch tool homes and saves the picture as `ac6-live.png`; it also runs `leorna hooks status` of the reviewed head on the same scratch homes and checks it names the same state per tool as the picture.
- AC7 (proposed): Given a settings file Leorna cannot change safely (not valid JSON, a symbolic link, a `hooks` value that is not an object, a chat-start value that is not a list, or a file another program keeps changing), or a tool whose folder does not exist, when the switch is turned on in the app, then that file is not changed and no tool folder is made, that tool's line says the reason in plain words and shows the file and the exact line to add by hand, the other tool still gets Leorna's line and shows on, and the page says for which tool it is on and for which not; given no file could be changed, then the switch stays off and the page says why; and a folder name that holds HTML is shown as plain text. Test: `TestAC7HookSwitchSaysWhyAFileWasLeftAlone`
  - Verification: `go test -count=1 -v -run '^TestAC7HookSwitchSaysWhyAFileWasLeftAlone$' ./chatupload/`; pass line present, no skip. Screenshot `ac7-window.png` (one tool on, one "Not added" with the line to add by hand).
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head on a scratch home with a broken Claude Code settings file and a good Codex one, shows the broken file unchanged (`cmp`) and saves the picture as `ac7-live.png`.
- AC8 (proposed): Given the Leorna program on Windows and a running WSL system whose Claude Code and Codex folders hold settings files with the user's own hooks, when the app's switch is turned on, then the switch lists "This computer" and "WSL: <name>", each file inside WSL gains Leorna's line and keeps its owner and its mode with no other byte changed, and a WSL system that is not running is never started; when the switch is turned off, then each file is back byte for byte, and for a WSL system that still holds Leorna's line and is not running the switch says its name and that it must be started first; and given the `leorna` command is not installed, then the switch says so and writes nothing. Test: `TestAC8HookSwitchReachesARunningWSLSystemFromWindows`
  - Verification: build with `GOOS=windows CGO_ENABLED=0 go test -c -o <scratch>/toolhooks.test.exe ./chatupload/toolhooks/` and run it through WSL interop with `LEORNA_TEST_WSL_HOME` (a scratch folder of this Ubuntu), `LEORNA_TEST_WSL_DISTRO` and `-test.v -test.run '^TestAC8HookSwitchReachesARunningWSLSystemFromWindows$'`; pass line present, no skip. Terminal capture `ac8-terminal.png`.
  - Live check (agent): no server is involved. On this Windows desktop the agent runs the same Windows test program built from the reviewed head against a scratch folder inside this Ubuntu, shows `ls -l` and `cmp` from the Linux side, and saves the capture as `ac8-live.png`.
- AC9 (proposed) (live): Given your Windows PC with this story's app, your real sign-in and your real Claude Code and Codex, when you open the app, then the card shows; when you click the switch, then Chats > Terminal lists "This computer" and "WSL: Ubuntu" with a line per tool, no window flashes, Codex asks you once to trust the hook, a new chat makes the line say "last chat noted", and `leorna switch codex` in that tab takes that tab's chat with no question; when you type `leorna hooks off` in a terminal and press "Check again", then the switch shows off; and when you turn it on and off again in the app, then your two settings files are what they were (checklist in "Live checklist").

### Per-AC detail

Common environment for every command (from the client worktree):
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/jhu-<role>/t"; mkdir -p "$TMPDIR"
export LEORNA_TEST_CHROME_BIN=<wrapper script, as story 5's "Host prerequisites">
export LEORNA_E2E_SNAPSHOT_DIR=<evidence folder of the role>      # where acN-window.png is written
# only the test of the terminal criterion (the fifth) also needs story 5's LEORNA_E2E_* variables
# (control-plane binary built from 249e35d, its manifest, the database, ClickHouse, MongoDB)
```
A test that cannot find its variables prints `--- SKIP`. **A skip is a failed check**, never a pass. The Go version is the one the combined base's `go.mod` names (1.27.5 today).

| Test (run only this one) | Package | Why it fails on the base (the combined head) |
| --- | --- | --- |
| `TestAC1HookCardExplainsTheHookAndChangesNothingByItself`, `TestAC2HookSwitchOnAddsExactlyLeornasLine`, `TestAC3HookSwitchOffRemovesOnlyLeornasLine`, `TestAC4KeepItOffStoresTheAnswerAndWritesNothing`, `TestAC6HookSwitchShowsTheRealStateAfterChangesElsewhere`, `TestAC7HookSwitchSaysWhyAFileWasLeftAlone` | `./chatupload/` | The test files use the new switch (`toolhooks.Switch`) and the harness's new hook calls: the package fails to build with `undefined:`. By behaviour too: the base's page has no `#hook-setup` and no Terminal tab (the verifier runs the page-only check R2 once on the base and says so). |
| `TestAC5SwitchNeverAsksAboutTheHookInATerminal` | `./chatupload/` | The same build failure. By behaviour too: on the base the first switch in a terminal prints `Add it? [y/N]: ` (story 4 `chatupload/terminal_hooks.go:78-81`). |
| `TestAC8HookSwitchReachesARunningWSLSystemFromWindows` | `./chatupload/toolhooks/` (Windows) | `toolhooks.Switch` does not exist: the Windows test program fails to build with `undefined:`. |

### What each test asserts (for the builder, reviewers, verifier and auditor)

"Hook window" is a new small helper, `newHookWindow(t)`, in `chatupload/hook_window_test.go`: story 4's scratch tool homes and fixtures (`claudeSettingsFixture`, `codexHooksFixture`, story 4 `chatupload/terminal_harness_test.go:88-93`), a `toolhooks.Manager` on them with an injected clock, a `toolhooks.Switch` on that manager, and story 5's window harness (`newWindow`, story 5 `chatupload/window_harness_test.go:160`) with the page's `TerminalHook…` calls answered by that switch. It needs Chrome but no control plane. Clicks are real clicks on the real buttons. A "second manager" is a new `toolhooks.Manager` on the same state file: what the `leorna` command in a terminal would read. Never let a failing assertion print a whole settings file: compare lengths and hashes first.

- Test of AC1: both fixtures in place. Open the page (it starts on "Account & tools"): `#hook-setup` is visible; its text holds each of the five sentences of D4's explanation, whole; `#hook-setup-toggle` has `aria-pressed="false"` and a name (`aria-labelledby`); the recorded bridge calls hold no `TerminalHookSet` and no `TerminalHookKeepOff`; both files' bytes equal the fixtures; no `.leorna.bak`; the state file does not exist. Four more page loads, each with `gone("#hook-setup")`: the harness answers `LoginStatus` with signed out; the answer is stored (once "yes", once "no"); no tool folder exists; the switch has no manager (not available). In the last two, the Terminal tab's switch is `disabled` and the tab shows D5's line for that state.
- Test of AC2: two places on Linux: "This computer" (local files) and a place named `Ubuntu` whose files go through story 4's WSL file code with a local `sh` runner (`toolhooks.WSL{Run: …}`, as story 4 `chatupload/toolhooks/wsl_test.go:17` does). Four fixture files. Click `#hook-setup-toggle`. For each file: parsed as JSON it has one more item at the end of `hooks.SessionStart`, equal to the place's item; its bytes equal the fixture's with only the inserted text added (story 4's `cutInserted`); `<file>.leorna.bak` equals the fixture; and its bytes equal those of a twin scratch tree on which `leorna hooks on` ran through `Options.CLI`. `#hook-setup-done` holds `It is on.`, `It works for chats you start from now on.` and the Codex trust sentence. A second manager's `Answer()` is "yes". A second page load: `gone("#hook-setup")`. Click Chats, then the Terminal tab: `#terminal-hook-toggle` has `aria-pressed="true"`; the rows show the headings `This computer` and `WSL: Ubuntu`, each with `Claude Code` (`On · no chat noted yet. It works for chats you start from now on.`) and `Codex` (D6's waiting line). The recorded `TerminalHookSet` calls are exactly one, with the arguments `[true]`. Last, the sub-test "the real window switches the helper's own hook" (S3) runs.
- Test of AC3: the hook is turned on by a click as in the AC2 test, for three fixture shapes: both files with the user's hooks; no Codex `hooks.json` at all; a file with Windows line ends. A note is written to the notes file. Click `#terminal-hook-toggle`: `aria-pressed="false"`; each file's bytes equal its fixture (the Codex file that did not exist is gone again); the notes file is gone; `#terminal-hook-status` equals D5's off line; a second manager's `Answer()` is "no". With an edit in between (the user adds an own item after Leorna's and changes `env`): after the click the file equals the edited file minus Leorna's item, compared as bytes. Click again: `aria-pressed="true"` and the files hold the item again.
- Test of AC4: open the page, click `#hook-setup-off`: both files' bytes equal the fixtures, no `.leorna.bak`, a second manager's `Answer()` is "no", `gone("#hook-setup")`, `#hook-setup-done` holds `Kept off. You can turn it on any time in Chats > Terminal.` A second page load: `gone("#hook-setup")`; the Terminal tab's switch is `aria-pressed="false"` and enabled; one click on it adds the item to both files. Old card: a fresh environment; the page opens with the card; a `go` step runs `leorna hooks on` through `Options.CLI`; click `#hook-setup-off`: both files still hold the item, a second manager's `Answer()` is "yes", and the page shows `It is on.`
- Test of AC5: body `hookAC5(t, h)` on story 4's `newHookEnv` (story 4 `chatupload/terminal_harness_test.go:32`), with an input reader that fails the test when it is read, and a real pseudo-terminal per "terminal". Case 1, never answered: `leorna switch codex` with a terminal: the output holds none of `Add it?`, `[y/N]`; it holds D8's tip line once; the switch goes on (the chat is uploaded and opened); a second switch does not hold the tip; both settings files equal the fixtures; a second manager's `Answer()` is still "". With no terminal: no tip, and the state file is not written. Case 2, a fresh environment: the page's `#hook-setup-toggle` is clicked; then terminal 1's fake Claude Code starts chat A through the item the app wrote, terminal 2 starts chat B in the same folder, and B's file is 1 minute newer; `leorna switch codex` in terminal 1: no question, no tip, the line `Switching this terminal's Claude Code chat` with A's title, no line of the list, and the uploaded chat is A. Case 3, a fresh environment: `#hook-setup-off` is clicked; `leorna switch codex`: no question, no tip, both settings files equal the fixtures, and the output equals story 3's output for the same chats.
- Test of AC6: the Terminal tab is open, off. A `go` step runs `leorna hooks on` through `Options.CLI`; click `#terminal-hook-refresh`: `aria-pressed="true"`, both rows on. Click "What uploads", then "Terminal" again after a `go` step that writes a Claude Code note 5 minutes back: Claude Code's row is `On · last chat noted 5 minutes ago` with no click on "Check again"; Codex's row is D6's waiting line. A `go` step writes the Claude Code fixture back (the user took the line out by hand); refresh: Claude Code's row is D6's "taken out" line with a button "Add it again", Codex's row is on, the switch is still pressed, and `#terminal-hook-status` equals `On for Codex. Not for Claude Code: see below.`; click "Add it again": Claude Code's row is on and the file holds the item. A `go` step sets `"disableAllHooks": true` in Claude Code's file; refresh: its row is D6's "every hook switched off" line. A `go` step runs `leorna hooks off`; refresh: `aria-pressed="false"`, both rows `Off`.
- Test of AC7: one case per reason, each a fresh environment with a good Codex file: Claude Code's file is not valid JSON; is a symbolic link; has `"hooks": []`; has `"SessionStart": {}`; is swapped three times while Leorna writes (story 4's `swapping`, `chatupload/toolhooks/manager_test.go:183`). Click the switch in the Terminal tab. Each: the file's bytes and mode are unchanged, no `.leorna.bak`, no new folder under the scratch home (walk before and after), Claude Code's row equals D6's line for that reason, its "Add it by hand" part shows the file's path and the item's exact text, Codex's row is on and its file holds the item, the switch is pressed and `#terminal-hook-status` equals `On for Codex. Not for Claude Code: see below.` One more case with no Codex folder: Codex's row is `Not used here` and no `.codex` folder is made. One case with both files broken: the switch is not pressed and `#terminal-hook-status` equals D5's "could not add" line. HTML case: the scratch home sits in a folder named `a<img src=x onerror=window.__x=1>b`: the row's text holds that name as written, the tab holds no `img` element (`count("#chat-terminal img")` is 0), and the page reports no error.
- Test of AC8 (Windows only, `//go:build windows`, package `chatupload/toolhooks`): the places are built by the test, as story 4's test of its WSL criterion builds them (`chatupload/toolhooks/wsl_windows_test.go:37`): a scratch folder in Windows' temp folder with `.claude` and `.codex` fixtures (local files, items for `<scratch>\leorna.exe`, which the test creates), and `LEORNA_TEST_WSL_HOME` in the running system `LEORNA_TEST_WSL_DISTRO` with `.claude/settings.json` (mode 600) and `.codex/hooks.json` (mode 644) fixtures. **Never `defaultHooks`: the test must not read this user's real profile.** `Switch.Set(ctx, true)`: the view's places are named `This computer` and `WSL: <distro>`, four rows on; read back from Linux (`wsl.exe … stat`, `cat`): each file has the item, its mode and owner are the fixture's, its bytes are the fixture's plus the item. A state record for a system named `Stopped-For-Test` is added by the test; `Switch.Set(ctx, false)`: every file is back byte for byte; the view's notes hold `Stopped-For-Test is not running. Start it, then press "Check again" to take Leorna's line out there.`; `wsl.exe` was never asked to start a system (the test counts the calls, as story 4's test does). Last: the test deletes `<scratch>\leorna.exe`: the view's state is `unavailable` with D5's "not installed" line, and `Set(ctx, true)` returns an error and writes nothing.

### Supporting tests and receipts (not ac-check rows; "go" approves them too; the verifier runs them and names the head)

- S1 `TestHookSwitchRuleTable` (`./chatupload/toolhooks/`): every row of D5 and D6 as a pure function, with the orderings that matter.
- S2 `TestBridgeForwardsEveryHookSwitchCall` (`./desktop/`): each of the three bridge methods forwards to the switch unchanged; no `TerminalHook…` method of the bridge takes a string (the page cannot pass a path or text); two `TerminalHookSet` calls at once: the second gets D7's "still changing" sentence.
- S3 `the real window switches the helper's own hook` (set from `chatupload/hook_wiring_x_test.go`, package `chatupload_test`, as story 5's `window_wiring_x_test.go:24` does; Linux only): `desktop.New` with HOME, the settings folder and PATH in a scratch folder and a made-up `leorna` on that PATH. It first checks that the state file's path is inside the scratch folder. Then `TerminalHookSet(true)` adds the item to `<scratch home>/.claude/settings.json`, and `chatupload.DefaultOptions().Hooks.Answer()` (what the `leorna` command reads) is "yes".
- S4 `node --test scripts/terminal-hook-ui.test.cjs`: text goes in through `textContent` only; the switch is disabled while a call runs; the script calls only the three bridge methods and holds none of `fetch(`, `XMLHttpRequest`, `WebSocket`, `innerHTML`; a `focus` event on the window reads the state again.
- S5 `TestInstallGivesWayToAnOffThatCameMeanwhile` (`./chatupload/toolhooks/`): the probe P1 as a test.
- S6 `TestWindowHarnessAnswersEveryHookCall` (`./chatupload/`): the harness answers exactly the switch's calls, as the bridge names them.
- S7. Stories 3, 4 and 5 still hold: every one of their AC tests and supporting tests passes on this story's head, unedited, with **one named exception**: story 4's `TestAC6TheHookIsAddedOnlyAfterAYes`, whose question cases this story replaces on purpose (Q4 A; D8 says how). The builder records the tally against the base tally.
- S8 `node --test scripts/navigation-ui.test.cjs`: updated for the fifth tab.
- R1 (receipt, a command): `go list -deps ./chatupload/toolhooks | grep -E '^net/http$|leorna-client/(login|handoff)$'` prints nothing, also with `GOOS=windows CGO_ENABLED=0`: the switch's code has no way to the server.
- R2 (receipt): the page-only check on the base: the base's own harness opens the base's page; `#hook-setup` and `[data-chat-action="terminal"]` do not exist.

### Mutants the builder must kill (mutation-testing-discipline, under the 4 GB cap)

M1 the card shows after an answer (AC1). M2 opening the card writes (the page calls `TerminalHookSet` at load) (AC1). M3 the card shows when signed out (AC1). M4 `Set(true)` stores "yes" and writes nothing (AC2). M5 `Set(true)` skips the second place (AC2). M6 `Set(false)` only stores "no" and leaves the item (AC3). M7 off keeps the notes file (AC3). M8 `KeepOff` acts when an answer is stored (AC4). M9 `KeepOff` turns the hook on (AC4). M10 the terminal still asks when never answered (AC5). M11 the tip is printed at every switch (AC5). M12 the tip is printed after an answer (AC5). M13 the tip is stored or printed with no terminal (AC5). M14 the switch's position follows the stored answer, not the files (AC6). M15 "taken out by hand" shows as on (AC6). M16 the "every hook switched off" check is dropped (AC6). M17 a refused row shows as on (AC7). M18 the page writes a row with `innerHTML` (AC7). M19 "partly" is shown as plain on (AC7). M20 the WSL place is written through the share, so the mode changes (AC8; story 4's M21 on the new path). M21 a missing `leorna` command still counts as available (AC8). M22 the start step keeps what it added after an off (S5). M23 two rows of D5 swap places (S1). M24 a bridge method takes the file's path from the page (S2).

## What exists today (lines from the heads named in "Status and bases")

**Story 4 (the hook):**
- **The terminal question.** `switchChat` calls `r.askHook(ctx)` before it picks the chat (`chatupload/switch.go:312`). `askHook` asks only when a manager is set, a terminal is there, **no answer is stored** and a tool is used (`chatupload/terminal_hooks.go:73-77`). It prints three lines and `Add it? [y/N]: ` (`:78-81`). "y" runs `hooks.On` (`:84`); anything else runs `hooks.Refuse()` (`:90`). So an answer stored by anyone already stops the question. Nothing stores it from the app today.
- **The manager.** `toolhooks.Manager` (`chatupload/toolhooks/manager.go:51`): `Answer` (`:90`), `Used` (`:100`), `Refuse` (`:112`), `On` (`:196`), `Install` (`:217`), `Off` (`:286`), `Status` (`:393`). Its comment says part 5's settings screen can call it (`:49-50`). `On` and `Off` return one `Outcome` per place and tool: added, already there, no folder, refused with the reason, removed, WSL system not running (`:63-70`).
- **The state.** `hooks.json` in Leorna's settings folder, mode 600: the answer ("yes", "no" or none), what Leorna wrote per place and tool, and why a file was left alone (`chatupload/toolhooks/state.go:13`, `:23-30`). It is read and written with no lock (`:51`, `:67`).
- **The real state per tool** is already worked out by `Status`: on (with the time of the newest noted chat), off, not added (with the reason), or "you removed Leorna's line" (`manager.go:373-433`). It reads the tools' files each time, so a change from the terminal or by hand shows at the next read.
- **Places.** On Windows: this user's two tool folders, and the home of each **running** WSL system that has Leorna's script (`chatupload/hooks_windows.go:20-35`; `chatupload/toolhooks/wsl.go:66-100`). A stopped WSL system is never started. Each call into WSL has a 10-second limit (`chatupload/toolhooks/wsl_windows.go:24`). On plain Linux: this user's two folders, when a `leorna` command exists (`chatupload/hooks_linux.go:20-42`). On macOS there is no manager (`chatupload/hooks_other.go:9`).
- **The lines the terminal prints** for each outcome are in `hookLines`, `refusedLine` and `statusLines` (`chatupload/terminal_hooks.go:96-191`). The app needs its own, shorter lines for a page.
- **The app's start step** adds the hook where Leorna never wrote, when the answer is "yes" (`desktop/helper_entry_production.go:27-29`, `manager.go:217-237`).
- **Tests that depend on the question:** only `chatupload/terminal_ac_test.go` (its `:25`, `:48`, `:86-92`, `:208`). Every other test reaches "refused" with `Refuse()` directly.

**Story 5 (the page):**
- **The setup card** `#chat-setup` is the first child of `#workspace-settings` (`cmd/leorna-client/frontend/dist/index.html:258-274`), with its "saved" box `#chat-setup-done` (`:275-278`). It shows while the user is signed in and has not chosen what uploads (`chat-upload.js:63-66`). After Save it never shows again.
- **The Chats tabs** are four buttons with `data-chat-action` (`index.html:129-134`). `navigation.js` shows one panel per tab and hides the project folder parts for "What uploads" (`navigation.js:44-73`).
- **A switch with a label and an explanation** already has a look: `.auto-sync-setting` with `.auto-sync-toggle` and `aria-pressed` (`index.html:42-45`, `style.css:161-165`). "Pause uploads" and the folder switches reuse it (`index.html:196`, `chat-upload.js:227`).
- **The bridge** has one method per page call, each with a time limit, forwarding to a view behind a small interface (`desktop/chats.go:22-38`, `:102-110`). The chat view needs the saved company (`:45-54`). The hook needs no company and no sign-in, so it gets its own small part.
- **The window harness** opens the real page in headless Chrome, answers `ChatUpload…` calls from the real view and every other call from a fixed table, and takes the picture (`chatupload/window_harness_test.go:99-108`, `:183-193`, `:322`). `LoginStatus` is answered "signed in" (`:100`).
- **Page tests** are Node tests with a small fake page (`scripts/chat-upload-ui.test.cjs`, `scripts/navigation-ui.test.cjs`).

## Proved here (planner, 2026-12-19, scratch only under `~/.cache/jhu-planner/`; the repos, the worktrees, the real `~/.claude` and `~/.codex`, the sign-in and the live server were not touched)

The brief let me write only this plan file, so the probe files stay in scratch: `~/.cache/jhu-planner/t4/` is a `git archive` copy of story 4's head `6097841`; the probe is `chatupload/toolhooks/zz_probe_race_test.go` there. Copy it to `evidence/1k5ntzu0jhu/planner/` if you want to keep it.

- **P1. An "off" that comes while the start step runs is lost (story 4's code as it is).** `Install` reads the answer once at its start (`manager.go:218-219`) and saves its own copy of the state at its end (`:233-235`). The probe turns the hook off through a second manager on the same state file just before `Install` writes Codex's file. Result on `6097841`: `answer="yes", Leorna's item in Codex's file=true`: the off is gone and the line is back. With a switch in the app this can happen: the app's start step runs `Install` at every start, and each call into a WSL system can take seconds. With the 14-line change of D9 the same probe passes (`answer="no"`, no item), and the whole `toolhooks` package still passes.
- **P2. The switch's code cannot reach the server.** `go list -deps ./chatupload/toolhooks` on `6097841` holds no `net/http`, no `login` and no `handoff` package, on Linux and with `GOOS=windows CGO_ENABLED=0`. The package also passes `GOOS=windows CGO_ENABLED=0 go vet`. So the new layer goes into this package, and its Windows test can run as a Windows program through interop, as story 4's do.
- **P3. The combine has one text conflict** between stories 4 and 5 (`chatupload/switch.go`), by `git merge-tree` of the two heads. It is the combine step's, not this story's.
- **Not proved here:** the new page parts (they do not exist); anything on the combined base (it does not exist); the real Windows window (AC9). The window harness itself was proved by story 5.

## Design

### D1. The idea in plain words

- The app's switch calls the same manager as `leorna hooks on` and `leorna hooks off`. So the bytes written, the refusals, the undo and the stored answer are story 4's, unchanged. The app and the terminal share one state file, so each sees what the other did.
- A new small layer, `toolhooks.Switch`, turns the manager's answers into what the page shows: the switch's position, one sentence, and one line per place and tool.
- The page sends only "on", "off" or "keep it off". It never sends a path or a text.
- The terminal stops asking (Q4 A). It prints one tip, once.

### D2. The layer (`chatupload/toolhooks/switch.go`, no cgo)

```go
// Switch is Leorna's hook as the app's window shows and changes it.
type Switch struct {
	Manager *Manager         // nil: the hook is not available on this computer
	Program string           // the leorna command the local item names; "" skips the check
	WSLNote bool             // Windows: say that WSL systems are reached only while they run
	Now     func() time.Time
}

type SwitchView struct {
	State    string      `json:"state"`    // unavailable | unused | off | on | partly | failed | leftover
	On       bool        `json:"on"`       // the switch's position
	Answered bool        `json:"answered"` // an answer is stored ("yes" or "no")
	Used     bool        `json:"used"`     // Claude Code or Codex is used in some place
	Line     string      `json:"line"`     // D5
	Places   []PlaceView `json:"places"`
	Notes    []string    `json:"notes"`    // what the last click did that no row can show
	WSLNote  bool        `json:"wslNote"`
}
type PlaceView struct {
	Name string    `json:"name"` // "This computer" or "WSL: <name>"
	Rows []RowView `json:"rows"`
}
type RowView struct {
	Tool   string `json:"tool"`   // "Claude Code" or "Codex"
	File   string `json:"file"`
	State  string `json:"state"`  // on | waiting | muted | off | removed | unused | refused | leftover
	Line   string `json:"line"`   // D6
	ByHand string `json:"byHand"` // the item to add by hand, for a refused row
	CanAdd bool   `json:"canAdd"` // show "Add it again"
}

func (s *Switch) View(ctx context.Context) SwitchView
func (s *Switch) Set(ctx context.Context, on bool) (SwitchView, error) // Manager.On or Manager.Off, then View
func (s *Switch) KeepOff(ctx context.Context) (SwitchView, error)      // Manager.Refuse only when no answer is stored, then View
```

- `View` reads `Manager.Answer()`, `Manager.Used(ctx)` and `Manager.Status(ctx)`, and for each row that is on asks the existing `hooksOff` (`manager.go:174`) whether the tool has every hook switched off.
- `Status` gains one field, `Item` (the place's item text for that tool), so a refused row can show the line to add by hand.
- `Set(true)` with no manager, with a missing `Program`, or with no tool used returns an error sentence and writes nothing. `Set(false)` always runs `Off`.
- `Notes` after `Set(false)`: one sentence per `NotRunning` outcome: `<name> is not running. Start it, then press "Check again" to take Leorna's line out there.`
- A stored refusal reason is text, not an error value (`state.go:131-136`). The layer compares it with the texts of `ErrNotJSON`, `ErrShape`, `ErrLink`, `ErrChanging` and `ErrOwner`, besides `errors.Is` for a reason read just now.
- A place with the name "" is shown as `This computer`; any other as `WSL: <name>`.

### D3. Where the real switch comes from, and the bridge

- `chatupload.DefaultHookSwitch() *toolhooks.Switch`, in `chatupload/hooks_windows.go`, `hooks_linux.go` and `hooks_other.go` beside `defaultHooks`: the manager `DefaultOptions()` builds (the one the `leorna` command uses), `Program` = the `leorna` command the local item names (`<bin>\leorna.exe` on Windows), `WSLNote` true on Windows. On macOS the manager is nil.
- `desktop/terminal_hook.go`: three methods, each with a time limit and nothing else:

| Bridge method | Limit | Forwards to |
| --- | --- | --- |
| `TerminalHookOverview() (toolhooks.SwitchView, error)` | 30 s | `View` |
| `TerminalHookSet(on bool) (toolhooks.SwitchView, error)` | 90 s | `Set` |
| `TerminalHookKeepOff() (toolhooks.SwitchView, error)` | 15 s | `KeepOff` |

- The bridge holds the switch behind a small interface (tests use a recording fake) and builds `chatupload.DefaultHookSwitch()` on first use. It does not need the app's database, the company or the sign-in.
- One lock in the bridge for `Set` and `KeepOff`. A second call while one runs returns `Leorna is still changing the hook. Wait a moment.` (D7).
- Errors are whole plain sentences (`uiSentence`, story 5 `desktop/chats.go:297`). None holds a token, the server's address or the tenant id.

### D4. The page

- **The setup card.** `<section id="hook-setup" class="account-panel" hidden>` right after `#chat-setup-done` in `#workspace-settings`, and its result box `#hook-setup-done`. It shows when all hold: signed in (`LoginStatus`), the view's state is not `unavailable`, `used` is true, and `answered` is false. Heading `Switch tools from your terminal`. Then the row in the look of `.auto-sync-setting`: the label `Let Leorna know which chat is in which terminal`, the sentence under it, and the button `#hook-setup-toggle` (`.auto-sync-toggle`, `aria-pressed`, `aria-labelledby` the label, `aria-describedby` the explanation). Then the explanation list, then `You can change this any time in Chats > Terminal.` and the button `#hook-setup-off` ("Keep it off", class `secondary`).
- **The explanation, five sentences, the same in both places (asserted whole in the AC1 test):**
  1. `Leorna adds one line (a "hook") to the settings of Claude Code and Codex on this computer.`
  2. `Claude Code and Codex run it each time a chat starts.`
  3. `It only notes "this terminal = this chat" in a file on this computer. It reads no chat text and sends nothing.`
  4. `Turning it off removes only Leorna's line. Your own hooks stay as they are.`
  5. `Codex asks you once to trust it ("Hooks need review"). Choose "Trust all and continue".`
  With `wslNote`, one more: `Leorna also adds it inside each WSL system that is running and has the leorna command. A WSL system that is not running gets it the next time Leorna sees it running.`
- **After a click on the card's switch:** `#hook-setup` is hidden and `#hook-setup-done` shows `It is on. It works for chats you start from now on.`, plus, when a Codex row is on, ` Codex asks you once to trust it: open Codex and choose "Trust all and continue".`, plus, when the state is `partly`, ` Some files were left alone: see Chats > Terminal.`, and a button "Open Chats > Terminal". When nothing could be added, the card stays and shows D5's line. After "Keep it off": `Kept off. You can turn it on any time in Chats > Terminal.`
- **The tab (Q2 A).** A fifth button `data-chat-action="terminal"` with the text `Terminal`, and its panel `<div id="chat-terminal" class="chat-action-panel" hidden>` inside `#handoff-panel`: the heading, the two "Type … in a terminal" lines, the same switch row (`#terminal-hook-toggle`), the status sentence `#terminal-hook-status` (`role="status"`), the rows `#terminal-hook-rows` (one heading per place, one line per tool with its file in small text), the notes, the button `#terminal-hook-refresh` ("Check again"), the message line `#terminal-hook-message`, and the explanation list.
- **A refused row** has a `<details>` "Add it by hand" with the file's path and the item's text in a `<pre>`. A `removed` row has the button "Add it again" (it calls `TerminalHookSet(true)`).
- **`navigation.js`:** the tab list gains `terminal`; on that tab the "Project setup" block, the chat picker and `#handoff-message` are hidden, as for "What uploads".
- **`terminal-hook.js`** (plain script, the style of `chat-upload.js`): it reads `TerminalHookOverview()` and `LoginStatus()` at start, on `login-changed`, when the Terminal tab opens (`leorna-chat-action-changed`), when the window gets the focus again, and after each click. No timer: each read on Windows starts `wsl.exe`. While a call runs the switch is disabled and the message says `Turning it on…`, `Turning it off…` or `Checking…`. The two switch buttons stay the same elements, so the keyboard focus stays on them. All text goes in with `textContent`. File paths and items are data from disk, never markup.
- **Keyboard and screen readers:** every control is a real `<button>`; the switch says its state with `aria-pressed`; status texts are in `role="status"` elements; the rows are a list.

### D5. The switch's position and its sentence (one pure function with D6, mutation-tested, S1; first match wins; each sentence is asserted whole)

| # | When | State | Switch | Sentence |
| --- | --- | --- | --- | --- |
| 1 | there is no manager | `unavailable` | off, disabled | `The terminal hook is not available on this computer yet.` |
| 2 | the `leorna` command the item names is not there | `unavailable` | off, disabled | `The leorna command is not installed yet. Restart Leorna, then press "Check again".` |
| 3 | no tool folder exists in any place | `unused` | off, disabled | `Claude Code and Codex are not used on this computer yet.` |
| 4 | the answer is "no" and a row still holds Leorna's line | `leftover` | off | `Off. Leorna's line is still in a file Leorna cannot change: see below.` |
| 5 | the answer is "no", or none, and no row is on | `off` | off | `Off. A switch takes the newest chat of the folder, or shows a short list.` |
| 6 | every row of a tool that is used is on | `on` | on | `On. A switch takes the chat of the terminal you type in.` |
| 7 | some rows are on, some are not | `partly` | on | `On for <those that are on>. Not for <the others>: see below.` |
| 8 | the answer is "yes" and no row is on | `failed` | off | `Off: Leorna could not add its line. See why below.` |

The names in row 7 are `Claude Code` and `Codex`; with more than one place the place is added: `Codex (WSL: Ubuntu)`. A row whose tool folder does not exist does not count in rows 6 and 7. An answer of none with a row that is on (the line was pasted by hand) is row 6 or 7: the switch in the terminal reads the notes then too (`manager.go:137-148`).

### D6. One line per tool (each is asserted whole in the test named)

| Row state | When | Line | Test |
| --- | --- | --- | --- |
| `on` | on, a chat was noted | `On · last chat noted <age> ago` | AC6 test |
| `on` | on, Claude Code, no chat noted | `On · no chat noted yet. It works for chats you start from now on.` | AC2 test |
| `waiting` | on, Codex, no chat noted | `On · waiting for Codex. Open Codex once and choose "Trust all and continue".` | AC2 test |
| `muted` | on, and the tool has every hook switched off | `On · but <tool> has every hook switched off in its own settings, so nothing is noted.` | AC6 test |
| `off` | no line, never written | `Off` | AC3 test |
| `removed` | Leorna wrote it, it is gone | `Off · Leorna's line was taken out of this file.` + "Add it again" | AC6 test |
| `unused` | the tool's folder does not exist | `Not used here` | AC7 test |
| `refused` | not valid JSON | `Not added: this file is not valid JSON.` | AC7 test |
| `refused` | a link | `Not added: this file is a link. Leorna does not write through links.` | AC7 test |
| `refused` | unknown shape | `Not added: its hooks are not in a form Leorna knows.` | AC7 test |
| `refused` | kept changing | `Not added: another program kept changing this file. Try again.` | AC7 test |
| `refused` | another user's file (inside WSL) | `Not added: this file belongs to another user.` | S1 |
| `refused` | anything else | `Not added: the file could not be written.` | S1 |
| `leftover` | the answer is "no" and the line is still in the file | `Off · Leorna's line is still in this file. Take it out by hand.` | S1 |

`<age>` is story 3's `ageText`, as `leorna hooks status` prints it.

### D7. Sentences for failed clicks

- `Leorna is still changing the hook. Wait a moment.` (a second click while one runs).
- `The hook could not be changed. Press "Check again" and try once more.` (anything else; the page shows the rows as they are now).
- `Leorna could not save your answer. Try again.` (the state file could not be written).

### D8. The terminal (Q4 A)

- `askHook` becomes `tipHook`: when a manager is set, a terminal is there, no answer is stored, a tool is used, and the tip was not printed before, it prints
  `Tip: Leorna can take the exact chat of this terminal. Turn it on in the Leorna app (Chats > Terminal) or type: leorna hooks on`
  and records that it did. It reads no input and writes into no tool folder. With no terminal it prints nothing and records nothing. The switch goes on either way.
- The record: one new field in the state file, `tip` (the time), with `Manager.Tipped()` and `Manager.MarkTipped()`. `On`, `Off` and `Refuse` keep it.
- `hookQuestionLines`, `Add it? [y/N]: `, `It works for chats you start from now on.` and `Not added. To add it later: leorna hooks on` leave the terminal. `leorna hooks on|off|status` and their lines do not change. Story 4's lines for "no record of a chat in this terminal" do not change.
- **Story 4's accepted AC6 changes on purpose.** Its test `TestAC6TheHookIsAddedOnlyAfterAYes` is edited in the same commit: the three "asks once" cases ("n", Enter, no terminal) and the "y" case go; the cases `leorna hooks on` adds exactly one item, a second `on` changes nothing, and the switch goes on in the same run stay, reached with `leorna hooks on` in place of "y". The check in its test of `hooks off` that the next switch does not ask (`terminal_ac_test.go:208`) stays as it is. The commit message and the hand-over name this.
- Story 4's own live checklist (its last criterion, still owed to you) says in step 1 "Leorna asks to add the hook. Answer y". After this story, that step is "turn it on in the app" (the checklist of this plan). The finisher says so in the hand-over.

### D9. The start step gives way to an "off" (story 4's `Install`, the change proved in P1)

After `Install` has added somewhere and before it saves, it reads the state again. If the answer is no longer "yes", it takes out again what it just added, saves nothing, and returns nothing. The change is the 14 lines the probe used; the test is S5.

### D10. Tests and the live driver

- New test files in `chatupload`: `hook_window_test.go` (the helper and the harness's `TerminalHook…` table), `hook_switch_ac_test.go` (the six page criteria), `hook_tip_ac_test.go` (the terminal criterion, body `hookAC5(t, h)`), `hook_wiring_x_test.go` (S3), `hook_live_test.go` (`TestLiveHookAC5` = `hookAC5(t, newLive(t))`, skipped unless `LEORNA_LIVE_SERVER_FILE` is set; `LEORNA_LIVE_DRY_RUN=1` runs it against the local control plane; it prints no address, token, tenant id or email).
- The harness gets two small additions: a window can hold a hook switch, and a test can replace one fixed answer (`LoginStatus`). A window with no chat view answers `ChatUploadOverview` as the real bridge does with no company (story 5 `desktop/chats.go:106-108`).
- `chatupload/toolhooks`: `switch_test.go` (S1 and unit tests on scratch places, Linux), `switch_windows_test.go` (the Windows criterion).
- Pictures: `ac<N>-window.png` from the harness into `$LEORNA_E2E_SNAPSHOT_DIR`; scratch tool homes only; no banner, no test name and no address on the picture. Keep `TMPDIR` short so the file paths on the pictures stay short.
- The Windows test runs as story 4's did: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/builder/scripts/winrun.sh` and `acruns.sh:27-29` show the recipe (`WSLENV`, the scratch Windows folder, the state check before and after). Copy the script and give it the log folder as a variable: it writes into story 4's folder as it is.

### D11. Docs

- Client `README.md`: a new part "The switch in the app — 1k5ntzu0jhu" inside story 4's "The chat of this terminal" (where the switch is, what it says, the rows, "Keep it off", the tip). Story 4's paragraph "The question" is replaced by the tip.
- `toolconnector/claudecode/README.md` and `toolconnector/codex/README.md`: one sentence each that the item is now added from the app's switch or `leorna hooks on`, never from a question in the terminal.

## Contract and migration changes

**None.** No new call to the server. `contracts/control-plane.openapi.yaml` and the client's copy stay byte-identical (`make contracts-check`). No migration. `chats.db` keeps its columns. The hook's state file gains one optional field (`tip`); an older `leorna` program ignores it. If the builder finds it needs a server change after all, it stops and reports.

## Skills

Every role: `leorna`, then `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`. Builder: `test-driven-development`, `ux-frontend-workbench`, `frontend-testing-workflow`, plus `mutation-testing-discipline` for the guards (the mutant list above); mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Verification mechanics (orchestrator)

- One repo. `ac-check.sh --repo <client worktree> --base <the combined head the branch started from> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers the eight agent-run criteria. The last one is owed to Justin, so the wanted last line is `READY FOR THE USER`.
- The base is **not** `origin/main`. `review-check.sh --base` takes the same combined head.
- The verifier and the auditor each run the six page tests with Chrome only, the terminal test with their own control-plane binary from `249e35d` and their own containers and database (as in stories 4 and 5), and the Windows test through interop. Base logs: the same tests on the base head with head's test files copied in.
- Live checks come after `ac-check.sh` is satisfied, when Justin says his live server is up.
- The session sits in no story worktree: every writing agent starts in its own worktree, brought up to the named head first.

## Host prerequisites (WSL desktop; as stories 4 and 5 list them)

Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`; golangci-lint and govulncheck in `~/.local/leorna-toolchain/bin`; gcc; gitleaks; Node for the page tests; Docker with story 2's images (only for the terminal criterion's test); Chrome for Testing behind the wrapper script `LEORNA_TEST_CHROME_BIN` (story 5's plan, "Host prerequisites"); WSL interop (`wsl.exe`). No Windows C compiler: the Windows test is in the cgo-free package `chatupload/toolhooks`. Gates: `make check`, then `node --test scripts/*-ui.test.cjs`, then `make lint audit`, then `GOOS=windows CGO_ENABLED=0 go vet ./chatupload/command/ ./chatupload/terminals/ ./chatupload/toolhooks/ ./toolconnector/... ./application/...`, then `GOOS=darwin go vet ./chatupload/...`. Keep `TMPDIR` short and real (`~/.cache/jhu-<role>/t`). A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result, and rerun under the memory cap. No kill in the last 2 hours while planning.

## Tasks (one builder, leorna-client, in this order, one commit a task, `feat(1k5ntzu0jhu): …`, each green)

Each task is test first: write the named test, see it fail for the right reason, make it pass, run the package (`go build ./... && go vet ./...` plus the task's tests). No `.github/` change. Never write into the real `~/.claude` or `~/.codex`.

1. **Branch.** Read the combined head again and say which it is. `feat/1k5ntzu0jhu-hook-switch-in-app` from it, in the builder's own worktree. Run `make check` and every AC test of stories 3, 4 and 5 once and record the tally (the base line for S7). Run R2 on the base and keep the log.
2. **The start step gives way** (D9), with S5. First run the probe's test as it is and see the failure P1 shows.
3. **The rule** of D5 and D6 as a pure function, with S1. `Status` gains `Item`.
4. **The layer** (D2): `View`, `Set`, `KeepOff`, with unit tests on scratch places (both tools, two places, each refusal, the missing program).
5. **The real switch** (D3): `DefaultHookSwitch` per system; extend story 4's production pin (`pinProductionHooks`, `chatupload/hooks_wiring_linux_test.go:24`) so it also pins the switch's manager and program.
6. **The bridge** (D3), with S2.
7. **The harness and the first slice.** The harness's hook calls and S6. Then the AC1 test (it fails: no `#hook-setup`), the card's markup, `terminal-hook.js` for the card. Green.
8. **On from the card.** The AC2 test, the result box, S3 in its own file.
9. **The tab.** The fifth tab, `navigation.js`, the switch row, the status sentence, the rows, "Check again". The AC3 test. Update `scripts/navigation-ui.test.cjs` in the same commit (S8).
10. **Keep it off.** The AC4 test.
11. **The real state.** The row lines of D6, "Add it again", the reads on tab open and on focus. The AC6 test.
12. **Left alone.** The refused rows and "Add it by hand". The AC7 test.
13. **The terminal** (D8): the tip in place of the question, with the AC5 test; edit story 4's `TestAC6TheHookIsAddedOnlyAfterAYes` as D8 says, in the same commit. Then S7: every other test of stories 3, 4 and 5, unedited.
14. **Windows.** The AC8 test as a Windows program through interop (scratch places only).
15. **The page's own tests.** `scripts/terminal-hook-ui.test.cjs` (S4).
16. **Live driver.** `TestLiveHookAC5`; run it once with `LEORNA_LIVE_DRY_RUN=1`.
17. **Mutants** M1–M24 under the memory cap; a table in the hand-over (mutant → the test that failed).
18. **Docs** (D11).
19. **Gates and evidence** on the final head, real exit codes kept; R1; one picture per criterion, each opened and checked: scratch tool homes only, no address, no email, no banner. Stop at `ready-for-review`.

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Server.** This story changes no server code. An agent only confirms that Justin's own live server runs story 2's reviewed control-plane head. If it is behind, it installs that head in local image mode as the shared live notes say. Never Christian's or Yan's servers. The address stays in the mode-600 file.
- **L2. Per-criterion live checks.** One agent runs every "Live check (agent)" line above: the live driver from a scratch HOME for the terminal criterion, a real browser with the demo sign-in for the admin page "Chat upload", and the no-server checks on this desktop. One picture per criterion it accepts, `<evidence>/live/ac<N>-live.png`, with no address bar, domain, tenant id, token or email, plus its log. It puts back what it changed and deletes nothing by hand. A check that cannot run is reported as not run, with the reason, and that criterion stays NOT VERIFIED (live).
- **L3. Whole-app click-through walk.** After L2, one agent walks like a user: (a) the whole client page through the harness with scratch tool homes: all four left buttons, every tab of Chats (the five of them), the upload card and the hook card, the switch on and off, "Keep it off", "Check again", "Add it again"; (b) the whole admin console of the live server in a real browser: every page linked from the admin home, "Chat upload", "Signed-in computers", Change history. Read-mostly. It reports any error on screen, broken button or page that looks wrong, with pictures, and changes nothing it does not put back.
- **L4. Justin's own check.** The last criterion, with the checklist below.

## Live checklist (Justin; the (live) criterion)

It needs your Windows PC, this story's Windows app and your real sign-in. The server's address stays out of chat, ClickUp and screenshots. If the hook is already on from story 4's check, type `leorna hooks off` first; to see the card again, also delete `hooks.json` in `%APPDATA%\Leorna`.
1. Open the app (signed in), with Ubuntu running. "Account & tools" shows the card "Switch tools from your terminal". Read it: is every sentence clear?
2. Click the switch. Watch that no window flashes. The card says it is on.
3. Open Chats > Terminal. The switch is on. You see "This computer" and "WSL: Ubuntu", each with Claude Code and Codex.
4. Open Codex once. It says "Hooks need review". Trust the Leorna line. Your own hooks must not ask for review again. Leave Codex.
5. Open two Ubuntu tabs in the same project folder. Start `claude` in both and write one different message in each. Leave both. In the app press "Check again": Claude Code's line says "last chat noted".
6. In tab 1 type `leorna switch codex`: no question, Codex opens on tab 1's chat. The same in tab 2: tab 2's chat.
7. Type `leorna hooks off` in a terminal. In the app press "Check again": the switch is off. Click it on again, then type `leorna hooks status`: it says on.
8. Click the switch off in the app. Compare `~/.claude/settings.json` and `~/.codex/hooks.json` with how they were (`git diff` in your setup repo shows nothing).

## Security and privacy notes (for the PR text)

- **Nothing new leaves the computer.** The switch reads and writes only files on this computer (and inside running WSL systems). Its package has no way to the server (R1). The page makes three bridge calls and no request of its own (S4).
- **What kind of data.** The state file holds the answer, the paths of the two settings files, hashes of them and the time; mode 600. The page gets the file paths and Leorna's item to show them. No chat text, no token, no address. Nothing of it is uploaded, logged or sent to the server.
- **A clear yes.** The switch is off until the user clicks it. It is its own click, apart from the upload choice (Q3 A). The card says what is written and that it can be undone. "Keep it off" is remembered, so the app and the terminal do not ask again.
- **The page is treated as untrusted input.** It can send only on, off or keep-it-off: no bridge method of the switch takes a path or a text (S2). File paths, reasons and the item are shown with `textContent` (AC7's HTML case).
- **The user's files.** Every write is story 4's: one item at the end of one list, every other byte kept, links, broken files and unknown shapes refused, no tool folder made, the earlier file kept, off removes only Leorna's item. Codex's trust record is never written by Leorna: the user trusts the hook in Codex.
- **Off stays off.** The start step no longer puts the line back when an off came while it ran (D9, S5).
- **Agents** never touch the real `~/.claude`, `~/.codex`, PATH, registry or sign-in. Tests use scratch homes; the wiring test first checks that its state file is inside the scratch folder; the Windows test builds its own places.
- **Screenshots and logs** show scratch homes, a made-up company name and no address, token or email.

## OS caveats

- **Windows, the app is a window program:** the switch starts `wsl.exe` with no window (story 4's `RunIn`). Your checklist's step 2 looks for a flash.
- **Windows, the item's program:** the hook item names the console copy `leorna.exe`. If it is not installed, the switch says so and writes nothing (D5 row 2).
- **WSL:** a WSL system is listed only while it runs and has Leorna's script. A system that is not running gets the hook the next time Leorna sees it running (story 4). Turning the hook off while a system that holds the line is stopped leaves the line there; the switch says which system, and a later "Check again" plus off removes it. Each call into WSL can take seconds; the switch shows "Turning it on…" meanwhile.
- **Tool folders set by `CLAUDE_CONFIG_DIR` or `CODEX_HOME`** only in a shell profile are not seen by the app when it starts from the Start menu (story 2's caveat). The switch then adds the line in the default folders.
- **macOS and plain Linux:** the page is the same. On macOS the switch says the hook is not available yet. On plain Linux it works when a `leorna` command is on the PATH. Shipping stays Windows-only. Built and tested on Linux here; `GOOS=darwin go vet` only for macOS.
- **The real window** uses Windows' own browser part, not Chrome. Agents check the same page in headless Chrome; you check the real window (AC9).
- **Codex** asks for trust once per system: Windows and each WSL system have their own Codex folder.

## Risks

- **The base does not exist yet.** Lines and names above are from the heads of stories 4 and 5 as they are today. The builder reads the combined head first; if a name moved, it follows the name, and it reports any design change.
- **Story 4's accepted AC6 changes** (Q4 A). Its test is edited in a named commit. With Q4 B nothing of story 4 changes.
- **Two programs can write the state file at once** (the app, the helper, the `leorna` command). D9 closes the case that matters (an off that is lost). What is left: two "on" at the same moment can lose the note of which keys Leorna made in one file; off still removes the item. Follow-up 1.
- **The switch can be slow on Windows** with several WSL systems (10 seconds per call at worst). The limits in D3 allow for it.
- **Headless Chrome is not the real window.** The page uses only plain buttons and text, as story 5's parts do.
- **The user trusts nothing in Codex.** Then Codex's line stays "waiting for Codex", and Codex chats use story 3's way. The line says what to do.
- **A stale card.** "Keep it off" on a card that is out of date changes nothing (AC4).

## Choices made (say if you want any changed)

1. The app's switch and `leorna hooks on|off` are the same code and the same state file. There is no second place where the answer is kept.
2. The card stays until the user clicks the switch or "Keep it off". It has no "Not now": the two real answers are one click each.
3. The switch's position follows the files, not the stored answer: on when Leorna's line is really in at least one file and the answer is not "no".
4. With one tool on and one refused, the switch shows on and says for which tool it is not.
5. The page reads the state when it is opened, when the tab opens, when the window gets the focus, and on "Check again". No timer.
6. The card needs a sign-in (`leorna switch` needs one too). The tab's switch works without one.
7. The tip is printed once, and never with no terminal.
8. D9 touches story 4's `Install`: 14 lines, proved needed (P1).
9. No "copy" button for the line to add by hand: the text can be selected.
10. Probe files stayed in scratch, because the brief let me write only the plan.

## Assumptions (for the PR text)

- The card has no ACs; all nine are proposed here and approved with "go".
- Stories 3, 4 and 5 are accepted and combined before this build. No `main`.
- Claude Code 2.1.353 and Codex 0.165.0 are the versions story 4 proved; this story adds no new claim about the tools.
- Windows and WSL ship; Linux and macOS are built and tested only. No CI change: the window tests, the Windows test and the server test do not run in CI (they skip there), as in stories 4 and 5.
- The live server already runs stories 1 and 2; this story needs nothing new from it.

## Follow-ups (not in this story; I propose cards, I create none)

1. One lock around the hook's state file for the app, the helper and the command.
2. Show in the Terminal tab which chat each open terminal is in (the notes are there).
3. The same switch on macOS and plain Linux, once the command is installed there (story 3's follow-up 4).
4. A project-level "every hook switched off" setting is not seen (story 4's follow-up R3-1): the row then says on while the tool notes nothing.

## Other things found (not fixed here unless noted)

- An off that comes while the start step runs is lost on story 4's head. **Fixed here** (D9).
- Story 5's card text listed the hook permission; it was not built (see "What is already there"). **Built here.**
- Story 3's head `4dd5bd4` is not yet in story 4's or story 5's branch; the combine brings it in.

## Completion contract

The builder returns: branch, head SHA, the combined base SHA it started from, `git diff --stat <base>...HEAD`, the gate results with real exit codes, one line per criterion and supporting test (name → result, and for the Windows one that it ran as a Windows program), the S7 tally against the base tally with the one edited story-4 test named, the mutant table, the pictures it saved, anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write, no merge of `main`, no write into the real `~/.claude` or `~/.codex`. The story is ready for hand-over only when a fresh review is clean on the current head, the verifier and the blind auditor accept the eight agent-run criteria on that head, `ac-check.sh --reviews` prints `READY FOR THE USER` (the last criterion owed to Justin), and the live checks L1–L3 ran or are named as not run.

Forecast and receipt (planner): planned for 60 to 90 minutes. Comparable receipts used: the plans of stories 4 and 5 (same code, same harness, same pipeline). The time went into reading both stories' code at their heads and into the probe P1.


## Approval
- 2026-12-20: Justin said **"go"**: this plan, its proposed ACs and every ⭐ answer to its questions are approved as written. Build waits until stories 3–5 are accepted and combined (his "plan now, build later", 2026-12-19); the builder starts from that combined head and re-checks the cited lines.
- 1k5ntzu0jhu note: the lost-"off" race (plan D9/S5) is being fixed in story 4 itself (fixer 5, a lock around every read-modify-write of the hook state, Justin 2026-12-20 "Fix both in story 4"). The builder takes story 4's fix from the combined head and drops D9/S5's own fix if it is already there, keeping the regression test.
- 2026-12-21T01:25:22Z Builder dispatched (Opus xhigh) in worktree from story 5 head 3f83b0c (stories 1–4 already inside: no combine needed); card set to in progress. Siblings jhu/jhv/jjv build in parallel, combined once later.
- 2026-12-21T03:11:18Z builder ready-for-review at cb34202 (19 commits, AC1–AC8, 32/33 mutants killed by expected tests, M22b by lock test). Ruling 12: AC5 live expects +5 not +3. Next: review 1.
- 2026-12-21T03:12:20Z review 1 dispatched (Opus high, full, 3f83b0c..cb34202). Builder scratch ~/.cache/jhu-bl deleted (held env password files).
- 2026-12-21T03:51:44Z review 1: REVIEW AGAIN (R1-1 P1 Keep-it-off after failed click, R1-2 P2 Add-it-again writes everywhere, R1-3 P2 card wording). Fixer 1 dispatched.
- 2026-12-21T03:52:24Z fixer 1 dispatched (Opus high).
- 2026-12-21T04:41:41Z fixer 1 ready at 51ebbd4 (R1-1/R1-2/R1-3 fixed, 19/19 mutants; AddAgain bridge call added). Next: review 2 (full).
- 2026-12-21T04:41:57Z review 2 dispatched (Opus high, full 3f83b0c..51ebbd4).
- 2026-12-21T05:03:50Z review 2: REVIEW AGAIN (R2-1 P2 off with stopped WSL can't be finished, switch turns hook back on; R2-2 P2 AddAgain flips global no to yes). Fixer 2 next.
- 2026-12-21T05:04:29Z fixer 2 dispatched (Opus high): R2-1 per D2/WSL-caveat reading, R2-2.
- 2026-12-21T05:48:44Z fixer 2 ready at c5e0658 (R2-1 Check finishes a pending off; R2-2 AddAgain needs yes, not offered under no; mutants killed). Next: review 3 (delta 51ebbd4..c5e0658).
- 2026-12-21T05:49:04Z review 3 dispatched (Opus high, delta 51ebbd4..c5e0658).
- 2026-12-21T06:12:33Z review 3: ASK JUSTIN (P2-only R3-1: under-lock answer check untested) → standing 'Medium gets fixed' recorded in review-3/justin.json; fixer 3 (test-only).
- 2026-12-21T06:13:06Z fixer 3 dispatched (Opus high, test-only R3-1).
- 2026-12-21T06:22:14Z fixer 3 ready at b575c0d (K2a killed 3/3, K2b equivalent). Next: review 4 (delta c5e0658..b575c0d).
- 2026-12-21T06:22:31Z review 4 dispatched (Opus high, delta c5e0658..b575c0d).
- 2026-12-21T06:30:53Z review 4 clean: MOVE ON at b575c0d. All three now clean on own heads (jjv efe88fb accepted, jhv f8a13be, jhu b575c0d) → batch combine next.
- 2026-12-21T06:32:15Z batch combine dispatched (ctxsw-batch1: jjv → jhu → jhv onto feat/1k5ntzu0jhu-ctxsw-batch1 from 3f83b0c; evidence/ctxsw-batch1/combine-1/).
- 2026-12-21T07:07:38Z combine-1 ready: feat/1k5ntzu0jhu-ctxsw-batch1 at 122aed7 (only style.css conflict, keep both; full gates 0; 28/28 AC tests pass). Next: per-story delta reviews on 122aed7.
- 2026-12-21T07:08:43Z per-story delta review on combined 122aed7 dispatched (jjv r2, jhu r5, jhv r3; Opus high, 1 heavy suite each).
- 2026-12-21T07:22:32Z review 5 on combined 122aed7: clean, MOVE ON. Waits for jhv review 3.
- 2026-12-21T07:33:34Z one delta reviewer for fix 0b4dd3d (test-only, one file) writing jhv review-4, jjv review-3, jhu review-6.
- 2026-12-21T07:37:52Z delta review of 0b4dd3d clean for all three (MOVE ON); verifiers dispatched on combined 0b4dd3d (jjv → verifier-2/; Opus high; 1 heavy suite each).
- 2026-12-21T10:51:06Z verifier on combined 0b4dd3d: NOT clean — AC6 test misses plan mutant M14 flag-only form (aria-pressed on the failed page). Fixer 4 (test-only).
- 2026-12-21T10:52:22Z fixer 4 (combined, test-only AC6 aria-pressed) dispatched. Then: delta review of that commit for all three; a light re-verifier for jjv/jhv on the new head; full re-verifier for jhu; then blind auditors.
- 2026-12-21T10:58:09Z fixer 4 ready at c00baed (AC6 aria-pressed checks; M14a killed). Next: delta review c00baed for all three.
- 2026-12-21T11:03:37Z delta review c00baed clean for all three; re-verifiers dispatched on c00baed.
- 2026-12-21T11:15:55Z re-verifier (verifier-2) on c00baed: clean, READY 8/9 (AC9 live). Blind auditor dispatched.
- 2026-12-21T11:59:24Z auditor on c00baed: clean 8/9. ac-check --reviews: READY FOR THE USER 8 of 9 on c00baed (AC9 live owed).
