# REVIEWER brief, round 3 (delta): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** REVIEWER, round 3, for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full, so from round 3 a review covers only the commits since the last review and what they touch. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build, the earlier reviews' work or the filing. **Report only:** change no file in the hunt repo, commit nothing, fix nothing, and write nothing in ClickUp (read-only there). You write only into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-3/`.

## What you review

- **Approved plan (read first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`. For this round: "ClickUp: where findings go, and the format", "Findings: where they are written first", "Nothing is fixed in this story", tasks F1 and F2, "Gates".
- **The hunt repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed). No product code: it holds a bug hunt's records and a checker.
- **Range (delta):** `from` = `c347d3740665828ab5cb94b9ac64680966d702a1` (the head review 2 found clean), `head` = `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`. Four commits by the filer: `8051428` (five wording corrections Justin's gate answer asked for), `c9bb14a` (F-026 and F-035 marked duplicates of Zayd's items filed the same day), `8b68aa9` (29 findings filed in ClickUp, the baseline comment posted, read-backs), `f642894` (the no-fix record and its pull-request search). Check `git -C <repo> rev-parse HEAD` equals that head; if not, stop and say so. Story base (for the referee): root `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`.
- **Justin's gate answer:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/justin-j1.json` (file all; no drops; the five wording corrections).
- **Earlier rounds:** `review-1/review.json`, `fixer-1/handback.md`, `review-2/review.json` (clean; R2-1 to R2-8 were P3), `follow-ups.md`. Anything outside the four commits and what they touch that you notice is P3.
- The filer's own evidence is in `evidence/1k5ntztwv8w/filer/` (gate log). Form your own view from the repo and ClickUp first.

## Skills to load first, in this order (say so in your first steps)

1. `leorna`
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice` (you are the fresh reviewer: skip the "independent reviewer subagent" and auto-fix steps)
4. `review-fix-cadence` for the severity scale.
5. Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` (a Hermes skill: open it with Read).

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records").

## What to check

1. **The five wording corrections (`8051428`):** each is true against the code at control-plane `main` `cde98ce` (`~/Leorna/leorna-control-plane`, read only), the walk logs and the pictures; nothing else in any draft changed; finding records, rendered drafts and report pages agree (re-render with `report/render.mjs` in a scratch copy and compare). F-016's title changed: its attached picture must show all three names overlapped.
2. **The two new duplicates (`c9bb14a`):** read Zayd's `1k5ntztyugv` and `1k5ntztyuh7` in ClickUp and say whether F-026 and F-035 really are the same defect as each. A finding wrongly marked duplicate is a real bug left unfiled; a wrongly filed one is a duplicate in the team's list.
3. **What is in ClickUp now, read by you** (read-only: `clickup_get_task` with `custom_fields`, `attachments`, `description`; `clickup_filter_tasks` on both lists; `clickup_get_task_comments` on the card). For every one of the 29 filed findings: it exists once, in the right list (Bugs `901423340470` / Improvement Ideas `901423340471`), with the right task type, name equal to the draft's title, description equal to the rendered draft in substance, the right single owner (Justin `240157212` for Install, first-run & Org; Zayd `252118377` for Content & packs), Workflow, Component and Environment set to the plan's option ids, and exactly one image attachment. No name appears twice in either list. None of Yan's four items (`1k5ntztyn15`, `1k5ntztyn18`, `1k5ntztyn19`, `1k5ntztyn1a`) was refiled. The card `1k5ntztwv8w` has exactly one baseline comment whose text equals `clicks/comment.md`. Nothing else was changed: no status, priority, sprint or checkbox on the card or any task (statuses left at the lists' defaults, "reported" / "submitted").
4. **Nothing private reached ClickUp:** read each filed description for a server address, tenant id, workspace handle (`tenant-` plus 12 hex), token, email or approval code, and open each uploaded image (download it, or open the local file after proving by title and byte size from the attachment metadata that it is the same file; tall ones in bands of at most 1,300 px). This is the first time anything left the machine, so be thorough.
5. **Known from the filer, for you to assess and rate, not prejudged:** ClickUp turned bare dotted names in three descriptions into web links (`README.md` and `packaging.md` in `1k5ntztyumc`, `domains.Select` in `1k5ntztyumj`, `leorna.example.com` in `1k5ntztyumn`); idea drafts render the lines after the last numbered step indented as part of that step; F-027, F-030, F-031 and F-032 sit beside Zayd's `1k5ntztyuh8` / `1k5ntztyuha` without a "Related" line. Say what a reader of each task actually sees and whether any of it misleads.
6. **Receipts and the repo (`8b68aa9`, `f642894`):** `receipts/filer/` holds what the plan names and matches what you read from ClickUp; no email, address or server id in any committed file (the leak check skips `receipts/`, so read that folder yourself); every finding's `status` and `clickup_id` are right; `fixes.json` and `pr-search.json` say truthfully that nothing was fixed (spot-check the search with `gh`, read-only).
7. **The gate:** `node --test 'check/*.test.mjs'` (quote the glob; test count above 0): all pass. Then show the AC tests can still fail on this head: in a scratch copy, break one thing per AC (a filed finding's `clickup_id` removed, a Content & packs task's read-back removed, the card comment receipt changed, `fixes.json` changed) and see each AC test go red. A test that stays green is a finding. Mutation runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
8. **Rules kept:** no remote, nothing pushed, commit authors Justin's Leorna identity with no AI attribution lines, no change in `~/Leorna/leorna-control-plane` or `~/Leorna/leorna-client`, no server contacted.

## Findings

- **Repeats:** a finding that is the same defect as an earlier round's gets `"repeats": "<earlier id>"`, and `"new_fact"` (5+ words) when you have one.
- Things already in ClickUp cannot be undone by a fixer without Justin: still report them at their true severity; say in the claim what a correction would need (an edit of a description, a task merged or closed).

## Acceptance criteria (return `ac_status` for each)

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment. Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with its comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment` (none fixed, Justin's decision).
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work. Here: private data now in ClickUp, a filed task stating as fact something that did not happen, a duplicate of an item already in the lists, a task with the wrong owner's workflow.
- **P2:** a problem a real person would plausibly hit: a filed task missing a field or its image, a description that differs in substance from its draft, a real bug wrongly left unfiled as a duplicate, a receipt that does not match ClickUp, a test that cannot fail.
- **P3:** cosmetic, wording, docs, or a hole only a deliberate evasion hits.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words; with none the referee counts it as P3.

## Rules and scratch

- You need no server: never contact the hunt's live server, the shared team DEV server or anyone else's; never open the installer. Never print or record a server address.
- Scratch: your own new folder `~/.cache/1k5n-r3/`; remove it by its literal absolute path when done. Downloaded attachments go there, never into the repo.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so and rerun under the cap.
- You cannot start other agents.

## What you write and return

1. `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-3/review.json`: `{"round": 3, "scope": "delta", "from": "c347d3740665828ab5cb94b9ac64680966d702a1", "head": "f64289434d2e3f9cf67f651e50fdb02a74f0ee22", "findings": [{"id": "R3-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids are `R3-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztwv8w-hunt --base 6faa04e749e57a7f7ce4aa0a1c57c441375bfec4 /home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Your logs go in `review-3/` too (no emails or server ids in them). No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, repeats, new_fact, evidence), a per-task table (finding, ClickUp id, list and type ok, name ok, description ok, owner ok, three fields ok, one image ok, private data none), your ruling on the two duplicates and the five wording corrections, `ac_status[{ac, accepted, test, screenshot, evidence}]` for AC1–AC6, `found_else[]`, `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
