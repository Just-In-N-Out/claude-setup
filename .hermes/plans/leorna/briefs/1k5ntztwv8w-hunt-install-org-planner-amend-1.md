# PLANNER brief, amendment 1 after approval: Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** PLANNER for Leorna story "1k5ntztwv8w-hunt-install-org", writing one amendment to the approved plan. Pipeline: Full. Model: Fable 5.2, effort high. You are a fresh agent. You edit exactly one file, the plan `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md`. You change nothing in the hunt repo, in ClickUp or in the evidence folder (the read-only copy `evidence/1k5ntztwv8w/plan-approved.md` is reinstalled by the main session after you return).

## Skills to load first (say so in your first steps)

1. `leorna` (skip its Step 1 context load beyond what this brief names)
2. `engineering-best-practices`
3. `implementation-planning`

Then read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, the paragraph in "At go" that starts "When Justin decides something mid-build that changes an approved AC, a planner amends the plan": it is the rulebook for this job (mark each changed line, the Amendments list at the top, no Amendments line starting with an AC id, the `ac_start` / `bad_id` / `live` regex check on old and new plan, cited test names kept on one line, which earlier receipts still encode the old expectation, where the pre-amendment text lives).

## What happened

- The story is a bug-and-friction hunt. Head of the local-only hunt repo `/home/justin/Leorna/1k5ntztwv8w-hunt`: `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`; base = root `6faa04e749e57a7f7ce4aa0a1c57c441375bfec4`. Reviews are clean on that head (`evidence/1k5ntztwv8w/review-3/`). 29 findings are filed in ClickUp.
- `ac-check.sh` on that head (`evidence/1k5ntztwv8w/ac-check-1.txt`): AC2, AC3, AC5 accepted; AC4 and AC6 live; **AC1 NOT ACCEPTED: the auditor did not accept it**; the verifier had accepted it.
- The auditor's reason (`evidence/1k5ntztwv8w/auditor/ac.json`): the progress page of the real install was never pictured. In `walks/happy/steps.jsonl`, step 9 (`installer-progress`, server `live-install`) says "not pictured: the agent's once-a-minute picture loop had a wrong command line and took no picture, the PC turned off…", and step 93, the only pictured `live-install` step for that screen, is a rendering of the installer's own deployment log and says "not the page". The plan puts the progress page on the real install (the auditor cites the scope table row "Installer pages: … progress, "installed" | the real install", "Progress. One screenshot a minute", B3's proof "happy-walk steps for the five installer screens with `"server": "live-install"`", B5's proof "a screenshot step for every screen … on the server scope.json names") and no plan decision allows a log picture, or the simulated cloud's pictures of the same page, in its place.
- **Justin's decision, 2026-12-07** (`evidence/1k5ntztwv8w/justin-ac1.json`), asked with both options: **"Accept the stand-in (Recommended)"**: the real install's log plus the simulated-cloud pictures cover the progress page, because the PC turned off; no second install.

## What to write

1. **One amendment** to the plan that records that decision and makes the plan say what was done, so a blind auditor reading only the amended plan and the repo can judge AC1: for the screen `installer-progress` of the real install, the record is (a) the rendering of the real install's own deployment log (happy-walk step 93, with step 9's note of why the page was not pictured) and (b) the pictures of the same progress page taken on the simulated cloud (find the exact steps and shots in the repo: the auditor names happy-walk steps 88–92; check them and the edge walk's installer steps yourself and name what is really there). Say plainly what this does and does not prove (the tiles' wording and order on the real install come from its log; the page's look comes from the simulated cloud; no picture of the real install's progress page exists).
2. **Mark every plan line the decision changes** (the scope table row, the "Progress. One screenshot a minute" line, B3's and B5's proofs, anything else you find by reading the whole plan for the progress page, the five installer screens and "on the server scope.json names") so no sentence left in the plan still demands a picture of the real install's progress page. Keep the rest of the plan as it is.
3. **AC lines:** AC ids, the `(live)` and `(proposed)` tags and every cited test name stay exactly as they are. If AC1's sentence itself needs no change, leave it untouched. Run `ac-check.sh`'s `ac_start`, `bad_id` and `live` regexes on the old copy (`evidence/1k5ntztwv8w/plan-approved.md`) and on your new plan and show the ids, the live set and the test-name lines are unchanged; `grep -cF "<test name>"` for each cited name is 1 or more.
4. **Add the line to the plan's "Amendments" list at the top** (dated 2026-12-07, "Amendment 1 after approval"), not starting with an AC id, and a row in "Justin's answers" with his words. Say where the pre-amendment text lives: the main session will keep the old copy as `evidence/1k5ntztwv8w/plan-approved-v1-2026-12-07.md`.
5. **Does the repo need a change?** Decide and say so with reasons: read `scope.json`, `check/hunt.test.mjs` (`assertWalkCovers`) and the two steps. Either (a) nothing in the repo changes: the records already say truthfully what step 93 is, and the amended plan now allows it; or (b) a small recorded change is needed for the records to match the amended plan (for example `scope.json` naming this one substitution, and the checker refusing any other step whose note marks it a stand-in). If (b), write it as a fixer task in the plan (test-first, one commit, what the test asserts, that AC1's cited test keeps its name), knowing it costs a fix round, a delta review and a full re-check. Prefer the smallest thing that leaves AC1 honestly provable; don't add scope.
6. **Earlier receipts:** name which receipts in `evidence/1k5ntztwv8w/verifier/` and `auditor/` still hold for AC2, AC3 and AC5 (their plan text is unchanged) and say what must be re-judged for AC1 after the amendment (and after the fix, if 5(b)).
7. Update the plan's status line: amended 2026-12-07 after Justin's decision; approval of this amendment is his answer recorded in `justin-ac1.json`.

## Rules

- Scratch: `~/.cache/1k5ntztwv8w-hunt-install-org-planner-amend/`; remove it by its literal absolute path when done. No server is needed: contact none, never print a server address, never open the installer. ClickUp: no writes.
- You cannot start other agents. Don't write ACs anew and don't change what any other AC asks.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result.
- **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` (`enforce`: `none`, or a one-line proposal for a check: kind, what it checks, where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Report back (plain words)

The amendment's text as it now stands in the plan; the list of changed lines (before → after, short); the regex check's result; your answer to point 5 with reasons (and the fixer task if any); point 6's list; `found_else[]`; `skill_lessons[]`.
