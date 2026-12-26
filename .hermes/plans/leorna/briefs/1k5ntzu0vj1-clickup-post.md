# POSTER brief: upload card 1k5ntzu0vj1's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
Id `1k5ntzu0vj1` (small fixes in the context switch; take the exact title from the card, link `https://app.clickup.com/t/1k5ntzu0vj1`). Read its text, attachments and comments first: never upload twice.

## Inputs (under `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/`), all on client 3a82428
- Plans: `plan-approved.md` (whole card), `part1/plan-approved.md` (AC3, AC12 to AC16), `part2/plan-approved.md` (AC1, AC2, AC4 to AC11, AC17 to AC28); `justin-decisions.md`; `part1/later-changes.md`, `part2/later-changes.md`.
- First check: `final-verifier/part1/` and `final-verifier/part2/` (`ac.json`, `pics/`). Blind check: `final-auditor/part1/` (`pictures/`) and `final-auditor/part2/` (`shots/`). Results: `part1/ac-check-3a82428.txt` (6 of 6), `part2/ac-check-3a82428.txt` (21 of 22, AC10 live).
- Real Claude Code and Codex: `part2/builder-3/final/707bc63/pics/real-tools-codex-then-claude.png` and `real-tools-went-back.png` (made-up chats, closed network, stand-in AI answers; the same program as 3a82428).
- **What is live and what isn't:** `final-verifier/part1/LIVE.md`, `final-verifier/part2/LIVE.md`, `part2/live-first/report.md` (2026-12-25; its two refusals about forks were cured afterwards: say so in one line). Where this brief and they differ, they win. Never use a `private/` folder.
- **28 criteria are many:** one readable picture per criterion a person can see, about 24 to 30 in all, names starting with "AC5 …"; the comment groups them (choosing a chat, switching, what uploads, private chats and forks, honest messages) in short lines instead of one huge table; the table AC → test → result may stand at the end.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to four live ones.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-26)", or the day you post. WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result, with how the live runs were done in one line), gates, reviews, verifier, blind check. Known limits only as far as the plan, `justin-decisions.md` or the two files below name them. STILL TO DO: AC10 (the real Windows app with real Ubuntu and a real Codex sign-in) and the other steps in both `LIVE.md` files in the last joined live run with all context-switching cards together, a last commit that changes only tests, then the PR (not opened) and merge. Known limits from `part2/builder-3/known-limits.md` and `part2/follow-ups.md`: at most six short lines, only what a person can meet. Say plainly what live did not cover. Name the servers only as "a real Leorna server started for the test". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("AC5 Ctrl+C at the list of chats.png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
