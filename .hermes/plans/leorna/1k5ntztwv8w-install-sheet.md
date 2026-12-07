# Install record — Hunt: Install, first-run & Org (1k5ntztwv8w)

**Who fills this: the builder agent that runs the install.** Justin runs nothing and fills nothing (his words, 2026-12-07: "i am not going to run anything you do the running"). The filled copy is saved as `install/record.md` in the hunt repo. No server address, project id, key id or token is ever written here: the address goes only into `~/.hermes/plans/leorna/evidence/1k5ntztwv8w/live/server-address.txt` (mode 600, never synced, never committed).

## What only Justin does (nothing else)

1. **With "go": say the name of the Scaleway project you created.** One line in chat. A name is not a secret.
2. **When the main session says "the sign-in window is open": sign in to Scaleway in that window.** Password, Google and any second factor are typed by you and seen by nobody else. Touch nothing else in that window. Please do it within 5 minutes.
3. **Approve the permission prompts Claude Code shows** (starting the Windows installer from Ubuntu; later the ClickUp creates after you say "file").
4. **At the very end, when the main session says "ready to delete": in the installer window type `delete` and click Delete instance**, then delete the leftovers on the short list you are shown in the Scaleway console. You click every delete; agents never do.

Only if it happens: the installer stops with "quota exceeded" for API keys (the organisation's limit of 100 was full on 2026-11-06). Then you delete old `leorna-db-…` keys in the console and say "retry".

## How the install is started so it lands on current main (for the builder)

Checked by the planner on 2026-12-07, without running anything:

- Current main of the control plane is `cde98ce1fae58301a54b585c882151a47a01b46e`. Its image `ghcr.io/leornaai/control-plane:cde98ce1fae58301a54b585c882151a47a01b46e` exists (`docker manifest inspect`). The installer deploys whatever `LEORNA_PREBUILT_IMAGE` names; with nothing set it deploys `:latest` (`internal/installer/image/image.go:68-85`, `docs/deploy/packaging.md`).
- **Do not use `~/Leorna/run-leorna-installer.cmd`**: it pins November's image `e6a0fe2` and November's saved state.
- The installer is Windows-first (`docs/deploy/packaging.md`): saved state and key reuse work only on Windows (`internal/installer/savedstate/dpapi_other.go`). The Windows route worked on this desktop on 2026-11-12 and 2026-11-13. From Ubuntu, `cmd.exe` starts today (checked), Google Chrome is installed on Windows, and Node is installed on Windows.
- The installer's own code is the same on November's build and on main: of the 21 packages `cmd/launcher` is built from, only `internal/store` and `packages/contracts` changed between `e6a0fe2` and `cde98ce`, plus one library update.

Steps:

1. Build the installer from main: in the archive copy of `cde98ce`, `VERSION=hunt-cde98ce OUT=<scratch>/win bash ./scripts/dist.sh` → `leorna-installer-windows-amd64.exe`. Record its SHA-256 below. (Fallback if the build fails: November's file `%LOCALAPPDATA%\Leorna-Demo-20261112-tG7adr\bin\leorna-installer.exe`, SHA-256 `a9895d2c…7f64801`, same installer code.)
2. Copy it to `%LOCALAPPDATA%\Leorna-Hunt-20261207\bin\leorna-installer.exe`. New folders `installer\` and `logs\` beside it.
3. Start it from Ubuntu with `powershell.exe -NoProfile -ExecutionPolicy Bypass -File <your scratch>\start-installer.ps1`, modelled on `~/.hermes/cache/scratch/leorna-demo-2026-11-12-tG7adr/foreground-installer.ps1`, with exactly these settings and `Start-Process` (not waiting):
   - `LEORNA_IMAGE_SOURCE=prebuilt`
   - `LEORNA_PREBUILT_IMAGE=ghcr.io/leornaai/control-plane:cde98ce1fae58301a54b585c882151a47a01b46e`
   - `LEORNA_RESUME` empty
   - `LEORNA_INSTALL_STATE=%LOCALAPPDATA%\Leorna-Hunt-20261207\installer\install-state.dpapi`
   - `LEORNA_CHROME_PROFILE=%LOCALAPPDATA%\Leorna-Hunt-20261207\installer\chrome-profile` (new and empty: never November's)
   - `LEORNA_DEPLOY_LOG=%LOCALAPPDATA%\Leorna-Hunt-20261207\logs\deployment.log`
   - working folder `…\installer`, output to `…\logs\installer.out.log` and `.err.log`
4. Proof it will land on main: before anything is clicked, `installer.out.log` shows `running at` a 127.0.0.1 address. After the install starts it must show `using prebuilt control-plane image ghcr.io/leornaai/control-plane:cde98ce1…`. After the install, `/healthz` on the new server must report commit `cde98ce1…`. If either differs, stop.
5. Never: read, copy or list the `chrome-profile` folder or the `.dpapi` files; attach to the installer's own browser window; send `POST /install/delete` or any `/install/domain/*` request; pick any project but the one Justin named.

**Not proven until the builder tries it** (the planner ran nothing): that an installer started by an agent through `powershell.exe` shows its window on Justin's screen the way his double-click did in November, and that the installer's pages can be stepped from a second browser. Both are tested in the dry start, before Justin is called.

## Record (the builder fills this in)

- Installer file SHA-256: `3028bc3512a762ea5c8fb40059160d0264859c594d572290831ad7007f321264` (version `hunt-cde98ce`, unsigned)  Built from: archive of control plane `cde98ce` with `scripts/dist.sh` (Go 1.27.4), 2026-12-07 16:36Z  Started (UTC): dry start 16:40:14Z; real run: 16:46:47Z (run 1, cut off by the PC turning off), reruns 17:03:56Z (run 2) and 17:06:12Z (run 3)
- Dry start, before Justin is called (2026-12-07 16:40–16:43Z, started from Ubuntu with `powershell.exe` → `driver/win/start-installer.ps1`): window visible? **yes**: one Chrome window of the hunt's profile, visible, not minimised, in the desktop session (`driver/win/window-check.ps1`, process flags only)  welcome page answers 200? **yes** (`started.json`: `httpReady: true`)  second browser can open it? **yes**: a separate headless Chrome (`playwright-core` on Windows Node, own empty profile) opened `/`, pressed "Access Leorna" and pictured `/providers`.
- Dry start, unexpected: 3 s after the window appeared, its "Access Leorna" and Scaleway tile were pressed by someone at the desktop (not by an agent), and the window went to Scaleway's sign-in (16:40:17Z). Nothing was signed in or minted. Reported to the main session; the agent stopped that installer and its Chrome by process id at 16:43:21Z. The window takes focus when it opens, so whoever sits at the desktop must be told before it opens.
- Image line in the log names `cde98ce…`? **yes**: `[launch] using prebuilt control-plane image ghcr.io/leornaai/control-plane:cde98ce1fae58301a54b585c882151a47a01b46e (skipping local build)` (16:49:15Z)  `/healthz` commit after install: **`cde98ce`** (`status: ok`, full SHA `cde98ce1fae58301a54b585c882151a47a01b46e`, 17:08Z; `/readyz` 200)
- Project picked (name only): **Justin-Test**  Region: **fr-par**. Picked and Install pressed **by Justin himself** in the installer's own window, in all three runs (16:48:56Z, run 2 about 17:04:18Z, 17:06:25Z), each time 3–4 s after the list loaded and before the agent was told or could click. The picker offered 4 projects with the first one, "Default", preselected. The project is proven from the installer's own log: runs 2 and 3 reused the deploy key run 1 minted, and that key's application is named per project.
- **The three runs.** Run 1 (16:46:47Z): Justin signed in (16:47:14 → 16:48:49Z), picked Justin-Test, pressed Install; keys, registry, image and the three databases were done and the control-plane deploy had started (16:53:21Z) when his PC turned off, some time before 16:57Z. The installer saves its resume state only after a run returns, so none was saved and its resume mode could not be used; its supported path for a partial install is a plain rerun, which reuses tagged resources by name and keys by their per-project application. Run 2 (17:03:56Z): the session was remembered (no sign-in asked), Justin picked the project, the deploy key was reused, then the installer's check of the project stopped at 17:04:20Z with "Cannot select one verified installation; check the chosen project and retry" (the log gives no reason; the control-plane container was most likely still finishing its first deploy); the window was closed by 17:04:45Z. Run 3 (17:06:12Z): same start; the check found the finished install and showed "Leorna is installed" (17:06:28Z). Runs 2 and 3 created nothing new.
- **T0 is not counted on the real install**: the pick and Install clicks were Justin's, and runs 2 and 3 did not show a first install's screens (no progress tiles). T0 is counted on the simulated cloud, as the plan allows.

| # | Step | Clicks | Fields typed | Started → done (UTC) | What the page showed; anything confusing, slow or wrong | Screenshot |
|---|---|---|---|---|---|---|
| 1 | What a new admin is told to read before installing | 0 (read at cde98ce in the repo) | 0 | 2026-12-07, about 5 min of reading | README.md sends a reader to the developer guide; docs/deploy/packaging.md is about building release files; cmd/launcher/README.md describes a "Connect scaleway" choice the installer does not show. Nothing says where the installer exe is, what it creates or what it costs (finding F-012) | `walks/happy/shots/069-docs-install.png` |
| 2 | Starting the installer until its first page shows | 0 (started by the agent) | 0 | run 3: 17:06:13.8 → first page served 17:06:15.1 (under 2 s) | Its own Chrome window opened and took focus; a "Restore pages?" bubble showed on it after the dry start's window had been force-stopped | `walks/happy/shots/001-installer-start-welcome.png` (run 3) |
| 3 | First page, then choosing the cloud provider | 2 (Access Leorna, Scaleway), agent's second browser | 0 | run 3: 17:06:16.1 → 17:06:16.9 | Welcome, then the provider page; "COMING SOON" pills overlap the AWS and Google Cloud names at 1280 px (to check in the walk) | `003-installer-start-providers.png` |
| 4 | Scaleway sign-in hand-off | 0 by the agent; Justin's own sign-in | password etc. by Justin, never seen | run 1: waited 16:47:14 → captured 16:48:49Z (1 min 35 s); runs 2–3: remembered, 0 s | The installer page says it is waiting for the sign-in in its window | `005-installer-login-sign-in-started.png` |
| 5 | Choosing the project and region | Justin: project chosen from the list (region already fr-par) | 0 | 16:48:52 → 16:48:56Z | 4 projects listed as "Name (id)", the first ("Default") preselected; nothing shows which project already holds an install | `007-installer-select-project-picker.png` (run 1, after his pick) |
| 6 | Starting the install | Justin: Install Leorna | 0 | 16:48:56Z | — | — |
| 7 | Progress tiles | 0 | 0 | keys 16:48:56 → 16:49:15 (4 minted: deploy, bootstrap, directory, update); registry 16:49:15 → :16; image 16:49:16 (pinned, no build); PostgreSQL 16:49:15 → 16:53:21; MongoDB 16:49:15 → 16:53:01; ClickHouse 16:49:15 → 16:52:02; control plane 16:53:21 → found running 17:06:28 (run 3) | Not pictured: the agent's picture loop had a wrong command line, then the PC turned off. Times are from the installer's own log | — |
| 8 | "Leorna is installed" page | 0 | 0 | 17:06:28Z (run 3) | RUNNING, company domain box with Copy, "Open setup wizard", "Open admin", custom company domain form (`dns_required — …` shows a raw status word), four Ready tiles (control plane, PostgreSQL DB-DEV-S, registry, scoped key) and the Delete box. MongoDB and ClickHouse, which the run made, have no tile | `010-installer-installed-installed.png` |
| 9 | First admin page after install (setup): what it did by itself | 0 | 0 | first admin page 17:15:21Z; setup opened 17:15:26Z (the first T1 attempt) | The server signed the agent in as "Dev Admin" with no sign-in (dev mode, F-008). The admin home said "Setup: 2 of 3 done. Continue setup"; opening /admin/setup loaded the Leorna starter pack 1.3.0 by itself (Change history: pack seed at 17:15:26Z), and from then on the admin home said "Setup complete" (F-003). Database step: the control plane's own database, done by auto-setup. Change history was empty before the agent's walk, so nobody had changed anything first | `walks/happy/shots/011-admin-home.png`, `017-setup.png` |
| 10 | Quick start | 4 (T1: Review setup, Backend starter pack, Assign the starter pack, back to setup) | 1 (team name hunt-backend) | 17:17:27 → 17:18:50Z | "Backend starter pack (version 1) was made the default pack for hunt-backend"; the same page also calls the base pack "Leorna starter pack · version 1.3.0" (F-023). A 245-character team name gets a misleading message on a local server (F-018) | `walks/happy/shots/021-quick-start.png`, `023-setup.png` |

- What was created in the cloud (kinds and counts only, from the log): 1 container registry namespace (holding nothing: the image is pulled from ghcr), 1 Managed PostgreSQL instance, 1 Managed MongoDB instance, 1 ClickHouse (Data Warehouse) deployment, 1 serverless container namespace with 1 control-plane container. All in Justin-Test, fr-par. Nothing more in runs 2 and 3.
- Keys made or reused (counts only): 4 made in run 1 (deploy, bootstrap, directory, update: one IAM application with one policy and one key each; directory is organisation-wide), plus whatever keys the control plane makes for itself; 1 reused in each of runs 2 and 3 (deploy). None from before the hunt.
- Errors or retries: the PC turning off during run 1 (not a memory kill: memory log 3 GB used, no earlyoom kill); run 2's "Cannot select one verified installation; check the chosen project and retry" with no reason in the log; run 3 clean.
- Installer closed after the record (so no Delete button stays open): **yes**, run 3 stopped by its process id at 17:10:08Z with its 10 Chrome processes; none left.

## Teardown list (filled by the finisher, 2026-12-07, for Justin)

Names come from the installer's code at `cde98ce` (`internal/installer/orchestrator/steps.go:68-200`, `internal/installer/scaleway/provisioners.go:119-190`, `registry.go:55`, `internal/launcher/reusekey.go:26-68`, `internal/cloud/scaleway/iam_ensure.go:150-160`): the hunt's install log masks names and gives only kinds. `<project id>` and `<organisation id>` stand for ids shown in the console; they are not written here.

**What the install made, in project Justin-Test, region fr-par** (all tagged as Leorna's):

| # | Kind | Name in the console | Removed by Delete instance? |
|---|---|---|---|
| 1 | Serverless container | `control-plane`, in container namespace `leorna` | yes (container, then namespace) |
| 2 | Managed PostgreSQL | `leorna-cp` (node DB-DEV-S) | yes |
| 3 | Managed MongoDB | `leorna-mongo` | meant to, but **survived the 2026-10-06 delete** (permission error) |
| 4 | Data Warehouse (ClickHouse) | `leorna-clickhouse` | meant to, but **survived the 2026-10-06 delete** (permission error) |
| 5 | Container Registry namespace | `leorna-<project id without dashes>` (empty: the image comes from ghcr) | yes |

**What the install made in Organisation → IAM** (never removed by Delete instance: its code deletes no IAM object, `internal/installer/scaleway/detect.go:102-160`). Each is one application holding one policy (named `<application name>-<8 hex>`) and one API key:

| # | Application | Scope | Note |
|---|---|---|---|
| 6 | `leorna-deploy-<project id>` | project Justin-Test | reused by runs 2 and 3, and by the delete run of 22:55Z (log: "Deploy key reused"; no new key) |
| 7 | `leorna-bootstrap-<project id>` | project Justin-Test | |
| 8 | `leorna-update-<project id>` | project Justin-Test | |
| 9 | `leorna-directory-<organisation id>` | **whole organisation** | One per organisation, shared by name with any other install in it made by this installer. Run 1 replaced its key. Delete it only if no other Leorna install in the organisation is still running; otherwise leave it. |

Older-style names (`leorna-db-…`, `leorna-dir-…`) are not this install's: they come from older installers or from the console's own cloud page, which the hunt never used on this server. If one dated 2026-12-07 shows up, it is this hunt's after all; say so.

**Order, after the agent has reopened the installer on the "Leorna is installed" page:**

- [x] 1. In the installer window: check it names project Justin-Test, type `delete`, click **Delete instance**. Read the message it shows (all deleted, or an error naming what failed).
  - **Done 2026-12-07 by Justin himself (he said so at 22:56Z), not by an agent.** The finisher started the installer at 22:54:36Z and clicked nothing. The installer's own log (`%LOCALAPPDATA%\Leorna-Hunt-20261207\logs\deployment.log`): sign-in remembered 22:55:22Z, project selected 22:55:35Z, deploy key reused 22:55:36Z (the key this folder cached for Justin-Test in run 1, so the project picked was Justin-Test), "Deleting all Leorna resources…" 22:55:52Z, "All Leorna resources deleted" 22:55:59Z; then the window was closed and the installer shut down. "Deleted" there means Scaleway accepted the delete calls; MongoDB and ClickHouse have survived such a run before, so steps 2–7 still matter.
- [ ] 2. Scaleway console → project Justin-Test, fr-par → **Serverless Containers**: no namespace `leorna` (#1).
- [ ] 3. **Managed Databases (PostgreSQL)**: no `leorna-cp` (#2).
- [ ] 4. **MongoDB**: no `leorna-mongo` (#3). If it is still there, delete it by hand.
- [ ] 5. **Data Warehouse (ClickHouse)**: no `leorna-clickhouse` (#4). If it is still there, delete it by hand.
- [ ] 6. **Container Registry**: no `leorna-…` namespace (#5).
- [ ] 7. Organisation → **IAM**: for #6, #7, #8 delete the policy, then the application (its key goes with it). #9 only as its note says.
- [ ] 8. Only if you want it gone: project Justin-Test → Settings → Delete Project. It refuses while resources remain, and its list does not show MongoDB or ClickHouse, so do 4 and 5 first.
- [ ] 9. A day later: billing shows nothing still running for the project.
- [ ] 10. On the desktop, when the delete is done (your call): the Windows folder `%LOCALAPPDATA%\Leorna-Hunt-20261207\` (installer, its saved state and its own browser profile with your Scaleway session) and `~/.cache/1k5n-b/` (the agent's scratch copy of the installer). No agent reads or deletes either.
- [ ] 11. Say "server deleted". The main session saves your words in `evidence/1k5ntztwv8w/live/teardown.json` and deletes `live/server-address.txt`.
