# POSTER brief: upload story 1k5ntzu0b0p's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.5, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified, without waiting for the merge; the comment says it's not merged yet. The main session sets the card to "in verification" itself. Do not change status, checkboxes or anything else on the card.

## Card
[Coding chats upload to Leorna in the background, with secrets removed](https://app.clickup.com/t/1k5ntzu0b0p), id `1k5ntzu0b0p`. Check its attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording and test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`.
- Local proof: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/ac-check-3-55184f9.txt` (READY FOR THE USER, 14 of 15 on client `55184f9`, control plane `249e35d`); the blind auditor's images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/auditor-3/ac<N>-terminal.png` (AC1–AC12, AC14) and `ac13-chat-upload-page.png`; `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/auditor-3/ac.json`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/verifier-4/ac.json`.
- Live proof (the 2026-12-18 live server, upgraded to this story's server code today): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/live/ac-live.json`, images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/live/ac1-live.png` … `ac13-live.png`, plus `after-chat-upload-page.png`, `cleanup-chat-upload.png`, `cleanup-signed-in-computers.png` (optional). Live walk: 111 admin pages loaded; one console-only 400 on the library page's pack preview, outside this story.
- History: client reviews 1–7 (7 rounds, last clean), control-plane reviews (clean), verifier 1–4 (last clean), blind auditor 1–3 (last clean). Folders `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-*`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/verifier-*`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/auditor-*`.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and the memory note `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and the `clickup-operations` skill if it exists.
2. **Look at every image yourself** before uploading. None may show an address bar, server domain, tenant ID, token, device approval code, email or a real chat path (masked-but-readable counts). Leave out any that fail and say which. Images only: never a `.log`/`.txt`/`.json`.
3. Write the comment (plain, short sentences; Justin is a non-native English reader): first line "🔎 Verified, not merged yet (2026-12-19)". WHAT WAS DONE (a few bullets: background helper, secret removal, modes/folders/private/pause, admin "Chat upload" page with the company switch, delete and one-year clean-up). WHAT WAS VERIFIED: a table AC → test → local result → live result. Live column: AC1–AC4, AC6, AC7, AC11–AC13 live on the server; AC5 live for the helper path (hand-off and Share paths proven locally only: they need a project the demo sign-in can't get on this server); AC8 live on Linux (Windows hand-over proven locally); AC9 and AC10 on native Windows with no server part; **AC14 not run live** (needs a project the demo sign-in can open; proven locally); **AC15 dropped by Justin** (not owed). Then gates (green), reviews, verifier and blind auditor, the live walk. Still to do: PRs (not opened), merge. Name the server only as "the 2026-12-18 live server". No domain, tenant ID, email, PR link that doesn't exist, or other stories' card IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/finisher/clickup-comment-posted.md`.
4. Upload each chosen image with the attachment-upload ticket tool (`clickup_request_attachment_upload`; request tickets right before uploading, all in one go, since they expire in about 3 minutes), each with a clear name (e.g. `AC1 new messages upload (local).png`, `AC1 new messages upload (live).png`). Then add the comment.
5. Read back: `clickup_get_task` with attachments (titles and byte sizes equal to the local files, the intended list, no duplicates) and the task's comments (yours present once). Report any mismatch; a wrong upload can't be deleted, so be careful in step 2.

## Rules
- Write only to this card: attachments and one comment. No status, checkbox, assignee or description change. Nothing else in ClickUp, no chat messages.
- Never push, open a PR or merge. Never print tokens.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
