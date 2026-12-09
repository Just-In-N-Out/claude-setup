# 1k5ntztyukn: an installed server signs every visitor in as Dev Admin

ClickUp card `1k5ntztyukn` (Bugs list; Sprint 11 hunt finding F-008). Repo: `leorna-control-plane` only. Full pipeline. Planned 2026-12-09 by the planner (Fable 5.2 high). Nothing is built yet.

## Open questions (answer with the letters; "go" alone takes the ⭐ ones)

**Q1. What does this card become?** The installer only makes demo servers, so "everyone is Dev Admin" is by design there (proof below). A real first-admin sign-in for customer installs is a product decision for the team, not a bug fix.
- **A ⭐** Ask first: sign-in page, real sign-out, demo label
- **B** Same as A, and demo sign-in goes off once SSO works
- **C** Only the "Demo install" notice; sign-in unchanged
- **D** Close as by design; new card: customer install mode

Why A: it fixes what the card's steps show (nobody is asked, sign-out does nothing, saved company sign-in is never offered) with no new credential, no migration and no lock-out risk. B needs a working identity provider to prove live, a migration and a way back in when SSO breaks: its own story. With A the card's third wish, "the first admin is created or signs in once", stays open on purpose: see "Follow-up card" at the end.

**Q2. How does the reviewed build get onto your live server?** (One answer for all four Sprint 12 jobs; the other three planners ask the same.)
- **A ⭐** One rolling build of every reviewed branch
- **B** One story at a time, then back to main
- **C** Live check only after merge, on main
- **D** No redeploy: local browser check counts

Why A: four jobs want the server this week; one local-only build that holds every reviewed head lets each verifier and auditor check without waiting for a sibling's turn, and nobody has to "go back". This plan works unchanged under A or B (the live check only needs this story's reviewed head inside the deployed build). The route itself (installer resume with a locally built image) is unproven on this desktop: the first live task is a rehearsal, and the plan says what happens if it fails.

**Q3. Where does the new behaviour apply?** Merged, it changes sign-in on every dev-mode server, the shared team DEV server included: opening the console shows a sign-in page with one button instead of signing in silently.
- **A ⭐** Every dev-mode server (one rule, one more click)
- **B** Only installer-made servers (new setting, two rules)

Why A: one behaviour to explain and test; `/dev/login` links, the installer's buttons and the desktop app's sign-in keep working as today. The PR text tells the team.

## Playback

On a server installed with the Leorna installer, anyone who opens the address lands on the admin home as "Dev Admin" without being asked. "Sign out securely" lands on the same admin home, signed in again. After an admin saves company sign-in, a visitor is still signed in as Dev Admin and never sees it. The card wants the install to ask who you are, sign-out to sign out, and saved company sign-in to be what a visitor is offered. Justin's asks for every Sprint 12 plan: the planner writes the ACs and a `Verify:` line for each, and agents check the change on his live server.

## By design or a bug? Both, and the code says which part is which

**By design: the installer only makes demo servers.** No install mode without dev mode exists in the installer.

| Fact | Evidence on `4a3a8fd` |
| --- | --- |
| Every install is deployed in dev mode | `internal/launcher/installer_secrets.go:45` `DevMode: true,` (hard-coded in `buildSecrets`) |
| The deploy step says why | `internal/installer/orchestrator/steps.go:160-164`: `LEORNA_DEV_MODE=true`, and "The installer is the demo path" → `LEORNA_AUTO_SETUP=true` |
| Dev mode is documented as demo-only | `internal/config/runtime.go:34-36` ("a strictly-gated demo login … must never be set in production"); `docs/superpowers/specs/2026-09-27-install-leorna-design.md:150`; `docs/deploy/scaleway-serverless-demo.md:7`; `docs/superpowers/plans/2026-09-27-install-leorna-ui.md:170` ("dev mode must be true for the demo installer") |
| The automatic sign-in is deliberate and pinned by tests | `internal/web/dev_login_redirect_test.go:10` `TestAdminRouteUsesDevLoginWhenEnabled`; `internal/web/sso.go:41-46` ("Dev mode keeps its automatic demo login for protected pages"); `internal/launcher/ui_installer_test.go:98` ("otherwise they dead-end at a login the demo can't complete") |
| A server without dev mode needs things the installer never sets up | `internal/config/runtime.go:102` (Google client id and secret) and `:113-121` (database TLS `verify-full` with a CA file). Only a hand-made or Helm deployment has them (`deploy/charts/leorna-control-plane/templates/deployment.yaml`) |
| PR #159 did not change this | `cmd/control-plane/main.go:161-165`: it only added `JoinNewUsersToExistingOrganization()` beside `EnableDevLogin()`; the probe below still reproduces on `4a3a8fd` |

**What a real customer install would do today:** a customer who installs with the installer gets exactly this open demo server. Nothing on the server says so, and nothing in the console can close it. That is the real exposure behind the card, and closing it needs a customer install mode (see Q1 and "Follow-up card").

**A bug, on any dev-mode server:** nobody is asked, sign-out has no effect, saved company sign-in is never offered, and nothing says the server is a demo. This plan fixes those four.

## Root cause (file:line on today's main, `4a3a8fd`)

In dev mode one function, `browserLoginLocation`, answers every "this browser has no session" case with the demo sign-in itself, which signs in whoever asks:

