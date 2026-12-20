# FINISHER brief: 1k5ntzu0b0q leorna switch — hand-over (no push, no post)

**Role:** FINISHER for Leorna story `1k5ntzu0b0q` (Engineers switch a chat to another coding tool with one terminal command), pipeline Full. **Model/effort:** Opus 5.5, high.

## State (accepted)
- `ac-check.sh --reviews` printed `READY FOR THE USER: 10 of 11 ACs proven on 14c64ae; live ACs owed to the user: AC11` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/ac-check-14c64ae.txt`). Verifier 7 (`verifier-7/`) and blind auditor 4 (`auditor-4/`) accepted AC1–AC10. **AC11 (live) is owed to Justin:** on his own Windows PC with his real sign-in and tools.
- **Live:** the live check on the 2026-12-18 live server accepted AC1–AC8 and AC10 live, AC9 on native Windows (no server part); AC10's live run used the test program in place of the real Windows program (the real one is AC11). `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/live/ac-live.json`.
- **ClickUp evidence is already posted** (20 images and the "Verified, not merged yet" comment; `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/finisher/clickup-comment-posted.md`), card "in verification". Don't draft or post another; on merge only a short merged line is added.
- **Client only:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, branch `feat/1k5ntzu0b0q-leorna-switch`, head `14c64ae97dd5499d0472fd61ecff618b7129277b`, base `55184f97162874815246de62b600b2915e5268c1` (the background-upload story's client head). Control plane unchanged (runs on the background-upload story's control plane `249e35d`). Reviews 1–8, last clean.
- Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/plan-approved.md`. Deferred P3s and notes: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/follow-ups.md`.

## Justin's rules for this story (override defaults)
- **Never merge or bring `main` into these branches, never rebase onto `main`** (the five context-switching stories stack; stories 4 and 5 take this one by merge). Skip the bring-main-in and rebase steps; you may report, read-only, how far GitHub `main` has moved since the base.
- **No new commits** (any commit changes the accepted head). If something needs a code change, stop and report it.
- Never push, open a PR, merge or post. The PRs stack: say in the PR text that its base is the background-upload story's branch while that PR is open (`main` after it merges), and that it needs that story's control plane.

## What to produce (the `leorna` skill, Doing a story → step 6)
1. Load skills and say so: `leorna` (FINISHER), `engineering-best-practices`, `receiving-code-review`, `git-commit-rules`, `github`. Read both `repeat-mistakes.md` files first.
2. Pre-flight (read-only): `git status --porcelain` empty; every story commit (`55184f9..14c64ae`) authored by Justin's Leorna identity with no AI attribution lines ("authors: 1 identity, Leorna OK", no addresses printed); no `.github/` path; no `CLAUDE.md` tracked. Diff stat.
3. PR text in Christian's plain style (Summary, one line per file/area, Test Plan from the accepted evidence incl. the live results above and AC11 owed, short Assumptions incl. the follow-ups worth naming). Name other stories by title, never by bare card ID. File: `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0q-client.md` (body only; title in your report).
4. A self-contained review prompt for a fresh agent (`review-prompt-for-agent.md` format).
5. The short team message (`story-done-team-message.md`), marked "send after merge".
6. `steps_for_justin`: the words he can say next ("make a PR"), AC11 as a short checklist he can follow on his Windows PC (what to install from which build, the commands, what he should see; no server address), and the follow-ups he may want as cards.
Drafts into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/finisher/`. You may add one dated story-status line to the shared `leorna-workflow.md`.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Scratch: `~/.cache/b0q-fin/` (literal).

## Return
`{name, status: ready|stopped, stage, summary, pr_title, pr_file, diff_stat, review_prompt_file, team_message_file, steps_for_justin[], found_else[], skill_lessons[]}`. `stage`: "code-reviewed, AC1–AC10 accepted, live-checked; AC11 owed; not pushed". skill_lessons: list only (`{skill, lesson, evidence, enforce}`). End with `MAIN SESSION: check and save these skill_lessons now.`
