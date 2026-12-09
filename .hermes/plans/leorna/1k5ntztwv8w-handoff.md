# Hand-off: Hunt: Install, first-run & Org (1k5ntztwv8w)

**State 2026-12-07 (finisher):** READY FOR THE USER. AC1, AC2, AC3, AC5 accepted on the hunt repo head; AC4 (demo) and AC6 (server delete: instance deleted by Justin 2026-12-07, console leftovers and his "server deleted" still owed) are owed by Justin. Nothing was pushed, nothing fixed, no PR in this story.

## Where things stand

- **Hunt repo** (local only, no remote, never pushed): `~/Leorna/1k5ntztwv8w-hunt`, head `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`, root `6faa04e`. Accepted by `ac-check.sh` (`evidence/1k5ntztwv8w/ac-check-2.txt`: READY FOR THE USER, review-3 clean). Do not commit to it. Its history holds four early Workspace screenshots with the hunt server's workspace handle readable (R1-13): keep the repo local.
- **The hunt's instance was deleted by Justin on 2026-12-07.** Project Justin-Test, fr-par, installed 2026-12-07 from main `cde98ce`. The finisher started the installer at 22:54:36Z and clicked nothing; Justin went through it himself and clicked Delete instance (installer log: project selected 22:55:35Z, deploy key reused, "All Leorna resources deleted" 22:55:59Z, then he closed the window and the installer shut down). The coordinator reports the server's address no longer resolves. **Still to check by Justin in the Scaleway console:** the leftovers on the teardown list (MongoDB `leorna-mongo`, ClickHouse `leorna-clickhouse`, the IAM applications); he has not yet said "server deleted". The address file `evidence/1k5ntztwv8w/live/server-address.txt` stays until then.
- **Installer:** closed (not running). Exe and start scripts: `~/.cache/1k5n-b/` (`win`, `x`); Windows folder `%LOCALAPPDATA%\Leorna-Hunt-20261207\` (holds its saved state and its own browser profile with the Scaleway session; delete it when the teardown is done, Justin's call).
- **Filed in ClickUp:** 29 tasks (16 bugs, 13 ideas). Install, first-run & Org 20 (12 bugs, 8 ideas) assigned to Justin; Content & packs 9 (4 bugs, 5 ideas) assigned to Zayd. Not refiled: 4 of Yan's and 2 of Zayd's items; 1 dropped by review. Ids: `findings/F-*.json` and `evidence/1k5ntztwv8w/filer/handback.md`. Baseline click comment on the card (comment `1800650000057858`).

## What Justin owes

1. **Finish the delete (AC6):** Delete instance is done (step 1). Check the leftovers in the teardown list (`~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md`, "Teardown list", steps 2–11; MongoDB, ClickHouse and the IAM applications are the ones to check by hand). Then say **"server deleted"**; the main session saves `live/teardown.json` and deletes `live/server-address.txt`.
2. **The demo (AC4)** at a sprint review (next expected 2026-12-11), from `~/Leorna/1k5ntztwv8w-hunt/demo/demo-sheet.md`; then say "demo done".
3. **"post"** for the closing comment: `evidence/1k5ntztwv8w/handover/closing-comment.md` with the four images in `handover/images.md`. Update its AC4 and AC6 lines first if the demo or the console check has happened.
4. Optional, his call (open items, not blocking): see "Open for Justin" below.

## Open for Justin (from `evidence/1k5ntztwv8w/follow-ups.md`; nothing added there)

- Cosmetic points in filed items, each an edit in ClickUp that needs his OK: bare dotted names auto-linked in 3 descriptions (1k5ntztyumc, 1k5ntztyumj, 1k5ntztyumn; R3-1); in all 13 idea tasks the where/evidence lines sit indented under the last numbered step (R3-2); 4 Content & packs items with no Related line to Zayd's neighbours 1k5ntztyuh8 / 1k5ntztyuha (F-027, F-030, F-031, F-032; R3-3).
- The rotation walk took 24 minutes, not the plan's hour (R1-11): accept, or ask for more.
- The checker's blind spots (test strength only; today's data is right): fields typed, pages and addresses typed in the baseline are compared with nothing (R1-10); Component, Environment and a single assignee are not checked exactly (R3-4); the leak check misses a few forms no file uses (R2-6, R2-7); the edge walk moved by typed addresses and removed maxlength in places (R1-12).
- Other P3 wording points in drafts already filed: R2-1 … R2-5, R2-8, R3-5 (filing log has no sizes).

## Where everything is

- Approved plan (amended once): `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`; working copy `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md`.
- Evidence: `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/` (`verifier/`, `auditor/`, `review-1..3/`, `builder/`, `fixer-1/`, `filer/`, `handover/`, `follow-ups.md`, `justin-j1.json`, `justin-ac1.json`, `live/`).
- Install record: `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md` (the repo's `install/record.md` differs in one row: row 10 there says F-018 was dropped by review; the sheet still has the older wording).
- Briefs: `~/.hermes/plans/leorna/briefs/1k5ntztwv8w-hunt-install-org-*.md`.
- Follow-on card: Sprint 12 "Polish" `1k5ntztwv91` picks improvements from these findings and re-measures the clicks.

- **Rerunning a hunt walk without writing to the hunt repo (2026-12-09, 1k5ntztyukj builder):** copy `driver/` to scratch and set both `HUNT_ROOT` and `HUNT_SCRATCH`: `lib.mjs` writes `walks/` and `clicks/` into the folder above its own file and reads ports from `HUNT_SCRATCH/run/i.port`. Example: `~/.hermes/plans/leorna/evidence/1k5ntztyukj/builder/tools/s12.mjs` (T3 after-count).
