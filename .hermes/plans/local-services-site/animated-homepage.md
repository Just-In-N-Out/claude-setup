# Animated homepage for the local services site

Pipeline: Full. Written 2026-12-24 by the planner. The plan assumes the starred answers below, so "go" is enough.

## Questions for Justin

**Q1. What is the business called?**
- A. Use "Gobetween" as a stand-in for now ★
- B. I have a name (type it)
- C. No name yet, just write "Local Services"

**Q2. As the middleman, what do you do with a job?**
- A. Local pros send a price, the customer picks ★
- B. We pick one pro for them
- C. Pros send prices, and customers pay through us

**Q3. What should the buttons do for now?**
- A. Open a short form marked "preview, nothing is sent" ★
- B. Email each request to me (needs an email service)
- C. Real accounts and matching (a much bigger job)

**Q4. Which look?**
- A. White and navy with safety yellow ★
- B. White and navy with green
- C. Dark background

Pictures of the starred look, from a throwaway prototype:
- `/home/justin/.hermes/plans/local-services-site/evidence/animated-homepage/planner/pictures/look-wide.png`
- `/home/justin/.hermes/plans/local-services-site/evidence/animated-homepage/planner/pictures/look-phone.png`

What another answer changes:

| Answer | Change |
| --- | --- |
| Q1 B or C | One line in `src/site.js`. Proven: the tests still passed with another name. |
| Q2 B | New words and picture for steps 2 to 4 (wording under "Copy"), and the `STEPS` list in the test file. |
| Q2 C | One sentence added to step 4. Only if he really will take payments. |
| Q3 B or C | A new plan. B needs an address and a sending service, C needs a database and logins. |
| Q4 B | The yellow colour setting becomes `#37C871`. |
| Q4 C | All colour settings change, and every pair is checked for contrast again. |

"Gobetween" is a placeholder. One web search found no local-services company using it, but nobody has checked trademarks or web addresses.

## What was asked

Build a new homepage from scratch for a business that connects people who need a service (plumbers, electricians, cleaners and so on) with people who sell it. The business is the middleman, and the page has to make that obvious. It should feel dynamic and animated, and look very clean. Find a skill document online for this kind of animation and use it.

**Not included:** accounts, real matching, payments, sending email, other pages, hosting, publishing. Nothing is pushed or deployed.

## Acceptance criteria

Justin gave none, so all are proposed. "Go" approves them. "Wide" is 1440 × 800 and "phone" is 390 × 844.

- AC1 (proposed): On a wide screen and on a phone, the first screen shows, without scrolling, the headline, the sentence saying we are the middleman, the "Post a job" and "Sell your service" buttons, and the whole you, us, pro picture. Test: `AC1 first screen says what we do and offers both ways in`
- AC2 (proposed): On load, on both sizes, the line draws itself, then a job card travels from you, through us, to the pro, in that order and in under 5 seconds, while the headline is readable from the start. Test: `AC2 on load the line draws and the job travels through us to the pro`
- AC3 (proposed): Picking any of the six services in the first screen changes the line to that trade's own look, changes the job and the pro's label, and replays the trip; after several quick picks only the last one plays to the end. Test: `AC3 picking a service swaps the line and replays, and the last pick wins`
- AC4 (proposed): In "How it works", on a wide screen and on a phone, the picture follows the scroll through four steps in order, with the matching step's heading on screen, and rewinds when scrolling back up. Test: `AC4 the four steps play in order as you scroll and rewind as you scroll back`
- AC5 (proposed): The page lists twelve services, and choosing any one of them opens the form with that service already selected. Test: `AC5 twelve services, and choosing one opens the form with it selected`
- AC6 (proposed): People who sell a service have their own section, and "Sell your service" there and in the first screen opens the form worded for sellers. Test: `AC6 people who sell a service get their own section and their own form`
- AC7 (proposed): For both customers and sellers, the form shows a message beside each missing or wrong answer and goes to the first one; a complete form says plainly that it is a preview and nothing was sent, and nothing typed is sent or saved. Test: `AC7 the form catches mistakes, then says plainly that nothing was sent`
- AC8 (proposed): For a visitor whose device asks for less motion, nothing in the first-screen picture or the steps picture moves, and all of it is shown complete. Test: `AC8 with reduced motion nothing moves and everything is shown`
- AC9 (proposed): Every control can be reached and seen with the keyboard alone, and an automatic accessibility scan (WCAG 2.2 AA rules) finds no problems on a wide screen or a phone. Test: `AC9 the page works by keyboard and passes the accessibility scan`
- AC10 (proposed): At widths from 320 to 1920, nothing jumps while loading or scrolling, nothing is cut off or scrolls sideways, there are no browser errors, and nothing loads from another site. Test: `AC10 nothing jumps, overflows, errors or loads from another site`
- AC11 (proposed): With JavaScript turned off, all the main text, the four steps and the twelve services can still be read, and the form says it needs JavaScript. Test: `AC11 with JavaScript off every word is still there to read`
- AC12 (proposed) (live): Justin opens the page on his own computer and says it looks clean and the motion feels right. Check: `AC12 Justin looks at the page`

