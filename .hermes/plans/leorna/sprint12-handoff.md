# Sprint 12 hand-off (Polish, 2026-12-09)

One heading per card. Newest facts first inside each heading. No server address, tenant ID, token or email in this file.

## Launcher teardown leaves IAM apps, API keys and policies behind (1k5ntztyx6q)

**2026-12-09 ~23:50Z, finisher:** READY FOR THE USER. AC1–AC9 accepted by `ac-check.sh` on head `ea9234714d9ae6af37074d30faaf3f735a848320` (control plane, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, base `4a3a8fd` = GitHub main, unmoved). Review 2 clean (P3 follow-ups in `evidence/1k5ntztyx6q/follow-ups.md`), verifier and blind auditor clean.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entry yet: it is added when Justin says "make a PR".
- **Owed to Justin: AC10 (live)**, the Delete instance of the Sprint 12 server, **last of the four jobs**, after the other three jobs' live checks. Steps: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/live/ac10-steps.md`.
- **Installer for that delete (built, not started):** `%LOCALAPPDATA%\Leorna-S12-20261209\bin-x6q\leorna-installer.exe`, version `s12-x6q-ea92347`, SHA-256 `c5b78a239428bc967e88a6fe8c1ea266e501f0dfc0fc3b4296185749340633e2` (`evidence/1k5ntztyx6q/live/installer.json`). **Never `bin\leorna-installer.exe`** (`s12-4a3a8fd`): it would delete the server and leave the three IAM applications.
- L1 (read-only live audit) was skipped by both the verifier and the auditor: a sibling resume run was waiting on the same Chrome profile. The first real audit run is step 1 of the AC10 steps.
- Merge-tree: clean against main and the three sibling branches (`feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyukj-admin-small-fixes`), no file in common; only `delivery/stories.json` will conflict once two stories add their entries.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).

## Wrong input on the admin forms opens raw JSON error pages (1k5ntztyukc, with Yan's duplicate team name 1k5ntztyn15)

**2026-12-10 ~00:57Z, finisher:** ALL ACCEPTED, live included. AC1–AC9 accepted by `ac-check.sh` on head `8bd45c6a197b2642db449d1a5cde8134c660a246` (control plane, branch `feat/1k5ntztyukc-raw-json-errors`, worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, base `4a3a8fd` = GitHub main, unmoved). Review 2 clean (P3 follow-ups in `evidence/1k5ntztyukc/follow-ups.md`); verifier and blind auditor each ran AC1–AC7 live on the Sprint 12 server (candidate `test/sprint12-live` `a556915`), all PASS, their test teams and projects deleted.

- **Nothing pushed, no PR, nothing posted to ClickUp.** No `delivery/stories.json` entry yet: both card IDs are added with the PR-number commit when Justin says "make a PR". One PR, one closing comment per card.
- **Nothing owed live.**
- Merge-tree: clean against main, `feat/1k5ntztyukn-dev-admin-signin` and `feat/1k5ntztyx6q-teardown-iam-cleanup`. One conflict with `feat/1k5ntztyukj-admin-small-fixes` in `internal/web/workspace_view.go`: add/add of one field each (this story's `Notice`, that story's `SSO`) plus the one-line template; keep both, as the combined candidate did. Whichever of the two opens its PR second brings main in first.
- Hand-over files: `~/.hermes/plans/leorna/evidence/1k5ntztyukc/handover/` (`pr-title.txt`, `pr-body.md`, `review-prompt.md`, `closing-comment.md`, `images.md`, `team-note.md`, `stop-and-show.txt`).
