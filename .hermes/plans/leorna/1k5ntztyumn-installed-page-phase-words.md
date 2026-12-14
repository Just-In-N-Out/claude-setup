# 1k5ntztyumn — Installer "Leorna is installed" page: status in words, typed domain kept (plan)

Card: [Bug: installer's "Leorna is installed" page shows raw phase words and clears the typed domain on an error](https://app.clickup.com/t/1k5ntztyumn) · repo `~/Leorna/leorna-control-plane` · pipeline **Full** · batch 4 (seven stories, one PR) · planned 2026-12-14 on `b348ebc`.

## Questions for Justin

The plan is written as if the ⭐ options were chosen, so a plain "go" needs no re-plan.

**Q1. Where does the reason for a refused domain show?**
- A ⭐ Right under the field, in red, field focused
- B Stay in the status line above the field

**Q2. How does the status line read?** (now: "dns_required — Create this CNAME, then check DNS and TLS.")
- A ⭐ Words, then the sentence ("Not active yet — Create…")
- B The sentence only, no status words

**Q3. The missing MongoDB and ClickHouse lines?**
- A ⭐ Add two fixed tiles, like the other four
- B Leave them out here; file a new card
- C Read real states from Scaleway (bigger; new card)

## Acceptance criteria (all proposed: the card has none; "go" approves them)

- AC1 (proposed): Given the installed page, when Add domain refuses what the admin typed ("not a domain", "https://leorna.example.com/path", "leorna.local"), then the Company subdomain field still holds exactly the typed text, shown as text and never run as markup, and nothing is created or changed in the cloud — test `TestInstalledPageKeepsTypedDomainAfterError` (`internal/web/installed_page_domain_test.go`).
  Verify: integration test, no cloud: the real installer page handler and the real Scaleway domain manager against the repo's fake Scaleway API (`newDomainAcceptance`). Post each wrong value to Add domain; read the `#domain-hostname` field's value from the returned page: it equals the typed text (base: empty, or the earlier accepted domain). A `"><script>…` value comes back escaped; the fake cloud counts 0 creates, 0 updates, 0 redeploys. Also in Chrome: `TestInstalledPageWrongDomainInChrome` types the three values with real key presses and reads the live field. Picture `ac1-typed-domain-kept.png`.
- AC2 (proposed): Given the same refused try, then the reason is one plain sentence (capital first letter, full stop, no phase word or dash in front) placed right under the Company subdomain field and tied to it for screen readers, and after a reload the page shows the domain's state again — test `TestInstalledPageShowsErrorSentenceAtField` (`internal/web/installed_page_domain_test.go`).
  Verify: same integration set-up. For the three wrong values the page's one status line is exactly "Enter a company subdomain such as leorna.example.com." / "Enter a hostname without a scheme, port or path." / "Enter a company subdomain such as leorna.example.com." (base: "error — enter a company subdomain such as leorna.example.com"); the line sits directly after the field's `<input>` with `id="domain-hostname-error"`, and the field carries `aria-invalid="true"` and `aria-describedby="domain-hostname-error"`; a fresh GET of the page shows "No custom domain yet — …" and no error mark. In Chrome: the sentence's box starts 0–24 px under the field, aligned with it, the field has the focus, Add domain is enabled. Picture `ac2-sentence-under-field.png`.
- AC3 (proposed): Given any state of the custom domain, then the status line reads the words for that state (table under "The change"), a dash and the message as a sentence, with no identifier from the code in front (dns_required, tls_pending, ready_to_activate, reconcile_required, a lower-case "error —") and no dash left with nothing after it — test `TestInstalledPageStatusInWords` (`internal/launcher/installed_page_words_test.go`).
  Verify: unit test on the real page handler with a stand-in domain manager: GET the installed page once per phase (all eight: dns_required with and without a domain, creating, tls_pending, ready_to_activate, activating, active, error, reconcile_required) plus a phase with no message, a message with no phase and a message that starts with a hostname; the status line equals the expected words exactly (base: "dns_required — …", "error — check DNS…", "dns_required — "). The real manager's lines are pinned by the updated `TestCustomDomain…` tests in `internal/web`. Picture `ac3-status-in-words.png`.
- AC4 (proposed): Given the installed page, then it lists six resources, each with a state, in this order: Control-plane service, Managed PostgreSQL, Managed MongoDB, ClickHouse data warehouse, Container registry, Scoped access key — test `TestInstalledPageListsMongoDBAndClickHouse` (`internal/launcher/installed_page_tiles_test.go`).
  Verify: unit test on the real page handler: GET the installed page and read the tile titles and pills; exactly six tiles in that order, each "Ready" or "Active" (base: four, no MongoDB, no ClickHouse). In Chrome the same count is read from the live page. Picture `ac4-six-resources.png`.

No `(live)` criterion: every criterion is proven by agents on the real page code with the cloud faked. An optional click for Justin's batch check is under "Checks beyond tests".

## Playback

On the installer's "Leorna is installed" page, the Custom company domain card prints the program's internal phase in front of every message ("error — enter a company subdomain such as leorna.example.com", "dns_required —"), and when Add domain refuses what was typed, the field comes back empty, so every try means typing the domain again. The page also lists four resources although the install creates six: MongoDB and ClickHouse are missing. Wanted: the status in words, a plain sentence next to the field, the typed value kept so it can be corrected, and the two missing lines.

## Base and state

- Base: `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (batch 3's head = GitHub `main` `4bf878b` + six admin console stories; read from GitHub 2026-12-14: `main` is `4bf878b832b8`). Batch 3 touches none of this story's files (`git diff --stat 4bf878b b348ebc -- internal/launcher cmd/launcher internal/installer` is empty; only the root `README.md` differs, which this story does not touch).
- The bug is still there on `b348ebc`: proven by the red run below.
- Builder's branch `feat/1k5ntztyumn-installed-page-phase-words`, worktree `~/Leorna/1k5ntztyumn-installed-page-phase-words`, both created from `b348ebc` (never from `main`, never in `~/Leorna/sprint12-batch3`).
- No OpenAPI change, no migration, no auth change, no CI change, nothing in `leorna-client`.

## Root cause (file:line on `b348ebc`)

1. **Raw phase words.** The page template prints the phase identifier itself: `internal/launcher/ui_installer.go:721` is `<p class="domain-status" …>{{.Domain.Phase}} — {{.Domain.Message}}</p>`. The phases are code identifiers (`internal/installer/domain/domain.go:10-19`: `dns_required`, `creating`, `tls_pending`, `ready_to_activate`, `activating`, `active`, `error`, `reconcile_required`). On any failure the manager stores the Go error text as the message and sets the phase to `error` (`internal/installer/scaleway/domain.go:79-83`), and those texts are lower-case fragments without a full stop (`internal/installer/domain/hostname.go:15,19,23,29,33`). A phase with no message prints "dns_required — " with nothing after the dash.
2. **Typed domain cleared.** The field is filled only from the manager's stored hostname: `ui_installer.go:722` has `value="{{.Domain.Hostname}}"`. The handler hands the typed text to `Prepare` (`internal/launcher/custom_domain.go:100-101`) and then renders the page from the returned status alone (`custom_domain.go:134`, `:152-161`); the page model has no place for the typed text (`ui_installer.go:40-46`). When the text is refused, `Prepare` returns before it stores a hostname (`scaleway/domain.go:125-128`, stored only at `:133`), so the field shows nothing, or the earlier accepted domain when there was one.
3. **MongoDB and ClickHouse missing.** The installed page's resource grid is four fixed tiles (`ui_installer.go:728-733`: Control-plane service, Managed PostgreSQL, Container registry, Scoped access key). The install creates MongoDB and ClickHouse too: the progress page has a tile for each (`ui_installer.go:523-533`) and the install flow provisions both (`internal/launcher/installer_flow.go:57-58`, `:87-88`; `cmd/launcher/main.go:603-604`).

**Proof (red run on the untouched base):** the four AC tests were copied alone onto an export of `b348ebc` and run; each fails on the card's own symptom (`evidence/1k5ntztyumn/planner/red-base-b348ebc.log`):
- `Company subdomain field = "", want the typed "not a domain"` and, after an accepted domain, `field = "leorna.example.com", want the typed text`
- `status line = "error — enter a company subdomain such as leorna.example.com", want the sentence "Enter a company subdomain such as leorna.example.com."`
- `status line = "dns_required — ", want "Not active yet"` (and the same for all eight phases)
- `installed page lists "Control-plane service, Managed PostgreSQL, Container registry, Scoped access key"`

With the change below applied to the same export, the same tests pass, the Chrome check passes, and 15 of 15 deliberate breaks are caught (`planner/plan-code-proof.log`, `planner/mutants-proto.log`).

## The change

All in `internal/launcher` (the installer's pages); the domain manager, its messages and the JSON of `GET /install/domain/status` stay as they are.

1. **Words for each phase** (new `internal/launcher/domain_words.go`, used only by the page):

   | Phase in the code | Words on the page |
   | --- | --- |
   | `dns_required`, no domain added | No custom domain yet |
   | `dns_required`, a domain added | Not active yet |
   | `creating` | Creating the domain |
   | `tls_pending` | Waiting for the certificate |
   | `ready_to_activate` | Ready to activate |
   | `activating` | Activating |
   | `active` | Active |
   | `error` | Needs attention |
   | `reconcile_required` | Needs recovery |

   The line reads "<words> — <message as a sentence>", for example "Not active yet — Create this CNAME, then check DNS and TLS." or "Needs attention — Check DNS, Scaleway readiness and TLS before activating." With no message it is the words alone; with no phase, the sentence alone; a phase the table does not know shows the sentence alone, never the identifier. ("Not active yet", not "Waiting for DNS": the code also uses `dns_required` right after "Generated domain restored", where nothing is waiting on DNS.)
2. **Message as a sentence:** first letter capital (unless the first word holds a dot, so a hostname keeps its case), a full stop added when the message ends without `.`, `!`, `?` or `…`.
3. **A refused Add domain:** the handler passes the typed text and a "failed" mark to the page. The field then holds the typed text (escaped by `html/template`), is marked `aria-invalid`, described by the sentence and focused; the one status line moves to right under the field, shows the sentence alone (no "Needs attention —") in the error red, and turns grey while a new try is being sent, so the page's own "Working… keep this window open." never looks like an error. A reload shows the domain's state line again. Other failed actions (Check DNS and TLS, Activate, Use generated domain) keep their line above the field, now in words.
4. **Two more tiles:** "Managed MongoDB — Document database — Ready" and "ClickHouse data warehouse — Analytics database — Ready", between PostgreSQL and the registry, with the progress page's titles and icons. Fixed text, like the four tiles already there.

## Choices and assumptions

- The words live in the launcher, not in the domain package: the identifiers are a contract (template conditions `eq .Domain.Phase "ready_to_activate"`, the status JSON, the manager's tests), so they stay.
- No message text in `internal/installer` changes; the page turns each message into a sentence. That keeps the manager's own tests (`internal/installer/scaleway/domain_test.go`) untouched.
- Every failed Add domain (a refused name, or Scaleway unreadable) is shown at the field with the typed text kept, since both are "this try did not work, correct or retry".
- The tiles say "Document database" and "Analytics database", not sizes: a size on the page would be a second copy of the installer's defaults (the `with…Defaults` functions in `internal/installer/scaleway/provisioners.go`).
- The pictures block out the test fixture's generated host (it has the shape of a real server address). `leorna.example.com` stays visible: it is the page's own example text and the reserved example domain.

## Tasks (in order; test first)

Builder's shell on the WSL desktop, used by every command below (the worktree is `$W`, evidence goes to `$E`, never a hard-coded shared folder):

```bash
W=~/Leorna/1k5ntztyumn-installed-page-phase-words
E=~/.hermes/plans/leorna/evidence/1k5ntztyumn/builder; mkdir -p "$E/shots" ~/.cache/b4-umn-b/t
export PATH=$HOME/.local/leorna-toolchain/go/bin:$HOME/.local/leorna-toolchain/bin:/usr/local/bin:$PATH
export TMPDIR=$HOME/.cache/b4-umn-b/t            # short and on the real disk (Chrome's socket path; /tmp is a small shared tmpfs)
CHROME="env -u DISPLAY -u WAYLAND_DISPLAY LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu LEORNA_TEST_CHROME_BIN=$HOME/.cache/chrome-for-testing/chrome-linux64/chrome"
```

**Task 0 — worktree and baseline.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyumn-installed-page-phase-words "$W" b348ebc9f23672e9ba7307bb4e5ddc181878d453`. Check `git -C "$W" log -1 --format=%H` is that commit and the commit identity is the Leorna one. Baseline: `cd "$W" && go test -count=1 ./internal/launcher/ ./cmd/launcher/ ./internal/installer/... ./internal/web/` → all `ok` (planner's run on the base export: all ok, Postgres tests skipped without a database). Copy the before-pictures: `cp ~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/01{3,6,9}-installer-installed.png "$E/shots/"` and rename them `before-013.png`, `before-016.png`, `before-019.png` (the hunt's pictures of the bug, already blocked out).

**Task 1 — the tests, red.** Create these four test files exactly as written here. Nothing else changes yet.

<!-- plan-code new-file: internal/web/installed_page_domain_test.go -->
```go
package web

import (
	"net/http/httptest"
	"net/url"
	"regexp"
	"strings"
	"testing"
)

// The three wrong company domains of the Sprint 11 hunt (1k5ntztyumn), each with
// the reason the installer gives, as the plain sentence the page shows.
var wrongCompanyDomains = []struct{ name, typed, sentence string }{
	{"words", "not a domain", "Enter a company subdomain such as leorna.example.com."},
	{"address with scheme and path", "https://leorna.example.com/path", "Enter a hostname without a scheme, port or path."},
	{"two labels", "leorna.local", "Enter a company subdomain such as leorna.example.com."},
}

// TestInstalledPageKeepsTypedDomainAfterError: after Add domain refuses what was
// typed, the Company subdomain field still holds exactly that text, as text.
func TestInstalledPageKeepsTypedDomainAfterError(t *testing.T) {
	cases := append(wrongCompanyDomains[:len(wrongCompanyDomains):len(wrongCompanyDomains)],
		struct{ name, typed, sentence string }{"markup", `"><script>alert(1)</script>`, ""})
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			f := newDomainAcceptance(t)
			w := f.post("prepare", url.Values{"hostname": {tc.typed}})
			page := w.Body.String()
			if w.Code != 200 {
				t.Fatalf("status = %d, want the installed page", w.Code)
			}
			if got := domainInputValue(t, page, "domain-hostname"); got != tc.typed {
				t.Fatalf("Company subdomain field = %q, want the typed %q", got, tc.typed)
			}
			if strings.Contains(page, "<script>alert(1)</script>") {
				t.Fatal("typed text reached the page as markup")
			}
			if f.creates != 0 || f.patches != 0 || f.redeploys != 0 {
				t.Fatalf("a refused domain changed the cloud: creates=%d patches=%d redeploys=%d", f.creates, f.patches, f.redeploys)
			}
		})
	}
	t.Run("after an accepted domain", func(t *testing.T) {
		f := newDomainAcceptance(t)
		f.prepare()
		page := f.post("prepare", url.Values{"hostname": {"not a domain"}}).Body.String()
		if got := domainInputValue(t, page, "domain-hostname"); got != "not a domain" {
			t.Fatalf("Company subdomain field = %q, want the typed text", got)
		}
		if got := domainInputValue(t, page, "domain-record"); got != acceptanceHost {
			t.Fatalf("CNAME name field = %q, want the accepted domain %q kept", got, acceptanceHost)
		}
	})
	t.Run("an accepted domain is shown as stored", func(t *testing.T) {
		f := newDomainAcceptance(t)
		page := f.post("prepare", url.Values{"hostname": {"  Leorna.Example.com "}}).Body.String()
		if got := domainInputValue(t, page, "domain-hostname"); got != acceptanceHost {
			t.Fatalf("Company subdomain field = %q, want %q", got, acceptanceHost)
		}
		if strings.Contains(page, `aria-invalid="true"`) || strings.Contains(page, `id="domain-hostname-error"`) {
			t.Fatal("an accepted domain is marked as an error")
		}
	})
}

