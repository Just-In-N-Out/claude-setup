# Brief: the three real-tool tests not yet run on the final version

**Role:** tester, report only; the worktree stays unchanged. Paths under `/home/justin/.hermes/plans/leorna/`.
**Head** `4a2bbfb4e4a0c98086b98a58622427be555971d9` in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`; control plane `b712447c65b95ba4453e70b873df1e1ebad1c762` from your own shared clone. The other tests with `LEORNA_REAL_TOOLS=1` ran green tonight. Left, each alone by exact name, package `./chatupload/`:
- `TestARealCodexForkThatWentBackIsUploadedWhole`
- `TestAC7RealClaudeCodeShowsAnAnswerSavedAboveItsQuestion`
- `TestAC7RealClaudeCodeShowsWhatIsAddedToAChatOfTwoTerminals`

How: `evidence/1k5ntzu0vj1/part2/builder-3/final/` has `real.sh` of an earlier head; read it before use and point it at this head. Real Claude Code and Codex only through `nonet.sh`, `nonet-claude.sh`, `nonet-codex.sh` in `evidence/1k5ntzu0vgc/planner/tools/`, `check` green first; never with the real HOME; Claude Code 2.1.310 at `/var/tmp/v9x-old-claude/2.1.310/claude`. Rules for load, memory cap, own databases and containers, scratch names: `gates.md` of the skill `leorna`; heavy steps through `turn.sh`. Scratch `~/.cache/rtr/`, deleted at the end. Never print the whole environment. A new log name for each try; a red try stays and is explained.
PASS counts only with EXIT=0 and no `--- SKIP`. Logs and one result picture each (no name, id, address, test name on it) to `evidence/ctxsw-final/real-tools/`. A real red: find out whether it is the program (exact scenario) or the PC; change nothing.
**Skills (load, say so):** `leorna`, `engineering-best-practices`, `systematic-debugging` if red.
Return `{verdict, tests[{name, exit, seconds, log, picture}], tools{claude, codex}, found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
