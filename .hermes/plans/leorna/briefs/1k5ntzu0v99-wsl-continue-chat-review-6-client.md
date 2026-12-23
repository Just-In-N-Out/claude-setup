# REVIEWER brief, round 6 (fix commit only, tests, the last small one): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/review-6/` and your scratch `~/.cache/v99r6/` (`TMPDIR=/tmp/v99r6`; delete both at the end).
**Range:** **`6e757daa771aee86e343d545c9afe603b79c8e60..HEAD`** (your prompt names HEAD), tests only. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
**Contract:** `evidence/1k5ntzu0v99/plan-approved.md`. Why the commit exists: the complete list of review 5 (`review-5/review.json` R5-1 to R5-7, `review-5/breaks/TABLE.tsv`, `page.txt`, `proposed-lines.diff`). The fixer: `evidence/1k5ntzu0v99/fixer-5/second/`.
**The rules in `briefs/1k5ntzu0v99-wsl-continue-chat-review-5-client.md` and the briefs it names apply**, with ids `R6-n`, `"round": 6, "scope": "delta", "from": "6e757daa771aee86e343d545c9afe603b79c8e60"`.

## Look at
1. No product file changed; no assertion weaker, no case gone (`git diff -w`, names and assertion counts before and after); every loop runs every case; the two rows in `chatupload/limits/open_switch_test.go` belong to another card's test and only add.
2. **Every line of review 5's table is closed:** all 40 breaks fail now at the line that names the case (rerun at least 20, the Share id of R5-5 among them, for both tools), and at least 6 breaks of your own.
3. Is anything in AC1 to AC7 still held by one value or one pairing only? If yes, name it with the smallest line; if no, say so in one sentence.
4. The changed criteria tests three times, once with `-shuffle=on`; page tests.
The fixer's gates (`make check`, lint, vets, `-race` by name) are in its queue: read the logs at the end, name them if open.
A P0–P2 needs a concrete real-use scenario or a test that can't fail; anything else is P3. Justin wants no new cards.
