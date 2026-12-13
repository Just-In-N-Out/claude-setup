# REVIEWER brief, round 2 (scoped): small admin fixes on the combined Sprint 12 branch (ClickUp 1k5ntztyukj, with 1k5ntztyukh and 1k5ntztyukp)

**Role:** REVIEWER, round 2, scoped. **Model:** Opus 5.5, effort high. Fresh, **report only**: change nothing in the worktree, commit nothing, push nothing, post nothing. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj/review-2/`.

**Why (Justin, 2026-12-13):** "combine them all into one main branch so that we just do the fix once … Run verifications for each and make sure you have separate agents working on them." So the two remaining stories now live on one branch, and each story gets its own reviewer. **You review small admin fixes**; a separate reviewer does teardown leftovers (1k5ntztyx6q) at the same time in its own folder.

- Worktree `~/Leorna/sprint12-combined-ukj-x6q`, branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` (never pushed). Head **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`**; check HEAD first; if it differs, stop. New base: main **`9851218`** (`git rev-parse 9851218` for the full sha; it holds PR #168 dev sign-in page and PR #187 raw JSON errors).
- Your range: **`f76b40d2d8f04125cb881479724086f0b9de7b1e..8d014ca4c010f9cacb804ffa130bc95afc647cb5`**. `f76b40d` is this story's own accepted head (reviewed clean, review-1, ALL ACCEPTED 8 of 8; old base `4a3a8fd`). Two merges: `2d2dcbf` = main `9851218` + small admin fixes `f76b40d` (**hand-resolved**: `internal/web/handler.go` 3 hunks vs #168, `internal/web/workspace_view.go` 2 hunks vs #187 `Notice`/`SSO` fields), then `8d014ca` = that + teardown leftovers `ea92347` (conflict-free). No fix commits.
- **Your focus:** (a) this story's own change survived the merges intact and still does what its plan says on the combined head; (b) the merges and conflict resolutions as they touch this story (both hand-resolved files are this story's: the admin home keeps main's DemoInstall and this story's SSO; the link row keeps main's Visibility overview link and this story's Company sign-in link; Workspace keeps main's Notice and inline rename error and this story's Company sign-in tile); (c) any interaction between this story and main's #168/#187 or the other story. Main's PRs were reviewed in their own PRs, and the other story's own code is reviewed by its own reviewer: report a problem there only if you see it, in `found_else`.
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj/plan-approved.md` (AC1–AC8, all agent-run). The combiner's evidence (`/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/combine-1/`: `SUMMARY.txt`, `resolution-merge*-remerge-diff.log`, `bringin/`, gate and AC logs) is a lead, not proof: prove what you rely on yourself.

## Check

1. Resolution: `git show --remerge-diff 2d2dcbf` lists only the 2 conflicted files; each resolved file is exactly both sides' edits (nothing dropped, nothing added); `8d014ca^{tree}` == `git merge-tree --write-tree 2d2dcbf ea92347`. This story's patch survived (`git diff -U0 4a3a8fd f76b40d` vs this story's files in `9851218..8d014ca`, index/@@ stripped). No duplicate migration numbers.
2. Behaviour on the combined head, base `9851218` as control: every AC of this story holds (including AC8's click/typing count walk: the combiner ran it locally, `combine-1/A-ac8*`); main's #168 sign-in page and #187 inline errors on Workspace still work beside this story's additions (the `Visibility overview` link on the admin home has no test: check it by hand); sign-out now lands on `/login?signed_out=1` (#168): check nothing in this story's flows assumes the old landing. Read the code paths and run your own probe.
3. Gates: `make check` with Postgres really running (your own container `rev2-ukj`, random password, `_test` db, free port, removed after; `tofu` 1.12.6 on PATH; Go `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`; heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, since the other reviewer runs gates too; read `~/.claude/skills/leorna/references/gates.md` first; to keep the worktree read-only, run it in a single-branch scratch clone detached at head, as gates.md says), and this story's agent-run ACs by exact names from its plan, each log with `--- PASS: <name>`.
4. Commit identity Leorna, no AI attribution, no `.github/` or CLAUDE.md change, no server address, tenant id, token or email.

## Skills

`leorna`, `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `review-fix-cadence` (severity scale), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## Severity (Justin's scale)

P0/P1: security hole, guard bypass, false AC, wrong block breaking normal work. P2: a bug a real person could plausibly hit; anything that breaks an AC or the UI; a test that can't fail. P3: cosmetic, docs, deliberate-evasion-only. Every P0–P2 names a concrete real-use `scenario` of 5+ words.

## Write and return

1. `review-2/review.json`: `{"round": 2, "scope": "delta", "from": "f76b40d2d8f04125cb881479724086f0b9de7b1e", "head": "8d014ca4c010f9cacb804ffa130bc95afc647cb5", "findings": [...]}` (ids `R2-<k>`; an empty list is valid).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-combined-ukj-x6q --base $(git -C ~/Leorna/leorna-control-plane rev-parse 9851218) /home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj` (exit 2 = your file is wrong: fix it).
3. Return `verdict`, findings, `ac_status` for this story's ACs (local runs on this head; never contact any server), `found_else[]`, `skill_lessons[{skill, lesson, evidence, enforce}]` (don't edit skills or memory; empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`

Never contact any server. Scratch `~/.cache/s12-cmb-r2a/`. You cannot start other agents.
