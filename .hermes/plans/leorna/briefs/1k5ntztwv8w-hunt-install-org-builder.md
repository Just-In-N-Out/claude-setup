# BUILDER brief: Hunt: Install, first-run & Org (ClickUp 1k5ntztwv8w)

**Role:** BUILDER for Leorna story "1k5ntztwv8w-hunt-install-org". Pipeline: Full. Model: Opus 5.5, effort xhigh. You build exactly what the approved plan says and stop at `ready-for-review`. You never redesign: if the plan is wrong or misses a decision, stop and report it.

**Approved plan (read it whole, first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztwv8w/plan-approved.md` (read-only copy of `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md`). Justin approved it on 2026-12-07 with "start it": the plan plus Q1 A (agents never contact the shared team DEV server) and Q3 A (the fifth criterion kept, recorded as "none fixed, your decision").

**Your tasks:** B1–B13 of the plan's `## Tasks` (B9 does not run: it exists only under Q1 B). One commit per task in the hunt repo `~/Leorna/1k5ntztwv8w-hunt/` (local only, no remote, never pushed), plain `git commit`, no author override, no AI attribution lines. Stop at `ready-for-review` with the hunt repo's head SHA and its root commit SHA.

## This story has no product code

It is a hunt: install a real server, walk Justin's workflow twice, count clicks, walk Zayd's Content & packs for about an hour, and write every finding as a draft. Nothing is fixed. Nothing is filed in ClickUp by you: ClickUp is read-only for you (dedupe reads only). A fresh filer agent files after Justin says "file".

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (builder role; its server rules apply in full)
2. `engineering-best-practices`
3. `test-driven-development` (the checker and its self-test come first, red before green)
4. `webapp-testing`, `playwright`, `ux-frontend-workbench`, and by Read `~/.hermes/skills/dogfood/adversarial-ux-test/SKILL.md` (its "create tickets" step means a report only here)
5. Any other skill the plan's `## Skills` section names for the builder.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, and the notes `live-server-testing.md` and `own-control-plane-install.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (server rules, teardown order, and the 2026-12-07 and 2026-12-02 status lines at the top of the first).

## Acceptance criteria (from the approved plan; the plan's text wins if this differs)

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment (baseline in Sprint 11, before/after later). Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given. Justin's; not yours.
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with a what-was-done / what-was-verified comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`.
- AC6 (proposed) (live): the hunt's server is deleted once the hunt is accepted. Justin's; not yours.

The four tests cannot pass at `ready-for-review`, because filing has not happened: that is expected. What must pass at your stop is the plan's pre-filing check (`check: walks, click logs and drafts are complete before filing`) and the self-test. One screenshot per AC as the plan's evidence section says (a terminal capture of the run for an AC with nothing visual). No banner, label, test name, SHA or note on any evidence image; no server address, URL bar, tenant id, token or email visible in any image or text you write.

## The install, and what needs Justin

Justin runs nothing. The plan's "What only Justin does" lists his single actions. You reach him only through the main session, with SendMessage to `main`; keep working or wait in the foreground after sending, never end your turn to wait.

1. **The Scaleway project's name has not arrived yet.** Justin said "start it" without it and has been asked. Do every task that does not need the real install first (B1, B2 with its dry start, the local servers of B4, B8 on the simulated cloud, and anything else the plan lets run before B3). **Do not start B3 until the main session sends you the project's name.** Match that name exactly in the installer; if it is missing or more than one project matches, stop and say so. Never pick, create or touch another project. If everything else is done and the name still has not come, hand back with `status: stopped`, `stop_reason: waiting for the Scaleway project name`.
   **Update 2026-12-07, after the dry start:** asked for the name, Justin answered "justin omehting" (voice slip for "justin something"): he does not remember the exact name, only that it starts with "justin". He also asked for the installer window back ("wait the installer browser is gone restart it"). So: reopen the installer for the real run, send `the sign-in window is open` plus the time, and after he has signed in read the list of project names the installer shows. Send the main session every name on that list that contains "justin" (case-insensitive), and how many projects the list has in all; send no ids, addresses or keys. **Then wait: select nothing and click no Install until the main session sends back the one name Justin confirmed**, even when only one name matches. If none matches, say so and wait.
   **Update 2026-12-07 12:05 local, after a shutdown: resume.** Justin signed in at 16:48:49Z, picked project **Justin-Test** himself and pressed Install at 16:48:56Z; the run was deploying the pinned `cde98ce` image and had made three API keys (deploy, bootstrap, directory) when his PC turned off, some time between 16:50Z and 16:57Z. The machine is back (Ubuntu up since about 16:57Z). It was not a memory runaway: the memory log shows 3 GB used and no earlyoom kill. His words: "continue my pc turned off we need to reruin installtion". State found by the main session: hunt repo head `bdcf1b5` (three commits) with uncommitted work in `driver/`; no `live/` folder in the evidence, so no address file; no 0-byte file among today's files in the hunt repo, the evidence folder or the plan files (not checked: your scratch `~/.cache/1k5n-b/` and anything on the Windows side). So: (a) check every file you wrote shortly before the shutdown (size, last line, `EXIT=`) before reusing it, your scratch and the built installer included; (b) find out what the interrupted run left: the installer's own log and saved state on Windows, and, once he is signed in again, what the installer's own check says about an earlier install in Justin-Test; (c) rerun the real install into **Justin-Test only**, by the installer's own supported path for an interrupted run (resume or repair if it offers one; reuse its saved keys if it does) rather than a second parallel install; (d) if the installer refuses because of leftovers, or leftovers would be duplicated (a second registry, databases, more keys), stop and send the main session the exact list of what Justin must delete, by name, because only he deletes; (e) the project is confirmed, so you may select Justin-Test and press Install yourself this time, with every click recorded: that also gives a real T0 if the screens are the same as a first install (say in the record if they are not). Send `the sign-in window is open` plus the time again when it is his turn.
2. **Dry start (B2).** Prove both unproven points before Justin is called: that an installer started by you through `powershell.exe` shows its window on his screen, and that its pages can be stepped from a second browser. If either fails, use the plan's fallback and send the main session one line saying which single action Justin must do (for example the one file to double-click). Never `~/Leorna/run-leorna-installer.cmd`, `reopen-leorna-installer.cmd` or `start-leorna-demo.cmd`: they pin November's image.
3. **Sign-in (B3).** When the installer's sign-in window is open and waiting, send the main session exactly: `the sign-in window is open` plus the time. Justin signs in himself, within about 5 minutes. You never see, read, log or store what he types, and you never read that browser profile's storage or session. If the sign-in times out, say so and wait for the main session before retrying.
4. **Permission prompts** for starting the Windows installer from Ubuntu go to Justin by the harness. If a command is denied, do not route around it: report it.
5. **The server must report commit `cde98ce`** (control plane `origin/main`, `cde98ce1fae58301a54b585c882151a47a01b46e`), or the run stops. Pin the image as the plan says (`LEORNA_PREBUILT_IMAGE`).
6. **The server's address** goes only into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/live/server-address.txt` (mode 600; evidence folders are never synced). Never in the hunt repo, a commit, a draft, an image, a log you hand on, a message to the main session, or your report. Mask it in every screenshot.
7. **You never delete cloud resources.** Justin clicks every delete at the end. If the installer stops because the organisation's API keys are used up, stop and tell the main session: he deletes old keys and says "retry".
8. **Never contact the shared team DEV server, Christian's, Yan's or anyone else's server.** Only the server you install and your own local ones.
9. Fill the install record `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md` as the plan says: it is your record of the install leg.

## Findings

- Format and fields exactly as the plan's ClickUp section says (Yan's item format; assignee = the owner of the workflow the finding was seen in: Justin for Install, first-run & Org, Zayd for Content & packs; exactly one screenshot per draft).
- Never redraft Yan's four items already in Justin's queue: `1k5ntztyn15`, `1k5ntztyn18`, `1k5ntztyn19`, `1k5ntztyn1a`. Dedupe every draft against both ClickUp lists (Bugs `901423340470`, Improvement Ideas `901423340471`), read-only.
- A draft is something you saw happen, with the step that shows it. Say "not checked" for what you did not try. A bug you could not reproduce twice is written as a sighting, not a bug.
- Anything outside this story that looks broken goes to `found_else` (one line each, with evidence and severity), not into a fix.

