# Batch 4: where it stands (2026-12-15, for the next session)

- **PR #196** open (https://github.com/LeornaAI/leorna-control-plane/pull/196), head `385c5e4` = `1c08603` + merge of main `9ba99f3` (`d7e1e3f`, conflict-free, 28 files from #193/#194/#195, none shared) + record commit `385c5e4`. Not merged. Finisher report: `evidence/sprint12-batch4/pr/SUMMARY.txt`, hand-over files `evidence/sprint12-batch4/handover/` (7 ClickUp drafts with placeholders `@@MERGE7@@`, `@@MERGEDATE@@`, `@@MERGE_CI@@`).
- **CI red** only on `TestGoldenHCLPassesTofuValidate`: Scaleway OpenTofu provider v2.95.0 (2026-12-15 09:53Z) removed `endpoint_ip`/`endpoint_port`; golden HCL pins `~> 2.0`. Main fails the same way. Attribution: `evidence/sprint12-batch4/pr/tofu-provider-attribution.log` (2.94.1 valid, 2.95.0 not).
- **Justin (2026-12-15): "Yes, make the fix PR"**: a separate small PR from main (own branch, own job; ask Justin for a ClickUp card id or whether none is needed; Mini pipeline is the likely fit): pin the provider and/or stop reading the two removed fields; review, checks, open PR, never merge.
- **After the fix merges into main:** bring main into #196 again, then per story (7): a scoped delta review of everything since the accepted heads (`d7e1e3f`, `385c5e4`, the new merge), a verifier and a blind auditor on the final PR head (memory `leorna-no-reverify-while-main-moves`: main brought real code, so full recheck by default), `ac-check.sh` per story. Accepted heads so far: umj at `1c08603` (verifier-2, auditor-2, review-3); the other six at `8064abe` plus `receipt-1c08603/`.
- **Live checks: both passed 2026-12-15**, driven from a second browser with Justin's permission (click and sign in, never delete): umy AC7 `evidence/1k5ntztyumy/live/ac7.json` + `justin-ac7.json` (DEV mark confirmed by Justin); umj AC6 `evidence/1k5ntztyumj/live/ac6.json` (no bubble, "did not finish … Finishing it now", databases reused, directory key reused).
- **Justin owes:** delete the test install in Scaleway project **Default** (start `start-installer-b4-umj.ps1` → Access Leorna → Scaleway → Default → Delete instance; close the open installer window first). Agents never delete.
- **On merge of #196:** seven cards → complete; post the seven ClickUp comments with images (fill the placeholders).
- **Still open from before:** public-releases card question (`decisions/update-feed-token.md`); batch follow-up candidates in `evidence/sprint12-batch4/follow-ups.md` (stuck "Starting installation…", blank picker after renewal, internal/web Chrome cleanup flake); Sprint 11 hunt items, closing-comment "post"s, Teardown AC10 live, client 1 h sign-out card.

## Update 2026-12-15 evening
- Fix PR #197 (1k5ntztzwnx) merged 20:59Z (merge 4c87d4e), main CI green; card complete, evidence comment + 4 pictures posted.
- #196 now at c12e200 (main 4c87d4e merged in; stories.json resolved, proof `evidence/sprint12-batch4/pr-2/merge-proof.log`); CI green; mergeStateStatus CLEAN; 31 AC tests pass on c12e200.
- Justin chose "Merge as is": no further per-story recheck. #196 is ready for his merge.
- On merge: seven cards → complete; post the seven ClickUp comments (`evidence/sprint12-batch4/handover/<id>-comment.md`, fill `@@MERGE7@@`, `@@MERGEDATE@@`, `@@MERGE_CI@@`; head now c12e200) with their pictures.
- PR body nit (found by finisher): Summary says "two internal/web test files"; the branch changes four.
- Justin still owes: delete the test install in Scaleway project Default.

## Done 2026-12-15 22:14Z
- Justin merged #196 (6c18d71); main CI green (run 49660840860). Seven cards complete, comments + 20 pictures posted (`handover/<id>-comment-posted.md`).
- Open: Justin deletes the test install in Scaleway project Default. umy/umc (Improvement Ideas list) show complete without date_closed: check if the board treats that list's "complete" as closed.
