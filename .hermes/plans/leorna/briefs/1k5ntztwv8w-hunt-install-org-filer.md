# FILER brief (pipeline step 4): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** FILER for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh agent. You do the plan's tasks **F1** and **F2** and stop. Justin gave the gate answer on 2026-12-07: file. This is the one moment in this story where an agent writes to ClickUp, and only what is listed here.

## Where things are

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`. Yours: "ClickUp: where findings go, and the format" (lists, task types, field and option ids, owners, "How a task is created"), "Findings: where they are written first" (status values, `report/render.mjs`), "Nothing is fixed in this story" (`fixes.json`, `pr-search.json`), tasks F1 and F2, "Evidence and images", "Gates".
- **The hunt repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed), head `c347d3740665828ab5cb94b9ac64680966d702a1`, root `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`. Check the head before you start; if it differs, stop and say so.
- **Justin's answer:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/justin-j1.json`: file all 31 drafts; no drops; no reworded titles; five wording corrections (below).
- **Reviews:** `evidence/1k5ntztwv8w/review-2/review.json` (clean; its P3 lines R2-1 to R2-8) and `evidence/1k5ntztwv8w/follow-ups.md`.

## Skills to load first, in this order (say so in your first steps)

1. `leorna`
2. `engineering-best-practices`
3. `receiving-code-review` (for the five wording corrections: verify each before changing it)
4. `git-commit-rules`
5. Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` (a Hermes skill: open it with Read).

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## Step 0: the five wording corrections, before anything is filed

Justin asked for the items in "a good format and solid and simple format". Apply exactly these five, each in the finding's source record (`findings/F-0NN.json`), then re-render with `report/render.mjs`; never hand-edit a rendered draft. Verify each first against the code at control-plane `main` `cde98ce` (`~/Leorna/leorna-control-plane`, read only), the walk logs and the pictures; if one does not hold, leave the draft as it is and say why.

1. **F-019 (R2-1):** step 1 says "leave Client ID empty and save", which the browser itself stops ("Please fill out this field"). The quoted server message is reached by a person only with a Client ID made of spaces: reword step 1 to that. Keep the idea and its one image.
2. **F-012 (R2-2):** it says the launcher README describes "Connect scaleway". That text is on the console's `/admin/cloud` connect page, not in `cmd/launcher/README.md`. Correct the quote; the point (the README describes a flow the installer does not show) stays.
3. **F-027 (R2-3):** remove or correct "The same happens to Backend starter pack and Leorna starter pack (two rows each)": those two have two rows on a fresh server for a different reason.
4. **F-002 (R2-4):** under "Related but distinct", name Yan's `1k5ntztyn1a` and say how the Change-history case here differs (hers is about reading and filtering history; this is the raw JSON 400 page the name filter opens).
5. **F-016 (R2-8):** the "Coming soon" label overlaps Microsoft Azure too. Say so in the text; change the title only if the picture attached shows all three (open it), and if you change it, keep it one line.

Change nothing else in any draft: no new findings, no other rewording, no title changes beyond point 5. Keep every description short and plain, in Yan's headings in the plan's order. Commit: `fix(1k5ntztwv8w): gate J1 wording corrections (R2-1, R2-2, R2-3, R2-4, R2-8)`. Run the gate (below) before filing: the same four AC tests fail only because nothing is filed; everything else passes.

## F1. File (the plan's steps a–f)

- (a) `justin-j1.json` has no drops and no reworded titles; step 0 is its only change.
- (b) Read both ClickUp lists again (Bugs `901423340470`, Improvement Ideas `901423340471`) right before filing and mark any new duplicate as the plan says (status `duplicate`, `duplicate_of`); a new duplicate is not filed. Never refile Yan's `1k5ntztyn15`, `1k5ntztyn18`, `1k5ntztyn19`, `1k5ntztyn1a`.
- (c) Create **one task per remaining draft** exactly as "How a task is created" says: `list_id`, `name` (the draft's title), `task_type` ("Bug" in Bugs, "User Story" in Improvement Ideas), `markdown_description` (the rendered draft's text), `assignees` (Justin `240157212` for Install, first-run & Org; Zayd `252118377` for Content & packs), `custom_fields` for Workflow, Component and Environment with the option ids in the plan. One call per finding. Then its **one** image: open and look at each image yourself immediately before uploading it (tall ones in bands of at most 1,300 px): no server address, URL bar, tenant id, workspace handle (`tenant-` plus 12 hex), token, email or approval code. Attachments can never be deleted, so an image you are not sure of is not uploaded: stop on that finding and report it. Read the text you are about to send for the same things.
- Go one finding at a time and record its `clickup_id` in its finding file straight after the create call succeeds, before the next one, so a stop midway never leads to a second copy. Before each create, check the list for a task with the same name (a retry after an error must not file twice). If a call fails, read the list back before retrying.
- (d) Post `clicks/comment.md` as **one** comment on card `1k5ntztwv8w`. Check first that the card has no such comment already.
- (e) Read everything back into `receipts/filer/` as the plan names the files (`task-<id>.json` for every filed or duplicate id with `custom_fields` and `attachments`, `lists-after-filing.json`, `card-comments.json`). ClickUp read-backs go only under `receipts/`: the leak check skips that folder and would fail on ClickUp's own option ids anywhere else (review 2, R2-7).
- (f) Set each finding's `status` and `clickup_id`, re-render, commit.
- **Nothing else in ClickUp is touched:** no status, priority, severity, sprint, checkbox or due-date change on any task or on the card; no other comment; nothing deleted or edited after creation except to complete the task you just created (its fields or its one image). If something you created is wrong, don't delete it: report it.

## F2. The no-fix record

`fixes.json` and `receipts/filer/pr-search.json` as "Nothing is fixed in this story" says. Commit. Proof: all four criterion tests pass.

## Gate, on your final head

`node --test 'check/*.test.mjs'` (quote the glob; test count above 0): every test passes, the four AC tests included. Also `gitleaks dir` on the repo, `git status --porcelain` empty, no remote, commit authors Justin's Leorna identity (plain `git commit`, no author override, no AI attribution lines, no `Co-Authored-By`). Save the gate log in your evidence folder. Don't rewrite history, don't rebase, don't push.

## Rules

- Your evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/filer/`. Write nothing into `review-*/`, `fixer-1/`, `builder/`, `planner/` or `live/`.
- You do not need any server: never contact the hunt's live server, the shared team DEV server or anyone else's server; never open, start or drive the installer. Never print or record a server address.
- Change nothing in `~/Leorna/leorna-control-plane` or `~/Leorna/leorna-client`. Nothing in the product is fixed.
- Scratch, if you need any: your own new folder `~/.cache/1k5n-fl/`; remove it by its literal absolute path when done.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`.
- You cannot start other agents. Anything else you find wrong goes in `found_else`, not into a change.
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]`, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Acceptance criteria (your work is what makes AC1, AC2, AC3 and AC5 provable)

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment. Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with its comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment` (none fixed, Justin's decision).
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's.

## Report back (plain words)

`{status: filed | stopped, stop_reason, head, wording_fixes: [{id, verdict: applied | rejected, why}], filed: [{finding, clickup_id, list, kind, owner, title}], not_filed: [{finding, why}], new_duplicates[], card_comment: {posted, id}, clickup_writes_total, anything_created_wrongly[], gate: {result, log}, found_else[], defect_loop_skills[], skill_lessons[]}`. Give ClickUp task ids, not addresses of any server.
