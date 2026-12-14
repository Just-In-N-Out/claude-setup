# Sprint 12 redeploy recipe (Justin's own Sprint 12 server; address never written here)

Status: written 2026-12-09 ~22:45Z by the rehearsal deployer from code on control plane main `4a3a8fd`; route (a) PROVEN end to end on 2026-12-10 00:07Z by the candidate deployer (the rehearsal was dropped). See "Proven / untried" at the bottom and `sprint12-deploys.md`.

## What a resume run is (read from code on `4a3a8fd`)
- `LEORNA_RESUME=1` (`cmd/launcher/main.go:341`). The installer still goes the whole front half: welcome page → **Access Leorna** → **Scaleway** tile → Scaleway sign-in captured from the installer's own Chrome profile (no typing if the profile is still signed in) → project/region picker → **Install Leorna**. These clicks are Justin's (agents never click in that window or pick a project).
- In resume mode an existing install does NOT show the installed page (no Delete box, `main.go:468`); it goes straight to the provisioning tiles.
- Order after the pick: `mint-deploy` (BEFORE the saved state is checked) → load + validate the DPAPI state (`ValidateResume`: same project id, same region, saved Postgres/Mongo/ClickHouse ids ready) → `mint-bootstrap` → keep the saved encryption key and ClickHouse password → `mint-directory`, `mint-update` → image step → control-plane step (`orchestrator.BuildResumeSteps`: only `image` + `control-plane`; registry/database/mongodb/clickhouse tiles say "Reused from the previous install").
- Keys: each mint is `EnsureAppKey` on a stable application (`leorna-deploy|bootstrap|update-<project id>`, `leorna-directory-<org id>`). With the key cache `%LOCALAPPDATA%\Leorna\iam-keys.dpapi` (default; do NOT set `LEORNA_IAM_KEY_CACHE`) holding a live key >24 h from expiry it is **reused**: no new key. Otherwise the installer **deletes that application's keys and creates a new one** (`iam_ensure.go:93`): a cloud delete + create, so keep the cache path the same.
- Container: `redeployExisting` (`internal/installer/scaleway/container.go`): same container, same namespace, same generated endpoint, new image + env + secret env, then a redeploy = **one new container revision**. The address cannot change through this path (custom domain: kept only if it still verifies, else the run errors).
- **Wrong project = real damage:** `mint-deploy` runs before the project check, so picking another project rotates (deletes + recreates) that project's `leorna-deploy-…` key before resume refuses. Justin must pick the Sprint 12 project he installed into on 2026-12-09 21:27Z.
- **`LEORNA_DEPLOY_LOG` is truncated on every start** (`os.Create`, `internal/launcher/deploylog.go:22`). Copy `logs\deployment.log` to a dated name before each run.
- One installer at a time per Chrome profile: a running (or killed-but-orphaned) installer Chrome holds `installer\chrome-profile`; the new one fails with "Opening in existing browser session". Stopping `leorna-installer.exe` does NOT close its Chrome (proven 2026-12-09: 8 chrome.exe stayed with the dead pid as parent). Justin closes that window; `start-installer-resume.ps1` waits for it (up to 60 min) and then starts.

## Common start (Windows folder `C:\Users\Admin\AppData\Local\Leorna-S12-20261209`)
Script: `start-installer-resume.ps1` (copy of `start-installer.ps1`; checks the installer SHA-256 `ed6fc0da…`, refuses if one is running, waits for the profile, writes `started-resume.json`, logs `logs\installer-resume-<stamp>.{out,err}.log`). Env it sets:
```
LEORNA_RESUME=1
LEORNA_INSTALL_STATE=<root>\installer\install-state.dpapi
LEORNA_CHROME_PROFILE=<root>\installer\chrome-profile
LEORNA_DEPLOY_LOG=<root>\logs\deployment.log
LEORNA_IMAGE_SOURCE / LEORNA_PREBUILT_IMAGE  (per case below)
```
From Ubuntu (detached, no waiting):
```
D=/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209
cp -p $D/logs/deployment.log $D/logs/deployment-before-<stamp>.log
powershell.exe -NoProfile -Command "Start-Process powershell.exe -WindowStyle Hidden -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','C:\Users\Admin\AppData\Local\Leorna-S12-20261209\<script>.ps1'"
```
Justin then: close any old installer window; in the new one **Access Leorna → Scaleway → (sign in only if asked) → pick the Sprint 12 project + fr-par → Install Leorna**. Tiles: image + control plane only (~2–4 min for prebuilt).

