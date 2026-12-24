# Reviewer brief, round 4: READY check, homepage, privacy and terms (Mini)
Role: fresh, separate reviewer, report only: change nothing in the repo. Load `requesting-code-review`, `code-review-practice`, `privacy-compliance-guard`. First read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `references/review-loop.md` beside it.
- Repo `/home/justin/video-channel/site` (own local git, branch main); review **`7417a77..31c9815` in full** (this includes `600c4f8`, which nobody ever reviewed) and what it touches. Work on your own copy
  in your own `mktemp -d` folder, delete only that. Plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved-3.md`. Findings to close: `review-3/review.json` (R3-1 to R3-8).
- Justin's words: "Fix the ready check and update the homepage based only on verified project facts, and arrange an independent review. Keep unresolved policy and terms details clearly marked; don't
  invent them or deploy yet." and "fill in as much of the redacted privacy and terms details as you can. Use verified project facts, propose clearly marked options for actual decisions, and list only the
  remaining facts or decisions you cannot determine; don't invent them. ... reconcile these against verified facts. Prepare the clean Vercel import folder and report when ready."
- **Truth first.** Every sentence of all three pages against its proof: is it true today, does the proof really say it, is anything a promise nobody made, is anything stated in one place and doubted in
  another? Vercel statements against Vercel's own pages (reading public pages is fine; no names of ours in requests). Facts as of tonight: `evidence/youtube-uploader/sign-in.md`,
  `evidence/igloo-v2/owner-review.md`; a second video is being made and is not mentioned on purpose.
- **Marks:** can anybody take a proposal or an open detail for a decision, on a phone, with a screen reader, or reading only the end of the page?
- **The check:** try to reach READY with half, odd, contradicting or withdrawn answers, a proposal nobody accepted, a fact with a false proof, a stale homepage; and try to make READY impossible when all is
  settled. Can a draft, an open detail, an address, a channel name or a private word get into `public/` in any order of commands, also when stopped half way?
- **The import folder:** list every file with size; scan texts, picture metadata, names and paths for private data yourself.
- Known and right: `check` is NOT READY, and two tests (AC2 and the "up to date" labels test) are red on the real record, because the record waits for Justin's word that YouTube Studio shows the test clip
  as private. Try them on a copy with the owed line (`builder-3/runs/AC2-with-the-owed-line.log`).
- Limits: no installs, no deploy, no sign-in, never open or name the project's private folder, no graphics card, under 2 GB, at most 2 processes (a video is being built on this PC), stop your own servers
  and browsers, leave port 8766 alone. Aim for 20 minutes.
Write `~/.hermes/plans/video-channel/evidence/project-page/review-4/review.json` (scope delta, from 7417a77, reviewed head 31c9815). Final message: `verdict`, findings with severity and a concrete
scenario, `ac_status` for AC1 to AC15, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
