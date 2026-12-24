# Fixer 3: 1k5ntzu0vgc, the test of AC4 (test files only) and two owed runs of AC7

You are the FIXER. Card 1k5ntzu0vgc (switching back continues your own chat). Verifier 1 on `4477ecf73b679ccca569c6220a41bdc9d0351c1c`: AC1, AC2, AC3, AC5, AC6, AC7 accepted, **AC4 refused**. The program is right; AC4's own test can't see an extra line above "Reading the chat back from Leorna…", though the plan says "exactly that line … and no other new line" and "Whole terminal text".

**Load with the Skill tool:** `leorna` (role fixer; skip the ClickUp and hand-over parts), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, `leorna/references/live-acceptance-setup.md` (typing into real Codex), `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0vgc/`: `plan-approved.md`, `justin-decisions.md`, `later-changes.md`, `follow-ups.md`, `verifier-1/` (`ac.json`, `CLAUSES.md`, `probe-ac4/`, `mutants/`, `bin/`).

**Where:** the story's worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgc-switch-back-continues-chat`, branch as it is, nobody else works in it. No merge of any other card.

**1. AC4, one commit, test files only.** `saidAfterReading` (`chatupload/switch_back_words_ac_test.go:257`): check the whole text from the first character on. `verifier-1/bin/probe-ac4-above.patch` is a start; prefer the exact expected lines over a loose pattern (numbers may be patterns, words may not), for every case that uses the function, both directions, private and not, sent before or not. Look for other places in AC4's test, and in the tests of AC1 to AC3 and AC6 that check terminal text, where only a start, an end or a piece is compared although the plan promises the whole: list them, close the ones a clause of the plan covers.
   Must die on an assertion of AC4's own test: `V416`, `V417`; one break per remaining gap you close. Also run all of the verifier's and the builder's AC4 breaks again.
**2. C03 and Z06** (survivors, P3): Z06 (`follow-ups.md` R2-6) gets a test if it is small; C03 only if it can be seen at all, otherwise say why not.
**3. The Enter helper** from `follow-ups.md`: not here, the last card takes it.
**4. AC7, two owed runs with the real tools, no commit:** Claude Code 2.1.354 (the plan names it; the program is still on the PC) with Codex 0.179.0; and a break that takes the added messages only from the next request to the AI, which must die on that line of AC7 (`verifier-1/bin/break-V701.patch`, `turn4.sh`). Only in the closed network (`nonet.sh`, `nonet-codex.sh`, `nonet-claude.sh`), made-up chats, `openai_base_url` to the stand-in. A request that goes out: tell me the same minute.

**Prove:** red on the break, green on the head; AC1 to AC6 by exact name with -race and the real test servers; light gates (gofmt, vet for Linux, Windows, darwin, lint, gitleaks); `make check` once at the end (6 GB, 4 processors, no Chrome, normal ticket). It took 512 s in chatupload before, so if only the 600 s limit stops it, report that and don't change other tests: the speed-up comes from 1k5ntzu0vj1.

**Rules:**
- Heavy runs through `planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`. Hand-run tests and breaks: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME (`planner/tools/empty-home.sh`). Commit from a shell with the normal HOME.
- A control for a narrowed `-run '^TestX$/^sub$'` must show `=== RUN   TestX/`; Go prints PASS when nothing matched.
- `/tmp` is memory: small files only, scratch under `~/.cache/<short>/`, deleted at the end; folder variables as `"${dir:?}"`. Leave `~/.cache/vgc2` alone.
- Exit 137, 143 or "Killed": check `journalctl -u earlyoom` first.
- Never `claude` or `codex` with the real HOME, not even `--version`. No live server, no real chats, no Windows clicks.
- Git: never override the author, no AI lines, no CLAUDE.md, no `.github/`, no push, no rebase, never bring in main.
- Split slow commands into independent parts and run them side by side when memory allows; run every test you normally would.

**Evidence:** `evidence/1k5ntzu0vgc/fixer-3/`; a new picture for AC4 if its text changes (no banner, no user or computer name). Codex's and Claude's own logs hold the computer's name: never into a picture.

**Report** at `ready-for-review`: commit id, files, red and green per point, breaks with the line that caught them, gates with exit codes, `ac_status[]` AC1 to AC8 (AC8 live: not_run), assumptions, what you left behind. `skill_lessons[{skill, lesson, evidence, enforce}]`: only what a future task needs and the skill doesn't say yet (empty is normal); never edit skills or memory yourself. End with: `MAIN SESSION: check and save these skill_lessons now.`
