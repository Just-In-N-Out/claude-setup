# VERIFIER brief (pipeline step 6): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** VERIFIER for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh agent who never saw the build, the reviews' work or the filing. You are **read-only** on the hunt repo and in ClickUp: you change no file there, commit nothing, fix nothing, file nothing. You write only into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/verifier/`.

## What you verify

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`: the acceptance criteria and their named tests, "How this story runs through the pipeline" (the paragraph on the verifier and auditor), "Evidence and images" (which image proves which AC, and its file name), "Gates", "Nothing is fixed in this story".
- **How ACs are proven:** read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` in full and follow its verifier steps: the folders, the run recipe (new code and old code), the `ac.json` format, the screenshots, the self-check with `ac-check.sh`.
- **The hunt repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed), head `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`, base = root commit `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`. Check `git -C <repo> rev-parse HEAD` equals that head; if not, stop and say so. The story has no product code: the repo holds a bug hunt's records, the drafts that were filed in ClickUp and a checker, `check/hunt.test.mjs`.
- The latest review (`evidence/1k5ntztwv8w/review-3/`) found this head clean. You may read the review records after you have your own results. Don't read `builder/`, `fixer-1/` or `filer/` hand-backs to decide an AC: prove each yourself.

## Skills to load first (say so in your first steps)

1. `leorna`
2. `engineering-best-practices`
3. `adversarial-verification-loop` (you are the independent verifier; you cannot spawn agents)
4. `mutation-testing-discipline` if you break things to show a test can fail.
5. Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` (a Hermes skill: open it with Read).

## Acceptance criteria and their tests

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment. Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's: not yours to run; report it as the format for a live AC says.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with its comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`. Justin decided nothing is fixed in this story: the plan says how that is recorded and proven.
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's.

## What to do

1. **Gates first, on the head:** `node --test 'check/*.test.mjs'` (quote the glob; the test count must be above 0), `gitleaks dir` on the repo, `git status --porcelain` empty, no remote, commit authors Justin's Leorna identity with no AI attribution lines.
2. **Your own read-backs** (the plan's paragraph on the verifier): with the ClickUp tools (read-only: both lists `901423340470` and `901423340471`, each filed task with `custom_fields` and `attachments`, the card's comments) and `gh` (read-only PR search) into `<evidence>/verifier/receipts/`, in the same file layout the checker reads from `receipts/filer/` in the repo. Leave assignee emails and other people's descriptions out of what you save. Then run the tests with `HUNT_RECEIPTS=<evidence>/verifier/receipts`, so each AC is proven against what **you** read from ClickUp, not against the filer's copy.
3. **Every AC's check on the new code and on the old code** (`ac-verification.md`'s recipe; the plan: "the base run uses the recipe in `ac-verification.md` with only `check/hunt.test.mjs` copied onto the root commit"). Each agent-run AC must pass on the head and fail on the base.
4. **Beyond the tests, with your own eyes:** the test names say "every in-scope screen" and "every finding is filed with its Workflow": check that claim against `scope.json`, the walk logs and ClickUp yourself for AC1 and AC2 (a sample of walk steps against their screenshots; every filed task's list, type, owner, Workflow, Component, Environment and one image), and the comment on the card against `clicks/comment.md` and the click logs for AC3. Say plainly where an AC's wording and what was done differ (for example AC1 says "on DEV": the plan records Justin's decision that the walk ran on his own fresh install; quote where).
5. **One screenshot per AC**, rendered by you into your folder with the file names the plan's "Evidence and images" table gives; a terminal capture of the run for an AC with nothing visual. No banner, label, SHA or note drawn on any image; no server address, URL bar, tenant id, workspace handle, token or email visible. Open every image you make (tall ones in bands of at most 1,300 px; this desktop has no PIL or ImageMagick: use headless Chrome clips or a short stdlib-Python PNG script).
6. **Write `<evidence>/verifier/ac.json`** in the format `ac-verification.md` gives, and self-check it as that file says. Exit codes that mean "your file is wrong" you fix; the verdict lines are the referee's, not yours to act on.

## Rules

- You need no server: never contact the hunt's live server, the shared team DEV server or anyone else's; never open the installer. Never print or record a server address.
- Scratch: your own new folder `~/.cache/1k5n-v/` (copies of the repo for the base run and for mutations go there, never in the repo); remove it by its literal absolute path when done.
- Headless Chrome on this desktop: see `ac-verification.md` (`--disable-software-rasterizer`, `env -u DISPLAY -u WAYLAND_DISPLAY`, the `~/.cache/chrome-libs` library path; `driver/lib.mjs` in the hunt repo shows a working launch).
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`. Mutation runs always use that cap.
- You cannot start other agents. No prose report file: return the report as text (Claude Code refuses a subagent's report file); `ac.json`, logs, receipts and images are allowed in your folder.

## Return

`verdict` (clean | not clean), `ac_status[{ac, accepted, test, screenshot, evidence}]` for AC1–AC6, the gate results, what failed on the base and passed on the head per AC, anything where the wording of an AC and the work differ, `found_else[]` (one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file, list it, naming the skill (or `memory` for a fact); `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
