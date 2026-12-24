# Fixer 13: 1k5ntzu0jhu, one wait in AC6's test (test files only)

You are the FIXER. Card 1k5ntzu0jhu (terminal hook on and off in the app), leorna-client. Review 20 on `d1127b12a61a2e9da68bf252bc4ed39d3d376f4f` found one P2 (R20-1): AC6's new part (`chatupload/hook_switch_ac_test.go:1107-1110`) turns the hook on in the terminal before the first opening of the tab has read the switch, so that late first reading already says "on", and the test passes although opening the tab AGAIN reads nothing. The program is right.

**Load with the Skill tool:** `leorna` (role fixer; skip the ClickUp and hand-over parts), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/`: `plan-approved.md`, `justin-decisions.md`, `review-20/` (`review.json`, `probes/one-more-step.diff`, `probes/zz_rv20_probe_test.go.txt`, `probes/breaks-and-trace.diff`), `fixer-11/`, `auditor-4/ac.json`.

**Where:** the worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix11`, clean at `d1127b1`; nobody else works in it. Never touch `ctxsw-batch1-fix10` and `ctxsw-batch1-fix12`.

**One commit, test files only:**
1. In AC6, before `leorna hooks on` runs in the terminal, wait until the opening of the tab has read the switch and shown "off" (both readings: page load and tab opened). `one-more-step.diff` is a start; write it with the harness's own means, no fixed sleep. For both places the test covers.
2. The same trap elsewhere: every place in this card's tests (AC1 to AC8) where something changes outside the page ("in a terminal", a file, the server's answer) right after a page step. Has the page's own earlier reading come back by then? List them; close those where a late first reading could hide a missing later one.
Nothing else. If the program itself is wrong, stop and tell me (SendMessage to "main").

**Prove:** `first-open-only-off` dies on an assertion of AC6's own test 5 of 5 at normal speed, and with every switch reading held back 400 ms; the auditor's and fixer 11's AC6 breaks still die; a break per further place you close; the head green 5 of 5, also with the 400 ms. AC1 to AC7 by exact name with -race (AC5 with the real stores). AC8 isn't touched: cite `fixer-11/ac8/`. The two tests review 20 couldn't run (`TestAC6DeleteAFoldersChatsFromLeorna`, `TestAC10KeepPrivateDeleteFromLeornaAndAllowAgain`, they need `LEORNA_E2E_PSQL`) once each. Light gates: gofmt, vet (Linux, Windows, darwin), lint, gitleaks. `make check` isn't needed when `./chatupload`'s window tests ran whole; say which ones ran.

**Rules:**
- Heavy runs through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`; never `TURN_FIRST` or `TURN_ALONE`. Every hand-run test or break: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME through `empty-home.sh` in the same folder. Commit from a shell with the normal HOME.
- `/tmp` is memory: small files only, scratch under `~/.cache/jf13/`, deleted at the end. Every variable that names a folder as `"${dir:?}"`.
- A command that dies with 137, 143 or "Killed": check `journalctl -u earlyoom` first.
- Never run `claude` or `codex` with the real HOME, not even `--version`. No live server, no real chats. Never `wsl --shutdown` or `--terminate`.
- Git: never override the author, no AI lines, no CLAUDE.md, no `.github/`, no push, no rebase, never bring in main.
- Split slow commands into independent parts and run them side by side when memory allows; run every test you normally would.

**Evidence:** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-13/`; no new pictures unless a result changes.

**Report** at `ready-for-review`: commit id, files, the list of point 2, breaks with the line that caught them, runs and gates with exit codes, `ac_status[]` for AC1 to AC9 (AC9 live: not_run), assumptions, what you left behind. `skill_lessons[{skill, lesson, evidence, enforce}]`: only what a future task needs and the skill doesn't say yet (empty is normal); never edit skills or memory yourself. End with: `MAIN SESSION: check and save these skill_lessons now.`
