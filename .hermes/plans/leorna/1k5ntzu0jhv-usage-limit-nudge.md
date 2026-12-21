# Leorna offers to continue in the other tool when Claude Code or Codex hits its usage limit (1k5ntzu0jhv)

Plan only. Nothing is built yet. Planner: Fable 5.2, 2026-12-19. Follow-up to "autonomous context switching" (parts 3, 4 and 5). **Plan now, build later:** the builder starts only after stories 3, 4 and 5 are accepted and combined (see "Status and bases").

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. Where does the offer appear?**
- ⭐ **A. A Windows notification from the helper, and a card in the Leorna app.** The notification comes within about 20 seconds, also when the app window is closed. The card is there for when you missed the notification. Texts are below; say if you want other words.
- B. Only the card in the app. Simple and fully testable by agents, but you only see it when the app window is open.
- C. A line in the terminal where the tool sits. **This is not possible in an honest way.** At that moment Claude Code or Codex owns the terminal screen. Claude Code does run a hook when a turn fails at a limit (`StopFailure`), but it ignores what the hook prints. Codex has no hook for a limit; the only hook that sees a failed request runs on every request to the model. Writing into the terminal from outside would break the tool's screen. So a terminal line is not in this plan.

```
Notification (Windows)                          Card (Leorna app, top of the window)
┌──────────────────────────────────────────┐    Claude Code hit its usage limit
│ Leorna                                   │    Chat in my-app · the limit resets at 12:30 AM
│ Claude Code hit its usage limit          │    [ Continue in Codex ]   [ Not now ]
│ Continue this chat in Codex?             │
│ Folder: my-app. The limit resets at      │    After "Continue in Codex":
│ 12:30 AM.                                │    A terminal window opened. Codex starts there
│ [ Continue in Codex ]   [ Not now ]      │    with this chat.
└──────────────────────────────────────────┘
```
The notification and the card never show the chat's title or text. They show the two tool names, the folder's last name and the reset time.

**Q2. What does one click do?**
- ⭐ **A. It opens a new terminal window in the chat's folder and runs the switch there.** The window runs the same command you would type: `leorna switch codex --chat <that chat>`. If the chat needs a question first (Q5), the question is asked in that window. Then the other tool opens there with the chat. For a chat inside WSL, the window opens inside that WSL system.
- What a click **cannot** do: it cannot type into the tab where the limited tool sits, it cannot reuse that tab, and it cannot stop the old tool. The old tab stays as it is.
- B. The click only shows the command to type. No new window. Safer, but not "one click".

**Q3. How often may it notify? (the "no nagging" rule)**
- ⭐ **A. One offer per chat per limit period, and never more than one notification per tool in 10 minutes.** A limit period lasts until the reset time the tool wrote. More limit messages in the same chat before the reset make nothing new. If a second chat hits the same limit within 10 minutes, it is added to the card in the app without a second notification.
- B. One notification per tool per limit period (the quietest). A second chat that hits the limit two days later, before a weekly reset, gets no notification.
- C. A notification for every chat that hits a limit, no cap.

**Q4. Codex: the detection is proven only with a stand-in server.** You never hit a Codex limit on this desktop: 0 of your 191 Codex chat files hold one (I counted, I did not read them). I made the real Codex 0.165.0 hit a "usage limit" answer from a stand-in server on this computer, in a scratch home. It wrote a clear record (see "Limit detection"). A real limit was not seen.
- ⭐ **A. Build Codex now with that rule and one fallback.** The rule: the turn ended with Codex's own code `usage_limit_exceeded`. The fallback: the turn ended with an error whose text starts with "You've hit your usage limit". A test runs the real Codex against the stand-in each time (AC12), so a changed format in a new Codex version is caught. The first time you really hit a Codex limit, tell us if the offer came.
- B. Claude Code only now. Codex after you have a real sample.

**Q5. A chat that is private, in a folder that is off, paused, or never allowed.**
- ⭐ **A. The offer still shows. Nothing is sent without your yes.** The offer holds no chat text. When you click, the terminal window asks story 3's question first ("Send it this one time? [y/N]", or 1/2/3 for a chat you never decided about). "No" sends nothing and writes nothing.
- B. No offer at all for such chats. You would type `leorna switch` yourself.

**Q6. May agents show test notifications on your Windows screen, and write test keys in the Windows registry?** The checks of the tenth and eleventh criteria need this. A test notification named "Leorna test" pops up for a few seconds and a console window opens and closes. The keys are for the current user only, have test names, and are removed after each run.
- ⭐ **A. Yes.** Then only one criterion is yours (the last one).
- B. No. Then those two criteria become your own checks too.

**Q7. Your own check (the last criterion): may its checklist write one made-up chat into your real Claude Code folder inside WSL?** You run one small script yourself. It writes one new chat file with a "say hi" message and a usage-limit line, in a scratch project folder. It touches no other file, and the checklist removes it at the end. A real limit cannot be made on demand.
- ⭐ **A. Yes, the made-up chat.** And when the first real limit hits later, tell us if the offer came.
- B. No. Wait for a real limit. Then the last criterion stays open until one happens.

## Status and bases

**Status:** waiting for Justin's "go". Card: [Leorna offers to continue in the other tool when Claude Code or Codex hits its usage limit](https://app.clickup.com/t/1k5ntzu0jhv), Sprint 13, status "to do". **No ACs on the card.** All ACs below are proposed.

**One repo: leorna-client. No control-plane change, no contract change, no database change.** Tests that need a server use story 2's control plane, `feat/1k5ntzu0b0p-background-chat-upload` = `249e35d`.

**Heads read (2026-12-19 21:55 EST, with `git show`, `git grep` and `git log` only; nothing checked out, no worktree touched):**
- Story 3, `feat/1k5ntzu0b0q-leorna-switch` = `14c64ae97dd5499d0472fd61ecff618b7129277b`.
- Story 4, `feat/1k5ntzu0b0t-switch-exact-chat` = `6097841567438f81a53384355747cd3840c02ffd`. Lines named "story 4" are from this head.
- Story 5, `feat/1k5ntzu0b0u-choose-chats-upload` = `ad28b3660fbf09cf7435b27f178fbe5c7dab8eb0`. Lines named "story 5" are from this head. It moved twice while I planned (`c1d35e7` → `cf96d65` → `ad28b36`, test files only; every file I cite is unchanged between them). Story 3 moved once (`4dd5bd4` → `14c64ae`, one test file).
- Story 5's branch holds neither story 4 nor story 3's newest head (`git merge-base --is-ancestor`).
- **The base of this story does not exist yet.** It is story 5's final branch with the final branches of stories 3 and 4 merged in (the combine, a separate step before this build). **The builder reads the combined head again before branching, names it, and checks every line this plan cites.** New branch: `feat/1k5ntzu0jhv-usage-limit-nudge`.

**Stacking rule (Justin, 2026-12-18):** never merge `main`, never bring `main` in. If the combined branch gets a new commit, merge that branch in (a merge, never a rebase) and run the gates and every AC test again. `ac-check.sh --base` and `review-check.sh --base` take the combined head this branch started from, never `origin/main`.

**Does this story depend on the hook-switch card (1k5ntzu0jhu)? No.** This story reads the chat files. It adds no hook and needs no hook. It works when the hook is off. The two stories touch the same page files and the same bridge file, so whichever is built second merges the first one's branch in (or both go through the batch combine). One nice effect if the hook-switch story is in first: the terminal window of an offer no longer asks story 4's one-time hook question.

## Playback

When Claude Code or Codex says "you hit your usage limit" in the middle of a chat, Leorna notices it by itself. It offers to continue that same chat in the other tool. One click runs the same switch as `leorna switch <tool>` for that chat, so the user does not need to know the command. Saying no, or not answering, changes nothing. There is one offer per limit hit and no nagging. Private and never-allowed chats are not sent without a yes. Claude Code and Codex only. Windows first, WSL included.

## Summary and size

- **Notice:** the helper (the program without a window from story 2) looks at the chat files every 20 seconds. It reads only the new end of files that grew. It looks for the one record each tool writes at a usage limit.
- **Offer:** a small file on this computer keeps the open offers. The helper shows a Windows notification. The app shows a card.
- **Click:** a new terminal window runs `leorna switch <other tool> --chat <chat>`. Everything after that is story 3's switch, unchanged.
- New code: one new package without cgo (`chatupload/limits`), a few lines in the helper's start, three view calls with their bridge methods, one small page script, one new flag on `switch`. No new dependency: the notification library is already in `vendor/`.
- Size guess: about 1,800 to 2,400 lines with tests. Thirteen criteria; one is yours.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test, a verification line and a "Live check (agent)" line. Words used:
- "A usage-limit line" means the record the tool itself writes into the chat file at a usage limit, in the real shape (see "Limit detection").
- "A look" means one round of the helper's new watch.
- "The other tool" is Codex for a Claude Code chat and Claude Code for a Codex chat.
- "The window" means the app's real page (`cmd/leorna-client/frontend/dist`), opened by story 5's window harness and clicked like a user.
- "The server count" is the number "Chats stored" on the admin page "Chat upload".

- AC1 (proposed): Given the helper runs, the user is signed in, offers are on and Codex was used on this computer, when a Claude Code chat file gets a usage-limit line (weekly, 5-hour or model limit), then after one look exactly one offer to continue that chat in Codex exists, with that chat's id, its folder and the reset time the tool wrote, and exactly one notification was shown; and none of these make an offer: a "too many requests" answer that is not the usage limit (both real shapes), a server-error line, a sign-in-error line, a sub-agent line, a normal message or a user message that only quotes the limit text or the limit record, a usage-limit line whose reset time has passed, and a usage-limit line that was already in the file when the helper started and is 16 minutes old (14 minutes old does make one). Test: `TestAC1ClaudeCodeUsageLimitLineMakesOneOfferForCodex`
  - Verification: `go test -v -count=1 -run '^TestAC1ClaudeCodeUsageLimitLineMakesOneOfferForCodex$' ./chatupload/` with the variables of "Per-AC detail"; pass line present, no skip.
  - Live check (agent): no server is involved. On this desktop the agent runs the same test from the reviewed head with scratch tool homes and saves the terminal picture as `ac1-live.png`.
