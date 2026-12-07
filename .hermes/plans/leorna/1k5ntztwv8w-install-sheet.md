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

- Installer file SHA-256: `3028bc3512a762ea5c8fb40059160d0264859c594d572290831ad7007f321264` (version `hunt-cde98ce`, unsigned)  Built from: archive of control plane `cde98ce` with `scripts/dist.sh` (Go 1.27.4), 2026-12-07 16:36Z  Started (UTC): dry start 16:40:14Z; real run: ______
- Dry start, before Justin is called (2026-12-07 16:40–16:43Z, started from Ubuntu with `powershell.exe` → `driver/win/start-installer.ps1`): window visible? **yes**: one Chrome window of the hunt's profile, visible, not minimised, in the desktop session (`driver/win/window-check.ps1`, process flags only)  welcome page answers 200? **yes** (`started.json`: `httpReady: true`)  second browser can open it? **yes**: a separate headless Chrome (`playwright-core` on Windows Node, own empty profile) opened `/`, pressed "Access Leorna" and pictured `/providers`.
- Dry start, unexpected: 3 s after the window appeared, its "Access Leorna" and Scaleway tile were pressed by someone at the desktop (not by an agent), and the window went to Scaleway's sign-in (16:40:17Z). Nothing was signed in or minted. Reported to the main session; the agent stopped that installer and its Chrome by process id at 16:43:21Z. The window takes focus when it opens, so whoever sits at the desktop must be told before it opens.
- Image line in the log names `cde98ce…`? ___  `/healthz` commit after install: ______ (7 characters)
- Project picked (name only): ______  Region: ______

| # | Step | Clicks | Fields typed | Started → done (UTC) | What the page showed; anything confusing, slow or wrong | Screenshot |
|---|---|---|---|---|---|---|
| 1 | What a new admin is told to read before installing | | | | | |
| 2 | Starting the installer until its first page shows | | | | | |
| 3 | First page, then choosing the cloud provider | | | | | |
| 4 | Scaleway sign-in hand-off (Justin signs in; the agent records only how long the installer waited and what its own page said meanwhile) | | | | | |
| 5 | Choosing the project and region | | | | | |
| 6 | Starting the install | | | | | |
| 7 | Progress tiles: one line per tile with its time (keys, registry, image, database, MongoDB, ClickHouse, control plane) | | | | | |
| 8 | "Leorna is installed" page: what it shows and offers | | | | | |
| 9 | First admin page after install (setup): what it did by itself | | | | | |
| 10 | Quick start | | | | | |

- What was created in the cloud (kinds and counts only, from the log): ______
- Keys made or reused (counts only): ______
- Errors or retries: ______
- Installer closed after the record (so no Delete button stays open): ___

## Teardown list (the finisher fills this in for Justin when the hunt is accepted)

- [ ] Installer reopened by the agent on the same folder; its page says "Leorna is installed" for the hunt's project. Justin types `delete`, clicks Delete instance.
- [ ] Scaleway console, the hunt's project: MongoDB and Data Warehouse (ClickHouse) lists are empty (earlier deletes missed them).
- [ ] Organisation → IAM: the applications and policies this run made (`leorna-db-…`, `leorna-dir-…`; the count is in the record above) are deleted, policy first.
- [ ] The project itself, if Justin wants it gone.
- [ ] Justin says "server deleted".