Before/after checks (scripted, address only in a variable; `~/.cache/s12-dep/snap.sh <label>` writes hashes only): `/healthz` status + commit, `/readyz` 200, `/.well-known/leorna` 200 with `backendUrl` == address, tenant id hash (DB-backed: changes only if the data were lost), address hash.
Use the candidate deployer's copies, not `~/.cache/s12-dep/`:
- `~/.cache/s12-dep2/snap.sh <label>` → `~/.cache/s12-dep2/snap-<label>.json` (hashes the workspace name too; the old one wrote it in plain text).
- `~/.cache/s12-dep2/probe.sh <label>` → `probe-<label>.json`: one behaviour probe per Sprint 12 job, yes/no and codes only; signs in with the demo sign-in and signs out again (session refused after).
- **Masking: use `~/.cache/s12-dep2/mask2.sh`** on any deployment-log line before it reaches a report. The older `~/.cache/s12-dep/mask.sh` leaves the registry namespace (`leorna-<32 hex>` in "Container registry ready"/"Reused" lines) in clear; mask2 also masks any 32-hex id, loopback ports and `tenant-…` handles.
- Start the waiter together with the installer script, not after the needs-justin hand-back: Justin clicked through 12 s after the window opened on 2026-12-12. Measure build time from the `[active] image`/`[done] image` lines, not the waiter's first-active time.
- Waiter: `~/.cache/s12-dep4/watch.sh` (detached with `setsid nohup`; waits for the start script's `started-<job>.json` and takes the pid from it; copy it and change the json name per job; older `~/.cache/s12-dep2/watch.sh` needs the pid edited in and must start only after the installer) polls the deploy log every 15 s, keeps a masked copy in `watch/deploy-masked.log`, writes `watch/status.json` (`waiting-for-justin|running|deployed|failed|installer-exited|timeout`) and snaps `after-watch` at the end. Its liveness check (`powershell.exe Get-Process -Id <pid>`) can miss once through WSL interop: count 3 misses in a row before "exited" (`~/.cache/s12-dep7/watch2.sh`; batch-3 deploy 2026-12-14 got a false installer-exited 30 s in). Stop a detached waiter by its pid, never `pkill -f <its path>` (that kills the calling shell too, exit 144).
- Before starting, close the previous installer's Chrome gracefully: `close-installer-chrome.ps1` in the Windows folder (`CloseMainWindow()` on the profile's top window; 8 processes gone in <10 s on 2026-12-09). The installer itself stays running on its done page after a run, with its Chrome open: the next start needs that same close.

