# REVIEWER, round 1 — speak-coach, job "alex-roles" (Mini pipeline)

Role: REVIEWER, round 1 (Fable 5.2 high). A fresh, separate review of the whole story; you never saw the build. Report only: never edit source, tests, commits or the plan. In Mini this round also does the VERIFIER's AC work.

## What to review
- Repo/worktree: `/Users/justin/speak-coach-wt/alex-roles`, branch `alex-roles`, head `f1d8880`, base `33fa7cc` (`git -C /Users/justin/speak-coach-wt/alex-roles merge-base HEAD main`). The whole diff `33fa7cc..f1d8880` (6 commits).
- The approved plan (the spec; its ACs are approved as written): `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/plan-approved.md` (read-only). Justin chose every recommended answer: remember the last role, swap delivery remarks too, name the role in the review, Alex firm and doubtful with Appendix B's lines exactly as written.
- What the request was: Justin stammers on real calls but not in Speak Coach, because Alex the practice partner is a friendly colleague. He wanted Alex to be able to play roles that judge (interviewer, sceptical client, manager), in both the local model and the built-in questions, never commenting on his speech.
- The builder's evidence is in `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/builder/` (`index.txt` lists it). Treat it as claims to check, not proof.
- House rules: `/Users/justin/speak-coach/CLAUDE.md` (untracked; read it from the main folder): feature folders, the base owns packages and DB stores, tone rules (copy.ts strings checked by `src/shared/tone.ts`), privacy (CSP, nothing leaves the machine).
- Another job, `room-pressure`, is being built in parallel in `/Users/justin/speak-coach-wt/room-pressure`. Don't touch it; it isn't part of this review.

## Skills (load and say so)
`requesting-code-review`, `code-review-practice`, `engineering-best-practices`. Read first: `/Users/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, then `references/review-loop.md` (the review.json format, severities P0–P3, the self-check with `review-check.sh`) and `references/ac-verification.md` (the VERIFIER's AC work and the `ac.json` format) in the same folder. There is no speak-coach project skill.

## Your two outputs
1. **Review**: correctness, the ACs really proven (a test that can't fail is P2), tone and safety (a role line or the swap letting a remark about his speech or delivery through), the colleague's behaviour unchanged, house rules, the overlap points with room-pressure (`src/features/review/`, the session row, README). Severities per `review-loop.md`: P0/P1 a guard bypass, a false AC, a wrong block of normal use; P2 a bug a real person could plausibly hit or an AC/UI break or a test that can't fail; P3 cosmetic, docs, only a deliberate evasion. Every P0–P2 needs a concrete real-use scenario and evidence (file:line, a command and its output). Write `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/review-1/review.json` and self-check it: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /Users/justin/speak-coach-wt/alex-roles --base 33fa7cc /Users/justin/.hermes/plans/speak-coach/evidence/alex-roles` (exit 2 = your file is wrong, fix it; 0/1/3 is the referee's verdict, not yours to act on).
2. **AC work (verifier)**: re-run the gates (`npm run check`, `npm test`, `npm run build`, the whole browser suite) and every agent-run AC's own test (AC1–AC8) on the head and on the base `33fa7cc`, as `ac-verification.md` says, with your own logs and screenshots. Write `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/verifier/ac.json` (receipt paths relative to the report; each row's `command`) and self-check it as that file says. AC9 and AC10 are `(live)`, Justin's.

## Running things on this Mac
- Don't edit the worktree. Run tests from your own copy: `git -C /Users/justin/speak-coach-wt/alex-roles archive f1d8880 | tar -x -C <your copy>` (and the base the same way from `33fa7cc`), `npm ci` in each, outside the worktree. Put copies, Chrome profiles and logs under `~/.cache/speak-coach-alex-roles-review-1/`; delete only that folder when done, by its literal absolute path.
- `SPEAK_COACH_PORT=4182`, `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-alex-roles-review-1`. Browser suites with `--workers=2` at most (another job builds on this machine). The models are in `~/.cache/speak-coach/models/` (shared; don't run any `models` script). Chromium 1259 is in the shared Playwright cache.
- Mac, zsh: no `systemd-run` or earlyoom; quote globs in flags (`--include='*.ts'`). Under load AC18, "review: a double click on a mark's Not a button…" and "recording … (R1-202)" can fail once: rerun them alone before calling it a regression.
- Don't end your turn to wait on a long background run: that counts as your final report. Wait in foreground polls of at most 170 s per call until it exits.

## Return
`{verdict: clean | findings, findings[{id, severity, file_line, claim, scenario, evidence}], ac_status[{ac, accepted, test, screenshot, evidence}], gates{check, unit, build, e2e}, review_json, ac_json, found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`.

`found_else`: problems outside this story's diff, one line each with evidence and severity.

Skill lessons: don't edit skills or memory; list reusable lessons in `skill_lessons` with `enforce` = `none` or a one-line proposal for a check (kind, what it checks, where it runs). An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
