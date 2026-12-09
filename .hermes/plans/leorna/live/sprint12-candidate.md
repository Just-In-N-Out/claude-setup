# Sprint 12 live candidate (local-only branch, never pushed; no upstream)

- Written 2026-12-09 ~23:58Z by the live deployer (candidate).
- Repo: `~/Leorna/leorna-control-plane`, branch `test/sprint12-live` (worktree `~/.cache/s12-dep2/wt`, removed after the deploy; branch kept).
- Base: `origin/main` = `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (fetched 2026-12-09 ~23:45Z, unchanged).
- **Head: `a55691537cd006c4b9d7d814127637b54f4d3e14`** (exported to `%LOCALAPPDATA%\Leorna-S12-20261209\src-a556915` with `git archive`).
- Merges (`--no-ff`, git's own identity, in this order):
  1. `21b5b69` merges `3156a5ba352537148bf757a92fcab29c55f8502a` (feat/1k5ntztyukn-dev-admin-signin): clean.
  2. `e57f9af` merges `8bd45c6a197b2642db449d1a5cde8134c660a246` (feat/1k5ntztyukc-raw-json-errors): clean.
  3. `a556915` merges `f76b40d2d8f04125cb881479724086f0b9de7b1e` (feat/1k5ntztyukj-admin-small-fixes): text conflicts in 2 files, both "each side adds one field", resolved by keeping both sides:
     - `internal/web/workspace_view.go` (expected, job 2 vs job 3): page-data struct keeps both `Notice formNotice` (job 2) and `SSO bool` (job 3), the initializer passes both; the template is job 2's (inline-error form, `formNoticeCSS`) plus job 3's `{{if .SSO}}` "Company sign-in" stat card after the Catalog card.
     - `internal/web/handler.go` (**not predicted by the brief**, job 1 vs job 3): `adminPageData` keeps both `DemoInstall bool` (job 1) and `SSO bool` (job 3), and the literal sets both (`DemoInstall: handler.devLogin`, `SSO: handler.sso != nil`). Same kind of add/add text conflict, nothing else changed.

## Gates on the head (own Postgres container dep2-pg, database leorna_test, removed after; under MemoryMax=6G)
- `make check` (workspace, contracts-check, fmt, vet, test -race, golangci-lint 2.14.0, govulncheck, gitleaks, library-check, build) with go1.27.4: **EXIT=0**, 61 `ok` packages, 0 lint issues, no vulnerabilities, no leaks. Log `~/.cache/s12-dep2/gates.log`. (A first try with database name `leorna` failed every Postgres test with "refusing to reset database: name must end in _test": `gates-try1-wrongdbname.log`, setup error only.) tofu was not on PATH in that run, so `TestGoldenHCLPassesTofuValidate` skipped silently; rerun alone with OpenTofu v1.12.6 on PATH: `--- PASS` (45.95 s), log `~/.cache/s12-dep2/tofu-test.log` (no candidate change touches `internal/cloud`).
- Every AC test of the three jobs by anchored name (19 in `internal/web`, 2 in `internal/store/postgres`): **21/21 PASS, 0 skip, EXIT=0**. Log `~/.cache/s12-dep2/ac-tests.log`. Job 3 AC8 (`t3-after-count`) is a browser click count, not a Go test: not run here.

## Resolution diff (`git show --remerge-diff a556915 -- internal/web/handler.go internal/web/workspace_view.go`, long template lines cut at 260 chars)
```
a55691537cd006c4b9d7d814127637b54f4d3e14 test: merge feat/1k5ntztyukj-admin-small-fixes into sprint12 live candidate

diff --git a/internal/web/handler.go b/internal/web/handler.go
remerge CONFLICT (content): Merge conflict in internal/web/handler.go
index 4614c8c..2b05d85 100644
--- a/internal/web/handler.go
+++ b/internal/web/handler.go
@@ -618,11 +618,8 @@ type adminPageData struct {
 	QuickStart  *onboarding.QuickStartState // shown in the setup banner once setup is ready
 	Client      clientConnect               // leorna-client onboarding domain + readiness (empty Domain hides the card)
 	Update      *updateBanner               // a newer release, a running update or a failed last attempt
-<<<<<<< e57f9af (test: merge feat/1k5ntztyukc-raw-json-errors into sprint12 live candidate)
 	DemoInstall bool                        // dev mode: anyone with the address can use the demo sign-in
-=======
 	SSO         bool                        // company sign-in is wired: link its settings page
->>>>>>> f76b40d (feat(1k5ntztyukh): give sign-in setup steps the admin actor; test auto-setup off)
 }
 
 func (handler *Handler) admin(w http.ResponseWriter, r *http.Request) {
@@ -672,11 +669,8 @@ func (handler *Handler) admin(w http.ResponseWriter, r *http.Request) {
 		QuickStart:  quickStart,
 		Client:      handler.clientConnectStatus(r.Context()),
 		Update:      handler.updateBanner(r.Context(), session.Principal),
-<<<<<<< e57f9af (test: merge feat/1k5ntztyukc-raw-json-errors into sprint12 live candidate)
 		DemoInstall: handler.devLogin,
-=======
 		SSO:         handler.sso != nil,
->>>>>>> f76b40d (feat(1k5ntztyukh): give sign-in setup steps the admin actor; test auto-setup off)
 	}); err != nil {
 		handler.writeProblem(w, r, http.StatusInternalServerError, "RENDER_FAILED", "The admin page could not be rendered", err)
 		return
diff --git a/internal/web/workspace_view.go b/internal/web/workspace_view.go
remerge CONFLICT (content): Merge conflict in internal/web/workspace_view.go
index 6b8b497..47e1319 100644
--- a/internal/web/workspace_view.go
+++ b/internal/web/workspace_view.go
@@ -73,13 +73,9 @@ func (handler *Handler) renderWorkspace(w http.ResponseWriter, r *http.Request,
 		Tenant       store.Tenant
 		TeamCount    int
 		ProjectCount int
-<<<<<<< e57f9af (test: merge feat/1k5ntztyukc-raw-json-errors into sprint12 live candidate)
 		Notice       formNotice
-	}{nonce, cookie.Value, tenant, teamCount, projectCount, notice}
-=======
 		SSO          bool // company sign-in is wired: link its settings page
-	}{nonce, cookie.Value, tenant, teamCount, projectCount, handler.sso != nil}
->>>>>>> f76b40d (feat(1k5ntztyukh): give sign-in setup steps the admin actor; test auto-setup off)
+	}{nonce, cookie.Value, tenant, teamCount, projectCount, notice, handler.sso != nil}
 	if err := workspaceTemplate.Execute(&page, data); err != nil {
 		handler.writeProblem(w, r, http.StatusInternalServerError, "RENDER_FAILED", "Workspace could not be rendered", err)
 		return
@@ -139,8 +135,4 @@ func (handler *Handler) workspaceError(w http.ResponseWriter, r *http.Request, e
 	}
 }
 
-<<<<<<< e57f9af (test: merge feat/1k5ntztyukc-raw-json-errors into sprint12 live candidate)
-var workspaceTemplate = template.Must(template.New("workspace").Parse(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Workspace — Leorna</title><style nonce="{{.Nonce}}">:r
-=======
-var workspaceTemplate = template.Must(template.New("workspace").Parse(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Workspace — Leorna</title><style nonce="{{.Nonce}}">:r
->>>>>>> f76b40d (feat(1k5ntztyukh): give sign-in setup steps the admin actor; test auto-setup off)
+var workspaceTemplate = template.Must(template.New("workspace").Parse(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Workspace — Leorna</title><style nonce="{{.Nonce}}">:r
```
