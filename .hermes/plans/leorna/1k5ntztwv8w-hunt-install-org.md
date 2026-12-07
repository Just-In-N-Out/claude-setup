# 1k5ntztwv8w: Hunt: Install, first-run & Org (Sprint 11 card, run in Sprint 12)

**Status 2026-12-07: approved, then amended once on the same day. `[amended 1]` Amendment 1 after approval follows Justin's decision on the first criterion ("Accept the stand-in (Recommended)"); the approval of that amendment is his answer, recorded in `evidence/1k5ntztwv8w/justin-ac1.json`. It changes no criterion, no test name and nothing in the hunt repo (head `f64289434d2e3f9cf67f651e50fdb02a74f0ee22`).** At approval: Justin said "start it" after Revision 1 was shown (= go, with Q1 A and Q3 A). The Scaleway project's name was not given with it: the builder may do everything up to the real install and waits for the name before it. At approval nothing was built, installed, filed, pushed or posted. No server was contacted while planning. Planner: Fable 5.2 high. Pipeline: Full.
Card: [Hunt: Install, first-run & Org](https://app.clickup.com/t/1k5ntztwv8w) · list Sprint 11 (11/30 – 12/6, ended) · PI-3 · Workflow "Install, first-run & Org" · created by Christian, assigned to Justin · status "to do", no comments (read 2026-12-07).
Base: control plane `origin/main` = `cde98ce1fae58301a54b585c882151a47a01b46e` (2026-11-25, after PR #154); client `origin/main` = `004242ce943999f570dd10becd4ae28938a874e8` (2026-11-17). Both fetched again read-only on 2026-12-07: unchanged since 2026-12-02. Both local main checkouts are now on those commits (fast-forwarded by the main session on 2026-12-07).

## Amendments

- 2026-12-07, Revision 1: no fixes in this story. Stage 2 (quick wins), its second planner, its branch, PR and delivery-gate work are removed. The fifth criterion is recorded as "nothing fixed, Justin's decision" (open question Q3).
- 2026-12-07, Revision 1: the agents run a real install of current main into the cloud project Justin created, and walk that server. Justin runs nothing. The local server is kept only for what a finished install can't show. Agents do not contact shared DEV (open question Q1).
- 2026-12-07, Revision 1: the sixth criterion no longer asks Justin to walk an install. It is now the delete of the hunt's server, the one outcome only he can produce.
- 2026-12-07, Revision 1: Yan's four findings already in Justin's queue are never refiled; drafts follow her item format; each draft is assigned to the owner of its workflow; the Severity field is no longer set.
- 2026-12-07, Revision 1: every date is corrected. Sprint 11 ended on 2026-12-06 and its review on 2026-12-04 has passed.
- 2026-12-07, Revision 1: the builder no longer fast-forwards the main checkouts (done). The Go path is corrected to `~/.local/leorna-toolchain/go1.27.4/bin/go` (the path in the first version did not exist).
- 2026-12-07, Revision 1: build tasks are renamed B1–B13, F1–F2 and H1, so they can't be mixed up with the click-count tasks T0–T4.
- 2026-12-07, Revision 1: the checker gained tests for the install record, the items already in the queue, the owner, the screenshot, and a search that proves nothing was fixed. Proven by a new dry run with 13 failing probes.
- 2026-12-07, Amendment 1 after approval: the progress page of the real install was never pictured (the PC turned off during the install), and Justin accepts a stand-in for that one screen: the picture of the real install's own deployment log, together with the pictures of the same page on the simulated cloud. No second install. Nothing in the hunt repo changes. The rule is written out in "Amendment 1 after approval" just below, and every line it changes is tagged `[amended 1]`. The text before it is kept by the main session as `evidence/1k5ntztwv8w/plan-approved-v1-2026-12-07.md` (sha256 `124bd704d4ddfaef70b3729e314c935f309eda30bcda4e7fa84c85d7c5f81cba`; the same bytes are in the private setup repo at commit `525b877f`).

### Amendment 1 after approval (2026-12-07): the progress page of the real install `[amended 1]`

**What happened.** The real install was started at 16:46:47Z (run 1). The agent's once-a-minute picture loop had a wrong command line and took no picture, and the PC turned off between 16:53:21Z and 16:57Z, while the control-plane step was running. Neither rerun showed the progress page again: run 2 stopped with an error before it (finding F-014), and run 3 found the install finished and showed the "installed" page. So no picture of the real install's progress page exists, and none can be made without a second install. On head `f642894` the blind check refused the first criterion for this reason (`evidence/1k5ntztwv8w/auditor/ac.json`, `ac-check-1.txt`): the plan asked for that page on the real install and allowed nothing in its place.

**Justin's decision, 2026-12-07: "Accept the stand-in (Recommended)"** (`evidence/1k5ntztwv8w/justin-ac1.json`; the other option offered was "Redo a real install").

**The rule.** For the one screen `installer-progress` in the happy walk, the record below counts as that screen's pictured step on the real install (`live-install`). Both parts are needed.

1. **The real install's own record.** Happy-walk step 9 (`live-install`, no picture; its note says why none was taken) and happy-walk step 93 (`live-install`, picture `walks/happy/shots/093-installer-progress.png`; its note begins "not the page"). That picture shows the text of `walks/live/deployment-run1.log`, the installer's own deployment log of run 1 (28 lines, sha256 `3a151b3c0f27dd60abed8a983d925cb06b62bef976e6a9a488c6f4d987065081`), with key ids, hosts and the address masked.
2. **The same page, pictured on the simulated cloud.** Happy-walk steps 88–92 (`walks/happy/shots/088-` to `092-installer-progress.png`, taken during the T0 count: "Starting…", "2 of 6 steps complete", "5 of 6 steps complete" twice, "All steps complete"), and edge-walk steps 25, 31, 39, 40 and 47 (failed at the database, failed at the control plane, reopened while running, reopened when finished, slow network).

**What this proves, and what it does not.**
- **From the log, about the real install:** every update the installer sent to the page, in order and to the second, and for the six steps that have a tile of their own (registry, image, PostgreSQL, MongoDB, ClickHouse, control plane) the message and the detail line that tile was sent. The log and the tiles are fed by the same stream of events (control plane `cde98ce`: `internal/launcher/deploylog.go:64-74`, `cmd/launcher/main.go:315`, `internal/launcher/server.go:498-509`; the tile messages are in `internal/launcher/installer_bridge.go:7-14`). It runs from the sign-in to "Deploying the control-plane service…" at 16:53:21Z and stops there. Twelve of the thirteen step times in `walks/live/install.json` equal the log's; the thirteenth, the end of the control-plane step, is the time the third run found the server running, and `install.json` says so.
- **From the simulated cloud, about the page:** how it looks and what it says around those messages (the heading, the counter, the eight tiles with their titles and pills, the finished state, and what a failed step looks like). It is the same page code at `cde98ce`, driven by made-up cloud calls: about 20 seconds instead of minutes, and made-up detail values.
- **Proven by nothing:** how the page looked during the real install; what it showed while the three databases took 4 minutes and while the control plane deployed; its finished state on the real install ("Control plane is live", "All steps complete", the move to the setup wizard), which was neither pictured nor logged. No filed finding rests on any of these: the two findings filed on this screen (F-013, F-024) were seen on the simulated cloud and are filed with Environment "Local".

**It covers this one screen and nothing else.** No other stand-in is allowed by it. On head `f642894`, step 93 is the only step in any walk whose own note marks its picture as not the page. Every other screen still needs a picture of the page itself on the server `scope.json` names, as before. The card's closing comment says in plain words that the real install's progress page was not pictured and what stands in for it.

**The hunt repo does not change.** Its records already say truthfully what happened: step 9, step 93's note, row 7 of `install/record.md` ("Not pictured"), the line for `093-installer-progress.png` in `report/image-check.md` ("not the page"), and the T0 line of the card comment (the PC turned off during the control-plane step). The cited test of the first criterion keeps its name and its code. It still fails if the happy walk has no pictured `installer-progress` step on `live-install`, or the edge walk none on `fake-cloud`. It has never judged what a picture shows (it checks only that the file is an image), so it does not check that picture 093 shows the log, and it does not ask for happy-walk steps 88–92. Those two points are the checkers' to read, by the rule above:

```
cd ~/Leorna/1k5ntztwv8w-hunt
node -e 'const fs=require("fs");for(const w of ["happy","edge"])for(const l of fs.readFileSync("walks/"+w+"/steps.jsonl","utf8").trim().split("\n")){const s=JSON.parse(l);if(s.screen==="installer-progress"&&(s.shot||s.server==="live-install"))console.log(w,s.n,s.server,s.shot||"no picture")}'
sha256sum walks/live/deployment-run1.log
```

Expected: twelve lines (happy 9 `live-install` "no picture"; happy 88–92 `fake-cloud`; happy 93 `live-install`; edge 25, 31, 39, 40, 47 `fake-cloud`), then the sha256 above. Then by eye: picture 093 shows the log's 28 lines and no address, key id or host; pictures 088–092 show the progress page in the states named above; steps 9 and 93 carry the notes quoted above.

**Receipts.** Head `f642894`, base `6faa04e` and `check/hunt.test.mjs` are unchanged, and review 3 is still clean on that head, so every run log in `evidence/1k5ntztwv8w/verifier/` and `auditor/` still stands as a run of the test. For the second, third and fifth criteria no plan text changed: both reports' rows, logs, images, read-backs and probe logs carry over as they are. For the first criterion two rows were written against the text before this amendment and are judged again against this one, by reading the walk records as above (its run logs, filing read-backs and probe logs carry over): the auditor's row (refused, for the reason this amendment settles) and the verifier's row (accepted, but its evidence line does not name the stand-in). The two live criteria stay owed to Justin.

## Justin's answers since the plan was shown (2026-12-02 → 2026-12-07)

| What he said | What the plan does with it |
|---|---|
| "i do not think I need to fix take a look at clickup and see what "Yan" did", then "yeah so basically I just have to list eh bigs and the fixeas and self improvment correwct?" | Hunt and file only (old Q3 → C). This is the orchestrator's reading of a voice note, flagged to him as such. |
| "ok we still need to do it. Can you do it? Do you want me to start a live server which will be better?" then "ok ima install a liove server" | A real install is the walk target. |
| "i did not not start the cp or client so update the main on both of those two" | Done by the main session: both checkouts on `origin/main`. He had created only the cloud project. |
| "i am not going to run anything you do the running" | The agents run the install and everything after it. He was told earlier to count clicks, screenshot what confuses, install from current main and never paste the server address in chat; the first two are now the agent's job, the last two stay rules. |
| Told that drafts are assigned to the workflow's owner, as the team does; no objection | Drafts for his workflow are assigned to him, drafts for Content & packs to Zayd. |
| No word on Q2 or Q5 | Assumed unchanged: agents draft, he approves the list, one batch on "file" (Q2 A); five click counts (Q5 A). |
| "start it" (2026-12-07, after Revision 1 and its two questions were shown) | Go: the plan with Q1 A (agents never contact shared DEV) and Q3 A (the fifth criterion kept, recorded as "none fixed, your decision"). The proposed sixth criterion and both live ones are approved with it. He did not name the Scaleway project; the orchestrator asked for it, and the real install waits for it. |
| "Accept the stand-in (Recommended)" (2026-12-07, after the blind check refused the first criterion because the installer's progress page was never pictured during the real install; the other option shown was "Redo a real install"; saved in `evidence/1k5ntztwv8w/justin-ac1.json`) | `[amended 1]` Amendment 1 after approval: for that one screen, the picture of the real install's deployment log plus the pictures of the same page on the simulated cloud stand in for the missing picture. No second install; the hunt repo is unchanged. |

## What only Justin does

Each is one action. Nothing else is asked of him.

1. **With "go": the name of the Scaleway project he created.** One line. The agent picks that project and no other.
2. **When the main session says "the sign-in window is open": sign in to Scaleway in that window**, within about 5 minutes. He types his own password and second factor; no agent sees or stores them.
3. **Approve Claude Code's permission prompts** when they appear (starting the Windows installer from Ubuntu; the ClickUp creates after "file").
4. **"file"**, after reading the list of drafts (Gate J1).
5. **When the main session says "ready to delete": type `delete` and click Delete instance in the installer window**, then delete the leftovers on the teardown list in the Scaleway console, and say "server deleted".

Only if it happens: (a) the installer stops because the organisation's 100 API keys are used up (it was full on 2026-11-06): he deletes old `leorna-db-…` keys and says "retry"; (b) an installer started by an agent shows no window on his screen: he double-clicks one file the builder names; (c) the installer's pages can't be stepped from a second browser: he clicks the project and "Install" himself, two clicks.

## Questions (answer with letters; ⭐ is what the plan assumes, so a bare "go" plus the project name needs no re-plan)

**Q1. May agents also open the shared team DEV server?** The card says "on DEV". The plan walks his own fresh install of the same `main` instead. Main's last deploy to shared DEV failed on 2026-11-25 and its automatic roll-back failed too, so what DEV runs today is unknown.
- A ⭐ No: agents never contact shared DEV
- B Yes: open each in-scope page once, read only

If B: `scope.json` gets `"dev_pass": true` and task B9 runs (one session, at most 60 page reads, no form sent, not while CI runs).

**Q3. How is the card's fifth criterion recorded, now that nothing is fixed here?** Its words are "Bugs fixed this sprint pass CI and the delivery gate…".
- A ⭐ Kept: recorded as "none fixed, your decision", and proven
- B Kept as yours to tick: agents report it "not checked"
- C Taken out of this plan; the card's box stays unticked

Under A the check passes only when (1) a file records his decision with its date and (2) a search of both repos finds no pull request naming this card or any bug it filed. The card comment says in plain words that nothing was fixed. If B: the line gets `(live)` and is owed to him. If C: the line is removed by a one-line amendment and the ids keep their gap.

Answered or no longer asked: Q2 → A and Q5 → A (assumed, see above); old Q4 (his own install and sign-in) is replaced by "What only Justin does".

## Playback

Justin owns the "Install, first-run & Org" workflow for PI-3. Sprint 11 was its Hunt sprint; the card was not started and the sprint has ended, so the hunt runs now, one week late, before the Sprint 12 "Polish" card (`1k5ntztwv91`) can pick improvements from it. He wants what Yan did for her card: walk the workflow as a brand-new admin, list every bug in Bugs and every friction point in Improvement Ideas with the Workflow field set, record the baseline click count on the card, and walk Zayd's "Content & packs" for about an hour as a newcomer. He does not want fixes in this story, and he does not want to run anything himself.

So this is a hunt with no product code. Agents install a real server from current `main`, walk it twice (happy path, then edge cases), count clicks, write the findings as drafts, and file them when he says "file".

## Acceptance criteria

The first five are the card's, in the card's order and words. The sixth is proposed.

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment (baseline in Sprint 11, before/after later). Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given (before/after, click count). Check: Justin gives the demo at a sprint review from `demo/demo-sheet.md` and says "demo done".
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with a what-was-done / what-was-verified comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`.
- AC6 (proposed) (live): The server the agents install for this hunt is deleted once the hunt is accepted. Check: Justin clicks Delete instance and the leftovers on the teardown list, says "server deleted", and his words are saved in `live/teardown.json` of the evidence folder.

The four tests are `node --test` tests in `check/hunt.test.mjs` of the hunt repo. They read the walk logs, the install record, the findings and the read-backs from ClickUp and GitHub, so they fail until the work is really done.

How the card's words are kept honest:
- **"on DEV" (first criterion).** Both walks happen on a fresh install of `main` `cde98ce` that the agents make in Justin's own cloud project, in the same dev mode the installer gives every new admin. It is not the shared DEV server. The card comment says exactly that. The test proves the install (the server reports commit `cde98ce`), the coverage of every in-scope screen on the right server, and the filing. `[amended 1]` One screen is covered by a stand-in, not by a picture of the page: the progress page of the real install (Amendment 1 after approval, at the top). The closing comment on the card says that too.
- **"baseline in Sprint 11" (third).** The comment is headed "Baseline for the Sprint 11 hunt" and carries the real measuring date.
- **The demo (fourth).** The Sprint 11 review has passed. The demo is owed at whichever review he gives it; the PI-3 plan holds reviews on Fridays, so the next is expected on 2026-12-11. Only he can do it.
- **"Bugs fixed this sprint" (fifth).** See Q3.
- **The sixth** exists so the story can't be closed while a server that costs money every day is still running.

## How this story runs through the pipeline (for the orchestrator)

The standard scripts need a git repo with a base and a head, and tests that fail on the base. The hunt's records therefore live in a small local-only git repo, **the hunt repo** `~/Leorna/1k5ntztwv8w-hunt/` (never pushed, no remote). Its root commit is the base. Proven again on 2026-12-07 by the planner's dry run (`evidence/1k5ntztwv8w/planner/dry-run-logs/ac-check-dry-run.log`: `READY FOR THE USER: 4 of 6 ACs proven`, all four tests failing on the base by their own assertions; `probes.log`: 13 single changes, each makes its test fail).

| Step | Who | What | Stops at |
|---|---|---|---|
| 0 | Justin | "go" and the project's name | — |
| 1 | Builder (Opus 5.5 xhigh) | Tasks B1–B13: hunt repo, the install, both walks, click counts, rotation walk, drafts. In B3 it sends the main session one message, "the sign-in window is open", and waits for the installer's log | `ready-for-review`, hunt repo head SHA |
| 2 | Review loop | `review-check.sh --repo ~/Leorna/1k5ntztwv8w-hunt --base <root commit> <evidence>`. The reviewer also reproduces every bug draft (on its own local server, or on the hunt's server for what only shows there), checks each idea is real friction and not taste, compares every draft with both ClickUp lists, and checks every image and text file for addresses, emails and ids | `MOVE ON` |
| 3 | **Gate J1 (Justin)** | The orchestrator shows the table from `report/findings.md` (id, title, bug or idea, where seen, owner). He answers "file", or names what to drop or reword. Saved in `<evidence>/justin-j1.json` | his answer |
| 4 | Filer (fresh agent, Opus 5.5 high) | Tasks F1–F2: file the approved drafts, post the baseline comment, read everything back, write the no-fix record | hunt repo head SHA |
| 5 | Review of the commits since step 2, then verifier, then blind auditor, then `ac-check.sh --repo ~/Leorna/1k5ntztwv8w-hunt --base <root commit> --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` | | `READY FOR THE USER` (demo and delete owed) |
| 6 | Finisher (Opus 5.5 high) | Task H1: closing comment draft, images, notes, the filled teardown list; reopens the installer for the delete | hand-over |
| 7 | Justin | Clicks the deletes, says "server deleted"; the orchestrator saves `live/teardown.json`. The demo stays owed | — |

The verifier and the auditor are read-only on the hunt repo. Each makes its **own** read-backs with the ClickUp and `gh` tools into `<evidence>/verifier/receipts/` or `<evidence>/auditor/receipts/` and runs the tests with `HUNT_RECEIPTS=<that folder>`. Each renders its own images. Neither needs the server. The base run uses the recipe in `ac-verification.md` with only `check/hunt.test.mjs` copied onto the root commit.

The server costs money each day it lives, so steps 1–5 should run without idle gaps; the aim is to reach step 7 within three days of the install.

## Facts checked (2026-12-07 unless dated)

- **The card** is unchanged since it was made: "to do", no comment, still in the Sprint 11 list. Follow-on cards, not in scope: Sprint 12 "Polish" `1k5ntztwv91` (12/7 – 12/13: "Implement the accepted improvements for this workflow", "Record the new click count against the Sprint 11 baseline"), Sprint 13 `1k5ntztwv96`.
- **Yan's card** (`1k5ntztwv8v`) is "in progress" with no comment: no click-count comment yet. She walked a local control plane at `cde98ce`, not DEV, and fixed nothing.
- **No PR has been opened in either repo since #154** (2026-11-25). `origin/main` is where it was on 2026-12-02.
- **Main's CI is red** on `cde98ce` (run of 2026-11-25): "Go quality gates", the image and the portal package passed; "Deploy main to shared DEV" failed (the new version did not become ready, and restoring the old one failed with a permission error); the Windows smoke test was skipped. So shared DEV's state is unknown.
- **The image of current main exists**: `ghcr.io/leornaai/control-plane:cde98ce1fae58301a54b585c882151a47a01b46e` (`docker manifest inspect`). The installer deploys the image named by `LEORNA_PREBUILT_IMAGE`, else `:latest` (`internal/installer/image/image.go:68`, `:74-85`; `docs/deploy/packaging.md`).
- **The installer is Windows-first.** `scripts/dist.sh` builds `leorna-installer-windows-amd64.exe` from `cmd/launcher`. Saved state and key reuse work only on Windows (`internal/installer/savedstate/dpapi_other.go:7-16`). Published installers: v0.2.0 (2026-11-12, "Latest") and v0.2.1-rc.1 (2026-11-13); none is built from current main.
- **The installer's own code has not changed since November.** Of the 21 packages `cmd/launcher` is built from, only `internal/store` and `packages/contracts` differ between `e6a0fe2` and `cde98ce`, plus one library update (`go list -deps`, then `git diff` per package).
- **An installer ran on this desktop on 2026-11-12 and 2026-11-13**: a Windows build started by Justin's double-click, with the settings in `~/.hermes/cache/scratch/leorna-demo-2026-11-12-tG7adr/foreground-installer.ps1`. Its log shows a full install in about 6 minutes (keys, registry, image, PostgreSQL, MongoDB, ClickHouse, control plane) and that deploy and directory keys were reused on later runs. `~/Leorna/run-leorna-installer.cmd` still points at that script and pins November's image `e6a0fe2`: it must not be used.
- **From Ubuntu, Windows programs start today** (`cmd.exe /c ver` answered). Google Chrome and Node are installed on Windows. In November this did not work, which is why Justin had to double-click.
- **The installer's pages are plain pages on 127.0.0.1** with a form token printed in each page and no cookie (`internal/launcher/server.go:281-290`), so a second browser on the same machine can open and step them. The installer drives only its own window for the cloud sign-in. Deleting is `POST /install/delete` (`internal/launcher/server.go:480`).
- **A new install runs with** `LEORNA_DEV_MODE=true` and `LEORNA_AUTO_SETUP=true` (`internal/installer/orchestrator/steps.go:161`, `:164`; `internal/launcher/installer_secrets.go:45`), so anyone who opens its dev sign-in is the admin "Dev Admin" (`internal/auth/service.go:177`, `internal/web/handler.go:465`), and `/admin/setup` advances by itself. `GET /healthz` reports the commit the server was built from (`internal/health/handler.go:80`).
- **Evidence folders are never synced** to the private setup repo (`~/.claude/setup/sync.sh`, `evidence/` is refused; exclude rule `/.hermes/plans/**/evidence/`). Plans are synced. So the server's address may live in the evidence folder and nowhere else.
- **A local server in the browser is proven on this desktop** (`leorna-control-plane-workflow.md`; script `evidence/86bcm901j/handover/serve.sh.txt`). Present: Go 1.27.4 at `~/.local/leorna-toolchain/go1.27.4/bin/go`, Docker, Chrome for Testing, Playwright's Chromium in `~/.cache/ms-playwright`, Node 22, gitleaks.
- **Cost and leftovers, from the notes** (`own-control-plane-install.md`): about two installs cost €51.30 over the first days of October, "a few euros a day", mostly the three databases. Delete instance has in the past left MongoDB and ClickHouse behind, and never deletes API keys.

## ClickUp: where findings go, and the format (read-only until "file")

| Thing | Value |
|---|---|
| Bugs list | `901423340470`; task type **Bug**; name "Bug: <what is broken, in one line>"; status left at "reported" |
| Improvement Ideas list | `901423340471`; task type **User Story**; named after the outcome ("Admins can …"); status left at "submitted" |
| Workflow field | `e67f4c73-d50e-4794-9658-007c4f4f0de9`: Install, first-run & Org = `e127ec69-2200-4263-b857-aee9fdbaf193`; Content & packs = `59ff1679-7cac-4f11-9879-4f3215e57e46` |
| Component field | `d34e6236-711d-417d-84a5-ce3f6a43b97b`: Control plane `749a9bb3-6c4e-4949-a3b9-1ccaee18ff3b`, Admin console `397ac0e7-170e-43fb-aa29-409c4410b423`, Windows client `0596dbf9-f351-46cc-9fa9-197b993f22fc`, Installer `c4af59bf-cf5d-4c7f-800a-90839333be9e`, CI/CD `70d2364b-9bf4-4cc9-9898-4bc07eabea7f`, Docs `f47d6171-8986-41ff-8bc0-fa0314561574` |
| Environment field | `0a3b9ade-2278-491c-96d3-09f346831f05`: Dev `fe16627a-0ae3-4efc-9142-ebca54a94bb5`, Local `b97cf7b3-36ff-40e3-93f3-af73318c859c` (Pilot is not used) |
| Assignee | the owner of the workflow the finding was found in: Justin (user `240157212`) for Install, first-run & Org; Zayd (user `252118377`) for Content & packs |
| Not set by the hunt | Severity, Pillar, Priority Level, priority, sprint list. Yan set none of them |
| "Report a bug" form | inactive, no Workflow question: not used. Tasks are created in the list, as everyone has done |

**Already in Justin's queue: never refile these.** All four were filed by Yan on 2026-12-07 from her rotation walk, Workflow = Install, first-run & Org, Environment Local, commit `cde98ce`, one screenshot each.

| Id | Kind | Title |
|---|---|---|
| `1k5ntztyn15` | bug | Bug: duplicate team name opens raw JSON 409 instead of an inline error |
| `1k5ntztyn18` | idea | Admins can clearly find Continue setup when setup is incomplete |
| `1k5ntztyn19` | idea | Admins can compare the two database setup paths at a glance |
| `1k5ntztyn1a` | idea | Admins can read and filter change history by people and objects |

The walk looks for each of the four on purpose and writes `known/known.json`: `[{id, seen, note, shot}]` (did this walk see it too, and where). A sighting of one of them is a finding with `status: "duplicate"` and `duplicate_of: <her id>`; it is never a new task. Also in the lists on 2026-12-07 (26 tasks in all): `86bd5fx1b` (members see raw JSON 403; fixed by PR #154, still "in progress"), `1k5ntzty9rd` (Youssef), two bugs and four ideas of Yan's own workflow, eleven Visibility ideas of Christian's. The builder reads both lists again when drafting, and the filer again right before filing.

**The format is Yan's.** Plain headings, each on its own line, in this order:
- Bug: What happened / What you expected / Steps to reproduce / Where (Component, Environment, Version or commit, Workflow) / Evidence / Impact, and "Related but distinct" when a neighbour exists (name its id and say how this one differs).
- Idea: User story ("As a new admin, I want … so that …") / Why now / Rough acceptance criteria (optional; refine in review) / Notes.
- Say what was observed and how often ("one observed walkthrough"), never a rate. Name the commit as 7 characters. Name the place as a path (`/admin/teams`), never an address. Say which server it was seen on in words: "Justin's own fresh install of main, not the shared DEV server", or "local control plane".
- Exactly one screenshot attached: the one that shows the problem.

**How a task is created** (filer, after "file"): `mcp__clickup__clickup_create_task` with `list_id`, `name`, `task_type` ("Bug" or "User Story"), `markdown_description`, `assignees` (the owner's id) and `custom_fields` as `[{id, value: <option UUID>}]` for Workflow, Component and Environment. One call per finding, because the batch operator does not accept markdown. The image goes up with `clickup_request_attachment_upload` right before use (tickets last a few minutes); attachments can never be deleted, so each is looked at first.

## How the hunt is run

### Who walks what, and where

| Part of the journey | Where | Walk |
|---|---|---|
| What a new admin is told to read first (README, `docs/deploy/packaging.md`, `cmd/launcher/README.md`) | the repo at `cde98ce` | happy |
| Installer pages: first page, provider, sign-in hand-off, project and region, progress, "installed" | **the real install** the builder runs (B3). `[amended 1]` For progress alone: the picture of the real install's deployment log, with the page itself pictured on the simulated cloud (Amendment 1 after approval) | happy |
| The same installer pages with wrong input, a project that already has an install, a failing step, a closed window, the delete box | the real installer pages on a **simulated cloud** (B8) | edge |
| `/admin`, `/admin/setup` as installed, `/admin/quick-start`, `/admin/workspace`, `/admin/sso`, `/login`, `/admin/teams` with members, `/admin/projects`, `/admin/audit`, `/admin/updates`, `/admin/client-versions`, `/admin/cloud` | **the hunt's server** (the fresh install) | happy and edge |
| `/admin/setup` with nothing done yet; the first-run edge cases (reload during setup, skip and resume the quick start); buttons that would change cloud resources | **local server** | happy and edge |
| A sign-in through a real identity provider | not walked: it needs a provider account. Written to `not-walked.json` with that reason; offered to Sprint 12 | — |
| Content & packs: library, packs, preview, approve scripts, assignments, overview, third-party content, arrival on the client | the hunt's server, one hour | rotation |

### The install, run by the builder (B2 and B3)

The exact settings are on the install record, `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md`, which the builder fills in and saves as `install/record.md`. In short:

1. **Build** the Windows installer from the archive copy of `cde98ce` with `scripts/dist.sh`. Copy it to a new folder `%LOCALAPPDATA%\Leorna-Hunt-20261207\` with new, empty `installer\` and `logs\` folders. Never reuse November's folder, saved state or browser profile.
2. **Start** it from Ubuntu through `powershell.exe` with `LEORNA_PREBUILT_IMAGE` set to the `cde98ce` image and its own state, profile and log paths.
3. **Dry start, before Justin is called (B2).** Prove three things and stop if one fails: the log says the installer is running; the first page answers; a second browser can open it and take a screenshot. The second browser is a separate Chrome started on Windows by a small Node script with `playwright-core` (installed into the hunt folder on Windows), using the installed Chrome with its own empty profile. It records every click to `clicks/T0.jsonl`. It is never the installer's own window. If `playwright-core` can't be set up within 20 minutes, the pages are stepped with `Invoke-WebRequest` and pictured with Chrome's `--headless --screenshot`, and the T0 click count comes from the simulated cloud instead.
4. **The run (B3).** The second browser clicks "Access Leorna" and the provider. The installer opens Scaleway's sign-in in its own window. The builder sends the main session one message, "The Scaleway sign-in window is open on the desktop: sign in there, touch nothing else", and waits on the installer's log for the sign-in to be captured (reminder to the main session after 15 minutes; stop the installer and report after 30).
5. **The project.** The builder picks the project whose name equals the one Justin gave, region `fr-par`. If no project or more than one has that name, or the installer says that project already has an install, it picks nothing, stops and reports.
6. **Progress.** Each step's start and end time from the installer's log into `walks/live/install.json`: `{commit, image, started, ready, steps: [{step, started, done}]}`. `[amended 1]` This point also asked for one screenshot a minute. None was taken (the picture loop had a wrong command line, then the PC turned off), and Justin accepted the stand-in of Amendment 1 after approval in their place. A step that fails is a finding, with the page as the admin sees it; one retry at most, then stop and report what exists in the project.
7. **Ready.** The address is read from the installer's log into a shell variable and written to `<evidence>/live/server-address.txt` (mode 600). It is never echoed, logged, committed or put in an image. `GET /healthz` must report `cde98ce…`; if not, stop.
8. The "installed" page is read and pictured. Then the builder stops the installer process it started (by its process id), so no Delete button stays open on the desktop.

**Never, by any agent:** `POST /install/delete`; any `/install/domain/*` request; reading, listing or copying the installer's `chrome-profile` folder or its `.dpapi` files; attaching to the installer's own window; any call to Scaleway's console or API; any project but the named one.

**What the install creates** in that project: a container registry, a serverless container with its namespace, a Managed PostgreSQL, a Managed MongoDB, a ClickHouse data warehouse; and in the organisation up to four API keys with their applications and policies (deploy, bootstrap, directory, update; the installer reuses keys it still holds on this Windows account). On the desktop: the folder above. **Cost:** a few euros a day until deleted (the notes' October figure), so about €10–20 if the story takes three days. This is an estimate from old bills, not a quote.

### What agents may do on the hunt's server

It is Justin's own throwaway server, so creating and breaking things inside the app is the point.
- **Allowed:** sign in through the server's own dev sign-in; open every page; the quick start; create, rename and edit teams, members, projects, the workspace name and company sign-in settings (put back afterwards); check for an update; approve a client version; delete, inside the app, only objects the hunt made (names start with `hunt-`); two browser sessions at once; slow-network throttling in the browser.
- **Never:** apply or roll back a server update; connect, disconnect, provision or remove anything on `/admin/cloud` or in setup's database step (read those pages, try their buttons only on the local server); set a custom domain; load tests; any other server (Christian's, Yan's, shared DEV).
- The address stays in the one file. Logs and findings say `LIVE`. The driver masks the host, every email and every id in a page before a screenshot and fails if one is left.
- The server stays up until `ac-check.sh` has passed, in case a review round needs a second look, and is then deleted by Justin (step 7).

### The local servers (scratch in `~/.cache/1k5n-b/`, short paths)

Still needed for three things: setup with nothing done, the first-run edge cases (the real server is past them when the walk starts), and buttons that would change cloud resources. Also the reviewer's place to reproduce bugs.

1. Source: `git -C ~/Leorna/leorna-control-plane archive cde98ce | tar -x -C ~/.cache/1k5n-b/cp`. Build with `~/.local/leorna-toolchain/go1.27.4/bin/go build -buildvcs=false -o ~/.cache/1k5n-b/run/control-plane ./cmd/control-plane`, with `TMPDIR` and `GOCACHE` under `~/.cache/1k5n-b/`.
2. Database: the builder's own throwaway Postgres container `hunt-1k5n-pg` on a free 127.0.0.1 port, password generated inside the script, two databases.
3. Two instances, each with a copy of `config/manifest.example.json` on its own free port, `LEORNA_PUBLIC_BASE_URL=https://pending.leorna.invalid`, a random `LEORNA_SECRET_ENCRYPTION_KEY`, `sslmode=disable`: **instance I** (`LEORNA_DEV_MODE=true LEORNA_AUTO_SETUP=true`, as installed) and **instance M** (`LEORNA_DEV_MODE=true` only, manual setup). Model the script on `evidence/86bcm901j/handover/serve.sh.txt`.
4. Stopped and removed (`docker rm -f hunt-1k5n-pg`) when the walk ends. Every later role starts its own under its own name.

### The walk driver

A Playwright script in the hunt repo (`driver/`, `node_modules` outside the repo in `~/.cache/1k5n-b/driver`), run from Ubuntu with Playwright's cached Chromium. It reads the server's address from the one file. Every action goes through one wrapper that:
- signs in with the dev sign-in and from then on moves **only by clicking what the page offers**; a place that can only be reached by typing an address is itself a finding;
- masks emails, ids and host names before each screenshot and fails if one is left;
- writes one line per action to `walks/<walk>/steps.jsonl`: `{n, screen, action, label, edge, shot, note, server}`, where `server` is `live`, `live-install`, `local`, `fake-cloud` or `repo`;
- while a main task is counted, also writes each click, typed field and page load to `clicks/<task>.jsonl`.

If Playwright can't start a browser within 15 minutes, use the chromedp recipe from `leorna-control-plane-workflow.md`. Any command that dies with exit 137 or 143 is checked against the earlyoom log before it is read as a result.

### The two walks of Justin's workflow

**Happy walk (B5).** In the order of the journey, as someone who has never seen Leorna: read the install text, the install (already recorded in B3), land on setup, take the quick start, open the workspace, rename it, turn on company sign-in, create a team, add a member, create a project, find those changes in Change history, look at Updates, Client versions and Cloud providers. Then setup again on local instance M. At every screen the step's `note` answers four questions: what did I expect to do here, what did the page make me do, what did I have to already know, what could have been filled in for me.

**Edge walk (B6).** Every screen again, trying the card's five kinds. Each step is tagged with its kind.

| Kind | What is tried |
|---|---|
| `wrong-input` | empty and over-long names, duplicate team and project names, an expiry in the past, a malformed email as member, a wrong issuer address and client id on company sign-in, nonsense in the setup database fields (local), a wrong word in the installer's delete box and an invalid subdomain (simulated cloud) |
| `cancel-halfway` | leave each form half filled and come back; browser Back after a submit; reload during setup's own refresh and skip-then-resume of the quick start (local); close the installer page while tiles run and reopen it (simulated cloud) |
| `empty-state` | every list and page before anything exists: no team, no project, no pack assigned, no audit rows, no update, no client version |
| `second-user` | two browser sessions at once: one deletes or renames what the other is editing; a form opened before the change and sent after it. Both are the same admin, because a dev-mode server has only one user; a second person with other rights is not walked |
| `slow-network` | slow 3G and a 2 s delay on every request: double clicks on submit, pages with no sign of waiting, setup's 3-second refresh (local), the installer's progress stream (simulated cloud) |

For the friction pass the builder reads `~/.hermes/skills/dogfood/adversarial-ux-test/SKILL.md` (opened with Read) for its persona and its filter: an idea is kept only when it costs a real newcomer a click, a wait, a guess or a wrong turn. Its "create tickets" step means drafts only.

### Installer pages on a simulated cloud (B8)

Inside the archive copy, a throwaway `cmd/huntinstaller/main.go` added with `go build -overlay` (never committed anywhere) serves the real installer pages with `launcher.NewInstallerServer` (`internal/launcher/server.go:226`), giving it: an install function that sends the progress steps through the real broker with delays and can be told to fail at a named step; a project picker with two made-up projects, one of which "already has an install"; a state function; the default delete rule. `internal/launcher/server_test.go` and `ui_installer_test.go` show how. Time box: 45 minutes. If it can't be built in that time, the builder stops this task and says so in its report; the orchestrator then asks Justin whether the installer's edge cases are skipped by an amendment. The checker does not let them be skipped silently.

This shows wording, order and error states that the one real run can't. Findings from it carry `"server": "fake-cloud"` and Environment "Local". `[amended 1]` Its pictures of the progress page are also the only pictures of that page in this hunt: with the real install's deployment log they stand in for the picture the real install never got (Amendment 1 after approval).

### The rotation walk of Content & packs (B11)

One hour by the clock, on the hunt's server, as a newcomer to Zayd's workflow: browse the library, customise one item into a company variant, build a pack version (add items, preview, native preview, approve scripts), assign it to a team and a project, read the overview, open third-party content. Happy path once, then as many edge tries (same five kinds) as the hour allows. Arrival on the client: run the existing no-window Sync driver (`~/.hermes/plans/leorna/86bcm901r-ac4/run.sh` and `client-sync.go`) against client `004242c` in a scratch HOME, against a **local** instance, if it builds within 10 minutes; otherwise write `sync-arrival` to `not-walked.json` with the reason. Start and end times go in `walks/rotation/time.json`. Findings carry `"workflow": "content-packs"`, are filed with Workflow = Content & packs and assigned to Zayd.

### Shared DEV (B9, only if Q1 is answered B)

One browser session, the dev sign-in, one read of each page in `scope.json` → `dev_pages`, at most 60 requests, not while a CI run is in progress. No POST, no form, no button on Updates, Client versions, company sign-in, Cloud or Setup, nothing under `/v1/`. The address is read from `docs/deploy/dev-control-plane-cd.md` into a shell variable and never written anywhere. Result: `walks/dev/pages.jsonl` and `walks/dev/healthz.json`.

## Findings: where they are written first

One JSON file per finding in the hunt repo, `findings/F-001.json` and up:

```json
{
  "id": "F-001",
  "workflow": "install-org",
  "kind": "bug",
  "title": "Bug: <what is broken, in one line>",
  "screen": "teams",
  "walk": "edge",
  "edge": "wrong-input",
  "server": "live",
  "environment": "Dev",
  "component": "Admin console",
  "commit": "cde98ce",
  "steps": ["1. …", "2. …"],
  "expected": "…",
  "actual": "…",
  "impact": "who is affected, and whether there is a workaround",
  "evidence": ["walks/edge/shots/017-teams.png"],
  "related": [{"id": "1k5ntztyn15", "how_it_differs": "…"}],
  "root_cause": "optional: file:line, only when it was plain to see",
  "small_fix": true,
  "small_fix_reason": "one sentence, for whoever plans Sprint 12",
  "status": "draft",
  "clickup_id": null,
  "duplicate_of": null,
  "dropped_reason": null,
  "dropped_by": null
}
```

- `kind`: `bug` (it does something wrong, or shows an error a person can't act on) or `idea` (it works, but costs clicks, waiting, guessing or reading). For an idea, `expected` and `actual` hold "what would be easier" and "what it takes today", and the draft carries a user-story sentence and rough acceptance criteria.
- `environment`: "Dev" for what was seen on the hunt's server (with the sentence that it is Justin's own install), "Local" for what was seen only on a local server or the simulated cloud.
- `status`: `draft` → (Gate J1) → `filed` with `clickup_id`, or `duplicate` with `duplicate_of`, or `dropped` with a reason and `dropped_by` (`justin` or `review`).
- Several sightings of one cause are one finding. Nothing is left out for being small.
- `small_fix` is only a hint for the Sprint 12 card. Nothing is fixed here.
- `report/render.mjs` writes, from these files: `drafts/F-001.md` (the exact text to file, in Yan's headings), `report/findings.md` (the table Justin sees at Gate J1) and `report/*.html` (the pages the evidence images are taken from).

**Seen while reading the in-scope pages for this plan** (hints for the walk; each must be seen in the walk before it is a finding):

| # | What | Where | Likely |
|---|---|---|---|
| P1 | No page links to the company sign-in settings. The admin home's link row has 19 links and `/admin/sso` is not one of them; the module's own README tells admins to "open `/admin/sso`" | `internal/web/handler.go:842`; route at `internal/web/sso.go:52`; `internal/sso/README.md:9` | bug |
| P2 | Setup's database step asks for Region, Engine, Node type and Name as free text. Next to Yan's `1k5ntztyn19` (the two paths look uneven), but a different point | `internal/web/setup.go:478-481` | idea, related |
| P3 | The admin home speaks in developer words ("Tenant-isolated session", "one server-resolved tenant") and shows the raw tenant id | `internal/web/handler.go:827`, `:831`, `:841` | idea |
| P4 | The admin home is one sentence of 19 links with no grouping or first steps. Next to Yan's `1k5ntztyn18` (Continue setup is easy to miss) | `internal/web/handler.go:842` | idea, related |

## Click count: the method

- **Main tasks** (Q5 A), each counted from a fixed start to a fixed end:

| Id | Task | Start | End | Where |
|---|---|---|---|---|
| T0 | Install Leorna | the installer's first page | the "installed" page says Leorna is ready (Scaleway's own sign-in pages are not counted) | the real install; the simulated cloud if the second browser could not record it |
| T1 | First run | the first admin page after install | setup says the workspace is ready and one team has a starter pack | the hunt's server |
| T2 | Org | the admin home page | a team exists with one member and one project, and that change is on screen in Change history | the hunt's server |
| T3 | Company sign-in | the admin home page | company sign-in settings are saved | the hunt's server |
| T4 | Updates | the admin home page | a check for a server update has run and one client version is approved | the hunt's server |

- **One click** is one press of a link, button, checkbox, radio button or one choice in a drop-down, on the shortest path a newcomer can follow from what the pages show. Enter to send a form counts as the click on its button.
- **Counted beside it, not inside it:** fields typed or changed (`typed_fields`), pages loaded (`page_loads`), addresses that had to be typed because no link leads there (`typed_addresses`; each is also a finding), and for T0 the waiting time.
- The numbers come from the driver's log: `clicks/<task>.jsonl` has one line per click, and `clicks/baseline.json` holds `{commit, measured, tasks: [{id, name, clicks, typed_fields, page_loads, typed_addresses, log, end_shot, server}]}`. The test compares the table with the log, line for line.
- **The comment on the card** (`clicks/comment.md`, posted by the filer after "file"), plain lines because ClickUp comments don't render tables:

```
Baseline click count for the Sprint 11 hunt — Install, first-run & Org
Measured <date> on main <7-char commit>, on Justin's own fresh install (not the shared DEV server).
T0: <n> clicks, <n> fields typed, <n> pages, <n> min waiting — Install Leorna (<real install | installer pages on a simulated cloud>)
T1: <n> clicks, <n> fields typed, <n> pages — First run: workspace ready, one team has a starter pack
T2: <n> clicks, <n> fields typed, <n> pages — Create a team, add a member, add a project, find it in Change history
T3: <n> clicks, <n> fields typed, <n> pages — Turn on company sign-in
T4: <n> clicks, <n> fields typed, <n> pages — Check for a server update and approve a client version
How counted: shortest path a new admin can follow from the links on screen; one click = one press of a link, button, tick box or list choice; typing is counted separately.
No bug was fixed in this story (Justin's decision, 2026-12-07); findings are filed for triage.
```

The test looks for the words "baseline" and "Sprint 11" and for each `T<n>: <n> clicks` exactly as in the table.

## Nothing is fixed in this story

- No product branch, worktree, PR or `delivery/stories.json` entry is made. The hunt changes no file in either repo.
- The filer writes `fixes.json`: `{"fixed": [], "none": {"reason": "Justin decided on 2026-12-07 that this story hunts and files only", "decided_by": "justin", "date": "2026-12-07"}}`.
- "Nothing was fixed" is proven, not just stated: the filer saves `receipts/filer/pr-search.json` = `{searched, repos, hits}` from `gh pr list -R LeornaAI/<repo> --state all --search "<id> in:title,body"` for this card's id and for every bug it filed, in both repos. The fifth test fails if a hit exists or an id was not searched.
- If someone does fix one of the filed bugs before the story closes, the test fails on purpose; the orchestrator then asks Justin (Q3 again, with that fact).

## Tasks

Builder, step 1. About 6 hours of agent time. One commit per task in the hunt repo, plain `git commit`, Leorna identity (the repo is under `~/Leorna/`).

**B1. Hunt repo and checker (20 min).** `git init -b main ~/Leorna/1k5ntztwv8w-hunt`; root commit = `scope.json` (copy of `evidence/1k5ntztwv8w/planner/proto/scope.json`, with Justin's answers applied), `README.md` (what the repo is, that it is never pushed), `.gitignore` (`node_modules/`). Record the root commit: it is the base for every later script. Second commit = `check/hunt.test.mjs` copied from the proto, plus `check/selftest.test.mjs` and `check/fixture.mjs` (from the proto's `dry-run-fill.mjs`). Proof: `node --test check/hunt.test.mjs` shows the four criterion tests failing with "… is missing" and the `check:` test passing; the self-test passes.
   - `selftest.test.mjs` builds a complete made-up hunt in a temp folder and runs the four tests on it as a child process (`HUNT_ROOT`, `HUNT_RECEIPTS`; delete `NODE_TEST_CONTEXT` from the child's environment): all pass. Then the 13 single changes of the proto's `dry-run.sh` (`probe` lines), each of which must make its named test fail, plus: a screen's step removed; an edge kind never tried; a finding left at `draft`; a dropped finding with no reason; a main task missing from the comment.
   - One more test, `check: walks, click logs and drafts are complete before filing`: the coverage, install-record, known-items and click-log parts of the criterion tests, plus every finding has its required fields and a rendered draft. It must pass at `ready-for-review`, when the criterion tests still fail only for "not filed yet".

**B2. Installer built and dry start (40 min).** As in "The install", points 1–3. Nothing is clicked that reaches the cloud. Proof: the three dry-start lines of the install record are filled.

**B3. The install (30 min plus Justin's sign-in).** Points 4–8. Proof: `walks/live/install.json` with commit `cde98ce…`; the address file exists with mode 600; happy-walk steps for the five installer screens with `"server": "live-install"` (`[amended 1]` for the progress screen these are step 9, a note with no picture, and step 93, the picture of the install's own deployment log, as Amendment 1 after approval allows); `install/record.md` filled; the installer process stopped.

**B4. Local servers and walk driver (45 min).** Proof: both instances answer `/healthz`; instance I reaches "Your workspace is ready"; instance M shows setup not done; a three-step smoke walk on the hunt's server writes three lines and three masked screenshots; the driver fails on a page where an email is deliberately left unmasked.

**B5. Happy walk (45 min).** T1 is counted first, before anything else is created on the server. Proof: a screenshot step for every screen whose `walks` include `happy`, on the server `scope.json` names. `[amended 1]` One exception, by Justin's decision: for `installer-progress` the step on `live-install` is the picture of the real install's deployment log (step 93), and the page itself is pictured on the simulated cloud (steps 88–92). See Amendment 1 after approval.

**B6. Edge walk (60 min).** Proof: a screenshot step for every screen whose `walks` include `edge`, on the server `scope.json` names, and each of the five kinds tagged on at least one step.

**B7. The four known items (15 min).** Look for each on the hunt's server; write `known/known.json`.

**B8. Installer pages on a simulated cloud (45 min, time-boxed).** Steps go into the edge walk with `"server": "fake-cloud"`. `[amended 1]` As built, the T0 count run on the simulated cloud is also in the happy walk, as steps 81–92 with `"server": "fake-cloud"`; steps 88–92 are the progress pictures Amendment 1 after approval names.

**B9. Shared DEV, read only.** Only under Q1 B.

**B10. Click counts (30 min).** T2–T4 on the hunt's server through the driver; T0 from B3 (or B8), T1 from B5. Result: `clicks/T0.jsonl` … `T4.jsonl`, an end screenshot each, `clicks/baseline.json`, `clicks/comment.md`.

**B11. Rotation walk of Content & packs (60 min by the clock).**

**B12. Write up (45 min).** Finding files; both ClickUp lists read again, read-only (`clickup_filter_tasks` on `901423340470` and `901423340471`, closed included), and every draft compared with every task in them; `report/render.mjs` and its outputs; `demo/demo-sheet.md` (the baseline table, the three findings most worth showing).

**B13. Self-check, then stop at `ready-for-review` (15 min).** `node --test check/` (the `check:` tests and the self-test pass; the four criterion tests fail only on "status is draft", "no read-back", "no comment", "fixes.json is missing"); `gitleaks dir ~/Leorna/1k5ntztwv8w-hunt`; every screenshot opened and looked at (tall ones in bands of 1,300 px or less), one line per image in `report/image-check.md`; `git status --porcelain` empty; local servers stopped, the Postgres container removed, the simulated-cloud harness deleted with its archive copy; the installer process confirmed stopped. The hunt's server stays up. Report: head SHA, root commit, counts of bugs and ideas per workflow, what was not walked and why, what exists in the cloud project.

Filer, step 4, after Gate J1 (45 min):

**F1. File.** (a) Apply `<evidence>/justin-j1.json`: reworded titles, drops (`dropped_by: "justin"`); re-render the drafts. (b) Read both ClickUp lists again and mark new duplicates. (c) Create one task per remaining draft as in "How a task is created", with its one image, checked first. (d) Post `clicks/comment.md` as one comment on card `1k5ntztwv8w`. (e) Read everything back into `receipts/filer/`: `task-<id>.json` for every filed or duplicate id (`clickup_get_task` with `custom_fields` and `attachments`), `lists-after-filing.json` (both lists), `card-comments.json`. (f) Set each finding's `status` and `clickup_id`; commit. Nothing else in ClickUp is touched: no status, priority or sprint change.

**F2. The no-fix record.** `fixes.json` and `receipts/filer/pr-search.json` as in "Nothing is fixed". Commit. Proof: all four criterion tests pass.

Finisher, step 6 (40 min):

**H1. Hand-over and records** (see "Docs & records"), the filled teardown list, and the installer reopened on the hunt's folder so Justin can click Delete instance. The finisher checks first that the page names the hunt's project and tells the orchestrator; it never sends the delete itself.

## Evidence and images (folder `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/`)

One image per criterion, each showing the result only: no banner, label, test name or note on the image, and no address, address bar, tenant id, token or email anywhere in it.

| Criterion | Image | What it must show |
|---|---|---|
| first | `findings-install-org.png` | the rendered table of this workflow's findings: id, title, bug or idea, ClickUp id |
| second | `findings-content-packs.png` | the same table for the rotation walk |
| third | `click-baseline.png` | the rendered baseline table, the same numbers as the card comment |
| fourth (live) | none from agents | Justin's demo; `demo/demo-sheet.md` is what he presents from |
| fifth | `ac5-run.png` | a terminal capture of the fifth test's run: command, pass line, `EXIT=0` |
| sixth (live) | none from agents | `live/teardown.json` holds his words and the time |

The walk screenshots stay in the hunt repo as each finding's evidence. `live/server-address.txt` is deleted by the orchestrator when the server is gone. The planner's prototype and dry runs are in `evidence/1k5ntztwv8w/planner/` (`proto/`, `dry-run-logs/`).

## Gates (on every hunt repo head that is handed on)

- `node --test check/` passes for the stage reached (see B13, F2).
- `gitleaks dir ~/Leorna/1k5ntztwv8w-hunt` finds nothing.
- `git -C ~/Leorna/1k5ntztwv8w-hunt status --porcelain` is empty; `git log -1 --pretty=format:'%an <%ae>'` is the Leorna identity; no AI attribution line in any commit.
- The hunt repo has no remote and is never pushed.
- No product-code gate applies: no product file changes.

## Skills

- Every role: `leorna`, then `engineering-best-practices`.
- Builder: `test-driven-development` (the checker and its self-test come first), `webapp-testing` and `playwright` (driving the servers in a real browser), `ux-frontend-workbench` (judging friction), and by Read `~/.hermes/skills/dogfood/adversarial-ux-test/SKILL.md`. Optional for a page that looks hard to use with a keyboard or low contrast: `frontend-accessibility-audit`, **which ends with a "Mandatory Validation and Agent Defect Loop" section**; in this story its findings are filed as findings, not fixed, so the loop's fixer does not apply.
- Reviewers: `requesting-code-review`, `code-review-practice`. Builders, reviewers and fixers first read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md`.
- Filer, finisher: `receiving-code-review`, `git-commit-rules`, and by Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` for uploads.
- Every brief also names the notes `live-server-testing.md` and `own-control-plane-install.md` (server rules, teardown order).

## Choices made

1. The hunt's records live in a local git repo so the standard review and acceptance scripts work unchanged.
2. Findings are drafted first and filed only after Justin has seen the list.
3. **The Windows installer, started by the agent from Ubuntu.** It is the route that worked on this desktop in November, and the installer keeps its state and reuses keys only on Windows. The other route, the installer run inside Ubuntu with its window shown through WSLg, would let one browser tool do everything, but it has never been run, its sign-in would happen in a test build of Chrome that Google may refuse, and it makes four new API keys every run. It is the fallback if the dry start fails.
4. A fresh installer folder and browser profile, so the walk sees what a new admin sees and nothing of November's state. The cost is one sign-in by Justin.
5. Findings seen on the hunt's server carry Environment "Dev" and a sentence that it is Justin's own install, not shared DEV; local-only ones carry "Local". Say if you want "Local" for both.
6. Filed fields are Workflow, Component and Environment, plus the owner as assignee, as the team does. Severity, pillar and priority are left to triage.
7. Exactly one image per filed task.
8. The installer's edge cases run on a simulated cloud: a real install can't be made to fail on demand, and trying it on a real project costs money and keys.
9. The fifth criterion stays agent-checked (Q3 A), with a search that proves nothing was fixed.
10. The sixth criterion is the delete of the server, because it is the one thing only Justin can do that the story must not forget.
11. Rotation findings are filed for Zayd, never fixed.
12. A sign-in through a real identity provider is not walked.

## Assumptions

- "DEV" on the card means the shared team server; a fresh install of the same `main` in dev mode is accepted in its place, as a local server was for Yan.
- Justin's project is empty and in his organisation; region `fr-par`.
- He is at the desktop when the sign-in window opens.
- The organisation has room for up to four more API keys.
- A finding may be about a page just outside the card's list when the journey passes through it (for example the admin home), with the same Workflow.

## Risks

- **The agent-started installer is unproven.** The window may not show, or the pages may not step from a second browser. Covered by the dry start before Justin is called, and by the three "only if it happens" actions.
- **Picking the wrong project** would touch someone else's install. Covered: exact name match or stop; a project that already has an install stops the run; no agent can send a delete.
- **Money and leftovers.** A few euros a day; MongoDB, ClickHouse and API keys have survived deletes before. Covered by the sixth criterion and the teardown list, which names what to check.
- **The API-key limit** may be full again. The installer then fails at its first step; Justin frees keys.
- **A dev-mode server makes anyone who knows its address an admin.** Covered: the address lives in one unsynced file, is masked in every image, and the server is short-lived.
- **An address, email or id leaking** through an image or a log into ClickUp. Covered by masking in the driver, the repo scan test, gitleaks, and looking at every image before it leaves the machine.
- **Noise in the team's lists, or a refile of Yan's items.** Covered by the known-items check, two list reads, the reviewer's comparison, the exact-name test and Gate J1.
- **One install shows one run.** Timing and errors can differ next time; the comment says it is one measurement.
- **Not walked:** a real identity-provider sign-in, a second person with other rights, an in-place server update. Each is named in the card comment. `[amended 1]` Not pictured: the progress page of the real install (Amendment 1 after approval); the card comment names it too, with what stands in for it.
- **Approval prompts.** Each ClickUp create and upload, and each Windows start, may ask Justin; he can allow the tool for the session.

## Files and areas touched

- New, local only: `~/Leorna/1k5ntztwv8w-hunt/` (hunt repo); scratch under `~/.cache/1k5n-b/` and each later role's own `~/.cache/1k5n-<role>/`; on Windows `%LOCALAPPDATA%\Leorna-Hunt-20261207\`.
- Scaleway, in the project Justin named: the resources listed under "What the install creates". Deleted by him.
- `~/Leorna/leorna-control-plane` and `~/Leorna/leorna-client`: read only (`git archive`). No product file is changed.
- ClickUp, only after "file": new tasks in lists `901423340470` and `901423340471`, one comment on `1k5ntztwv8w`. After "post": the closing comment and images on `1k5ntztwv8w`.
- Shared DEV: not contacted (Q1 A).

## Overlap with other stories

- No PR is open in either repo and none has been opened since 2026-11-25. This plan changes no product file, so it collides with nothing.
- The other hunt cards file into the same two lists: Yan (`1k5ntztwv8v`), Zayd (`1k5ntztwv8x`), Youssef (`1k5ntztwv8y`), Christian (`1k5ntztwv8z`). Hence the two list reads and the known-items check.
- The Sprint 12 card `1k5ntztwv91` builds on this hunt's findings and baseline. It is its own story.
- Stale local branches in the control plane from merged stories are not touched.

## Other things found (not part of this story)

1. Main's CI has been red since 2026-11-25: the deploy to shared DEV failed and its roll-back failed with a permission error; the Windows smoke test has not run since. The delivery gate (`scripts/check-story-shippable.py`) blocks every story while main's CI is not green. High for the team; whoever owns the DEV deploy.
2. The "Report a bug" form is inactive and has no Workflow question, while every hunt card tells people to use it. Low; one line to Christian.
3. Bug card `86bd5fx1b` is still "in progress" although its fix (PR #154) merged on 2026-11-25. Low; Zayd's card.
4. `~/Leorna/run-leorna-installer.cmd`, `reopen-leorna-installer.cmd` and `start-leorna-demo.cmd` still pin November's image and saved state. Anyone who double-clicks them installs an old version. Low; delete or re-point them.
5. This card still sits in the ended Sprint 11 list as "to do", and the Sprint 12 card expects improvements "linked at sprint planning" that can only come from this hunt. Low; Justin's to move.
6. No document tells a new admin how to install from nothing (`docs/getting-started.md` is a developer's build guide). To be confirmed in the walk, then filed.
7. The dev sign-in accepts any `next` that starts with one `/` (`internal/web/handler.go:488`); encoded variants were reported to Yan in October. The edge walk tries them on the local server only and files what it finds.
8. Off Windows the installer can't save its state or reuse keys, so every run on a Mac makes new API keys that nothing deletes. This explains the full key limit of 2026-11-06. To be filed from the walk as an installer finding.
9. The shared notes have one line about shared DEV (2026-12-02) but still nothing on the Windows smoke test, company sign-in, v0.2.1-rc.1 or how the team files PI-3 findings. Medium for future agents.

## Docs & records (build and finish update all of these)

- Plan copy: `evidence/1k5ntztwv8w/plan-approved.md` (the orchestrator, at "go"). `[amended 1]` After Amendment 1 the orchestrator keeps the earlier copy as `evidence/1k5ntztwv8w/plan-approved-v1-2026-12-07.md` and installs this amended plan as `plan-approved.md` before the first criterion is judged again.
- Install record: `~/.hermes/plans/leorna/1k5ntztwv8w-install-sheet.md` (filled by the builder, copied into the hunt repo as `install/record.md`; its teardown list filled by the finisher).
- `evidence/1k5ntztwv8w/`: `justin-j1.json`, `live/` (`server-address.txt` until the delete, then `teardown.json`), `review-<n>/`, `verifier/`, `auditor/`, `follow-ups.md`, `handover/` (closing comment draft, image list, team note), `planner/` (already there).
- Hand-off note: `~/.hermes/plans/leorna/1k5ntztwv8w-handoff.md` (state after each step: hunt repo head, whether the server is up, what is filed, what Justin owes).
- Shared notes, written by the main session from the agents' reports: a status line and a "Start here" entry in `leorna-workflow.md`; in `own-control-plane-install.md` → Servers, the hunt's server (by date, with the Windows folder and whether it is deleted) and what the agent-run install proved or disproved; in `live-server-testing.md`, the rule Justin gave for shared DEV; the team's filing format and the two list ids where ClickUp facts are kept; `MEMORY.md` one-liners if a summary changes.
- `~/.hermes/plans/leorna/found-else.md`: the nine items above.
- The card's closing comment (finisher draft, posted on "post"): WHAT WAS DONE / WHAT WAS VERIFIED with one line per criterion, which server was walked, that nothing was fixed, what was not walked, the images above, and what is still owed. `[amended 1]` It also says, in one plain sentence, that the progress page of the real install was not pictured because the PC turned off, and that the install's own log and the same page on a simulated cloud stand in for it. Never a status change.
