# REVIEWER brief, round 3 (scoped): teardown leftovers on the combined Sprint 12 branch (ClickUp 1k5ntztyx6q)

**Role:** REVIEWER, round 3, scoped. **Model:** Opus 5.5, effort high. Fresh, **report only**: change nothing in the worktree, commit nothing, push nothing, post nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/review-3/`.

**Why (Justin, 2026-12-13):** "combine them all into one main branch so that we just do the fix once … Run verifications for each and make sure you have separate agents working on them." So the two remaining stories now live on one branch, and each story gets its own reviewer. **You review teardown leftovers**; a separate reviewer does small admin fixes (1k5ntztyukj + 1k5ntztyukh + 1k5ntztyukp) at the same time in its own folder.

- Worktree `~/Leorna/sprint12-combined-ukj-x6q`, branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` (never pushed). Head **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`**; check HEAD first; if it differs, stop. New base: main **`9851218`** (`git rev-parse 9851218` for the full sha; it holds PR #168 dev sign-in page and PR #187 raw JSON errors).
- Your range: **`ea9234714d9ae6af37074d30faaf3f735a848320..8d014ca4c010f9cacb804ffa130bc95afc647cb5`**. `ea92347` is this story's own accepted head (reviewed clean, review-2, READY FOR THE USER 9 of 10, AC10 live = Justin's delete; old base `4a3a8fd`). Two merges: `2d2dcbf` = main `9851218` + small admin fixes `f76b40d` (**hand-resolved**: `internal/web/handler.go` 3 hunks vs #168, `internal/web/workspace_view.go` 2 hunks vs #187 `Notice`/`SSO` fields), then `8d014ca` = that + teardown leftovers `ea92347` (conflict-free). No fix commits.
- **Your focus:** (a) this story's own change survived the merges intact and still does what its plan says on the combined head; (b) the merges and conflict resolutions as they touch this story (this story merged without conflicts, but check its 16 files equal its own blobs and that nothing main or the other story changed alters the teardown paths (installer delete flow, tofu/IAM cleanup, docs)); (c) any interaction between this story and main's #168/#187 or the other story. Main's PRs were reviewed in their own PRs, and the other story's own code is reviewed by its own reviewer: report a problem there only if you see it, in `found_else`.
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md` (AC1–AC10; AC10 is `(live)`, Justin's delete, not yours). The combiner's evidence (`/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/combine-1/`: `SUMMARY.txt`, `resolution-merge*-remerge-diff.log`, `bringin/`, gate and AC logs) is a lead, not proof: prove what you rely on yourself.

## Check

1. Resolution: `git show --remerge-diff 2d2dcbf` lists only the 2 conflicted files; each resolved file is exactly both sides' edits (nothing dropped, nothing added); `8d014ca^{tree}` == `git merge-tree --write-tree 2d2dcbf ea92347`. This story's patch survived (`git diff -U0 4a3a8fd ea92347` vs this story's files in `9851218..8d014ca`, index/@@ stripped). No duplicate migration numbers.
2. Behaviour on the combined head, base `9851218` as control: every agent-run AC (AC1–AC9) of this story holds; the teardown and IAM-cleanup paths are unchanged in behaviour by main's #168/#187 and by small admin fixes (shared files, shared routes, shared templates, tofu golden test with tofu 1.12.6 really run). Read the code paths and run your own probe.
3. Gates: `make check` with Postgres really running (your own container `rev3-x6q`, random password, `_test` db, free port, removed after; `tofu` 1.12.6 on PATH; Go `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, since the other reviewer runs gates too; read `~/.claude/skills/leorna/references/gates.md` first; to keep the worktree read-only, run it in a single-branch scratch clone detached at head, as gates.md says), and this story's agent-run ACs by exact names from its plan, each log with `--- PASS: <name>`.
4. Commit identity Leorna, no AI attribution, no `.github/` or CLAUDE.md change, no server address, tenant id, token or email.

## Skills

`leorna`, `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `review-fix-cadence` (severity scale), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## Severity (Justin's scale)

P0/P1: security hole, guard bypass, false AC, wrong block breaking normal work. P2: a bug a real person could plausibly hit; anything that breaks an AC or the UI; a test that can't fail. P3: cosmetic, docs, deliberate-evasion-only. Every P0–P2 names a concrete real-use `scenario` of 5+ words.

## Write and return

1. `review-3/review.json`: `{"round": 3, "scope": "delta", "from": "ea9234714d9ae6af37074d30faaf3f735a848320", "head": "8d014ca4c010f9cacb804ffa130bc95afc647cb5", "findings": [...]}` (ids `R3-<k>`; an empty list is valid).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-combined-ukj-x6q --base $(git -C ~/Leorna/leorna-control-plane rev-parse 9851218) /home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q` (exit 2 = your file is wrong: fix it).
3. Return `verdict`, findings, `ac_status` for this story's ACs (local runs on this head; never contact any server), `found_else[]`, `skill_lessons[{skill, lesson, evidence, enforce}]` (don't edit skills or memory; empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

Never contact any server. Scratch `~/.cache/s12-cmb-r3b/`. You cannot start other agents.