- AC2 (proposed): Given the same setup with Claude Code used on this computer, when a Codex chat file gets the record of a turn that ended at the usage limit (the shape the real Codex writes from its screen and from `codex exec`, and the fallback shape of Q4), then after one look exactly one offer to continue that chat in Claude Code exists with the chat's id, folder and reset time, and one notification was shown; and none of these make an offer: a turn that failed with plain "too many requests", a usage counter at 100 % with a turn that ended normally, a Codex sub-agent thread, a message that only quotes the limit text, and a record older than 15 minutes at helper start (16 minutes: none; 14 minutes: one). Test: `TestAC2CodexUsageLimitRecordMakesOneOfferForClaudeCode`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head with scratch tool homes and saves `ac2-live.png`.
- AC3 (proposed): Given an offer was made for a chat, when more usage-limit lines arrive in that chat before the reset time, when the helper is stopped and started again, or when the user said "Not now", then no second offer and no second notification is made for that chat; when another chat of the same tool hits the limit 9 minutes after a notification, then it is added to the open offers without a notification, and at 11 minutes it gets its own notification; when the reset time has passed and the chat hits a limit again, then a new offer is made; and when the tool wrote no reset time, the period is 60 minutes (a new line at 59 minutes: nothing; at 61 minutes: a new offer). Test: `TestAC3OneOfferPerChatAndLimitAndNoRepeatNotifications`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head and saves `ac3-live.png`.
- AC4 (proposed): Given an open offer for a Claude Code chat whose upload is allowed, when the offer is accepted (from the app's button and, in a second run, from the notification's link), then exactly one terminal start is asked for, in the chat's folder, with the command `leorna switch codex --chat <that chat's id> --from-offer`; running that command gives what `leorna switch codex --chat <id>` gives: the server holds the chat up to its last message, a Codex chat with that last message exists, and Codex is opened with it; the offer is marked used, and accepting it a second time starts nothing; and the same holds from Codex to Claude Code. Test: `TestAC4AcceptingAnOfferRunsTheSameSwitchForThatChat`
  - Verification: same command form with this test name and the `LEORNA_E2E_*` variables set; pass line, no skip.
  - Live check (agent): run the live driver's step `TestLiveLimitAC4` from a scratch HOME against the live server. The chat read back from the live server must end with the scratch chat's last message. In the browser the server count is 1 higher than before the step. Picture `ac4-live.png`.
- AC5 (proposed): Given an open offer, when the user clicks "Not now" (in the window, and in a second run through the notification's link), or does nothing until the reset time, then no file in either tool's folder changed, the upload settings file (`chats.db`) holds the same rows, no request was sent to the server, no terminal was started, the offer is no longer shown, and it is not shown again for that chat in that limit period. Test: `TestAC5NotNowOrNoAnswerChangesNothing`
  - Verification: same command form with this test name and the `LEORNA_E2E_*` variables set; pass line, no skip.
  - Live check (agent): run `TestLiveLimitAC5` against the live server; the server count is the same before and after. Picture `ac5-live.png`.
- AC6 (proposed): Given a usage-limit line in a chat that is private, in a chat whose folder is off, in a chat while uploads are paused, and in a chat the user never decided about, when a look runs, then the look sends no request to the server, and the offer file, the notification and the card hold no chat title and no chat text; when the offer is accepted, then the terminal command asks story 3's question first; on "n" or Enter nothing is sent, no chat is written and no tool is opened; on "y" the chat is sent this one time and the switch goes on; and with no terminal to ask in, the command ends with code 3 and sends nothing. Test: `TestAC6AnOfferForAPrivateOrNotAllowedChatSendsNothingWithoutAYes`
  - Verification: same command form with this test name and the `LEORNA_E2E_*` variables set; pass line, no skip.
  - Live check (agent): run `TestLiveLimitAC6` against the live server with a scratch chat marked private; after "n" the server count is unchanged, after "y" it is 1 higher. Picture `ac6-live.png`.
- AC7 (proposed): Given a usage-limit line arrives, when the user is signed out, or the company turned chat upload off, or the other tool was never used in that place (no folder of it), or the other tool is itself inside its own limit period, or offers are switched off, then no offer is made and no notification is shown (five separate cases); and when offers are switched on again, the next usage-limit line makes an offer. Test: `TestAC7NoOfferWhenTheSwitchCannotWorkOrOffersAreOff`
  - Verification: same command form with this test name; pass line, no skip.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head and saves `ac7-live.png`.
- AC8 (proposed): Given two open offers and a signed-in user, when the window opens, then a card at the top shows on "Account & tools" and on "Chats", with one row per offer, newest first: the tool that hit its limit, the folder's last name, the reset time, and the buttons "Continue in <other tool>" and "Not now"; when "Continue in Codex" is clicked, then the offer is accepted once and the row says "A terminal window opened. Codex starts there with this chat."; when "Not now" is clicked, the row goes away; when the switch "Offer this when Claude Code or Codex hits its usage limit" in Chats > Continue my chat is turned off, the card goes away and the switch shows off after the window is opened again; and with no open offer there is no card. Test: `TestAC8TheWindowShowsTheOffersAndItsButtonsWork`
  - Verification: same command form with this test name and `LEORNA_TEST_CHROME_BIN` set; pass line, no skip. Screenshot `ac8-window.png` (the card with two rows).
  - Live check (agent): run `TestLiveLimitAC8` from a scratch HOME against the live server: it opens the app's real page signed in to the live server, shows the card for a scratch chat and clicks "Continue in Codex"; the chat read back from the live server ends with the scratch chat's last message. Picture `ac8-live.png`.
- AC9 (proposed): Given an offer for a chat whose title, first message and folder path are known to the test, when its notification is built, then it has the title "<tool> hit its usage limit", the sentence with the folder's last name and the reset time, and the two buttons, and it holds no chat title, no message text, no full folder path, no chat id, no email and no server address; and when the notification's link is opened, then a link with the offer's own id accepts that offer once, and each of these does nothing at all: an unknown id, a used id, an id of an offer past its reset time, an id with 31 or 33 characters, an id with capital letters, and a link followed by more words or quotes. Test: `TestAC9NotificationShowsNoChatTextAndItsLinkWorksOnlyOnce`
  - Verification: `go test -v -count=1 -run '^TestAC9NotificationShowsNoChatTextAndItsLinkWorksOnlyOnce$' ./chatupload/limits/`; pass line, no skip.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head and saves `ac9-live.png`.
- AC10 (proposed): Given Windows and the Leorna program built without a console window, when the program is asked to show an offer, then Windows' own notification list for Leorna's test name holds one notification with the title, sentence and two buttons of the ninth criterion; when the notification's link is opened through Windows, then a new console window starts the leorna command with `switch codex --chat <id> --from-offer` in the chat's folder, and the program itself opens no other window; and when the helper's install step and then its remove step run, then the two registry entries (the notification name and the link) are there after install and gone after remove. Test: `TestAC10WindowsShowsTheNotificationAndItsLinkOpensATerminal`
  - Verification: the Windows test program of `./chatupload/limits/` built from the head and run on this desktop through interop with `LEORNA_TEST_WINDOWS_NOTIFY=1` (as stories 3 and 4 run their Windows tests); pass line, no skip. A test notification shows on the screen for a few seconds.
  - Live check (agent): no server is involved. On this Windows desktop the agent runs the same Windows test program built from the reviewed head, saves the read-back of the notification list and the `reg query` lines before and after, and saves the terminal picture as `ac10-live.png`.
- AC11 (proposed): Given Windows with a running WSL system and a Claude Code chat in a scratch home inside it, when the chat file gets a usage-limit line, then the Windows helper's look finds it through the WSL file share and makes one offer; and when the offer is accepted, then the terminal is started inside that WSL system, in the chat's own folder, through the user's login shell (a value set only in the scratch shell profile is seen), and runs `leorna switch codex --chat <id> --from-offer` there; and a folder name with a space, a quote and a semicolon arrives unchanged as the working folder and runs nothing. Test: `TestAC11AWSLChatsOfferOpensTheTerminalInsideThatWSLSystem`
  - Verification: the Windows test program of `./chatupload/limits/` run through interop with `LEORNA_TEST_WSL_DISTRO` and `LEORNA_TEST_WSL_HOME` set to a scratch home (as story 3's WSL test); pass line, no skip. It never uses Justin's real home inside WSL.
  - Live check (agent): no server is involved. On this Windows desktop the agent runs the same Windows test program from the reviewed head against a scratch folder inside this Ubuntu, shows the recorded folder and command from the Linux side, and saves `ac11-live.png`.
- AC12 (proposed): Given the real Claude Code and the real Codex installed on this computer, each started in a scratch home and pointed at a stand-in server on this computer, when the stand-in answers "usage limit reached" to one request of each tool, then the chat file each tool writes makes exactly one offer after one look (Claude Code to Codex, Codex to Claude Code) with a reset time; and when the stand-in answers a plain "too many requests", then neither chat file makes an offer. Test: `TestAC12RealClaudeCodeAndCodexLimitRecordsAreNoticed`
  - Verification: `LEORNA_REAL_TOOLS=1 go test -v -count=1 -run '^TestAC12RealClaudeCodeAndCodexLimitRecordsAreNoticed$' ./chatupload/limits/`; pass line, no skip; the log names both tool versions.
  - Live check (agent): no server is involved. The agent runs the same test from the reviewed head with the tools installed that day, names both versions in the log, and saves `ac12-live.png`.
- AC13 (proposed) (live): Given your Windows PC with this story's app, your real sign-in, and your real Claude Code and Codex inside WSL, when the made-up chat of the checklist gets its usage-limit line, then within one minute a Windows notification "Claude Code hit its usage limit" appears with the folder name; when you click "Continue in Codex", then a terminal window opens inside WSL in that folder and Codex opens with the chat's "say hi" message; the card in the app shows the same offer until then; no other window flashes; and a second made-up limit line in the same chat makes no second notification (checklist in "Live checklist").

### Per-AC detail

Common environment for every command (from the client worktree):
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/jhv-<role>/t"; mkdir -p "$TMPDIR"
export LEORNA_TEST_CHROME_BIN=<wrapper script, as story 5's "Host prerequisites">   # the window test
export LEORNA_E2E_SNAPSHOT_DIR=<evidence folder of the role>                         # where ac8-window.png is written
# the tests of the fourth, fifth and sixth criteria also need story 5's LEORNA_E2E_* variables
# (control-plane binary built from 249e35d, its manifest, the database, ClickHouse, MongoDB)
# the real-tool test adds the node bin folders to PATH so that `claude` and `codex` are found
```
A test that cannot find its variables prints `--- SKIP`. **A skip is a failed check**, never a pass. The Go version is the one the combined base's `go.mod` names (1.27.5 today).

