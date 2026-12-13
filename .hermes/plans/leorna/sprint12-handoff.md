# Sprint 12 hand-off (Polish, 2026-12-09)

One heading per card. Newest facts first inside each heading. No server address, tenant ID, token or email in this file.

## Bug: an installed server signs every visitor in as Dev Admin, so sign-out and company sign-in do nothing (1k5ntztyukn)

**2026-12-12 ~23:06Z, PR update finisher:** pushed `2c5e68997b3922d41b613ee9f4f2755b30da8273` (8034e88 + main `d54d2a9`, review 4 clean, ac-check-3 ALL ACCEPTED, live on the Sprint 12 server) to PR #168 as Justin-Leorna (HTTPS gh fallback; fast-forward from 8034e88); HEAD = origin ref = GitHub branch. PR body refreshed (before/after copies in `evidence/1k5ntztyukn/pr/`). CI run 49036358793 success (Go quality gates 15m38s), API compatibility success; PR OPEN, mergeStateStatus CLEAN, the only open PR. Not merged; main not pushed; nothing posted to ClickUp (move card to complete only after Justin merges). Next: Justin merges.

**2026-12-10 ~19:50Z, PR finisher:** PR **#168** open (https://github.com/LeornaAI/leorna-control-plane/pull/168), as Justin-Leorna, on Justin's "make a pr for the first one". Head `8034e8813817d1e2e3de62b782afc83fb1eec0c5`: `bde2294` (story `3156a5b` + main `804389d`, review 2 clean) + the `delivery/stories.json` record commit (PR 168). PR gates on `bde2294` all EXIT=0 (`evidence/1k5ntztyukn/pr/gates-bde2294/`). Not merged; nothing posted to ClickUp (post after merge). Closing comment has #168 and the URL; merge facts are still placeholders. Next: fresh verifier and blind auditor on the PR head.

**2026-12-10 ~01:00Z, finisher:** ALL ACCEPTED, live included. AC1–AC5 accepted by `ac-check.sh` on head `3156a5ba352537148bf757a92fcab29c55f8502a` (control plane, branch `feat/1k5ntztyukn-dev-admin-signin`, worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, base `4a3a8fd` = GitHub main, unmoved at 00:57Z). Review 1 clean (P3 follow-ups in `evidence/1k5ntztyukn/follow-ups.md`); verifier and blind auditor each ran AC1–AC5 live on the Sprint 12 server (candidate `test/sprint12-live` `a556915`), all PASS; each removed the placeholder company sign-in it saved for AC4.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entry yet: it is added with the PR-number commit when Justin says "make a PR".
- **Nothing owed live.**
- **Product call to flag (PR and team note say so):** every dev-mode server, the shared DEV server included, now shows a sign-in page with one "Sign in as Dev Admin (demo)" button instead of signing in silently; the server is still open to anyone with the address. A customer install mode with a real first admin is a follow-up card for Justin to create. Dev mode's code owner is jdiallo-leorna. `/dev/login`'s own return-address check and `/client/login` are unchanged on purpose (PR Assumptions).
- Merge-tree: clean against main, `feat/1k5ntztyukc-raw-json-errors` and `feat/1k5ntztyx6q-teardown-iam-cleanup`. One conflict with `feat/1k5ntztyukj-admin-small-fixes` in `internal/web/handler.go`: add/add of one field each in `adminPageData` and its literal (this story's `DemoInstall`, that story's `SSO`); keep both, as the combined candidate did. Whichever of the two opens its PR second brings main in first.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyukn/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).

## Launcher teardown leaves IAM apps, API keys and policies behind (1k5ntztyx6q)

**2026-12-09 ~23:50Z, finisher:** READY FOR THE USER. AC1–AC9 accepted by `ac-check.sh` on head `ea9234714d9ae6af37074d30faaf3f735a848320` (control plane, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, base `4a3a8fd` = GitHub main, unmoved). Review 2 clean (P3 follow-ups in `evidence/1k5ntztyx6q/follow-ups.md`), verifier and blind auditor clean.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entry yet: it is added when Justin says "make a PR".
- **Owed to Justin: AC10 (live)**, the Delete instance of the Sprint 12 server, **last of the four jobs**, after the other three jobs' live checks. Steps: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/live/ac10-steps.md`.
- **Installer for that delete (built, not started):** `%LOCALAPPDATA%\Leorna-S12-20261209\bin-x6q\leorna-installer.exe`, version `s12-x6q-ea92347`, SHA-256 `c5b78a239428bc967e88a6fe8c1ea266e501f0dfc0fc3b4296185749340633e2` (`evidence/1k5ntztyx6q/live/installer.json`). **Never `bin\leorna-installer.exe`** (`s12-4a3a8fd`): it would delete the server and leave the three IAM applications.
- L1 (read-only live audit) was skipped by both the verifier and the auditor: a sibling resume run was waiting on the same Chrome profile. The first real audit run is step 1 of the AC10 steps.
- Merge-tree: clean against main and the three sibling branches (`feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyukj-admin-small-fixes`), no file in common; only `delivery/stories.json` will conflict once two stories add their entries.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).