// TestInstalledPageShowsErrorSentenceAtField: the reason is one plain sentence,
// placed right after the field and tied to it, with no phase word in front.
func TestInstalledPageShowsErrorSentenceAtField(t *testing.T) {
	atField := regexp.MustCompile(`<input\b[^>]*\bid="domain-hostname"[^>]*\baria-invalid="true"[^>]*\baria-describedby="domain-hostname-error"[^>]*><p class="domain-status" role="status" aria-live="polite" id="domain-hostname-error">([^<]*)</p>`)
	for _, tc := range wrongCompanyDomains {
		t.Run(tc.name, func(t *testing.T) {
			f := newDomainAcceptance(t)
			page := f.post("prepare", url.Values{"hostname": {tc.typed}}).Body.String()
			if got := domainStatusLine(t, page); got != tc.sentence {
				t.Fatalf("status line = %q, want the sentence %q", got, tc.sentence)
			}
			if m := atField.FindAllStringSubmatch(page, -1); len(m) != 1 || m[0][1] != tc.sentence {
				t.Fatalf("the sentence is not right after the Company subdomain field and tied to it: %q", m)
			}
			// A reload shows the domain's state again, not the old error.
			w := httptest.NewRecorder()
			f.installer.Handler().ServeHTTP(w, httptest.NewRequest("GET", f.local.URL+"/installed", nil))
			if got := domainStatusLine(t, w.Body.String()); got != "No custom domain yet — Add your company subdomain to see its CNAME instructions." {
				t.Fatalf("status line after reload = %q", got)
			}
			if strings.Contains(w.Body.String(), `aria-invalid="true"`) {
				t.Fatal("the field is still marked wrong after a reload")
			}
		})
	}
}
```

<!-- plan-code new-file: internal/launcher/installed_page_words_test.go -->
```go
package launcher