| Test (run only this one) | Package | Why it fails on the base (the combined head) |
| --- | --- | --- |
| `TestAC1ClaudeCodeUsageLimitLineMakesOneOfferForCodex`, `TestAC2CodexUsageLimitRecordMakesOneOfferForClaudeCode`, `TestAC3OneOfferPerChatAndLimitAndNoRepeatNotifications`, `TestAC7NoOfferWhenTheSwitchCannotWorkOrOffersAreOff` | `./chatupload/` | The test files use the new package `chatupload/limits` and the helper's new watch setting: the package fails to build with `undefined:` or "no required module provides package". By behaviour too: the base has no code that reads a usage-limit line (`git grep` finds none, see "What exists today"), so no offer file is ever written. |
| `TestAC4AcceptingAnOfferRunsTheSameSwitchForThatChat`, `TestAC5NotNowOrNoAnswerChangesNothing`, `TestAC6AnOfferForAPrivateOrNotAllowedChatSendsNothingWithoutAYes` | `./chatupload/` | The same build failure. By behaviour too: the base's `switch` refuses the word `--from-offer` with its usage line (story 4 `chatupload/switch.go:184-251`). |
| `TestAC8TheWindowShowsTheOffersAndItsButtonsWork` | `./chatupload/` | The same build failure. By behaviour too: the base's page has no `#limit-offers` (the verifier runs the page-only receipt R1 once on the base and saves it). |
| `TestAC9NotificationShowsNoChatTextAndItsLinkWorksOnlyOnce`, `TestAC12RealClaudeCodeAndCodexLimitRecordsAreNoticed` | `./chatupload/limits/` | The package does not exist on the base: `go test` ends with "no Go files" or a build failure. |
| `TestAC10WindowsShowsTheNotificationAndItsLinkOpensATerminal`, `TestAC11AWSLChatsOfferOpensTheTerminalInsideThatWSLSystem` | `./chatupload/limits/` (Windows) | The package does not exist on the base: the Windows test program cannot be built. |

Where a test can reach the feature through the command line and files only, the builder writes it that way, so it fails on the base test by test. Supporting tests that call new functions go in their own test files.

### What each test asserts (for the builder, reviewers, verifier and auditor)

- **Test of AC1.** It starts the real watch through the helper's own start code with scratch tool homes, a recording notifier and test doubles for "signed in" and "company switch on". Fixtures are whole lines in the real shape (copied from "Limit detection" and from the scratch files named there), one per case of the AC sentence, each in its own chat file. Three positive lines: `rateLimitType` `seven_day`, `five_hour`, `seven_day_opus`. Negative lines: the "Request rejected (429)" shape (no `apiError`), the "Server is temporarily limiting requests" shape (no `apiError`, `apiErrorIsTransient` true), a `server_error` line, an `authentication_failed` line, the positive line with `isSidechain` true, an assistant line whose text is `You've hit your weekly limit · resets 12:30am` without the error fields, a `user` line whose text content holds the whole positive line as text, the positive line with a reset time one minute in the past. Start-time cases: a file that already holds the positive line stamped 16 minutes ago and one stamped 14 minutes ago, both present before the watch starts. It asserts the offer's fields one by one, the notifier's call count per file, and that the offer file holds no message text.
- **Test of AC2.** The same form with Codex files. Positive: the two-line shape from the Codex screen (`originator` `codex-tui`), the same from `codex exec`, the same without the `token_count` line before it (reset time unknown), and the fallback: a `task_complete` whose `error.message` starts with `You’ve hit your usage limit` (curly apostrophe) and one with a straight apostrophe, both with another `codex_error_info`. Negative: `codex_error_info` as the object `{"response_too_many_failed_attempts":{"http_status_code":429}}`; a `token_count` with `used_percent` 100.0, `rate_limit_reached_type` null and a normal `task_complete`; the positive pair in a file whose first line has `source` as an object (`{"subagent": …}`); a `response_item` message that quotes the limit text; 16 and 14 minutes at start.
- **Test of AC3.** One fake clock. Cases in the order of the AC sentence. It counts offers and notifier calls after each step. The helper restart is a second watch on the same folder and the same offer file. Bounds: 9 and 11 minutes; 59 and 61 minutes; one second before and one second after the reset time.
- **Test of AC4.** End to end with the local control plane (story 3's harness, `newE2E`). The starter is a recorder. The test asserts the recorded program, words and folder exactly, then runs the recorded words through the real command with a fake terminal, and asserts what story 3's own first criterion asserts (server chat ends with the last message, the Codex chat exists, the tool start was asked for). Two runs for the two ways to accept, and one run in the other direction. A second accept: recorder count stays 1.
- **Test of AC5.** The same harness. Before and after: a hash over every file of both tool homes, the rows of `chats.db`, the harness's request count. Three runs: "Not now" in the window layer, the link with `:no`, and the clock moved past the reset time.
- **Test of AC6.** The same harness, four chats (private, folder off, paused, never decided). The look's request count is 0. The offer file, the notification text and the card's data are searched for the chat's title and for a marker word that is in every message. Accept then runs the recorded command three times per chat: answer "n", answer "y", and no terminal (code 3). After "n" and after code 3: server count and tool homes unchanged.
- **Test of AC7.** Five cases, each with its own fresh folder, and the control case (all fine: one offer). The "other tool is limited" case first feeds a Codex usage-limit record, then a Claude Code line: no offer for either direction while both periods run. Last: offers off (through the view's call), a line: nothing; on again, a new chat's line: one offer.
- **Test of AC8.** Story 5's window harness with the real view. It asserts the card's texts whole, its place (visible on both left buttons), the order of the two rows, the calls the page made (`ChatUploadOfferAccept` once with the right id), the texts after each click, that the buttons are real `<button>` elements and the result line has `role="status"`, and that all offer text went in as text (a folder named `<img src=x onerror=alert(1)>` shows as text and adds no element).
- **Test of AC9.** Pure Go. It builds the notification for an offer whose chat has a known title and first message, and asserts every text field whole. Then the link cases: each bad link leaves the offer file byte for byte unchanged and the starter recorder empty.
- **Test of AC10.** Windows. A scratch notification name and a scratch link name (both with a random part), written by the same code the install step uses. It reads Windows' notification list for that name with PowerShell 5.1 and asserts the title, sentence and button texts. It opens the link through Windows (`ShellExecute`), with a small recording program in place of `leorna.exe` (the pattern of story 3's `LEORNA_COMMAND_HELPER`), and asserts the words and the working folder. It removes the notification and both keys at the end, also when it fails.
- **Test of AC11.** Windows with the real Ubuntu. A scratch home inside WSL holds a scratch Claude Code folder, a scratch shell profile that sets one marker value, and a recording script named `leorna` first on the scratch PATH. The chat's folder is named `my app'; touch pwned;x`. It asserts the recorded folder, words and marker, and that no file `pwned` exists.
- **Test of AC12.** Linux. It starts two stand-in servers in the test itself on `127.0.0.1` (random ports), runs `claude -p "say hi"` and `codex exec "say hi"` once per answer kind in scratch homes (see "Limit detection" for the exact settings), then runs one look over the scratch homes. Every scratch Codex `config.toml` sets `check_for_update_on_startup = false`. The test kills what it started.

### Supporting tests and receipts (not ac-check rows; "go" approves them too; the verifier runs them and names the head)

