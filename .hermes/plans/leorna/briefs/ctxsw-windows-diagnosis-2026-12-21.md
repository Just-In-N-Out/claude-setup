# DIAGNOSIS brief: two problems the live run found on Windows — context switching, leorna-client

**Role:** debugger and planner of the fix, report only. Change no source, commit nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/ctxsw-windows-diagnosis/` and scratch `~/.cache/wdg/` (delete at the end). **Model/effort:** Opus 5.6, high.
**Code:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-joined`, head `06d220f` (read only; build in your own detached `git clone --shared`). Plan of the story: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` (D3, D4, D9, AC2, AC3, AC4, AC8) with `justin-decisions.md`.

## Problem 1: Claude Code 2.1.310 hides the older messages of a copy
Live, on Windows: `leorna switch claude` wrote 680 of 680 messages. Ubuntu's 2.1.354 shows all of them; his Windows 2.1.310 shows the newest 348 under "Conversation compacted (ctrl+o for the summary)… Earlier messages are saved in …jsonl". Leorna says "The chat is long: you see all of it", which is false there. The plan was tested with 2.1.354 only.
Find out, with receipts:
1. Is it the version or Windows? Run the same made-up long copy on Linux in 2.1.310, 2.1.349, 2.1.353 and 2.1.354 (the last three are under `~/.local/share/claude/versions/`: copy the program, run it only with a scratch HOME; get 2.1.310 from npm, `@anthropic-ai/claude-code@2.1.310` and its platform package, into a scratch folder). Scratch homes and the stand-in AI of the story's real-tools test (`LEORNA_REAL_TOOLS`), no sign-in, no real AI, updates off.
2. From which version on is the older part shown, and what decides it (the sentence of D3, a field, the entry's order, a setting)? Does 2.1.310 show the older part of a chat **it summarized itself**, after a resume? In the newest screen and in the full view (ctrl+o, ctrl+e)?
3. Is there a way to write the copy so that 2.1.310 **and** 2.1.354 both show every message, while the AI still gets only the newest part and the summary (AC3)? Try the variants and show each version's screen and the AI's first request.
4. If not: how can Leorna know the version cheaply (the file's `version` fields, the program's path or package file, never a slow start), and what true sentence should it say instead? Which share of users could have such a version?
Do the same check for one older Codex version if it can be had the same way (the plan says 0.179.0 only): one version of about two months ago is enough.

## Problem 2: the command the app shows fails in PowerShell
"Ready in Claude Code … `Set-Location -LiteralPath '…'; claude --resume <id>`" (`desktop/handoff.go:608`). With Windows' default script policy PowerShell refuses `claude.ps1` from npm ("running scripts is disabled on this system"). `leorna switch` isn't affected.
1. Where does the app show such a command (Continue, Import, the usage-limit offer, `leorna switch --no-open`, the Ctrl+C sentence), for both tools?
2. Which text works in Windows PowerShell 5.1, PowerShell 7 and Command Prompt, for npm installs (`claude.cmd`, `codex.cmd`), the native installer (`claude.exe`) and WinGet? How does `leorna switch` find the program? You may read Microsoft's and the tools' documentation. You can't run Windows programs: the live checker has the screen; list the exact lines it should try.
3. Is there an approved sentence or AC that quotes the command? Name it.

## Result: `diagnosis.md`
Per problem: cause with file:line and receipts; the smallest fix; one numbered acceptance criterion each (proposed, with one named test, its mutant, and its live check in his real Windows tools); which approved words change, if any; the question for Justin in plain words with a ⭐ recommendation, only if there is a real choice; what the fix shares with the join tasks J1 to J3 (`ctxsw-batch1-handoff.md`).

## Load and rules
Light work goes on any time. Real tools and builds only after `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && …`. Never run `claude` or `codex` with the real HOME; never open his chats; never use the live server; nothing on Windows. Scratch project folders for Claude Code go outside `/home/justin`. **Never run `~/.claude/setup/sync.sh`** (a test hook is in his settings now). Never push. Stop only what you started. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
Skills: `leorna`, `engineering-best-practices`, `systematic-debugging`, `implementation-planning`.

## Return
`{problem_1: {cause, versions[], fix, ac}, problem_2: {cause, fix, ac}, for_justin[], for_the_live_checker[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
