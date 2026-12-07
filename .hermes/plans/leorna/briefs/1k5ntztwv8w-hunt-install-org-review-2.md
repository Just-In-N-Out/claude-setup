# REVIEWER brief, round 2 (full): Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** REVIEWER, round 2, for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full, so round 2 is again a review of the whole story. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build, the first review's work or the fix. **Report only:** change no file in the hunt repo, commit nothing, fix nothing, file nothing in ClickUp. You write only into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-2/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md`. Its pipeline table, step 2, says what this review must do; its ClickUp, Findings, Click count, Evidence and Gates sections are what the work is held against.
- **The hunt repo:** `/home/justin/Leorna/1k5ntztwv8w-hunt` (local only, no remote, never pushed). This story has no product code: the repo holds a bug hunt's records (walk logs, screenshots, click counts, findings, drafts for ClickUp) and a checker. Justin decided nothing in the product is fixed in this story.
- **Range:** the whole story, `from` = the root commit `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`, `head` = `c347d3740665828ab5cb94b9ac64680966d702a1`. Check `git -C <repo> rev-parse HEAD` equals that head before you start; if it does not, stop and say so.
- **Earlier round:** `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-1/review.json` (13 findings: R1-1 to R1-5 were P2, R1-6 to R1-13 P3) and the fixer's answer to each P2, `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/fixer-1/handback.md` (five fix commits `c89ee39..c347d37`, with its logs beside it). Read both after you have formed your own view of the drafts, so the first review does not steer you.
- Don't read `evidence/1k5ntztwv8w/builder/` except its gate logs when you need to compare a run.

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its server rules apply in full)
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice`. You are the fresh reviewer: skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps (you cannot spawn agents and never apply a fix).
4. `review-fix-cadence` for the severity scale.
5. `webapp-testing` / `playwright` for reproducing in a real browser, and `mutation-testing-discipline` if you mutation-check the checker.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records"). Also the notes `live-server-testing.md` and `own-control-plane-install.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (their 2026-12-07 lines).

## What to check

**A. The five fixes (each one: does it hold, and did it break anything?)**

