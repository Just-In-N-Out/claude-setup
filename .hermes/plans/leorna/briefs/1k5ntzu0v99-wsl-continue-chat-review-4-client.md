# REVIEWER brief, round 4 (fix commit only, tests): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/review-4/` and your scratch `~/.cache/v99r4/` (`TMPDIR=/tmp/v99r4`; delete both at the end).
**Range:** **`019e190d61fc04bc215c1a5327eccec9b1c0b135..7b64206cfaab69524c966625ef55c8caebcd3f62`**: one commit, `desktop/wsl_chats_ac_test.go` and `scripts/handoff-ui.test.cjs`. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
**Contract:** `evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8). Why the commit exists: `auditor-2/ac.json` (AC2's test only picked `C:`). The fixer: `briefs/1k5ntzu0v99-wsl-continue-chat-fixer-4-client.md`, `evidence/1k5ntzu0v99/fixer-4/` (placeholder table, `breaks/TABLE.tsv`).
**The rules for tests, load, skills, output and safety in `briefs/1k5ntzu0v99-wsl-continue-chat-review-3-client.md` apply**, with these changes: ids `R4-n`, `"round": 4, "scope": "delta", "from": "019e190d61fc04bc215c1a5327eccec9b1c0b135"`; `review-check.sh --repo <your clone> --base a8059a6fa69961d73a101463cb227c6e21937704 evidence/1k5ntzu0v99`; every test program gets its empty HOME through `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>`.

## Look at
1. No product file changed; no assertion got weaker, no old case dropped or renamed away (compare the two versions case by case, also the page test's changed texts: does the second system still leave a case with two chats of one system?).
2. Each new row really exercises its value: a break per row fails at that row (rerun at least 8 of the fixer's 20 and at least 6 of your own), and the expected lists are literals.
3. The placeholder table: is any placeholder or "or" of the criteria still held by one value only? This is what the next blind check looks for, so name each one you find with the smallest test line.
4. The tests stay fast and don't depend on the clock or on order (run the seven named tests three times, once with `-shuffle=on`).
A P0–P2 needs a concrete real-use scenario or a test that can't fail; anything else is P3. Justin wants no new cards.
