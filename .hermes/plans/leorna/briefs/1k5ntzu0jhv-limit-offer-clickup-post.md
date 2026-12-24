# POSTER brief: upload card 1k5ntzu0jhv's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
[Usage-limit offer](https://app.clickup.com/t/1k5ntzu0jhv), id `1k5ntzu0jhv`. Read its text, attachments and comments first (0 attachments on 2026-12-24): never upload twice.

## Inputs
- Approved plan (AC wording, test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/plan-approved.md` (AC1 to AC13), `justin-decisions.md` and `later-changes.md` beside it.
- Local proof on client `e3285bc`: `verifier-8/ac.json`, blind auditor 5 `auditor-5/ac.json` with pictures `auditor-5/ac1.png` to `ac12.png` (`ac8-window.png`), `ac-check-final.txt` (12 of 13, AC13 live). Older verifier/auditor folders are superseded.
- Live proof, all on EARLIER builds of this card, and the comment says so: 2026-12-21 on `c00baed` against Justin's own test server and on his real Windows (`live/ac-live.json`, `live/win-ac13.json`, pictures `live/ac*-live.png`, `live/win-ac13-*.png`: notification, click, Codex opens in the terminal, no second offer, Not now, off and on); 2026-12-23 in the real app on `167210a` (`/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-now/pics/1k5ntzu0jhv/`, notes in `ctxsw-live-now/notes.txt`). Read both json files: rows whose "live" run was only the AC's own test without a server are called "test on the same build", not live. All limits were made-up lines, never a real limit.
- Still owed live: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/verifier-8/LIVE.md`.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to seven for AC13 (its real Windows pictures).
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-24)". WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result; AC1 to AC12 locally on the final build, AC13 and the live column on the earlier builds, clicks done by an agent on Justin's PC with his OK), gates, reviews, verifier, blind check. STILL TO DO: the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover: the final build itself, a real usage limit, and the other items of `LIVE.md` in one or two short lines. Name the server only as "Justin's own test server". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("AC13 the Windows notification (live).png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
