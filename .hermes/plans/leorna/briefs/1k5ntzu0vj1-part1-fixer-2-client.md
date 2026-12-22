# FIXER brief 2: 1k5ntzu0vj1 part 1, a chat that moved to another tab still counts for this one — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract:** `evidence/1k5ntzu0vj1/part1/plan-approved.md` (AC12 to AC16, D13) with `justin-decisions.md` and `later-changes.md`. **Findings:** `evidence/1k5ntzu0vj1/part1/review-2/review.json`, probes in `review-2/tools/`. The rule as it stands: `part1/fixer-1/decision-table.md`. **Your evidence:** `evidence/1k5ntzu0vj1/part1/fixer-2/`.
**Where:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-codex-settings`, branch `feat/1k5ntzu0vj1-codex-settings`, head `c211b0a547096403f8a918d0e5eeaab6c33ca04f`. Only you write there (fixer 1 is finished). Never `main`, never rebase.
**The load, skills, rules and return sections of `briefs/1k5ntzu0vj1-part1-fixer-1-client.md` apply**, with `TMPDIR=/tmp/vj1g`, `GOTMPDIR=~/.cache/vj1g`, containers `vj1g-*`; fixer 1's gate scripts are in `part1/fixer-1/bin/` (copy them, don't edit them in place).

## Fix (verify each finding first)
1. **R2-1 (P2), the wrong chat is marked private without a question.** `chatupload/terminal_pick.go`: `Find` skips a note that names another terminal without marking its chat as seen, so an older note of the same chat still counts here, and what he types in the other tab counts as this tab's last message. Rule to build: **of each chat only its newest note that names a terminal decides where it is.** Then:
   - a chat that moved to another tab never beats a later chat that may be this tab's by its last message;
   - a chat that moved is no "may be" candidate here either (probes P3 and Q5: a question where Leorna knows);
   - when nothing competes, it stays this tab's chat, as approved in 1k5ntzu0b0t (D5). Read that plan's words and keep its tests unchanged.
   Add the rows to the decision table (one chat with two or three notes: here then elsewhere, elsewhere then here, here then a note that names no terminal; each older or newer than the other chat; Windows and Linux; `switch` and `private`). Rows that change something Justin approved: stop and ask with the exact row.
2. **R2-4 (P3), both test gaps:** "Codex has not run the hook" with an older known Claude Code chat, without a server; and typing `0` at the list picks nothing (exit 1, no crash).
3. **R2-2 (P3), a file time in the future:** only if it is the same few lines (`ChangedAt` ignores a time after now for messages: do the same for the file time). **R2-3 (P3):** the list of five keeps every chat that may be this tab's; chats known to be in another tab make room first. Only if AC12's approved sentences stay as they are; else a line in `follow-ups.md`.
Commits `fix(1k5ntzu0vj1): …` / `test(1k5ntzu0vj1): …`, each red first, one break per new clause; rerun fixer 1's 26 breaks.
**Real tools once (Justin's rule, live is the proof):** the scene of R2-1(a) with real Claude Code and real Codex in two tmux tabs, hook on, scratch homes, no internet (`nonet*.sh`), made-up text, own local server: `leorna private` in tab A asks or takes the Codex chat, and tab B's chat stays as it was. A picture for `fixer-2/pics/`.
**From below, one more commit comes** (the word-for-word branch's fix that asks again before each retry): the main session names it. Tell the main session your commit id as soon as your own tests are green; hold `make check` and the full end-to-end run until that merge is in.

## So that it does not come back (Justin, 2026-12-22: "make sure that the agent does not do that same mistake again")
This is the second time this kind of mistake got through, because each fix closed the one path the reviewer had shown. So before you write the fix:
1. Write out **all combinations as a generated table, not by hand**: two chats (same tool and different tools), each with one to three notes (this tab, another tab, no tab named), every order in time, last message older or newer, Windows and Linux, `switch` and `private`. For each combination a small separate model of the rule says what is right: takes it, asks, or refuses. The test runs all of them against the real code and prints the first ones that differ.
2. The one outcome that may never happen, in any combination: `private` marks a chat without a question although another chat may be the one in this tab. Check that as its own assertion over the whole table.
3. Look for the same slip elsewhere: every place that reads the notes and skips lines that don't match (`git grep` the note reader's callers; the usage-limit offer and "this terminal's chat" in the app too).
Your report has the list: each place or combination, right or wrong today, the test that holds it. A test that would also pass on the old code doesn't count: say for each one what it printed on the old code.