## (a) Combined candidate, built locally
1. Control plane repo: local-only branch `test/sprint12-live` = `origin/main` (`4a3a8fd` or the then-current main) + `git merge --no-ff` of each reviewed head (the SHAs `ac-check.sh` accepted). Never push it; remove its upstream. Record each merged SHA in `sprint12-deploys.md`.
2. Source for the build: the installer builds `docker build -t <scaleway registry>/control-plane:demo -f Containerfile <its working directory>` (`internal/installer/image/image.go:40`, `cmd/launcher/main.go:298` repoRoot = cwd) with the **Windows** `docker.exe` (Docker Desktop; present at `C:\Program Files\Docker\Docker\resources\bin\docker.exe`, engine linux/amd64 29.0.1 on 2026-12-09) after a `docker login` to the project registry with the deploy key. So export the branch to an NTFS folder and run the installer from there:
   ```
   SHA=$(git -C ~/Leorna/leorna-control-plane rev-parse test/sprint12-live)
   SRC=/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/src-${SHA:0:7}
   mkdir -p $SRC && git -C ~/Leorna/leorna-control-plane archive test/sprint12-live | tar -x -C $SRC
   ```
   Copy `start-installer-resume.ps1` to `start-installer-candidate-<sha7>.ps1` and change only: `-WorkingDirectory` = `<root>\src-<sha7>`; `LEORNA_IMAGE_SOURCE='local'`; remove `LEORNA_PREBUILT_IMAGE`. Keep the same state, profile, log paths and the same installer exe (main's installer; a job that changes installer code itself needs its own installer build for its live check, not this route). Docker Desktop must be running (Docker Desktop on WSL has crashed mid-build before: memory note `docker-desktop-crash-wsl`). Build ~10 min.
3. Prove it: `/healthz` will say commit `unknown` (no build arg passed). Prove the candidate by behaviour: for each job, one request whose answer differs between main and the candidate (from each plan's live AC), run before (main → old answer) and after (candidate → new answer). `/readyz` 200, tenant id hash unchanged, address hash unchanged. Deploy log: `image source: building the control-plane image from local source with Docker`, image tile `-> <registry>/control-plane:demo`.

## (b) Back to main's prebuilt image
`start-installer-resume.ps1` as is (or a copy with `LEORNA_PREBUILT_IMAGE=ghcr.io/leornaai/control-plane:<full main sha>`; check the tag exists on ghcr first). Proof: `/healthz` commit == that SHA, `/readyz` 200, tenant id hash and address hash unchanged.

## Proven / untried
- Proven 2026-12-09: the resume start script runs, the old installer stops by pid, its Chrome stays and blocks the profile; `CloseMainWindow()` on that Chrome's top window closes all its processes within 10 s.
- **Proven 2026-12-10 00:07Z, route (a), candidate `a556915`** (`sprint12-deploys.md`): the whole resume run with a local build from an exported tree (`git archive` → `src-<sha7>`, Windows Docker Desktop 29.0.1, cwd = that folder).
  - Justin's clicks took ~25 s (the profile was still signed in: no Scaleway sign-in typed).
  - **Key reuse: all four keys "reused"** (deploy, bootstrap, directory, update): no new key, no cloud key delete.
  - Registry, Postgres, MongoDB, ClickHouse tiles: "Reused from the previous install".
  - Image build + push 2 m 51 s (first build of this tree on this Docker; base images may have been cached); control-plane step 1 m 08 s; ~4 min after Install in all.
  - Address same, data kept (tenant-id hash and workspace-name hash unchanged), `/readyz` 200, `/healthz` ok with commit `unknown` as expected.
  - Deploy log lines: `image source: building the control-plane image from local source with Docker`, image tile `-> <registry>/control-plane:demo`. A resume run does NOT write a new `install state saved for resume` line (the saved state from the install stays as it was).
  - Behaviour proof per job worked as designed (`probe.sh`): each answer changed from main's to the candidate's. Note: its job-1 probe does not follow redirects, so on the candidate it shows 302 to `/login` (not `/dev/login`) with `sign_in_page: false`; `/login` itself answers 200 with "Sign in to Leorna", the demo notice and button, and no session cookie (checked separately).
- **Proven 2026-12-12 21:39Z, route (a) with a plain PR head** (`git archive 2c5e689` → `src-2c5e689`, no combined branch; script `start-installer-ukn-2c5e689.ps1`): second local build on the same Docker Desktop. Image build+push 2 m 58 s (first build 2 m 51 s: a warm cache saved nothing measurable on a changed tree), control-plane 1 m 08 s, ~4 min 15 s from Justin's project pick to done. All four keys reused again (key cache still >24 h from expiry), address same, data kept. The installer had already exited after the 2026-12-10 run (no installer process, no installer Chrome): nothing to close. Justin clicked through 12 s after the window opened, before the needs-justin hand-back: watch the deploy log from the moment the script starts.
- **Proven 2026-12-12 23:31Z, route (a), third local build** (`git archive f69a1ab` → `src-f69a1ab`, script `start-installer-ukc-f69a1ab.ps1`): image build+push **54 s** (not ~3 min) because go.mod/go.sum/go.work*/Containerfile were unchanged from the last build (2c5e689), so Docker reused the module-download layers; between a556915 and 2c5e689 those files changed and the build took 2 m 58 s. Control-plane step 1 m 08 s again; all four keys reused; ~2 m 12 s from project pick to done.
  - The previous installer (left on its done page) **exited by itself once `close-installer-chrome.ps1` closed its Chrome**: no pid to stop afterwards.
  - Justin picked the project 14 s after the window opened. Start the waiter with the start script, but gate it on the start script's `started-<job>.json` (`state: started` + `pid`): until the new installer truncates it, `logs\deployment.log` still ends with the previous run's `[done  ] done`, which an ungated waiter reads as "deployed". Gated waiter: `~/.cache/s12-dep4/watch.sh` (takes the pid from that json, so no pid to edit).
- Behaviour probes without signing in: the server's `GET /` catch-all answers any unknown GET with 303→/admin and a known path with the wrong method with 405, so a route new to a build shows as "303→/admin" or "405" before, not 404. Probe script `~/.cache/s12-dep3/probe.sh` (follows redirects for the `/admin` visitor check).
- Untried: route (b) back to main's prebuilt image on a resume run; a resume run after the cached keys come within 24 h of expiry (then the installer deletes and recreates keys).

- `~/.cache/s12-dep2/mask2.sh` also masks 32-hex runs, so a `HEAD=<sha>` or commit line piped through it loses the SHA: print HEAD/commit lines outside the mask pipe (commit SHAs are not secrets) (1k5ntztyukj verifier).
- Route (a) runs the prebuilt `bin\\` installer (sha `ed6fc0da…`) and only rebuilds the server image from `src-<sha7>`, so a story that changes installer code (`cmd/launcher`, `internal/launcher`, `internal/installer/...`) is not exercised by it: its live check needs an installer built from that head (1k5ntztyx6q on the combined deploy, 2026-12-13).
- A data-kept redeploy (resume, `LEORNA_IMAGE_SOURCE=local`) keeps earlier setup state, so a live "first visit shows Setup complete" check shows only the server's state (pack loaded 2026-12-09): such a fix is proven by a local fresh-database head/base pair, and plans should say so (1k5ntztyukj combined verifier, 2026-12-13).
- Company sign-in (SSO) settings are not saved on this server (checked 2026-12-13 batch-2 deploy): the `/admin/sso` page's saved-settings sections ("Test company sign-in" link, "Remove company sign-in" heading) never show here, so a live check of them needs settings saved first (Justin's decision; never by a deployer). Probe a new admin route without starting anything with a no-session GET (303→/admin before, 302→/login after); never GET `/admin/sso/test` with a session when settings are saved (it starts a test flow) (1k5ntztyun2, batch-2 deployer).
