---
name: leorna-clickup-evidence-and-status-as-you-go
description: Leorna cards: keep the ClickUp status current at every stage and upload the verified evidence to the card as soon as a story is verified, without waiting for the merge (2026-12-18)
metadata:
  type: feedback
---

Justin, 2026-12-18, after story 1k5ntzu0b0k's live check: "make sure you uploaded to clickup ok", "make sure clickup card is in the right status", "keep this in memory for future agents and all".

**Status at each stage** (Sprint 13 list statuses: to do → in progress → in verification → complete):
- **in progress** when the story's builder starts;
- **in verification** once the local checks (reviews clean, verifier, blind auditor, `ac-check.sh`) and the agent live checks have passed and only Justin's live AC, the PR or the merge are left;
- **complete** when its PR is merged ([[leorna-pr-flow-per-repo-and-merge-status]]).

**Evidence:** upload the verified screenshots (local AC pictures plus the `live/ac<N>-live.png` ones) and a comment (WHAT WAS DONE / WHAT WAS VERIFIED, AC → test → local result → live result, what is still owed) to the card as soon as the story reaches "in verification". The comment says it is not merged yet, never "Merged and done". On merge, add a short merged line (PR, merge SHA, CI) and set complete.

**Why:** the context-switching stories stack and stay unmerged for a long time ([[leorna-context-switching-stacked-no-main]]), and Justin checks the board and the cards for where each story is. This supersedes the 2026-11-08 rule "post only once the PR is merged" ([[finisher-brief-shared-notes]]).

**How to apply:** the main session sets statuses itself at each stage change. Uploads go through an agent (finisher or poster) that checks every image first (no address bar, domain, tenant ID, token, device code or email), uploads with the attachment-upload tickets, and reads the card back (titles, sizes, comment). Never change checkboxes; still never push or open PRs unasked.
