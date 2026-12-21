# FINISHER brief: 1k5ntzu0b0u engineers choose which chats upload — hand-over (no push, no post)

**Role:** FINISHER for Leorna story `1k5ntzu0b0u` (Engineers choose which chats upload to Leorna), pipeline Full. **Model/effort:** Opus 5.5, high.

## State (accepted)
- `ac-check.sh --reviews` printed `REVIEWS CLEAN: review-11 at 3f83b0c is clean` and `READY FOR THE USER: 15 of 16 ACs proven on 3f83b0c; live ACs owed to the user: AC16` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/ac-check-3f83b0c.txt`). Verifier 4 (`verifier-4/`) and blind auditor 2 (`auditor-2/`) accepted AC1–AC15. **AC16 (live) is owed to Justin:** the real app window on his own Windows PC (plan's AC16 text).
- **Live:** the live check on the 2026-12-18 live server accepted AC1–AC14 (the app's real page in hidden Chrome with the real program behind it, signed in to the live server; "Chats stored" and Change history watched). **AC15 has no live step** (the plan named `TestLiveChooseAC15`; the build has none); Justin accepted AC15 on its local proof (2026-12-20). `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/live/ac-live.json`.
- **ClickUp evidence is being posted by a separate poster agent** (comment file `finisher/clickup-comment-posted.md`); the main session sets the card to "in verification". Don't draft or post another; on merge only a short merged line is added.
- **Client only:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0u-choose-chats-upload`, branch `feat/1k5ntzu0b0u-choose-chats-upload`, head `3f83b0c923cb247b65cecd2138328b96e1e843a7`. It stacks on the exact-chat story ("Leorna switch picks the exact chat of the terminal it runs in"), whose accepted head `f393bba3badbdbfea2f298e7eaf8cbd5b1ef6256` is merged in (= `git merge-base HEAD feat/1k5ntzu0b0t-switch-exact-chat`). So this story's own changes are `f393bba...3f83b0c`. Control plane unchanged (`249e35d`). Reviews 1–11, last clean.
- Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/plan-approved.md`. Deferred P3s and notes: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/follow-ups.md`.

## Justin's rules for this story (override defaults)
- **Never merge or bring `main` into these branches, never rebase onto `main`** (the five context-switching stories stack). Skip the bring-main-in and rebase steps; you may report, read-only, how far GitHub `main` has moved since the base.
- **No new commits** (any commit changes the accepted head). If something needs a code change, stop and report it.
- Never push, open a PR, merge or post. Justin said "I do not want a PR yet". The PRs stack: say in the PR text that its base is the exact-chat story's branch while that PR is open (`main` after it merges), and that it needs the background-upload story's control plane.

## What to produce (the `leorna` skill, Doing a story → step 6)
1. Load skills and say so: `leorna` (FINISHER), `engineering-best-practices`, `receiving-code-review`, `git-commit-rules`, `github`. Read both `repeat-mistakes.md` files first.
2. Pre-flight (read-only): `git status --porcelain` empty; every story commit (`git log f393bba..3f83b0c --no-merges`, plus the merge commits in that range) authored by Justin's Leorna identity with no AI attribution lines ("authors: 1 identity, Leorna OK", no addresses printed); no `.github/` path; no `CLAUDE.md` tracked. Diff stat against `f393bba`, three dots.
3. PR text in Christian's plain style (Summary, one line per file/area, Test Plan from the accepted evidence incl. the live results above, AC15 local-only and AC16 owed, short Assumptions incl. the follow-ups worth naming — e.g. the untested refusal when the private check can't read the store, the untested offline sign-in-renewal path of Upload now, AC15's missing live step, test chats left on the live server). Name other stories by title, never by bare card ID. File: `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0u-client.md` (body only; title in your report).
4. A self-contained review prompt for a fresh agent (`review-prompt-for-agent.md` format).
5. The short team message (`story-done-team-message.md`), marked "send after merge".
6. `steps_for_justin`: the words he can say next ("make a PR"), AC16 as a short checklist he can follow on his Windows PC (what to install from which build — the PR's CI job "Windows client executable" artifact or `scripts/build-windows-client.ps1` — what to click in the Chats tab and what he should see; no server address), and the follow-ups he may want as cards.
Drafts into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/finisher/` (the poster also writes `clickup-comment-posted.md` there: don't touch it). You may add one dated story-status line to the shared `leorna-workflow.md`.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Scratch: `~/.cache/b0u-fin/` (literal); delete it at the end.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory (except the one status line above). An empty list is normal.

## Return
`{name, status: ready|stopped, stage, summary, pr_title, pr_file, diff_stat, review_prompt_file, team_message_file, steps_for_justin[], found_else[], skill_lessons[]}`. `stage`: "code-reviewed, AC1–AC15 accepted, live-checked AC1–AC14; AC16 owed; not pushed". End with `MAIN SESSION: check and save these skill_lessons now.`
