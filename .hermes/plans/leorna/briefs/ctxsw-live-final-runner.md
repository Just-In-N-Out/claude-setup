# Runner brief: the recorded live run of the context-switching stories

**Role:** you carry out the live run; you change no code, commit, push and post nothing. Paths under `/home/justin/.hermes/plans/leorna/`.
**The paper:** `evidence/ctxsw-live-final/RUN.md`. Read it whole, and `live-acceptance-setup.md` and `gates.md` of the skill `leorna`. Version `4a2bbfb4e4a0c98086b98a58622427be555971d9`; the programs are built (`tools/builds.sha256`).

## Justin's word (2026-12-27, 09:4x)
Asked for: the screen for about 2 h 10 min (or in two parts), its recording, his settings backed up and put back, his real app and tools with made-up chats, his live test server (team, project, about 40 chats, 2 shares, all deleted at the end), company uploads off for about 3 minutes. His answer: **"forget the mac and run everything live, pause the mac stuff."** So points 1 to 5 and 7 of the paper's list have his yes. He named no start time, and he is at the PC now.
**Not allowed:** point 6 (sign out and in, B14) until he says he is there for the codes; stopping Ubuntu; his own chats; point 9 (the lines left by the video of 23 December: leave them, no answer). Mac: nothing.

## Two stages
**Stage 1, now, no window on his screen:**
1. The link between Ubuntu and Windows works (`timeout 9 cmd.exe /c exit`); the PC is quiet (no agent of ours runs besides you).
2. A13: `state.mjs` before, `project.mjs`, the 47 tests, `state.mjs` after. Each PASS, no `--- SKIP`, "0 left". A red one: is it the program, the test or the PC? Rerun alone once; keep both logs.
3. A14, alone: the four tests with the company switch. At the end the switch is **on**: read it back from the server, also when a test fails or is cut off (have the line that switches it on ready before you start).
4. A12 is done (logs in `evidence/ctxsw-final/`).
5. `before.sh` up to READY: the backup is complete, everything THE SAME. Leorna must be closed: if his Leorna is open, don't close it; stop there and report that he has to.
Then **stop and report** (end your turn): results, how many minutes, what he must do before the screen (close which windows, silence which notifications), and anything that speaks against starting.
**Stage 2 only after "main" writes to you that he gave the screen, with the time:** write `evidence/ctxsw-batch1/SCREEN`, then B0 to B13 with the recording, `idle.sh` before every step (somebody at the PC: stop at the end of the step, report), then part C whole. Remove SCREEN at the end. If the run is cut in two after B6: do the part of C that puts his things back for the time between.

## Always
- The rules of the paper hold in every step. Made-up chats only; never a title of his in a log or report. Nothing for the whole server but A14. No delete, reset or resize in the cloud console. Never print the address, a token or the whole environment.
- If you have to stop in the middle, first put back what you changed (part C), then report.
- A fault of Leorna: picture, exact words, how to repeat it, everyday or rare; tell "main" at once with SendMessage, go on with the next step if that is safe.
- Per criterion of the 182 rows: seen, fault, or not shown with the reason, in `evidence/ctxsw-live-final/RESULTS.md`, filled after every step, so that a power cut loses nothing. jhv AC10 and AC11 (B13) as in `ac.json` form too, with the full logs and no `--- SKIP`.
- Safe pictures for Justin (nothing private, you looked at each): list the 6 to 10 best with one plain sentence each.
**Skills (load, say so):** `leorna`, `engineering-best-practices`, `team-video` (rules for recording), `privacy-compliance-guard`.
## Return (each stage)
`{stage, status, steps[{step, result, minutes}], faults[], his_part_before_the_screen[], server{before, after, switch}, settings{same}, pictures[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
