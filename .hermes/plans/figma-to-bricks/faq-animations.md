# faq-animations: an FAQ drawn as an animated Figma component becomes Bricks' Accordion and slides

Planner, 2026-12-14, on `main` 2737d0d5 (Build 2026-12-07.1). Quick fix: planner, then builder, no review rounds.
The builder copies this file to `docs/plans/2026-12-14-faq-animations.md`.

## Questions for Justin (⭐ = the answer the builder takes unless he says otherwise)

1. **The + turning into −.** With this fix the answer slides open and closed; the round + becomes the filled − at
   the moment of the click, without a fade between the two (Bricks' own accordion icons change the same way).
   - ⭐ A: keep it at once. The slide is the animation; nothing extra to maintain.
   - B: a follow-up job that fades the two icons into each other.
2. **How fast it slides.** His Figma prototype says: on click, Smart animate, 300 ms, ease out.
   - ⭐ A: use Figma's own time and curve (Transition 300 in the Accordion, changeable in Bricks).
   - B: leave Bricks' own 200 ms.
3. **The seven closed questions have no answer in Figma** (the closed variant holds no answer layer), so each
   pastes with the placeholder "Answer to "…": write it in Bricks.", as the plugin has always done for closed FAQs.
   - ⭐ A: keep that; he types the answers in Bricks (or draws them in Figma's open variant).
4. **Other FAQ drawings the plugin still doesn't read** (found while looking, none of them in his file): an answer
   drawn beside the icon inside a words column, and closed answers that are clipped or see-through instead of hidden.
   - ⭐ A: a follow-up job, not this fix (a prototype patch is saved:
     `evidence/faq-animations/planner/followup-other-shapes-prototype.patch.txt`).

This is a real conversion bug, not a signing or editor matter: the paste holds no Code element and no Accordion at
all, so nothing can open in the editor, in Preview or on the live page.

## Playback

Justin converted the Country Barns "Finalized Home page" and pasted it. Its FAQ ("A Few Things Worth Knowing.",
eight questions with round + / − buttons, the first open) does nothing when a question is clicked. He expects each
question to slide open and closed on the live page, its + becoming −, as in his Figma prototype.

## Root cause (proven on his debug file)

`node tools/replay.ts /home/justin/f2b-files/figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json <out>`
on the base gives **0** `accordion-nested` elements: the FAQ pastes as plain Blocks
(`evidence/faq-animations/planner/his-file-replay-base.txt`, `his-file-live-base.txt`: "Bricks Accordion on the
page: false", a click changes nothing). Two checks in `accordionOf` each refuse his drawing; either alone is enough
(with only the first fixed the replay still holds 0 accordions):

1. **A wrapper around the closed question row.** `src/core/understand/accordion.ts`, in `accordionOf`:
   `found.push(it.kind === "frame" && flow.length && questionRow(flow[0]) ? flow[0] : null)` then
   `if (found.some((r) => r === null)) return null;`. His closed items are `FAQ Item > Question Row > Question Row >
   [words, icon]`: the item's first layer is a box holding only the real row, so `questionRow`
   (`src/core/normalise/faq-shape.ts`, which needs two layers, the last a small icon) fails. `faqList` in the same
   file has the same test.
2. **A plus of two bars against a minus of one.** `accordion.ts`:
   `if (open.some((i) => accordionPairs(template, rows[i]).unpaired > 0)) return null;`. His icon is a 36 px frame
   holding rectangles: two bars closed, one bar open. A frame of only rectangles is kind `frame`, not a picture
   (`src/core/normalise/normalise.ts` `vectorOnly` needs a vector child), so `pairLayers` leaves one bar unpaired.

Two smaller things follow once it is an Accordion: (3) the plugin writes no `transition`, so it would slide at
Bricks' 200 ms with Bricks' curve and ignore his 300 ms ease-out click; (4) `accordionItems` takes the space between
question and answer from each item's own gap, and his closed variant has gap 0 (the open one 14), so an opened item's
answer would sit tight under its question.

## The general rule

An FAQ is still recognised by structure only (no layer names, sizes, colours or words from his file):

- **R1 (wrapper).** An item's question row may sit inside boxes that only hold it: one flowing layer, the same box to
  the pixel, nothing of their own (no fill, stroke, effect, link, click, hover, motion, hidden layer, clip scroll), at
  most four deep. The Accordion's title is the row itself.
- **R2 (icon as one drawing).** When the closed and open rows pair except inside their small icon boxes (at most
  64 px, `smallIcon`), each icon box is one drawing: the closed one hides while its item is open and a copy of the open
  one shows, the way two differing vector icons already swap. Tried only when today's pairing leaves layers unpaired.
- **R3 (the design's own time).** When an item (or its row) switches variant on a click with a Figma transition that
  takes time, the Accordion's Transition is that time in ms, its curve goes on the content wrappers, and visitors who
  ask for reduced motion get no slide (the importer's page-faq-slide approach, `src/core/site/slide.ts`
  `listSlideClass`). No such click: nothing written, Bricks' own time, as today.
- **R4 (gap).** A closed item that draws no answer takes the open item's question-to-answer gap.

Variations covered: any width; groups or frames; one to four wrappers; icons whose bars are placed or flow (a
flowing icon box shows as `flex`, a placed one as `block`); any click time and curve; no prototype at all. Falls back
safely: a wrapper that paints or holds a second layer, or rows that still don't pair, stay Blocks as today.

## Acceptance criteria (proposed)

- AC1 (proposed): Given an FAQ whose closed question rows each sit in a box that only holds them, when it is
  converted, then it is one Bricks Accordion (Nestable) whose items hold a title (the row itself: question and icon)
  and a content wrapper, the drawn-open item open at load. Test, in `test/unit/faq-animated.test.ts`:
  `AC1 a closed question row inside a box that only holds it still makes Bricks' Accordion`
- AC2 (proposed): Given an FAQ whose icon is a box of two bars closed and one bar open, when it is converted, then
  it is an Accordion and each title holds both icons, the plus hidden and the filled minus shown only while its item
  is open (`.trigger-<hash>.brx-open`), `flex` for an icon box whose bar flows. Test, same file:
  `AC2 a plus of two bars and a minus of one: the whole icon swaps while its item is open`
- AC3 (proposed): Given an FAQ whose items switch variant on a click in 0.3 s ease-out, when it is converted, then the
  Accordion's Transition is `300`, its content wrappers carry `transition-timing-function: ease-out`, reduced motion
  gets `transition-duration: 0s !important`; another time and curve follow; with no click nothing is written. Test:
  `AC3 the Accordion slides in the design's own click time and curve, and stands still for reduced motion`
- AC4 (live): Justin converts "Finalized Home page" in Figma with this build, pastes it on his site, and at 1920,
  1440, 768 and 390 each question slides open and closed on the live page, its + becoming a filled −, the first
  question open at load; the rest of the page looks as before.

Two supporting tests in the same file (not criteria): `a closed item's answer sits as far under its question as the
open item's` (R4; red on base) and `FAQ drawings the plugin already read convert byte for byte as before` (seven
existing fixture pastes pinned by sha256, recorded on base 2737d0d5; green on base and after).

Proof already run by the planner (`evidence/faq-animations/planner/`): `red-base-2737d0d5.txt` (the three AC tests
and the gap test fail on a clean export of the base, the pins test passes) and `green-prototype.txt` (all five pass
with the patch).

## How it meets "built like a Bricks pro"

Bricks' own Accordion (Nestable) instead of dead Blocks; the slide's time in the Accordion's Transition box (a
setting); only the curve and reduced motion in Custom CSS, on the Accordion itself (Bricks has no control for
either); no Code element, so nothing to sign.

## Tasks for the builder (in order)

Everything needed is in `~/.hermes/plans/figma-to-bricks/evidence/faq-animations/planner/handover/`:
`prototype-src.patch.txt` (the whole source change, 12 files under `src/`, made against 2737d0d5),
`faq-animated.fixture.ts.txt`, `faq-animated.test.ts.txt`, `faq-animated-pins.json`.

1. In the worktree: copy this plan to `docs/plans/2026-12-14-faq-animations.md`; run `npm run corpus` once and keep
   its output as the before.
2. Tests first. Copy the fixture to `test/fixtures/faq-animated.ts`, the test to `test/unit/faq-animated.test.ts`,
   the pins to `test/fixtures/faq-animated-pins.json`. Run `node --test test/unit/faq-animated.test.ts`: expect 4
   failing, 1 passing (the pins). Commit.
3. The fix. `patch -p1 < …/handover/prototype-src.patch.txt` from the worktree root (if a hunk is refused, apply it by
   hand: the patch is short and commented). What it holds:
   - `normalise/faq-shape.ts`: `rowIn` (R1), used by `faqList`;
   - `understand/accordion.ts`: `rowIn` in `accordionOf`; the title found by `bySrc` under a wrapper; `whole` icons in
     `planAccordions` (R2); `slideOf` (R3); the open item's gap (R4);
   - `understand/accordion-pairs.ts`: two passes, the second treating small icon boxes as one drawing, only when
     the first leaves layers unpaired;
   - `normalise/links.ts` `pressOf`, `normalise/normalise.ts`, `normalise/scene.ts` (`press?`), `understand/ir.ts`
     (`slide?` on the list part), `understand/node.ts`: Figma's click timing carried forward, never re-read later;
   - `style/accordion.ts` (new) `slideStyle`, merged in `style/style.ts`; `style/states.ts`: an `only` copy whose
     layers flow shows as `flex`; `emit/elements.ts`: `transition` beside `expandItem`.
   Run the test file again: 5 passing. Run `npm run typecheck`. Commit.
4. `npm run check`. Compare every failing test name with the base's by name (run the same on `main` first if unsure).
   The planner's full unit run on the patched scratch tree (`unit-suite-prototype.txt`: 4,323 tests, 8 failing) is
   only half checked: three of the eight names fail on a clean export of the base too
   (`unit-suite-base-check.txt`); the other five (three offline-tally tests, one "read through its look classes …
   every fixture and corpus file" test, one Chrome end-of-run test) were NOT run on the base by the planner, so
   treat them as unknown until your own base run names them. A name that fails only with the patch is yours to fix.
5. `npm run corpus`: no width worse than the before. The planner's replays of five real files (hydraulics, GRO,
   debug-page-1, brainstorm, the Services page) are byte for byte the base's (`bytes-five-files.txt`).
6. His file, as the receipt (repo untouched, output outside it):
   `node tools/replay.ts /home/justin/f2b-files/figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json <out>`
   then count `"accordion-nested"` in `<out>/bricks.json`: 1 (base 0), its settings `transition: "300"`,
   `expandItem: "0"`. Optional, if Chrome is at hand: `planner/scripts/probe-live.ts <worktree> <out>/bricks.json
   <prefix>` prints the answer's height growing over about 300 ms.
7. Notes: a HANDOFF section "faq-animations" (the four rules, questions 1–4 with their ⭐ answers as not yet
   confirmed, the live check below, the follow-ups) and the ledger. Don't bump `BUILD`; don't edit CLAUDE.md.

## How every other paste stays byte for byte

- `rowIn` returns the first layer itself whenever `questionRow` already accepts it, so every FAQ read today takes the
  same path; it only adds drawings that were refused.
- `accordionPairs` returns its first pass unchanged whenever that pass pairs everything; the second pass is reached
  only by lists that were refused before.
- `press`, `slide`, `transition` and the slide CSS are written only when an item carries a timed click-to-variant
  reaction; FAQs without one (every corpus file's) get nothing new.
- The gap rule changes a closed item only when it draws no answer of its own and its own gap differs from the open
  item's.
- Measured: the five real files replay byte for byte; in his file the 558 elements outside the FAQ list are equal
  and one class (the wrapper row's) leaves (`his-file-prototype-structure.txt`).

## Follow-ups (not this job)

- In the second pairing pass every small icon box pair is swapped, also a pair that draws the same (a harmless
  duplicate copy); swap only where the two differ.
- A fade between the two icons (question 1 B).
- The other unrecognised FAQ drawings (question 4).
- A browser test of the slide on Bricks' own script (`test/browser/render-site-accordion.test.ts` is the model); the
  planner's `probe-live.ts` did it by hand: 0 → 39 px over about 300 ms, `ease-out`, on his file with the patch.

## Paste check owed (AC4, live)

In Figma, run the plugin on "Finalized Home page" → Convert → paste on the site → Save → open the page in a private
window. At 1920, 1440, 768 and 390: the first question is open; click another: it slides open in about a third of a
second, its + becomes a filled −, and a click on it closes it again. Nothing to sign.
