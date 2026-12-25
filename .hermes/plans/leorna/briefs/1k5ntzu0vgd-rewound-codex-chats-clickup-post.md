# POSTER brief: upload card 1k5ntzu0vgd's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
[Codex chats where you went back to an earlier message can be switched](https://app.clickup.com/t/1k5ntzu0vgd), id `1k5ntzu0vgd`. Read its text, attachments and comments first: never upload twice.

## Inputs (all under `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/`)
- Approved plan (AC wording, test names): `plan-approved.md` (AC1 to AC6), `justin-decisions.md` and `later-changes.md` beside it.
- Local proof on client `34df7f9`: `verifier-4/ac.json`, blind auditor 1 `auditor-1/ac.json` with pictures `auditor-1/ac1.png` to `ac6.png`, `ac-check-34df7f9.txt` (all 6 accepted). Older verifier folders are superseded.
- **What is live and what isn't: `verifier-4/LIVE.md` and `live-first/report.md` are the source; where this brief and they differ, they win.** The live run (2026-12-22) was on an EARLIER build with real Codex, real Claude Code and a real server started for the test on this PC, not Justin's server; the app's pages ran in hidden Chrome; made-up or scrambled chats and made-up AI answers. Live pictures: `live-first/pics/` (4). Never `live-first/private/`.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to four live ones.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-24)". WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result; AC1 to AC6 locally on the final build, the live column on the earlier build, with how it was run in one line), gates, reviews, verifier, blind check. Known limits in short lines: chats made with /fork and chats of old Codex versions that went back stop with a clear sentence; when he goes back to the first message and sends nothing, the server keeps the old messages until he writes again. STILL TO DO: the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover: the final build itself, the usage-limit offer's own window, the Windows app with a chat inside Ubuntu, and Justin's own test server. Name the server only as "a real Leorna server started for the test". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("Codex and Claude Code show the same messages.png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
