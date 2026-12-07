# AC AUDITOR brief (pipeline step 6, blind check): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** AC AUDITOR for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort xhigh. You are a fresh agent. You prove every acceptance criterion **yourself, blind**: you are given only the approved plan, the repo, the head, the base and your own folder. You are **read-only** on the repo and in ClickUp: change no file there, commit nothing, fix nothing, file nothing.

## What you are given, and nothing else

- **Approved plan:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md` (read it whole).
- **The repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed).
- **Head:** `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`. **Base:** the root commit `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`. Check `git -C <repo> rev-parse HEAD` equals the head; if not, stop and say so.
- **Your folder, the only place you write:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/auditor/`.

**Blind means:** do not open any other folder under `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/` (not `verifier/`, `review-*/`, `builder/`, `fixer-1/`, `filer/`, `planner/`, `live/`, nor `follow-ups.md` or `justin-j1.json`), and do not read `~/.hermes/plans/leorna/briefs/` beyond this file. Anyone else's report or verdict on these ACs is off limits. The repo itself is the work under audit, so everything in it may be read, but its committed read-backs (`receipts/filer/`) are the filer's claim, not proof: you make your own.

## How ACs are proven

Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` in full and follow the AC auditor's part: the folders, the run recipe (new code and old code), the `ac.json` format, the screenshots, the self-check with `ac-check.sh` on your own file. The plan's section "How this story runs through the pipeline" has one paragraph on the verifier and auditor (own read-backs with the ClickUp and `gh` tools into `<evidence>/auditor/receipts/`, tests run with `HUNT_RECEIPTS=<that folder>`, own images, no server needed, the base run with only `check/hunt.test.mjs` copied onto the root commit); its "Evidence and images" table names the image file for each AC.

## Skills to load first (say so in your first steps)

1. `leorna`
2. `engineering-best-practices`
3. `adversarial-verification-loop` (you are the independent checker; you cannot spawn agents)
4. `mutation-testing-discipline` if you break things to show a test can fail.
5. Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` (a Hermes skill: open it with Read).

## Acceptance criteria and their tests (from the approved plan)

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment. Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's: not yours to run; record it as the format for a live AC says.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with its comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`. The plan ("Nothing is fixed in this story") says how this is recorded and proven.
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's.

## What to do

1. **Your own read-backs:** read-only, with the ClickUp tools (both lists `901423340470` and `901423340471`, all pages; every task the findings name as filed or as a duplicate target, with `custom_fields` and `attachments`; the comments on card `1k5ntztwv8w`) and `gh` (read-only PR search in both Leorna repos), into `<evidence>/auditor/receipts/` in the layout the checker reads. Leave assignee emails and other people's descriptions out of what you save.
2. **Each AC's named test on the head and on the base**, against your own read-backs (`HUNT_RECEIPTS`): it must pass on the head and fail on the base on its own assertion. Use `node --test` with the pattern quoted and require a test count above 0.
3. **Prove each AC yourself, not only through its test.** A test can pass while the criterion is false. For each AC decide from the evidence whether the criterion, as the plan words it, is true:
   - AC1: every in-scope screen in `scope.json` has walk steps with screenshots on the server the scope names (open a fair sample of screenshots against their steps); every finding of this workflow is filed, a duplicate with a real target in ClickUp, or dropped with a reason; every filed one is in the right list with the right type, owner, Workflow, Component, Environment and exactly one image that is that finding's screenshot.
   - AC2: the same for the rotation walk of Content & packs.
   - AC3: the comment on the card, as you read it from ClickUp, holds the baseline counts; each count equals its click log step for step.
   - AC5: what the plan says proves it, checked with your own PR search.
   Then try to break each test: in a scratch copy, make changes that would make the criterion false and see whether the test goes red. A change that leaves it green is a finding.
4. **Where an AC's wording and what was done differ**, say so plainly and quote where the plan records the decision that covers it. If nothing in the plan covers a difference, that AC is not accepted.
5. **One screenshot per AC**, rendered by you into your folder with the plan's file names; a terminal capture of the run for an AC with nothing visual. No banner, label, SHA or note drawn on any image; no server address, URL bar, tenant id, workspace handle, token or email visible. Open every image you make (tall ones in bands of at most 1,300 px; this desktop has no PIL or ImageMagick: use headless Chrome clips or a short stdlib-Python PNG script).
6. **Write `<evidence>/auditor/ac.json`** in the format `ac-verification.md` gives and self-check it as that file says, on your own file only.

## Rules

- You need no server: never contact the hunt's live server, the shared team DEV server or anyone else's; never open the installer. Never print or record a server address.
- Scratch: your own new folder `~/.cache/1k5n-a/` (copies of the repo for the base run and for mutations go there, never in the repo); remove it by its literal absolute path when done.
- Headless Chrome on this desktop: see `ac-verification.md` (`--disable-software-rasterizer`, `env -u DISPLAY -u WAYLAND_DISPLAY`, the `~/.cache/chrome-libs` library path; `driver/lib.mjs` in the repo shows a working launch).
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`. Mutation runs always use that cap.
- You cannot start other agents. No prose report file: return the report as text; `ac.json`, logs, receipts, scripts and images are allowed in your folder.

## Return

`verdict` (clean | not clean), `ac_status[{ac, accepted, test, screenshot, evidence}]` for AC1–AC6, base-versus-head results per AC, the changes you tried and which left a test green, where wording and work differ, `found_else[]` (one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file, list it, naming the skill (or `memory` for a fact); `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Update 1 (2026-12-07, after plan Amendment 1): judge AC1 again (sent to the same auditor with SendMessage)

The approved plan was amended after Justin's decision. `evidence/1k5ntztwv8w/plan-approved.md` is now the amended copy; the text before it is kept as `evidence/1k5ntztwv8w/plan-approved-v1-2026-12-07.md` (you may read both plan copies; every other folder stays off limits as before). The repo is unchanged at head `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`.

1. Diff the two plan copies and read the new section "Amendment 1 after approval" and every line tagged `[amended 1]`. Check for yourself that the AC ids, live tags and cited test names are unchanged.
2. For each AC whose plan text is unchanged, your row, logs, images and read-backs carry over; say which, and rerun nothing for them.
3. AC1: judge it again, blind, against the amended plan, with your own eyes: whatever the amended plan says stands for a screen, check that the repo's records really are that (run what the plan gives, open the pictures it names, read the notes), and that nothing the amended plan still requires is missing. Decide yourself. If AC1 as now worded is true on this head, accept it and say what your evidence is; if not, refuse it and say exactly what differs.
4. Update `evidence/1k5ntztwv8w/auditor/ac.json` accordingly (keep the other rows) and self-check on your own file only.
5. Return: verdict, `ac_status` for AC1–AC6, what you changed, `found_else[]`, `skill_lessons[]`, ending with the usual closing line.
