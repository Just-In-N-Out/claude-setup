# REVIEWER brief (round 2, full): taking back a share deletes the copy, and long chats can be shared (1k5ntzu0xe6, part 1 with 1b) — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `evidence/1k5ntzu0xe6/review-2/` (under `/home/justin/.hermes/plans/leorna/`) and your scratch `~/.cache/xe6r2/` (`TMPDIR=/tmp/xe6r2`; delete both at the end).
**Range: the whole story, `249e35df0cc9fa17e4ac785d1b9f403905632bdb..HEAD`** (your prompt names HEAD), in your own detached `git clone --shared`.

**Everything in `briefs/1k5ntzu0xe6-review-1-control-plane.md` applies** (contract, what to look at, load, output, rules) with these changes:
- `review.json`: `"round": 2`, `"scope": "full"`, your HEAD, ids `R2-n`.
- **Load every skill of that list in full, one by one** (review 1 saw only parts of six) and read all of `gates.md`.
- **Read first:** `review-1/review.json`, `fixer-1/`, and `live-local/` (a rehearsal with real databases and the real client: update, first night, way back, stores that hang).
- **What fixer 1 changed, look hardest here:** a share answers within about 10 s of its start also when a store hangs; a repeated share or a repeated upload part after a lost answer is harmless. New app versions repeat by themselves, today's app gives up after 15 s with connecting included. Attack it: can a repeat bring back text of a share that was taken back meanwhile; reveal or touch an upload of somebody else; make two shares; keep an upload alive that should be deleted; answer "Shared" when the share is not there? What does a person see who presses Share again after 11 s, after a minute, after the night? What happens when the server stops between the answer and the rest of the delete? Are background steps bounded and stopped at shutdown?
- **The take-back** needs PostgreSQL only and answers at once: check the third and fourth criteria's words against that, and what the page of the person and the administrator says.
- Rerun at least 12 of fixer 1's breaks and at least 8 of your own. To imitate a slow PC slow only your own test (`CPUQuota`), never all cores. `GOFLAGS` with `-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh` gives every test program an empty HOME.
- Don't touch the rehearsal's containers `xe6l-*` and `~/.cache/xe6l`.