## Wrong input on the admin forms opens raw JSON error pages (1k5ntztyukc, with Yan's duplicate team name 1k5ntztyn15)

**2026-12-13 ~01:00Z, PR finisher:** PR **#187** open, https://github.com/LeornaAI/leorna-control-plane/pull/187 (as Justin-Leorna). Head `5df61ec` = `f69a1ab` (story + main `85adf08` merged in) + the `delivery/stories.json` record for both cards. PR gates on `f69a1ab` all EXIT=0 (`evidence/1k5ntztyukc/pr/`); CI run 49047317273 on `5df61ec` success; mergeStateStatus CLEAN. Not merged; nothing posted. Closing comment has the PR number and URL; merge facts stay placeholders. The "Nothing pushed, no PR" bullet below is superseded.

**2026-12-10 ~00:57Z, finisher:** ALL ACCEPTED, live included. AC1–AC9 accepted by `ac-check.sh` on head `8bd45c6a197b2642db449d1a5cde8134c660a246` (control plane, branch `feat/1k5ntztyukc-raw-json-errors`, worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, base `4a3a8fd` = GitHub main, unmoved). Review 2 clean (P3 follow-ups in `evidence/1k5ntztyukc/follow-ups.md`); verifier and blind auditor each ran AC1–AC7 live on the Sprint 12 server (candidate `test/sprint12-live` `a556915`), all PASS, their test teams and projects deleted.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entry yet: both card IDs are added with the PR-number commit when Justin says "make a PR". One PR, one closing comment per card.
- **Nothing owed live.**
- Merge-tree: clean against main, `feat/1k5ntztyukn-dev-admin-signin` and `feat/1k5ntztyx6q-teardown-iam-cleanup`. One conflict with `feat/1k5ntztyukj-admin-small-fixes` in `internal/web/workspace_view.go`: add/add of one field each (this story's `Notice`, that story's `SSO`) plus the one-line template; keep both, as the combined candidate did. Whichever of the two opens its PR second brings main in first.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyukc/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).

## Small admin fixes: company sign-in link, setup count, workspace rename history (1k5ntztyukj, with 1k5ntztyukh and 1k5ntztyukp)

**2026-12-10 ~01:01Z, finisher:** ALL ACCEPTED, live included. AC1–AC8 accepted by `ac-check.sh` on head `f76b40d2d8f04125cb881479724086f0b9de7b1e` (control plane, branch `feat/1k5ntztyukj-admin-small-fixes`, worktree `~/Leorna/1k5ntztyukj-admin-small-fixes`, base `4a3a8fd` = GitHub main, unmoved at 00:59Z). Review 1 clean (P3 follow-ups in `evidence/1k5ntztyukj/follow-ups.md`); verifier and blind auditor each ran L1–L5 live on the Sprint 12 server (candidate `test/sprint12-live` `a556915`), all PASS; the workspace was renamed back.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entries yet: one per card (three) with the PR-number commit when Justin says "make a PR". One PR, one closing comment per card, plus the T3 line for the Polish card (Install, first-run & Org).
- **Nothing owed live.** AC4's live picture can't tell head from base (the redeploy kept data); the fresh local copies prove it.
- Behaviour change for the team: auto-setup now finishes when an administrator signs in; opening the setup page changes nothing and no longer refreshes itself.
- Merge-tree: clean against main and `feat/1k5ntztyx6q-teardown-iam-cleanup`. Conflicts: `feat/1k5ntztyukn-dev-admin-signin` in `internal/web/handler.go` (add/add of one field each: `SSO` here, `DemoInstall` there, struct and literal); `feat/1k5ntztyukc-raw-json-errors` in `internal/web/workspace_view.go` (add/add of one field each, `SSO`/`Notice`, plus the one-line template both edit: take that branch's template and add this branch's Company sign-in tile). Both resolved that way in the combined candidate. Dev Admin sign-in adds no new session-issuing route, so no extra `autoSetupAtSignIn` call is needed.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyukj/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).
