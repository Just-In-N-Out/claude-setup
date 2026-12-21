# POSTER brief: upload story 1k5ntzu0b0u's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.5, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified, without waiting for the merge; the comment says it's not merged yet. The main session sets the card to "in verification" itself. Do not change status, checkboxes or anything else on the card.

## Card
[Engineers choose which chats upload to Leorna](https://app.clickup.com/t/1k5ntzu0b0u), id `1k5ntzu0b0u`. Check its attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording and test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/plan-approved.md`.
- Local proof: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/ac-check-3f83b0c.txt` (REVIEWS CLEAN; READY FOR THE USER, 15 of 16 on client `3f83b0c`, control plane unchanged at `249e35d`); the blind auditor's images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/auditor-2/ac<N>-run.png` (AC1–AC15) and `auditor-2/ac.json`; the verifier's `verifier-4/ac.json` and images `verifier-4/shots/ac<N>-run.png`. Use only these folders (older `auditor/`, `verifier/`, `verifier-2/`, `verifier-3/` are superseded).
- Live proof (the 2026-12-18 live server): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/live/ac-live.json`, images `live/ac1-live.png` … `ac14-live.png` plus the extras ac-live.json names (e.g. `ac5-spellings-live.png`, `ac6-live-history-after.png`, `ac10-live-history-after.png`, `ac13-live-company-off.png`, `ac13-live-company-on.png`, the AC11 company-switch pictures). AC1–AC14 accepted live: the app's real page in hidden Chrome with the real program behind it, signed in to the live server, with "Chats stored" and Change history watched on the admin console. **AC15 has no live step** (the plan named one; the build has none): Justin accepted it on its local proof (2026-12-20); say so in the table. Live walk: 81 admin pages, 80 ok; the one 400 on the Content library pack preview was already there before this story; 18 areas of the app page passed. **Never upload `live/walk/walk-admin-client-devices.png`** (it shows the real computer name); walk pictures are optional, at most 2 of the app page.
- History: reviews 1–11 (last clean), verifiers 1–4 (last clean), blind auditors 1–2 (auditor 1 found 4 test gaps, fixed; auditor 2 clean). This story holds the accepted earlier stories (merged in, never rebased).

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and the memory note `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and the `clickup-operations` skill if it exists.
2. **Look at every image yourself** before uploading. None may show an address bar, server domain, tenant ID, token, device approval code, email, a computer name, a test name, a SHA or `vcs.revision=`, or a real chat path (masked-but-readable counts); check each PNG is valid (ends with the IEND chunk). Leave out any that fail and say which. Images only: never a `.log`/`.txt`/`.json`. Keep it to about one local and one live picture per AC plus the few extras that show a server-side change.
3. Write the comment (plain, short sentences; Justin is a non-native English reader): first line "🔎 Verified, not merged yet (2026-12-20)". WHAT WAS DONE: a few bullets taken from the plan's summary (the first-time choice of which chats upload, nothing before it; the Chats tab with every folder that has chats, folder switches, pause, delete a folder's chats from Leorna, add folder, new folders asked once; each chat's upload state, keep private, upload now, add older chats; the status line saying why nothing uploads; `leorna private` in a terminal; the window never sends a private chat). WHAT WAS VERIFIED: a table AC → test → local result → live result. Then gates (green), reviews, verifier and blind auditor, the live walk. Still to do: **AC16 owed to Justin** (the real app window on his Windows PC), PR (not opened; this story builds on the earlier stories' branch), merge. Name the server only as "the 2026-12-18 live server". No domain, tenant ID, email, PR link that doesn't exist, or other stories' card IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0u/finisher/clickup-comment-posted.md` (create the folder).
4. Upload each chosen image with the attachment-upload ticket tool (`clickup_request_attachment_upload`; request tickets right before uploading, all in one go, since they expire in about 3 minutes; quote file names with commas in curl), each with a clear name (e.g. `AC1 first choice (local).png`, `AC1 first choice (live).png`). Then add the comment.
5. Read back: `clickup_get_task` with attachments (titles and byte sizes equal to the local files, the intended list, no duplicates) and the task's comments (yours present once). Report any mismatch; a wrong upload can't be deleted, so be careful in step 2.

## Rules
- Write only to this card: attachments and one comment. No status, checkbox, assignee or description change. Nothing else in ClickUp, no chat messages.
- Never push, open a PR or merge. Never print tokens.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