import (
	"html"
	"net/http/httptest"
	"regexp"
	"strings"
	"testing"

	"github.com/LeornaAI/leorna-control-plane/internal/installer/domain"
)

func installedPage(t *testing.T, st domain.Status) string {
	t.Helper()
	s := domainServer(t, &dashboardDomain{st: st})
	w := httptest.NewRecorder()
	s.Handler().ServeHTTP(w, httptest.NewRequest("GET", "http://127.0.0.1:12345/installed", nil))
	if w.Code != 200 {
		t.Fatalf("GET /installed = %d", w.Code)
	}
	return w.Body.String()
}

func installedStatusLine(t *testing.T, page string) string {
	t.Helper()
	lines := regexp.MustCompile(`<p class="domain-status" role="status"[^>]*>([^<]*)</p>`).FindAllStringSubmatch(page, -1)
	if len(lines) != 1 {
		t.Fatalf("want one domain status line, found %d", len(lines))
	}
	return html.UnescapeString(lines[0][1])
}

// TestInstalledPageStatusInWords: every phase of a custom domain is said in words
// on the installed page, with its message as a sentence, never the internal word.
func TestInstalledPageStatusInWords(t *testing.T) {
	const host = "leorna.example.com"
	for _, tc := range []struct {
		name string
		st   domain.Status
		want string
	}{
		{"nothing added", domain.Status{Phase: domain.PhaseDNS, Message: "Add your company subdomain to see its CNAME instructions."}, "No custom domain yet — Add your company subdomain to see its CNAME instructions."},
		{"dns", domain.Status{Hostname: host, Phase: domain.PhaseDNS, Message: "Create this CNAME, then check DNS and TLS."}, "Not active yet — Create this CNAME, then check DNS and TLS."},
		{"creating", domain.Status{Hostname: host, Phase: domain.PhaseCreating, Message: "Creating the domain binding…"}, "Creating the domain — Creating the domain binding…"},
		{"tls", domain.Status{Hostname: host, Phase: domain.PhaseTLS, Message: "Scaleway is still preparing the domain and certificate; check again shortly."}, "Waiting for the certificate — Scaleway is still preparing the domain and certificate; check again shortly."},
		{"ready", domain.Status{Hostname: host, Phase: domain.PhaseReady, Message: "DNS and TLS are ready. Activate to switch the company domain."}, "Ready to activate — DNS and TLS are ready. Activate to switch the company domain."},
		{"activating", domain.Status{Hostname: host, Phase: domain.PhaseUpdating, Message: "Activating the domain; keep this installer open."}, "Activating — Activating the domain; keep this installer open."},
		{"active", domain.Status{Hostname: host, Phase: domain.PhaseActive, Message: "Custom domain is active. Generated-domain API access remains available."}, "Active — Custom domain is active. Generated-domain API access remains available."},
		{"error", domain.Status{Hostname: host, Phase: domain.PhaseError, Message: "check DNS, Scaleway readiness and TLS before activating"}, "Needs attention — Check DNS, Scaleway readiness and TLS before activating."},
		{"reconcile", domain.Status{Hostname: host, Phase: domain.PhaseUncertain, Message: "domain creation could not be confirmed; check permissions, quota and DNS, then check again"}, "Needs recovery — Domain creation could not be confirmed; check permissions, quota and DNS, then check again."},
		{"no message", domain.Status{Hostname: host, Phase: domain.PhaseDNS}, "Not active yet"},
		{"no phase", domain.Status{Message: "A domain operation is running; retry shortly"}, "A domain operation is running; retry shortly."},
		{"message that starts with a hostname", domain.Status{Hostname: host, Phase: domain.PhaseError, Message: "leorna.example.com does not resolve"}, "Needs attention — leorna.example.com does not resolve."},
	} {
		t.Run(tc.name, func(t *testing.T) {
			page := installedPage(t, tc.st)
			if got := installedStatusLine(t, page); got != tc.want {
				t.Fatalf("status line = %q, want %q", got, tc.want)
			}
			for _, raw := range []string{"dns_required", "tls_pending", "ready_to_activate", "reconcile_required"} {
				if strings.Contains(page, raw) {
					t.Fatalf("the page shows the internal word %q", raw)
				}
			}
		})
	}
}
```

<!-- plan-code new-file: internal/launcher/installed_page_tiles_test.go -->
```go
package launcher

import (
	"regexp"
	"strings"
	"testing"

	"github.com/LeornaAI/leorna-control-plane/internal/installer/domain"
)

// TestInstalledPageListsMongoDBAndClickHouse: the installed page names all six
// things the install created, MongoDB and ClickHouse included, each with a state.
func TestInstalledPageListsMongoDBAndClickHouse(t *testing.T) {
	page := installedPage(t, domain.Status{Phase: domain.PhaseDNS})
	tiles := regexp.MustCompile(`<div class="tile"><div class="top"><div class="ic">[^<]*</div><div><p class="ttl">([^<]*)</p><p class="meta">[^<]+</p></div><span class="pill">(Ready|Active)</span></div></div>`).FindAllStringSubmatch(page, -1)
	var got []string
	for _, tile := range tiles {
		got = append(got, tile[1])
	}
	want := "Control-plane service, Managed PostgreSQL, Managed MongoDB, ClickHouse data warehouse, Container registry, Scoped access key"
	if strings.Join(got, ", ") != want {
		t.Fatalf("installed page lists %q, want %q", strings.Join(got, ", "), want)
	}
	if n := strings.Count(page, `class="tile"`); n != 6 {
		t.Fatalf("installed page has %d tiles, want 6", n)
	}
}
```

<!-- plan-code new-file: internal/web/installed_page_domain_browser_test.go -->
```go
package web

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
	"time"

	"github.com/chromedp/chromedp"
)