1. `internal/web/handler.go:544-555` `browserLoginLocation`: in dev mode returns `"/dev/login?next=" + url.QueryEscape(next)`.
2. `internal/web/handler.go:557-584` `requireSession`: redirects every protected page there (`:562`, `:571`). `GET /` goes to `/admin` first (`:383-385`).
3. `internal/web/handler.go:463-492` `devLoginHandler`: creates a session for the fixed user "Dev Admin" and redirects to `next`. No question asked.
4. `internal/web/handler.go:700` `logout`: after ending the session it redirects to `browserLoginLocation("/admin")`, so the browser is signed in again at once.
5. `internal/web/sso.go:58-78` `ssoLoginPage` (`/login`, the page that offers company sign-in) is never where a dev-mode visitor is sent, and with no company sign-in saved it forwards to the Google start, which in dev mode is the demo sign-in again (`handler.go:389-397`).

**Reproduced on `4a3a8fd` (after #159):** `~/.hermes/plans/leorna/evidence/1k5ntztyukn/planner/f008-repro-base-4a3a8fd.log` (probe `f008_repro_test.go` beside it):
- card step 2, a new private window: `GET / → 303`, `GET /admin → 302`, `GET /dev/login?next=%2Fadmin → 302`, `GET /admin → 200` "Welcome, Dev Admin";
- card step 3, sign out: `POST /admin/logout → 303`, `GET /dev/login?next=%2Fadmin → 302`, `GET /admin → 200`.

The hunt's picture of the same thing on the live install: `/home/justin/Leorna/1k5ntztwv8w-hunt/walks/happy/shots/038-admin-home.png`.

## Base

- Control plane `main` = `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (PR #159). Re-read from GitHub on 2026-12-09 21:45Z: unchanged. The shared checkout was not touched.
- Client `main` = `004242ce943999f570dd10becd4ae28938a874e8` (re-read, unchanged). The client is not changed by this story.
- The builder re-reads `main` before branching. If it moved, it checks `git diff --name-only 4a3a8fd..origin/main -- internal/web/handler.go internal/web/sso.go internal/web/dev_login_redirect_test.go`; a hit means the three diff files below are applied by hand and the planned tests re-run.

## Acceptance criteria (all proposed: the card has none; "go" approves them)

"Dev-mode server" = a server running with `LEORNA_DEV_MODE`, which is every server the installer makes. None is tagged `(live)`: an agent can run every check.

- AC1 (proposed): On a dev-mode server, a visitor with no session who opens the server's address, the admin home or any other console page gets the page "Sign in to Leorna" and no session, and is never passed through the demo sign-in by itself; a server not in dev mode redirects as before. Test: `TestAC1DevModeVisitorGetsSignInPageNotASession`
  Verify: (test) `go test ./internal/web/ -run '^TestAC1DevModeVisitorGetsSignInPageNotASession$' -v` passes on head and fails on base (base ends on the admin home). (browser, local real binary) in a new private window open the server's address → the page "Sign in to Leorna" shows, not "Welcome, Dev Admin"; screenshot `ac1-visitor-gets-sign-in-page.png`. (live server) the same steps in a fresh browser context on the Sprint 12 server → same result; screenshot in the role's `live/` folder.
- AC2 (proposed): The sign-in page of a dev-mode server says "Demo install. Anyone who opens this address can sign in as its administrator. Do not keep company data here." and offers one button "Sign in as Dev Admin (demo)"; choosing it signs the visitor in and opens the page first asked for, and a return address that is not a page on this server falls back to the admin home; a server not in dev mode shows neither the notice nor the button. Test: `TestAC2DevModeSignInPageOffersLabelledDemoSignIn`
  Verify: (test) `go test ./internal/web/ -run '^TestAC2DevModeSignInPageOffersLabelledDemoSignIn$' -v` passes on head, fails on base. (browser, local real binary) private window → open the setup page's address → sign-in page with the notice and the button → click "Sign in as Dev Admin (demo)" → the setup page opens; screenshot `ac2-demo-sign-in-opens-asked-page.png` (the sign-in page with notice and button; the landing is in the run log). (live server) same steps → same result; screenshot.
- AC3 (proposed): On a dev-mode server "Sign out securely" ends the session and shows the sign-in page with "You are signed out."; opening the admin home again shows the sign-in page, not the admin home, and the old session cookie is refused; a server not in dev mode redirects after sign-out as before. Test: `TestAC3DevModeSignOutLandsSignedOut`
  Verify: (test) `go test ./internal/web/ -run '^TestAC3DevModeSignOutLandsSignedOut$' -v` passes on head, fails on base (base lands signed in on the admin home). (browser, local real binary) sign in with the demo button → admin home → click "Sign out securely" → "You are signed out." on the sign-in page → open the admin home's address → still the sign-in page; screenshot `ac3-signed-out.png`. (live server) same steps → same result; screenshot.
- AC4 (proposed): Once company sign-in is saved on a dev-mode server, the sign-in page offers "Company sign-in" (work email, "Continue with company sign-in") above the demo sign-in; with none saved it offers only the demo sign-in; in dev mode it never offers "Sign in with Google", which could only reach the demo sign-in. Test: `TestAC4DevModeSignInPageOffersCompanySignInWhenSaved`
  Verify: (test) `go test ./internal/web/ -run '^TestAC4DevModeSignInPageOffersCompanySignInWhenSaved$' -v` passes on head, fails on base. (browser, local real binary) sign in, open company sign-in settings, save issuer `https://accounts.google.com` with a placeholder client ID, secret and allowed domain (as the hunt did, `driver/walks/happy.mjs:51-55`), sign out, new private window → open the server's address → "Company sign-in" with the work-email field above "Demo sign-in"; screenshot `ac4-company-sign-in-offered.png`. (live server) same steps → same result; screenshot; then remove the saved company sign-in again if the role saved it.
- AC5 (proposed): The admin home of a dev-mode server shows the notice "Demo install. Anyone who opens this server's address can sign in as its administrator with the demo sign-in. Do not keep company data here."; a server not in dev mode does not show it. Test: `TestAC5AdminHomeShowsDemoInstallNoticeOnlyInDevMode`
  Verify: (test) `go test ./internal/web/ -run '^TestAC5AdminHomeShowsDemoInstallNoticeOnlyInDevMode$' -v` passes on head, fails on base. (browser, local real binary) sign in with the demo button → the admin home shows the notice under "Welcome, Dev Admin"; screenshot `ac5-admin-home-demo-notice.png`, cut from the top of the page to the bottom of the notice. (live server) same steps → same result; screenshot cut the same way, so the client-address card, the e-mail and the tenant below it are not in the picture.

All five tests were run by the planner: they **fail on base** (`planner/red-base-4a3a8fd.log`, five `--- FAIL` lines, `EXIT=1`) and **pass on the prototype of the fix** (`planner/green-prototype.log`, `EXIT=0`). Each test also holds its own "a server not in dev mode is unchanged" clause, so that promise is checked without being an AC of its own (it would pass on base and fail `ac-check.sh`'s old-code rule). Run tests by exact anchored name: `internal/web` already has other stories' tests whose names start `TestAC1`, `TestAC2`.

### Kept on purpose (not ACs; pinned by supporting tests)

- `GET /dev/login` itself, the desktop app's sign-in (`/client/login` → `/dev/login`) and `/v1/auth/google/login` in dev mode still go straight to the demo sign-in. The installer's hand-off and its "Open setup" and "Open admin" buttons use them (`internal/launcher/installer_flow.go:108-116`, `internal/launcher/ui_installer.go:713-714`), and so does the agent-run desktop Sync recipe. Test: `TestDevModeDirectDemoSignInRoutesAreKept` (passes on base and on head).
- A server not in dev mode serves the same sign-in page bytes as before. Test: `TestSignInPageNotInDevModeIsByteForByteUnchanged` (the expected bytes were checked against base's template: `planner/byte-pin-on-base.log`).
- The return-address check. Test: `TestLocalNextPath`.
- The launcher, the installer pages, the OpenAPI contract and the database are not touched. No migration.

## What the fix does and does not do (security)

- **No auth bypass is added and no check is relaxed.** The only new thing between a visitor and a session is a page with a button; the demo sign-in behind it is the existing, already dev-mode-gated `GET /dev/login`, unchanged. Outside dev mode nothing changes (each AC test proves its half; the sign-in page is pinned byte for byte).
- **It does not close the server.** Anyone with the address can still click "Sign in as Dev Admin (demo)" or open `/dev/login`. The page now says so in plain words, on the sign-in page and on the admin home. Closing it is Q1-B or the follow-up card. The PR text, the team message and the ClickUp comment must say this and must not claim the exposure is fixed.
- **Return address.** The sign-in page's demo link carries the page first asked for. `localNextPath` accepts only a path on this server (leading `/`, no leading `//`, no backslash, nothing `url.Parse` rejects, which covers control characters and broken escapes) and otherwise uses `/admin`. The older, weaker check inside `/dev/login` (`handler.go:488-490`) is a separate, already-reported bug and is not folded in ("Other things found" 1); the new page never passes it an unchecked value.
- Sign-out already revokes the session in the store and clears both cookies (`handler.go:666-699`); only its redirect target changes, to `/login?signed_out=1`. The "You are signed out." line shows only on a `GET /login` with that flag, and is text only.
- The page stays under the existing CSP (`adminCSP(nonce)`): no inline style attribute, no script, no new origin. `html/template` escapes the link.
- Tenant model, memberships, roles, sessions, audit: unchanged (`multi-tenant-auth-management` checklist walked: no new identity, no new role path, no cross-tenant surface; company sign-in still never creates users).

## The fix

Three diff files hold the whole code change. The planner applied them to a clean export of `4a3a8fd` (`git apply --check` passed), and ran the tests, `go vet`, `gofmt -l` and `golangci-lint run ./internal/web/...` (0 issues) on the result. They live in `~/.hermes/plans/leorna/evidence/1k5ntztyukn/planner/` with `SHA256SUMS` beside them:

| File | sha256 (first 16) | Changes |
| --- | --- | --- |
| `proto-handler.diff` | `6e1d8ff2815cda0d` | `internal/web/handler.go` |
| `proto-sso.diff` | `bd14e068bfdbd853` | `internal/web/sso.go` |
| `proto-old-test.diff` | `dcd74fe736c00482` | `internal/web/dev_login_redirect_test.go` (the one existing test that pins the old behaviour) |
| `dev_sign_in_page_test.go` | `84c6e9ca7d4c7019` | new file `internal/web/dev_sign_in_page_test.go`: helpers, the five AC tests, the kept-routes test |
| `dev_sign_in_next_path_test.go` | `b14965be1277de35` | new file `internal/web/dev_sign_in_next_path_test.go`: `TestLocalNextPath` and the byte pin (they call code the fix adds, so they are kept out of the AC file, which compiles and fails on base) |

The same code, for reading (the diffs are the source of truth):

`internal/web/handler.go`

```go
// startGoogleLogin, dev branch (was handler.browserLoginLocation(next)): the Google route and the
// desktop sign-in keep going straight to the demo sign-in.
http.Redirect(w, r, devLoginLocation(next), http.StatusFound)

func (handler *Handler) browserLoginLocation(next string) string {
	if !handler.devLogin {
		if handler.sso != nil {
			return ssoLoginPath // offers company sign-in, or forwards to Google when none is set up
		}
		return "/v1/auth/google/login"
	}
	// Dev mode asks before signing anyone in: the sign-in page offers the demo sign-in, and
	// company sign-in once it is saved. It never signs a visitor in by itself.
	return ssoLoginPath + "?next=" + url.QueryEscape(localNextPath(next))
}

// devLoginLocation is the demo sign-in itself (GET /dev/login), returning to a local path.
func devLoginLocation(next string) string {
	return "/dev/login?next=" + url.QueryEscape(localNextPath(next))
}

// localNextPath returns next when it is a path on this server, and /admin otherwise. It refuses
// what a browser could read as another origin: a leading "//", a backslash, and anything
// url.Parse rejects (control characters, which browsers strip, and broken escapes).
func localNextPath(next string) string {
	const fallback = "/admin"
	if !strings.HasPrefix(next, "/") || strings.HasPrefix(next, "//") || strings.Contains(next, `\`) {
		return fallback
	}
	if _, err := url.Parse(next); err != nil {
		return fallback
	}
	return next
}

// logout, the redirect branch:
location := handler.browserLoginLocation("/admin")
if handler.devLogin {
	location = ssoLoginPath + "?signed_out=1"
}
http.Redirect(w, r, location, http.StatusSeeOther)

// adminPageData gains:  DemoInstall bool // dev mode: anyone with the address can use the demo sign-in
// admin() sets:         DemoInstall: handler.devLogin,
// adminTemplate, right after `<p>Your sign-in is connected to one server-resolved tenant.</p>`:
//   {{if .DemoInstall}}<section class="card" id="demo-install-notice" role="note"><p><strong>Demo install.</strong> Anyone who opens this server's address can sign in as its administrator with the demo sign-in. Do not keep company data here.</p></section>{{end}}
```

`internal/web/sso.go`

```go
// ssoLoginPage, before the `if !handler.ssoEnabled(r)` branch:
if handler.devLogin {
	// Dev mode never forwards: the page asks, and offers the demo sign-in.
	handler.renderSSOLogin(w, r, userCode, "", http.StatusOK)
	return
}

type ssoLoginData struct {
	Nonce, UserCode, Error, GoogleURL string
	Company                           bool   // offer company sign-in
	Demo                              bool   // dev mode: say so and offer the demo sign-in instead of Google
	DemoURL                           string // the demo sign-in, returning to a local path
	SignedOut                         bool   // dev mode: the visitor just signed out
}

// renderSSOLogin, replacing the direct Execute call:
data := ssoLoginData{Nonce: nonce, UserCode: userCode, Error: message, GoogleURL: googleURL, Company: true}
if handler.devLogin {
	next, onLoginPage := "/admin", r.Method == http.MethodGet && r.URL.Path == ssoLoginPath
	if userCode != "" {
		next = "/client/authorize?user_code=" + url.QueryEscape(userCode)
	} else if onLoginPage {
		next = r.URL.Query().Get("next")
	}
	data.Demo, data.DemoURL = true, devLoginLocation(next)
	data.Company = handler.ssoEnabled(r)
	data.SignedOut = onLoginPage && r.URL.Query().Get("signed_out") == "1"
}
```

The template gains `{{if .SignedOut}}…You are signed out.…{{end}}` after the heading, the demo notice after the error line, `{{if .Company}}` around the company section, and `{{if .Demo}}` demo section `{{else}}` Google section `{{end}}`. Take it from `proto-sso.diff`: the exact bytes matter for the byte pin. While editing `sso.go`, the builder also rewrites the comment at `:41-46` (it says dev mode keeps its automatic demo login for protected pages, which stops being true).

What the pages look like (planner's renderings of the prototype, for the reviewer; not AC evidence): `planner/proto-sign-in-demo-only.png`, `planner/proto-sign-in-company-saved.png`, `planner/proto-sign-in-signed-out.png`, `planner/proto-admin-home.png`.

## Tasks, in order

Branch `feat/1k5ntztyukn-dev-admin-signin`, worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, from updated `main` (the builder creates both; `leorna` skill: never commit to `main`, commits `fix(1k5ntztyukn): …`, no AI attribution, no push). Evidence folder `E=~/.hermes/plans/leorna/evidence/1k5ntztyukn`. Go: `export PATH=~/.local/leorna-toolchain/go1.27.4/bin:~/.local/leorna-toolchain/bin:$PATH GOTOOLCHAIN=local`. The repo uses `go.work`: do not set `-mod=mod`. Test runs under `systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0`.

Host check done by the planner on this desktop: `go` 1.27.4, `make`, `gcc`, `golangci-lint`, `govulncheck`, `gitleaks`, `docker` (server 29.0.1), `node`, headless Chrome are present; `psql` is not (not needed).

1. **Worktree and base.** Create the worktree and branch from updated `main`; record the base SHA; run the "Base" check above if it is not `4a3a8fd`. Run `go test -count=1 ./internal/web/ ./internal/launcher/ ./cmd/...` once to have a green start.
2. **Sign-in page (first, second and fourth criteria).** Red first: add `internal/web/dev_sign_in_page_test.go` holding the helpers plus `TestAC1DevModeVisitorGetsSignInPageNotASession`, `TestAC2DevModeSignInPageOffersLabelledDemoSignIn`, `TestAC4DevModeSignInPageOffersCompanySignInWhenSaved` and `TestDevModeDirectDemoSignInRoutesAreKept`; run them by anchored name; the three AC tests must fail as in `planner/red-base-4a3a8fd.log` and the kept-routes test must pass. Then apply `proto-sso.diff`, the first two hunks of `proto-handler.diff` (`startGoogleLogin`, `browserLoginLocation` with `devLoginLocation` and `localNextPath`), `proto-old-test.diff` (renames `TestAdminRouteUsesDevLoginWhenEnabled` to `TestAdminRouteAsksOnTheSignInPageInDevMode` and expects `/login`), and add `internal/web/dev_sign_in_next_path_test.go`. Rewrite the `sso.go:41-46` comment. Green: the four tests, `TestAdminRouteAsksOnTheSignInPageInDevMode`, `TestLocalNextPath`, `TestSignInPageNotInDevModeIsByteForByteUnchanged`, then the whole `./internal/web/`. One commit.
3. **Sign-out (third criterion).** Red: add `TestAC3DevModeSignOutLandsSignedOut` to the test file; it fails (sign-out lands on `/login?next=%2Fadmin` with no "You are signed out."). Apply the `logout` hunk of `proto-handler.diff`. Green. One commit.
4. **Admin home notice (fifth criterion).** Red: add `TestAC5AdminHomeShowsDemoInstallNoticeOnlyInDevMode`; it fails. Apply the remaining hunks of `proto-handler.diff` (`DemoInstall` field, its value, the template line). Green. One commit. After this commit both test files must match `SHA256SUMS` byte for byte (`sha256sum -c`, run from a folder holding copies of the two files), and `git diff <base> -- internal/web/handler.go internal/web/sso.go` must equal the two diffs plus the rewritten comment.
5. **Deliberate breaks** (`mutation-testing-discipline`; these are sign-in guards). Run `planner/mutants.py` from the worktree root under the memory cap (it applies 14 one-line breaks one at a time, runs the nine named tests, and restores the file): every line must say `KILLED` with at least one named test, as in `planner/mutants-prototype.log`. Save the output as `$E/mutants-<sha7>.log`. A `SKIP` line (anchor not found) or a `SURVIVED` line is a stop: fix the test, not the break.
6. **Gates** (`leorna/references/gates.md` → "Step 4: the gates"): `make check` with `LEORNA_TEST_DATABASE_URL` on the builder's own `_test` database (`leorna-control-plane-workflow.md` → test database); the `go test -json` pass over the DB packages with `-timeout 1800s`, read per test, no skip that names `LEORNA_TEST_DATABASE_URL`; lint with CI's golangci-lint version; `make audit`; `scripts/test-module-add.sh`. Keep the real output as `$E/gates-<sha7>.txt`.
7. **Evidence captures, one per criterion** (`clickup-evidence.md`; `leorna/references/evidence-capture.md`). Build `./cmd/control-plane` from the head and run it locally in dev mode on the builder's own `_test` database (recipe: `leorna-control-plane-workflow.md`, the local real-binary browser run; headless Chrome needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and the flags in `feature-dispatch/references/ac-verification.md`). Drive it with the `playwright` skill, a fresh browser context per criterion, following each criterion's `Verify:` browser steps, and save `ac1-visitor-gets-sign-in-page.png`, `ac2-demo-sign-in-opens-asked-page.png`, `ac3-signed-out.png`, `ac4-company-sign-in-offered.png`, `ac5-admin-home-demo-notice.png` in `$E/`. Pictures show the page only: no banner, label, address bar, server address, tenant, token or e-mail (the fifth is cut above the client-address card). Look at each picture before keeping it. Also one terminal capture of the nine tests passing, `tests-<sha7>.png`.
8. **Docs & records (last).**
   - `internal/sso/README.md:30` (the "Login page" bullet): in dev mode the page offers the demo sign-in instead of Google, and protected pages lead to it; `/dev/login` still signs in directly. `internal/web/README.md` only mentions dev mode in passing (`:375`, for the library pages): no edit expected there.
   - `docs/getting-started.md:249` and `:275`: "Open `/admin`: the sign-in page offers 'Sign in as Dev Admin (demo)'".
   - `docs/deploy/scaleway-serverless-demo.md:92` and `:108`: `/dev/login` still works; add that the console's own address now shows the sign-in page and that the install is labelled a demo.
   - No `CHANGELOG`, OpenAPI or migration change. No `.github/workflows` change.
   - `delivery/stories.json` is not touched by the builder: the entry needs the PR number (see "Done bar").
   - Shared notes are the finisher's: story state in `leorna-workflow.md`; one line in `own-control-plane-install.md` ("dev mode asks on a sign-in page since 1k5ntztyukn; `/dev/login` unchanged").
   - One commit, then stop at `ready-for-review` with the diff stat. Never push.

Touched files, all in `leorna-control-plane`: `internal/web/handler.go`, `internal/web/sso.go`, `internal/web/dev_login_redirect_test.go`, new `internal/web/dev_sign_in_page_test.go`, new `internal/web/dev_sign_in_next_path_test.go`, `internal/sso/README.md`, `docs/getting-started.md`, `docs/deploy/scaleway-serverless-demo.md`; at PR time `delivery/stories.json`.

## Live checks on the Sprint 12 server

Rules for every role that touches it: read the address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable; never print it, never put the address, a tenant ID, the `tenant-…` handle or a token into a report, log, picture, commit or ClickUp; refer to the server as "the Sprint 12 server". No cloud resource is deleted by an agent: Justin clicks every delete. Never the shared team DEV server, Christian's or Yan's. If the address file is missing, the live step is recorded `not run: no address file` and the orchestrator asks Justin.

**When:** after `review-check.sh` prints `MOVE ON` on the story's head, and before the verifier. Order: review `MOVE ON` → live deployer puts the build on the server → verifier (gates, each criterion's test on head and base, local browser run, live steps) → blind auditor (the same, by itself, in its own folder) → `ac-check.sh`. A fix after that goes fix → review → redeploy → verifier again.

**Who puts the build on the server (Q2-A): a "live deployer" agent** (fresh, Opus 5.5 high), started by the orchestrator. Not the builder, not the read-only verifier.

1. *Rehearsal, once for the sprint, before any candidate:* redeploy `main`'s own image onto the server by the route below. It changes nothing a visitor sees and proves the route. If it fails, stop and report: see "If no redeploy is possible".
2. *The "before" pictures, once, on main's image:* fresh browser context → open the server's address → the admin home opens by itself as "Welcome, Dev Admin"; click "Sign out securely" → the admin home again. Saved in `$E/live/before-main/` (cut to the heading; nothing below it).
3. *Build:* a local-only branch `s12-live-candidate` in the deployer's own worktree = `main` plus a merge of each story head that has reached `MOVE ON` (Q2-B: just this story's head). Never pushed, never a PR. It records `git rev-parse` of the candidate and of each story head in it.
4. *Deploy:* the installer in resume mode with a locally built image: `LEORNA_RESUME=1`, `LEORNA_IMAGE_SOURCE=local`, started from a copy of the candidate tree, with `LEORNA_INSTALL_STATE` pointing at the Sprint 12 install's saved state (`cmd/launcher/main.go:341` resume, `:590` image source; `internal/installer/image/image.go` builds `Containerfile` from the working folder and pushes it to the install's registry). Resume is Windows-only (`internal/installer/savedstate/dpapi_other.go`), and on this desktop the installer runs as a Windows program started from Ubuntu, as the hunt did (`1k5ntztwv8w-hunt/install/record.md`); Docker is on the Windows path. The database, the address and the data stay. If the installer's browser asks for the cloud sign-in, that one step is Justin's.
5. *Prove what is running:* a locally built image reports its commit as "unknown" on `/healthz` (the build passes no commit), so the deployer proves the build by behaviour: for this story, the server's address in a fresh context answers with the sign-in page. It writes one line to `~/.hermes/plans/leorna/live/sprint12-deploys.md`: time, candidate SHA, the story heads inside it, the image digest, "sign-in page seen". No address.
6. *Going back:* resume again with `LEORNA_PREBUILT_IMAGE=ghcr.io/leornaai/control-plane:<main sha>` (main's per-commit image), or with the next candidate. All four Sprint 12 jobs are expected to be migration-free, so switching builds either way is safe; a job that adds a migration must say so before it joins the candidate.

The orchestrator gives the verifier and the auditor the deploy line (candidate SHA and story heads). Each first checks `git merge-base --is-ancestor <reviewed head> <candidate SHA>`; if not, the live steps are `not run: the reviewed head is not deployed`.

**What the verifier and, separately, the auditor do live** (Playwright, headless, a fresh context for each numbered step; pictures into the role's own folder `$E/verifier/live/` or `$E/auditor/live/`; element or clipped screenshots only, so no address bar exists):

1. First criterion: open the server's address → expect "Sign in to Leorna", the demo notice, no "Welcome, Dev Admin", no session cookie. Picture.
2. Second criterion: open the setup page's address → sign-in page → click "Sign in as Dev Admin (demo)" → expect the setup page. Picture of the sign-in page with the button; the landing path is noted in the log.
3. Fifth criterion: go to the admin home → expect the "Demo install." notice under the heading. Picture cut from the top of the page to the bottom of `#demo-install-notice`.
4. Third criterion: click "Sign out securely" → expect the sign-in page with "You are signed out."; open the admin home's address → expect the sign-in page again. Picture.
5. Fourth criterion: note whether company sign-in is already saved. If not: sign in with the demo button, open company sign-in settings, save issuer `https://accounts.google.com`, a placeholder client ID, a placeholder secret and the allowed domain `s12check.example` (nothing real; nobody can sign in with it), sign out. Fresh context → the server's address → expect "Company sign-in" with the work-email field above "Demo sign-in" and no "Sign in with Google". Picture. Then, if this role saved it, sign in and remove the saved company sign-in, and check the sign-in page shows only the demo sign-in again. Do not submit the work-email form.

A live step that fails makes that criterion `accepted: false` with what was seen. A live step that cannot run is written as `not run: <why>` in the criterion's `evidence` line; the criterion is then judged on its test and the local browser run, and the ClickUp draft lists the live step under NOT VERIFIED.

**If no redeploy is possible** (the Sprint 12 install has no saved state, resume fails, or the cloud session cannot be had): the deployer reports why in one line, changes nothing, and the orchestrator tells Justin. The story goes on with tests and local real-binary browser runs; the live steps are run after the merge, once the server runs a `main` that holds the story (reinstall or resume with main's image), and the ClickUp comment waits for them or names them NOT VERIFIED.

**Unknown until the rehearsal** (the planner contacted nothing): whether the Sprint 12 install saved its state (it is saved only when an install run returns); whether resume with a local image works from this desktop; whether each resume run mints another set of cloud keys (the leftovers the teardown job `1k5ntztyx6q` is about); whether the cloud session is still remembered.

**For the sibling jobs' live checks:** once a build with this story is on the server, opening a console page without a session shows the sign-in page. A live driver signs in by clicking the demo button or by opening `/dev/login?next=<page>` as the hunt's driver already does (`driver/lib.mjs:101`); a driver that opens `/admin` and expects to be signed in must be changed.

## Done bar: CI, the delivery gate, the ClickUp comment

- The builder never pushes. The finisher hands over without pushing or posting: diff stat, PR text (plain style; under Assumptions: "the installer still only makes demo servers; this PR makes that visible and makes sign-out real, it does not close the server"; a line for the team: "dev-mode servers, DEV included, now show a sign-in page with one button"), the team message, and the ClickUp closing comment draft in `clickup-evidence.md`'s shape with the five AC pictures, the gates picture and the live pictures listed by file path.
- On "make a PR": gates again, push through the Leorna account, open the PR, then the record commit that appends `"1k5ntztyukn": {"name": "<card title>", "prs": {"LeornaAI/leorna-control-plane": [<n>]}}` as the last entry of `delivery/stories.json`, and `python3 scripts/check-story-shippable.py` (`delivery/README.md`). CI must be green on the PR. Justin merges.
- The comment is posted only after the merge and only when Justin says "post". It must say in WHAT WAS DONE that the card's "first admin" wish is not delivered and name the follow-up.

## Overlap and merge order

| Job | Likely files | Collision with this story |
| --- | --- | --- |
| `1k5ntztyukj` + `1k5ntztyukh` + `1k5ntztyukp` (small admin-page fixes) | `internal/web/handler.go` admin home link row (near `:842`), `internal/web/setup.go:147-149`, `internal/store/postgres/tenants.go:18` | Same file `handler.go`, different hunks: this story adds one template line near `:830` and edits `:392`, `:544-555`, `:597`, `:646`, `:700`. Git merges them; whoever merges second brings `main` in and re-runs both stories' tests. A link to company sign-in on the admin home makes this story's fourth live step easier, nothing more. |
| `1k5ntztyukc` + `1k5ntztyn15` (raw JSON errors) | form handlers in `internal/web` (`workspace_view.go`, teams, projects, audit), `writeProblem` callers | No shared hunk expected. If it adds an HTML error page helper in `handler.go`, a textual merge at most. |
| `1k5ntztyx6q` (teardown IAM cleanup) | `cmd/launcher`, `internal/launcher`, `internal/installer/scaleway` | None: this story does not touch the launcher, on purpose. |
| all four | `delivery/stories.json` (last entry, at PR time) | The second PR to merge conflicts on that one line; resolved by keeping both entries. |

Open PRs on the control plane: none (checked 2026-12-09). Unmerged local branches touch none of this story's files. The story can run fully in parallel; merge order is free. After any sibling merges first, the finisher brings `main` in, re-runs the nine named tests and `make check`, and the rebase rules of the pipeline decide whether a receipt is enough.

## Skills

- Planner (done): `leorna`, `engineering-best-practices`, `implementation-planning`, `systematic-debugging`, `security-best-practices`, `multi-tenant-auth-management`.
- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices` (Go web: redirects, cookies, CSP), `multi-tenant-auth-management`, `playwright` for the captures. Reads `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.
- Reviewers: `requesting-code-review`, `code-review-practice`, plus `security-best-practices` and `multi-tenant-auth-management` as lenses (this is sign-in code). Fixers: `receiving-code-review`, `test-driven-development`.
- Verifier and auditor: `leorna`, `engineering-best-practices`, `playwright`; the verifier may add `adversarial-verification-loop` thinking for the return-address check.
- Not needed: `api-contract-drift-guard` (no contract route changes: `/login` and `/dev/login` are not in `contracts/control-plane.openapi.yaml`), `backend-data-migrations` (no schema change).
- None of the skills named for this build ends with a "Mandatory Validation and Agent Defect Loop" section (the planner searched every linked skill; the ones that do, such as `api-contract-drift-guard`, `backend-data-migrations`, `frontend-accessibility-audit` and `frontend-ui-repair`, are not used here).

## Choices made (say so if you want another)

- Words on the pages: "Demo install. Anyone who opens this address can sign in as its administrator. Do not keep company data here.", button "Sign in as Dev Admin (demo)", "You are signed out.". Plain and blunt on purpose.
- In dev mode the page drops "Sign in with Google": that button could only reach the demo sign-in there (`handler.go:389-397`), so it was a mislabel.
- The demo button stays when company sign-in is saved (Q1-B would hide it).
- The notice is on the sign-in page and the admin home only, not on every console page and not on the installer's pages (the installer is the teardown job's ground this week).
- Sign-out in dev mode goes to `/login?signed_out=1`; outside dev mode its target is unchanged.

## Risks and assumptions

- **Team-visible change:** every dev-mode server asks for one click where it asked for none; a teammate's script or bookmark that opens `/admin` and expects a session will see the sign-in page. `/dev/login?next=…` keeps working. Nothing in either repo depends on the old redirect except the one renamed test (searched: launcher, smoke check, client, scripts).
- **CODEOWNERS** is `@jdiallo-leorna` for everything: the PR needs his review, and he owns the dev-mode design. If he prefers Q1-C or Q3-B, the page work is reused as is.
- **The live route is unproven** (see "Unknown until the rehearsal"); the fallback is written down.
- **The custom-domain redirect drops the return address** ("Other things found" 3): on a server with a company domain, a visitor sent from the generated address to the company one lands on the sign-in page without `next` and, after signing in, on the admin home. Same as today for `/dev/login`.
- **A dev-mode server stays open to anyone with the address.** The pages now say so; the comment and PR must not overclaim.
- Assumed: the admin home's first card is an acceptable place for the notice; the builder does not restyle the page.

## Follow-up card (draft for Justin to create or pass to Christian; not part of this story)

"Installer: a customer install mode with a real first admin." Today the installer can only deploy in dev mode (`installer_secrets.go:45`), and a server without dev mode needs Google OAuth credentials and a verified database certificate that the installer does not set up (`runtime.go:102`, `:113-121`). Wanted: an install that creates or names its first admin once, and has no demo sign-in. Decisions needed from the team: how the first admin proves who they are (company sign-in set up during install, a one-time setup code shown by the installer, or Google), and how the database certificate is provided. Related smaller option: Q1-B.

## Other things found (not folded in)

1. **Open redirect in the demo sign-in's return address** (existing, already told to Yan per `own-control-plane-install.md`). `handler.go:488-490` accepts `next=/%5Cevil.example` and redirects to `/\evil.example`; a tab form produces an invalid header. Probe on base: `planner/found-else-dev-login-next-probe.log`. Dev mode only. Medium. One-line fix once this story is in: use `localNextPath` there too.
2. **"Sign in with Google" on a dev-mode sign-in page was really the demo sign-in** (`sso.go:349-351` with `handler.go:389-397`). Fixed by this story as part of the page, noted here because it is its own finding. Low.
3. **The custom-domain redirect keeps only `user_code`** (`internal/web/custom_domain_browser.go:25`): any other query, the return address included, is dropped between the generated and the company address. Low.
4. **A locally built install cannot say which commit it runs:** `internal/installer/image/image.go` passes no build argument, so `/healthz` shows commit "unknown". It makes live checks of branch builds prove themselves by behaviour only. Low; a small improvement card.
5. **The installer has no customer install mode** (the "Follow-up card" above). High for a real customer, by design for test installs.
6. **The installer's hand-off opens the setup page, not the admin home**, so the person who installs never sees a demo warning unless they open the admin home. A notice on the installer's "Leorna is installed" page would close that; left out to stay off the teardown job's files. Low.
7. **Unverified:** in dev mode a Google sign-in can never start (`startGoogleLogin` returns early since `7909b5c`, 2026-10-09), yet PR #159's text speaks of teammates' sign-ins on DEV creating tenants. Either DEV signs everyone in as the one Dev Admin, or it is not in dev mode. Not checked (the planner contacts no server). Note only.

## Skill lessons

See the planner's report (`skill_lessons`); the planner edited no skill or memory file.

## Planner's evidence (all in `~/.hermes/plans/leorna/evidence/1k5ntztyukn/planner/`)

`f008_repro_test.go`, `f008-repro-base-4a3a8fd.log` (the bug on today's main) · `dev_sign_in_page_test.go`, `dev_sign_in_next_path_test.go`, `proto-handler.diff`, `proto-sso.diff`, `proto-old-test.diff`, `SHA256SUMS` (the tests and the fix) · `red-base-4a3a8fd.log`, `green-prototype.log` (red on base, green on the fix) · `byte-pin-on-base.log` · `mutants.py`, `mutants-prototype.log` (14 breaks, all caught) · `suites-prototype-nodb.log` (`./internal/web/ ./internal/launcher/ ./internal/sso/ ./internal/auth/... ./cmd/...` green on the prototype, database tests skipped) · `found-else-dev-login-next-probe.log` · four `proto-*.png` renderings.