## Rules

- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/` (the planner's prototype is in `planner/proto/`). Save gate logs and screenshots as you go.
- Scratch: your own folder `~/.cache/1k5n-b/` as the plan names it (short paths; Chrome profiles, Go temp and built binaries there, never on `/tmp`, a small RAM disk shared by every agent). Remove only your own scratch, by its literal absolute path.
- Go on this desktop: `~/.local/leorna-toolchain/go1.27.4/bin/go`.
- Chrome on this desktop: see `feature-dispatch/references/ac-verification.md` for the headless flags (`--disable-software-rasterizer`, `env -u DISPLAY -u WAYLAND_DISPLAY`) when taking screenshots from Ubuntu.
- Change nothing in `~/Leorna/leorna-control-plane` or `~/Leorna/leorna-client` (both are on current main; build from them, don't edit them, leave the untracked `deploy/local/` and `.claude/` alone, never run a repo-wide `git worktree prune`).
- No push, no PR, no ClickUp write, no `.github/` change. Ask (through the main session) before writing into Justin's real `~/.codex` or `~/.claude`.
- Never print tokens, and gitleaks-scan the hunt repo and your evidence before handing back.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill, not a test result. Check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as pass or fail. If earlyoom killed it, say so in the report, find what grew, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 /bin/bash <script file>`, never bare.
- Long waits: repeated foreground polls under 3 minutes each (set the Bash `timeout` above the poll's bound). You cannot start other agents.
- **Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section of your report, naming the skill (or `memory` for a fact). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`

## Report back (plain words)

`{status: ready-for-review | stopped, stop_reason, hunt_repo_head, hunt_repo_root, tasks_done[], what_ran_on_which_server, install: {commit reported, what was created in the cloud, cost notes}, click_counts, findings_count: {bugs, ideas, rotation}, findings_table_path, justin_actions_still_owed[], gates: [{name, result, log}], screenshots[], found_else[], defect_loop_skills[], skill_lessons[]}`. Never include the server address.
