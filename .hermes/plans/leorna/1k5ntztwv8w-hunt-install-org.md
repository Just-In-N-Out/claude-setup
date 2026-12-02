# 1k5ntztwv8w: Hunt: Install, first-run & Org (Sprint 11)

**Status 2026-12-02: plan written, waiting for Justin's "go".** Nothing is built, filed, pushed or posted. Planner: Fable 5.2 high. Pipeline: Full.
Card: [Hunt: Install, first-run & Org](https://app.clickup.com/t/1k5ntztwv8w) · Sprint 11 (11/30 – 12/6) · PI-3 · Pillar Governance · Workflow "Install, first-run & Org" · created by Christian, assigned to Justin · status "to do", no comments.
Base: control plane `origin/main` = `cde98ce1fae58301a54b585c882151a47a01b46e` (2026-11-25, after PR #154); client `origin/main` = `004242ce943999f570dd10becd4ae28938a874e8` (2026-11-17). Both fetched read-only over HTTPS on 2026-12-02. The local main checkouts are behind (`e6a0fe2`, `9657377`); the fast-forward is the builder's first task.

## Questions (answer with letters; ⭐ is what the plan assumes, so a bare "go" needs no re-plan)

**Q1. Which server does the agent walk?** The card says "on DEV". DEV is the team's shared server that CI deploys from `main` (PR #132). It is nobody's personal server, but it is shared, and it can't show a first run because it is already set up.
- A ⭐ Local fresh server for every click + shared DEV, pages read only
- B Same as A, plus one test team and project made on shared DEV
- C Local fresh server only; agents never open shared DEV

Under A the agent signs in on shared DEV through the server's own dev sign-in (it becomes the shared demo admin), opens each in-scope page once, and sends no form. I have not contacted DEV while planning. If B: the builder also creates `hunt-1k5n-team` and `hunt-1k5n-project` there and you delete them afterwards. If C: `scope.json` gets `"dev_pass": false`, task T8 is dropped, and reading the pages on DEV moves to your own walk (Q4).

**Q2. How do findings get into ClickUp?** The standing rule is no ClickUp write unless you ask.
- A ⭐ Agents draft; you approve the list; one batch on "file"
- B "go" also approves filing whatever the review passes
- C Agents only draft; you file them by hand

"file" would cover exactly: one task per approved draft in Bugs or Improvement Ideas (name, description, four fields), at most one image per task, and one comment on this card with the baseline click counts. No status, assignee, priority or sprint change.

**Q3. How are the quick wins built?**
- A ⭐ One branch, one PR, one commit per bug
- B One branch and one PR per bug
- C No fixes this sprint: hunt and file only

Under A the branch is `fix/1k5ntztwv8w-quick-wins` in the control plane and each commit carries its bug's own card ID. If C: the closer writes `fixes.json` with `none` and your name, and AC5 holds with nothing fixed.

**Q4. Your own part: one real install and one real sign-in, about 45 minutes?** No agent can do these: the launcher needs your Scaleway login, and a real company or Google sign-in needs your account.
- A ⭐ Yes, as proposed AC6; you do it when you can
- B Sign-in on DEV only; no real install this sprint
- C Skip both; the card comment says so

A real install costs a few euros until you delete it and uses three of the organisation's 100 IAM keys (they stay after a delete). If B or C: the skipped parts are written as "not walked, Justin's choice" and AC6 is narrowed or removed by a one-line plan amendment.

**Q5. Which main tasks get a baseline click count?** The team compares these numbers at every sprint review.
- A ⭐ Five: install, first run, org, company sign-in, updates
- B Two: first run and org
- C One number for the whole journey

## Playback

Justin owns the "Install, first-run & Org" workflow for PI-3, and Sprint 11 is its Hunt sprint. He asked for the whole Sprint 11 card: walk the workflow twice as a brand-new user (happy path, then edge cases), file every defect in Bugs and every friction point in Improvement Ideas with the Workflow field set, record the baseline click count in a comment on the card, fix the quick wins this sprint, bring the bigger ideas to the Friday sprint review, and spend about an hour walking Zayd's "Content & packs" workflow as a newcomer. His words: "take a look at all the clickups stories for me assigned this week", then "ok do sprint 11".

This is not one code change. It is a hunt (find and record), then a set of fixes whose number nobody knows until the hunt is done. So the plan has two stages: this plan covers the hunt, the filing and the roll-up of the card's five criteria; the fixes get a second, short planning pass once the findings exist (see "The fixes").

## Acceptance criteria

The first five are the card's, in the card's order and words. The sixth is proposed.

- AC1: Workflow walked end to end on DEV; findings filed in Bugs / Improvement Ideas with the Workflow field set. Test: `AC1 both walks cover every in-scope screen and every finding is filed with its Workflow`.
- AC2: Rotation walk of Content & packs done and filed. Test: `AC2 rotation walk of Content and packs is done and filed`.
- AC3: Click count of the main task(s) recorded in a comment (baseline in Sprint 11, before/after later). Test: `AC3 baseline click counts are in a comment on the card`.
- AC4 (live): Sprint-review demo given (before/after, click count). Check: Justin gives the demo at the Friday review from `demo/demo-sheet.md` and says "demo done".
- AC5: Bugs fixed this sprint pass CI and the delivery gate; each closed with a what-was-done / what-was-verified comment. Test: `AC5 every bug fixed this sprint passed CI and the delivery gate and is closed with its comment`.
- AC6 (proposed) (live): Justin walks the two parts no agent can reach (one real install with the launcher, one real sign-in on DEV as himself) from `justin/walk-sheet.md`, and what he reports is added to the findings. Check: Justin says "my walk is done" and `justin/notes.md` holds his notes.

The four tests are `node --test` tests in `check/hunt.test.mjs` of the hunt repo (below). They read the walk logs, the findings and the read-backs from ClickUp and GitHub, so they fail until the work is really done. Only Justin can give the demo, so the fourth criterion is live. The fifth can only turn green after Justin has merged the fix PR, said "post", and set each fixed bug card to complete (agents never change a card's status); it is still an agent-run check, not a live one.

What the first criterion's test counts as "walked on DEV" under Q1 A: every click of both walks happens on a local server built from the exact commit DEV runs; every in-scope admin page is then opened once on DEV and compared; the installer pages are walked against a simulated cloud. The card comment says this in plain words. If Justin wants every click on DEV itself, that is Q1 B.

## How this story runs through the pipeline (for the orchestrator)

The standard scripts need a git repo with a base and a head, and tests that fail on the base. A hunt has no product code, so the hunt's own records live in a small local-only git repo, **the hunt repo** `~/Leorna/1k5ntztwv8w-hunt/` (never pushed, no remote). Its root commit is the base. Proven by the planner's dry run (`evidence/1k5ntztwv8w/planner/dry-run-logs/ac-check-dry-run.log`: `READY FOR THE USER: 4 of 6 ACs proven`, with all four tests failing on the base by their own assertions).

| Step | Who | What | Stops at |
|---|---|---|---|
| 1 | Builder (Opus 5.5 xhigh) | Tasks T1–T12: servers, both walks, installer pages, DEV pass, click counts, rotation walk, findings as drafts | `ready-for-review`, hunt repo head SHA |
| 2 | Review loop | `review-check.sh --repo ~/Leorna/1k5ntztwv8w-hunt --base <root commit> <evidence>`. The reviewer also reproduces every bug draft on its own local server, checks each idea is real friction and not taste, looks for duplicates, and checks every image and text file for addresses, emails and ids | `MOVE ON` |
| 3 | **Gate J1 (Justin)** | The orchestrator shows the table from `report/findings.md` (id, title, bug or idea, severity, where seen, quick-win candidate). Justin answers "file" (all), or names what to drop or reword, and names the quick wins to fix. The answer is saved in `<evidence>/justin-j1.json` | his answer |
| 4 | Filer (fresh agent, Opus 5.5 high) | Task T13: file the approved drafts, post the baseline comment, read everything back | hunt repo head SHA |
| 5 | Planner 2 (Fable 5.2 high) | Only if Justin named quick wins: writes `~/.hermes/plans/leorna/1k5ntztwv8w-quick-wins.md`. That is its own job with the normal code pipeline, started in parallel with step 6 | its own "go" |
| 6 | Finisher-type agent | The demo sheet (`demo/demo-sheet.md`) is refreshed with the filed ids before Friday | Friday 2026-12-04 |
| 7 | Closer (fresh agent, Opus 5.5 high) | Task T14, once the quick-wins PR is merged, posted and its bug cards are complete, or Justin has said "no fixes this sprint" | hunt repo head SHA |
| 8 | Review of the commits since step 2, then verifier, then blind auditor, then `ac-check.sh --repo ~/Leorna/1k5ntztwv8w-hunt --base <root commit> --plan <evidence>/plan-approved.md --reviews <evidence> …` | | `READY FOR THE USER` (demo and Justin's walk owed) or `ALL ACCEPTED` |
| 9 | Finisher (Opus 5.5 high) | Task T15: the card's closing comment draft, images, notes. Posted on "post" | hand-over |

The verifier and the auditor are read-only on the hunt repo. Each makes its **own** read-backs with the ClickUp and `gh` tools into `<evidence>/verifier/receipts/` or `<evidence>/auditor/receipts/` and runs the tests with `HUNT_RECEIPTS=<that folder>`. Each renders its own images. The base run uses the recipe in `ac-verification.md` with only `check/hunt.test.mjs` copied onto the root commit.

When Justin does his own walk (the sixth criterion), the orchestrator sends a short filer round: his notes become drafts, he approves them, they are filed the same way.

Time is short: the sprint review is Friday 2026-12-04 and the sprint ends 2026-12-06. Order inside step 1 is therefore: own workflow and click counts first, rotation walk second, installer pages third. Steps 2–4 should be done by Thursday evening so the baseline is on the card before the demo.

## Facts checked (2026-12-02)

- **The card** has no dependencies, subtasks, checklists or attachments. Its five criteria are quoted above. Follow-on cards on the same workflow, not in scope: Sprint 12 "Polish" `1k5ntztwv91`, Sprint 13 "Harden & release" `1k5ntztwv96`.
- **The PI-3 plan** (ClickUp doc "PI-3 Plan - Refinement & Polish v0.3"): every finding goes through Bugs or Improvement Ideas with the Workflow field set; sprint review is on Friday with "a short demo per workflow showing before and after click counts for its main task"; Justin's Sprint 11 rotation is Content & packs; Yan's rotation this sprint is Justin's workflow, so her findings will land in his queue. Release v0.3.0 is planned around 2026-12-18.
- **DEV** is "the team's shared Scaleway DEV instance": `main` CI deploys every published image to it and then runs the Windows client smoke test against it (`docs/deploy/dev-control-plane-cd.md` on `origin/main`). It runs in dev mode (the smoke API needs `LEORNA_DEV_MODE`), so `GET /dev/login` signs anyone in as the fixed demo admin "Dev Admin" (`internal/auth/service.go:177-184`, `internal/web/handler.go:465`). Its address is in that doc; it matches none of the personal servers in the notes. It must never appear in chat, ClickUp, a PR, a commit or an image.
- **Justin has no server of his own right now.** The last one (2026-11-08) was deleted the same day (`own-control-plane-install.md`, newest status line). `control-plane-test-branch.md` is obsolete since PR #81; install from `main`.
- **A new install runs with** `LEORNA_DEV_MODE=true` and `LEORNA_AUTO_SETUP=true` (`internal/installer/orchestrator/steps.go:160-164`, `internal/launcher/installer_secrets.go:45`), so a brand-new admin lands signed in on `/admin/setup`, which advances by itself.
- **A local server in the browser is proven on this desktop** (`leorna-control-plane-workflow.md`, status lines 2026-10-24, 2026-10-28, 2026-11-10; working script `evidence/86bcm901j/handover/serve.sh.txt`). Present today: Go 1.27.4 at `~/.local/leorna-toolchain`, Docker 29.0.1, Chrome for Testing, Playwright's Chromium 1254 in `~/.cache/ms-playwright`, Node 22, chromedp 0.16 in the Go module cache, gitleaks.
- **The installer pages** are served by `launcher.NewInstallerServer` (`internal/launcher/server.go:226`), which takes its install function, state and project picker as parameters. The launcher has no fake or demo mode of its own. A real run needs a Scaleway login in the launcher's Chrome window.
- **On a dev-mode server every sign-in is the same user**, so a second person with different rights can't be shown on a local server (`leorna-control-plane-workflow.md`, 2026-11-10).
- **The six sibling worktrees named in the brief are all merged**: #112, #119 (+ client #31), #129, #126, #114, #131. No PR is open in either repo.

## ClickUp: where findings go (found read-only)

| Thing | Value |
|---|---|
| Space | Leorna MVP Pilot `90147923832` |
| Bugs list | `901423340470`; statuses reported → to do → in progress → in verification → complete; task type **Bug** (id 1003); name "Bug: <what is broken, in one line>"; leave the status at "reported" |
| Improvement Ideas list | `901423340471`; statuses submitted → under review → refining → to do / declined; task type **User Story** (id 1016); named after the outcome; leave the status at "submitted" |
| Bug template | task `86bd47w74`: What happened / What you expected / Steps to reproduce / Where (Component, Environment, Version or commit, OS) / Evidence / Impact |
| Idea template | task `86bd47w75`: User story / Why now / Rough acceptance criteria (optional) / Notes |
| Workflow field | `e67f4c73-d50e-4794-9658-007c4f4f0de9`: Install, first-run & Org = `e127ec69-2200-4263-b857-aee9fdbaf193`; Content & packs = `59ff1679-7cac-4f11-9879-4f3215e57e46` |
| Component field | `d34e6236-711d-417d-84a5-ce3f6a43b97b`: Control plane `749a9bb3-6c4e-4949-a3b9-1ccaee18ff3b`, Admin console `397ac0e7-170e-43fb-aa29-409c4410b423`, Windows client `0596dbf9-f351-46cc-9fa9-197b993f22fc`, Installer `c4af59bf-cf5d-4c7f-800a-90839333be9e`, CI/CD `70d2364b-9bf4-4cc9-9898-4bc07eabea7f`, Docs `f47d6171-8986-41ff-8bc0-fa0314561574` |
| Environment field | `0a3b9ade-2278-491c-96d3-09f346831f05`: Dev `fe16627a-0ae3-4efc-9142-ebca54a94bb5`, Pilot `96df0f04-adfb-449d-b8f5-1c01f6e4f27c`, Local `b97cf7b3-36ff-40e3-93f3-af73318c859c` |
| Severity field (Bugs only) | `275d436e-5854-4b4e-b8b1-96b7b7e4cdc9`: Blocker `07158721-82f8-4196-982c-35e6b2205e0a`, Major `53451fcc-4148-4e85-ace6-82f33e3d528a`, Minor `4f1fe87e-54b2-43eb-acb4-7c215fb3edf6`, Cosmetic `8ef5b6c8-3f30-4567-a24f-3aceee997f4e` |
| Not set by the hunt | Pillar, Priority Level (MoSCoW), priority, assignee, sprint list: the lists' own text says triage sets them |
| "Report a bug" form | form `2kydmjw4-2774` on the Bugs list. It is **inactive**, has no submissions, and has no Workflow or Severity question. So filing means creating a task of type Bug in the list, which is what the list's own instructions say and how the one existing bug (`86bd5fx1b`) was made |
| Already in the lists | Bugs: `86bd5fx1b` (members see raw JSON; Workflow = Install, first-run & Org; fixed by PR #154 on 2026-11-25, card still "in progress", Zayd's). Improvement Ideas: nothing but the template |

**How a task is created** (filer, after "file"): `mcp__clickup__clickup_create_task` with `list_id`, `name`, `task_type` ("Bug" or "User Story"), `markdown_description` (the rendered draft, in the template's headings) and `custom_fields` as `[{id, value: <option UUID>}]` for Workflow, Component, Environment and, in Bugs, Severity. One call per finding, because the batch operator (`task.create_many`) does not accept markdown. Each call may ask Justin for approval; he can allow the tool for the session. Images go up with `clickup_request_attachment_upload` right before use (tickets last a few minutes) and can never be deleted, so each is looked at first.

## How the hunt is run

### Who walks what

| Part of the journey | Where | Who |
|---|---|---|
| What a new admin is told to read first (README, `docs/deploy/packaging.md`, `cmd/launcher/README.md`) | the repo at the base commit | agent |
| Installer pages: provider pick, Scaleway hand-off page, project and region picker, progress tiles, "installed" page with delete box and custom domain | the real launcher pages on a **simulated cloud** (T7) | agent |
| One real install: launcher, Scaleway login, real waiting times and errors | Justin's own empty Scaleway project | Justin (sixth criterion) |
| `/admin`, `/admin/setup`, `/admin/quick-start`, `/admin/workspace`, `/admin/sso`, `/login`, `/admin/teams` with members, `/admin/projects`, `/admin/audit`, `/admin/updates`, `/admin/client-versions`, `/admin/cloud` | local server, both walks; then each page once on shared DEV, read only | agent |
| A real company or Google sign-in, and what a second person with other rights sees | shared DEV | Justin (sixth criterion) |
| Content & packs: `/admin/library*`, `/admin/packs` (versions, new, edit, fork, preview, native preview, approve scripts), `/admin/packs/assignments`, `/admin/packs/overview`, `/admin/third-party-content`, arrival on the client | local server, one hour | agent |

### The local servers (scratch in `~/.cache/1k5n-b/`, short paths)

1. Source: `git -C ~/Leorna/leorna-control-plane archive <commit> | tar -x -C ~/.cache/1k5n-b/cp`, where `<commit>` is the commit DEV reports (T2), or `cde98ce` when the DEV pass is off. Build with `~/.local/leorna-toolchain/bin/go build -buildvcs=false -o ~/.cache/1k5n-b/run/control-plane ./cmd/control-plane`, with `TMPDIR` and `GOCACHE` under `~/.cache/1k5n-b/`.
2. Database: the builder's own throwaway Postgres container `hunt-1k5n-pg` on a free 127.0.0.1 port (not `leorna-test-pg`, whose port can be reserved by Windows after a restart), password generated inside the script and never on a command line, two databases.
3. Two instances, each with a copy of `config/manifest.example.json` on its own free port, `LEORNA_PUBLIC_BASE_URL=https://pending.leorna.invalid`, a random `LEORNA_SECRET_ENCRYPTION_KEY`, `sslmode=disable`:
   - **Instance I, "as installed"**: `LEORNA_DEV_MODE=true LEORNA_AUTO_SETUP=true`, an empty database. This is what a new admin gets from the installer.
   - **Instance M, "manual setup"**: `LEORNA_DEV_MODE=true` only, an empty database. This shows the setup steps a person has to click.
   Model the script on `evidence/86bcm901j/handover/serve.sh.txt`.
4. The servers stop and the container is removed (`docker rm -f hunt-1k5n-pg`, the builder's own) when the walk ends. Every later role starts its own under its own name and scratch folder.

### The walk driver

A Playwright script in the hunt repo (`driver/`, with `node_modules` outside the repo in `~/.cache/1k5n-b/driver`), launched with Playwright's cached Chromium or Chrome for Testing as `executablePath`. Every action goes through one wrapper that:
- signs in with `/dev/login?next=<path>` and from then on moves **only by clicking what the page offers**; a place that can only be reached by typing an address is itself a finding;
- before each screenshot replaces email-shaped text, UUID-shaped text and any host name on the page with `[email]`, `[id]`, `[host]`, and fails if one is left;
- writes one line per action to `walks/<walk>/steps.jsonl`: `{n, screen, action, label, edge, shot, note, server}`;
- while a main task is being counted, also writes each click, typed field and page load to `clicks/<task>.jsonl`.

If Playwright can't start a browser in the sandbox within 15 minutes, use the chromedp recipe from `leorna-control-plane-workflow.md` (flags `--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage --no-zygote --single-process`), built with `go build -overlay` inside the archive copy. Mutation or heavy runs are not part of this story; any command that dies with exit 137 or 143 is checked against the earlyoom log before it is read as a result.

### The two walks of Justin's workflow

**Happy walk (T5).** In the order of the journey, as someone who has never seen Leorna: read the install text, go through the installer pages, land on setup, take the quick start, open the workspace, rename it, turn on company sign-in, create a team, add a member, create a project, find those changes in Change history, look at Updates, Client versions and Cloud providers. Instance I first, then the setup steps again on instance M. At every screen answer four questions in the step's `note`: what did I expect to do here, what did the page make me do, what did I have to already know, what could have been filled in for me.

**Edge walk (T6).** Every screen again, trying the card's five kinds. Each step is tagged with its kind.

| Kind | What is tried |
|---|---|
| `wrong-input` | empty and over-long names, duplicate team and project names, an expiry in the past, a malformed email as member, a wrong issuer address and wrong client id on company sign-in, nonsense in the setup database fields (region, engine, node type, name), a wrong word in the installer's delete box, an invalid subdomain |
| `cancel-halfway` | leave each form half filled and come back; browser Back after a submit; reload during setup's own refresh; skip the quick start, then resume it; close the installer page while tiles are running and reopen it |
| `empty-state` | every list and page on a server with nothing in it: no team, no project, no pack assigned, no audit rows, no update available, no client version, no cloud connected |
| `second-user` | two browser sessions at once: one deletes or renames what the other is editing; a form opened before the change and sent after it. A second person with other rights is Justin's part |
| `slow-network` | slow 3G and a 2 s delay on every request through the browser's network throttling: double clicks on submit, pages with no sign of waiting, setup's 3-second refresh, the installer's live progress stream |

The edge walk happens only on the local servers and the simulated cloud. Shared DEV is never used for it (the `leorna` skill allows adversarial tests only on Justin's own server).

For the friction pass, the builder reads `~/.hermes/skills/dogfood/adversarial-ux-test/SKILL.md` (a Hermes skill, opened with Read) for its persona and its pragmatism filter: an idea is kept only when it costs a real newcomer a click, a wait, a guess or a wrong turn. Its "create tickets" step means drafts only.

### Installer pages on a simulated cloud (T7)

Inside the archive copy, a throwaway `cmd/huntinstaller/main.go` added with `go build -overlay` (never committed anywhere) serves the real installer pages with `launcher.NewInstallerServer`, giving it: an install function that sends the six progress steps (registry, image, database, mongodb, clickhouse, control-plane) through the real broker with delays, and can be told to fail at a named step; a project picker with two made-up projects, one of which "already has an install"; a state function; the default delete rule. `internal/launcher/server_test.go` and `ui_installer_test.go` show how the tests build the same thing. Time box: 45 minutes. If it can't be built in that time, the installer screens are written to `not-walked.json` with the reason and move to Justin's part, and the builder says so in its report.

This shows wording, order, clicks, empty and error states of the installer pages. It does not show Scaleway's real timing or errors. Findings from it carry `"server": "fake-cloud"` and Environment "Local".

### Shared DEV, read only (T2 and T8, under Q1 A)

- The address is read from `docs/deploy/dev-control-plane-cd.md` into a shell variable inside the script. It is never echoed, logged, written to the hunt repo or shown in an image. Logs say `DEV`.
- T2, first: `GET /healthz` and `GET /readyz` only, to learn the commit DEV runs. It is saved as `walks/dev/healthz.json` (`{"commit": "<40 hex>"}`).
- T8, once the local walks are done: wait until `gh run list -R LeornaAI/leorna-control-plane --branch main --workflow CI --limit 1` shows no run in progress (a deploy and the Windows smoke test use DEV); then one browser session, one page at a time: `/dev/login?next=/admin`, then a GET of each page in `scope.json` → `dev_pages`, plus the Content & packs list pages for the rotation notes. At most 60 requests.
- **Never on DEV:** any POST or form submit, any delete, the buttons on `/admin/updates`, `/admin/client-versions`, `/admin/sso`, `/admin/cloud` and `/admin/setup`, the smoke API, anything under `/v1/`. The sign-in's own session is the only thing the pass leaves behind.
- For each page: status, a masked screenshot, and a note on what differs from the local server (real cloud connection, real update feed, real directory of people, long lists). A difference that is a defect or friction becomes a finding with Environment "Dev".
- If dev sign-in is off on DEV (404), or the demo admin's workspace there is empty, stop the pass, record why in the report, and the orchestrator asks Justin: the choice between his own pass and turning the DEV pass off is his.

### The rotation walk of Content & packs (T10)

One hour by the clock, on instance I, as a newcomer to Zayd's workflow: browse the library, customise one item into a company variant, build a pack version (add items, preview, native preview, approve scripts), assign it to a team and a project, read the overview, open third-party content. Happy path once, then as many edge tries (same five kinds) as the hour allows. Arrival on the client: run the existing no-window Sync driver (`~/.hermes/plans/leorna/86bcm901r-ac4/run.sh` and `client-sync.go`) against client `004242c` in a scratch HOME if it builds within 10 minutes; otherwise write `sync-arrival` to `not-walked.json` with the reason. Start and end times go in `walks/rotation/time.json`. Findings carry `"workflow": "content-packs"` and are filed with Workflow = Content & packs, so they land in Zayd's queue. No quick-win fixes are made in Zayd's workflow.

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
  "server": "local",
  "environment": "Local",
  "component": "Admin console",
  "severity": "Minor",
  "commit": "<the commit the server was built from>",
  "steps": ["1. …", "2. …"],
  "expected": "…",
  "actual": "…",
  "impact": "who is affected, and whether there is a workaround",
  "evidence": ["walks/edge/shots/017-teams.png"],
  "root_cause": "optional: file:line, only when it was plain to see",
  "quick_win": true,
  "quick_win_reason": "one sentence: what would change and how small it is",
  "status": "draft",
  "clickup_id": null,
  "duplicate_of": null,
  "dropped_reason": null,
  "dropped_by": null,
  "source": "agent"
}
```

- `kind`: `bug` (it does something wrong, or shows an error a person can't act on) or `idea` (it works, but costs clicks, waiting, guessing or reading). For an idea, `expected` and `actual` hold "what would be easier" and "what it takes today", `severity` is left out, and the draft uses the idea template with a user story sentence.
- `status`: `draft` → (Gate J1) → `filed` with `clickup_id`, or `duplicate` with `duplicate_of`, or `dropped` with a reason and `dropped_by` (`justin` or `review`).
- Severity follows the list's guide: Blocker = blocks the pilot or loses data; Major = a core flow is broken with no workaround; Minor = broken with a workaround; Cosmetic.
- Several sightings of one cause are one finding. Nothing is left out for being small: the card says every defect and every friction point.
- `report/render.mjs` writes, from these files: `drafts/F-001.md` (the exact text to file, in the template's headings, with "Version or commit" filled in and no address), `report/findings.md` (the table Justin sees at Gate J1) and `report/*.html` (the pages the evidence images are taken from).

**Quick-win candidate** (`quick_win: true`) means all of these hold: the change is wording, a default value, a missing link or an obviously wrong message or state on one page; it sits in page code under `internal/web/` or `internal/launcher/ui*.go`; about 40 changed lines or fewer, tests aside; no migration, no change to the OpenAPI file, no change to sign-in, sessions, tenant or admin checks, no `.github/` file, no new dependency; a test on the rendered page can fail without it. Anything that changes the order of steps, removes a screen or adds a setting is a bigger idea and goes to sprint review. Justin picks which candidates are fixed at Gate J1.

## Click count: the method

- **Main tasks** (Q5 A), each counted from a fixed start to a fixed end:

| Id | Task | Start | End |
|---|---|---|---|
| T0 | Install Leorna | the launcher's first page | "installed" page shows the server is ready (simulated cloud; Scaleway's own login pages are not counted) |
| T1 | First run | the first admin page after install (instance I) | setup says the workspace is ready and one team has a starter pack |
| T2 | Org | the admin home page | a team exists with one member and one project, and that change is on screen in Change history |
| T3 | Company sign-in | the admin home page | company sign-in settings are saved |
| T4 | Updates | the admin home page | a check for a server update has run and one client version is approved |

- **One click** is one press of a link, button, checkbox, radio button or one choice in a drop-down, on the shortest path a newcomer can follow from what the pages show. Enter to send a form counts as the click on its button.
- **Counted beside it, not inside it:** fields the person must type or change (`typed_fields`), pages loaded (`page_loads`), and how many times an address had to be typed because no link leads there (`typed_addresses`; each is also a finding).
- The numbers come from the driver's log, never from memory: `clicks/<task>.jsonl` has one line per click, and `clicks/baseline.json` holds `{commit, measured, tasks: [{id, name, clicks, typed_fields, page_loads, typed_addresses, log, end_shot, server}]}`. The third criterion's test compares the table with the log, line for line.
- **The comment on the card** (`clicks/comment.md`, posted by the filer after "file"), plain lines because ClickUp comments don't render tables:

```
Baseline click count, Sprint 11 — Install, first-run & Org
Measured <date> on main <7-char commit>.
T0: <n> clicks, <n> fields typed, <n> pages — Install Leorna (installer pages; cloud simulated)
T1: <n> clicks, <n> fields typed, <n> pages — First run: workspace ready, one team has a starter pack
T2: <n> clicks, <n> fields typed, <n> pages — Create a team, add a member, add a project, find it in Change history
T3: <n> clicks, <n> fields typed, <n> pages — Turn on company sign-in
T4: <n> clicks, <n> fields typed, <n> pages — Check for a server update and approve a client version
How counted: shortest path a new admin can follow from the links on screen; one click = one press of a link, button, tick box or list choice; typing is counted separately.
```

The test looks for the words "baseline" and "Sprint 11" and for each `T<n>: <n> clicks` exactly as in the table. When Justin has done a real install, his own T0 number is added as a second comment line by the next filer round.

## The fixes (stage 2): what is planned now, what waits for the findings

**Planned now**
- One branch `fix/1k5ntztwv8w-quick-wins` in the control plane, from the then-current `origin/main`, in a worktree at `~/Leorna/1k5ntztwv8w-quick-wins` (Q3 A). The repo's own recent bug work uses `fix/<id>-…` branches and `fix(<id>): …` commits (#133, #134, #143, #145, #154), so this follows the repo rather than the skill's `feat/` wording; said under Choices.
- One commit per fix, `fix(<the bug's own card id>): …`. The bug's own id, because the delivery gate and the closing comment are per card.
- One PR, title `fix(1k5ntztwv8w): Sprint 11 quick wins for Install, first-run & Org`. Its body lists the bug ids.
- `delivery/stories.json`: one entry per fixed card, each naming the same PR, plus an entry for `1k5ntztwv8w`; appended as text at the end; the PR number goes in after the PR opens (one small commit).
- The fifth criterion is then checked per fixed card: `gh pr view <n> --json state,mergedAt,mergeCommit,statusCheckRollup` shows MERGED with a green "Go quality gates"; `python3 scripts/check-story-shippable.py <card id>` from the control-plane root exits 0 after main's push CI has finished (it prints BLOCKED while any open PR names the id, or while main's CI is running); the card has a WHAT WAS DONE / WHAT WAS VERIFIED comment (posted on "post", after the merge); the card is "complete" (Justin's click).
- Gates on the branch: control plane `make check` and `bash ./scripts/test-module-add.sh`, no `.github/` path in `git diff --name-only origin/main...HEAD`, and before a PR the branch must contain `origin/main` (branch protection).
- A fix that turns out not to be quick (it needs anything on the "not a quick win" list above) leaves the branch and stays a filed finding for Sprint 12.
- A finding that needs the client or the launcher's Windows packaging is not a quick win this sprint.

**Needs the second planning pass (planner 2, after Gate J1)**
- Which findings, their root cause with file and line (`systematic-debugging`), one numbered criterion and one named Go test per fix, the screenshot per fix (before and after of the page), the task list, and whether the job runs Full or Mini (Justin picks; for three or fewer wording fixes Mini is the likely recommendation).
- Whether any pick touches a file another owner's hunt is changing this week (see Overlap).

**Seen while reading the in-scope pages for this plan** (not filed, not confirmed: each must be seen in the walk first):

| # | What | Where | Likely |
|---|---|---|---|
| P1 | No page links to the company sign-in settings. The admin home's link row has 19 links and `/admin/sso` is not one of them; the module's own README tells admins to "open `/admin/sso`" | `internal/web/handler.go:842`; route only at `internal/web/sso.go:52`; `internal/sso/README.md:9` | bug, quick-win candidate |
| P2 | Setup's database step asks for Region, Engine, Node type and Name as free text (pre-filled `fr-par`, `postgres`, `DB-DEV-S`, `leorna-db`) | `internal/web/setup.go:478-481` | idea |
| P3 | The admin home speaks in developer words: "Tenant-isolated session", "Your sign-in is connected to one server-resolved tenant.", and shows the raw tenant id | `internal/web/handler.go:827`, `:831`, `:841` | idea, wording part is a quick-win candidate |
| P4 | The admin home is one sentence of 19 links with no grouping or order of first steps | `internal/web/handler.go:842` | idea, bigger |

## Tasks

Builder, step 1. Estimated 4 to 5 hours of agent time. One commit per task in the hunt repo, plain `git commit`, Leorna identity (the repo is under `~/Leorna/`).

**T1. Prepare (20 min).** (a) In each main checkout, if it is on `main` with no tracked changes: `git merge --ff-only origin/main` (control plane to `cde98ce`, client to `004242c`); if it refuses, stop and report. (b) `git init -b main ~/Leorna/1k5ntztwv8w-hunt`; root commit = `scope.json` (copy of `evidence/1k5ntztwv8w/planner/proto/scope.json`, with Justin's answers to Q1 and Q5 applied), `README.md` (what the repo is, that it is never pushed), `.gitignore` (`node_modules/`). Record the root commit: it is the base for every later script. (c) Second commit = `check/hunt.test.mjs` copied from `evidence/1k5ntztwv8w/planner/proto/check/hunt.test.mjs`, plus `check/selftest.test.mjs` and `check/fixture.mjs` (from the proto's `dry-run-fill.mjs`). Proof: `node --test check/hunt.test.mjs` shows the four criterion tests failing with "… is missing" and the `check:` test passing; `node --test check/selftest.test.mjs` passes.
   - `selftest.test.mjs` builds a complete made-up hunt in a temp folder and runs the four tests on it as a child process (`HUNT_ROOT`, `HUNT_RECEIPTS`; delete `NODE_TEST_CONTEXT` from the child's environment): all pass. Then one change at a time, each must make the named test fail: a screen's step removed; an edge kind never tried; a DEV page missing; a filed finding with the other workflow's option; a bug filed in the ideas list; a finding left at `draft`; a dropped finding with no reason; a main task missing from the comment; a click log one line short; a PR that is open; a gate log with BLOCKED; a bug card not complete; a closing comment without WHAT WAS VERIFIED; `fixed` empty with no `none`.
   - Add one more test, `check: walks, click logs and drafts are complete before filing`: the coverage and click-log parts of the criterion tests, plus every finding has its required fields and a rendered draft. It must pass at `ready-for-review`, when the criterion tests still fail only for "not filed yet".

**T2. What DEV runs (5 min; Q1 A or B).** As in "Shared DEV, read only". Result: `walks/dev/healthz.json`. If DEV's commit is not `cde98ce`, build the local servers from DEV's commit and say so in the report.

**T3. Local servers (30 min).** As in "The local servers". Proof: both instances answer `/healthz`; instance I reaches "Your workspace is ready" after `/admin/setup` is polled; instance M shows "1 of 3 steps done".

**T4. Walk driver (30 min).** As in "The walk driver". Proof: a three-step smoke walk writes three lines and three masked screenshots, and the driver fails on a page where an email is deliberately left unmasked.

**T5. Happy walk (45 min).** Proof: `walks/happy/steps.jsonl` has a screenshot step for every screen whose `walks` include `happy`; the two `justin_only` screens are in `walks/happy/not-walked.json`.

**T6. Edge walk (60 min).** Proof: every screen whose `walks` include `edge` has a screenshot step, and each of the five kinds is tagged on at least one step.

**T7. Installer pages on a simulated cloud (45 min, time-boxed).** Its steps go into the same two walk logs with `"server": "fake-cloud"`.

**T8. Shared DEV, read only (20 min; Q1 A or B).** Result: `walks/dev/pages.jsonl`, one `{screen, status, shot, differs}` line per page.

**T9. Click counts (30 min).** The five main tasks, each run once from its start to its end on a fresh instance, through the driver. Result: `clicks/T0.jsonl` … `clicks/T4.jsonl`, an end screenshot each, `clicks/baseline.json`, `clicks/comment.md`.

**T10. Rotation walk of Content & packs (60 min by the clock).** As above. Result: `walks/rotation/steps.jsonl`, `time.json`, findings with `"workflow": "content-packs"`.

**T11. Write up (40 min).** Findings files; duplicates checked against both ClickUp lists, read-only (`clickup_filter_tasks` on `901423340470` and `901423340471`, closed included), because Yan's rotation and Christian's reports land in the same queue; `report/render.mjs` and its outputs; `justin/walk-sheet.md` (one page: the steps of a real install and of a real sign-in on DEV, what to look at, where to drop notes and screenshots); `demo/demo-sheet.md` (the baseline table, the three findings most worth showing, the quick wins proposed).

**T12. Self-check, then stop at `ready-for-review` (15 min).** `node --test check/` (the `check:` tests and the self-test pass; the four criterion tests fail only on "status is draft", "no read-back", "no comment", "fixes.json is missing"); `gitleaks dir ~/Leorna/1k5ntztwv8w-hunt`; every screenshot opened and looked at (tall ones in bands of 1,300 px or less), with a line per image in `report/image-check.md`; `git status --porcelain` empty; servers stopped, the Postgres container removed, the simulated-cloud harness deleted with its archive copy. Report: head SHA, root commit, counts of bugs and ideas per workflow, quick-win candidates, what was not walked and why.

Filer, step 4, after Gate J1 (30 to 45 min):

**T13. File.** (a) Apply `<evidence>/justin-j1.json`: reworded titles, drops (`dropped_by: "justin"`), quick-win picks (`quick_win_picked: true`); re-render the drafts. (b) Re-read both ClickUp lists and mark new duplicates. (c) Create one task per remaining draft as in "How a task is created"; upload at most one image per task, the one that shows the problem, checked first. (d) Post `clicks/comment.md` as one comment on card `1k5ntztwv8w`. (e) Read everything back into `receipts/filer/`: `task-<id>.json` for every filed or duplicate id (`clickup_get_task` with `custom_fields`), `card-comments.json` (`clickup_get_task_comments`), and compare each task's attachments with the local file sizes. (f) Set each finding's `status` and `clickup_id`; commit. Proof: the first three criterion tests pass; the fifth still fails on "fixes.json is missing". Nothing else in ClickUp is touched.

Closer, step 7 (20 min):

**T14. The roll-up for the fifth criterion.** Write `fixes.json`: `{"fixed": [{"finding", "clickup_id", "repo", "pr"}]}`, or `{"fixed": [], "none": {"reason", "decided_by": "justin", "date"}}` when Justin chose no fixes. For each fixed card save into `receipts/filer/`: `pr-<n>.json` (the `gh pr view` JSON), `shippable-<id>.log` (the command, its output, a last line `EXIT=<code>`), `task-<id>.json`, `comments-<id>.json`. Commit. Proof: all four criterion tests pass. If a bug card is not yet complete, say which, and stop: Justin closes cards.

Finisher, step 9 (30 min):

**T15. Hand-over and records** (see "Docs & records").

## Evidence and images (folder `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/`)

One image per criterion, each showing the result only: no banner, label, test name or note on the image, and no address, address bar, tenant id, token or email anywhere in it.

| Criterion | Image | What it must show |
|---|---|---|
| first | `findings-install-org.png` | the rendered table of this workflow's findings: id, title, bug or idea, severity, ClickUp id |
| second | `findings-content-packs.png` | the same table for the rotation walk |
| third | `click-baseline.png` | the rendered baseline table, the same numbers as the card comment |
| fourth (live) | none from agents | Justin's demo; `demo/demo-sheet.md` is what he presents from |
| fifth | `ac5-run.png` | a terminal capture of the fifth test's run: command, pass line, `EXIT=0` |
| sixth (live) | none from agents | Justin's notes and screenshots in `justin/` |

The walk screenshots stay in the hunt repo as each finding's evidence. The verifier and the auditor render their own copies of these pages from the repo data into their own folders. The planner's dry run and prototype are in `evidence/1k5ntztwv8w/planner/` (`proto/`, `dry-run-logs/`).

## Gates (on every hunt repo head that is handed on)

- `node --test check/` passes for the stage reached (see T12, T13, T14).
- `gitleaks dir ~/Leorna/1k5ntztwv8w-hunt` finds nothing.
- `git -C ~/Leorna/1k5ntztwv8w-hunt status --porcelain` is empty; `git log -1 --pretty=format:'%an <%ae>'` is the Leorna identity; no AI attribution line in any commit.
- The hunt repo has no remote and is never pushed.
- Product-code gates (`make check` and the rest) belong to the quick-wins job, not to this one.

## Skills

- Every role: `leorna`, then `engineering-best-practices`.
- Builder (step 1): `test-driven-development` (the checker and its self-test come first), `webapp-testing` and `playwright` (driving the local servers in a real browser), `ux-frontend-workbench` (judging friction), and by Read `~/.hermes/skills/dogfood/adversarial-ux-test/SKILL.md`. Optional for a page that looks hard to use with a keyboard or low contrast: `frontend-accessibility-audit`, **which ends with a "Mandatory Validation and Agent Defect Loop" section**; in this story its findings are filed as findings, not fixed, so the loop's fixer does not apply.
- Reviewers: `requesting-code-review`, `code-review-practice`. Builders, reviewers and fixers first read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md`.
- Filer, closer, finisher: `receiving-code-review`, `git-commit-rules`, and by Read `~/.hermes/skills/productivity/clickup-operations/SKILL.md` for uploads.
- Planner 2 (quick wins): `implementation-planning`, `systematic-debugging`. Its builder: `test-driven-development`, `frontend-ui-repair` (**ends with the Mandatory Validation and Agent Defect Loop**), `security-best-practices` only if a pick touches a guarded page. `multi-tenant-auth-management`, `api-contract-drift-guard` and `backend-data-migrations` (the last two **end with the loop**) should not be needed, because a quick win may not touch sign-in, the OpenAPI file or a migration; if one is needed, the pick is not a quick win.

## Choices made

1. The hunt's records live in a local git repo so the standard review and acceptance scripts work unchanged. Alternative: a special path for stories without code; that would need script changes.
2. Findings are drafted locally first and filed only after Justin has seen the list (Q2 A), because they appear in the team's queue under his name and can't be taken back quietly.
3. Every click happens on a local server built from DEV's commit; shared DEV is only read (Q1 A). Edge cases include deletes, bad input and slow-network double submits, which don't belong on a server five people and CI share.
4. The installer pages are walked on a simulated cloud. The real install is Justin's.
5. The filed fields are Workflow, Component, Environment and Severity. Pillar, priority and owner are left to triage, as the lists' own text says.
6. One image per filed task at most, because ClickUp attachments can't be deleted.
7. Quick wins: one branch, one PR, one commit per bug, branch named `fix/…` like the repo's recent bug work (the `leorna` skill says `feat/<id>-<desc>`; say if you want that instead).
8. Each fix carries its bug's own card id; the hunt card id names the branch and the PR.
9. The fifth criterion is agent-checked, not live, although it waits on Justin's merge, "post" and closing of the cards.
10. The "Report a bug" form is not used: it is inactive and has no Workflow question.
11. Rotation findings are filed, never fixed, by this story.

## Assumptions

- "DEV" on the card is the shared team server from `docs/deploy/dev-control-plane-cd.md`.
- Dev sign-in is on there (the doc says the smoke API needs dev mode). Checked first thing in T8, not during planning.
- "Closed" in the fifth criterion means the bug card's status is "complete".
- The sprint review is Friday 2026-12-04 (the PI-3 plan says "Sprint review (Friday)").
- A finding seen only on the local server is filed with Environment "Local"; one also seen on DEV with "Dev".
- The hunt may file findings about pages just outside the card's list when the journey passes through them (for example the admin home), with the same Workflow.

## Risks

- **A local server is not DEV.** No real cloud, update feed, directory or volume of data. Covered by the read-only DEV pass and Justin's own walk; the card comment says which numbers came from where.
- **Agent traffic on a shared server.** Kept to GETs, one session, at most 60 requests, not while CI deploys or the smoke test runs.
- **An address, email or id leaking** through an image or a log into ClickUp. Covered by masking in the driver, the repo scan test, gitleaks, and looking at every image before it leaves the machine.
- **Noise in the team's lists.** Covered by the pragmatism filter, merging same-cause sightings, the reviewer's check, and Gate J1.
- **Time.** Two days to the demo, four to the end of the sprint. The baseline comment and the filing come first; fixes that aren't merged by 2026-12-06 stay filed for Sprint 12, and the fifth criterion then covers only what was fixed.
- **Five owners hunt in the same admin pages this week.** A quick win can collide with someone else's. The quick-wins plan checks open PRs and the Bugs list again before each pick; `delivery/stories.json` conflicts resolve by appending.
- **Approval prompts.** Each ClickUp create and upload may ask Justin; a large batch means many prompts unless he allows the tool for the session.
- **The simulated cloud may hide real installer problems** (waiting times, quota errors such as the full IAM key quota of 2026-11-06, which the progress page never showed). Those are on Justin's walk sheet by name.
- **`check-story-shippable.py`** blocks while any open PR's text names a card id, and passes on an empty PR list: the closer checks the entry lists the PR before trusting a pass.

## Files and areas touched

- New, local only: `~/Leorna/1k5ntztwv8w-hunt/` (hunt repo); scratch under `~/.cache/1k5n-b/` and each later role's own `~/.cache/1k5n-<role>/`.
- `~/Leorna/leorna-control-plane` and `~/Leorna/leorna-client` main checkouts: fast-forward only (T1). No product file is changed by this plan.
- ClickUp, only after "file": new tasks in lists `901423340470` and `901423340471`, one comment on `1k5ntztwv8w`. After "post": the closing comment and images on `1k5ntztwv8w`.
- Shared DEV: read only.
- Stage 2 (its own plan): page code under `internal/web/` and `internal/launcher/ui*.go`, their tests, `delivery/stories.json`.

## Overlap with other stories

- The six worktrees named in the brief (`86bcm927y`, `86bcm9284`, `86bcm928e`, `86bcm928p`, `86bcm928t`, `86bcxnykn`) are all merged; no PR is open in either repo (checked 2026-12-02). This plan changes no product file, so it runs in parallel with anything.
- The real overlap is ahead: the other four hunt cards (`1k5ntztwv8v` Yan, `1k5ntztwv8x` Zayd, `1k5ntztwv8y` Youssef, `1k5ntztwv8z` Christian) will produce quick-win PRs in the same admin console this week, and Yan walks Justin's workflow as her rotation. The quick-wins plan must re-read open PRs and the Bugs list at its own planning time.
- Stale local branches in the control plane, each one commit ahead of `origin/main` and from merged stories: `feat/86bccndx6-custom-company-domain`, `feat/86bcm901b-prompts-collection`, `feat/86bcm927y-integrations-catalog-tiles`, `feat/86bcm9284-source-repin`, `feat/86bcm928t-integration-governance-usage`. Not touched.

## Other things found (not part of this story)

1. The "Report a bug" form (`2kydmjw4-2774`) is inactive, has no submissions and lacks Workflow and Severity questions, while the card and the PI-3 plan tell everyone to use it. Low; worth one line to Christian.
2. Bug card `86bd5fx1b` is still "in progress" although its fix (PR #154) merged on 2026-11-25. Low; Zayd's card.
3. The shared notes have no entry after 2026-11-13: the shared DEV server (PR #132), the Windows smoke test, company sign-in (#125, #145), v0.2.1-rc.1 and the PI-3 intake lists are not in `leorna-workflow.md` or `live-server-testing.md`. Medium for future agents: the server rules there speak only of personal servers.
4. Both main checkouts are behind GitHub (`e6a0fe2` vs `cde98ce`; `9657377` vs `004242c`). Low; T1 fixes it.
5. `docs/getting-started.md` is a developer's build guide; no document found so far tells a new admin how to install from nothing. To be confirmed in the walk, then filed as a finding (Component: Docs).
6. `/dev/login?next=` open-redirect variants noted on 2026-10-06 (`own-control-plane-install.md`) were "told to Yan"; the handler today accepts any `next` that starts with a single `/` (`internal/web/handler.go:488`). Whether the encoded variants still pass was not tested here. Medium; the edge walk tries it on the local server and files it if it does.

## Docs & records (build and finish update all of these)

- Plan copy: `evidence/1k5ntztwv8w/plan-approved.md` (the orchestrator, at "go").
- `evidence/1k5ntztwv8w/`: `justin-j1.json`, `review-<n>/`, `verifier/`, `auditor/`, `follow-ups.md`, `handover/` (closing comment draft, image list, team note), `planner/` (already there).
- Hand-off note: `~/.hermes/plans/leorna/1k5ntztwv8w-handoff.md` (state after each step: hunt repo head, what is filed, what Justin owes, the quick-wins job's state).
- Shared notes, written by the main session from the agents' reports: a status line and a "Start here" entry in `leorna-workflow.md` (card, hunt repo path and head, filed ids, the quick-wins job, what is owed); the facts about shared DEV and its read-only rule in `live-server-testing.md`; the ClickUp intake lists and field ids where `clickup-evidence.md` or `leorna-workflow.md` keeps ClickUp facts; `MEMORY.md` one-liners if a summary changes.
- `~/.hermes/plans/leorna/found-else.md`: the six items above.
- Stage 2 only: `delivery/stories.json` in the control plane (entries per fixed card and for `1k5ntztwv8w`), the PR text, the review prompt, the team message, each bug card's closing comment draft.
- The card's closing comment (finisher draft, posted on "post" once the quick-wins PR is merged, or straight away if nothing was fixed): WHAT WAS DONE / WHAT WAS VERIFIED with one line per criterion, the images above, and what is still owed. Never a status change.
