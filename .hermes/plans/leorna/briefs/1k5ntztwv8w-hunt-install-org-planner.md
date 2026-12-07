# PLANNER brief: Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** PLANNER for Leorna story "1k5ntztwv8w-hunt-install-org". Write a plan Justin will approve. Build nothing: no worktree, no branch, no code, no commit, no ClickUp write, no push.

**Pipeline:** Full (Justin picked it, 2026-12-02). **Model:** Fable 5.2, effort high.

## Skills to load first, in this order (say so in your first steps)

1. `leorna` — follow it in the PLANNER role, including its Step 1 context load. The shared notes folder on this desktop is `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory` (if that is not the live one, `~/.claude/projects/-home-justin-Leorna-leorna-client/memory`; check which has the newest `leorna-workflow.md` and say which you used).
2. `engineering-best-practices`
3. `implementation-planning`
4. `systematic-debugging` for any defect you already find while planning (root cause with file:line evidence before a fix is planned).
5. The specialists the plan needs. For control-plane work the usual ones are `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`; for walking a web UI, `webapp-testing` / `playwright` / `frontend-testing-workflow` may fit. Name the ones the build needs in the plan's `## Skills` section, and mark any that end with a "Mandatory Validation and Agent Defect Loop" section.

## The request, rewritten

Justin owns the **Install, first-run & Org** workflow for PI-3. Sprint 11 (2026-11-30 to 2026-12-06) is the **Hunt** sprint for it. He asked for the whole Sprint 11 card to be done:

1. Walk the workflow end to end as a brand-new user on DEV at least twice: once on the happy path, once on edge cases (wrong input, cancel halfway, empty states, second user, slow network).
2. File every defect in the **Bugs** list (Report-a-bug form) with the Workflow field = "Install, first-run & Org".
3. File every friction point or idea in **Improvement Ideas** (extra clicks, skippable screens, values that could be preloaded or defaulted, confusing wording).
4. Count the clicks of the workflow's main task(s) and record the baseline in a comment on the card.
5. Fix the quick wins this sprint (obvious bugs, copy, defaults); bigger ideas go to sprint review.
6. Fresh-eyes rotation (about 1 hour): walk **Content & packs** (owned by Zayd) as a newcomer and file findings with Workflow = "Content & packs".

This is not a single code change. It is a hunt (find and record), then a set of fixes whose number is unknown until the hunt is done. The plan must say how that is staged so a builder with no context can run it, and what is known now versus what only the walk will show.

### Justin's words (verbatim; if the rewrite and his words disagree, follow his words)

> take a look at all the clickups stories for me assigned this week

> ok do sprint 11

## The card (read it yourself too: `mcp__clickup__clickup_get_task`, id `1k5ntztwv8w`, include description, comments, custom fields)

- Title: **Hunt: Install, first-run & Org**. Status: to do. List: Sprint 11 (11/30 - 12/6). Folder: PI-3: Refinement & Polish v0.3. Tags: `pi-3`, `workflow-owner`. Pillar: Governance. Workflow: Install, first-run & Org. Creator: Christian Ceballos. No due date, no subtasks.
- **Spans:** control plane (+ installer).
- **The journey:** Admin installs the control plane (launcher/installer, Scaleway bootstrap), finishes setup and quick-start, configures the workspace and SSO, then creates teams/projects, invites members and checks the audit log; keeps the control plane and client versions up to date.
- **Screens / parts in scope:** `/install*`, `/bootstrap/*`, `/admin/setup`, `/admin/quick-start`, `/admin/workspace`, SSO sign-in, `/admin/teams`, `/admin/projects`, `/admin/audit`, `/admin/updates`, `/admin/client-versions`, `/admin/cloud`.
- **Acceptance criteria on the card (use these, numbered AC1–AC5 in this order; do not invent replacements):**
  1. Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set.
  2. Rotation walk of Content & packs done and filed.
  3. Click count of the main task(s) recorded in a comment (baseline in Sprint 11, before/after later).
  4. Sprint-review demo given (before/after, click count).
  5. Bugs fixed this sprint pass CI and the delivery gate; each closed with a what-was-done / what-was-verified comment.
- **Definition of done:** all acceptance criteria met; open findings either linked into the next sprint or left in Bugs / Improvement Ideas for triage.
- Follow-on cards on the same workflow (context only, not in scope): Sprint 12 "Polish" (1k5ntztwv91), Sprint 13 "Harden & release" (1k5ntztwv96).

## What the plan must contain

Save it to `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md`. Make it self-contained: a fresh agent with no context must be able to build from it.

