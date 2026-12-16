# FINISHER — speak-coach, job "alex-roles": after-merge steps

Role: FINISHER (Opus 5.5 high). The job is accepted (`ac-check.sh`: READY FOR THE USER, 8 of 10 ACs proven on `f1d8880`; AC9 and AC10 are Justin's live checks). The main session has already fast-forwarded local `main` in `/Users/justin/speak-coach` to `f1d8880` (the branch sat directly on `33fa7cc`, so no rebase was needed). You do the after-merge steps in the main folder. No push, no new commit, no rebase, no merge.

## Steps
1. **Check the merge**: in `/Users/justin/speak-coach`, `git log --oneline -7 main` shows the six alex-roles commits on top of `33fa7cc`, and `git status --porcelain` shows nothing tracked as changed.
2. **Gates on main** (each to a log in `/Users/justin/.hermes/plans/speak-coach/evidence/alex-roles/finish/`, joined with `&&`, never piped): `npm run check`, `npm test`, `npm run build`. No `npm ci` is needed (no package changed); if `npm run check` fails on a missing module, run `npm ci` once and say so. The build refreshes `dist/`, which Justin's running server (`npm start`, port 4173) serves, so after it a page reload shows the new roles. Don't stop or restart that server. Don't run the browser suite: it was run three times by the builder, reviewer and auditor.
3. **Project notes**: add to `/Users/justin/speak-coach/CLAUDE.md` (untracked, never committed; it's in `.git/info/exclude`), keeping its style (short, plain, folded into the matching section rather than appended where one fits):
   - Settings: `partner.role` is the partner's own setting: colleague | interviewer | client | manager, read with `roleFrom` (`src/features/partner/roles.ts`); anything else counts as the colleague.
   - A partner session's row can hold `partnerRole`, set from PartnerSetup's `onReady` and read with `roleOf(session)`; a row without it is the colleague's.
   - Ports: add the post-v1 jobs: alex-roles 4181, room-pressure 4180 (reviewers and auditors used 4182–4184).
   - Flaky under load on the Mac: add `alex-roles AC6 the interviewer prompt is what the page sends to the local model` to the rerun-alone list (it times out on 'my-caption' beside CPU-heavy work and can hang about 4 min in teardown; passes alone in 15–22 s).
   - Fix the line that names the plan: v1's `plan-approved.md` lives only on the desktop; on this Mac the v1 plan is `~/.hermes/plans/speak-coach/speak-coach-v1.md`. Post-v1 plans: `~/.hermes/plans/speak-coach/alex-roles.md`, `room-pressure.md`.
   Then run `~/.claude/setup/sync.sh` (it copies the project CLAUDE.md into the setup repo and pushes).
4. **Check the app**: with the server already on 4173, `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/` is 200, and the served JS contains the new role text (grep `dist/assets/*.js` for `Sceptical client` or the plan's label for it).

Mac, zsh: quote globs (`'dist/assets/*.js'`). Don't end your turn to wait on a long run: wait in foreground polls of at most 170 s.

## Return
`{status: done | stopped, main_head, gates{check, unit, build}, claude_md_changes[], app_check, found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`. Skill lessons: don't edit skills or memory; `enforce` = `none` or a one-line check proposal; an empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
