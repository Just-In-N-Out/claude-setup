# Company sign-in page: one sentence per wrong field, one word for Remove, and a "Test company sign-in" link

Card: [Admins understand company sign-in errors and wording without guessing](https://app.clickup.com/t/1k5ntztyun2) (user story, Improvement Ideas, page `/admin/sso`; hunt finding F-019).
Repo: `leorna-control-plane` only. Base: `8d014ca4c010f9cacb804ffa130bc95afc647cb5` (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` = main `9851218` plus the stories not merged yet). Builder branch `feat/1k5ntztyun2-sso-errors-wording`, worktree `~/Leorna/1k5ntztyun2-sso-errors-wording`.
One of five stories built in parallel and combined into one branch (siblings: `1k5ntztyuna`, `1k5ntztyuny`, `1k5ntztyunw`, `1k5ntztyukv`).
Planner's evidence: `~/.hermes/plans/leorna/evidence/1k5ntztyun2/planner/` (the acceptance tests, a working prototype, its logs and example pictures).

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. What does "Test company sign-in" do once the provider answers?** The card says only that the link "opens the provider".
- A ⭐ A test only: the result shows on this page, you stay signed in.
- B A real sign-in through the provider, replacing your session.
- C Only a link to the sign-in page; no result is shown.

Why A: with B an admin whose provider account is not in Leorna is signed out by the test, and on a failure lands on the sign-in page with no advice. C tests nothing the admin could not already do.

**Q2. Which word do the last section's heading and button share?** Today: heading "Turn off company sign-in", button "Remove company sign-in".
- A ⭐ "Remove": the heading follows the button.
- B "Turn off": the button follows the heading.

Why A: the page's own notice already says "Company sign-in removed", Change history records `sso.remove`, and the action deletes the saved settings (nothing can be turned back on).

**Q3. Where do the sentences about wrong fields go?**
- A ⭐ Under each wrong field, plus one line on top: "was not saved".
- B In one list at the top of the page only.

Why A: it is how the Workspace, Teams and Projects forms already do it (PR #187), and a screen reader reads the sentence with its field.

**Q4. How is a full passing test with a real provider proven?** A pass needs an application registered at a real provider (Google, Entra, Okta), which no agent has.
- A ⭐ Agents prove it with the mock provider; live proves the rest.
- B Also you: register a test app at a provider, run it once.

With A nothing is tagged `(live)`. With B one more criterion is added, tagged `(live)`, and you run it on your server.

## Playback

On the Company sign-in page an admin who gets a field wrong sees one sentence that mixes several rules ("client ID is required and values must be shorter") or an internal message ("oidc: provider discovery failed: issuer must be an absolute HTTPS URL"), and only for the first wrong field. The last section's heading says "Turn off" while its button says "Remove". After saving, nothing on the page lets the admin check that the settings work: the only way is to sign out and try.

After this story: every wrong field gets its own plain sentence under it, all in one save; every way the check of the Issuer URL can fail has a plain sentence; the heading and the button both say "Remove company sign-in"; and a saved page offers "Test company sign-in", which opens the provider, comes back to the same page and says in a sentence whether it worked and, if not, what to fix. The test signs nobody in.

## Acceptance criteria

The card's three criteria are kept in the card's words (marked card). The other three are proposed: the card says only that the link "opens the provider", and a test whose result is never shown would not let an admin "understand without guessing".

- AC1 (card): Each wrong field gets its own sentence, without internal prefixes. Meaning here: every wrong field of one save (Issuer URL, Client ID, Client secret, Allowed email domains) has its own sentence under it, each naming its field, none containing "oidc", "invalid company sign-in settings" or "values must be shorter"; what was typed is kept, except the secret. Test: `TestAC1_EachWrongFieldGetsItsOwnSentence`
  Verify: in the worktree run `go test -count=1 ./internal/web/ -run '^TestAC1_EachWrongFieldGetsItsOwnSentence$' -v`; it passes on the head and fails on `8d014ca`. By hand (the card's steps 1 and 2): open Company sign-in, type only spaces as the Client ID, an Issuer URL starting `http://`, and save; expect "Enter the Client ID." under Client ID and "The Issuer URL must start with https://." under Issuer URL, both at once. Picture `ac1-each-wrong-field-has-its-sentence.png`.
- AC2 (proposed): When Leorna's check of the Issuer URL fails (nothing answers, an HTTP error, an answer that is not OpenID Connect settings, another issuer reported, a sign-in address that is not HTTPS, no authorization code flow, no PKCE S256), the page shows one plain sentence under Issuer URL saying which of these it was, with no "oidc" or "discovery" wording and no network error text; the technical cause goes to the server log. Test: `TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence`
  Verify: `go test -count=1 ./internal/web/ -run '^TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence$' -v` passes on the head (seven cases) and fails on `8d014ca`. By hand: save an Issuer URL where nothing answers; expect "Leorna could not reach the Issuer URL. Check the address, and that this server can reach your provider." under Issuer URL. Picture `ac2-issuer-check-failure-plain-sentence.png`.
- AC3 (card): Heading and button use the same word. Meaning here: the last section's heading and its button both read "Remove company sign-in", and "Turn off" appears nowhere on the page. Test: `TestAC3_RemoveSectionHeadingAndButtonSayRemove`
  Verify: `go test -count=1 ./internal/web/ -run '^TestAC3_RemoveSectionHeadingAndButtonSayRemove$' -v` passes on the head and fails on `8d014ca`. By hand (the card's step 3): with settings saved, read the last section; heading and button say the same. Picture `ac3-remove-heading-and-button.png`.
- AC4 (card): After saving, a "Test company sign-in" link opens the provider. Meaning here: the link is absent until settings are saved, shows right after a save and on later visits, and following it leads to the saved provider's authorization address with the saved Client ID, this server's redirect address, PKCE S256, a nonce and a state; a member gets 403 and a signed-out visitor the sign-in page, and neither starts anything. Test: `TestAC4_TestCompanySignInLinkOpensTheProvider`
  Verify: `go test -count=1 ./internal/web/ -run '^TestAC4_TestCompanySignInLinkOpensTheProvider$' -v` passes on the head and fails on `8d014ca`. By hand: save valid settings; section "3. Test company sign-in" appears; select the link; the browser goes to the provider. Picture `ac4-test-company-sign-in-link.png`.
- AC5 (proposed): When the provider sends the admin back from "Test company sign-in", the admin lands on the Company sign-in page with the result in a sentence ("Test passed: your provider signed you in, and that account can sign in to Leorna." when it worked); the test creates no Leorna session and the admin stays signed in as before; the result shows once, and an address typed by hand cannot make the page show one. Test: `TestAC5_TestComesBackWithAResultAndNoNewSession`
  Verify: `go test -count=1 ./internal/web/ -run '^TestAC5_TestComesBackWithAResultAndNoNewSession$' -v` passes on the head and fails on `8d014ca`. With Postgres: `go test -count=1 ./internal/web/ -run '^TestCompanySignInWithPostgres$' -v` shows `admin_tests_the_saved_settings_and_no_session_is_created` passing (the `sessions` row count is unchanged). Picture `ac5-test-passed-result.png`.
- AC6 (proposed): Each way the test can fail shows its own sentence saying what to fix: the account is not added to Leorna yet; its email domain is not allowed or not verified; the provider did not finish the sign-in; the provider refused the Client ID or Client secret; the provider's answer could not be verified; the test expired or came back in another browser; the settings were removed meanwhile; the provider cannot be reached; too many sign-ins were started. Test: `TestAC6_EachTestFailureSaysWhatToFix`
  Verify: `go test -count=1 ./internal/web/ -run '^TestAC6_EachTestFailureSaysWhatToFix$' -v` passes on the head (eleven cases) and fails on `8d014ca`. By hand: with settings saved, open the server's `/login/sso/callback?state=test.x&code=y`; expect "The test was not finished: it took longer than 10 minutes or came back in another browser. Start the test again." on the Company sign-in page. Picture `ac6-test-failure-says-what-to-fix.png`.

All six fail on `8d014ca` with their own `--- FAIL` lines (the test file needs no new symbol, so it builds on the old code): `evidence/1k5ntztyun2/planner/red-base-8d014ca.log`. All six pass on the prototype: `green-proto.log`. No criterion is tagged `(live)`.

Always run the tests with the anchored full name: the loose pattern `TestAC[1-6]_` also matches an older test of the same package (`TestAC2_AdminConsoleShowsSourceAndLicenceForEachImportedItem`).

## Current behaviour, with the lines that cause it (on `8d014ca`)

1. **One sentence for three rules.** `internal/sso/sso.go:176-177`: an empty Client ID, a Client ID over 256 characters and a Client secret over 4,096 characters all answer "client ID is required and values must be shorter".
2. **Only the first wrong field is reported.** `Configure` (`internal/sso/sso.go:169-195`) returns at the first problem: domains (`:172-174`), then Client ID and lengths (`:176-177`), then the issuer check (`:179-180`), then the missing secret (`:187-190`).
3. **Internal prefixes reach the page.** `:174` and `:180` wrap the `oidc` package's errors with `%v`, and `internal/web/sso.go:315` strips only "invalid company sign-in settings: ". So the page shows "oidc: provider discovery failed: issuer must be an absolute HTTPS URL" (`internal/auth/oidc/provider.go:291-296`), "oidc: "x" is not a valid email domain" (`provider.go:90`), "oidc: at least one allowed email domain is required" (`:98`), "…discovery document returned HTTP 404" (`:124`), "…discovery issuer "a" does not match "b"" (`:131`), and, when nothing answers, Go's network error with the address and port (`:116-120`).
4. **The sentence is not at its field.** `ssoAdminTemplate` (`internal/web/sso.go:377-388`) has one error line above the form (`:379`); no field is marked.
5. **A refusal with no reason at all.** The store re-checks lengths and returns the bare error (`internal/store/postgres/sso.go:78-80`): an Issuer URL over 512 characters or more than 50 domains shows "invalid company sign-in settings" and nothing else.
6. **Two words for one action.** `internal/web/sso.go:388`: `<h2>Turn off company sign-in</h2>` above the button "Remove company sign-in". The notice after it says "Company sign-in removed" (`:268`).
7. **No way to test.** `registerSSORoutes` (`internal/web/sso.go:48-54`) has no test route; the only flow (`Start`/`Finish`, `internal/sso/sso.go:210-283`) signs the person in and replaces the session (`ssoCallback`, `internal/web/sso.go:165-213`).
8. **A check that cannot fail.** `internal/web/sso_integration_test.go:163` asserts the bad-issuer page contains "discovery", which the page's own hint always contains ("…the issuer's discovery document…", `sso.go:386`).

The hunt's picture of items 1 and 6: `~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/088-sso-settings.png`.

## The change

A working prototype is saved in `evidence/1k5ntztyun2/planner/prototype/` (new files whole, changed files as diffs against `8d014ca`; `apply.sh <tree>` applies it to a clean export, proven). It is the reference for the code; the builder still builds it test-first, task by task.

**Sentences per field (the first two criteria).**
- `internal/auth/oidc/provider.go`: the errors get types, their texts stay as they are. `DiscoveryError{Problem, Status, Reported}` (unwraps to `ErrDiscovery`) with `DiscoveryProblem` values `DiscoveryIssuerNotHTTPS`, `DiscoveryUnreachable`, `DiscoveryStatus`, `DiscoveryNotJSON`, `DiscoveryIssuerMismatch`, `DiscoveryEndpointNotHTTPS`, `DiscoveryNoCodeFlow`, `DiscoveryNoPKCE`; `DomainError{Domain}`; `ErrCodeExchange` (wraps `ErrInvalidToken`) for a refused code exchange.
- `internal/sso/fields.go` (new): `Field` (`issuer`, `client_id`, `client_secret`, `allowed_domains`), `FieldError`, `InvalidError{Fields}` (it `Is` `ErrInvalid`; `Message(field)`; fields in form order), and `checkUpdate`, which checks every field on every save and writes the sentences. It mirrors the store's limits (512, 256, 4,096, 50), so the store's bare refusal is no longer reachable from the form. The issuer check runs last (after the store read for "is a secret stored?"), and its technical cause is logged (`sso settings refused`, reason `issuer check failed`), never shown. A value echoed in a sentence is cut at 200 bytes.
- `internal/sso/sso.go` `Configure`: calls `checkUpdate`, then seals and saves as before.
- `internal/web/sso.go`: the save handler passes the `InvalidError` to the page; `ssoAdminData.Problem(field)`; the template marks each wrong input (`aria-invalid="true" aria-describedby="<field>-error"`) and puts `<p class="field-error" id="<field>-error" role="alert">` right after its label, with `formNoticeCSS` (the existing styles of PR #187, read only) added to the page's style. Ids: `issuer-error`, `client-id-error`, `client-secret-error`, `allowed-domains-error`. The line on top reads "Company sign-in was not saved. See the message beside each marked field." A domain another organization uses becomes a sentence under Allowed email domains (still 409). The hint under the form loses its jargon.

The sentences (exact; the tests pin them):

| Field | When | Sentence |
|---|---|---|
| Issuer URL | empty | Enter the Issuer URL. |
| Issuer URL | not `https://` | The Issuer URL must start with https://. |
| Issuer URL | over 512 characters | The Issuer URL must be 512 characters or fewer. |
| Issuer URL | nothing answers | Leorna could not reach the Issuer URL. Check the address, and that this server can reach your provider. |
| Issuer URL | HTTP error (here 404) | The Issuer URL did not answer with OpenID Connect settings (HTTP 404). Check that it is the issuer address your provider shows. |
| Issuer URL | answer is not settings | The Issuer URL did not answer with OpenID Connect settings. Check that it is the issuer address your provider shows. |
| Issuer URL | another issuer reported | The Issuer URL does not match the issuer your provider reports (“…”). Copy it exactly as your provider shows it, including any slash at the end. |
| Issuer URL | an address is not HTTPS | The provider at the Issuer URL lists a sign-in address that is not HTTPS, so Leorna cannot use it. |
| Issuer URL | no code flow | The provider at the Issuer URL does not offer the authorization code flow, which Leorna needs. |
| Issuer URL | no PKCE S256 | The provider at the Issuer URL does not offer PKCE with S256, which Leorna needs. |
| Client ID | empty or only spaces | Enter the Client ID. |
| Client ID | over 256 characters | The Client ID must be 256 characters or fewer. |
| Client secret | empty and none stored | Enter the Client secret. |
| Client secret | over 4,096 characters | The Client secret must be 4,096 characters or fewer. |
| Allowed email domains | none | Allowed email domains needs at least one domain, for example example.com. |
| Allowed email domains | not a domain | Allowed email domains: “x” is not an email domain. Write domains like example.com. |
| Allowed email domains | over 50 | Allowed email domains takes 50 domains at most. |
| Allowed email domains | used elsewhere | One of the Allowed email domains is already used by another organization. |

**One word (the third criterion).** `<h2>Remove company sign-in</h2>`, with one sentence saying what it does: "Company sign-in stops working for everyone, and the saved settings and the stored client secret are deleted. Google sign-in keeps working." The button is unchanged.

**Test company sign-in (the last three criteria).**
- A new section, shown only when settings are saved: `<h2>3. Test company sign-in</h2>`, a short explanation ("…The test signs nobody in to Leorna: you stay signed in as you are now.") and `<a class="button" id="test-company-sign-in" href="/admin/sso/test">Test company sign-in</a>`. The notice after a save points at it: "Company sign-in settings saved. Test them in step 3 before people use them."
- `GET /admin/sso/test` (`requireSession` + `requireAdmin`, like the page): goes through the shared sign-in start limiter, calls `sso.StartTest` (which re-reads the settings as the admin, so the store checks the role again), sets the existing flow cookie and answers with the existing "Continuing to your company sign-in…" page. That page exists because every Leorna page sets `form-action 'self'`; a link plus that page needs no change to the security policy.
- `internal/sso/settings_check.go` (new): `StartTest`, `FinishTest`, `TestOutcome`, `IsTestState`. A test is the same authorization code + PKCE + nonce flow as a sign-in, with two differences: its state starts with `test.`, and its pending row is stored under another hash (`sha256("sso-test:"+state+"."+binding)` against `sha256("sso:"+…)`). So `Finish` cannot complete a test, `FinishTest` cannot complete a sign-in, and `FinishTest` calls nothing that issues a session. No migration: `sso_flows` is used as it is.
- `ssoCallback`: a state starting with `test.` goes to `ssoTestCallback` before anything else (above the `error` check and above the base's `autoSetupAtSignIn`, which a test must not run). It never touches the session or CSRF cookies.
- The result travels in a one-time cookie, `__Host-leorna-sso-test` (HttpOnly, Secure, 2 minutes), set by the server and cleared by the settings page when it shows the sentence. The callback answers 303 to `/admin/sso`. A `?test=ok` typed by hand shows nothing.

The result sentences (exact):

| Result | Shown as | Sentence |
|---|---|---|
| passed | notice | Test passed: your provider signed you in, and that account can sign in to Leorna. |
| account not added | notice | Your provider works: it signed you in. That account has not been added to Leorna yet, so it cannot sign in to Leorna until an administrator adds it. |
| domain or unverified email | error | Your provider signed you in, but Leorna refused the account: its email domain is not in Allowed email domains, or your provider says the email is not verified. |
| provider answered with an error | error | Your provider did not finish the sign-in. Check the application you registered at your provider (its redirect URI and who may use it), then test again. |
| code exchange refused | error | Your provider refused to complete the sign-in for Leorna. This usually means the Client secret or the Client ID is wrong. Check both, save, then test again. |
| answer failed validation | error | Leorna could not verify your provider's answer. Check that the Issuer URL and the Client ID belong to the application you registered, then test again. |
| expired, replayed, other browser | error | The test was not finished: it took longer than 10 minutes or came back in another browser. Start the test again. |
| nothing saved | error | There are no saved settings to test. Save the settings in step 2 first. |
| provider unreachable | error | Leorna could not reach your provider just now. Try the test again in a moment. |
| start limit reached | error | Too many sign-ins were started just now. Wait a moment, then test again. |

Not changed: the sign-in flow for members, the sign-in page, the desktop client's approval, the Change history records (`sso.configure`, `sso.remove`; a test writes none, it changes nothing), the database, the OpenAPI contract, `.github/`.

## Tasks (test first; each names the test that proves it)

Toolchain on the desktop: `export PATH=~/.local/leorna-toolchain/go1.27.5/bin:$PATH GOTOOLCHAIN=local`. `P` below is `~/.hermes/plans/leorna/evidence/1k5ntztyun2/planner/prototype`.

**Task 0. Worktree.** From `~/Leorna/leorna-control-plane`: `git worktree add -b feat/1k5ntztyun2-sso-errors-wording ~/Leorna/1k5ntztyun2-sso-errors-wording 8d014ca4c010f9cacb804ffa130bc95afc647cb5`. Check `git -C <worktree> rev-parse HEAD` is that commit and `git log -1 --pretty='%an'` shows the Leorna identity is in force (commit nothing yet). Read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md`.

**Task 1. The six acceptance tests, red.** Copy `P/internal-web-sso_settings_page_test.go` to `internal/web/sso_settings_page_test.go` (or `P/apply.sh <worktree> tests`). Run `go test -count=1 ./internal/web/ -run '^(TestAC1_EachWrongFieldGetsItsOwnSentence|TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence|TestAC3_RemoveSectionHeadingAndButtonSayRemove|TestAC4_TestCompanySignInLinkOpensTheProvider|TestAC5_TestComesBackWithAResultAndNoNewSession|TestAC6_EachTestFailureSaysWhatToFix)$' -v`. Expected: it builds, and all six print `--- FAIL` (one sub-case of the first, "what was typed is kept, the secret is not", already passes: it guards what must not regress). Save the output as `builder/red-<sha7>.log`. Commit the test file alone (`test(1k5ntztyun2): …`); this one commit is red by design.

**Task 2. Typed errors in `internal/auth/oidc/provider.go`.** Apply `P/oidc-provider.diff`. Proof: the package's existing tests stay green with unchanged texts (`go test -count=1 ./internal/auth/oidc/`: `TestDiscoveryValidation`, `TestEmailRules`, `TestCodePKCEFlowReturnsTheCompanyIdentity` and the rest). No behaviour changes yet.

**Task 3. Sentences per field in the service.** First `P/internal-sso-fields_test.go` → `internal/sso/fields_test.go`; run `go test -count=1 ./internal/sso/ -run '^(TestConfigureNamesEveryWrongFieldInFormOrder|TestConfigureLogsWhyTheIssuerCheckFailedAndKeepsItOffThePage)$' -v`: build failure (`undefined: InvalidError`), the expected red for new symbols. Then `P/internal-sso-fields.go` → `internal/sso/fields.go` and the `Configure` hunk of `P/sso-sso.diff` (the first hunk only). Green: those two tests, plus the existing `TestConfigureSealsSecretAndValidatesDiscovery` and `TestConfigureRequiresASecretTheFirstTimeOnly`.

**Task 4. The page shows them; the heading says Remove.** In `internal/web/sso.go` apply, from `P/web-sso.diff`: `ssoAdminData.Invalid` and `Problem`, the constants `ssoSavedNotice`, `ssoRemovedNotice`, `ssoNotSavedSentence`, the save handler's two changed cases, `renderSSOAdmin`'s new `invalid` parameter (three callers), and in the template: `formNoticeCSS`, the four inputs with their sentences, the reworded hint and the Remove section. Leave the Test section and everything named `ssoTest…`/`ssoAdminTest` for Task 6. Green: `TestAC1_EachWrongFieldGetsItsOwnSentence`, `TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence`, `TestAC3_RemoveSectionHeadingAndButtonSayRemove`. Also change `internal/web/sso_integration_test.go:163` to assert the sentence "Leorna could not reach the Issuer URL." (first hunk of `P/web-sso_integration_test.diff`), so that check can fail.

**Task 5. The test flow in the service.** First `P/internal-sso-settings_check_test.go` → `internal/sso/settings_check_test.go` (red: `undefined: StartTest`). Then `P/internal-sso-settings_check.go` → `internal/sso/settings_check.go` and the rest of `P/sso-sso.diff` (`Start` delegating to `begin`). Green: `TestSettingsTestPassesWithoutIssuingASession`, `TestSettingsTestFlowCannotBeFinishedAsASignIn`, `TestSignInFlowCannotBeFinishedAsASettingsTest`, `TestSettingsTestIsBoundToTheBrowserThatStartedIt`, `TestStartTestNeedsAnAdministratorAndSavedSettings`, `TestSettingsTestOutcomes`, and the existing `TestCallbackStateIsBoundToTheBrowserAndOneTime`, `TestSignInRefusals`.

**Task 6. The link, the route, the way back.** The rest of `P/web-sso.diff`: the constants `ssoTestResultCookie`, `ssoTestResultTTL`, `ssoTestPath`, `ssoTestBusy`; the route in `registerSSORoutes`; the dispatch at the top of `ssoCallback`; `ssoTestSentences`; the cookie read in `ssoAdminView`; `ssoAdminTest`, `ssoTestCallback`, `ssoTestResult`; the template's section 3. Green: `TestAC4_TestCompanySignInLinkOpensTheProvider`, `TestAC5_TestComesBackWithAResultAndNoNewSession`, `TestAC6_EachTestFailureSaysWhatToFix`. Add the Postgres sub-case `admin_tests_the_saved_settings_and_no_session_is_created` to `TestCompanySignInWithPostgres` (second hunk of `P/web-sso_integration_test.diff`) and run it with `LEORNA_TEST_DATABASE_URL` set.

**Task 7. Prove the guards can fail** (`mutation-testing-discipline`; every run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). The planner's six (all killed on the prototype, `planner/mutants-proto.log`) are the floor; redo them on the built code and restore after each:

| Break | Must fail |
|---|---|
| test flows stored under the sign-in hash | `TestSettingsTestFlowCannotBeFinishedAsASignIn` |
| the callback does not send `test.` states to the test path | `TestAC5_TestComesBackWithAResultAndNoNewSession`, `TestAC6_EachTestFailureSaysWhatToFix` |
| the test route without `requireAdmin` | `TestAC4_TestCompanySignInLinkOpensTheProvider` |
| `StartTest` skips the admin-only read of the settings | `TestStartTestNeedsAnAdministratorAndSavedSettings` |
| the result cookie is not cleared when shown | `TestAC5_TestComesBackWithAResultAndNoNewSession` |
| the test callback calls `Finish` (issues a session) | `TestAC5_TestComesBackWithAResultAndNoNewSession`, `TestAC6_EachTestFailureSaysWhatToFix` |

Add at least: `checkUpdate` returning after the first wrong field (the first criterion's test must fail); two field sentences swapped (same); the result read from a `?test=` query (the fifth criterion's test must fail); the dispatch moved below the `error` check (the sixth criterion's "provider answers with an error" case must fail). A survivor means a missing assertion: add it, don't explain it away.

**Task 8. Pictures, one per criterion** (see "Pictures").

**Task 9. Gates.** `make check` in the worktree with Postgres up and `tofu` on PATH (`leorna/references/gates.md`); the six acceptance tests by anchored name with `-v -count=1` into `builder/green-<sha7>.log`; `go test -count=1 ./internal/web/ ./internal/sso/ ./internal/auth/...` with and without `LEORNA_TEST_DATABASE_URL` (with it, `internal/web` takes about 4.5 minutes: run it in the background and poll under 3 minutes). `git diff --name-only 8d014ca...HEAD` lists no `.github/` path, no migration, no `contracts/` or `api/` file and not `delivery/stories.json`. Stop at `ready-for-review`. Never push.

**Task 10. The live check script** (see "Live checks"): written and rehearsed against a local server now, run on the real server later by the verifier and the auditor.

**Task 11 (last). Docs and records.**
- `internal/sso/README.md` (this story's alone): "Setting it up" gains step 4, "Select **Test company sign-in**…", and the paragraph "Before saving, Leorna validates the issuer's discovery document" says that each wrong field gets its own sentence and the cause is logged; a new section "## Testing the settings" (what the test does, that it signs nobody in, the result sentences, that every result but a pass is logged as `sso sign-in refused` with a reason starting "settings test:" and a pass as `sso settings test passed`); the Code table's `internal/web/sso.go` row gains `/admin/sso/test`, and `internal/sso` gains "settings test"; the Tests list names `TestAC1_EachWrongFieldGetsItsOwnSentence`, `TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence`, `TestAC3_RemoveSectionHeadingAndButtonSayRemove`, `TestAC4_TestCompanySignInLinkOpensTheProvider`, `TestAC5_TestComesBackWithAResultAndNoNewSession`, `TestAC6_EachTestFailureSaysWhatToFix` and the new Postgres sub-case.
- `internal/web/README.md`: one short section **at the end of the file**, "## Company sign-in settings page (1k5ntztyun2)": the route `GET /admin/sso/test`, the element ids (`issuer-error`, `client-id-error`, `client-secret-error`, `allowed-domains-error`, `test-company-sign-in`), the one-time cookie, and a pointer to `internal/sso/README.md`. At the end, because the siblings add their sections mid-file.
- `internal/web/sso.go`'s route comment (the list above the constants) names the new route (in the prototype diff).
- **Not** `delivery/stories.json` on this branch: the five stories would each append at the same spot. The combine step adds the five entries in one commit once the PR number exists. This story's entry: `"1k5ntztyun2": {"name": "Admins understand company sign-in errors and wording without guessing", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}`.
- Root `README.md`, `GLOSSARY.md`, the OpenAPI contract: nothing about this page; re-read and say so in the hand-over.

## Touched files

Source: `internal/auth/oidc/provider.go`, `internal/sso/sso.go`, `internal/sso/fields.go` (new), `internal/sso/settings_check.go` (new), `internal/web/sso.go`.
Tests: `internal/web/sso_settings_page_test.go` (new, the six acceptance tests), `internal/sso/fields_test.go` (new), `internal/sso/settings_check_test.go` (new), `internal/web/sso_integration_test.go` (one assertion, one sub-case).
Docs: `internal/sso/README.md`, `internal/web/README.md`. On the combined branch only: `delivery/stories.json`.
Not touched: `internal/web/handler.go`, `internal/web/admin_ui.go` (its `formNoticeCSS` is read, not edited), `internal/web/workspace_view.go`, `internal/store/postgres/` and its migrations, `contracts/`, `.github/`, the installer and launcher, the client repo, `deploy/local/`.

## Pictures (one per criterion; nothing drawn on them)

Each picture is the page the real handler answered in that criterion's scenario, drawn by headless Chrome. The recipe is in `planner/pictures-recipe/` and was run on the prototype (examples: `planner/prototype-pictures/`):
1. Copy `zz_sso_pages_for_pictures_test.go` into `internal/web/` (never commit it), run `SSO_PAGES_DIR=<folder> go test -count=1 ./internal/web/ -run '^TestZZSSOPagesForPictures$'`, delete the file. It writes `ac1.html` … `ac6.html`.
2. `TMPDIR=~/.cache/<4 chars>/t LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu CHROME=~/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell env -u DISPLAY node shoot.mjs <folder> <evidence>/builder/` (short TMPDIR: Chrome's socket path).

| Picture | Shows |
|---|---|
| `ac1-each-wrong-field-has-its-sentence.png` | whole page: four wrong fields, a sentence under each, the "was not saved" line on top |
| `ac2-issuer-check-failure-plain-sentence.png` | whole page: "Leorna could not reach the Issuer URL…" under Issuer URL |
| `ac3-remove-heading-and-button.png` | the last section: heading and button both "Remove company sign-in" |
| `ac4-test-company-sign-in-link.png` | section 3 with the link, after a save |
| `ac5-test-passed-result.png` | whole page: "Test passed…" on top, section 3 below |
| `ac6-test-failure-says-what-to-fix.png` | whole page: "Your provider refused to complete the sign-in… Client secret or the Client ID…" |

No banner, label, test name or SHA on any picture; no URL bar (they are page captures). The only addresses on them are the test's own loopback addresses (`127.0.0.1` and a port) and reserved example names (`example.com`); never a server's domain, a tenant ID, a token or a person's email. Open every picture before citing it. The verifier and the auditor take their own with the same recipe into their own folders.

## Pipeline and timing (Justin's rule, 2026-12-13)

Full pipeline. The builder builds test-first now and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the current combined PR (the branch at `8d014ca`) has merged and the five stories are combined into one branch.** Then, on the combined branch: review → fix until `MOVE ON`, redeploy to the Sprint 12 server, verifier, blind auditor, `ac-check.sh`, one PR.

If the base branch gets another fix commit before it merges, the combine step merges it in; this story's only meeting point with the base's own work is the top of `ssoCallback` (see Overlap).

Forecast for the builder: 60-90 minutes (code and tests about 25 with the prototype as reference, mutation checks about 15, `make check` about 20, pictures and the live script with its local rehearsal about 25).

## Live checks on Justin's Sprint 12 server (run by agents; the planner contacted no server)

**When:** after the five are combined, the combined head is reviewed clean, and it is redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks; this story changes server code only, which route (a) rebuilds). First the verifier (`--out <evidence>/verifier/live/`), then, separately, the blind auditor (`--out <evidence>/auditor/live/`). Each reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600), never prints it, and first proves the deployed commit contains this story's head (`git merge-base --is-ancestor <story head> <deployed commit>`, from `sprint12-deploys.md`).

**Deployer's before/after probe for this story:** signed in, does `/admin/sso` contain "discovery document"? Before (current image): yes. After (combined candidate): no, and it contains "OpenID Connect settings".

**The script** (Task 10): `~/.hermes/plans/leorna/evidence/1k5ntztyun2/live/check-sso-live.mjs`, modelled on `~/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs` (same arguments `--address-file <file> --out <folder> [--only L<n>]`, same demo sign-in, same masking, same refusal to save a picture while an address, email, id, handle or token is readable). It first notes whether company sign-in is already saved (is the "Remove company sign-in" button there?) and leaves the server as it found it. It never loads the provider's page: it stops the browser at the door (`page.route`, record the request, abort), so the server's address is never sent to a third party by the check. The builder rehearses it against a local dev-mode server built from the story head (`LEORNA_DEV_MODE=1`, local Postgres, `LEORNA_PUBLIC_BASE_URL=https://pending.leorna.invalid`; recipe in `leorna-control-plane-workflow.md`) and saves that run in `builder/live-rehearsal/`.

| # | Proves | Steps | Expected | Picture |
|---|---|---|---|---|
| L1 | the first criterion (the card's steps 1 and 2) | Open Company sign-in. Type Issuer URL `http://login.example.com`, three spaces as Client ID, `x` as Client secret, `not a domain` as Allowed email domains; save | Status 400; "The Issuer URL must start with https://." under Issuer URL, "Enter the Client ID." under Client ID, a sentence under Allowed email domains; the top line "Company sign-in was not saved…"; nowhere "oidc", "invalid company sign-in settings", "values must be shorter"; nothing was saved | `live/l1-fields.png` (section 2 only) |
| L2 | the second criterion | Same form: Issuer URL `https://sso-check.invalid` (a name that never resolves), Client ID `s12-un2-check`, secret `x`, domain `s12check.example`; save | "Leorna could not reach the Issuer URL. Check the address, and that this server can reach your provider." under Issuer URL; no network error text on the page | `live/l2-issuer.png` (section 2 only) |
| L3 | the third and fourth criteria | If nothing was saved: save Issuer URL `https://accounts.google.com`, Client ID `s12-un2-check`, a placeholder secret, domain `s12check.example` (nothing real: nobody can sign in with it; the same kind of values the dev-admin sign-in story's live check used). Read the page; select "Test company sign-in" | Notice "…saved. Test them in step 3…"; section "3. Test company sign-in" with the link; last section's heading and button both "Remove company sign-in". The browser's next request goes to the saved provider's authorization address with `client_id` = the saved one, `response_type=code`, `code_challenge_method=S256`, a `nonce`, a `state` starting `test.`, and a `redirect_uri` ending `/login/sso/callback` (the script checks them and writes only yes/no per item) | `live/l3-test-link.png` (section 3), `live/l3-remove.png` (last section) |
| L4 | part of the fifth and sixth criteria, on the real database | With L3's test still pending, open the server's callback with that `state` and `error=access_denied` (what a provider sends when the person cancels). Then reload. Then open the same callback again | Lands on Company sign-in with "Your provider did not finish the sign-in. Check the application you registered…"; the admin home still opens (same session cookie; the script compares hashes and prints neither); after the reload the sentence is gone; the replay shows "The test was not finished… Start the test again." | `live/l4-result.png` (heading, result line and section 3; the redirect address of section 1 masked) |

The full passing test (the fifth criterion's "Test passed" sentence) has no live step under Q4-A: it needs an application registered at a real provider. It is proven locally with the mock provider, including on Postgres.

"Old code" record for the live page: the hunt's picture of a main install, `~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/088-sso-settings.png`; the verifier also runs every acceptance test on the base.

**What is written and undone:** L1 and L2 save nothing. L3 saves placeholder settings only when none were saved, and the script removes them at the end (button "Remove company sign-in", expect "Company sign-in removed…"); if settings were already saved, it changes nothing and runs L3 and L4 on those. Two permanent Change history rows stay (configured, removed). L4 leaves at most one pending test row, which expires in 10 minutes. Nothing in the cloud is touched. While the placeholder settings are saved, the server's sign-in page also offers "Company sign-in" above the demo sign-in: run this check when no sibling story's live check is mid-run, and confirm at the end that the sign-in page is back as it was. If the removal fails, the script says so and the agent removes the settings by hand on that page.

**Outbound:** on L3's save the server itself fetches the public OpenID Connect settings of `accounts.google.com` (as the hunt and the dev-admin story did). L2's name does not resolve, so nothing is contacted.

**Privacy:** section 1 of the page shows the server's own redirect address. Live pictures are element captures of the sections named above, or masked; the script refuses to save a picture where an address, email, id, handle or token is readable, and never prints the address. Never the shared DEV server, Christian's or Yan's.

**Justin's part:** only the installer clicks of the one redeploy round. Nothing is tagged `(live)` (with Q4-B, one criterion would be).

## Overlap and merge order (for the combine step)

**This story's source files are its own.** `internal/web/sso.go`, `internal/sso/`, `internal/auth/oidc/provider.go`: none of the four siblings' pages (`/admin`, `/admin/teams`, `/admin/workspace`, `/admin/setup`, `/admin/cloud`) lives in them, and the three sibling plans written so far (`1k5ntztyuna`, `1k5ntztyuny`, `1k5ntztyunw`) say so too. It does not edit `internal/web/handler.go` (the new route is registered inside `registerSSORoutes` in `sso.go`; no `Handler` field is added) or `admin_ui.go`.

| With | Shared | What to expect |
|---|---|---|
| `8d014ca`'s own work | `ssoCallback` in `internal/web/sso.go`: the base added `handler.autoSetupAtSignIn` near its end (`:206`). This story adds the `sso.IsTestState` dispatch at its top (after `query := r.URL.Query()`, `:172`). | No conflict while the branch starts from `8d014ca`. If the base gets a fix commit inside `ssoCallback`, keep both: the dispatch stays first, and a test must never reach `autoSetupAtSignIn` or issue a session. |
| `8d014ca`'s own work | `company_signin_link_test.go` pins `<h1>Company sign-in (SSO)</h1>`; `dev_sign_in_next_path_test.go` pins sign-in page HTML built from `ssoStyle`. | Both unchanged: the `<h1>` stays, and `formNoticeCSS` is added to the settings page's style only, not to `ssoStyle`. |
| `1k5ntztyuna` (admin home, Teams) | Its plan edits `handler.go` (home template) and `teams_view.go`. The home's "Company sign-in" link (`handler.go:879`) points at this page. | Clean merge. Its tests read the admin home, not this page. |
| `1k5ntztyuny` (Workspace) | `workspace_view.go` (the Workspace page's "Company sign-in" tile), `formNotice`/`formNoticeCSS` in `admin_ui.go`, which that story reads too. | Clean merge. If any sibling renames or restyles `formNoticeCSS`'s classes (`.field-error`), this page follows: `TestAC1_EachWrongFieldGetsItsOwnSentence` looks for `class="field-error"`. |
| `1k5ntztyunw` (Setup) | Nothing in source or tests. | Clean merge. |
| `1k5ntztyukv` (Cloud providers) | Nothing expected (its plan was not written when this one was saved). | Clean merge expected. |
| All five | `internal/web/README.md` (this story appends its section at the very end; siblings insert mid-file); `delivery/stories.json` (one commit of five entries on the combined branch); new test files in package `web`. | README: keep every section. Same-named test helpers from two stories merge clean and then do not build: run `go vet ./internal/web` on the trial merge. This story's package-level names in `internal/web`: `memorySSO`, `newMemorySSO`, `ssoSettingsFixture`, `newSSOSettingsFixture`, `ssoTestResultCookieName`, `ssoFieldSentence`, `ssoTestLink`, `ssoPageAlert`, `ssoPageStatus`, `ssoH2`, `ssoButton`, `internalWording`, `fieldSentences`, `assertNoInternalWording`. It calls the existing helpers `newFakeRepository`, `fakeProvider`, `googleSignIn`, `request`, `readBody`, `closeBody`, `assertStatus`, `cookieValue`, `discardLogger`: a sibling that changes one of their signatures breaks this file with no text conflict. |

After the combine, rerun the six acceptance tests by anchored name, `go test -count=1 ./internal/sso/`, and `TestCompanySignInWithPostgres` with the database.

**Suggested merge order:** `1k5ntztyuny`, then this story, then `1k5ntztyunw`, `1k5ntztyukv`, `1k5ntztyuna` (most shared `handler.go` last). Any order works for this story; merges, never rebases.

**Live:** this story's L3 changes the server's sign-in page for a few minutes; order it after the siblings' live checks or between them, never during one.

## Choices and assumptions

- **A link, as the card says, not a button.** `GET /admin/sso/test` creates one pending row that expires in 10 minutes and changes no setting; it is admin-only and goes through the shared start limiter (60 a minute by default) and the store's cap of 1,000 pending rows. A link from another site could at most send a signed-in admin to their own provider and back to a true result. A POST form would need the same hand-off page and gains little.
- **No migration.** Test flows are kept apart from sign-in flows by their hash and their `test.` state prefix, not by a new column. Both directions are tested and mutation-checked.
- **The result travels in a cookie, not the address.** A `?test=ok` could be put in a link to make the page claim a pass. Only the server sets the cookie, and it holds a pass only after the real checks. A crafted callback address can still make the page say once that "the test was not finished"; that tells the admin nothing false.
- **All fields are checked in one save,** so the issuer check now also runs when another field is wrong (one outbound request per save, as before for a valid form), and it runs after the store read, so a store failure costs no outbound request.
- **Technical causes go to the log, not the page** (the network error with address and port used to be shown). The page says what to do; `sso settings refused` / `sso sign-in refused` hold the cause, with only the email's domain.
- **The `oidc` package's error texts are unchanged;** types were added beside them, so other callers and tests keep working.
- **"Account not added yet" is a notice, not an error:** the provider and the settings work; an admin testing with an account that is not in Leorna has still learned what they wanted.
- **A test writes no Change history row:** it changes nothing. Every result is logged.
- **A test with the provider answering `error=` and no `state`** (out of standard) lands on the sign-in page as today; it cannot be told from a sign-in.
- **Data residency:** nothing new is stored and nothing new leaves the server; the test sends the provider exactly what a sign-in sends.
- Assumed: the card's "link" may be styled as the page's button-like link (`class="button"`); the three sections keep their numbering, with Test as step 3 and Remove unnumbered.

## Risks

- **The test must never sign anyone in.** Guarded three ways (separate hash, state prefix, a finish that calls no session code) and by tests in both packages plus four of the six mutants. Reviewers should treat any path from `ssoTestCallback` to `handler.sso.Finish`, or to setting the session or CSRF cookie, as a P0.
- **The wording is copy:** if Justin wants other words, the sentences live in two places (`internal/sso/fields.go`, `ssoTestSentences` in `internal/web/sso.go`) and the tests pin them, so a reword is a small, safe change.
- **Real providers differ.** The "credentials" sentence says "usually" because providers answer a wrong secret and a wrong client the same way; a provider that shows its own error page instead of redirecting back (Google does for an unknown client) never returns, and the page then shows nothing new. The section's text says the result appears "on this page", which is true only when the provider returns.
- **A fix commit on the base inside `ssoCallback`** would meet this story's dispatch (see Overlap).
- **`internal/web` with the database takes about 4.5 minutes;** an agent must run it in the background and poll, not wait in one call.

## Skills

- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (Task 7: this story adds a guard), `security-best-practices` (its `references/golang-general-backend-security.md`: cookies, redirects, GET that starts something, outbound requests), `multi-tenant-auth-management` (the test is an identity flow: admin-only start, no session, tenant taken from the flow), `ux-frontend-workbench` (error copy, field marking), `playwright` (pictures, live script), `git-commit-rules`.
- Reviewers: `requesting-code-review`, `code-review-practice`, plus `security-best-practices` and `multi-tenant-auth-management`. Fixers: `receiving-code-review`. Verifier and auditor: `engineering-best-practices`, `playwright`.
- Not needed: `backend-data-migrations` and `api-contract-drift-guard` (no migration, no contract change; both carry a "Mandatory Validation and Agent Defect Loop", which therefore does not apply), `frontend-accessibility-audit` (also carries that loop; the markup reuses PR #187's reviewed pattern unchanged. If a reviewer asks for an axe pass on the page, that skill's loop then applies).
- None of the skills this story loads ends with a "Mandatory Validation and Agent Defect Loop".

## Done bar

Every criterion accepted on one reviewed head of the combined branch, each with its test and its picture; `make check` green; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyun2` entry with the PR number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyun2` passes (`delivery/README.md`). The builder never pushes; nothing is posted unasked; the closing comment is posted only after the merge and only when Justin says "post". Images only on the card, each opened and checked first.

Closing comment draft (format of `clickup-evidence.md`; the finisher fills the brackets):

> ✅ Merged and done — [merge date], PR #[n], merge commit [sha7], CI green ([run]).
>
> WHAT WAS DONE
> - Each wrong field on Company sign-in now has its own plain sentence under it, all in one save; no internal wording.
> - Every way the Issuer URL check can fail has a plain sentence; the technical cause goes to the server log.
> - The last section's heading and button both say "Remove company sign-in".
> - After saving, "Test company sign-in" opens the provider and comes back to the page with the result. It signs nobody in.
>
> WHAT WAS VERIFIED
> | Criterion | Test | Result |
> |---|---|---|
> | Each wrong field gets its own sentence, without internal prefixes | `TestAC1_EachWrongFieldGetsItsOwnSentence` | pass, picture 1 |
> | Issuer check failures are plain sentences | `TestAC2_EveryIssuerCheckFailureIsAPlainIssuerSentence` | pass, picture 2 |
> | Heading and button use the same word | `TestAC3_RemoveSectionHeadingAndButtonSayRemove` | pass, picture 3 |
> | After saving, a "Test company sign-in" link opens the provider | `TestAC4_TestCompanySignInLinkOpensTheProvider` | pass, picture 4 |
> | The test comes back with a result and no new session | `TestAC5_TestComesBackWithAResultAndNoNewSession` | pass, picture 5 |
> | Each test failure says what to fix | `TestAC6_EachTestFailureSaysWhatToFix` | pass, picture 6 |
> Checked by two separate agents, and on the Sprint 12 server after the redeploy: wrong fields, the unreachable issuer, the link opening the provider, a cancelled test.
>
> NOT VERIFIED
> - A full passing test against a real provider (it needs an application registered there); proven with a mock provider, including on Postgres.

## Other things found (not folded in)

1. The issuer check uses Go's default HTTP client in production (`cmd/control-plane/main.go:264-270` sets no `HTTPClient`; `internal/auth/oidc/provider.go:111-112`): it follows redirects and has no guard against private or special addresses, unlike the installer's probes. Admin-only. Medium; a security follow-up of its own.
2. A settings form over 4 KB (`maxFormBytes`, `internal/web/handler.go:54`) is answered with a raw JSON problem page instead of the form. Low; reachable only with a very long secret or domain list.
3. `/admin/sso?saved=1` typed by hand shows "settings saved" with no save (`internal/web/sso.go:264-269`). Low; the same shape as the test result this story deliberately avoided.
4. "Remove company sign-in" acts at once, with no confirmation, and locks out everyone who signs in that way. Low to medium; a UX follow-up.
5. The page and its notices say "Google sign-in keeps working" on installs that have no Google sign-in (dev mode offers the demo sign-in instead). Low; wording.
6. The comment at `internal/web/sso.go:38` says the routes answer 404 without the service, while the admin page answers 503. Low; already noted in the small-admin-fixes plan.
7. `internal/web/sso_integration_test.go:163` asserted a word the page always contains. Fixed inside this story, because this story changes that text.
8. The run pattern `TestAC[0-9]_` is ambiguous in package `web` (`TestAC2_AdminConsoleShowsSourceAndLicenceForEachImportedItem` already exists). Low; anchored names avoid it.

## Skill lessons

See the planner's report (`skill_lessons`).