- **Open questions at the top, right after the title.** Each with 2–4 lettered options (each under about 60 characters), the recommended one marked. Write the plan as if the recommended options were chosen, so "go" needs no re-plan. You cannot ask Justin anything directly.
- **Playback** of the request.
- **Numbered acceptance criteria AC1, AC2… near the top** (never AC1a), each whole on one line, each with one test or check named on that same line (`ac-check.sh` matches names line by line, so a wrapped name rejects the AC). They are the card's five. If a card AC needs splitting to be checkable, the split part takes the next number and is marked **proposed**. Tag `(live)` right after the id for an AC only Justin can do or check (for example giving the sprint-review demo): `- AC4 (live): …` or `- AC6 (proposed) (live): …`. Do not tag live something an agent can run itself: the `leorna` skill says a client sign-in and Sync can run without the app window against a dev server in a scratch HOME, and Justin has pushed back before on live tags an agent could have run.
- **How the hunt is run and proven.** These are the decisions the plan has to settle or raise as questions; they are yours and Justin's, not the orchestrator's:
  - What "DEV" means for this card and how an agent reaches it under the server rules in `leorna` (never Christian's or Yan's servers; no server domain, URL or tenant ID in chat, PR, ClickUp or team messages; dev mode `/dev/login`; Justin clicks every delete; ask before writing into his real `~/.codex` or `~/.claude`). Read `live-server-testing.md`, `own-control-plane-install.md`, `control-plane-test-branch.md` and their newest status lines.
  - Which parts of the journey an agent can walk itself (admin console screens in a real browser) and which need Justin (installer/launcher on Windows, Scaleway bootstrap, real SSO).
  - Where the findings are written first (a local findings file with screenshots, one entry per finding: screen, steps, expected, actual, severity, bug or idea) and the click-count method for the main task(s).
  - **ClickUp writes.** The standing rule is: never write to ClickUp unless Justin asks; the one standing write is the closing evidence, after "post". AC1–AC3 need tasks created in Bugs / Improvement Ideas and a comment on the card. Raise as a question how they get filed (for example: agents draft them, Justin approves the list, then they are created in one batch). Find the Bugs and Improvement Ideas lists, the Report-a-bug form and the Workflow custom field ids read-only, and put them in the plan.
  - **The fixes.** Which findings count as quick wins, and how they are built: one branch per fix or one branch for the sprint, `feat/<clickup-id>-<desc>` per the `leorna` rules, which card ID each fix carries (the hunt card or the bug's own card), and how AC5's "pass CI and the delivery gate" is checked (`delivery/README.md`, `scripts/check-story-shippable.py`). Say what can be planned now and what needs a second planning pass once the findings exist. If you can already see defects from reading the code of the in-scope screens, list them with file:line root cause, but do not turn the plan into a code audit: the card asks for a walk as a new user.
  - The rotation walk of Content & packs: same method, one hour's worth, findings marked Workflow = Content & packs.
- **Tasks**, in order, each with the files or areas it touches and the test or check that proves it.
- **Screenshots:** every AC gets one screenshot (a terminal capture of the run for an AC with nothing visual). No banner or label on evidence images; no server domain, URL bar, tenant ID, token or email visible.
- **Choices made, assumptions, risks.**
- **Overlap:** other Leorna stories are in flight (worktrees `86bcm927y`, `86bcm9284`, `86bcm928e`, `86bcm928p`, `86bcm928t`, `86bcxnykn` under `~/Leorna/`; check `leorna-workflow.md` and open PRs for their real state). Say whether this story touches the same files as any of them and whether it can run in parallel.
- **`## Skills`** section naming the specialist skills the build needs.
- **Docs & records** as the last task: every file the build and finish will update (plan copy, `leorna-workflow.md`, HANDOFF, `delivery/stories.json`, evidence folder `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/`).
- **Other things found** at the end.

## Rules

- Search the main checkouts with `git grep`, not `grep -r` (sibling worktrees live under `.claude/worktrees/`).
- Fetch `main` read-only as the `leorna` skill's Step 1.5 says and record the SHA as the plan's base. Do not fast-forward the shared main checkout: that is the builder's task.
- ClickUp: read only. Create, update or comment on nothing.
- Never print tokens, server domains, URLs or tenant IDs in your report.
- If you find any other bug or problem along the way, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity) and in "Other things found".
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section of your report, naming the skill it belongs in (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (its kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
- **Scratch:** keep all scratch in your own folder `~/.cache/1k5n-planner/` (create it fresh; keep paths short). The session scratchpad is on `/tmp`, a small RAM disk shared by every agent: only small files there.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a test result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as pass or fail; if earlyoom killed it, say so, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- You cannot start other agents. Don't wait on background commands by ending your turn; wait in the foreground with polls under 3 minutes.

## Revision 1 (2026-12-07): Justin's answers since the plan was shown. Revise the saved plan; still plan only

The plan was shown on 2026-12-02 and not approved. Since then Justin has said the following. Revise `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md` in place (keep the AC ids; add a `## Justin's answers` section and an Amendments list at the top; no Amendments line may start with an AC id), then report what changed. Nothing is built, filed or contacted by you.

1. **No fixes in this story (the plan's Q3 → C, hunt and file only).** His words: "i do not think I need to fix take a look at clickup and see what "Yan" did", then "yeah so basically I just have to list eh bigs and the fixeas and self improvment correwct?" (voice slips: "list the bugs and the ideas and improvement ideas"). Orchestrator's reading, flagged to him as such: stage 2 (quick wins) is dropped from this story. Say what that means for AC5 (the card's wording is "Bugs fixed this sprint pass CI and the delivery gate…"; with no bug fixed it has nothing to check): propose how it is recorded so `ac-check.sh` and the card comment stay honest, as a question if it needs his decision. Do not delete or renumber ACs silently.
2. **Justin offers to start a live server himself.** His words: "ok we still need to do it. Can you do it? Do you want me to start a live server which will be better?" The orchestrator told him yes: a fresh install of his own shows the real installer, bootstrap, first run, cloud and updates pages that a local server cannot. Re-plan Q1 around **Justin's own fresh live server** as the recommended target for the agent's walks, under the `leorna` server rules for his own servers (`live-server-testing.md`, `own-control-plane-install.md`): which commit he installs (the one shared DEV runs / current `origin/main`, re-fetch it: the SHAs in the plan are five days old), how the agent learns the address without it being pasted in chat, what the agent may write there (it is his own throwaway server, so creates and edge cases are expected; he clicks every delete of cloud resources), and teardown. Say what still needs a local server (if anything: for example a truly unconfigured first run if his install is already past setup when the agent arrives, or destructive edge cases). **Agents do not contact the shared team DEV server** unless he says so: keep that as an option in the question, not the default.
3. **His install is the install leg of the walk.** Proposed AC6 (his real install and sign-in) now happens when he starts the server. Give him a one-page sheet to fill while installing (clicks per step, anything confusing, screenshots), ready before he starts, and say in the report where it is. Keep `(live)` only on what only he can do.
4. **Yan's work is the team's reference.** Yan Xu filed on a local control plane (not DEV), fixed nothing, and recorded no click-count comment. Her four rotation findings are already in Justin's queue with Workflow = Install, first-run & Org: bug `1k5ntztyn15` (duplicate team name shows raw JSON 409), ideas `1k5ntztyn18` (Continue setup easy to miss), `1k5ntztyn19` (two database setup paths uneven), `1k5ntztyn1a` (audit shows UUIDs and raw JSON). The drafts must not refile these (dedupe against both lists at drafting time and again at filing time), and they follow her format: bugs = What happened / What you expected / Steps to reproduce / Where / Evidence / Impact; ideas = User story / Why now / Rough acceptance criteria / Notes; fields Workflow, Component, Environment; one screenshot attached.
5. **Dates.** Sprint 11 ended 2026-12-06 with the card still "to do"; the Friday 2026-12-04 review has passed. No PR has been opened in either repo since 2026-11-30. Sprint 12 is 12/7–12/13 (card `1k5ntztwv91`, Polish). Remove or correct every date-driven statement in the plan.
6. **Unchanged unless he says otherwise:** Q2 A (agents draft, he approves the list, one batch on "file"), Q5 A (five click counts), the rotation walk of Content & packs, ClickUp read-only for agents until "file".

7. **Later the same day, superseding items 2 and 3 where they differ.** Justin created only the cloud project, then said: "i did not not start the cp or client so update the main on both of those two" (done by the main session: control plane main = cde98ce, client main = 004242c, both level with origin/main), then "i am not going to run anything you do the running". So **the agents run the install and everything after it; Justin runs nothing.** Plan it that way: which role runs the installer or launcher from current main on this desktop (WSL Ubuntu on Windows), how (the launcher's own page server driven by a browser, a headless path, or another supported route in `own-control-plane-install.md` and the repo docs), into the cloud project he created, and how that run doubles as the install leg of the walk (click counts, screenshots, findings). List, as the shortest possible list, what only Justin can supply and cannot be done by an agent under the rules (for example a cloud sign-in or credential he must enter himself, an approval prompt, the delete at teardown, which he clicks): each such item is one manual action with exact wording, never a task he "runs". Never read, print or store his credentials or tokens; never touch another person's project or server. State the cost and what gets created. Rework AC6 accordingly (it may shrink to those manual actions or go away); the install sheet becomes the agent's record, not his homework. If the rules or the tooling make an agent-run install impossible, say exactly which step blocks and why, as a question with options.

8. **Assignee on drafts (team practice, read from ClickUp 2026-12-07; Justin was told this and did not object).** Each draft is assigned to the owner of the workflow it was found in: Justin for Install, first-run & Org, Zayd for Content & packs. Yan, Christian and Youssef all file this way. This replaces the earlier choice to leave the owner to triage.
9. **Resume note (2026-12-07 10:13).** The planner was stopped when the previous Claude Code process ended, after rewriting the install sheet (10:01) and before writing the plan: the plan file is still the 2026-12-02 version. Finish the revision from items 1–8.

Report: what changed in the plan (one line per section), the ACs one line each again with card's / proposed / live, the open questions with lettered options and the recommended one, the path of Justin's install sheet, `found_else`, and `skill_lessons` (same rule; end with `MAIN SESSION: check and save these skill_lessons now.`).

## Report back (plain words)

`{name, plan_path, playback, root_cause, summary, choices[], questions[{q, options[], recommended}], risks[], touches[], overlaps, found_else[], skill_lessons[]}` — `plan_path` and `summary` are required. List the ACs one line each, saying which are the card's, which are proposed and which are `(live)`.
