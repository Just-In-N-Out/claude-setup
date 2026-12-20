# POSTER brief: upload story 1k5ntzu0b0t's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.5, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified, without waiting for the merge; the comment says it's not merged yet. The main session sets the card to "in verification" itself. Do not change status, checkboxes or anything else on the card.

## Card
[Leorna switch picks the exact chat of the terminal it runs in](https://app.clickup.com/t/1k5ntzu0b0t), id `1k5ntzu0b0t`. Check its attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording and test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/plan-approved.md`.
- Local proof: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/ac-check-f393bba.txt` (READY FOR THE USER, 12 of 13 on client `f393bba`, control plane unchanged at `249e35d`); the blind auditor's images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/auditor-2/screenshots/ac<N>.png` (AC1–AC12); `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/auditor-2/ac.json`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/verifier-3/ac.json` (verifier images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/verifier-3/shots/AC<N>.png`; files in `superseded-restart/` are broken, never use them).
- Live proof (the 2026-12-18 live server): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/live/ac-live.json`, images `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/live/ac1-live.png` … `ac12-live.png`. AC1, AC2, AC3, AC4, AC6 and AC9 ran against the live server; AC5, AC7, AC8, AC10, AC11 and AC12 have no server part and ran on the desktop as their live lines say (AC10 and AC11 as Windows programs; AC12 with the real Claude Code and Codex in scratch homes). Live walk: 111 admin pages loaded; one 400 on the Content library pack preview, already there before this story.
- History: reviews 1–9 (last clean), verifiers 1–3 (last clean), blind auditors 1–2 (last clean). This story holds the accepted switch story (merged in, never rebased).

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and the memory note `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and the `clickup-operations` skill if it exists.
2. **Look at every image yourself** before uploading. None may show an address bar, server domain, tenant ID, token, device approval code, email, a test name, a SHA or `vcs.revision=`, or a real chat path (masked-but-readable counts); check each PNG is valid (ends with the IEND chunk). Leave out any that fail and say which. Images only: never a `.log`/`.txt`/`.json`.
3. Write the comment (plain, short sentences; Justin is a non-native English reader): first line "🔎 Verified, not merged yet (2026-12-20)". WHAT WAS DONE (a few bullets: `leorna switch` takes the chat of the terminal it runs in, through a small hook Claude Code and Codex run at a chat's start that notes only the chat id; asked once before the hook is added, `leorna hooks on|off|status`, off gives the settings files back; when it can't tell, it says so in one line and does what the switch did before; two Codex screens in one folder told apart by typing, or listed; works on Windows terminals and inside WSL). WHAT WAS VERIFIED: a table AC → test → local result → live result. Then gates (green), reviews, verifier and blind auditor, the live walk. Still to do: **AC13 owed to Justin** (his own Windows PC, real sign-in, one trust click in Codex), PR (not opened; this story builds on the switch story's branch), merge. Name the server only as "the 2026-12-18 live server". No domain, tenant ID, email, PR link that doesn't exist, or other stories' card IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0t/finisher/clickup-comment-posted.md` (create the folder).
4. Upload each chosen image with the attachment-upload ticket tool (`clickup_request_attachment_upload`; request tickets right before uploading, all in one go, since they expire in about 3 minutes; quote file names with commas in curl), each with a clear name (e.g. `AC1 this terminal's chat (local).png`, `AC1 this terminal's chat (live).png`). Then add the comment.
5. Read back: `clickup_get_task` with attachments (titles and byte sizes equal to the local files, the intended list, no duplicates) and the task's comments (yours present once). Report any mismatch; a wrong upload can't be deleted, so be careful in step 2.

## Rules
- Write only to this card: attachments and one comment. No status, checkbox, assignee or description change. Nothing else in ClickUp, no chat messages.
- Never push, open a PR or merge. Never print tokens.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
