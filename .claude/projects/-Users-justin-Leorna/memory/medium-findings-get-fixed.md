---
name: medium-findings-get-fixed
description: Justin's standing answer to review-check's round-3+ "only P2 left: fix or follow-up?" is fix (2026-12-19)
metadata:
  type: feedback
---

When `review-check.sh` prints ASK JUSTIN because only P2 (medium) findings are left from round 3 on, the answer is **fix**: write `<evidence>/review-<n>/justin.json` as `{"words": "Medium gets fixed (standing, 2026-12-19)", "continue": true}`, dispatch the fixer, and tell Justin in one line. Don't stop to ask him.

**Why:** On 2026-12-19, story 1k5ntzu0b0p R4-1 (a hand-over race) was asked as fix or follow-up. Justin answered "Go", then added "Medium gets fixed".

**How to apply:**
- This covers only the P2-only brake.
- Still ask on the other ASK JUSTIN brakes: no fewer findings than the round before, or the same finding again with no new fact.
- Still ask for a P3 he might want, and for any decision that is his.
- **Context-switching cards since 2026-12-25 ("Yes do that", because it took too long):** fix only everyday bugs and privacy problems; rare cases (two power cuts, two senders in the same second, a command nobody types) go to the follow-up list for after the release, also when a message could be lost there. Reviewers rate them P3. Exact words: top of `ctxsw-test-gaps-ruling.md` (path below).
- Before that Context-switching cards (2026-12-24, "Go with recommended for rest of user stories ok"): small test gaps where the program is right get one more round per card, then go to that card's follow-ups. Privacy, lost or wrong messages, and a wrong program are still fixed at once. The exact line reviewers, verifiers and auditors use: `~/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md`.
- Related: [[leorna-context-switching-stacked-no-main]].
