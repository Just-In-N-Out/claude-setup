# FINISHER brief: 1k5ntzu0b0p background chat upload — hand-over (no push, no post)

**Role:** FINISHER for Leorna story `1k5ntzu0b0p` (Coding chats upload to Leorna in the background, with secrets removed), pipeline Full. **Model/effort:** Opus 5.5, high.

## State (accepted)
- `ac-check.sh --reviews` printed `READY FOR THE USER: 14 of 15 ACs proven on 55184f9; live ACs owed to the user: AC15` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/ac-check-3-55184f9.txt`). **Justin dropped AC15** ("Forget AC15", `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/justin-ac15.json`): nothing is owed to him. Verifier round 4 (`verifier-4/`) and blind auditor round 3 (`auditor-3/`) accepted AC1–AC14.
- **Live:** the 2026-12-18 live server was upgraded to this story's control plane; the live check accepted AC1–AC13 live (AC5 helper path only; AC8 on Linux; AC9/AC10 native Windows, no server part), AC14 not run live (no project the demo sign-in can open). `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/live/ac-live.json`. **Gap to state plainly:** no native Windows helper hand-over after an update was run anywhere (AC8 runs on Linux; the desktop has no Windows C compiler).
- **ClickUp evidence is already posted** (30 images and the "Verified, not merged yet" comment; `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/finisher/clickup-comment-posted.md`), card "in verification". Don't draft or post another; on merge only a short merged line is added.
- **Client:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`, head `55184f97162874815246de62b600b2915e5268c1`, base `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` (story 1's client head). Reviews 1–7, last clean.
- **Control plane:** worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`, head `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, base `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (story 1's control-plane head). Migration `000041_chat_upload`. Reviews clean.
- Plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md` (Justin's answers at the end of `~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md`). Deferred P3s: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/follow-ups.md`.

## Justin's rules for this story (override defaults)
- **Never merge or bring `main` into these branches, never rebase onto `main`** (the five context-switching stories stack; stories 3–5 branch from these heads). Skip the bring-main-in and rebase steps; you may report, read-only, how far GitHub `main` has moved since the bases.
- **No new commits** (any commit changes the accepted head). If something needs a code change, stop and report it.
- Never push, open a PR, merge or post. The PRs stack: say in the PR text which branch each PR's base is (story 1's branch while its PR is open, `main` after it merges; and for the client, how Yan's draft #55 under story 1 affects it).

## What to produce (the `leorna` skill, Doing a story → step 6)
1. Load skills and say so: `leorna` (FINISHER), `engineering-best-practices`, `receiving-code-review`, `git-commit-rules`, `github`. Read both `repeat-mistakes.md` files first.
2. Pre-flight per repo (read-only): `git status --porcelain` empty; every story commit authored by Justin's Leorna identity with no AI attribution lines ("authors: 1 identity, Leorna OK", no addresses printed); no `.github/` path; no `CLAUDE.md` tracked. Diff stat per repo.
3. PR text per repo in Christian's plain style (Summary, one line per file/area, Test Plan from the accepted evidence incl. the live results above and the Windows hand-over gap, short Assumptions; control plane also security/migration/rollback notes for `000041` and an Evidence block with head SHA). Name other stories by title, never by bare card ID. Files: `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0p-client.md`, `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0p-control-plane.md` (body only; titles in your report).
4. A self-contained review prompt for a fresh agent covering both repos (`review-prompt-for-agent.md` format).
5. The short team message (`story-done-team-message.md`), marked "send after merge".
6. `steps_for_justin`: the words he can say next ("make a PR"), the test team "Live check 1k5ntzu0b0p" on the live server for him to delete, and the Windows hand-over gap as a choice (accept, or a later native check).
Drafts into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/finisher/`. You may add one dated story-status line to the shared `leorna-workflow.md`.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Scratch: `~/.cache/b0p-fin/` (literal).

## Return
`{name, status: ready|stopped, stage, summary, pr_titles{client, control_plane}, pr_files[], diff_stat{client, control_plane}, review_prompt_file, team_message_file, steps_for_justin[], found_else[], skill_lessons[]}`. `stage`: "code-reviewed, AC1–AC14 accepted, live-checked; not pushed". skill_lessons: list only (`{skill, lesson, evidence, enforce}`). End with `MAIN SESSION: check and save these skill_lessons now.`
