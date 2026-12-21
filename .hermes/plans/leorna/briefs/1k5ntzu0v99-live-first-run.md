# FIRST LIVE RUN and AC8: 1k5ntzu0v99, Continue and Share find Ubuntu chats, in the real Windows app (report only)

**Role:** live checker, fresh: you didn't build this. You use the product and report; you change no repo and no card. **Model:** Opus 5.6, effort high.
**Justin's OK, 2026-12-21:** "go", to "can an agent test the Ubuntu fix in the real Leorna app on your PC, with made-up chats, your sign-in and your live server?" It covers this one run. **Not covered:** stopping Ubuntu (part 5 of live-steps.md: agents run in it), and opening, continuing, sharing or picturing any of his own chats.

**Read first:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC8 and the approved sentences), `…/1k5ntzu0v99/builder/live-steps.md` (your steps, with helpers in `builder/live/`), `/home/justin/.hermes/plans/leorna/evidence/ctxsw-batch1/winlive/write-set.md` (every place the app writes at start), and the last real-window run: brief `/home/justin/.hermes/plans/leorna/briefs/ctxsw-real-window-run-2026-12-21.md` (its Setup, Clean up and Rules apply here too, except its permission to use his real chat) and report `/home/justin/.hermes/plans/leorna/evidence/ctxsw-real-window-2026-12-21/report.md`.
**Skills, in order:** `leorna` (VERIFIER role; `references/live-acceptance-setup.md` → "Driving the real Windows app from WSL", `evidence-capture.md`), `privacy-compliance-guard`. Memory notes in `~/.claude/projects/-home-justin-Leorna/memory/`: `leorna-windows-live-checks-by-agent.md`, `leorna-live-server-for-agent-checks.md`.

## Before you start (each check must stop you when it fails)
- No `leorna-client.exe` runs (`evidence/1k5ntzu0jhv/fixer-5-combined/bin/appgone.sh`). If one does, Justin opened it: stop and report.
- `evidence/1k5ntzu0jhv/fixer-7-combined/bin/health.sh` exits 0 (Windows answers), and `evidence/1k5ntzu0vgc/planner/tools/gate.sh` exits 0. Run the gate again before the build and before the app starts: Blender runs in another session of his, never touch it.
- A private backup in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/live-first/private/backup/` (mode 700): everything the earlier brief lists, plus `~/.local/bin/leorna` and `~/.local/state/leorna/` (absent now), Windows `%USERPROFILE%\.claude\settings.json` and `.codex\hooks.json`, and `%LOCALAPPDATA%\Leorna`.

## Setup
- Build `0b1a019edaef6fe02505d472447becc93c08dc13` for Windows with the compiler and caches in `%TEMP%\cb-show` (`build.ps1` there shows how), into a new `%TEMP%\cb-show\out-v99\`. Leave `out\` as it is.
- His sign-in and `%APPDATA%\Leorna` are in place, so the app should open signed in. If it doesn't, stop and report: never sign in for him.
- Test chats: the three from `live-chats.py`, plus **a fourth shaped like a real one**, because short made-up chats hid the last bug: Claude Code, first message a long paste, about 300 messages over five days, two hidden summaries, messages typed while the tool worked, over 32 MiB. All in a new folder `~/ac8-test`, made-up text only.

## Do
live-steps.md parts 1 to 4 and 6, both directions of Continue. On top of that:
- the fourth chat: is it listed, with which name, what do Continue and Share say or do with it? (Its text not being word for word is card 1k5ntzu0v9x, already known.)
- his Leorna folder: compare counts and ids only, against `live-chats.py count` and "What uploads". Never a title, never a picture of that list.
- a Windows folder: does its list still look as before?
- the wait from picking a folder to seeing the list, and from Continue to the tool being ready.

## Output
`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/live-first/report.md`, `Status:` on its first line, written as you go: first one plain sentence that answers "does it work in the real app?", then AC8 clause by clause (pass or fail, picture), findings worst first (what he does, what he sees, what he should see, picture, cause if quick; breaks an AC, known in which card, or new), what works, what you couldn't check, the clean-up proof. Pictures without private text in `pics/`; anything else in `private/`, never uploaded. No banner or notes on a picture.

## Clean up
Delete your test chats and their copies through the product, then the files by the ids you wrote down; revoke the test share; run the product's `--chat-upload-helper remove`; restore the backups and prove each with `cmp`; `win-state.py` diff empty; the server's chat count back. **Keep** his sign-in, `%APPDATA%\Leorna`, `%LOCALAPPDATA%\Leorna\iam-keys.dpapi` and `%TEMP%\cb-show` (all there before). Leave the app closed. Stop only what you started. Stop at once and report if anything of his looks changed or lost.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
The one-sentence answer, AC8 clause by clause, findings (one line each, worst first), what works, what you couldn't check, clean-up proof, `skill_lessons[]`. End with `MAIN SESSION: check and save these skill_lessons now.`