- S1. The reader, table-driven and pure (`limits.Scan`): every line of the tests of AC1 and AC2, plus a line cut in the middle, a line of 4 MiB, CR LF line ends, a NUL byte, text that is not JSON, the limit record nested inside another field, 10,000 limit lines in one file (the last one wins, bounded memory). A short fuzz run finds no panic.
- S2. The offer file: 0600 on Linux, written through a temp file and a rename under a lock file, three writers at once (helper, app, link opener) lose nothing, a file with a newer `version` is left alone and makes no offers, a broken file is set aside once (`.broken`) and a new one started, offers are dropped 7 days after their period ended.
- S3. A look opens no file that did not grow, reads at most 1 MiB per file per look, and with 1,500 old files and 3 growing files it opens exactly 3 (counted through a file-open hook).
- S4. Stories 2 to 5 still hold: every one of their AC tests and supporting tests passes on this story's head, unedited. The helper still runs alone and still hands over to an updated program (story 2's seventh and eighth criteria), with the watch running.
- S5. The watch never calls the server: a run of 50 looks with every case of the first three tests makes 0 requests (the harness's network recorder).
- S6. The `--from-offer` word: after an error on Windows it prints `Press Enter to close this window.` and waits; without the word nothing changes in `switch` (story 3's and 4's tests pass unedited); for a Claude Code chat it prints the one line about Claude Code's own waiting (D7).
- S7. On macOS and Linux the accept call starts nothing and returns the command to type; the card shows it with a "Copy" button.
- R1 (receipt): the page-only check on the base: the base's own harness opens the base's page; `#limit-offers` does not exist.
- R2 (receipt): `gitleaks dir --ignore-gitleaks-allow` over the new fixtures and test files, before the first commit. Fake tokens in fixtures are built from parts.
- R3 (receipt): `reg query` of the two real key paths on this desktop before and after the Windows tests: equal (the tests use only scratch names).

### Mutants the builder must kill (mutation-testing-discipline, under the 4 GB cap)

The Claude Code rule without the `apiError` check; without the sub-agent check; reading the limit text instead of the fields. The Codex rule accepting any `task_complete` with an error; without the sub-agent check. The 15 minutes at start as 10 and as 20. The 10 minutes between notifications as 8 and as 12. The 60 minutes as 50 and as 70. The period check removed. Each of the five "no offer" checks removed, one at a time. Accept without the "only once" check. The link reader accepting 31 or 33 characters, capital letters, or extra words. The starter putting the folder into the shell text. The notification with the chat's title added. An offer past its reset time accepted. "Not now" not stored.

## What exists today (lines from the heads named in "Status and bases")

- **Nothing notices a usage limit.** `git grep -i -E 'usage_limit|usage limit|isApiErrorMessage|codex_error_info|StopFailure'` over stories 3, 4 and 5 (without `vendor/`) finds 0 lines. The only near thing is the usage reader skipping Claude Code's made-up model name (`usage/claudecode.go:13`).
- **The switch.** `leorna switch <claude|codex> [--chat <session id>] [--no-open]`, exit codes 0/1/2/3 (story 4 `chatupload/switch.go:30-41`). Its words are read in `parseSwitch` (`:184-251`); `--chat` takes a valid session id and then the chat is taken wherever it is. The line it prints: `Switching … chat "<title>" (changed <age> ago) to <tool>.` (`:305-330`).
- **The consent rule.** `SwitchConsent` (story 5 `chatupload/decide.go:113`): company off → refuse; private, folder off or paused → ask again; allowed → no question; anything else → ask 1/2/3. With no terminal the switch ends with code 3 and sends nothing (story 3's sixth criterion).
- **The one-time hook question.** The first switch in a terminal can ask `Add it? [y/N]: ` (story 4 `chatupload/terminal_hooks.go:73-93`). It also shows in an offer's terminal window, once per user. The hook-switch card removes it.
- **The helper.** `leorna-client.exe --chat-upload-helper`, no window (story 5 `cmd/leorna-client/main.go:52-57`). Its `run` takes the lock `chat-upload.lock`, starts a small timer loop for new WSL systems, and builds the upload `Runner` (`chatupload/process.go:24`, `:32`, `:64`, `:90`). The upload round runs every 3 minutes ± 30 seconds (`chatupload/runner.go:49-50`, `:149`) and returns early when signed out, paused, off or backing off (`:186-250`). So an offer cannot ride on the upload round: it would come up to 3 minutes late, or not at all while paused.
- **Chat files.** `sources.Files` lists every main chat file of both tools in every place: this computer and each running WSL system (story 5 `chatupload/sources/sources.go:22-37`, `:54-80`). Claude Code sub-agent files are not listed (`toolconnector/claudecode/tail.go:108-143`). Codex rollouts are all listed (`toolconnector/codex/tail.go:130-160`).
- **The settings file `chats.db`** has `storeVersion = 1`, and a program refuses a file from a newer version (story 5 `chatupload/store.go:34` and its `migrate`). Its `settings` table has fixed columns (`:37-45`). So this story adds **no** column and no table: a new column would make an older Leorna refuse the file after a roll-back. Offers live in their own small file.
- **The app page and the bridge.** `desktop/chats.go:65-95` builds the view; `:102-250` are the `ChatUpload…` bridge methods. The page polls `ChatUploadOverview()` every 30 seconds (`cmd/leorna-client/frontend/dist/chat-upload.js:432-436`). The Chats panel is `#handoff-panel` with the tab buttons "Continue my chat", "Share with teammates", "Import a teammate chat", "What uploads" (`index.html:126-133`).
- **The window harness** opens the real page in headless Chrome and answers `ChatUpload<Name>` calls from the real view through the table `windowViewCalls` (story 5 `chatupload/window_harness_test.go:160-193`, `:211`); `TestWindowHarnessAnswersEveryViewCall` (`:459`) checks the table against the view.
- **Starting a program in a new console** exists: `exec.Command` with `CREATE_NEW_CONSOLE`, no `cmd.exe`, no PATH search, `.cmd`/`.bat` refused (story 5 `application/open_tool_windows.go:380-413`).
- **The WSL command** is a `sh` script that hands `switch` to the Windows program and then starts the Linux tool **in the current folder** (story 4 `chatupload/command/wsl.go:27-53`). Anything that is not `switch` goes to the Windows program as it is. So a WSL terminal for an offer must start in the chat's folder and must run `leorna switch …`.
- **Notifications.** No code shows one. The library is already in the tree: `git.sr.ht/~jackmordaunt/go-toast/v2 v2.0.3` (`go.mod:20`, marked indirect; `vendor/modules.txt:1-7`; listed in `THIRD_PARTY_NOTICES.md:23`). It is pure Go. Story 5 left the tray icon, a Windows notification and a "Continue in another tool" button out, because agents cannot see or click them (its follow-ups 1 to 3).
- **The Windows program is built `-H windowsgui`** (`scripts/build-windows-client.ps1:30`): it has no console and prints nothing.

## Limit detection: what is proven and what is not

Versions on this desktop: **Claude Code 2.1.353** (2.1.347 to 2.1.349 also installed), **Codex CLI 0.165.0**, Windows 10.0.26200, Ubuntu 26.04 in WSL. Docs read on 2026-12-19: Claude Code's pages "Hooks", "Interactive mode", "Errors" and "Status line"; Codex's "Hooks" page. Your real `~/.claude` and `~/.codex` were only counted (`grep -c`), never printed and never written. The real tools ran only in scratch homes under `~/.cache/jhv-planner/` against stand-in servers on `127.0.0.1`. Everything I started is stopped.

### Claude Code

**The rule:** a line of the chat file with `"type":"assistant"`, `"isApiErrorMessage":true` and `"apiError":"usage_limit_reached"`, and not `"isSidechain":true`. The reset time is `quotaLimits.resetsAt` (seconds since 1970). The chat's folder is the line's `cwd`. The moment is the line's `timestamp`.

The real shape (from the scratch run on 2.1.353, shortened; the made-up chat said only "say hi"):
```json
{"isSidechain":false,"type":"assistant","timestamp":"2026-12-20T02:30:31.397Z","message":{"model":"<synthetic>","role":"assistant","stop_reason":"stop_sequence","usage":{"input_tokens":0,"output_tokens":0},"content":[{"type":"text","text":"You've hit your weekly limit · resets 12:30am (America/New_York)"}]},"apiError":"usage_limit_reached","apiErrorParams":{"rate_limit_info":{"status":"rejected","resetsAt":1797744631,"rateLimitType":"seven_day"},"limit_kind":"weekly","plan_limit_line":"You've hit your weekly limit · resets 12:30am (America/New_York)"},"quotaLimits":{"status":"rejected","resetsAt":1797744631,"rateLimitType":"seven_day"},"error":"rate_limit","isApiErrorMessage":true,"apiErrorStatus":429,"apiErrorType":"rate_limit_error","cwd":"/home/x/proj","sessionId":"08abf130-0914-4066-8148-4007ae6aca7c","version":"2.1.353"}
```

| What | Proof | Proven? |
| --- | --- | --- |
| The line above is what Claude Code writes at a usage limit | Your real chat files hold 17 such lines (I counted fields, I read no line): all 17 have `isApiErrorMessage` true, `apiError` `usage_limit_reached`, `error` `rate_limit`, status 429, `quotaLimits` with `resetsAt`, model `<synthetic>`, `cwd`, `sessionId`, `timestamp`. 14 are from versions 2.1.32x, 3 from 2.1.348. | **Proven with real limits** (weekly limit; one "Fable limit") |
| Version 2.1.353 writes the same | The real 2.1.353 in a scratch home against a stand-in that answers 429 with the plan-limit headers: the line above, for the weekly, the 5-hour and the model limit (`rateLimitType` `seven_day`, `five_hour`, `seven_day_opus`). | **Proven with a stand-in**, not with a real limit on 2.1.353 |
| `error: "rate_limit"` alone is not enough | Same runs with a 429 that is not a plan limit: the text is "API Error: Request rejected (429)" or "Server is temporarily limiting requests (not your usage limit)", `error` is still `rate_limit`, but there is **no `apiError`**. The docs say the same: Claude Code tells the two apart by the plan-limit headers. | **Proven with a stand-in** |
| Sub-agent hits are separate | 12 of the 17 real lines are sub-agent lines in sub-agent files. 5 are in 3 main chat files. | **Proven** (counts) |
| The line is not always the file's last line | In none of the 3 real main files is it the last line. So the watch reads all new lines, not only the last one. | **Proven** (counts) |
| The limit text differs by version | Docs say "session limit"; 2.1.353 writes "5-hour limit". So the rule reads the fields, never the text. | **Proven** |
| Claude Code runs a hook at that moment | Docs and the scratch runs: `StopFailure` runs with `error: "rate_limit"`; its output is ignored; the plain `Stop` hook does not run. | Proven for `claude -p` in scratch. **Not used by this plan.** |
| Claude Code itself waits and continues at the reset | Docs ("Wait for a usage limit to reset", since 2.1.234): the open session waits and continues by itself at the reset time when that is less than 24 hours away. | **Docs only.** I did not run the screen at a limit. See D7 and Risks. |

**Not proven for Claude Code:** a real limit on 2.1.353 itself, and what the interactive screen writes while it waits. The fields were the same over five months of versions, and the twelfth criterion runs the real tool each time.

### Codex

**The rule:** a line `"type":"event_msg"` whose `payload.type` is `"task_complete"` and whose `payload.error.codex_error_info` is the text `"usage_limit_exceeded"`. **The fallback (Q4):** the same line whose `payload.error.message` starts with `You’ve hit your usage limit` (curly or straight apostrophe). The chat is a main chat only when the file's first line has `payload.source` as text (`"cli"`, `"exec"`, `"vscode"`); an object there means a sub-agent thread. The chat's id and folder are `payload.id` and `payload.cwd` of the first line. The reset time comes from the last `token_count` line before it whose `rate_limits.rate_limit_reached_type` is not null: the `resets_at` of the window at 100 %, the later one when both are at 100 %. No such line: the reset time is unknown.

The real shape (scratch run on 0.165.0 from the Codex screen; the made-up chat said only "say hi"):
```json
{"timestamp":"2026-12-20T02:32:48.797Z","type":"event_msg","payload":{"type":"token_count","info":null,"rate_limits":{"limit_id":"codex","primary":{"used_percent":100.0,"window_minutes":300,"resets_at":1797741168},"secondary":{"used_percent":42.0,"window_minutes":10080,"resets_at":1797827568},"rate_limit_reached_type":"rate_limit_reached"}}}
{"timestamp":"2026-12-20T02:32:48.799Z","type":"event_msg","payload":{"type":"task_complete","turn_id":"01a2914b-6358-7c61-8e9c-85cdbfed91b2","last_agent_message":null,"error":{"message":"You’ve hit your usage limit. Upgrade to Pro (https://chatgpt.com/explore/pro), visit https://chatgpt.com/settings/usage to purchase more credits or try again at 11:32 PM.","codex_error_info":"usage_limit_exceeded"}}}
```

| What | Proof | Proven? |
| --- | --- | --- |
| Codex writes the two lines above at a usage limit | The real 0.165.0 in a scratch home against a stand-in that answers 429 `usage_limit_reached` with Codex's limit headers: the same two lines from `codex exec` and from the real Codex screen (run in a private `tmux`). The screen showed "You’ve hit your usage limit. … try again at 11:32 PM." | **Proven with a stand-in only** |
| A real Codex limit looks the same | Your 191 real Codex files hold 0 such lines, 0 `usage_limit_exceeded`, and 18,563 usage counters all with reached type null. You never hit a Codex limit here. | **Not proven.** This is Q4. |
| A plain 429 is different | Same run with a plain 429: the turn ends with `codex_error_info` as an object, `{"response_too_many_failed_attempts":{"http_status_code":429}}`, and no reached type. | **Proven with a stand-in** |
| A counter at 100 % is not a hit | 21 real counters say `used_percent` 100.0 with reached type null, and no failed turn. | **Proven** (counts) |
| Sub-agent threads are separate files | 168 of your 191 real Codex files have `"source":{"subagent"…` in their first line. 23 have `source` as text. | **Proven** (counts). I did not print the inner shape. |
| The texts and codes exist in the program | The Codex program holds the texts "You’ve hit your usage limit." (several variants), `usage_limit_reached`, `usage_limit_exceeded`, and the reached types `rate_limit_reached`, `workspace_owner_credits_depleted`, `workspace_member_credits_depleted`, `workspace_owner_usage_limit_reached`, `workspace_member_usage_limit_reached`. | Proven (strings in the 0.165.0 program) |
| Codex has no hook for a failed turn | Docs list 14 hook events; none is for an error or a limit. In the scratch run `Stop` did not run; `PostModelRequest` ran with `status: "failed"` but it runs on every model request. | Proven for 0.165.0. **Not used by this plan.** |
| Newer Codex versions write the same | Codex 0.179 exists; I did not install or run it. | **Not proven.** The twelfth criterion runs whatever version is installed. |

**After a limit the Codex screen showed a menu** ("Approaching rate limits. Switch to gpt-6-luna for lower credit usage?"). I pressed Esc. It does not change the record.

### Where the proof files are

All in scratch, because the brief let me write only this plan: `~/.cache/jhv-planner/c1/` (Claude Code: `srv.py` the stand-in, `run-claude.sh`, `out/` the outputs, `home/.claude/projects/…/*.jsonl` the chat files the real tool wrote) and `~/.cache/jhv-planner/x1/` (Codex: `srv.py`, `run-codex.sh`, `home/.codex/config.toml`, `home/.codex/sessions/2026/12/19/rollout-*.jsonl`). The counting scripts are `count-claude.sh`, `count2.sh`, `count3.sh`, `count-codex.sh`, `count-codex-src.sh` with their `.out` files. The builder copies the chat files as fixtures (they hold only "say hi") and may delete the folder after.

**The stand-in settings the test of the twelfth criterion needs:**
- Claude Code: `HOME` and `CLAUDE_CONFIG_DIR` in scratch, `ANTHROPIC_BASE_URL=http://127.0.0.1:<port>`, `CLAUDE_CODE_OAUTH_TOKEN=<any made-up text>` (the plan-limit message needs a subscription-style sign-in; with an API key the tool writes the "Request rejected" shape), `DISABLE_AUTOUPDATER=1`, `DISABLE_TELEMETRY=1`, a clean environment (`env -i`), stdin from `/dev/null`, `claude -p "say hi" --output-format json`. The stand-in answers every `POST …/v1/messages` with 429, a JSON error body of type `rate_limit_error`, and the headers `anthropic-ratelimit-unified-status: rejected`, `anthropic-ratelimit-unified-reset: <seconds>`, `anthropic-ratelimit-unified-representative-claim: seven_day` (or `five_hour`, `seven_day_opus`). Without the `unified` headers the tool writes the "not your usage limit" shape.
- Codex: `HOME` and `CODEX_HOME` in scratch; `config.toml` with `check_for_update_on_startup = false`, a custom model provider whose `base_url` is the stand-in, request retries 0, and the scratch project trusted; `codex exec "say hi"`. The stand-in answers 429 with the body `{"error":{"type":"usage_limit_reached", …}}` and the headers `x-codex-primary-used-percent: 100`, `x-codex-rate-limit-reached-type: rate_limit_reached` and the reset headers that `x1/srv.py` sends. A plain 429 gives the "too many failed attempts" shape.
- After a Codex run, a background program of Codex (`codex app-server`) can stay alive. The test kills the processes whose environment names its scratch home, and nothing else.

## Design

### D1. The idea in plain words

1. The helper looks at the chat files every 20 seconds. It reads only what was added since the last look.
2. When it finds a usage-limit record in a main chat, and a switch could work, it writes one offer into a small file and shows one Windows notification.
3. The app shows the open offers as a card.
4. A click on "Continue in <tool>" (notification or card) opens a new terminal window that runs `leorna switch <tool> --chat <id> --from-offer`. From there on it is story 3's switch.
5. "Not now", or no answer, changes nothing. The offer goes away at the reset time.

### D2. The reader (`chatupload/limits/scan.go`, pure, no cgo)

- `Scan(tool, chunk []byte) []Hit`, with `Hit{At, ResetsAt time.Time}` (`ResetsAt` zero means unknown). It walks whole lines only. A line without the bytes `limit` is not parsed. A line longer than 1 MiB is skipped. Only top-level fields count, so a message that quotes a record is never a hit.
- The two rules are exactly the ones in "Limit detection". `codex_error_info` is read as raw JSON and compared with the text `"usage_limit_exceeded"`.
- `MainChat(tool, firstLine []byte) (id, folder string, ok bool)` for Codex reads the first line (`session_meta`); `ok` is false when `payload.source` is not text. For Claude Code the id is the file name and the folder is the hit line's `cwd`.
- A folder is used only when it is an absolute path without control characters. Otherwise the offer has no folder and the terminal starts in the home folder.

### D3. The watch (`chatupload/limits/watch.go`)

- `Watch{Sources, Book, Ready, Notify, Now, Every}` with `Round(ctx)`. `Every` is 20 seconds by default (`Options.OfferEvery`).
- It lists files with `sources.Files`, the same list the uploader uses, so new WSL systems are seen. It keeps each file's last size in memory.
- **First round after the helper starts:** it remembers every size. It reads the last 256 KiB only of files changed in the last 15 minutes, and counts only hits whose own time stamp is less than 15 minutes old. Older history never makes an offer.
- **Later rounds:** for each file that grew (or is new), it reads the added bytes, at most the last 1 MiB, from the last full line on. Every hit in added bytes counts, whatever its time stamp says. (A WSL clock can run behind after sleep; added bytes are new by definition.)
- A hit whose reset time has passed is dropped.
- Measured cost on this desktop (PowerShell, counts only): listing your 1,217 Claude Code files and 191 Codex files through the WSL share with their change times takes about 0.5 seconds when warm (1.7 seconds the first time). Six files had changed in the last 15 minutes.
- The watch never asks the server anything and opens no chat for upload.
- It starts in `Options.run` next to the timer loop for new WSL systems (story 5 `chatupload/process.go:64`), after the helper's lock is taken, so only one watch runs. It runs whatever the upload round does (signed out, paused, backing off). A round that fails logs one line (tool and place only, no id, no path) and tries again next time.

### D4. The offer file (`chatupload/limits/book.go`)

- File `limit-offers.json` in the Leorna settings folder (beside `chats.db`), mode 0600, written through a temp file and a rename, under the lock file `limit-offers.lock`. The helper, the app and the link opener all use the same code.
- Content: `version` (1), `off` (true when the user switched offers off), `periods` (per tool and place: until when the tool is limited, and when the last notification for it was shown), and `offers`. One offer: `id` (32 hex characters from the system's random source), `tool`, `to`, `place` (`local` or `wsl:<name>`), `session`, `folder`, `hitAt`, `resetsAt`, `state` (`open`, `used`, `declined`), `changedAt`. **No chat title and no chat text.**
- Rules, all in one pure function (mutation-tested):
  1. A hit always records the tool's period for its place (until the reset time; 60 minutes when unknown). This is how the watch knows that "the other tool is limited too".
  2. No offer when `Ready` says no (D5).
  3. No offer when this chat already has an offer in the running period.
  4. Otherwise one new offer. It gets a notification unless one was shown for the same tool and place less than 10 minutes ago.
  5. An offer is shown while it is `open` and its period runs. After the reset time it is past and cannot be accepted.
  6. Accept changes `open` to `used` under the lock; only the first caller wins.
  7. Offers are removed 7 days after their period ended. A file with a newer `version` is left alone: no offers are made and none are shown.
- The on/off choice lives in this file, not in `chats.db` (no schema change).

### D5. When a switch could work (`Ready`, wired in `chatupload`)

At the moment of a hit, all must hold: offers are on; a company is connected and a sign-in is saved (read from disk, no server call); the company's upload switch was on at the helper's last check (the value stored in `chats.db`, read only); the other tool has its folder in the same place (the place's `ClaudeHome` or `CodexHome` exists); the other tool is not inside its own limit period in that place. A hit that fails this makes no offer, also not later.

### D6. Accepting, and the terminal (`chatupload/limits/start.go`, `start_windows.go`)

- `Accept(id)` marks the offer used and asks the starter for one terminal. `Decline(id)` marks it declined. Both return a plain sentence for the page.
- The words are always built from the offer file, never from the link or the page: `switch`, the tool word (`claude` or `codex`), `--chat`, the session id (checked again with `claudecode.ValidSessionID`), `--from-offer`.
- **A chat on Windows itself (place `local` on Windows):** `exec.Command(<install folder>\leorna.exe, words…)` with `CREATE_NEW_CONSOLE`, working folder = the chat's folder when it exists, else the home folder. No `cmd.exe`, no `wt.exe`, no PATH search. Windows opens the console in the user's default terminal app.
- **A chat inside WSL (place `wsl:<name>`):** `exec.Command(<System32>\wsl.exe, "-d", <name>, "--cd", <folder>, "--", "sh", "-c", <fixed text>)` with `CREATE_NEW_CONSOLE`. The name must match `command.DistroName`. The folder is its own argument, never part of the shell text; it must start with `/`; when it is missing, `--cd ~`. The fixed text is:
  `"${SHELL:-/bin/sh}" -lic 'leorna switch <tool> --chat <id> --from-offer' || { printf '\nPress Enter to close this window. '; read -r _; }`
  Only the tool word and the checked id are put into it. The user's login shell is used because only that finds the user's own tools: measured here, `sh -lc` and `bash -lc` find the Windows copy of Codex and no Claude Code at all, and `bash -lic` finds the right two. `wsl.exe` sets `SHELL` (measured: `/bin/bash`).
- **macOS and Linux:** nothing is started. The answer is the command to type, and the card shows it with "Copy".
- **When the terminal cannot be started:** the offer goes back to `open`, and the card says `Leorna could not open a terminal. Type this in a terminal: leorna switch <tool> --chat <id>`.

### D7. The new word on `switch`: `--from-offer`

- It changes nothing in what the switch does. It adds two things around it.
- When the chat comes from Claude Code, it prints one line first: `Claude Code may continue this chat by itself when its limit resets. Press Esc in its window if you do not want that.` (From the docs; see Risks.)
- On Windows, when the switch ends with a code other than 0, it prints `Press Enter to close this window.` and waits for Enter. Without this the new window would close before the user can read why. (Inside WSL the shell text of D6 does the same.)
- The word is accepted by `parseSwitch` and listed in `cliUsage`. The WSL script hands it through unchanged (it passes all words after `switch`), so the script and its marker line do not change.

### D8. The notification and its link (`chatupload/limits/notify.go`, `notify_windows.go`, `open.go`)

- Built by one pure function: title `<Tool> hit its usage limit`; body `Continue this chat in <Other tool>? Folder: <name>. The limit resets at <time>.`; buttons `Continue in <Other tool>` and `Not now`. `<name>` is the folder's last name, at most 40 characters, control characters removed; without a folder the "Folder" sentence is left out. `<time>` is the computer's local time, `3:04 PM`; on another day `Mon 3:04 PM`; unknown: the sentence is left out.
- Windows: shown with the library already in `vendor/` (go-toast), under the name "Leorna" (`HKCU\Software\Classes\AppUserModelId\Leorna.Client`). The buttons use **link activation**: "Continue" opens `leorna-offer:<id>`, "Not now" opens `leorna-offer:<id>:no`. A click on the notification's body does nothing.
- The link is registered for the current user: `HKCU\Software\Classes\leorna-offer` with the command `"<install folder>\leorna-client.exe" --chat-upload-helper offer-open "%1"`. That program has no console, so nothing flashes.
- `offer-open` takes exactly one word. It must match `^leorna-offer:[0-9a-f]{32}(:no)?$` whole. Anything else, an unknown id, a used or past offer: it does nothing and ends with 0. It logs one line without the id. With a good id it calls `Accept` or `Decline`.
- Both registry entries are written where the helper already writes its start entry and the `leorna` command (`desktop/helper_entry_production.go:23-28`, story 4 `chatupload/entry.go:51-61`), and removed by `remove` (`entry.go:27`). They are written only when missing or different.
- Why a link and not a click handler inside the helper: a link also works when the helper was restarted since the notification, agents can open a link in a test, and no always-on COM server is needed.
- macOS and Linux: no notification. The card works everywhere.

### D9. The app (view, bridge, page)

- View (`chatupload/view_offers.go`): `Offers(ctx) (OffersView, error)`, `OfferAccept(ctx, id)`, `OfferDecline(ctx, id)`, `OffersSet(ctx, on bool)`. `OffersView{On bool, Offers []OfferRow}`; a row has `id`, `tool`, `to`, `folderName`, `resetLine`. They read and write only the offer file. The view gets a `Start` field for the starter (a recorder in tests).
- Bridge (`desktop/chats.go`): `ChatUploadOffers`, `ChatUploadOfferAccept`, `ChatUploadOfferDecline`, `ChatUploadOffersSet`, each with a 15-second limit, errors as whole plain sentences (`uiSentence`). The harness table `windowViewCalls` gets the four names.
- Page: `<section id="limit-offers" hidden>` as the first thing in the page's main column, so it shows on every left button. Rows as in Q1's drawing. At most 5 rows; more: `and <n> more`. The switch row `#limit-offers-toggle` sits at the end of the "Continue my chat" tab, in the look of the existing switch rows, with the label `Offer this when Claude Code or Codex hits its usage limit`.
- `limit-offers.js` (plain script, the style of `chat-upload.js`): it reads `ChatUploadOffers()` at start, on `login-changed`, when the window gets the focus, and every 15 seconds while the window is visible. It reads one small local file; no server. All text goes in with `textContent`.
- States: no offers (no card); offers; a click running (buttons disabled, `Opening a terminal…`); done (the sentence of Q1); failed (the sentence of D6); offers off (no card; the switch shows off).
- Keyboard and screen readers: every control is a real `<button>`; the switch says its state with `aria-pressed`; result lines are `role="status"`; focus stays on the row after a click.

### D10. Tests and the live driver

- The tests are listed under "What each test asserts". Fixtures live in `chatupload/limits/testdata/` and hold only made-up chats.
- The live driver gets four steps in story 3's style (`chatupload/live_test.go`, `newLive`): `TestLiveLimitAC4`, `TestLiveLimitAC5`, `TestLiveLimitAC6`, `TestLiveLimitAC8`. They use scratch tool homes and made-up chats, never print the server's address, need no project on the server, and run in dry-run mode against the local control plane too (`LEORNA_LIVE_DRY_RUN=1`). The driver reads `LEORNA_LIVE_SERVER_FILE` whole as the address: give it a mode-600 file that holds only the address, never the `KEY=VALUE` file.

### D11. Docs

The command's help text (`cliUsage`) gets `--from-offer`. The repo's chat-upload notes get a short part "Offers at a usage limit": what is read, the offer file, the two registry entries, how to switch it off. No workflow file changes.

## Contract and migration changes

None. No OpenAPI change, no control-plane change, no `chats.db` change. One new local file (`limit-offers.json`) and two registry entries for the current user.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `ux-frontend-workbench`, `privacy-compliance-guard`. Reviewers: `requesting-code-review`, `code-review-practice`, plus the three specialists. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Verification mechanics (orchestrator)

- One repo. `ac-check.sh --repo <client worktree> --base <the combined head the branch started from> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers the twelve agent-run criteria. The last one is owed to Justin, so the wanted last line is `READY FOR THE USER`.
- The base is **not** `origin/main`. `review-check.sh --base` takes the same combined head.
- The verifier and the auditor each build the control-plane binary from `249e35d`, start their own ClickHouse and MongoDB containers and their own database as in stories 2 to 5, run the Linux tests there, the two Windows tests through interop, and the real-tool test with `LEORNA_REAL_TOOLS=1`. Base logs: the same tests on the base head with the head's test files copied in.
- If the combined branch moves and is merged in, the base becomes that new head and every AC test runs again.
- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntzu0jhv/`. Every role keeps its scratch in `~/.cache/jhv-<role>/`.
- Live checks come after `ac-check.sh` is satisfied, when Justin says his live server is up. The server's address is only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`.

## Host prerequisites (WSL desktop; as stories 4 and 5 list them)

Go 1.27.5 in `~/.local/leorna-toolchain`; the Chrome wrapper for `LEORNA_TEST_CHROME_BIN`; Docker for the control plane's stores; `claude` and `codex` on PATH for the real-tool test (two node bin folders on this desktop); Windows PowerShell 5.1 and `wsl.exe` through interop; the running Ubuntu. Mutation runs and any big test run go under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A command that dies with SIGTERM, 143, 137 or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result.

## Tasks (one builder, leorna-client, in this order, one commit a task, `feat(1k5ntzu0jhv): …`, each green)

- **T0. Base.** Read the combined head, name it in the hand-over, check the lines this plan cites, branch `feat/1k5ntzu0jhv-usage-limit-nudge` from it.
- **W0. Windows probe, before any notification code.** A scratch Go program under `~/.cache/jhv-builder/w0/`, built `-H windowsgui`, nothing committed. Needs Q6 = yes. It proves, with receipts in `<evidence>/w0/`:
  1. the library in `vendor/` shows a notification with two link buttons from a program without a window, under a scratch name registered in the registry;
  2. PowerShell 5.1 reads that notification back (`ToastNotificationManager.History.GetHistory('<name>')`) with its texts;
  3. opening `<scratch link>:<32 hex>` through Windows starts the registered command with the link as one word (and what exactly arrives: a trailing slash or not);
  4. a program without a window can start a console with `CREATE_NEW_CONSOLE`, for a Windows program and for the `wsl.exe` form of D6, and the WSL form runs in the given folder with the login shell's PATH;
  5. after removing the scratch keys and the notification, `reg query` shows nothing left.
  **Stop rule:** if point 1 or 3 still fails after two focused tries, stop and report. The planner then amends the plan (the card in the app only; the ninth and tenth criteria change). Points 2 and 4 failing changes only how the tenth and eleventh tests prove their result; report it and go on.
- **T1. The reader** (D2) with S1, test first. Fixtures from the scratch files named in "Limit detection".
- **T2. The offer file and its rules** (D4) with S2 and the rule mutants.
- **T3. The watch, `Ready`, and the helper start** (D3, D5) with the tests of the first, second, third and seventh criteria, S3 and S5.
- **T4. Accept, decline, the starter's words, `--from-offer`** (D6, D7) with the tests of the fourth, fifth and sixth criteria, S6 and S7. The starter's Windows half is a recorder until T7.
- **T5. View, bridge, harness table, page** (D9) with the test of the eighth criterion and receipt R1.
- **T6. The notification's content and the link opener** (D8, pure part) with the test of the ninth criterion.
- **T7. Windows: showing the notification, the two registry entries at install and remove, the console start, the WSL form** (D6, D8) with the tests of the tenth and eleventh criteria and receipt R3. `go.mod` marks the notification library as a direct dependency; `vendor/modules.txt` follows; no new module is downloaded.
- **T8. The real-tool test** (twelfth criterion).
- **T9. Live driver steps and docs** (D10, D11); the dry run passes locally.
- **T10. Gates and evidence.** `make check`; `GOOS=windows go vet` and build for the story's packages; `gitleaks`; the mutants; S4; one picture per criterion (a terminal picture where nothing is visual; no banner, no test name, no SHA on any picture). Stop at `ready-for-review`. Never push, never post.

## Tasks — live checks (after ac-check is satisfied and Justin says his live server is up)

- **L1. Server.** This story changes no server code. An agent only confirms that Justin's own live server runs story 2's reviewed control-plane head. If it is behind, it installs that head in local image mode as the shared live notes say. Never Christian's or Yan's servers. The address stays in the mode-600 file.
- **L2. Per-criterion live checks.** One agent runs every "Live check (agent)" line above: the live driver from a scratch HOME, a real browser for the admin page with the demo sign-in, and the no-server checks on this desktop. One picture per criterion it accepts, `<evidence>/live/ac<N>-live.png`, with no address bar, domain, tenant id, token or email, plus its log. It puts back what it changed and deletes nothing by hand. A check that cannot run is reported as not run, with the reason, and that criterion stays NOT VERIFIED (live).
- **L3. Whole-app click-through walk.** After L2, one agent walks the app like a user: (a) the whole client page through the harness against the live server: all four left buttons, every tab of Chats, the new card with a scratch offer, its two buttons, the new switch row, "What uploads"; (b) the admin console in a real browser: every page linked from the admin home, "Chat upload", "Signed-in computers", Change history. It reports any error on screen, broken button or page that looks wrong, with pictures. It changes nothing it does not put back.
- **L4. Justin's own check.** The last criterion, with the checklist below.

## Live checklist (Justin; the (live) criterion; together with the other stories' live checks)

It needs your Windows PC, this story's Windows app (signed in, helper running), your real Claude Code and Codex inside Ubuntu, and a server running story 2. The server's address stays out of chat, ClickUp and screenshots.
1. In an Ubuntu tab run the script the finisher gives you (`make-sample-limit-chat.sh`, about 20 lines; read it first). It makes the folder `~/leorna-limit-sample` and one new chat file for it in your Claude Code folder, with a "say hi" message. It prints the file's path.
2. Run the script's second step (`… hit`). It adds one usage-limit line to that file, stamped now.
3. Within one minute a Windows notification appears: "Claude Code hit its usage limit", "Folder: leorna-limit-sample". Open the Leorna app: the card at the top shows the same offer.
4. Click "Continue in Codex" on the notification. A terminal window opens inside Ubuntu. Because you never decided about this folder, it asks story 3's question. Answer so that it sends. Codex opens with the "say hi" message. No other window flashes.
5. Run `… hit` again. No second notification comes. The card does not come back.
6. Run the script's third step (`… second`): it makes a second sample chat and its limit line. This time click "Not now". Nothing opens. The card goes away.
7. In the app, Chats > Continue my chat: turn the new switch off and on again.
8. Clean up: `leorna delete` for the sample chats (or delete them in Chats > What uploads), then run the script's last step (`… clean`): it removes the sample files and the folder.
9. Later, not part of this check: the first time Claude Code or Codex really hits its limit, tell us whether the offer came. For Codex this is the first real proof (Q4).

## Security and privacy notes (for the PR text)

- **What is read:** the added end of chat files on this computer, in memory only. **What is kept:** per offer, the tool, the place, the chat's id, its folder path and times, in `limit-offers.json` (mode 0600, the user's own settings folder). No title, no message text. Offers are removed 7 days after their period ended.
- **What leaves the computer:** nothing new. The watch makes no request. A chat is sent only by story 3's switch, under story 3's rules, after the user's click, and for private or never-allowed chats only after a yes in the terminal.
- **What is shown on screen:** the two tool names, the folder's last name, the reset time. A folder name can be seen by someone who sees the screen; that is why only the last name is shown.
- **The link `leorna-offer:`** can be opened by any program and by any web page (the browser asks first). So the link carries only a random 128-bit id. The opener accepts one exact shape, looks the id up in the offer file, and does nothing for anything else. An id works once and only until the reset time. The words of the terminal command come from the offer file, never from the link. A web page that guesses nothing can do nothing; a page that makes the user click "Open" 1,000 times still does nothing.
- **No command injection:** programs are started with word lists, never through `cmd.exe` or a shell on Windows. The one shell text (inside WSL) holds only a fixed sentence, a tool word from a list of two, and an id that passed the id check. The folder is always its own argument. The WSL system's name must match the existing name rule. `leorna.exe` and `wsl.exe` are started by full path.
- **A crafted chat file** (a file someone puts into the tool's folder) can at most make an offer to switch that chat. The click still asks before sending anything that is not allowed. Quoted records inside messages never count.
- **Another program of the same user** can already read the chats and the offer file. This story adds no protection against that and needs none.
- **Registry:** two entries under the current user only. No admin rights. Removed by the helper's `remove`.
- **Logs:** `chat-upload.log` gets one line per offer with the tool and the place, never an id, a path or text.
- **No sign-in data** is read by the watch beyond "is a sign-in saved". No token is printed or stored anywhere new.

## OS caveats

- **Windows notifications.** With "Do not disturb" on, Windows shows no pop-up and puts the notification straight into the notification centre. The user can turn Leorna's notifications off in Windows Settings; then only the card shows. A notification stays in the centre until its offer is used or declined; a click on a past one does nothing (a program without a window cannot say why).
- **`-H windowsgui`.** The helper and the link opener have no console: they print nothing and flash nothing. The console that opens on "Continue" is made on purpose. Whether it is a Windows Terminal window or a classic console is the user's "default terminal" setting in Windows.
- **WSL.** The helper sees only running WSL systems (story 2). A chat that hits its limit in a system that is running is found. The terminal for it starts with `wsl.exe` in the chat's folder through the login shell; that shell prints its usual greeting first. The `leorna` command must be there inside that system (story 3 installs it when the helper sees the system). If it is missing, the window says "command not found" and waits for Enter.
- **A chat on Windows itself** (Claude Code or Codex for Windows): the console runs `leorna.exe` directly.
- **macOS and Linux:** the watch and the card work where the helper runs. There is no notification and no terminal is opened; the card shows the command to type. Both are follow-ups.
- **Clocks.** The 15-minute rule at helper start uses the lines' own time stamps. A WSL clock that runs behind can hide a hit that happened just before the helper started. Hits while the helper runs do not depend on clocks.

## Risks

- **A tool changes its record.** Then no offer comes, silently. The twelfth criterion runs the real tools on each check, the reader uses fields and not texts, and Codex has a fallback. The docs pages are named above.
- **Codex was never seen at a real limit** (Q4).
- **The notification from a program without a window is not proven yet.** W0 proves it first, with a stop rule. The card does not depend on it.
- **Claude Code may continue the same chat by itself at the reset** (docs, since 2.1.234) while the user works on it in Codex. Then two tools work on one task. The window says so in one line (D7). Leorna cannot stop Claude Code.
- **Agents cannot see or click a real notification.** They read it back from Windows' list and open its link by program. The human look and click is the last criterion.
- **Cost of looking every 20 seconds** over the WSL share: about 0.5 seconds of listing per look here. With many more files it grows. S3 keeps the reads small; the interval is one setting.
- **The same page and bridge files as the hook-switch card.** A text conflict in `index.html`, `navigation.js`, `style.css`, `desktop/chats.go` or the harness table is likely for whichever comes second. It is solved by keeping both parts.
- **The one-time hook question** of story 4 can show in the offer's window on the base without the hook-switch card. It is asked once per user.

## Choices made (say if you want any changed)

1. **Files, not hooks.** The helper reads what the tools already write. No new hook, no new trust question in Codex, and it works with the hook off. A hook would be faster by seconds for Claude Code only (`StopFailure`); Codex has no such hook.
2. **Every 20 seconds.** Fast enough to feel "at once", cheap enough (measured).
3. **Only main chats.** A limit hit inside a sub-agent makes no offer. The main chat gets its own line when it next asks the model.
4. **No offer when the other tool is limited too, when signed out, when the company switch is off, or when the other tool was never used in that place.**
5. **The folder's last name is shown, the chat's title is not.**
6. **A new window, by full path, no shell on Windows.** Not `wt.exe`: it reads `;` in a folder name as a command separator.
7. **One new word on `switch`, no new command.** The offer runs the same command a user can type.
8. **The on/off switch is in the app** (Chats > Continue my chat). No terminal command for it.
9. **No change to `chats.db`.** An older Leorna keeps working after a roll-back.
10. **The hook question of story 4 is not changed here.** The hook-switch card does that.

## Assumptions (for the PR text)

- Stories 3, 4 and 5 are accepted and combined before the build; the combined head is the base.
- The usage-limit records are the ones proven above for Claude Code 2.1.32x to 2.1.353 and Codex 0.165.0.
- The helper runs (it starts at login since story 2). Without the helper there are no offers.
- Q1 to Q7 are answered with the ⭐ answers unless Justin says otherwise.
- No CI workflow changes.

## Follow-ups (not in this story; I propose cards, I create none)

1. Notifications on macOS and Linux, and opening a terminal there.
2. A faster notice for Claude Code through its `StopFailure` hook (needs the hook question again).
3. A line at the next chat start or the next `leorna` command ("Claude Code is at its limit until 12:30 AM; continue in Codex with …").
4. An offer when the limit is close (Claude Code warns at 85 %; Codex counts `used_percent`).
5. "Switch back" when the first tool's limit has reset.
6. The offer switch also in the hook-switch card's "Terminal" tab, once that is in.
7. A tray icon for the helper (story 5's follow-up 1), where open offers could show.

## Other things found (not fixed here unless noted)

- **Codex sub-agent threads are listed as chats.** 168 of your 191 Codex files are sub-agent threads (`"source":{"subagent"…`). Stories 2, 3 and 5 do not tell them apart: `git grep -i subagent` over `chatupload` and `toolconnector/codex` finds nothing in their code. So they are uploaded as chats, and "the newest chat of this folder" could be one. I did not test a switch on such a file. This story skips them for offers. It may deserve its own card.
- Claude Code's docs call the 5-hour limit "session limit"; 2.1.353 writes "5-hour limit".
- The WSL `leorna` command is not installed inside this desktop's Ubuntu today (`command -v leorna` finds nothing in any shell form). The eleventh test uses its own recording script, so it does not need it.

## Completion contract

The builder stops at `ready-for-review` with: the combined base's SHA; the branch and head SHA; one commit per task; the W0 receipts; every AC test passing by name with its log; the supporting tests and receipts; the mutants killed (or named survivors with the reason); one picture per criterion in the evidence folder; `make check` green; the diff stat against the base; no `.github/` change; no push, no PR, no ClickUp write. It reports anything in this plan that did not match the combined base, and every ruling it made. It lists `skill_lessons[{skill, lesson, evidence, enforce}]` and edits no skill or memory file.


## Approval
- 2026-12-20: Justin said **"go"**: this plan, its proposed ACs and every ⭐ answer to its questions are approved as written. Build waits until stories 3–5 are accepted and combined (his "plan now, build later", 2026-12-19); the builder starts from that combined head and re-checks the cited lines.
- 2026-12-21T01:25:22Z Builder dispatched (Opus xhigh) in worktree from story 5 head 3f83b0c (stories 1–4 already inside: no combine needed); card set to in progress. Siblings jhu/jhv/jjv build in parallel, combined once later.
- 2026-12-21T03:22:18Z builder ready-for-review at d7e5f27 (14 commits, AC1–AC12, AC13 live owed). found_else: possible P1 Codex 0.165 rollouts lack event_msg user_message lines (toolconnector/codex/chats.go:193) — unverified; open_tool_windows.go CREATE_NEW_CONSOLE P2 pre-existing. Next: review 1.
- 2026-12-21T03:23:19Z review 1 dispatched (Opus high, full, 3f83b0c..d7e5f27), incl. checking the Codex event_msg side-note.
- 2026-12-21T03:52:24Z review 1: REVIEW AGAIN (R1-1 P2 new WSL source read as new history). Codex side-note disproven. Fixer 1 dispatched.
- 2026-12-21T03:52:55Z fixer 1 dispatched (Opus high).
- 2026-12-21T04:16:15Z fixer 1 ready at f8a13be (R1-1 fixed, per-place first look; M1–M3 killed). Next: review 2 (full).
- 2026-12-21T04:16:36Z review 2 dispatched (Opus high, full from 3f83b0c to f8a13be).
- 2026-12-21T04:50:34Z review 2 clean: MOVE ON at f8a13be (2 P3 → follow-ups). Combined trial tree (jhv+jjv+jhu) builds and vets clean; style.css conflict keep-both. Waits for jhu, then the batch combine; verifier/auditor on the combined head.
- 2026-12-21T06:32:15Z batch combine dispatched (ctxsw-batch1: jjv → jhu → jhv onto feat/1k5ntzu0jhu-ctxsw-batch1 from 3f83b0c; evidence/ctxsw-batch1/combine-1/).
- 2026-12-21T07:07:38Z combine-1 ready: feat/1k5ntzu0jhu-ctxsw-batch1 at 122aed7 (only style.css conflict, keep both; full gates 0; 28/28 AC tests pass). Next: per-story delta reviews on 122aed7.
- 2026-12-21T07:08:43Z per-story delta review on combined 122aed7 dispatched (jjv r2, jhu r5, jhv r3; Opus high, 1 heavy suite each).
- 2026-12-21T07:28:46Z review 3 on combined 122aed7: ASK JUSTIN (P2-only R3-2: AC12 scratch Codex config lacks plugin-off lines) → standing 'Medium gets fixed'; fixer 2 (test-only) on the combined branch.
- 2026-12-21T07:32:58Z fixer 2 (combined) ready: 0b4dd3d (AC12 config plugins off + toml check; AC12 passes as committed). Next: delta review 122aed7..0b4dd3d for all three stories.
- 2026-12-21T07:33:34Z one delta reviewer for fix 0b4dd3d (test-only, one file) writing jhv review-4, jjv review-3, jhu review-6.
- 2026-12-21T07:37:52Z delta review of 0b4dd3d clean for all three (MOVE ON); verifiers dispatched on combined 0b4dd3d (jjv → verifier-2/; Opus high; 1 heavy suite each).
- 2026-12-21T08:24:53Z verifier on combined 0b4dd3d: clean, 12/12 + AC13 live owed (READY FOR THE USER self-check). F1: AC11 clause '(a value set only in the scratch shell profile is seen)' proven via builder ruling 4 (login PATH) — no plan amendment; asking Justin.
- 2026-12-21T10:51:06Z Justin accepted AC11 login-shell proof via ruling 4 (justin-decisions.md). Guard hook story: 'Later'.
- 2026-12-21T11:03:37Z delta review c00baed clean for all three; re-verifiers dispatched on c00baed.
- 2026-12-21T11:17:05Z re-verifier (verifier-2) on c00baed: clean, READY 12/13 (AC13 live). Blind auditor dispatched.
- 2026-12-21T12:00:44Z auditor on c00baed: NOT clean. ac-check --reviews: NOT ACCEPTED 2 of 13 (AC8: switch label not asserted, P8label survives; AC10: helper's install/remove steps not run by the AC test, W10a/b sibling-only). Next: fixer 3 (test-only), fresh review, then re-verify/re-audit per batch rule.