For the last one, in the Ubuntu window: `cd /home/justin/local-services-site && npm run dev`, then open http://localhost:5173 in Chrome.

## Look and motion

### The idea

One line joins the person with the job to the person who does it, and it always runs through us. The line is made of the trade's own material: copper pipe for a plumber, red cable for an electrician, a garden hose for a gardener, packing tape for a mover. That line is the one bold thing on the page. Everything around it stays plain white, with big type and lots of space.

### Colour

Define these once in `src/style.css`. Drawings in the page use the same settings through CSS classes, not typed-in colours, so a colour answer stays a small change.

| Name | Value | Used for |
| --- | --- | --- |
| `--paper` | `#FFFFFF` | background |
| `--mist` | `#F3F5F9` | "How it works" background, form switch |
| `--ink` | `#1B2340` | text, outlines, the sellers' section |
| `--soft` | `#525C78` | secondary text (6.1:1 or better) |
| `--line` | `#DCE1EA` | dividers, the dotted path |
| `--vis` | `#FFD400` | main buttons and us (navy on it is 10.8:1) |
| `--bad` | `#B3261E` | form errors |

Field borders are `#7C869E` (3.6:1). The trades' line colours live in `src/services.js`.

### Type

One family, Archivo, served from the site itself through `@fontsource-variable/archivo` (`wdth.css`). Headings are 700 weight at 112% width, like lettering on a work van. Body is normal width, 18 px, line height 1.55. Headline size is `clamp(2.2rem, 4.7vw, 4.35rem)`: any bigger pushes the picture off a laptop's first screen.

### Page order

```
[mark] Gobetween              How it works  Services  Sell your service  [Post a job]

Your job on one end.                    Gobetween is the middleman. Tell us...
Someone who does it on the other.       [Post a job] [Sell your service]
Pick a service and watch it connect
(Plumber)(Electrician)(Cleaner)(Painter)(Gardener)(Mover)
[house]=======\                             /=======[van]
  You          \========( us )=============/        Plumber
--------------------------------------------------------------
How it works    steps 1 to 4 on the left | picture stays put on the right
What do you need done?    twelve services, two columns of large names
Sell a service?           navy section, one yellow line
Start here                the form
Footer
```

Everything is left-aligned. Below 900 px the columns stack, the header links hide, the first-screen picture uses its own smaller drawing, and the steps picture sits under the header while the steps scroll beneath it.

### Copy

- **Headline:** Your job on one end. Someone who does it on the other.
- **Lead:** Gobetween is the middleman. Tell us what needs doing, and we connect you with local people who sell that service.
- **Under the picture:** You need a plumber. Your job goes to Gobetween, and we take it to local plumbers. (Changes with the pick; read out by screen readers.)
- **1. You tell us the job:** Say what needs doing and where.
- **2. We take it to the right people:** We pass your job to local people who sell that service, so you don't have to call around.
- **3. They send you a price:** Anyone who wants the job sends a price through us, so you can compare them in one place.
- **4. You pick, and we connect you:** Choose who you want. We put the two of you in touch and the work gets done.
- **Services heading:** What do you need done?
- **Sellers:** Sell a service? Let the jobs come to you. / Tell us what you do and where you work. When someone nearby needs it, we bring you the job. / You choose which jobs to price. If the customer picks you, we connect you both.
- **Form heading:** Start here. The switch reads "I need something done" and "I sell a service".
- **Form labels, customer:** What do you need? / Where is the job? / Your email / button "Post a job"
- **Form labels, seller:** What do you sell? / Where do you work? / Your email / button "Sell your service"
- **Form errors:** Choose a service from the list. / Enter a town or city. / Enter an email address like name@example.com.
- **Form note:** This is a preview. Nothing you type is sent or saved.
- **After sending:** Preview only: nothing was sent. When the site is live, Gobetween would take your job to gardeners in Leeds. [Change my answers]
- **Footer:** The middleman between people who need something done and people who do it.