1. R1-1: F-018 is out of the filing list in the plan's own way, its record and reason kept, and nothing else still presents it as a bug to file (report pages, install record, demo sheet, image check).
2. R1-2: F-002 now lists only cases a person can do in an untouched browser; its count, steps, error list and screenshot agree with each other and with the walk log.
3. R1-3: F-010 states only the release-feed half as the bug, and says truthfully where the screenshot's "Running version: unknown" comes from. Check the new title, expectation, impact and steps against the code at control-plane `main` `cde98ce`.
4. R1-4: F-013's title and text match its own screenshot and the page's code.
5. R1-5: the leak check now fails on a workspace handle (`tenant-` plus 12 hex) and on a tenant-id UUID in any text that would be posted. Mutation-check it yourself in a scratch copy with made-up values (never a real handle or id): each kind of leak in a draft, the card comment, a report page and a walk note; and check it is not so wide that it blocks normal work (the reserved made-up values, scope.json's ClickUp ids, the `receipts/` folder the filer will write). Say what still passes that should not.
6. Did a fix leave the finding record (`findings/F-0NN.json`), its rendered draft and the report pages out of step with each other? Re-render with the repo's own tool in a scratch copy and compare.

**B. The whole story again, with your own eyes (round 2 is a full review, not a delta)**

7. **Every bug draft is reproducible by a person.** The walk driver removes `maxlength` / `required` in places (`grep -n removeAttribute driver/`): for every draft built on such a step, repeat it in an untouched browser on your own local server built from `cde98ce`. For the rest, reproduce each on your own local server where that shows it; on the hunt's own live server only for what shows only there. Say for each draft: reproduced, not reproduced, or not tried and why.
8. **Every idea draft is real friction, not taste.**
9. **No duplicates:** compare every draft with both ClickUp lists, read-only (Bugs `901423340470`, Improvement Ideas `901423340471`), and with Yan's four items already in Justin's queue (`1k5ntztyn15`, `1k5ntztyn18`, `1k5ntztyn19`, `1k5ntztyn1a`).
10. **Format and fields** of every draft as the plan's ClickUp section says.
11. **Nothing private leaves the machine:** open every image that would be attached or posted (tall ones in bands of at most 1,300 px) and check every text that would be posted, for a server address, URL bar, tenant id, workspace handle, tokens, emails and approval codes.
12. **Coverage, click counts, install record, rules kept** (nothing in ClickUp, nothing pushed, no product fix, shared DEV and other people's servers never contacted, no change in `~/Leorna/leorna-control-plane` or `~/Leorna/leorna-client`, commit authors Justin's Leorna identity with no AI attribution lines).
13. **The checker can fail:** run `node --test 'check/*.test.mjs'` (quote the glob; require a test count above 0). The four AC tests fail now only because nothing is filed.

## Findings and the earlier round

- **Repeats:** when a finding is the same defect as one of review 1's, set `"repeats": "R1-<k>"`, and `"new_fact"` (5+ words) when you have one, such as what the fix covers and what it does not. A repeat with no new fact asks Justin.
- R1-6 to R1-13 were P3 and are on the story's follow-up list for Justin's gate; they were deliberately not fixed. If you see the same things, you may list them again as P3 with `repeats`; don't raise their severity unless you have a new fact that makes one a real blocker, and then state it.
- A fix that is wrong or incomplete is a finding at the severity of what is still wrong.

## Acceptance criteria (from the approved plan; return `ac_status` for each)

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment. Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with its comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`.
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's.

At this head AC1, AC2, AC3 and AC5 cannot be accepted yet, because filing happens after Justin's "file": report them `accepted: false` with that reason. That alone is not a finding.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work. Here that includes private data that would reach ClickUp or a synced folder, a draft stating as fact something that did not happen, or a duplicate of an item already filed.
- **P2:** a problem a real person would plausibly hit: a bug draft that does not reproduce, wrong fields or owner, a click count that does not match its log, a missing in-scope screen, a test that cannot fail.
- **P3:** cosmetic, wording, docs, or a hole only a deliberate evasion hits.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words (who does what, and what goes wrong); with none the referee counts it as P3.

## The server, and scratch

- The hunt's live server is Justin's own install in project Justin-Test. Its address is only in `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/live/server-address.txt`. Never print it, never put it in `review.json`, a message, a log you hand on or your report. It runs in dev mode. Use it as little as you can: prefer your own local server. On it you may sign in through its dev sign-in and read pages; create nothing unless a draft's steps need it and it shows only there (name it `rev2-…` and list it in your report). **Delete nothing there** and change no workspace, sign-in, update or cloud setting. Never open, start or drive the installer. Never contact the shared team DEV server or anyone else's server.
- The installer's pages can be run with no cloud from a scratch copy of the control plane: a throwaway `cmd/` main using `launcher.NewInstallerServer`, `launcher.InstallerFlow` and `iscw.NewFakes()` (`internal/installer/scaleway/fakes.go`).
- Scratch: your own new folder `~/.cache/1k5n-r2/` (short paths; Chrome profiles, Go temp, built binaries and any local Postgres data there, never on `/tmp`). Name any container you start `rev2-…` and remove only your own, by name. Remove your scratch by its literal absolute path when done.
- Go: `~/.local/leorna-toolchain/go1.27.4/bin/go`. Headless Chrome on this desktop: see `feature-dispatch/references/ac-verification.md` (`--disable-software-rasterizer`, `env -u DISPLAY -u WAYLAND_DISPLAY`, the `~/.cache/chrome-libs` library path; `driver/lib.mjs` shows a working launch).
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if earlyoom killed it, say so, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`. Mutation runs always use that cap.
- Long waits: repeated foreground polls under 3 minutes. You cannot start other agents.

## What you write and return

1. `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/review-2/review.json`, in the format of `review-loop.md` → Records: `{"round": 2, "scope": "full", "from": "6faa04e749e57a7f7ce4aa0a1c57c441375bfec4", "head": "c347d3740665828ab5cb94b9ac64680966d702a1", "findings": [{"id": "R2-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…", "repeats": "R1-3", "new_fact": "…"}]}`. Ids are `R2-<k>`. An empty findings list is a valid answer.
2. Self-check before handing back: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/1k5ntztwv8w-hunt --base 6faa04e749e57a7f7ce4aa0a1c57c441375bfec4 /home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Your logs and any images you take go in `review-2/` too. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, repeats, new_fact, evidence), your ruling on each of the five fixes (holds | does not hold, why), a per-draft table (id, bug or idea, reproduced / not / not tried, duplicate of, fields ok, image ok), `ac_status[{ac, accepted, test, screenshot, evidence}]` for AC1–AC6, what you created on any server, `found_else[]` (one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