// TestInstalledPageWrongDomainInChrome types the hunt's three wrong company
// domains into the real installed page in Chrome (LEORNA_TEST_CHROME_BIN) and
// presses Add domain each time: the field keeps the text and has the focus, the
// one sentence sits right under it, and Add domain can be pressed again.
// LEORNA_INSTALLED_PAGE_SHOTS, when set, receives a picture of each result with
// the fixture's generated host blocked out.
func TestInstalledPageWrongDomainInChrome(t *testing.T) {
	chrome := os.Getenv("LEORNA_TEST_CHROME_BIN")
	if chrome == "" {
		t.Skip("set LEORNA_TEST_CHROME_BIN to drive the installed page in Chrome")
	}
	shots := os.Getenv("LEORNA_INSTALLED_PAGE_SHOTS")
	f := newDomainAcceptance(t)
	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()
	opts := append(chromedp.DefaultExecAllocatorOptions[:], chromedp.ExecPath(chrome), chromedp.UserDataDir(t.TempDir()),
		chromedp.NoSandbox, chromedp.Flag("disable-gpu", true), chromedp.Flag("lang", "en-US"), chromedp.WindowSize(1280, 1000))
	allocator, stopAllocator := chromedp.NewExecAllocator(ctx, opts...)
	defer stopAllocator()
	browser, closeBrowser := chromedp.NewContext(allocator)
	defer closeBrowser()
	// Close Chrome and wait for it, so its profile folder can be removed.
	defer func() { _ = chromedp.Cancel(browser) }()

	const field, add = `#domain-hostname`, `form[action="/install/domain/prepare"] button[type="submit"]`
	type seen struct {
		Value, Sentence, Focus          string
		Lines, Tiles                    int
		AddDisabled, Invalid, Overflows bool
		Gap, Indent                     float64
	}
	read := func() seen {
		t.Helper()
		var raw string
		if err := chromedp.Run(browser, chromedp.Evaluate(`(()=>{const i=document.querySelector('#domain-hostname'),e=document.querySelector('#domain-hostname-error'),b=document.querySelector('form[action="/install/domain/prepare"] button[type="submit"]'),ir=i.getBoundingClientRect(),er=e?e.getBoundingClientRect():null;return JSON.stringify({Value:i.value,Sentence:e?e.innerText.trim():'',Focus:document.activeElement?document.activeElement.id:'',Lines:document.querySelectorAll('.domain-status').length,Tiles:document.querySelectorAll('.grid .tile').length,AddDisabled:b.disabled,Invalid:i.getAttribute('aria-invalid')==='true',Overflows:document.documentElement.scrollWidth>window.innerWidth,Gap:er?er.top-ir.bottom:-1,Indent:er?Math.abs(er.left-ir.left):-1})})()`, &raw)); err != nil {
			t.Fatal(err)
		}
		var s seen
		if err := json.Unmarshal([]byte(raw), &s); err != nil {
			t.Fatal(err)
		}
		return s
	}
	shoot := func(name string) {
		t.Helper()
		if shots == "" {
			return
		}
		var png []byte
		// Block out the fixture's generated host: it has the shape of a real server address.
		if err := chromedp.Run(browser,
			chromedp.Evaluate(`(()=>{const h=`+"`"+autoHost+"`"+`,fix=s=>s.split('https://'+h).join('▇▇▇▇▇▇').split(h).join('▇▇▇▇▇▇');const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const n=[];while(w.nextNode())n.push(w.currentNode);n.forEach(x=>{x.nodeValue=fix(x.nodeValue)});document.querySelectorAll('input:not([type=hidden])').forEach(i=>{i.value=fix(i.value)});return true})()`, nil),
			chromedp.FullScreenshot(&png, 100)); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(shots, name), png, 0o600); err != nil {
			t.Fatal(err)
		}
	}

	// submit types into the field, presses Add domain and waits for the new page: the old
	// page is marked first, and the wait ends on a loaded page without the mark that has
	// the wanted element. A read can fail while the page is being replaced, so it retries.
	submit := func(typed, wanted string) {
		t.Helper()
		if err := chromedp.Run(browser,
			chromedp.Evaluate(`window.__beforeSubmit = true; document.querySelector('#domain-hostname').value = ''`, nil),
			chromedp.SendKeys(field, typed, chromedp.ByQuery),
			chromedp.Click(add, chromedp.ByQuery),
		); err != nil {
			t.Fatalf("%q: %v", typed, err)
		}
		for deadline := time.Now().Add(20 * time.Second); ; time.Sleep(100 * time.Millisecond) {
			var loaded bool
			err := chromedp.Run(browser, chromedp.Evaluate(`document.readyState === 'complete' && !window.__beforeSubmit && !!document.querySelector('`+wanted+`')`, &loaded))
			if err == nil && loaded {
				return
			}
			if time.Now().After(deadline) {
				t.Fatalf("%q: the page after Add domain never loaded (last error: %v)", typed, err)
			}
		}
	}

	if err := chromedp.Run(browser, chromedp.Navigate(f.local.URL+"/installed"), chromedp.WaitVisible(field, chromedp.ByQuery)); err != nil {
		t.Fatal(err)
	}
	if first := read(); first.Tiles != 6 || first.Lines != 1 || first.Invalid || first.Overflows {
		t.Fatalf("installed page before any try: %+v", first)
	}
	shoot("ac4-six-resources.png")
	for n, tc := range wrongCompanyDomains {
		submit(tc.typed, "#domain-hostname-error")
		got := read()
		if got.Value != tc.typed || got.Sentence != tc.sentence || got.Focus != "domain-hostname" || !got.Invalid {
			t.Fatalf("%s: field=%q sentence=%q focus=%q invalid=%v, want the typed %q kept and focused with %q", tc.name, got.Value, got.Sentence, got.Focus, got.Invalid, tc.typed, tc.sentence)
		}
		if got.Lines != 1 || got.Gap < 0 || got.Gap > 24 || got.Indent > 2 {
			t.Fatalf("%s: the sentence is not right under the field: lines=%d gap=%.1f indent=%.1f", tc.name, got.Lines, got.Gap, got.Indent)
		}
		if got.AddDisabled || got.Overflows {
			t.Fatalf("%s: Add domain disabled=%v, page overflows=%v", tc.name, got.AddDisabled, got.Overflows)
		}
		// While a new try is being sent (the page disables its buttons and writes
		// "Working…" into this line), the line must not look like an error.
		var colours []string
		if err := chromedp.Run(browser, chromedp.Evaluate(`(()=>{const e=document.querySelector('#domain-hostname-error'),b=document.querySelector('form[action="/install/domain/prepare"] button[type="submit"]'),c=()=>getComputedStyle(e).color,idle=c();b.disabled=true;const busy=c();b.disabled=false;return [idle,busy,c()]})()`, &colours)); err != nil {
			t.Fatal(err)
		}
		if len(colours) != 3 || colours[0] != "rgb(252, 165, 165)" || colours[1] == colours[0] || colours[2] != colours[0] {
			t.Fatalf("%s: sentence colours idle/sending/idle = %q, want the error red, another colour, the error red", tc.name, colours)
		}
		shoot([]string{"ac2-sentence-under-field.png", "ac1-ac2-address-with-path.png", "ac1-typed-domain-kept.png"}[n])
	}
	// The corrected domain is accepted from the same field.
	submit(acceptanceHost, "#domain-record")
	var line string
	if err := chromedp.Run(browser, chromedp.Text(`.domain-status`, &line, chromedp.ByQuery)); err != nil {
		t.Fatal(err)
	}
	if fixed := read(); fixed.Value != acceptanceHost || fixed.Invalid || fixed.Sentence != "" || line != "Not active yet — Create this CNAME, then check DNS and TLS." {
		t.Fatalf("corrected domain: %+v line=%q", fixed, line)
	}
	shoot("ac3-status-in-words.png")
}
```

Red run (these four files build on the base as they are; the fifth, `domain_words_test.go`, calls functions Task 2 adds, so it is created in Task 2):

```bash
cd "$W" && { go test -count=1 ./internal/web/ -run '^(TestInstalledPageKeepsTypedDomainAfterError|TestInstalledPageShowsErrorSentenceAtField)$' -v; echo "EXIT=$?"; go test -count=1 ./internal/launcher/ -run '^(TestInstalledPageStatusInWords|TestInstalledPageListsMongoDBAndClickHouse)$' -v; echo "EXIT=$?"; } > "$E/red-base.log" 2>&1
```

Expected: `--- FAIL` for all four tests with the messages quoted under "Root cause", `EXIT=1` twice, and no build error. Anything else: stop and go back to `systematic-debugging`.

**Task 2 — status in words, typed domain kept (criteria 1 to 3).** One commit, because the same two template lines carry all three.

New file:

<!-- plan-code new-file: internal/launcher/domain_words.go -->
```go
package launcher

import (
	"strings"
	"unicode"
	"unicode/utf8"

	"github.com/LeornaAI/leorna-control-plane/internal/installer/domain"
)

// domainPhaseWords says a custom-domain phase in the admin's words. The page never
// prints domain.Phase itself: those are internal identifiers (dns_required, …).
// A phase with no entry yields "", so only the message is shown.
func domainPhaseWords(st domain.Status) string {
	switch st.Phase {
	case domain.PhaseDNS:
		if st.Hostname == "" {
			return "No custom domain yet"
		}
		return "Not active yet"
	case domain.PhaseCreating:
		return "Creating the domain"
	case domain.PhaseTLS:
		return "Waiting for the certificate"
	case domain.PhaseReady:
		return "Ready to activate"
	case domain.PhaseUpdating:
		return "Activating"
	case domain.PhaseActive:
		return "Active"
	case domain.PhaseError:
		return "Needs attention"
	case domain.PhaseUncertain:
		return "Needs recovery"
	}
	return ""
}

// domainSentence turns a manager message into a plain sentence: a capital first
// letter and closing punctuation. A first word holding a dot (a hostname) keeps its case.
func domainSentence(message string) string {
	s := strings.TrimSpace(message)
	if s == "" {
		return ""
	}
	first, _, _ := strings.Cut(s, " ")
	if r, size := utf8.DecodeRuneInString(s); unicode.IsLower(r) && !strings.Contains(first, ".") {
		s = string(unicode.ToUpper(r)) + s[size:]
	}
	if last, _ := utf8.DecodeLastRuneInString(s); !strings.ContainsRune(".!?…", last) {
		s += "."
	}
	return s
}

// DomainFieldValue is what the Company subdomain field holds: the text the admin
// typed when Add domain failed, so it can be corrected, else the accepted hostname.
func (d InstallerDashboardData) DomainFieldValue() string {
	if d.DomainAddFailed {
		return d.DomainTyped
	}
	if d.Domain == nil {
		return ""
	}
	return d.Domain.Hostname
}

// DomainStatusText is the one domain status line. After a failed Add domain it is
// the reason alone, shown beside the field; otherwise the phase in words, then the message.
func (d InstallerDashboardData) DomainStatusText() string {
	if d.Domain == nil {
		return ""
	}
	sentence := domainSentence(d.Domain.Message)
	if d.DomainAddFailed {
		if sentence == "" {
			return "That domain could not be added. Check it and try again."
		}
		return sentence
	}
	words := domainPhaseWords(*d.Domain)
	if words == "" || sentence == "" {
		return words + sentence
	}
	return words + " — " + sentence
}
```

New file (unit tests of the helpers; separate from the AC files because it calls the new functions):

<!-- plan-code new-file: internal/launcher/domain_words_test.go -->
```go
package launcher

