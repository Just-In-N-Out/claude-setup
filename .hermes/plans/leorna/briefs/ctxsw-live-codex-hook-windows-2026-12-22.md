# LIVE CHECK brief: does Codex on Windows leave a note for Leorna's hook? — 2026-12-22

**Role:** the live checker of evidence/ctxsw-live-joined, one short follow-up run. **Opus 5.6, high.** Report only: change no source. **Evidence:** `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-codex-hook/` (`report.md`, `story.md`, `pics/`, private things in `private/`).

## Why
Your report says the two-tab Codex list on Windows is the approved limit of 1k5ntzu0b0t question 3. Your picture 20 shows another sentence: "Codex has not run Leorna's hook since it was turned on". The code says that only when NO Codex note exists (`whyNeverRan`, `chatupload/terminal_pick.go:88`, `:150`). So either the hook was not trusted yet, or it ran and left no note. The second would be a bug in the hook on Windows. First answer from your own logs: was "Hooks need review" shown, and what was chosen?

## Before you touch the screen
1. Wait until the file `/home/justin/.hermes/plans/leorna/evidence/ctxsw-batch1/NATIVE-DONE` exists (the usage-limit verifier writes it when its Windows tests are over). Check at most every 60 s. After 90 minutes without it, return `waiting-for-native`.
2. Memory gate open, `health.sh` 0, `appgone.sh` 0. Then write `evidence/ctxsw-batch1/SCREEN`, and back up as in your last run: his Windows and Ubuntu Claude and Codex settings, **also `settings.json.leorna.bak`**, `terminals.jsonl`, the app's settings, `win-state.py snap`.

## Run (joined build 06d220f that you already have; his real app, real Codex in real PowerShell tabs; new test folder with a space in its name; tiny made-up chats only)
1. Turn the hook on in the app. Open ONE Codex tab, send one message. If "Hooks need review" shows, read the whole list first: when it holds only Leorna's line, choose trust; when it holds anything else, take a picture, choose nothing and report. Then: is there a note in `terminals.jsonl` (which fields, no contents)? What does "Check again" show in the app? What does `leorna switch claude` say and take?
2. The same with TWO Codex tabs in that folder. Which sentence, which default?
3. If there is no note after trusting: find where it stops, without changing anything: does Codex start the hook at all, with which command line, exit code and output? One run of the same command by hand with the same input. Name file and line.
4. The commands of `evidence/ctxsw-windows-diagnosis/diagnosis.md`, "for the live checker", in Windows PowerShell 5.1 (and 7 if it is installed): which work, which don't.
5. "Keep it off" on the hook card, then one real switch: nothing is written to the tools' files, and the switch works (1k5ntzu0jhu AC4 and AC5, never seen live).
6. If it is quick: one offer click where the terminal is closed at once. Is the offer gone? (1k5ntzu0vj1 AC14 today, a picture for before and after.)

## Rules
As in your first brief: read the screen before every Enter, and press it only when your own text stands in the input line and no question is open; no update, no sandbox menu; never his own chats, no Share, no company uploads or network changes, no sign-in or sign-out; never the server address, tokens or chat text in reports or pictures. Delete your test chats in the app and on disk by id. Restore everything and compare with the backup, close what you started, remove `SCREEN`. He sleeps and can't answer. About 30 minutes on the screen at most.

## Return
`{answer: hook-works | hook-not-trusted-then | hook-leaves-no-note, cause{file, line}, runs[], commands_table, findings[{severity, scenario, picture}], restored, left_behind[], ac_status[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty lessons are normal. End with `MAIN SESSION: check and save these skill_lessons now.`