Services, in order: Plumber, Electrician, Cleaner, Painter, Gardener, Mover, Locksmith, Handyman, Roofer, Carpenter, Appliance repair, Pest control.

**No invented proof.** No star ratings, customer counts, reviews, "vetted" or "guaranteed". The business has none of that yet.

For answer Q2 B, steps 2 to 4 become: "We find the right person" / "We check they can do it" / "We connect you". For Q2 C, add to step 4: "You pay through us."

### What moves

| What | When | How | Why |
| --- | --- | --- | --- |
| Line draws from you to the pro | page load, each pick | 1.2 s, `power3.inOut` | shows the connection |
| Job card travels, pausing at us | from 0.7 s | two trips of 0.85 s, `power2.inOut` | shows we are in the middle |
| Our circle swells, van nudges | as the card arrives | 1.08 scale or 7 px, under 0.3 s | confirms the hand-over |
| Steps picture | scrolling | tied to the scroll, 0.4 s catch-up | explains the four steps |
| Trade's line grows beside its name | hover | 250 ms, `cubic-bezier(.23,1,.32,1)` | hints it can be chosen |
| Yellow line in the sellers' section | first time on screen | 1.4 s, once | leads into the section |
| Buttons | press | 0.97 scale, 160 ms | feedback |

The whole load sequence lasts about 3 seconds and then stops. Nothing loops.

**What does not move:** the headline, paragraphs and section headings (no fade-up on every section), the header, the form fields, and anything reached with the keyboard.

**Less motion:** pictures show their finished state, the steps become a plain list, and hover and press effects are instant.

## Approach

- **Plain HTML, CSS and JavaScript, built with Vite 8.4.6.** It's one page with no accounts, so a framework would only add weight. The text is in the HTML, so it can be read before or without JavaScript. If the marketplace later needs logins, the design, copy and drawings carry over.
- **GSAP 3.15.1** with ScrollTrigger and MotionPath for the two pictures. CSS handles buttons and hover. GSAP's licence allows any website, commercial included, at no charge; it only bars building a no-code animation tool that competes with Webflow.
- **The steps picture stays put with CSS `position: sticky`,** not GSAP pinning. One method covers wide and phone, works without JavaScript and can't make the page jump.
- **The line is a mask that opens over stacked strokes,** so a dashed or striped material still draws smoothly.
- **Playwright 1.65.0, pinned.** The browser it needs is already on this machine (another project uses it). Axe 4.14.1 does the accessibility scan.
- **No Tailwind, React, smooth-scroll library or video.** None is needed here.

The scripts total 57 KB zipped in the prototype.

### Skills found online

Both repos were cloned to scratch and checked. Every file was listed, all text was searched for commands, hidden characters and tool permissions, and the ten skills below marked for install were the focus of the reading.