import (
	"strings"
	"testing"

	"github.com/LeornaAI/leorna-control-plane/internal/installer/domain"
)

// Every phase the domain package declares has words; none of them is the identifier.
func TestDomainPhaseWordsCoverEveryPhase(t *testing.T) {
	for _, phase := range []domain.Phase{domain.PhaseDNS, domain.PhaseCreating, domain.PhaseTLS, domain.PhaseReady, domain.PhaseUpdating, domain.PhaseActive, domain.PhaseError, domain.PhaseUncertain} {
		for _, host := range []string{"", "leorna.example.com"} {
			words := domainPhaseWords(domain.Status{Phase: phase, Hostname: host})
			if words == "" || words == string(phase) || strings.Contains(words, "_") || strings.ToUpper(words[:1]) != words[:1] {
				t.Fatalf("phase %q (hostname %q) has no plain words: %q", phase, host, words)
			}
		}
	}
	if got := domainPhaseWords(domain.Status{Phase: "later_phase"}); got != "" {
		t.Fatalf("an unknown phase must show no words, got %q", got)
	}
}

func TestDomainSentence(t *testing.T) {
	for in, want := range map[string]string{
		"":                               "",
		"  ":                             "",
		"enter a valid DNS hostname":     "Enter a valid DNS hostname.",
		"Create this CNAME, then check.": "Create this CNAME, then check.",
		"Creating the domain binding…":   "Creating the domain binding…",
		"TLS is not ready; retry":        "TLS is not ready; retry.",
		"leorna.example.com is taken":    "leorna.example.com is taken.",
		"élan needed":                    "Élan needed.",
	} {
		if got := domainSentence(in); got != want {
			t.Fatalf("domainSentence(%q) = %q, want %q", in, got, want)
		}
	}
}

// A failed Add domain with no reason from the manager still says something beside the field.
func TestDashboardDataFailedAddWithoutMessage(t *testing.T) {
	d := InstallerDashboardData{Domain: &domain.Status{Hostname: "old.example.com", Phase: domain.PhaseError}, DomainTyped: "x", DomainAddFailed: true}
	if got := d.DomainStatusText(); got != "That domain could not be added. Check it and try again." {
		t.Fatalf("status text = %q", got)
	}
	if got := d.DomainFieldValue(); got != "x" {
		t.Fatalf("field value = %q, want the typed text", got)
	}
	if got := (InstallerDashboardData{}).DomainFieldValue() + (InstallerDashboardData{}).DomainStatusText(); got != "" {
		t.Fatalf("no domain card: %q", got)
	}
}
```

Edits in `internal/launcher/ui_installer.go` (three; each "replace" text occurs exactly once in the file):

In `internal/launcher/ui_installer.go`, replace:

<!-- plan-code edit: internal/launcher/ui_installer.go | replace -->
```text
	State       state.InstallState
	DeleteError string
}
```

with:

<!-- plan-code edit: internal/launcher/ui_installer.go | with -->
```text
	State       state.InstallState
	DeleteError string

	// DomainTyped is the text sent with a failed Add domain; DomainAddFailed marks that
	// failure, so the field keeps the text and the reason is shown beside it.
	DomainTyped     string
	DomainAddFailed bool
}
```

In `internal/launcher/ui_installer.go`, replace:

<!-- plan-code edit: internal/launcher/ui_installer.go | replace -->
```text
.domain-card .domain-status{color:var(--txt)}
```

with:

<!-- plan-code edit: internal/launcher/ui_installer.go | with -->
```text
.domain-card .domain-status{color:var(--txt)}.domain-card #domain-hostname-error{margin:8px 0 0;color:#fca5a5}.domain-card form:has(button:disabled) #domain-hostname-error{color:var(--dim)}.domain-card input[aria-invalid=true]{border-color:rgba(248,113,113,.6)}
```

In `internal/launcher/ui_installer.go`, replace:

<!-- plan-code edit: internal/launcher/ui_installer.go | replace -->
```text
<p class="domain-status" role="status" aria-live="polite">{{.Domain.Phase}} — {{.Domain.Message}}</p>
<form method="post" action="/install/domain/prepare"><input type="hidden" name="csrf_token" value="{{.CSRFToken}}"><label for="domain-hostname">Company subdomain</label><input type="text" id="domain-hostname" name="hostname" value="{{.Domain.Hostname}}" placeholder="leorna.example.com" autocomplete="off" required maxlength="253"><button class="btn" type="submit">Add domain</button></form>
```

with:

<!-- plan-code edit: internal/launcher/ui_installer.go | with -->
```text
{{if not .DomainAddFailed}}<p class="domain-status" role="status" aria-live="polite">{{.DomainStatusText}}</p>{{end}}
<form method="post" action="/install/domain/prepare"><input type="hidden" name="csrf_token" value="{{.CSRFToken}}"><label for="domain-hostname">Company subdomain</label><input type="text" id="domain-hostname" name="hostname" value="{{.DomainFieldValue}}" placeholder="leorna.example.com" autocomplete="off" required maxlength="253"{{if .DomainAddFailed}} aria-invalid="true" aria-describedby="domain-hostname-error" autofocus{{end}}>{{if .DomainAddFailed}}<p class="domain-status" role="status" aria-live="polite" id="domain-hostname-error">{{.DomainStatusText}}</p>{{end}}<button class="btn" type="submit">Add domain</button></form>
```

Edits in `internal/launcher/custom_domain.go` (three):

In `internal/launcher/custom_domain.go`, replace:

<!-- plan-code edit: internal/launcher/custom_domain.go | replace -->
```text
	s.renderDomainDashboard(w, s.currentState(), "", &st)
}
```

with:

<!-- plan-code edit: internal/launcher/custom_domain.go | with -->
```text
	if action == "prepare" && err != nil {
		// Add domain failed: give the typed text back so it can be corrected.
		s.renderDomainDashboardInput(w, s.currentState(), "", &st, r.PostForm.Get("hostname"), true)
		return
	}
	s.renderDomainDashboard(w, s.currentState(), "", &st)
}
```

In `internal/launcher/custom_domain.go`, replace:

<!-- plan-code edit: internal/launcher/custom_domain.go | replace -->
```text
func (s *InstallerServer) renderDomainDashboard(w http.ResponseWriter, st state.InstallState, deleteErr string, ds *domain.Status) {
	nonce, err := s.nonce()
```

with:

<!-- plan-code edit: internal/launcher/custom_domain.go | with -->
```text
func (s *InstallerServer) renderDomainDashboard(w http.ResponseWriter, st state.InstallState, deleteErr string, ds *domain.Status) {
	s.renderDomainDashboardInput(w, st, deleteErr, ds, "", false)
}

// renderDomainDashboardInput also carries a failed Add domain: the text typed and the
// mark that puts its reason beside the field.
func (s *InstallerServer) renderDomainDashboardInput(w http.ResponseWriter, st state.InstallState, deleteErr string, ds *domain.Status, typed string, addFailed bool) {
	nonce, err := s.nonce()
```

In `internal/launcher/custom_domain.go`, replace:

<!-- plan-code edit: internal/launcher/custom_domain.go | replace -->
```text
DeleteError: deleteErr, Domain: ds})
```

with:

<!-- plan-code edit: internal/launcher/custom_domain.go | with -->
```text
DeleteError: deleteErr, Domain: ds, DomainTyped: typed, DomainAddFailed: addFailed})
```

Existing tests that pin the old line: they go red with this change (the planner's prototype run showed each one) and get the new wording in the same commit. In `internal/web/custom_domain_acceptance_test.go` (nine):

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
// domainStatusLine reads the dashboard's one domain status line, "<phase> — <message>".
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
// domainStatusLine reads the dashboard's one domain status line: the phase in words, then the message as a sentence.
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
"error — CNAME does not match the generated target"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
"Needs attention — CNAME does not match the generated target."
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
"error — TLS certificate is not valid for this hostname"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
"Needs attention — TLS certificate is not valid for this hostname."
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
if !strings.Contains(w.Body.String(), "tls_pending") {
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
if !strings.HasPrefix(domainStatusLine(t, w.Body.String()), "Waiting for the certificate — ") {
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
"error — the Scaleway binding reports a domain error; correct DNS and retry, or inspect the binding in Scaleway"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
"Needs attention — The Scaleway binding reports a domain error; correct DNS and retry, or inspect the binding in Scaleway."
```

