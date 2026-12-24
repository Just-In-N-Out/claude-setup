# Fixer 5: 1k5ntzu0v9x, two lines missing in AC1's chat (test files, plus one comment)

You are the FIXER. Card 1k5ntzu0v9x (a switch shows the whole chat word for word). Verifier 1 on `56e25ac9e9f74124d73824127d74d81331db1991` found the program right, but AC1's clause "output of a command: not copied" has a hole in its test: when the program stops leaving out `<bash-stderr>…` or `<local-command-stderr>…` lines that stand alone, **no test in the reader packages goes red**. By the pipeline's rule a break that survives on a clause of the plan keeps that AC open, so it is closed before the blind check.

**Load with the Skill tool:** `leorna` (role fixer; skip the ClickUp and hand-over parts), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/`: `plan-approved.md`, `justin-decisions.md`, `later-changes.md`, and `verifier-1/` (`CLAUSES.md`, `ac.json`, `mutants/survivors.txt`, `mutants/probe-stderr.log`, `LIVE.md`).

**Where:** the story's worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v9x-switch-word-for-word`, clean at `56e25ac`, nobody else works in it. No merge of any other card.

**1. One commit.** Error output of a command, on a line of its own, in both forms, in the chat AC1 uses (`internal/chattest/chats.go` is where the verifier tried it: head passes, each break then fails AC1 at `word_for_word_ac_test.go:209`). The expected list stays hand-written from the plan. Both breaks must die on an assertion of `TestAC1SwitchCopiesExactlyWhatTheScreenShows`.
**2. The same kind of hole elsewhere in AC1:** go through both of the plan's line tables (Claude Code and Codex) and through the start strings the program itself compares. Every kind of line, and every form of it, needs its own line in the chat, and a break per form must die in AC1's own test. List them all; close what is missing, in the same commit.
**3. The comment at `toolconnector/internal/chat/split.go:84`** ("only when…") is out of date: without the "specific details" sentence the screens of Claude Code 2.1.310, 2.1.354 and 2.1.357 stay the same (verifier 1, `found_else` 2). Make the comment say what is true, no code change. Same commit.
**4. Who else uses that chat:** other tests count its lines and messages (577 and others are another chat, but check). Run every test that uses the file you change, in all packages, and repair a count only where the new line is the reason.

**For the join later:** 1k5ntzu0vgd, 1k5ntzu0vgc and 1k5ntzu0vge changed `internal/chattest/chats.go` too (28 lines added in the newest). Try your commit on top of `e3ec0a292d616871fd60eae5df6d92f60783cb2d` with `git merge-tree --write-tree` and say in your report whether it merges cleanly, and if not, how it is solved.

**Prove:** red on each break, green on the head; AC1 to AC7 by exact name with -race; AC8 only if its chat changes (closed network, `evidence/1k5ntzu0vgc/planner/tools/nonet*.sh`, made-up text only); light gates (gofmt, vet for Linux, Windows, darwin, lint, gitleaks). `make check` is not needed for a test line and a comment when every package that uses the file ran whole; say which ones ran.

**Rules:**
- Heavy runs through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`. Hand-run tests and breaks: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME (`planner/tools/empty-home.sh`). Commit from a shell with the normal HOME.
- A control for a narrowed `-run '^TestX$/^sub$'` must show `=== RUN   TestX/`; Go prints PASS when nothing matched.
- `/tmp` is memory: small files only, scratch under `~/.cache/v9f5/`, deleted at the end; folder variables as `"${dir:?}"`.
- Exit 137, 143 or "Killed": check `journalctl -u earlyoom` first.
- Never `claude` or `codex` with the real HOME, not even `--version`. No live server, no real chats, no Windows clicks.
- Git: never override the author, no AI lines, no CLAUDE.md, no `.github/`, no push, no rebase, never bring in main.
- Split slow commands into independent parts and run them side by side when memory allows; run every test you normally would.

**Evidence:** `evidence/1k5ntzu0v9x/fixer-5/`; a new picture for AC1 only if its result changes (no banner, no user or computer name).

**Report** at `ready-for-review`: commit id, files, the table of kinds and forms with the break and the line that caught it, tests and gates with exit codes, `ac_status[]` AC1 to AC9 (AC9 live: not_run), assumptions, what you left behind. `skill_lessons[{skill, lesson, evidence, enforce}]`: only what a future task needs and the skill doesn't say yet (empty is normal); never edit skills or memory yourself. End with: `MAIN SESSION: check and save these skill_lessons now.`