| | greensock/gsap-skills | emilkowalski/skills |
| --- | --- | --- |
| Commit | `aed9cfd3277740755f6bfc1155c7aa645403b760` | `82d613b20ae1ef6e8c1951232d8f8edabf784f95` |
| Safe? | Yes | Yes |
| Contents | 8 skills, all Markdown. Demo code sits outside `skills/` and isn't copied. | 23 skills, all Markdown |
| Scripts or hooks | None in the skills | None |
| Licence | MIT | MIT |
| Install | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance` | `emil-design-eng`, `animate`, `choreograph`, `animation-performance`, `review-animations` |
| Use for | writing the GSAP code | deciding what moves, how fast and what stays still |
| Left out | React, other frameworks, utilities | `improve-animations` (audits existing apps), `animation-vocabulary` (a glossary), and Swift, Expo and others that don't apply |

How the builder and reviewers use them:

- They go in `/home/justin/local-services-site/.claude/skills/` only, copied from the pinned commits by `install-skills.sh`. Don't use `npx skills add`: it runs another downloaded program and isn't pinned to what was read.
- Open them with Read at that path. An agent started elsewhere may not list them, and `review-animations` is marked so agents can't start it themselves.
- When they disagree, this plan wins, then Emil's, then GSAP's. Example: GSAP's says to add `will-change` to anything that moves; Emil's says only once a shift is seen. Follow Emil's.
- The horizontal-scroll sample in `gsap-scrolltrigger` has a typo (`Max.max`) and no `scrub`. This page doesn't use it.

## What the prototype proved

A throwaway version was built in scratch to test the risky parts. Files: `/home/justin/.hermes/plans/local-services-site/evidence/animated-homepage/planner/` (called `<planner>` below).

- All eleven tests pass on it, and all eleven fail on the blank base commit (`logs/prototype-head.log`, `logs/prototype-blank-base.log`).
- Eleven deliberate breaks, one per test, are each caught. Two got through at first, so the tests for quick re-picks and cut-off text were made stricter. The logs for the other nine are from before that change, which didn't touch their tests (`logs/break-ac<n>.log`).
- Four problems turned up and are designed out:
  1. The phone picture fell below the first screen, so it has its own smaller drawing.
  2. Steps on a phone changed too late, so the trigger line is at 78% of the screen there and 50% on a wide screen.
  3. A second Vite server in the same folder is refused, so tests build into their own folder and pass `--bypass-lock`. Justin can keep the page open during a test run.
  4. Playwright marks failures with a sign `ac-check.sh` can't read, so the project has its own reporter that prints `ok` and `not ok` lines.

## Tasks

`<site>` is `/home/justin/local-services-site`. `<evidence>` is `/home/justin/.hermes/plans/local-services-site/evidence/animated-homepage`.

### Task 0. Create the repo and base commit (a setup agent, before the builder)

```bash
mkdir -p <empty scratch folder>
bash <planner>/setup-base.sh /home/justin/local-services-site <empty scratch folder>
git -C /home/justin/local-services-site checkout -b feat/animated-homepage
```

- Makes one commit on `main`: a blank page, the pinned tools, the test reporter, the business name and the ten skills. It was run in scratch and worked.
- Expected last line: `base commit <sha> by Justin <issajustin04@gmail.com>`. Record that sha: it is the base for every later check.
- The script stops if `<site>` isn't empty. If so, report what is there and don't delete it.
- All later work happens in `<site>` on `feat/animated-homepage`, one writing agent at a time. No worktree is needed.

### Task 1. Tests first

1. Copy `<planner>/prototype/tests/home.spec.js` and `helpers.js` into `<site>/tests/`. They are the agreed proof of each criterion, so don't loosen one to make it pass.
2. Run them. All eleven must fail on the blank page.
3. Commit: `test: describe the homepage`.

### Tasks 2 to 7. Build

Use `<planner>/prototype/` as a working reference for the mechanics. Rewrite it cleanly: no crammed one-line CSS, clear names, short comments. One commit per task, and run the tests named after each.

2. **Page, type and colour.** `index.html`, `src/style.css`. All copy in the HTML, sections in order, both sizes. Then the tests for JavaScript off and for the first screen.
3. **First-screen picture.** `src/services.js`, `src/scene.js`, `src/main.js`. Every new pick stops the running animation before starting. Then the load and pick tests.
4. **How it works.** `src/story.js`. Then the four-steps test.
5. **Services and sellers.** Material samples beside each name, the yellow line, links that fill in the form. Then those two tests.
6. **Form.** `src/form.js`. Then the form test.
7. **Less motion, keyboard and widths.** Then the last three tests.

Improve on the prototype here:

- Move typed-in drawing colours to the colour settings.
- Price tags in step 3 are see-through while appearing, so the line shows through. Give each a solid backing, as the people already have.
- In step 4, finish the yellow line sooner, while the step's text is still at reading height.
- Keep the sentence under the picture on one line on wide screens.

### Task 8. Polish pass

1. Read `review-animations/SKILL.md` and `STANDARDS.md` and check every animation against them. Fix what applies.
2. Record the first screen and the steps at both sizes, and look at them frame by frame.
3. Compare against the "Look and motion" section and the pictures. Remove anything decorative that isn't in this plan.

### Task 9. Docs & records

- Create `<site>/README.md`: what the site is, how to run, build and test it, where the name, services and colours live, that the form is a preview, and the skills' sources, commits and licences.
- Save under `<evidence>`: test logs, one picture per criterion, review rounds, verifier and auditor reports, `follow-ups.md`.
- Finish: update this plan's status line at the bottom. The main session adds one project memory note (folder, how to run it, what is still a preview).
- No `CLAUDE.md` is created. If one appears, it stays uncommitted (already excluded by the setup script).

### Finish

The finisher rebases on local `main` and reruns the tests. Then `git -C <site> checkout main && git -C <site> merge --ff-only feat/animated-homepage`. Local only, no push. Commits use the configured identity, with no author override and no AI co-author line.

## Running the tests

```bash
cd /home/justin/local-services-site
export LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu
export TEST_PORT=4317                      # each role uses its own number
export EVIDENCE_DIR=<this role's folder>   # where pictures are saved
systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 npx playwright test
```

- One test only: add `-g "AC4 "`. Keep the space, or `AC1` also runs the tests for 10 and 11.
- The tests build the real site and drive it in real Chrome, so they count as a live run. Reviewers and verifiers also open the page and use it by hand.
- Without the library line, Chrome fails with `libnspr4.so: cannot open shared object file`. No install or sudo is needed.
- If a command dies with SIGTERM, exit 143 or 137, or "Killed", first check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. A memory kill is not a test result.
- Expect about two minutes for a full run. Stop only servers you started.
- On the base commit, copy in `tests/home.spec.js` and `tests/helpers.js` and link `node_modules`. All eleven must print `not ok`.

Breaks the verifier and auditor repeat, each against its own test:

| Test for | Break | Must fail on |
| --- | --- | --- |
| first screen | headline at `clamp(2.9rem, 7vw, 7rem)` | bottom edge |
| load | job card appears only from the middle | never seen at "you" |
| picks | don't stop the running animation | job vanishes before the pro |
| steps | play once instead of following the scroll | picture at step 2 |
| services | don't pass the chosen service on | selected option |
| sellers | always open the customer form | seller switch |
| form | save the town in the browser | storage not empty |
| less motion | ignore the device setting | frames that moved |
| keyboard | remove the focus outline | controls with no ring |
| widths | a 900 px wide block in the sellers' section | cut off at 320 |
| no JavaScript | hide the steps until a script runs | step text not visible |

## Risks

- **Taste.** Tests can't judge "clean". The pictures above and Justin's own check cover that.
- **Smoothness.** This machine's test browser has no real graphics card, so frame rate isn't tested. A real phone check is worth doing before launch.
- **Safari and Firefox aren't tested here.** Nothing exotic is used, but check both before launch.
- **Slow test machine.** The 5-second limit has about 2 seconds to spare. If it fails under heavy load, rerun on a quiet machine before changing anything.
- **Placeholder name.** Check trademarks and the web address before using any name in public.
- **No backup.** With no remote, the site exists only on this desktop until Justin asks for a private repo.

## Other things found

- Low: `ac-check.sh` doesn't recognise Playwright's failure sign (`✘`). Already noted in `ac-verification.md`; worked around here with the project's reporter.

## Status

Approved 2026-12-24. Building.

## Justin's answers

- 2026-12-24, while the plan was being written: "tell the agent to ask me questionj if needed for soemthing". Every later agent stops and returns a question when it reaches a decision that is Justin's, instead of guessing.
- 2026-12-24: "go". The plan, AC1 to AC12 and every starred answer are approved: 1A (Gobetween as a stand-in name), 2A (pros send a price, the customer picks), 3A (preview form, nothing is sent), 4A (white and navy with safety yellow).
- 2026-12-25, after the first live run (none of these changes an approved AC):
  - J1 (P3, short phones): "Wait, then play". The first-screen animation starts when the picture scrolls into view. The approved look stays the same.
  - J2 (P4, form): "Yes, if they picked it". A service the visitor chose themselves at the top is already chosen in the form after "Post a job". The default Plumber alone doesn't count.
  - J3 (look): "Different picture per trade". Each trade gets its own icon instead of the same van.
  - J4 (look): "Fill short laptops better". On short laptop screens the first picture uses the full width instead of shrinking to the left.
  - J5 (look): "Close the gap after step 4", the tall empty stretch between "How it works" and the services list, mostly on phones.
  - J6 (look): "Fix headline line break" in "Sell a service? Let the jobs come to you."
- 2026-12-25, after opening the page on his phone (209c751): "Bro lmaoo? This does not look amazing or really good wtf is this?" AC12 is not accepted. This look is dropped; a redesign is being planned in `homepage-redesign.md`. The auditor was stopped before finishing.
