# Engineers stay signed in to the client until they sign out (1k5ntzu0b0k)

## Questions for Justin (each has a ⭐ recommended answer; "go" approves the plan, the proposed ACs and every ⭐)

**Q1. Admin page "Signed-in computers": in this story, or a follow-up card?**
- ⭐ **In this story.** One small page under "Sign-in and security". It lists each signed-in computer (person, computer name, system, signed in on, last renewed). Buttons: "Sign out" for one computer, "Sign out all" for one person. Every click is written to Change history.
- Follow-up card instead: this story then ships with no off switch on the server.
- Why ⭐: you chose "no time limit". Today a lost laptop is harmless after one hour. After this story it stays signed in for ever unless someone can end it on the server. The page is about 350 lines and reuses the Client versions page pattern. Note: the client then sends the computer's name (its host name) to your control plane, so admins can tell computers apart.

**Q2. A person leaves the company. What should end their client access?**
- ⭐ **For now: an admin clicks "Sign out all" for that person (Q1's page). I propose a follow-up card "Remove a person", which also ends their computers.**
- Or: ask for a browser sign-in again every 30 or 90 days. This goes against "no limit till the sign-out".
- Why ⭐: the control plane has no "remove a person" feature today (checked: users are only created, never removed or switched off). Today the one-hour pass hides this: after an hour the person needs the company login again. With a sign-in that never ends, removing the person at Google or the company SSO does **not** end their client access by itself. You should know this before saying go.

**Q3. May agents run the Windows secure-storage test on this desktop?**
- ⭐ **Yes.** The test writes one entry named `test/<random>` under "Leorna Client" in the Windows Credential Manager, reads it and deletes it. It never touches the real sign-in entry.
- No: then the Windows storage half of AC8 is proven only by Windows CI after the PR is open, and AC8 here proves only the lock half.
- Why ⭐: Windows has a size limit of 2,560 bytes per entry. The saved sign-in grows in this story. I want that proven on real Windows before review, not after.

**Q4. One live check by you (AC11), or none?**
- ⭐ **Keep AC11, and do it once at the end together with the live checks of the other four cards.** About 10 minutes of your time over two days: sign in once in the real app, open it the next day, see that it still works, then click "Sign out" on the admin page.
- Or say "drop AC11": every other AC is proven by agents.
- Why ⭐: agents prove each part (renewal, restart, Windows storage, admin sign-out) but never the real window, the real Credential Manager and a real night together.

**Q5. Who makes the renew pass?**
- ⭐ **The client makes it. The server only keeps its fingerprint (a SHA-256).** This is the same idea the sign-in already uses today (PKCE), continued for every renewal.
- Or the standard way: the server makes a refresh token and sends it to the client at every renewal.
- Why ⭐: (1) No long-lived secret ever travels from the server to the client, so a logged or copied server answer is worth nothing. (2) Someone who copies one renew request from a log or a proxy still cannot renew: the next proof was never sent. (3) A lost answer or a crash in the middle is safe without a "grace window" (see D4). (4) It adds only new endpoints, so old clients and old servers keep working. Details and what I rejected: D2 and "Choices made".

**Q6. Two builders in a row: control plane first, then client?**
- ⭐ **Yes.** About 1,400 lines in the control plane and 2,000 in the client, tests included. The contract between them is fixed in this plan (D3, D7).
- Or one builder for both: slower, and one context holds two repos.

## Status and bases

**Status:** approved 2026-12-17 by Justin ("go with all recommended"): every ⭐ answer, all proposed ACs (AC1–AC11) and S1–S5. See "Justin's answers" at the end. Card: [Engineers stay signed in to the client until they sign out](https://app.clickup.com/t/1k5ntzu0b0k), Sprint 13, assignee Justin, status "to do", no comments, **no ACs on the card** (it says the planner proposes them). Part 1 of 5 of "autonomous context switching" (`~/.hermes/plans/leorna/context-autoswitch-research.md`).

**Bases (read again at 13:58 EST, GitHub through gh):**
- **leorna-client:** local branch `feat/context-autoswitch` = `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` = head of Yan's draft PR #55 (open, draft, mergeable). It contains `main` `df3d620`. Story branch: `feat/1k5ntzu0b0k-persistent-sign-in` from it. **The client's integration branch for this story is `feat/context-autoswitch`, not `origin/main`.** So `ac-check.sh --base` is `b9e5933…`, and diff stats are against `feat/context-autoswitch`.
- **leorna-control-plane:** `main` = `0494fca31489468b00e0d0531b3e66ba1b2fcfc3`. Story branch: `feat/1k5ntzu0b0k-persistent-sign-in` from it.
- The shared main checkouts were not moved. The builders' worktrees start from these SHAs and check GitHub again first.

**If PR #55 changes or merges first:** PR #55 touches only the window's files (11 files: `index.html`, `sync.js`, `navigation.js`, styles, UI tests). It does not touch `login/`, `api/`, `desktop/` or `login.js`. The only shared file is `scripts/login-ui.test.cjs` (PR #55 changes 2 lines; this story adds tests at the end). New commits on PR #55: bring them into `feat/context-autoswitch`, then merge that into the story branch. PR #55 merged into `main`: merge `origin/main` into the story branch; from then on the base is `origin/main`. In both cases run the gates and every AC test again on the new head.

**Evidence folder:** `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/`.

## Playback

You asked for the first of the five cards: an engineer signs in once and stays signed in. Today the client gets a pass that lasts one hour and nothing renews it, so the engineer must approve in the browser again every hour. Your decisions: the sign-in has **no time limit**. It ends only when the engineer signs out, an admin signs the computer out, or the person is removed. The desktop app, the later background helper and the later `leorna` terminal command share one saved sign-in, and only one of them renews at a time. The renew pass changes at every use; if an old one is used again, that computer's sign-in is cancelled. Secrets stay only in the operating system's secure storage.

## Summary and size

- **Control plane (Part 1):** one migration (`000040`), three new client endpoints, the renew rules in the store, a small admin page, Change history entries. About 1,400 lines with tests.
- **Client (Part 2):** renewal inside package `login` (no caller changes its code), a file lock shared by all Leorna programs, offline behaviour, sign-out that also ends the sign-in on the server, one line in the window. About 2,000 lines with tests.
- **The access pass stays one hour** and keeps the scope `bundle:read usage:write`. Only the renewal is new. Old clients keep working on the new server. The new client keeps working on an old server (as a one-hour sign-in).
- **Every AC's named test is in the client repo**, because `ac-check.sh` takes one repo. They run the real client code against the story's real control-plane binary in dev mode on this machine. The control plane's own tests (tenant isolation, no time limit, migration) are supporting receipts.
- **Owed to you:** AC11 (live), if you keep it (Q4).
- **Forecast (low confidence):** control-plane builder 2–3 h, client builder 3–4 h of agent time, then reviews on both repos.

## Acceptance criteria

All are **proposed** by the planner; "go" approves them. Each has one named test in the client repo. "Renew pass" means the secret proof the client keeps to get a new one-hour access pass.

- AC1 (proposed): Given a signed-in engineer whose one-hour access pass has run out, or whose pass the server no longer accepts, when the client next talks to the server, then it gets a new pass by itself and the call succeeds, with no browser approval. Test: `TestAC1SignInIsRenewedWithoutTheBrowser`
- AC2 (proposed): Given the engineer closed the app and the saved access pass ran out long ago, when a Leorna program starts again, then it is signed in without the browser. Test: `TestAC2SignInSurvivesClosingTheApp`
- AC3 (proposed): Given a signed-in engineer, when they click Sign out, then the sign-in is removed from this computer and ended on the server (the old access pass and the old renew pass are both refused). If the server cannot be reached, the computer is signed out at once and the server is told at the next contact. Test: `TestAC3SignOutEndsTheSignInHereAndOnTheServer`
- AC4 (proposed): Given a copy of a computer's saved sign-in, when the copy and the real computer both renew, in either order, then the second one is refused, that computer's sign-in is cancelled on the server, and both must sign in again. Test: `TestAC4CopiedRenewPassCancelsTheComputersSignIn`
- AC5 (proposed): Given a signed-in computer, when an admin opens "Signed-in computers" and clicks Sign out for it, then the client is signed out at its next call, the computer is gone from the page, and Change history shows who did it. Test: `TestAC5AdminSignsAComputerOut`
- AC6 (proposed): Given the server renewed the sign-in but the answer never reached the client (network cut, or the app was killed), when the client tries again, also after a restart, then it gets a new pass and is not signed out. Test: `TestAC6LostRenewAnswerKeepsTheEngineerSignedIn`
- AC7 (proposed): Given several Leorna programs on one computer that share the saved sign-in, when they all need a new pass at the same moment, then exactly one of them renews, all of them work, and the sign-in is not cancelled. Test: `TestAC7TwoProgramsShareOneSignInAndRenewOnce`
- AC8 (proposed): Given Windows, then the largest possible saved sign-in fits in the Windows Credential Manager and reads back the same, and the renew lock keeps a second program out until the first one is done or has died. Test: `TestAC8WindowsSavedSignInAndRenewLock`
- AC9 (proposed): Given a control plane without this story, when the new client signs in, then it tries the new way first, falls back to today's sign-in, and works as a one-hour sign-in as it does today. Test: `TestAC9OlderServerStillGetsTheOneHourSignIn`
- AC10 (proposed): Given a signed-in engineer and no network, when the access pass runs out, then the client still shows them as signed in (marked "can't reach the server"), keeps the saved sign-in, and renews by itself when the network is back. Test: `TestAC10NoNetworkKeepsTheEngineerSignedIn`
- AC11 (proposed) (live): Given your real Windows app and a server running this story, when you sign in once and open the app again the next day, then Sync works with no browser sign-in; and when you click Sign out for that computer on the admin page, then the app asks you to sign in within a minute (checklist in "Live checklist").

**Server rules proven in the control plane (supporting receipts, not ac-check rows; "go" approves them too):**
- S1. A signed-in computer never ends by time: with the server clock moved 10 years on, a renewal still works. `TestClientDeviceSessionHasNoTimeLimit`
- S2. Company B's admin cannot see or sign out company A's computers, and a renew or sign-out call arriving at company B's address can do nothing to company A's computer. `TestClientDeviceSessionsAreTenantIsolated`
- S3. Only an admin can open the page or sign a computer out; a wrong or missing CSRF value is refused. `TestClientDevicesPageAdminOnlyAndTenantIsolatedWithPostgres`
- S4. The migration applies on existing rows, rolls back and applies again. `TestClientDeviceSessionsMigrationUpDownUp`
- S5. Today's one-hour sign-in is unchanged for old clients: the existing tests `TestDesktopAuthorizationProofScopeExpiryAndRevocation` and `desktop_google_approval_scoped_token` pass unedited, and the API compatibility check passes.

### Per-AC detail

Common environment for every client command (from the client worktree). Note the Go path: `~/.local/leorna-toolchain/go` is 1.27.3 and too old; the repos need 1.27.5.
```sh
export GOTOOLCHAIN=local PATH="$HOME/.local/leorna-toolchain/go1.27.5/bin:$HOME/.local/leorna-toolchain/bin:/usr/bin:/bin"
export GOFLAGS=-mod=vendor GOWORK=off
export TMPDIR="$HOME/.cache/b0k-<role>/t"; mkdir -p "$TMPDIR"
```
Extra environment for the end-to-end tests (every AC test except AC8). They skip without these variables, and **a log with `--- SKIP` for the AC's test is a failed check**:
```sh
docker start leorna-test-pg >/dev/null   # it was "Exited" on 2026-12-17
PGPW=$(docker inspect leorna-test-pg --format '{{range .Config.Env}}{{println .}}{{end}}' | sed -n 's/^POSTGRES_PASSWORD=//p'); [ -n "$PGPW" ] || { echo "empty leorna-test-pg password"; exit 1; }
PGPORT=$(docker port leorna-test-pg 5432/tcp | head -1 | sed 's/.*://')
DB=leorna_b0k_<role>_e2e_test; OLDDB=leorna_b0k_<role>_old_test
for d in $DB $OLDDB; do docker exec leorna-test-pg psql -U leorna -d leorna_test -q -v ON_ERROR_STOP=1 -c "CREATE DATABASE $d" </dev/null; done
( cd <control-plane story worktree> && env -u GOFLAGS -u GOWORK go build -o "$TMPDIR/control-plane" ./cmd/control-plane )
( cd <own detached copy of control-plane base 0494fca> && env -u GOFLAGS -u GOWORK go build -o "$TMPDIR/control-plane-old" ./cmd/control-plane )
export LEORNA_E2E_CONTROL_PLANE_BIN="$TMPDIR/control-plane"
export LEORNA_E2E_CONTROL_PLANE_MANIFEST=<control-plane story worktree>/config/manifest.example.json
export LEORNA_E2E_DATABASE_URL="postgres://leorna:${PGPW}@127.0.0.1:${PGPORT}/${DB}?sslmode=disable"
export LEORNA_E2E_OLD_CONTROL_PLANE_BIN="$TMPDIR/control-plane-old"          # AC9 only
export LEORNA_E2E_OLD_DATABASE_URL="postgres://leorna:${PGPW}@127.0.0.1:${PGPORT}/${OLDDB}?sslmode=disable"   # AC9 only
```
The password is read from the container and never printed. The old server needs **its own database**: a server refuses to start on a database that a newer server already migrated. Drop both databases when done (`DROP DATABASE … WITH (FORCE)`). Remove your own detached copy with `git worktree remove --force <own path>`, never a repo-wide prune.

| Test (run only this one) | Command | Why it fails on client base `b9e5933` | Screenshot |
| --- | --- | --- | --- |
| `TestAC1SignInIsRenewedWithoutTheBrowser` | `go test -v -count=1 -run '^TestAC1SignInIsRenewedWithoutTheBrowser$' ./login/` | The test files use names this story adds (`savedSignIn`, `m.lockPath`): the package fails to build with `undefined:`. | `ac1-terminal.png` |
| `TestAC2SignInSurvivesClosingTheApp` | same form, `./login/` | Same build failure. | `ac2-terminal.png` |
| `TestAC3SignOutEndsTheSignInHereAndOnTheServer` | same form, `./login/` | Same build failure. | `ac3-terminal.png` |
| `TestAC4CopiedRenewPassCancelsTheComputersSignIn` | same form, `./login/` | Same build failure. | `ac4-terminal.png` |
| `TestAC5AdminSignsAComputerOut` | same form, `./login/`, with `LEORNA_E2E_SNAPSHOT_DIR` set | Same build failure. | `ac5-console.png`: the real "Signed-in computers" page saved by the test (before the click), rendered in headless Chrome, no URL bar. |
| `TestAC6LostRenewAnswerKeepsTheEngineerSignedIn` | same form, `./login/` | Same build failure. | `ac6-terminal.png` |
| `TestAC7TwoProgramsShareOneSignInAndRenewOnce` | same form, `./login/` | Same build failure. | `ac7-terminal.png` |
| `TestAC8WindowsSavedSignInAndRenewLock` | `CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go test -c -o "$TMPDIR/login.test.exe" ./login/ && ( cd "$TMPDIR" && LEORNA_TEST_SECURE_STORE=1 WSLENV=LEORNA_TEST_SECURE_STORE ./login.test.exe -test.v -test.count=1 -test.run '^TestAC8WindowsSavedSignInAndRenewLock$' )` (PATH also needs `/mnt/c/Windows/System32`) | The cross-build fails with `undefined:`. | `ac8-terminal.png` |
| `TestAC9OlderServerStillGetsTheOneHourSignIn` | same form as the first row, `./login/` | Same build failure. | `ac9-terminal.png` |
| `TestAC10NoNetworkKeepsTheEngineerSignedIn` | same form, `./login/` | Same build failure. | `ac10-terminal.png` |

The live criterion (AC11) has no command: see "Live checklist".

**Not probed here:** the base failure shape. The AC tests are not written in this plan. They are in `package login` (internal) and use the new unexported names, so the base cannot build them.

### What each AC test asserts

All are in `package login`. The end-to-end ones use the harness in D9. "Age the saved pass" means: the test rewrites `expiresAt` in the saved record to a time in the past. That is exactly what the record looks like after the hour has passed. (The tests cannot move the client's clock forward instead: the client checks the server's expiry time against its own clock.)

- For AC1 (`login/ac_e2e_test.go`): sign in (one browser approval, counted by the harness). Three rounds: age the saved pass; `Status` says signed in; `GET /v1/client/session` through `manager.Client` answers 200; the saved access pass and the saved renew proof both changed. Then the "server no longer accepts it" case: put the round-1 access pass back into the record with a future expiry (the server deleted that pass two renewals ago); one call through `manager.Client` answers 200 (the client got 401, renewed, and sent it again); the record holds a new pass. At the end: approvals = 1, `Begin` was never called again.
- For AC2: sign in with vault V. Throw the `Manager` away. Age the saved pass by 400 days. Make a **new** `Manager` on V (a fresh process state). `Status` says signed in, `UserID` answers, a session call answers 200, approvals = 1.
- For AC3: (a) online: copy the record's secrets, call `Logout`; the vault has no sign-in entry; a raw `GET /v1/client/session` with the old access pass answers 401; a raw renew call with the copied secrets answers 400 `invalid_grant`; the admin page no longer lists the computer. (b) offline: sign in again; switch the harness network off; `Logout` returns the "server will be told" text and the vault has no sign-in entry; switch the network on; call `Status` (signed out); the old access pass now answers 401.
- For AC4: two sub-tests. (a) real computer first: sign in on vault V; clone V to V2 (the "copy"); the real one renews (works); the copy renews: refused, the copy's `Status` is signed out; the real one's next call fails with `ErrLoginRequired` and its vault entry is gone; a raw renew with any of the old secrets answers `invalid_grant`. (b) copy first: same start; the copy renews (works: this is the theft); the real one renews: refused; then the copy's next call also fails with `ErrLoginRequired`. In both, the admin page no longer lists the computer and Change history has the "copied sign-in" entry.
- For AC5: sign in with a random computer name. Dev-mode admin opens `/admin/client-devices`: one row carries `data-device-name="<that name>"`. Save the page (snapshot). Post the sign-out form with that row's `data-device-session` and the CSRF value: 303. The page no longer has the row. The client's next call fails with `ErrLoginRequired`; `Status` is signed out; the vault entry is gone. `/admin/audit` shows the "signed out a computer" entry. A post without the CSRF value answers 403 and changes nothing (asserted before the real click).
- For AC6: sign in; age the saved pass; make the harness drop the **answer** of the next renew call (the server still processes it). The call returns a network error; `Status` says signed in and offline; the vault still has the entry. (a) same process: next call works, 200. (b) crash: repeat, but after the dropped answer make a new `Manager` on the same vault; its call works. In both: approvals = 1, the admin page still lists the computer, and a further renewal works.
- For AC7 (`login/ac7_process_test.go`): the test binary starts 4 copies of itself as helper processes (like the lock probe in "Proved here"). All share one file-backed test vault (a JSON file, atomic rename; test code only) and one lock path. The saved pass is aged. A start file releases them at the same moment. Each helper does one session call and writes its result and how many renew calls it made. Assert: 4 results of 200; the sum of renew calls is exactly 1; afterwards the parent renews once more successfully (the sign-in was not cancelled).
- For AC8 (`login/ac8_windows_test.go`, `//go:build windows`): (a) build the largest valid saved record (200-byte display name, all three secrets); assert it is at most `maxSignInRecordBytes` (2,048); `OSVault.Set`, `Get` (equal), `Delete` under key `test/<random>`; skips without `LEORNA_TEST_SECURE_STORE=1`. (b) the lock on NTFS (`t.TempDir()` is under `%TEMP%`): a second `FileLock` in the same process waits; a helper process holding the lock keeps this process out; after the helper is killed the lock is free.
- For AC9: start the **old** server (D9). Sign in. Assert: the harness saw one `POST /v1/client/device-sessions` answered 405, then `POST /v1/client/token` answered 200; `Status` says signed in; a session call answers 200; the saved record has no `deviceSecret`. Age the saved pass: `Status` is signed out and the next call returns `ErrLoginRequired` (today's behaviour).
- For AC10: sign in; switch the harness network off; age the saved pass. `Status` returns signed in with `Offline` true and no error; the vault still has the entry; a call through `manager.Client` returns a network error that is **not** `ErrLoginRequired`. Switch the network on: the next call answers 200; `Status` has `Offline` false; approvals = 1.

### Supporting receipts (not ac-check rows; the verifier runs them and names both heads)

- **Control plane, Postgres (`LEORNA_TEST_DATABASE_URL`).** `./internal/store/postgres/`: `TestClientDeviceSessionsMigrationUpDownUp`, `TestClientDeviceSessionRenewRotatesAndDetectsReuse` (one case per row of D4's table), `TestClientDeviceSessionHasNoTimeLimit`, `TestClientDeviceSessionsAreTenantIsolated`, `TestClientDeviceSessionsCappedPerUser`, `TestClientDeviceRevokeDeletesItsAccessPasses`, `TestClientDeviceRevokeIsRecordedInChangeHistory`. `./internal/web/`: `TestClientDeviceSessionEndpointsValidateWithPostgres`, `TestClientDevicesPageFormsWithPostgres`, `TestClientDevicesPageAdminOnlyAndTenantIsolatedWithPostgres`. `./internal/clientauth/`: `TestDeviceSessionInputIsValidated`. Each new one must fail on control-plane base `0494fca` (build failure counts). The existing tests named in S5 pass unedited on head.
- **Client.** `./login/` unit tests on a fake server: `TestRenew*` (every branch of D6's table), `TestBearerIsOnlySentToTheCompanyServer`, `TestOldSavedSignInStillWorksForItsHour`, `TestParkedSignOutIsSentLater`, `TestFileLock*`; the five existing `login` tests pass (two need their fake server extended, see C2). `node --test scripts/login-ui.test.cjs` with the two new tests.
- **Cross-repo tie:** `cmp <client>/api/control-plane.openapi.yaml <control-plane>/contracts/control-plane.openapi.yaml` exits 0 on the two story heads. Every end-to-end log prints `control plane build: vcs.revision=<sha> vcs.modified=false`; the verifier and auditor check that it is the control-plane story head (and `0494fca…` for the old server in AC9).

## What exists today (checked at the bases; client lines are from `b9e5933`, control plane from `0494fca`)

- **One hour, no renewal.** `internal/clientauth/service.go:20-22`: `Scope = "bundle:read usage:write"`, `FlowTTL = 10 min`, `TokenTTL = time.Hour`. `internal/clientauth/README.md:8`: "There are no refresh tokens: expired clients prompt sign-in." Client `README.md:355`: "this version has no refresh token".
- **How sign-in works.** `POST /v1/client/authorizations` starts it with a PKCE challenge (`internal/web/client_auth.go:59-89`). The engineer approves in the browser (`:200-270`, CSRF). `POST /v1/client/token` swaps the device code and verifier for the pass (`:90-129`); the store does it in one transaction (`internal/store/postgres/client_auth.go:54-110`). Passes are stored as SHA-256 only (`migrations/000008`), with a CHECK that the scope is exactly `bundle:read usage:write`.
- **Every client route needs only a valid pass.** `requireClient` (`internal/web/client_auth.go:140-163`) answers 401 `CLIENT_AUTH_REQUIRED` and checks that the pass's tenant is the tenant of the address. No route checks a scope beyond the lookup's exact match (`client_auth.go:111-118` in the store). The context routes are behind the same check (`internal/web/handler.go:259-266` and below).
- **The client deletes an expired pass.** `login/manager.go:213-215` (`validToken`: not expired, and not more than 1 h 1 min ahead), `:216-235` (`stored`: invalid or expired → delete → `ErrLoginRequired`), `:270-302` (`Status`: 401/403 → delete; a network error → an error, so the window shows a failure), `:303-332` (`Logout`).
- **Where it is saved.** `login/store.go`: `OSVault` uses go-keyring, service "Leorna Client", key `auth/<sha256(backend URL + tenant)>`; "never falls back to a plaintext file or SQLite". The value is the JSON of `api.ClientToken`.
- **Nothing coordinates two programs.** No lock file exists in the client repo (`git grep -i flock` finds only vendored code). `cmd/leorna-client/main.go` has no single-instance check, so two app windows can already run at once.
- **The window stops checking after one failure.** `cmd/leorna-client/frontend/dist/login.js`: `refresh` schedules the next check only after a success; on an error it calls `fail()` and never checks again.
- **Strict request bodies.** Client-auth request schemas have `additionalProperties: false` and the server decodes with `DisallowUnknownFields` (`clientBody`). So a new field on an **existing** request would break a new client on an old server. This is why the story adds new endpoints only.
- **An old server answers 405 on the new paths** (proven, see below): the mux has a catch-all `GET /` (`handler.go:395`).
- **No way to remove a person.** `users` rows are created at first login; nothing deletes or disables them. `client_tokens` has `ON DELETE CASCADE` on the user, but nothing triggers it.
- **Contract files are identical** at the bases (sha256 `29291769…` for `contracts/control-plane.openapi.yaml` and the client's `api/control-plane.openapi.yaml`). The newest migration is `000039_context_shares`.

**Scope answer (the brief asked):** keep `bundle:read usage:write`. The context endpoints need only a valid client pass today. The scope text is compared for exact equality in three places (server lookup, database CHECK, client `validToken`), so changing it breaks every old client and needs a migration. The other four cards can use this same pass. A separate `context:*` scope is a possible follow-up, not needed now.

## Proved on this plan's own text (planner, 2026-12-17, scratch copies from `git archive` only; nothing in the repos changed)

1. **The contract text in D3 generates and fits.** Spliced into both repos' contract files (they stay byte-identical, `cmp` OK). Control plane: `go generate` in `packages/contracts` works; `go build ./...` then fails only with "`*Handler` does not implement `contracts.ServerInterface` (missing method `RefreshClientDeviceSession`)", which is the expected next step. Client: `scripts/generate-api.sh` works and `go build ./api/ ./login/` passes. The only removed line in both generated files is the reworded error description.
2. **A trap, found and avoided.** My first draft gave `platform` an enum `[windows, darwin, linux]`. oapi-codegen then renamed the existing constants `api.Windows/Darwin/Linux` to `api.ClientUpdateCheckPlatformWindows/…` (the self-update code uses them, e.g. `selfupdate/updater_test.go:187`). D3 uses a `pattern` instead; after that no existing generated name changes.
3. **An old server answers 405.** A probe test on the control-plane base: `POST /v1/client/device-sessions`, `…/refresh` and `…/revoke` each answer `405`, `Allow: GET, HEAD`, body "Method Not Allowed", content type text/plain.
4. **The migration SQL in D2 works on existing rows.** On a throwaway Postgres 18.6: the 39 base migrations applied; two tenants, two users and one old `client_tokens` row filled; up: the old row is unchanged (md5 over its old columns equal) and its new column is NULL. Nine bad writes are refused (another tenant's user, a duplicate device secret, an empty name, a 65-character name, an unknown system, a short hash, "revoked" without a reason, a reason without "revoked", an unknown reason). Deleting a device session deletes only its own passes. Down: the table and column are gone and the old row is unchanged. Up again: OK. Deleting the user deletes their sessions and passes. The container was removed. **Not proved here:** the same through the real migration runner and the base binary (task P2 does it).
5. **The lock code in D5 works on Linux and on Windows.** A probe test: a second lock in the same process waits; a helper process holding the lock keeps the test out; after the helper is killed the lock is free. `--- PASS` on Linux, and `--- PASS` as a cgo-free Windows binary run through WSL interop. `GOOS=darwin go vet` passes.
6. **An environment variable reaches a Windows program through interop** when `WSLENV` names it (needed for AC8's `LEORNA_TEST_SECURE_STORE`).
7. **Not proved here:** writing to the real Windows Credential Manager through interop (it needs your OK, Q3), and the macOS and Linux keychains (no Mac in this session; WSL has no Secret Service).

## Design

### D1. The idea in plain words

At sign-in the client makes two random secrets and keeps them in the secure storage:
- a **computer secret** that never changes. It names "this signed-in computer" to the server.
- a **renew proof** that is used once. Each time the client renews, it shows the current proof and hands over the fingerprint (SHA-256) of the **next** proof, which it made and saved first.

The server stores only fingerprints: of the computer secret, of the current proof and of the one before. It never sends a long-lived secret. To renew, the client sends `{computer secret, current proof, fingerprint of the next proof}` and gets a normal one-hour access pass back. Nothing else about the access pass changes.

If a proof is shown that is not the current one, someone has a copy. The server then cancels that computer's sign-in and deletes its access passes. One exception makes lost answers safe: the proof just before the current one, shown together with the **same** next fingerprint the server already holds, is the real client repeating a renewal whose answer got lost. The server answers "already done" (409) and gives **no** pass; the client then moves to its saved next proof and renews normally.

### D2. Table and migration (`internal/store/postgres/migrations/000040_client_device_sessions.{up,down}.sql`)

Up (proven as written):
```sql
-- A device session is one signed-in computer. It has no expiry: it ends when the engineer signs
-- out, an administrator signs it out, a used proof is seen again, or the user is deleted.
-- Only SHA-256 hashes of the device secret and of the refresh verifiers are stored.
CREATE TABLE client_device_sessions (
 id uuid PRIMARY KEY,
 tenant_id uuid NOT NULL,
 user_id uuid NOT NULL,
 device_secret_hash bytea NOT NULL UNIQUE CHECK (octet_length(device_secret_hash)=32),
 refresh_hash bytea NOT NULL CHECK (octet_length(refresh_hash)=32),
 previous_refresh_hash bytea CHECK (previous_refresh_hash IS NULL OR octet_length(previous_refresh_hash)=32),
 device_name text NOT NULL CHECK (char_length(device_name) BETWEEN 1 AND 64),
 platform text NOT NULL CHECK (platform IN ('windows','darwin','linux')),
 created_at timestamptz NOT NULL,
 last_renewed_at timestamptz NOT NULL,
 revoked_at timestamptz,
 revoked_reason text CHECK (revoked_reason IN ('signed_out','admin','reuse','replaced')),
 CHECK ((revoked_at IS NULL) = (revoked_reason IS NULL)),
 FOREIGN KEY (tenant_id,user_id) REFERENCES users(tenant_id,id) ON DELETE CASCADE
);
CREATE INDEX client_device_sessions_user_idx ON client_device_sessions (tenant_id, user_id, last_renewed_at DESC);
ALTER TABLE client_tokens ADD COLUMN device_session_id uuid REFERENCES client_device_sessions(id) ON DELETE CASCADE;
CREATE INDEX client_tokens_device_session_idx ON client_tokens (device_session_id) WHERE device_session_id IS NOT NULL;
```
Down (proven as written):
```sql
-- Access tokens of device sessions go with them: the older server could not revoke them by session.
DELETE FROM client_tokens WHERE device_session_id IS NOT NULL;
DROP INDEX IF EXISTS client_tokens_device_session_idx;
ALTER TABLE client_tokens DROP COLUMN IF EXISTS device_session_id;
DROP TABLE IF EXISTS client_device_sessions;
```
- **Backward compatible:** it only adds a table and a nullable column. Old code ignores both. No backfill.
- **Rollback note (for the PR):** rolling the server back needs the down file first, because the runner refuses to start when an applied migration is missing from its files. The down signs every renewing client out; they sign in again (one-hour sign-in on the old server).
- **Renumber note:** if a sibling takes `000040` on `main` first, rename this pair to the next free number and grep this story's tests for the old number. A database that already ran the old number: `UPDATE schema_migrations SET version=<new> WHERE version=40` (the SQL bytes are unchanged).
- Add the new table to the lists in `internal/store/postgres/store_test.go` (the two table lists near lines 34 and 104 and the `resetDatabase` drop list near line 502; drop it before `users`).
- `internal/store/postgres/dev_smoke.go:190` `RevokeSmokeSessions` deletes a user's `client_tokens`; it must also delete that user's `client_device_sessions`.

### D3. Contract (`contracts/control-plane.openapi.yaml`, then both repos regenerate)

Three **new** operations. No existing path, schema field or status code changes, except one description text. Insert the paths just before `  /v1/client/session:` and the schemas just before `    ClientAuthError:` (proven at these anchors).

```yaml
  /v1/client/device-sessions:
    post:
      operationId: startClientDeviceSession
      summary: Poll an approved device request and start a device session the desktop can renew
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ClientDeviceSessionStart'
      responses:
        '200':
          description: One-time exchange for a scoped desktop access token; the device session lasts until it is revoked
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClientToken'
        '400':
          $ref: '#/components/responses/ClientAuthFailure'
        '429':
          $ref: '#/components/responses/ClientAuthFailure'
        '503':
          $ref: '#/components/responses/ClientAuthFailure'
  /v1/client/device-sessions/refresh:
    post:
      operationId: refreshClientDeviceSession
      summary: Renew the desktop access token with the device session's rolling proof
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ClientDeviceSessionRefresh'
      responses:
        '200':
          description: A new scoped desktop access token; the proof has moved on to nextRefreshChallenge
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClientToken'
        '400':
          $ref: '#/components/responses/ClientAuthFailure'
        '409':
          $ref: '#/components/responses/ClientAuthFailure'
        '429':
          $ref: '#/components/responses/ClientAuthFailure'
        '503':
          $ref: '#/components/responses/ClientAuthFailure'
  /v1/client/device-sessions/revoke:
    post:
      operationId: revokeClientDeviceSession
      summary: Sign this device out
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ClientDeviceSessionRevoke'
      responses:
        '204':
          description: The device session is revoked, or no such session exists
        '400':
          $ref: '#/components/responses/ClientAuthFailure'
        '429':
          $ref: '#/components/responses/ClientAuthFailure'
        '503':
          $ref: '#/components/responses/ClientAuthFailure'
```
```yaml
    ClientDeviceSessionStart:
      type: object
      additionalProperties: false
      required: [deviceCode, codeVerifier, deviceSecret, refreshChallenge, deviceName, platform]
      properties:
        deviceCode: {type: string, minLength: 43, maxLength: 43}
        codeVerifier: {type: string, minLength: 43, maxLength: 43}
        deviceSecret: {type: string, minLength: 43, maxLength: 43, description: 'Random secret the desktop made for this sign-in; it never changes and names the device session on refresh and revoke'}
        refreshChallenge: {type: string, minLength: 43, maxLength: 43, description: 'Base64url SHA-256 of the first refresh verifier'}
        deviceName: {type: string, minLength: 1, maxLength: 64, description: 'Computer name shown to tenant administrators'}
        platform: {type: string, pattern: '^(windows|darwin|linux)$', description: 'A pattern, not an enum: a second enum with these values would rename the generated ClientUpdateCheck platform constants'}
    ClientDeviceSessionRefresh:
      type: object
      additionalProperties: false
      required: [deviceSecret, refreshVerifier, nextRefreshChallenge]
      properties:
        deviceSecret: {type: string, minLength: 43, maxLength: 43}
        refreshVerifier: {type: string, minLength: 43, maxLength: 43, description: 'The verifier whose SHA-256 the server holds; each verifier is accepted once'}
        nextRefreshChallenge: {type: string, minLength: 43, maxLength: 43, description: 'Base64url SHA-256 of the verifier the desktop will send next time'}
    ClientDeviceSessionRevoke:
      type: object
      additionalProperties: false
      required: [deviceSecret]
      properties:
        deviceSecret: {type: string, minLength: 43, maxLength: 43}
```
And in `ClientAuthError.error` the description becomes: `'authorization_pending, slow_down, expired_token, access_denied, invalid_grant, invalid_request, already_rotated or temporarily_unavailable'`.

- Every secret is 32 random bytes as 43 characters of unpadded base64url, like today's device code and verifier. A challenge is the unpadded base64url of the SHA-256 of the verifier's 43 ASCII characters (PKCE S256).
- **Compatibility:** additive only. Old client on new server: never calls the new paths; nothing it uses changed. New client on old server: gets 405 on the first new call and falls back (D6). The API compatibility check (`scripts/api_compat.py`) must pass against the base contract; run it as CI does. If the tool is not on this machine, report it as not run and read the PR's "API compatibility" check.
- The client copies the file byte for byte and regenerates (`api/README.md`).

### D4. Server rules (`internal/clientauth`, `internal/store/postgres/client_auth.go`)

`clientauth` gets three service methods, mirroring `Exchange` (validate with `validSecret`, hash with SHA-256, make the `lc_` pass the same way):
```go
func (s *Service) StartDevice(ctx context.Context, tenant store.TenantID, device, verifier, deviceSecret, refreshChallenge, deviceName, platform string) (Credentials, error)
func (s *Service) RefreshDevice(ctx context.Context, tenant store.TenantID, deviceSecret, refreshVerifier, nextRefreshChallenge string) (Credentials, error)
func (s *Service) RevokeDevice(ctx context.Context, tenant store.TenantID, deviceSecret string) error
var ErrRotated = errors.New("client device session already rotated")
```
and the `Repository` interface gets the three matching methods (`StartClientDeviceSession`, `RefreshClientDeviceSession`, `RevokeClientDeviceSession`), each taking the tenant, the hashes as `[32]byte`, and `now`. The two test fakes that implement `Repository` need stubs: `fakeRepository` in `internal/web/handler_test.go` and `domainClientRepo` in `internal/web/custom_domain_login_test.go`. Use the tenant type the package already uses for `Principal.TenantID`.

Input rules (`TestDeviceSessionInputIsValidated`): each 43-character value must decode to 32 bytes; `deviceName` is trimmed, 1–64 characters, no control characters; `platform` is one of the three. Anything else is `ErrInvalid`.

**Start** (one transaction; it is `ExchangeClientRequest` plus three steps): same checks and answers as today's exchange (pending, slow down, expired, proof mismatch, role). The authorization's tenant must equal the tenant of the address, else `ErrForbidden` and nothing is created. Then: insert the device session (`refresh_hash` = the decoded `refreshChallenge`); if the user now has more than 20 active device sessions, revoke the ones renewed longest ago with reason `replaced` (and delete their passes); insert the access pass with `device_session_id`; delete the authorization. A duplicate `device_secret_hash` is `ErrInvalid`.

**Renew** (one transaction; select the session by `device_secret_hash` **and** `tenant_id`, joined to its user, `FOR UPDATE` of the session row):

| Case | What the server does | Answer |
| --- | --- | --- |
| No such session for this tenant | nothing | 400 `invalid_grant` |
| Session is revoked | nothing | 400 `invalid_grant` |
| User's role is not admin or member (same test as `LookupClientToken`) | nothing | 400 `access_denied` |
| SHA-256(verifier) equals `refresh_hash`, and the next challenge differs from it | `previous_refresh_hash := refresh_hash`, `refresh_hash := next`, `last_renewed_at := now`; delete this session's passes except the newest one; insert a new one-hour pass with `device_session_id` | 200 with the pass |
| SHA-256(verifier) equals `previous_refresh_hash` **and** the next challenge equals `refresh_hash` | nothing | 409 `already_rotated`, interval 0, **no pass** |
| Anything else with a known, active session | `revoked_at := now`, `revoked_reason := 'reuse'`; delete all its passes; write the Change history record `client_device.reuse` with the system actor (`audit.SystemActor`) and the user as target; **commit**, then return the error | 400 `invalid_grant` |

Compare hashes with `subtle.ConstantTimeCompare`. Watch the last row: the transaction must **commit** although the method returns an error (a `defer tx.Rollback()` on every error path would undo the cancellation; the store test pins this). After a renewal at most two access passes of a session are valid: the new one and the one before it (so a call already on its way does not fail).

**Revoke** (client sign-out): active session for this secret and tenant → `revoked_at := now`, reason `signed_out`, delete its passes. Unknown or already revoked → nothing. Both answer 204, so the call tells a guesser nothing.

**Unchanged on purpose:** `LookupClientToken` (a revoked session has no passes left, deleted in the same transaction as the revoke); `RevokeClientToken` / `DELETE /v1/client/session` (deletes that one pass, as today); `TokenTTL` (one hour: old clients reject a longer pass); `Scope`; the approval page.

**No time limit:** nothing deletes or refuses an active session because of its age. The cleanup that already runs in `CreateClientRequest` (under its advisory lock) also deletes device sessions revoked more than 30 days ago, and nothing else.

**Handlers** (`internal/web/client_auth.go`, mirroring `ExchangeClientAuthorization`): discovery must exist (else 503), a limiter, `clientBody` (strict JSON, 4,096 bytes), then the service call with the address's tenant. Start uses the existing poll limiter and the existing error mapping. Renew and revoke share a new limiter `clientRefreshLimiter` (1,000 per minute per process, like the poll limiter); over it: 429 `slow_down`, interval 60. Renew maps `ErrRotated` → 409 `already_rotated` (interval 0), `ErrInvalid` → 400 `invalid_grant`, `ErrForbidden` → 400 `access_denied`, other → 503 `temporarily_unavailable` (interval 5). Malformed input → 400 `invalid_request`. Routes are unauthenticated like `POST /v1/client/token`, registered next to it (`handler.go:259-266`). Never log a body or a secret.

### D5. Admin page and Change history (Q1)

Store, new file `internal/store/postgres/client_devices.go`, admin only through `beginOrg(ctx, actor, write)` (`teams.go:31`), every query filtered by the actor's tenant:
```go
type ClientDevice struct{ ID, UserID, DisplayName, Email, DeviceName, Platform string; CreatedAt, LastRenewedAt time.Time }
func (database *Store) ListClientDevices(ctx context.Context, actor store.Principal) ([]store.ClientDevice, error)        // active only, by person then newest; at most 2,000
func (database *Store) RevokeClientDevice(ctx context.Context, actor store.Principal, sessionID string) error            // not this tenant's or not active: store's not-found error
func (database *Store) RevokeClientDevicesOfUser(ctx context.Context, actor store.Principal, userID string) (int, error)
```
Each revoke sets reason `admin`, deletes the passes and calls `appendAudit` (`audit.go:13`) in the same transaction: action `client_device.revoke` (target: the person; detail: computer name) and `client_device.revoke_person` (target: the person; detail: how many). Put the type where sibling store types live.

Page, new file `internal/web/client_devices.go`, following `internal/web/client_versions.go` (GET view; POST with the `csrfToken` form field checked against the `__Host-leorna-csrf` cookie; 303 back to the page):
- `GET /admin/client-devices`: title "Signed-in computers". One short intro line: "These computers stay signed in to the Leorna client until someone signs them out." A table: Person (name and email), Computer, System (Windows / macOS / Linux), Signed in, Last renewed, and a "Sign out" button. Per person with more than one computer: "Sign out all". Empty state: "No computer is signed in."
- `POST /admin/client-devices/revoke` with `csrfToken`, `sessionId`. `POST /admin/client-devices/revoke-person` with `csrfToken`, `userId`.
- **Fixed markers (the client's AC5 test reads them):** each row is `<tr data-device-session="<session uuid>" data-device-user="<user uuid>" data-device-name="<computer name>">`.
- Routes use `requireSession(requireAdmin(…))` like `handler.go:277-278`.
- Link "Signed-in computers" in the "Sign-in and security" group of `internal/web/admin_home_pages.go:19`. The tests `TestEveryConsolePageIsReachableFromAdminHome` and `TestAdminHomeGroupsPagesUnderHeadings` pin the links: update them.
- Words in `internal/web/audit_words.go` for the three actions (`client_device.revoke`: "signed a computer out"; `client_device.revoke_person`: "signed out all computers of"; `client_device.reuse`: "A copied sign-in was used. Leorna signed the computer out."). `TestChangeHistoryWordsEveryRecordedAction` pins the list.

If you answer Q1 with "follow-up card": drop D5, the routes, AC5 and S3; keep the reuse record in Change history.

### D6. Client: renewal inside package `login`

**No exported signature changes.** `login.New(vault, httpClient)`, `Begin`, `Poll`, `Status`, `Client`, `HandoffClient`, `UserID`, `Logout`, `Cancel` keep their shape, so `desktop/bridge.go`, `desktop/drift.go`, `desktop/handoff.go`, `desktop/selfupdate.go` and `devsmoke/runner.go` compile unchanged. New exported things: `Status.Offline bool` (`json:"offline"`), `login.FileLock`, `login.DefaultLockPath()`.

**Saved record** (same vault key as today; new file `login/signin.go`):
```go
// savedSignIn is the vault entry: today's token plus the renewal secrets.
// An entry without deviceSecret is a one-hour sign-in from an older client or server.
type savedSignIn struct {
	api.ClientToken
	DeviceSecret        string `json:"deviceSecret,omitempty"`
	RefreshVerifier     string `json:"refreshVerifier,omitempty"`
	NextRefreshVerifier string `json:"nextRefreshVerifier,omitempty"`
}
const maxSignInRecordBytes = 2048 // Windows Credential Manager allows 2,560 bytes per entry
```
The JSON is today's JSON plus three fields. An older client reads it as a normal pass (it decodes leniently, `manager.go:229`). The largest record is about 800 bytes (display name is at most 200 bytes, `validToken`). If a record would be larger than the limit, refuse to save and fail the sign-in.

**`Manager` gets** `lockPath string` (default `DefaultLockPath()` = `<os.UserConfigDir()>/Leorna/sign-in.lock`, the folder the app already uses, `application/application.go`), `deviceName func() string` (default: `os.Hostname()`, kept to letters, digits, space, `-`, `_`, `.`; other characters become `-`; cut to 64; empty → `Computer`) and the platform from `runtime.GOOS`.

**Sign-in (`Begin`, `Poll`).** `Begin` also makes the computer secret and the first proof (same generator as the code verifier) and keeps them in the pending flow (memory only). `Poll` calls `StartClientDeviceSession` first. Status **404 or 405** means an older server: remember that in the flow and call today's `ExchangeClientAuthorization` in the same `Poll` (and in later polls). Every other answer is handled exactly as today's exchange answers (pending, slow down, expired…). Never fall back on 400, 429 or 5xx. On 200: check the pass as today (`validToken`), save the record with the secrets; if saving fails, call the revoke endpoint (best effort) and return today's error.

**Getting a pass for a call (`fresh`).** Read the record. A one-hour record: today's rules (expired → delete → `ErrLoginRequired`). A renewing record: if the pass has 5 minutes or more left, use it; otherwise `renew`.

**`renew(ctx, company, failedPass)`**, under the process mutex **and** the file lock (wait at most 30 s for the lock; any lock error is a "try later" error, never a sign-out):

| Step | Rule |
| --- | --- |
| 1 | Read the record again. If its pass is not `failedPass` and has 5 minutes or more left, another program renewed: return it. |
| 2 | If `nextRefreshVerifier` is empty: make a random one and **save the record first**. If it is not empty: **use the saved one, never a new one.** (A new one after a lost answer would look like a copied sign-in.) |
| 3 | `POST …/refresh` with the secret, the current proof and the challenge of the next proof. |
| 200 | Move the next proof to current, clear next, put the new pass in, save. Then check the pass. If only the time is wrong (this computer's clock is off): return a "try later" error that says to check the clock; keep the record. If the tenant, scope or type is wrong: delete the record, call revoke, `ErrLoginRequired`. |
| 409 `already_rotated` | The earlier answer was lost. Move the next proof to current, make a new next, save, and do step 3 once more. |
| 400 `invalid_grant` or `access_denied` | The sign-in was ended on the server: delete the record, return `ErrLoginRequired`. |
| Network error, 429, 5xx, anything else | "Try later" error. Keep the record. Do not try again for 30 s (calls in that time use the pass if it is still valid, else return the same error). |

If a save fails after a 200, the vault still holds the old proof and the saved next proof; the next run gets 409 and recovers. That is why step 2 saves first.

**Calls (`Client`, `HandoffClient`).** Replace the fixed bearer header (today a request editor, `manager.go` `client`/`limitedClient`) with a small wrapper around the HTTP client the generated API client uses (`api.WithHTTPClient`): for each request call `fresh`, set `Authorization`, send. On **401** from a renewing record, when the request can be sent again (`GetBody` set or no body): close the answer, call `renew` with the pass that failed, send once more. Add the header only for the company's own server address (scheme and host equal); `TestBearerIsOnlySentToTheCompanyServer` pins it. `Client` itself still returns `ErrLoginRequired` when there is no record. Errors from the wrapper keep their identity through `errors.Is` (`http.Client` wraps them in `*url.Error`, which unwraps).

**`Status`.** Renewing record: get a pass (`fresh`). `ErrLoginRequired` → signed out (as today). A "try later" error → `Status{Authenticated: true, Offline: true, DisplayName: <saved>, ExpiresAt: <saved>}`, **no error**. Otherwise ask `GET /v1/client/session` through the wrapper; a network error → the same offline status; 401/403 after the retry → delete, signed out. One-hour records behave as today.

**`Logout`.** Renewing record: delete the record first (so the computer is signed out whatever happens), then `POST …/revoke`. If the server cannot be reached: keep the computer secret in the vault under `signout/<same hash as the auth key>` (a JSON list, at most 8, oldest dropped) and return "Signed out on this computer. The server could not be reached; it will be told the next time Leorna connects." The parked list is sent at the next `Status` or `Begin` that reaches the server (checked once per process and after a parked sign-out; 204 or 400 removes the entry). A parked computer secret alone cannot renew anything; it can only end the sign-in. One-hour records: today's behaviour and text.

**The lock** (new files in `login/`, proven as written in "Proved here" item 5; all three build without cgo):
```go
// login/filelock.go
package login

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"time"
)

var errLockBusy = errors.New("lock is held")

// FileLock takes an exclusive lock on the file at path, creating it when
// needed, and returns the function that releases it. It is held by this
// process alone: a second FileLock on the same path, from this or any other
// process, waits until the first is released or ctx ends. The operating
// system drops the lock when the process dies, so a crash never leaves it held.
func FileLock(ctx context.Context, path string) (func(), error) {
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return nil, err
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return nil, err
	}
	for {
		err := tryLockFile(file)
		if err == nil {
			return func() { _ = unlockFile(file); _ = file.Close() }, nil
		}
		if !errors.Is(err, errLockBusy) {
			_ = file.Close()
			return nil, err
		}
		select {
		case <-ctx.Done():
			_ = file.Close()
			return nil, ctx.Err()
		case <-time.After(50 * time.Millisecond):
		}
	}
}
```
```go
// login/filelock_unix.go
//go:build !windows

package login

import (
	"errors"
	"os"

	"golang.org/x/sys/unix"
)

func tryLockFile(file *os.File) error {
	err := unix.Flock(int(file.Fd()), unix.LOCK_EX|unix.LOCK_NB)
	if errors.Is(err, unix.EWOULDBLOCK) {
		return errLockBusy
	}
	return err
}

func unlockFile(file *os.File) error { return unix.Flock(int(file.Fd()), unix.LOCK_UN) }
```
```go
// login/filelock_windows.go
package login

import (
	"errors"
	"os"

	"golang.org/x/sys/windows"
)

func tryLockFile(file *os.File) error {
	err := windows.LockFileEx(windows.Handle(file.Fd()), windows.LOCKFILE_EXCLUSIVE_LOCK|windows.LOCKFILE_FAIL_IMMEDIATELY, 0, 1, 0, new(windows.Overlapped))
	if errors.Is(err, windows.ERROR_LOCK_VIOLATION) || errors.Is(err, windows.ERROR_IO_PENDING) {
		return errLockBusy
	}
	return err
}

func unlockFile(file *os.File) error {
	return windows.UnlockFileEx(windows.Handle(file.Fd()), 0, 1, 0, new(windows.Overlapped))
}
```
`golang.org/x/sys` v0.47.0 is already vendored (`unix` and `windows`). Check `vendor/modules.txt` lists both packages; if `go mod vendor` is needed, run it and say so. No new module.

**For the next four cards:** the helper and the `leorna` command call `login.New(login.OSVault{}, nil)` and `Client(company)`. They get the same vault entry and the same lock file with no extra code. That is the whole reuse surface.

### D7. Client window (`cmd/leorna-client/frontend/dist/login.js`, `scripts/login-ui.test.cjs`)

- When `status.authenticated && status.offline`: keep the signed-in view (Sign out button stays) and show "Signed in as <name>. The server can't be reached right now. Leorna keeps trying." Keep the 30-second check running.
- When `LoginStatus` throws while the card was showing a signed-in state: show the error as today, **and** check again after 30 s (today it stops for ever).
- Two new node tests with the existing `mount(bridge)` helper: "keeps the signed-in view while the server cannot be reached" and "checks again after a failed status check". If a generated Wails model lists the fields of `login.Status` (grep `displayName` under `cmd/leorna-client/frontend`), add `offline` there too.

### D8. Secure storage on each system

- **Windows (Credential Manager):** 2,560 bytes per entry; the record is capped at 2,048 and proven by AC8. Entries are per Windows user; any program of that user can read them, which is what lets the app, the helper and the command share it. They do not roam to other PCs.
- **macOS (Keychain):** go-keyring calls `/usr/bin/security`; the whole command is limited to 4,096 characters with the secret in base64, so 2,048 bytes fit (about 2,750 characters). Items made this way can be read by any program of the user that calls `security`; that is today's behaviour and also what makes sharing work. Not tested here (no Mac in the agent sessions); the existing Mac CI/build is the only check. **Moving to a new Mac with Migration Assistant copies the login keychain:** two Macs then hold one sign-in, and the second one to renew trips the copy check. Both sign in again. That is the design working, and the README says so.
- **Linux (Secret Service over D-Bus):** works on a desktop with a keyring. A headless Linux box or WSL has none, so sign-in fails there as it does today ("never falls back to a plaintext file"). That matters for the later `leorna` command on servers: a follow-up, not this story.
- **Restoring a backup or a VM snapshot** brings back an old proof. The next renewal then looks like a copy, the server cancels the sign-in, and the engineer signs in once. Stated in the README.

### D9. End-to-end harness (`login/e2e_harness_test.go`; a lean copy of the proven `selfupdate/e2e_harness_test.go`)

`newE2E(t)` skips unless the three `LEORNA_E2E_*` variables are set (`newOldE2E(t)` uses the two `LEORNA_E2E_OLD_*` ones and the same manifest). Then, as the self-update harness does:
1. read the binary's build info, fail unless `vcs.revision` is set and `vcs.modified=false`, and log `control plane build: vcs.revision=<sha> vcs.modified=false`;
2. start it on a free loopback port with `LEORNA_DEV_MODE=1`, `LEORNA_AUTO_SETUP=1`, `LEORNA_PUBLIC_BASE_URL=https://demo.leorna.invalid`, a random `LEORNA_SECRET_ENCRYPTION_KEY` and the database URL; wait for `/readyz`; kill it in `t.Cleanup`; the server log goes to a temp file and is never printed whole;
3. one `http.Client` whose transport sends `https://demo.leorna.invalid` to the loopback port and keeps the Host header, with a cookie jar. **New here:** the transport counts requests per method and path, can be switched "offline" (every request fails with a network error), and can drop the answer of the next request to one path (send it, read it, return an error);
4. admin: `GET /dev/login?next=/admin/client-devices`; the CSRF value is the jar's CSRF cookie; `post(action, fields)`; `page(path)` returns the HTML;
5. client sign-in: `onboarding.HTTPResolver`, `login.New(<vault>, client)`, set `manager.lockPath` to a file in `t.TempDir()` and `manager.deviceName` to `e2e-<random>`, `Begin`, `POST /client/authorize` with `user_code` and `csrf` (counted as an approval), `Poll` until signed in;
6. helpers: `ageSavedPass(vault, company, d)`, `cloneVault(v)`, `rawSession(pass)` (status of `GET /v1/client/session` with that pass), `rawRenew(secrets)`;
7. when `LEORNA_E2E_SNAPSHOT_DIR` is set, AC5 writes the page HTML to `<dir>/<test name>.html`.

It prints no pass, secret, sign-in code, tenant ID or password. In dev mode every client is the same demo admin in one tenant: fine for these tests, and the reason tenant isolation is proven in the control plane (S2). All tests may share one database: each uses its own random computer name. **First step of the client build:** prove steps 1–5 against a binary built from the control-plane **base** (dev login, sign-in, session answers 200) before writing any AC test.

### D10. Security notes

- **Stolen renew pass (the vault was copied).** The thief can renew, as with any refresh token. The moment the real computer and the copy have both renewed, the server sees a used proof again, cancels the sign-in and deletes its passes (AC4). The reuse is written to Change history. An admin can end it at any time (AC5). Access passes still last only one hour.
- **A logged or observed renew request** (proxy, crash dump, log line) contains the computer secret, a proof that is now used up, and only the **fingerprint** of the next proof. It cannot renew. It can only trip the copy check, which signs that computer out: a nuisance, not a leak.
- **Reuse.** One rule, one row in D4's table; the only tolerated repeat gives no pass. The cancellation is committed even though the call returns an error.
- **Cross-tenant.** Every row has `tenant_id`. Start, renew and revoke take the tenant from the address the request arrived at and select with it; the wrong tenant's address sees "no such session" and changes nothing. Admin list and revoke filter by the admin's tenant inside the transaction. The foreign key `(tenant_id, user_id)` stops a session pointing at another tenant's user (proven). Negative tests: S2, S3.
- **Sign-out while offline.** The computer is signed out at once (the record is deleted first). Only the computer secret is parked, and it can only end the sign-in. Until the server hears of it, the session stays listed on the admin page; an admin can end it there.
- **Admin removal.** Admin sign-out deletes the session's access passes in the same transaction, so the very next client call gets 401 and the renewal gets `invalid_grant`. Deleting a user row cascades to sessions and passes (proven). There is no "remove a person" feature yet (Q2).
- **At rest on the server:** SHA-256 of 256-bit random values only. No secret is ever logged; bodies are at most 4,096 bytes and decoded strictly.
- **Guessing:** 256-bit secrets; constant-time comparison; a shared limiter on renew and revoke; revoke always answers 204.
- **No new trust in the client:** the scope, the one-hour pass and `requireClient` are unchanged. No dev-login stub, no bypass, no relaxed check; tests use the dev mode and fixtures that already exist.
- **Guards that get mutation proof** (`mutation-testing-discipline`, under the 4G memory cap): the proof comparison; the "previous proof and same next" condition; the reuse cancellation and its commit; the tenant filter in renew, revoke and the admin methods; the admin check; deleting passes on revoke; on the client: the file lock, "use the saved next proof", "save before sending", the 404/405-only fallback, the bearer host check.

### D11. Docs

Control plane: rewrite `internal/clientauth/README.md` (it says "There are no refresh tokens"): what a device session is, the three endpoints, D4's table, no time limit, how it ends, the test names. One paragraph in `internal/web/README.md` for the page. Client: rewrite the README section "Scoped desktop login" (line 342; it says "this version has no refresh token"): stay signed in, where it is saved, the lock file, what happens offline, the backup/new-computer note, the older-server fallback, how to run the end-to-end tests. `login/` gets a short README if it has none.

### D12. Merge order

Control-plane PR first, then the client. Either order is safe (a new client falls back on an old server; an old client never calls the new paths), but only the pair gives the feature. At hand-over the client's contract snapshot must be byte-identical to the control plane's.

## Skills

- Every role: `leorna`, then `engineering-best-practices`.
- Builders: `test-driven-development`, `mutation-testing-discipline` (D10's guards), `security-best-practices`, `api-contract-drift-guard`. Control-plane builder also: `multi-tenant-auth-management`, `backend-data-migrations`. Client builder also: `frontend-testing-workflow` (the two window tests).
- Reviewers: `requesting-code-review`, `code-review-practice`, `security-best-practices`; plus `multi-tenant-auth-management` for the control plane.
- Fixers: `receiving-code-review`, `test-driven-development`. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
- `api-contract-drift-guard` and `backend-data-migrations` end with "Mandatory Validation and Agent Defect Loop": the loop's agents are the pipeline's own fixer, reviewer and verifier, started by the main session.
- Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Two-repo verification mechanics (orchestrator)

- `ac-check.sh --repo <client worktree> --base b9e59335d1a4e8fb6ea84c79d02259bc6834078f --plan <evidence>/plan-approved.md --reviews <evidence> <evidence>/verifier/ac.json <evidence>/auditor/ac.json` covers the ten agent-run ACs. The live one is owed to Justin.
- Reviews are per repo: `<evidence>/review-<n>/review.json` for the client and `<evidence>/control-plane/review-<n>/review.json` for the control plane. Run `review-check.sh` once per repo (client base `b9e5933…`, control-plane base `0494fca…`); MOVE ON needs both.
- The verifier and the auditor each build the control-plane binary from the control-plane story head and the old one from `0494fca`, run the supporting receipts and both repos' gates, run the `cmp`, and name both heads. A control-plane head change after acceptance needs review → verifier → auditor again.
- Builder order (Q6): builder 1 builds Part 1 and stops at `ready-for-review` with branch and head. Builder 2 gets that head and builds Part 2. The control-plane review can start while builder 2 works.
- The session sits in neither repo's story worktree: start every writing agent with its own worktree as the global rules say.

## Host prerequisites (checked 2026-12-17 on the WSL desktop)

Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5` (use this path; `…/go` is 1.27.3 and fails with "go.work requires go >= 1.27.5"); golangci-lint and govulncheck in `~/.local/leorna-toolchain/bin`; gcc present; Docker works; the image `postgres:18.6-alpine3.23` is local; `leorna-test-pg` exists but is **Exited** (`docker start leorna-test-pg`); Chrome for Testing at `~/.cache/chrome-for-testing/chrome-linux64/chrome`; gitleaks at `/usr/local/bin/gitleaks`; WSL interop runs Windows test binaries. No earlyoom kill in the last 2 hours. Gates: control plane `make check` and `bash ./scripts/test-module-add.sh`; client `make check`, then `node --test scripts/*-ui.test.cjs`, then `make lint audit` (`leorna` skill, `references/gates.md`). Keep `TMPDIR` short and real (`~/.cache/b0k-<role>/t`). A command that dies with SIGTERM, exit 137 or 143, or "Killed" may be an earlyoom kill: check the earlyoom log before reading it as a result, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Mutation runs always use that cap.

## Tasks — Part 1: control plane (builder 1)

Worktree and branch `feat/1k5ntzu0b0k-persistent-sign-in` from `0494fca…` (check GitHub `main` first; if it moved, start from the new SHA and say so). One commit per task, `feat(1k5ntzu0b0k): …`, each green (`go build ./... && go vet ./...` plus the task's tests). Write each test first and see it fail for the stated reason. No `.github/` change. Leave the untracked `deploy/local/` alone.

- **P1. Contract.** D3's YAML at the two anchors and the description change; `make generate`; add the three operations to the server stub in `packages/contracts/roundtrip_test.go` if it lists operations; a contracts test that decodes one literal body per new request schema and refuses an extra field. `make contracts-check` passes. Check no existing generated name changed: `git diff <base> -- packages/contracts/controlplane.gen.go | grep '^-'` shows only the reworded description line and the embedded-spec blob. The build stays red until P4 adds the handlers; to keep each commit green, add the three handler methods in this commit answering 503 `temporarily_unavailable`.
- **P2. Migration.** D2's two files; the three lists in `store_test.go`; `TestClientDeviceSessionsMigrationUpDownUp` (apply, drop, apply; the nine refusals from "Proved here" item 4). Then the existing-rows proof from `backend-data-migrations`: fill a throwaway database through the **base** binary (dev mode, one client sign-in), start the head binary (it applies `000040`), check the old `client_tokens` rows by md5 over their old columns, run the down file plus `DELETE FROM schema_migrations WHERE version=40` in one transaction, start the base binary as the control, start the head binary again. Save the log to `<evidence>/builder-cp/`.
- **P3. Rules and store.** `clientauth` (D4): the three service methods, `ErrRotated`, input rules, `TestDeviceSessionInputIsValidated`. Store methods in `internal/store/postgres/client_auth.go` with `TestClientDeviceSessionRenewRotatesAndDetectsReuse` (one case per table row; after the reuse case the row is revoked in a **new** connection, proving the commit; a second renew with the right proof is then refused), `TestClientDeviceSessionHasNoTimeLimit` (inject the clock: renew at +10 years works, the pass lasts one hour), `TestClientDeviceSessionsAreTenantIsolated`, `TestClientDeviceSessionsCappedPerUser` (the 21st sign-in revokes the one renewed longest ago with reason `replaced`), `TestClientDeviceRevokeDeletesItsAccessPasses` (lookup of the old pass fails; at most two passes live after three renewals), the cleanup of sessions revoked more than 30 days ago (and that an active session 10 years old is kept), `RevokeSmokeSessions`. Stubs in the two fakes.
- **P4. Client endpoints.** The three handlers and routes (D4); `TestClientDeviceSessionEndpointsValidateWithPostgres`: unknown field, 42- and 44-character values, bad platform, two JSON values, a 5 KiB body, wrong content type → 400; pending approval → 400 `authorization_pending`; full flow → 200 and the pass works on `GET /v1/client/session`; renew → 200 and the body has every `ClientToken` field; repeat with the previous proof and the same next → 409 `already_rotated` and the body has no `accessToken`; another next → 400 and the session's pass now answers 401; revoke → 204 twice; another tenant's address → `invalid_grant` and nothing changed; the limiter → 429. Today's `POST /v1/client/token` tests pass unedited.
- **P5. Admin page and Change history** (Q1; D5). `TestClientDevicesPageFormsWithPostgres` (the markers; sign out one; sign out all of a person; 303; unknown id → not found; missing or wrong CSRF → 403 and nothing changed; the three audit rows and their words), `TestClientDevicesPageAdminOnlyAndTenantIsolatedWithPostgres` (member 403 on page and both posts; signed-out redirect; tenant B's admin sees none of tenant A's computers and cannot sign one out by its id), `TestClientDeviceRevokeIsRecordedInChangeHistory`, the admin-home and audit-words pins.
- **P6. Docs and record.** D11's control-plane files. Append to `delivery/stories.json` as text, last entry: `"1k5ntzu0b0k": {"name": "Engineers stay signed in to the client until they sign out", "prs": {"LeornaAI/leorna-control-plane": [], "LeornaAI/leorna-client": []}}` (check every earlier entry is unchanged by value).
- **P7. Gates, mutation proof, demo.** `make check` and `bash ./scripts/test-module-add.sh` with real exit codes saved to `<evidence>/builder-cp/`; the API compatibility check (D3); mutation proof for D10's control-plane guards; run the server in dev mode on a throwaway database and save real screenshots of the page (empty, and with one computer) to `<evidence>/builder-cp/` (no URL bar, no tenant ID, no email of a real person). Stop at `ready-for-review`; report branch, head, and anything in D3 or D5's markers that had to differ (it should not).

## Tasks — Part 2: client (builder 2)

Worktree and branch `feat/1k5ntzu0b0k-persistent-sign-in` from `feat/context-autoswitch` = `b9e5933…` (check PR #55's head first; if it moved, see "Status and bases"). Needs builder 1's control-plane head. Same commit rules; no `.github/` change; no new module.

- **C1. Harness proof.** D9's first step against a binary built from the control-plane **base**: `login/e2e_harness_test.go` with a temporary `TestE2EHarnessSignsIn`. Stop and report if it cannot sign in.
- **C2. Contract.** Copy builder 1's contract over `api/control-plane.openapi.yaml`, `make generate`, `make contracts-check`. Extend `mockIDP` in `login/manager_test.go`: it returns a transport error for unknown paths today, so give it the new start path (the five existing tests must pass, and one variant answers 405 there to cover the fallback).
- **C3. Lock.** D6's three lock files and `login/filelock_test.go`: `TestFileLockExcludesTheSameProcess`, `TestFileLockExcludesAnotherProcess`, `TestFileLockIsFreedWhenTheHolderDies` (helper process = the test binary run again through `os.Executable()`, never `os.Args[0]`: on Windows that path is refused).
- **C4. Record and sign-in.** `savedSignIn`, the size limit, `Begin`/`Poll` with the fallback (D6). Tests on the fake server: new server → record has the three… two secrets and no next proof; 405 and 404 → one-hour record; 400/429/503 on the new path → no fallback; vault failure → revoke called; `TestOldSavedSignInStillWorksForItsHour`.
- **C5. Renewal.** `fresh`, `renew`, the HTTP wrapper (D6). `TestRenew*` on the fake server, one per table row, plus: the saved next proof is sent again after a failed call (byte-equal challenge); nothing is sent before the record with the next proof is saved (a vault that fails `Set` → no request); the 30-second pause; 401 → renew → one retry and no second retry; a request body is sent again intact; `TestBearerIsOnlySentToTheCompanyServer`; concurrent calls in one process renew once.
- **C6. Status, sign-out, parked sign-out** (D6). Tests: offline status; signed out after `invalid_grant`; `Logout` deletes before calling; `TestParkedSignOutIsSentLater`; the texts.
- **C7. End-to-end ACs.** `login/ac_e2e_test.go`, `login/ac7_process_test.go`, `login/ac8_windows_test.go` against builder 1's head (and the old binary for AC9); remove C1's temporary test. Build and run AC8 through WSL interop (with Q3's OK; without it, run only its lock half and say so).
- **C8. Window.** D7's two changes and two node tests. Run all `scripts/*-ui.test.cjs`.
- **C9. Callers.** No code change expected in `desktop/` or `devsmoke/`. Run their tests; `GOOS=windows go vet` as the gates reference says. If a caller treats the new "try later" error as "signed out", fix that caller and add a test.
- **C10. Docs.** D11's client files.
- **C11. Gates, mutation proof, evidence.** `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, exit codes saved to `<evidence>/builder/`; mutation proof for D10's client guards; one log and one screenshot per agent-run AC (the page HTML from `LEORNA_E2E_SNAPSHOT_DIR` for AC5); the `cmp` of the two contract files. Stop at `ready-for-review`.

## Live checklist (Justin; after the reviews, verifier and auditor are clean; can wait for the other four cards)

It needs a server running this story's control plane and the story's Windows client. The server's address stays out of chat, ClickUp and screenshots.
1. Open the app, click Sign in, approve in the browser once.
2. Close the app. Open it the next day (or after more than one hour). It shows "Signed in as …" and Sync works. No browser opened.
3. In the admin console open "Signed-in computers". Your PC is listed with today's "Last renewed". Click Sign out.
4. Within a minute the app shows Sign in again. Change history shows your click.

## Risks

- **A client bug in the "next proof" steps signs engineers out.** It fails safe (a new sign-in), never open. AC6, the unit tests per table row and the mutation proof target exactly these steps.
- **Two programs that do not share the lock file** (a different config folder) can renew at the same time; the second looks like a copy and the computer is signed out. All Leorna programs use `os.UserConfigDir()/Leorna`. Named in the README.
- **A broken secure storage** (a save fails every time) cannot keep a renewing sign-in. The client then reports "try later" errors; it does not loop on the server (30-second pause) and does not sign out by itself.
- **A wrong clock on the computer** made today's client sign out again and again. The new code keeps the record and says "check this computer's clock".
- **Self-update rollback to an older client:** the old client reads the new record as a one-hour pass, then asks for a sign-in. The old session stays on the admin page until an admin signs it out or it is replaced (20 per person).
- **Sibling work:** control-plane PR #199 (`fix/1k5ntzu01cm-client-custom-catalog`, open) also edits the contract and `internal/web/handler.go`. If it merges first: bring `main` in, copy the contract to the client again, regenerate, rerun the gates and AC tests. Client PRs #53 and #54 touch `application/` and `integrations.js` only: no overlap. The renumber note in D2 covers a sibling migration.
- **Dev mode is one tenant and one user.** Tenant isolation cannot be shown end to end here; it is proven in the control plane's Postgres tests (S2, S3).
- **macOS and Linux keychains are not exercised by agents** (D8).
- **Rate limits are per server process.** 1,000 renewals a minute covers about 55,000 engineers renewing hourly.

## Choices made (say if you want any changed)

1. New endpoints only; no field added to an existing request (old servers decode strictly).
2. The client makes the secrets; the server stores fingerprints only (Q5). **Rejected:** a server-made refresh token with a timed grace window (a lost answer needs a window in which the old token still works, which is the window a thief uses); a device key pair (Ed25519): a software key sits in the same keychain as everything else, so it adds code and no protection, and real hardware keys (TPM, Secure Enclave) are a follow-up; a history table of all old proofs (the constant computer secret already catches any old proof).
3. The access pass stays one hour and the scope stays the same.
4. Reuse cancels that **computer's** sign-in, not all of the person's computers (the card says "every pass on that computer").
5. At most 20 signed-in computers per person; the one renewed longest ago is signed out (same number as client installations).
6. At most two valid access passes per signed-in computer.
7. Admin sign-out works per computer and per person; there is no "sign everyone out" button.
8. The client sends its host name as the computer name (Q1). Only admins of the same company see it.
9. Offline sign-out parks only the computer secret and tells the server later.
10. `DELETE /v1/client/session` keeps today's meaning (it ends one access pass). The new client signs out through the new revoke call.
11. The lock is one file for all companies on the computer, in the app's own folder.
12. Revoked sessions are removed after 30 days; active ones are never removed by age.

## Assumptions (for the PR texts)

- The control plane keeps no link to the identity provider after login, so it cannot notice that a person was removed there (as far as the code I read shows; Q2).
- The later helper and `leorna` command run as the same operating-system user as the app and use the same config folder.
- No release-notes fragment is added (that folder is under `.github/`); say if you want one.
- No CI change. The Windows storage test already exists behind `LEORNA_TEST_SECURE_STORE=1`; this story adds a second Windows-only test beside it.

## Follow-ups (not in this story; I propose cards, I create none)

1. **Remove a person** (or switch them off) in the admin console; it also ends their computers and web sessions (Q2).
2. Engineers see and sign out their own computers ("Sign out everywhere").
3. Hardware-bound device keys (TPM / Secure Enclave), so a copied vault is useless.
4. A secure-storage answer for headless Linux, for the `leorna` command on servers.
5. One shared end-to-end harness package for `selfupdate` and `login` tests (this story copies a lean version).
6. Real-keychain tests on macOS and Linux in CI.
7. A separate `context:*` scope, if you want context uploads to be a permission of their own.
8. A single-instance check for the app window (two windows can run today; sign-in is now safe for it, other parts were not checked).

## Other things found (not fixed here unless noted)

- The sign-in card stops checking after one failed status check (`login.js`). **Fixed here** (D7), because offline behaviour is part of this story.
- `~/.local/leorna-toolchain/go` is still Go 1.27.3; both repos need 1.27.5 (`go1.27.5` beside it). Already in the gates reference; older plans show the old path.
- `leorna-test-pg` is stopped (5 weeks); start it before any Postgres test.

## Completion contract

Each builder returns: branch, head SHA, base SHA, the diff stat (control plane: `git diff --stat origin/main...HEAD`; client: `git diff --stat feat/context-autoswitch...HEAD`), the gate results with real exit codes, one line per AC or supporting test it added (name → result), anything in this plan it had to change and why, and `skill_lessons`. It stops at `ready-for-review`: no push, no PR, no ClickUp write. The story is ready for hand-over only when both repos have a clean review on their current heads, the verifier and the blind auditor accept the ten agent-run ACs on the client head with the control-plane head named, and `ac-check.sh --reviews` prints `READY FOR THE USER` (AC11 owed to Justin) or, if Q4 is "drop", `ALL ACCEPTED`.


## Justin's answers (2026-12-17)

"Yeah just go with all recommended." Every ⭐:
- Q1: the admin "Signed-in computers" page is in this story (client sends its host name).
- Q2: for now an admin uses "Sign out all" for a person who leaves; a follow-up card "Remove a person" is proposed (not created).
- Q3: yes, agents may run the Windows secure-storage test on this desktop (one `test/<random>` entry under "Leorna Client", deleted after; never the real sign-in entry).
- Q4: keep AC11 (live), done once at the end together with the other four cards' live checks.
- Q5: the client makes the renew pass; the server keeps only its SHA-256.
- Q6: two builders in a row, control plane first, then client.
Note: the planner hit the Fable limit after writing this plan and never returned its report; the plan itself is complete through "Completion contract".
- 2026-12-17 (after the build): "Switch everything to Opus 5.5 from now on", then "till fabel comes back": temporary, only while Fable is at its limit (resets 2026-12-18 6pm America/New_York); after that the normal role models return (Fable for planners and round-1 reviewers). Until then every role (reviewers from round 1, fixers, verifier, auditor, finisher, and planners of the next cards) runs on Opus 5.5; efforts unchanged (reviewers/fixers/verifier/finisher high, builder/auditor xhigh, planner high).

## Pipeline state (main session, 2026-12-17, for resuming)

- Control plane: head `b3c8dfd`, review-1 clean (MOVE ON).
- Client: head `a1491e5`, review-1 (one P2, fixed in a1491e5 by fixer 1), review-2 clean (MOVE ON).
- Verifier: clean, AC1–AC10 accepted. Blind auditor: AC5 NOT accepted (TestAC5 doesn't assert the Change history actor); everything else accepted.
- `ac-check.sh --reviews` on a1491e5: `NOT ACCEPTED: 1 of 11 ACs` (AC5), saved in `evidence/1k5ntzu0b0k/ac-check-1-a1491e5.txt`.
- **Next:** dispatch fixer 2 with `briefs/1k5ntzu0b0k-persistent-sign-in-fixer-2-client.md` (Opus high) → a fresh delta review of the fix (review-3, client, `a1491e5..<new head>`) → verifier round 2 (new folder `verifier-2/`) → blind auditor round 2 (`auditor-2/`) → `ac-check.sh` (use the new folders) → finisher (hand-over only; never push or post). Then AC11 live + before/after video with Justin (he hasn't picked local test server vs his live server). Deferred P3s: `evidence/1k5ntzu0b0k/follow-ups.md`.
- Models: Opus 5.5 for every role until Fable's limit resets (2026-12-18 6pm New York), then normal role models.
- Open with Justin: post the short context-switching message to the ClickUp Leorna channel (draft in the session; not posted); enforce-backlog offers (information_schema lint, distinct scratch folders).
- **Update 2026-12-18:** fixer 2 (`8170bb8`, AC5 test now checks who), review-3 clean (MOVE ON at 8170bb8), verifier-2 clean (AC1–AC10 accepted on 8170bb8). Blind auditor round 2 (`briefs/1k5ntzu0b0k-persistent-sign-in-auditor-2.md`, folder `auditor-2/`) stopped at its start: Opus weekly limit, resets 6pm America/New_York (Fable resets at the same time). Next: resume or restart auditor 2 after 6pm → `ac-check.sh --reviews <evidence> <evidence>/verifier-2/ac.json <evidence>/auditor-2/ac.json` on 8170bb8 → finisher.
- **Update 2026-12-18 evening:** auditor-2 clean; `ac-check.sh --reviews` on 8170bb8: READY FOR THE USER (AC11 owed). Finisher dispatched (`briefs/1k5ntzu0b0k-persistent-sign-in-finisher.md`): drafts only, no commit, no push, no post, no main.
- **Update 2026-12-18:** finisher ready (drafts in `evidence/1k5ntzu0b0k/finisher/`, PR bodies in `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0k-*.md`). Open: AC11 live; at PR time Justin decides bring-main-in vs hold (control-plane main moved 0494fca→818b0de, 31 commits).
- **Live check 2026-12-18 (justin-context server, cp b3c8dfd, client 8170bb8): clean.** AC1–AC8, AC10 accepted live with screenshots (`evidence/1k5ntzu0b0k/live/ac-live.json`, `ac<N>-live.png`, plus a real one-hour expiry); AC9 local only (needs an older server); AC11 owed to Justin. Whole-app walk: 110 pages 200, no errors. The finisher's ClickUp draft predates this: add the live screenshots to it at hand-over. Found (not this story): content library table squeezed at 1280 px; UTC vs local times between Signed-in computers and Change history.
- **ClickUp 2026-12-18:** card set to "in verification"; 23 images (10 local, 13 live) and one "Verified, not merged yet" comment uploaded and read back (`finisher/clickup-comment-posted.md`). On merge: add merge facts, set complete.
