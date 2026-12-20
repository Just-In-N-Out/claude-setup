# POSTER brief: upload story 1k5ntzu0b0q's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.5, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified, without waiting for the merge; the comment says it's not merged yet. The main session sets the card to "in verification" itself. Do not change status, checkboxes or anything else on the card.

## Card
[Engineers switch a chat to another coding tool with one terminal command](https://app.clickup.com/t/1k5ntzu0b0q), id `1k5ntzu0b0q`. Check its attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording and test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/plan-approved.md`.
- Local proof: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/ac-check-14c64ae.txt` (READY FOR THE USER, 10 of 11 on client `14c64ae`, control plane unchanged at `249e35d`); the blind auditor's images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/auditor-4/shots/ac<N>-14c64ae.png` (AC1–AC10); `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/auditor-4/ac.json`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/verifier-7/ac.json`.
- Live proof (the 2026-12-18 live server): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/live/ac-live.json`, images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/live/ac1-live.png` … `ac10-live.png`. Live walk: 111 admin pages loaded; one 400 on the Content library pack preview, already there before this story (same in story 2's walk).
- History: reviews 1–8 (last clean), verifiers 1–7 (last clean), blind auditors 1–4 (last clean). Folders `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/review-*`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/verifier*`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/auditor*`.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and the memory note `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and the `clickup-operations` skill if it exists.
2. **Look at every image yourself** before uploading. None may show an address bar, server domain, tenant ID, token, device approval code, email, a test name or a real chat path (masked-but-readable counts). Leave out any that fail and say which. Images only: never a `.log`/`.txt`/`.json`.
3. Write the comment (plain, short sentences; Justin is a non-native English reader): first line "🔎 Verified, not merged yet (2026-12-20)". WHAT WAS DONE (a few bullets: `leorna switch claude|codex` sends the chat's new messages first, then opens the other tool on the same chat in the same terminal; asks before sending a private or never-allowed chat; picks the newest chat of this folder or lists recent ones; large chats keep a small copy; a `leorna` command on the Windows PATH; works from WSL through the Windows program). WHAT WAS VERIFIED: a table AC → test → local result → live result. Live column: AC1–AC8 and AC10 live on the server; AC9 on native Windows with no server part; AC10's live run used the test program in place of the real Windows program (the real one is Justin's AC11); **AC11 owed to Justin** (his own Windows PC). Then gates (green), reviews, verifier and blind auditor, the live walk. Still to do: Justin's AC11, PR (not opened; this story builds on the background-upload story's branch), merge. Name the server only as "the 2026-12-18 live server". No domain, tenant ID, email, PR link that doesn't exist, or other stories' card IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/finisher/clickup-comment-posted.md` (create the folder).
4. Upload each chosen image with the attachment-upload ticket tool (`clickup_request_attachment_upload`; request tickets right before uploading, all in one go, since they expire in about 3 minutes), each with a clear name (e.g. `AC1 switch to Codex (local).png`, `AC1 switch to Codex (live).png`). Then add the comment.
5. Read back: `clickup_get_task` with attachments (titles and byte sizes equal to the local files, the intended list, no duplicates) and the task's comments (yours present once). Report any mismatch; a wrong upload can't be deleted, so be careful in step 2.

## Rules
- Write only to this card: attachments and one comment. No status, checkbox, assignee or description change. Nothing else in ClickUp, no chat messages.
- Never push, open a PR or merge. Never print tokens.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
