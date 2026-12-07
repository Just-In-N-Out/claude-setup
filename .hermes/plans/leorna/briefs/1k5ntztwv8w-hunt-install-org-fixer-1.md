# FIXER brief, fix round 1: Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** FIXER after review round 1 of Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh agent. You fix the five P2 findings below in the hunt repo, test-first, and stop at `ready-for-next-review`. You do not review, file, push or change scope.

## Where things are

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`.
- **The hunt repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed), head `c89ee3926f5a3c5ab22ed8bf34f71d0291725b6e`, root `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`. This story has no product code: the repo holds the hunt's records (walk logs, screenshots, click counts, findings, drafts for ClickUp) and a checker. "Fixing" here means correcting those records and the checker, never Leorna itself. Justin decided nothing in the product is fixed in this story.
- **Review 1:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-1/` — `review.json` (all 13 findings), `referee.txt` (the referee's lines, verbatim), the reviewer's pictures and `mutations.log`.

## Skills to load first, in this order (say so in your first steps)

1. `leorna`
2. `engineering-best-practices`
3. `receiving-code-review` (verify each finding before fixing it; fix the valid ones test-first; push back with evidence on any that does not hold)
4. `test-driven-development`
5. `git-commit-rules`
6. `webapp-testing` / `playwright` if you need a browser to verify a finding.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## The findings to fix (the referee's list: P0–P2 only)

The full text of each is in `review-1/referee.txt`; read it there. In short:

- **R1-1 (P2)** `drafts/F-018.md:11` (`driver/walks/edge.mjs:203`): F-018 does not reproduce for a person. The quick start's new-team field has `maxlength="200"`; the driver removed it before typing 245 characters. In a real browser the name is cut to 200 and the pack is assigned with no error. Evidence: `review-1/f018-fill-245-local.png`.
- **R1-2 (P2)** `drafts/F-002.md:4`, `:10`, `:11`, `:25` (`edge.mjs:33`, `:38`, `:49`): two of F-002's cases cannot be done by a person (the 245-character workspace name, and the 245-character team name, all of step 2); "seen eight times" counts them. The other six cases reproduce.
- **R1-3 (P2)** `drafts/F-010.md:1`, `:7`, `:25`: "Running version: unknown" is an artefact of how this hunt's installer was built (not release-stamped, tag-pinned image; `internal/launcher/release_version.go`, `internal/installer/orchestrator/steps.go:194`). The title, expectation and impact present it as true for every install. The feed half is real ("not readable without an access token", no hint what to do).
- **R1-4 (P2)** `drafts/F-013.md:1`, `:4` (`findings/F-013.json:20`): the title says the progress page "shows no error" and line 4 says "no message" and a spinner; its own screenshot shows a red Error pill with the reason, and no spinner. What does reproduce: the heading and "4 of 6" never change, eight tiles, nothing says the install stopped, no retry.
- **R1-5 (P2)** `check/hunt.test.mjs:234-256`: the leak check cannot fail on the workspace handle (`tenant-` plus 12 hex characters) or a tenant id. Appending "seen on tenant-0123456789ab" to a draft leaves every check green (`review-1/mutations.log`, handle-in-draft). Nothing leaks at this head.

**P3 findings R1-6 to R1-13 are not yours:** they go on the story's follow-up list and to Justin's gate. Don't fix them, even where they sit in a file you edit. (If fixing a P2 necessarily rewrites a line a P3 names, say so in your report.)

## How to fix

1. **Verify each finding first** (`receiving-code-review`): by the code at control-plane `main` `cde98ce` in `~/Leorna/leorna-control-plane` (read only), the walk logs and pictures, and where you need it your own local server built from that commit, in an untouched browser (no attribute removed). If a finding does not hold, don't fix it: say why, with evidence.
2. **A draft may state only what a person can see and do.** For each valid draft finding, correct the finding's source record (`findings/F-0NN.json`) and re-render the draft from it with the repo's own tool, as the plan's Findings section describes; never hand-edit a rendered draft if the repo generates it. Where a whole draft no longer stands (R1-1), use the plan's own way of taking a finding out of the filing list (its status values) and keep the record of what was seen and why it is not filed; don't delete evidence. Where part stands (R1-2, R1-3, R1-4), keep the true part, fix titles, steps, counts, expectation and impact, and keep the one screenshot showing the true part. Keep Yan's item format, the fields and the owner. The count of drafts for Justin's gate may change: report the new count and the table.
3. **R1-5 is test-first:** add the failing check first (the handle pattern and a tenant-id UUID in any text that would be posted, with made-up values in the test; never copy a real handle or id from the live server into a fixture), see it red against a made-up leak, then make the leak check catch it, then the whole gate. Reserved made-up values the tests themselves use must not trip it.
4. **Gate:** `node --test 'check/*.test.mjs'` (quote the glob; the test count must be above 0). At your stop the same four AC tests still fail only because nothing is filed (AC1, AC2, AC3, AC5); everything else passes, including the self-test and the pre-filing check. Save your gate log in your evidence folder.
5. **Re-check the report pages** (`report/findings.md` and the two HTML pages) after your changes: they must match the findings.
6. **Privacy:** every image and text you touch stays free of the server address, URL bar, tenant id, workspace handle, tokens and emails. Open any image you change.
7. **Commits:** one commit per finding in the hunt repo, message `fix(1k5ntztwv8w): R1-<k> …`, plain `git commit`, no author override, no AI attribution lines. Don't rewrite history, don't rebase, no remote, no push.

## Rules

- Your evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/fixer-1/`. Write nothing into `review-1/`, `builder/`, `planner/` or `live/`.
- Scratch: your own new folder `~/.cache/1k5n-f1/` (short paths; Chrome profiles, Go temp and built binaries there, never on `/tmp`). Name any container `fix1-…` and remove only your own. Remove your scratch by its literal absolute path when done.
- **The hunt's live server:** you should not need it. If you do, its address is only in `evidence/1k5ntztwv8w/live/server-address.txt`: never print or record it; read pages only; create, change and delete nothing; never open, start or drive the installer. Never contact the shared team DEV server or anyone else's server.
- ClickUp is read-only for you. Nothing is filed. Change nothing in `~/Leorna/leorna-control-plane` or `~/Leorna/leorna-client`.
- Go: `~/.local/leorna-toolchain/go1.27.4/bin/go`. Headless Chrome on this desktop: `--disable-software-rasterizer` and `env -u DISPLAY -u WAYLAND_DISPLAY`.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`.
- Long waits: repeated foreground polls under 3 minutes. You cannot start other agents.
- Anything else you find wrong goes in `found_else` (one line each with evidence and severity), not into a fix.
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]`, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Acceptance criteria (unchanged; for your `ac_status` awareness)

AC1 walks cover every in-scope screen and every finding is filed with its Workflow; AC2 rotation walk of Content & packs done and filed; AC3 baseline click counts in a comment on the card; AC4 (live) demo; AC5 the fifth criterion recorded; AC6 (proposed) (live) the server deleted. Your fixes must not make any of them harder to meet: coverage, click counts and the rotation walk stay as they are.

## Report back (plain words)

`{status: ready-for-next-review | stopped, stop_reason, head, per_finding: [{id, verdict: fixed | rejected, how_verified, test, commit, evidence}], drafts_for_gate_count, drafts_changed[], gate: {result, log}, p3_lines_touched[], found_else[], defect_loop_skills[], skill_lessons[]}`. Never include the server address.
