# FINISHER brief: 1k5ntzu0b0t leorna switch picks the exact chat — hand-over (no push, no post)

**Role:** FINISHER for Leorna story `1k5ntzu0b0t` (Leorna switch picks the exact chat of the terminal it runs in), pipeline Full. **Model/effort:** Opus 5.5, high.

## State (accepted)
- `ac-check.sh --reviews` printed `READY FOR THE USER: 12 of 13 ACs proven on f393bba; live ACs owed to the user: AC13` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/ac-check-f393bba.txt`). Verifier 3 (`verifier-3/`) and blind auditor 2 (`auditor-2/`) accepted AC1–AC12. **AC13 (live) is owed to Justin:** his own Windows PC, this story's Windows app, his real sign-in and tools, one trust click in Codex (plan's checklist).
- **Live:** the live check on the 2026-12-18 live server accepted AC1–AC12 (AC1, AC2, AC3, AC4, AC6, AC9 against the server; AC5, AC7, AC8, AC10, AC11, AC12 have no server part and ran on the desktop; AC9's Windows-program side was played by the Linux test program because the Windows build needs cgo). `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/live/ac-live.json`.
- **ClickUp evidence is already posted** (24 images and the "Verified, not merged yet" comment; `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/finisher/clickup-comment-posted.md`), card "in verification". Don't draft or post another; on merge only a short merged line is added.
- **Client only:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0t-switch-exact-chat`, branch `feat/1k5ntzu0b0t-switch-exact-chat`, head `f393bba3badbdbfea2f298e7eaf8cbd5b1ef6256`, story base `6f124cc406ef87e4687f2f709ee1e94fd57cba8f` (the switch story's builder head); the accepted switch story head `14c64ae` is merged in at `b2055c3`. So this branch's own commits are `14c64ae..f393bba` minus the switch story's. Control plane unchanged (`249e35d`). Reviews 1–9, last clean.
- Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/plan-approved.md`. Deferred P3s and notes: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/follow-ups.md`.

## Justin's rules for this story (override defaults)
- **Never merge or bring `main` into these branches, never rebase onto `main`** (the five context-switching stories stack; story 5 already took this one by merge). Skip the bring-main-in and rebase steps; you may report, read-only, how far GitHub `main` has moved since the base.
- **No new commits** (any commit changes the accepted head). If something needs a code change, stop and report it.
- Never push, open a PR, merge or post. The PRs stack: say in the PR text that its base is the switch story's branch ("Engineers switch a chat to another coding tool with one terminal command") while that PR is open (`main` after it merges), and that it needs the background-upload story's control plane.

## What to produce (the `leorna` skill, Doing a story → step 6)
1. Load skills and say so: `leorna` (FINISHER), `engineering-best-practices`, `receiving-code-review`, `git-commit-rules`, `github`. Read both `repeat-mistakes.md` files first.
2. Pre-flight (read-only): `git status --porcelain` empty; every story commit (`git log 14c64ae..f393bba --no-merges` plus the merge `b2055c3`) authored by Justin's Leorna identity with no AI attribution lines ("authors: 1 identity, Leorna OK", no addresses printed); no `.github/` path; no `CLAUDE.md` tracked. Diff stat against `14c64ae` (the switch story's accepted head), three dots.
3. PR text in Christian's plain style (Summary, one line per file/area, Test Plan from the accepted evidence incl. the live results above and AC13 owed, short Assumptions incl. the follow-ups worth naming — e.g. `.leorna.bak` left beside settings files after hooks off, project-level hooks off undetected (R3-1), the start-step `Hooks.Install` wiring pin). Name other stories by title, never by bare card ID. File: `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0t-client.md` (body only; title in your report).
4. A self-contained review prompt for a fresh agent (`review-prompt-for-agent.md` format).
5. The short team message (`story-done-team-message.md`), marked "send after merge".
6. `steps_for_justin`: the words he can say next ("make a PR"), AC13 as a short checklist he can follow on his Windows PC (what to install from which build — the PR's CI job "Windows client executable" artifact or `scripts/build-windows-client.ps1` — the commands, what he should see, the one trust click in Codex; no server address), and the follow-ups he may want as cards.
Drafts into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/finisher/`. You may add one dated story-status line to the shared `leorna-workflow.md`.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Scratch: `~/.cache/b0t-fin/` (literal).

## Return
`{name, status: ready|stopped, stage, summary, pr_title, pr_file, diff_stat, review_prompt_file, team_message_file, steps_for_justin[], found_else[], skill_lessons[]}`. `stage`: "code-reviewed, AC1–AC12 accepted, live-checked; AC13 owed; not pushed". skill_lessons: list only (`{skill, lesson, evidence, enforce}`). End with `MAIN SESSION: check and save these skill_lessons now.`
