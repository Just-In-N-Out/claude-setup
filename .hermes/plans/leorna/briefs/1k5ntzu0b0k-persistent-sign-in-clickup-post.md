# POSTER brief: upload story 1k5ntzu0b0k's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.5, high.

## Why
Justin, 2026-12-18: "make sure you uploaded to clickup ok … make sure clickup card is in the right status … keep this in memory for future agents". New rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified, without waiting for the merge; the comment says it's not merged yet. The main session already set the card to "in verification". Do not change status, checkboxes or anything else on the card.

## Card
[Engineers stay signed in to the client until they sign out](https://app.clickup.com/t/1k5ntzu0b0k), id `1k5ntzu0b0k`. It has no attachments and no comments yet (check again first: never upload twice).

## Inputs
- Draft: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/finisher/clickup-evidence.md` (written before the live check; it says "post after merge": rewrite that part).
- Local proof images: the 10 `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/auditor-2/ac<N>-terminal.png` / `ac5-console.png` (listed in the draft).
- Live proof: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/ac-live.json`, images `live/ac1-live.png`, `ac1-live-realhour.png`, `ac2-live.png` … `ac8-live.png`, `ac10-live.png`, and `live/ac5-live-before.png`, `ac5-live-after.png` (optional). Final state: `live/cleanup-final.png`.
- `ac-check-2-8170bb8.txt` (READY FOR THE USER 10 of 11 on client 8170bb8, control plane b3c8dfd).

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and the memory note `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and the `clickup-operations` skill if it exists.
2. **Look at every image yourself** before uploading. None may show an address bar, server domain, tenant ID, token, device approval code or email (including masked-but-readable ones). Leave out any that fail and say which. Images only: never upload a `.log`/`.txt`/`.json`.
3. Write the comment (plain, short sentences; Justin is a non-native English reader): first line "🔎 Verified, not merged yet (2026-12-18)". WHAT WAS DONE (a few bullets), WHAT WAS VERIFIED: a table AC → test → local result → live result (AC9 local only: needs an older server; AC11 owed to Justin: the Windows app window), the gates (both repos green), reviews (3 rounds, clean), blind auditor and verifier, live server walk (110 admin pages, no errors). Still to do: AC11 by Justin, PRs (not opened), merge. Name the server only as "the 2026-12-18 live server". No domain, tenant ID, email, PR link that doesn't exist, or card IDs of other stories (use titles). Save it to `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/finisher/clickup-comment-posted.md`.
4. Upload each chosen image with the attachment-upload ticket tool (`clickup_request_attachment_upload`; request tickets right before uploading, all in one go, since they expire in about 3 minutes), giving each a clear name (e.g. `AC1 renews by itself (local).png`, `AC1 renews by itself (live).png`). Then add the comment with the comment tool.
5. Read back: `clickup_get_task` with attachments (titles and byte sizes equal to the local files, the intended list, no duplicates) and the task's comments (your comment present once). Report any mismatch; a wrong upload can't be deleted, so be careful in step 2.

## Rules
- Write only to this card: attachments and one comment. No status, checkbox, assignee or description change. Nothing else in ClickUp, no chat messages.
- Never push, open a PR or merge. Never print tokens.
- **skill_lessons:** list reusable lessons as `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
