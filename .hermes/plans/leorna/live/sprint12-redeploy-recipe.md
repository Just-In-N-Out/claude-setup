# Sprint 12 redeploy recipe (Justin's own Sprint 12 server; address never written here)

Status: DRAFT, written 2026-12-09 ~22:45Z by the rehearsal deployer from code on control plane main `4a3a8fd`. Rehearsal (same prebuilt image) not yet run to the end: see "Proven / untried" at the bottom and `sprint12-deploys.md`.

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
- Proven 2026-12-09: the resume start script runs, the old installer stops by pid, its Chrome stays and blocks the profile.
- Untried until the rehearsal finishes: the whole resume run, key reuse on a resume, data kept, address kept, timing.
- Untried: (a) local build from an exported tree with Windows Docker; behaviour proof per job.