The next one would pass for the wrong reason if left alone (the old identifier can never appear again), so it must change:

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
strings.Contains(w.Body.String(), "ready_to_activate") || strings.Contains(w.Body.String(), "Activate domain")
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
strings.Contains(w.Body.String(), "Ready to activate") || strings.Contains(w.Body.String(), "Activate domain")
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
"error — activation failed; previous URL settings restored and generated discovery verified"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
"Needs attention — Activation failed; previous URL settings restored and generated discovery verified."
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
"reconcile_required — domain creation could not be confirmed; check permissions, quota and DNS, then check again"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
"Needs recovery — Domain creation could not be confirmed; check permissions, quota and DNS, then check again."
```

In `internal/web/custom_domain_acceptance_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | replace -->
```text
if w.Code != 200 || !strings.Contains(w.Body.String(), "active —") || f.env["LEORNA_PUBLIC_BASE_URL"] != "https://"+acceptanceHost {
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_test.go | with -->
```text
if w.Code != 200 || !strings.Contains(w.Body.String(), "Active —") || f.env["LEORNA_PUBLIC_BASE_URL"] != "https://"+acceptanceHost {
```

In `internal/web/custom_domain_acceptance_helpers_test.go` (two):

In `internal/web/custom_domain_acceptance_helpers_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_helpers_test.go | replace -->
```text
	if w.Code != 200 || !strings.Contains(w.Body.String(), "active —") {
		f.t.Fatalf("activation failed: status=%d active=%v", w.Code, strings.Contains(w.Body.String(), "active —"))
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_helpers_test.go | with -->
```text
	if w.Code != 200 || !strings.Contains(w.Body.String(), "Active —") {
		f.t.Fatalf("activation failed: status=%d active=%v", w.Code, strings.Contains(w.Body.String(), "Active —"))
```

In `internal/web/custom_domain_acceptance_helpers_test.go`, replace:

<!-- plan-code edit: internal/web/custom_domain_acceptance_helpers_test.go | replace -->
```text
"error — check DNS, Scaleway readiness and TLS before activating"
```

with:

<!-- plan-code edit: internal/web/custom_domain_acceptance_helpers_test.go | with -->
```text
"Needs attention — Check DNS, Scaleway readiness and TLS before activating."
```

Green run:

```bash
cd "$W" && gofmt -l internal/launcher internal/web && go vet ./internal/launcher/ ./internal/web/ && { go test -count=1 ./internal/launcher/ -run 'TestInstalledPageStatusInWords|TestDomain|TestDashboardData' -v; echo "EXIT=$?"; go test -count=1 ./internal/web/ -run 'TestInstalledPage(Keeps|Shows)|TestCustomDomain' -v; echo "EXIT=$?"; } > "$E/green-task2.log" 2>&1
```

Expected: `gofmt` prints nothing; every test `PASS`; `EXIT=0` twice; `TestInstalledPageListsMongoDBAndClickHouse` is still red until Task 3 (not in this run). Commit: `git add` the eight files by name, message `feat(1k5ntztyumn): say the domain status in words and keep the typed domain on the installed page`.

**Task 3 — the two tiles (criterion 4).** One edit in `internal/launcher/ui_installer.go`:

In `internal/launcher/ui_installer.go`, replace:

<!-- plan-code edit: internal/launcher/ui_installer.go | replace -->
```text
      <div class="tile"><div class="top"><div class="ic">📦</div><div><p class="ttl">Container registry</p><p class="meta">Namespace</p></div><span class="pill">Ready</span></div></div>
      <div class="tile"><div class="top"><div class="ic">🛡️</div>
```

with:

<!-- plan-code edit: internal/launcher/ui_installer.go | with -->
```text
      <div class="tile"><div class="top"><div class="ic">🍃</div><div><p class="ttl">Managed MongoDB</p><p class="meta">Document database</p></div><span class="pill">Ready</span></div></div>
      <div class="tile"><div class="top"><div class="ic">📊</div><div><p class="ttl">ClickHouse data warehouse</p><p class="meta">Analytics database</p></div><span class="pill">Ready</span></div></div>
      <div class="tile"><div class="top"><div class="ic">📦</div><div><p class="ttl">Container registry</p><p class="meta">Namespace</p></div><span class="pill">Ready</span></div></div>
      <div class="tile"><div class="top"><div class="ic">🛡️</div>
```

Run `go test -count=1 ./internal/launcher/ -run '^TestInstalledPageListsMongoDBAndClickHouse$' -v` → `PASS`. Commit `internal/launcher/ui_installer.go` and `internal/launcher/installed_page_tiles_test.go`: `feat(1k5ntztyumn): list MongoDB and ClickHouse on the installed page`.

**Task 4 — the page in Chrome, and the pictures.** `TestInstalledPageWrongDomainInChrome` (file from Task 1) opens the real installed page in headless Chrome against the fake Scaleway API, types the three wrong domains with real key presses, presses Add domain each time, then corrects the domain. Run:

```bash
cd "$W" && { $CHROME LEORNA_INSTALLED_PAGE_SHOTS="$E/shots" go test -count=1 ./internal/web/ -run '^TestInstalledPageWrongDomainInChrome$' -v; echo "EXIT=$?"; } > "$E/chrome.log" 2>&1
```

Expected: `--- PASS`, no `--- SKIP`, `EXIT=0`, and five PNG files in `$E/shots` (see "Evidence"). Look at every picture before it counts (vision): the typed text is in the field, the red sentence is under it, six tiles, no address other than `leorna.example.com`. Commit the browser test file: `test(1k5ntztyumn): drive the installed page's wrong-domain path in Chrome`.

**Task 5 — prove the tests can fail.** Run the 15 deliberate breaks of `evidence/1k5ntztyumn/planner/mutants.py.txt` against the worktree (set its `root` to `$W`; it restores each file after its run), under the memory cap: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 python3 <copy of the script> > "$E/mutants.log" 2>&1`. Expected: `control: all green`, then 15 lines `KILLED`, 0 `SURVIVED`, and `git -C "$W" status --porcelain` empty afterwards. The breaks: field ignores the typed text; handler never marks the failure; sentence left as the raw message; words are the raw phase; dangling dash; field not tied to the sentence; MongoDB tile dropped; ClickHouse tile dropped; every failed action treated as a failed add; sentence stays above the form; the no-domain state loses its own words; a failed add keeps the phase words; typed text sent on success too; sending state keeps the error colour; field not focused after a failed add. (Not breakable by a one-line edit: the escaping of the typed text, which is `html/template`'s own; the "markup" case of criterion 1 pins it.)

**Task 6 — checks on the branch head (tests now, full gates later).**

```bash
cd "$W" && { gofmt -l . ; go vet ./... ; echo "VET EXIT=$?"; GOOS=windows go vet ./cmd/launcher/ ./internal/launcher/; echo "VET-WINDOWS EXIT=$?"; golangci-lint run ./...; echo "LINT EXIT=$?"; go test -count=1 ./internal/launcher/ ./cmd/launcher/ ./internal/installer/... ./internal/web/; echo "TEST EXIT=$?"; } > "$E/checks-$(git rev-parse --short=7 HEAD).log" 2>&1
```

Expected: every `EXIT=0`, `gofmt` silent, lint `0 issues.` Run `./internal/web/` with the builder's own Postgres container when Docker is up (`leorna/references/gates.md`); without it the Postgres tests skip, and the log says so in one line (this story touches no database code). No full `make check`, no live check, no `delivery/stories.json`, no push: those belong to the combine step and the finisher.

**Task 7 — docs and records (last).**

In `internal/installer/README.md`, replace:

<!-- plan-code edit: internal/installer/README.md | replace -->
```text
and verifies both discovery origins and tenant identities.
```

with:

<!-- plan-code edit: internal/installer/README.md | with -->
```text
and verifies both discovery origins and tenant identities.

The installed page says the domain state in words (`internal/launcher/domain_words.go`); the phase identifiers (`dns_required`, `tls_pending`, …) stay in the code and in the JSON of `GET /install/domain/status`. When Add domain is refused, the page keeps the typed text in the field and shows the reason as one sentence under it.
```

Commit `docs(1k5ntztyumn): note how the installed page words the domain state`. Then write `$E/INVENTORY.md`: per criterion the test name, its result on the final head, the picture file, and the red and green logs; and stop at `ready-for-review` with the branch, the last commit, `git diff --stat b348ebc...HEAD` and the list of skill lessons. Not touched by the builder: root `README.md`, `cmd/launcher/README.md`, `delivery/stories.json`, `.github/`, `internal/installer/**` code, any ClickUp field.

## Touched files

| File | What |
| --- | --- |
| `internal/launcher/domain_words.go` (new) | phase words, sentence, the two page-model methods |
| `internal/launcher/ui_installer.go` | `InstallerDashboardData` (+2 fields); in `installerDashboardTemplate` only: the `.domain-card .domain-status` CSS rule, the status line and Add-domain form (2 lines), 2 tiles |
| `internal/launcher/custom_domain.go` | `handleDomain` (failed Add), `renderDomainDashboard` split into `renderDomainDashboardInput` |
| `internal/launcher/domain_words_test.go`, `installed_page_words_test.go`, `installed_page_tiles_test.go` (new) | tests |
| `internal/web/installed_page_domain_test.go`, `installed_page_domain_browser_test.go` (new) | tests on the real manager, and in Chrome |
| `internal/web/custom_domain_acceptance_test.go`, `custom_domain_acceptance_helpers_test.go` | 11 small edits: 10 pinned status lines reworded, 1 comment |
| `internal/installer/README.md` | one paragraph |

## Checks beyond tests

- **Agent check on the real page, cloud faked (Task 4).** The installer can't be run for real by an agent (it signs in to Scaleway and creates paid resources), so the check drives the launcher's own page server (`launcher.NewInstallerServer`, the code `cmd/launcher` serves) with the real Scaleway domain manager pointed at the repo's fake Scaleway API on 127.0.0.1, in headless Chrome. Steps and expected result per try: type the value, press Add domain, wait for the new page; the field holds the typed value and has the focus; one status line, the sentence, 0–24 px under the field; the line is red, and grey while the buttons are disabled; Add domain is enabled; the page does not scroll sideways. Then type `leorna.example.com`: the line reads "Not active yet — Create this CNAME, then check DNS and TLS." and the CNAME fields appear. No cloud, no server, no real installer window is touched.
- **Windows:** the page is HTML from Go templates, the same on every system; `GOOS=windows go vet ./cmd/launcher/ ./internal/launcher/` in Task 6 covers the Windows build, and main's CI builds and smoke-tests the Windows launcher after the merge.
- **The combined head:** the per-story reviewer reruns Tasks 4 and 6's commands on the combined branch and reads this story's selectors (`#domain-hostname`, `.domain-status`, `.grid .tile`) against what the siblings changed on the installer pages.
- **Optional click for Justin during the batch's one check (not a criterion, creates nothing):** in the installer built from the batch branch, sign in and pick the project that already has Leorna. On "Leorna is installed": six tiles, and under Custom company domain a line in words such as "No custom domain yet — Add your company subdomain to see its CNAME instructions." Type `not a domain`, press Add domain: the text stays in the field, and "Enter a company subdomain such as leorna.example.com." shows in red under it. A refused name makes no call to Scaleway (`internal/installer/scaleway/domain.go:125-128`).
- Agents never click in Justin's installer window, never start an install or a delete, never call a real cloud API, and no server address, tenant id, key or token goes into a log, picture, commit or ClickUp.

## Evidence

Folder `~/.hermes/plans/leorna/evidence/1k5ntztyumn/` (`planner/` holds this plan's receipts; the builder writes `builder/`). One picture per criterion, the page only: no banner, label, test name or commit on the image, no URL bar (headless full-page capture), the fixture's generated host blocked out.

| Criterion | Picture (`builder/shots/`) | Shows |
| --- | --- | --- |
| 1 | `ac1-typed-domain-kept.png` | "leorna.local" still in the field after Add domain, the sentence under it |
| 2 | `ac2-sentence-under-field.png` | "not a domain" in the field, the red sentence under it |
| 3 | `ac3-status-in-words.png` | "Not active yet — Create this CNAME, then check DNS and TLS." after the corrected domain |
| 4 | `ac4-six-resources.png` | the six tiles; "No custom domain yet — …" |
| 1 and 2, the address try | `ac1-ac2-address-with-path.png` | "https://leorna.example.com/path" kept, sentence under it (local receipt; it shows only the reserved example address, typed as the wrong input: leave it off ClickUp if the image check objects) |
| before | `before-013.png`, `before-016.png`, `before-019.png` | the hunt's pictures of the bug |

Logs kept beside them: `red-base.log`, `green-task2.log`, `chrome.log`, `mutants.log`, `checks-<sha7>.log`, `INVENTORY.md`. The planner's prototype pictures (`planner/prototype-shots/`) show what to expect; they are not the build's evidence.

## Pipeline and timing

Full pipeline, batch method (`feature-dispatch/references/batch-combine.md`). **Now:** the builder (Opus 5.5 xhigh) builds test-first on its own branch from `b348ebc` and stops at `ready-for-review`. **No review, verifier or auditor runs, and no full `make check` or live check, until the batch-3 PR has merged and the seven batch-4 stories are combined on one branch** (Justin's rule). Then, on the combined head: this story's own round-1 reviewer, the fix loop until `MOVE ON`, verifier, blind auditor, `ac-check.sh`; one PR for the batch. The builder never pushes; nothing is posted unasked.

## Done bar

- CI green on the batch PR (its "Go quality gates" and "API compatibility" checks), read fresh with `gh pr checks`.
- Delivery gate: the batch finisher appends this entry to `delivery/stories.json` (after main's entries, as text, with the batch PR's number) and, after the merge and main's push CI, runs `python3 scripts/check-story-shippable.py 1k5ntztyumn` (`delivery/README.md`):

```json
  "1k5ntztyumn": {
    "name": "Bug: installer's \"Leorna is installed\" page shows raw phase words and clears the typed domain on an error",
    "prs": {
      "LeornaAI/leorna-control-plane": [<batch-4 PR number>]
    }
  }
```

- Closing comment draft (`clickup-evidence.md`; posted only when Justin says "post", after the merge; the finisher fills the `<…>` facts):

```
✅ Merged and done — Bug: installer's "Leorna is installed" page shows raw phase words and clears the typed domain on an error (1k5ntztyumn)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): on the installed page, the custom domain's status is said in words ("Not active yet — Create this CNAME, then check DNS and TLS."), a refused domain stays in the field with the reason as one sentence under it, and MongoDB and ClickHouse are listed with the other resources.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| A refused domain stays in the field, as text, and nothing changes in the cloud | TestInstalledPageKeepsTypedDomainAfterError + ac1-typed-domain-kept.png | ✅ |
| The reason is one plain sentence right under the field | TestInstalledPageShowsErrorSentenceAtField + ac2-sentence-under-field.png | ✅ |
| Every domain state is said in words, never the internal word | TestInstalledPageStatusInWords + ac3-status-in-words.png | ✅ |
| The page lists six resources, MongoDB and ClickHouse included | TestInstalledPageListsMongoDBAndClickHouse + ac4-six-resources.png | ✅ |
- In Chrome on the real page with a simulated cloud: the hunt's three wrong domains typed and corrected (TestInstalledPageWrongDomainInChrome).
- Gates on <sha7>: make check ✅ · lint 0 ✅ · audit ✅ (gates-<sha7>.png)
- CI on the PR: <checks> — <Actions run URL>

NOT VERIFIED
- A try on a real installed project (it needs a Scaleway sign-in): <Justin's click during the batch check, or "not run">.
```

## Overlap with the six sibling stories and with `b348ebc`

Three sibling plans were saved and read when this one was finished (`1k5ntztyumu`, `1k5ntztyumy`, `1k5ntztyumc`; checked 2026-12-14 19:56 UTC); the lines about `1k5ntztyunx`, `1k5ntztyumj` and `1k5ntztyumg` are read from the code and their cards, and the combine agent checks them against those plans' touched-file lists.

- **`b348ebc` (batch 3):** no shared file. Batch 3 changed `internal/web` product code and the root `README.md`; this story's only `internal/web` files are the custom-domain test files, which batch 3 did not touch (`git diff --stat 4bf878b b348ebc -- 'internal/web/custom_domain*'` is empty).
- **`internal/launcher/ui_installer.go` is the shared file** (one Go file holds all five installer page templates). This story's blocks, by `b348ebc` line: the `InstallerDashboardData` struct (40-46, two fields appended after `DeleteError`) and, inside `installerDashboardTemplate` (640-797) only: the `.domain-card .domain-status` rule at the end of line 695, lines 721-722 (status line and Add-domain form), and two tile lines inserted between 730 and 731. It does not touch the welcome (58-135), provider (137-278), project picker (280-413) or progress (415-638) templates, nor the `render…` functions (799-828).
  - `1k5ntztyumu` ("Coming soon" overlap; plan read) works only inside `installerProvidersTemplate` (lines 174, 185-186, 220-239). Its plan notes that the class `.pill` has its own rule on the installed page (line 679): this story adds two tiles that use that rule and does not edit it. Nothing shared.
  - `1k5ntztyumy` (Scaleway project at a glance; plan read) works in `InstallerSelectData`, `installerSelectTemplate`, `server.go`, `selector.go`, one line of `cmd/launcher/main.go` and two lines of `ui_installer_test.go`; its plan says of this story "Nothing shared". Its new rule that a test posting to `/install/select` must offer the project first, and that a browser script must choose a project before Install, does not reach this story: its tests open `/installed` directly and never use the picker. Its new files are named `installed_projects*.go`; this story's are `domain_words*.go` and `installed_page_*_test.go`: no name in common.
  - `1k5ntztyunx` (second window's Install) → welcome/picker script and `server.go`; `1k5ntztyumg` (progress page stop and retry) → progress template, `InstallerProgressData`, `installer_bridge.go`, `events.go`, `server.go`; `1k5ntztyumj` (rerun after an interrupted install) → `cmd/launcher/main.go`, `internal/installer/scaleway/detect.go`, `resume.go`. None of those is this story's block.
  - **The one place to watch:** `InstallerProgressData` (33-37) sits three lines above `InstallerDashboardData`. If `1k5ntztyumg` adds a field there, the two hunks are close but not touching (this story's hunk starts after line 45), so git still merges them; if a sibling adds a field to `InstallerDashboardData` itself, keep both fields.
  - If `1k5ntztyumg` or `1k5ntztyumj` sends the admin to the installed page with a message (through the unused `DeleteError` field or a new banner), it belongs above the hero box; this story's lines are inside `<section id="company-domain">` and the `.grid`. Keep both.
- **`internal/launcher/custom_domain.go`** (`handleDomain`, `renderDomainDashboard`): only this story should need it. `server.go` is not touched (`renderDashboardPage` keeps calling `renderDomainDashboard` with the same arguments).
- **`1k5ntztyumc` (README; plan read):** no file in common. As its plan asks, this story's doc note goes into `internal/installer/README.md` and it leaves the root `README.md`, `cmd/launcher/README.md` and `docs/` alone. Its tests read these words from the installed page: "Leorna is installed", "Company domain for leorna-client", "Open setup wizard", "Open admin", "Delete this Leorna instance", "Delete instance", "Type delete to confirm": this story keeps every one unchanged. Its new `docs/install.md` ("Come back to it later") lists what the installed page shows; at the combine, one clause can be added there ("…and the six things the install created"), not required. Its "Other things found" lists the missing MongoDB and ClickHouse tiles: fixed here (criterion 4).
- **`delivery/stories.json`:** not touched by any builder; the finisher appends all seven entries.
- **Tests:** new test files only, plus the two custom-domain acceptance files in `internal/web`. New helper names in package `launcher`: `installedPage`, `installedStatusLine`, `domainPhaseWords`, `domainSentence`; in package `web`: `wrongCompanyDomains`. A sibling that adds the same name in the same package breaks the build of the combined branch with no text conflict: the combine agent runs `go vet ./internal/launcher/ ./internal/web/` after each merge.
- **Suggested combine order** (the same as `1k5ntztyumy`'s plan, with `1k5ntztyumc` last as its plan asks): `1k5ntztyumu`, **`1k5ntztyumn`**, `1k5ntztyumy`, `1k5ntztyunx`, `1k5ntztyumj`, `1k5ntztyumg`, `1k5ntztyumc`. This story has a page of its own, so it goes in early; any conflict then shows up while merging one of the three install-run stories, with the rule: keep their code, keep this story's named blocks. After the last merge the combine agent runs this story's five tests by exact name (`TestInstalledPageKeepsTypedDomainAfterError`, `TestInstalledPageShowsErrorSentenceAtField`, `TestInstalledPageStatusInWords`, `TestInstalledPageListsMongoDBAndClickHouse`, and `TestInstalledPageWrongDomainInChrome` with `LEORNA_TEST_CHROME_BIN` set) and `1k5ntztyumc`'s six.

## Skills

- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`; `ux-frontend-workbench` (wording and the place of the error line), `frontend-testing-workflow` (the Chrome check), `security-best-practices` (typed text shown back on the page: escaping, the page's CSP), `mutation-testing-discipline` (Task 5, under the memory cap). Before starting: `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md`.
- Reviewers: `requesting-code-review`, `code-review-practice`; fixers: `receiving-code-review`; finisher: `git-commit-rules`.
- None of the skills this build needs has a "Mandatory Validation and Agent Defect Loop". The ones that have it are not needed here: `api-contract-drift-guard` (no API or OpenAPI change), `backend-data-migrations` (no migration), `frontend-accessibility-audit` and `frontend-ui-repair` (the three accessibility points — `aria-invalid`, `aria-describedby`, focus — are pinned by the tests above). `multi-tenant-auth-management` is not needed either: no sign-in, session or tenant code changes, and the Add-domain route keeps its Origin, Host and CSRF checks untouched (`custom_domain.go:58`, `:82`).

## Risks

- **Wording is taste.** The nine status words and the tile subtitles are Justin's to change; each is one string in `domain_words.go` or the template, pinned by one test line.
- **A failed Add hides the state line for that one page.** The reason replaces it under the field; a reload, or any other button, shows the state again. Chosen so the page never shows two lines saying the same thing.
- **The tiles are fixed text.** They say "Ready" for MongoDB and ClickHouse whenever the page shows, like the four before them; the page shows only when a deployed Leorna container is found, and the container is deployed after both databases. A project whose databases were deleted by hand would still read "Ready" (Q3, option C is the real fix).
- **`:has()` in CSS** (the grey "Working…" line) needs Chrome or Edge 105 or newer; on an older browser the line just stays red for the second the request takes.
- **Eleven small edits to existing `internal/web` tests.** They are expectations of this very line; the prototype run showed them red with the new page and green after the edit. One (`ready_to_activate`) would have gone quietly useless and is reworded on purpose.
- **Shared file at combine** (`ui_installer.go`), see Overlap.

## Other things found (not in this story)

1. P3 — `internal/launcher/custom_domain.go:107`, `:116-123`: three refusals answer with a bare text page instead of the installed page ("A domain operation is running; retry shortly", "Installation selection changed; reload the dashboard", "Register both Google callback URLs and acknowledge before activating"); the admin has to press Back.
2. P3 — `internal/launcher/ui_installer.go:729-732`: every tile on the installed page is fixed text ("Ready", "DB-DEV-S · SBS 10 GB"), not read from Scaleway; the size is a second copy of the installer's default.
3. P3 — `internal/launcher/ui_installer.go:45` with `custom_domain.go:161`: `DeleteError` is passed to the page model but the template never prints it, and both callers pass "" (`server.go:320`, `:446`). Dead field.
4. P3 — the tile icons are emoji; where no emoji font is installed they show as empty boxes (every headless Linux capture: the hunt's `013-installer-installed.png`, this plan's prototype pictures). On Windows they render.
5. P3 — `internal/web/custom_domain_acceptance_helpers_test.go:289` reads `LEORNA_TEST_CHROME` while every other Chrome test reads `LEORNA_TEST_CHROME_BIN`; and its `capture()` writes JPEG bytes into `.png` files (already logged as 86bccndx6 V2-2/A3-1).
6. P3 — `internal/installer/scaleway/domain.go:582`: after "Generated domain restored" the phase is `dns_required` even when the domain's binding is ready (already logged as 86bccndx6 R5-3); with this story the page says "Not active yet", which is true there.
7. Note — the card's `"dns_required —"` with nothing after it came from the hunt's own stand-in cloud (its domain manager returned no message); the real manager always sets one. The page now handles both.

## Skill lessons

- `leorna` (references/evidence-capture.md, the chromedp notes): two more traps when a chromedp journey submits a form that reloads the page. `chromedp.SetValue(sel, "")` fails with "could not set value on node": clear the field with `chromedp.Evaluate` instead. And a `chromedp.Poll` in the same `Run` as the submitting click dies with "Cannot find context with specified id (-32000)" while the page is replaced: wait in a Go loop of single `Evaluate` calls that ignores errors until a deadline (old page marked, new page loaded without the mark). Evidence: both errors, then the pass, on this plan's `TestInstalledPageWrongDomainInChrome`. enforce: none.
- `memory` (`leorna-control-plane-workflow.md`): for stories on the installer's "Leorna is installed" page, `internal/web`'s `newDomainAcceptance` fixture already serves the real installer page server with the real Scaleway domain manager on a fake Scaleway API (127.0.0.1); a chromedp test on it (`LEORNA_TEST_CHROME_BIN`) is a cloud-free click-through with pictures. The hunt's own stand-in (`cmd/huntinstaller`) was never committed. Evidence: `planner/plan-code-proof.log`, `planner/prototype-shots/`. enforce: none.

## Planner receipts (`evidence/1k5ntztyumn/planner/`)

- `red-base-b348ebc.log`: the four AC tests alone on an export of `b348ebc`: 4 × `--- FAIL`, no build error.
- `plan-code-proof.log` (script `prove-plan.py.txt`): this plan's own code blocks, pulled out of the file by a script and applied to a fresh export of `b348ebc`, give a tree byte-identical to the prototype; on it the four AC tests and `TestInstalledPageWrongDomainInChrome` (Chrome for Testing) `PASS`, and `internal/launcher`, `cmd/launcher`, `internal/installer/...` and `internal/web` are all `ok`.
- `mutants-proto.log`, `mutants.py.txt`: 15 deliberate breaks, 15 caught, 0 survived.
- `prototype.patch`: the whole change as one patch against `b348ebc` (the same text as the code in this plan).
- `prototype-shots/`: five pictures of the prototype page.
- Lint on the prototype: `golangci-lint run ./internal/launcher/... ./internal/web/...` → `0 issues.`; `GOOS=windows go vet ./cmd/launcher/ ./internal/launcher/` → exit 0.
- Time: planned 60–90 minutes, took about 36 (start 19:20Z).
