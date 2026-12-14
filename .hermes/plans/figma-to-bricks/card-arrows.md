# card-arrows: a section's ‹ › arrows move its row of cards (Figma plugin)

Date 2026-12-14. Base `main` 2737d0d5 (Build 2026-12-07.1). Quick fix: planner, then builder; no review rounds.
Proven on Justin's file (`/home/justin/f2b-files/figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json`,
"Finalized Home page", 1440 wide) and on a generic fixture.

## Questions (the builder takes the ⭐ answers unless Justin says otherwise)

- **Q1. How do the cards move?** ⭐ A: › moves the cards on by one and the first card goes to the end; ‹ back (a
  loop, the layout untouched, so it works the same at 1920, 1440, tablets and phones, and every other paste stays byte
  for byte). B: make the row a sideways-scrolling strip the arrows scroll (closer to "bleeds right", but it changes the
  row's layout at every width and the phone copies: a bigger job).
- **Q2. The hover look.** ⭐ A: now, the hand and the arrow grows a little under the pointer (shrinks while pressed).
  His designer drew a real hover (`State=Hover`: filled #345d78, white chevron) but wired no hover in Figma's prototype,
  and the plugin reads hovers only from the prototype. Reading unwired `State=Hover` variants would also change 32
  instances of 4 components on this page (Nav Item, Button, Category Card, Carousel Arrow): its own job
  ("unwired-hover-variants"), needs his go. B: do that job now instead (not a 30-minute fix).
- **Q3. Script or Bricks' Slider (Nestable)?** ⭐ A: a small script in a Code element "Card arrows", as today's strip
  arrows (native-widgets Q7 A stays). It needs Regenerate code signatures once, and Bricks' editor doesn't run it. B: a
  Slider (Nestable): Bricks' own arrows replace the designer's drawn ones and the desktop row changes shape.
- **Q4. Phones and tablets.** ⭐ A: the cards stay the two-column grid they are today below 992 px and the arrows
  rotate them. B: a one-row slider on phones (follow-up).

## Playback

Justin: "these arrow animations are not working as well. It should be able to click the left and right arrows and it
should hover over them and all". On his page the "Recently Installed" section has a ‹ › pair in its heading block and a
row of five photo cards under it. Pressing an arrow does nothing and the arrows show no hover. He expects ‹ and › to
move the cards and each arrow to react to the pointer, on the live page at every width.

## Root cause (proven; not signing, not the editor)

The paste holds no script and no hover at all for this shape, so it fails on the live page too.

1. `src/core/understand/arrows.ts:62` (`planArrows`) plans a script only for a strip, and
   `src/core/understand/strips.ts:28` makes a strip only of a frame Figma scrolls sideways (`scrollsX`,
   `normalise.ts:207`). His row "Install Carousel (bleeds right)" has no overflow scrolling: it is a plain row.
2. `src/core/understand/arrows.ts:45-46` (`controlsAfter`) reads a pair only in the row right after a strip. His pair
   sits in the heading block above the row.
3. Hover: `src/core/normalise/hover.ts:46` reads a hover only from a prototype reaction; the arrow instances have none
   (the page's only reactions are 8 ON_CLICK).
4. Found on the generic fixture, not his file: `src/core/normalise/control-drawings.ts:10` splits a ‹ › pair into two
   pictures only when both buttons have a stroke; a pair drawn one outlined and one filled pastes as ONE picture, so
   there is nothing to press.

Evidence (`~/.hermes/plans/figma-to-bricks/evidence/card-arrows/planner/`): `his-file-base.txt` (615 elements, Code
elements: none), `his-file-prototype.txt` (616, one Code element "Card arrows", five classes),
`his-file-clicks.txt` in `shots/` (his page: › and ‹ move the cards at 1920, 1440, 768, 390; hover hand + grow),
`his-file-arrow-variants.txt`, `base-vs-prototype-real-files.txt`, `red-base-unit.txt`, `red-base-browser.txt`,
`green-prototype-browser.txt`.

## The general rule

Per top section of the desktop design, from structure and drawings only (never a layer name, size or colour of this
file):

- **The pair:** a flow row of exactly two alike small icon buttons (sizes within 2 px), the left drawn pointing left
  and the right pointing right (`controlShape`, as `carousel-controls.ts`), neither a link, click, Button or hover
  component nor inside one. Exactly one pair in the section. It may sit above the cards (in the heading block) or under
  them.
- **The row:** a non-wrapping row of at least 3 alike cards (boxes holding something, or photos; the narrowest at least
  0.8 of the widest), not a slider, marquee, or a strip that already has its script; the outermost such row; of several
  the nearest to the pair, a tie giving none.
- **What is written:** classes `row-arrows` (row), `row-card`, `row-controls` (pair), `row-prev`, `row-next`, and one
  Code element "Card arrows" right after the row in the column holding it (never inside the row: the layout plan counts
  a row's children). The script finds everything by class (pasted ids change), makes the two arrows buttons (role,
  tabindex, aria-label, Enter/Space), and on a press moves the first card to the end (or back) with a 350 ms slide, at
  once under reduced motion. `row-controls` holds the hover: pointer, `transform: scale(1.08)` on `:hover`, `0.96` on
  `:active`, a 0.2 s transition.
- **Pair split:** a ‹ › pair whose buttons are painted by a stroke or a visible fill splits into two pictures (was:
  stroke only).
- **Variations covered by the rule/tests:** any design width (the script changes no layout); cards that fit or run past
  the edge; the pair above or under the row; Fill/Fit/Crop photos and gradients (cards are moved whole, nothing
  redrawn); nested frames (outermost row wins); a wrapping grid, two pairs, fewer than 3 cards, linked arrows, two
  same-way arrows: no script, as before.
- **Known limits (follow-ups, not this job):** bare chevrons with no round or painted box, and a pair inside a
  full-width vector-only wrapper, stay one picture; groups instead of frames around the pair are untested; the drawn
  `State=Hover` look (Q2); a one-row phone slider (Q4); at 1440 the 5th card stays clipped by the section until an arrow
  brings it round (Q1 B would scroll instead).

**Bricks-pro standard:** the row, cards and arrows stay the same labelled Blocks and pictures; the behaviour sits in
one labelled Code element named in the notes, its hover in one purpose-named class; Bricks has no setting that moves
drawn arrows' cards (Slider would replace the designer's arrows: Q3).

## Acceptance criteria (all proposed)

- AC1 (proposed): a ‹ › pair drawn one outlined and one filled pastes as two pictures in a row, each its own drawing. Test (`test/unit/row-arrows.test.ts`): `AC1 a ‹ › pair drawn one outlined and one filled pastes as two pictures in a row, each its own drawing`
- AC2 (proposed): on a page with a ‹ › pair and a card row in one section, the row, its cards, the pair and its two buttons carry the script's classes, one Code element "Card arrows" sits right after the row, the notes name it, and everything else of the paste equals the base's byte for byte. Test (`test/unit/row-arrows.test.ts`): `AC2 the row, its cards, the pair and its buttons carry the script's classes, the script sits right after the row, the rest of the page is as before`
- AC3 (proposed): in a browser, with pasted (new) ids, a click on › moves the cards on by one and ‹ back at 1920, 1440, 768 and 390, and Enter on a focused arrow does the same. Test (`test/browser/row-arrows.test.ts`): `AC3 a click on › moves the cards on by one and ‹ back, at 1920, 1440, 768 and 390; a keyboard works too`
- AC4 (proposed): an arrow under the pointer shows the hand and grows; away from it, it is as drawn. Test (`test/browser/row-arrows.test.ts`): `AC4 an arrow under the pointer shows the hand and grows; away from it, it is as drawn`
- AC5 (proposed) (live): Justin converts "Finalized Home page" in Figma with this build, pastes it on his site, saves, runs Bricks → Settings → Custom code → Regenerate code signatures once (and LiteSpeed → Purge All), then on the live page or Preview (not the editor) at 1920, 1440, 768 and 390: › moves the "Recently Installed" cards on by one, ‹ back, and each arrow shows the hand and grows under the pointer; the rest of the page looks as before.

All four tests are red on the base and green on the prototype (receipts above). A supporting test in the unit file
(`a pair or a row that is no carousel keeps what it had: no script, no class`) passes on both.

## Builder tasks (in order; quick fix, commit to the story's branch or as the session says)

The whole change is prototyped and saved as one patch against 2737d0d5:
`~/.hermes/plans/figma-to-bricks/evidence/card-arrows/planner/card-arrows-prototype.patch`
(16 files; applies clean with `patch -p1 < <patch>` at the repo root). Don't re-derive it; apply, check, finish.

1. Copy this plan to `docs/plans/2026-12-14-card-arrows.md`. Check `git log -1` is 2737d0d5 or that the 11 touched
   source files are unchanged since (`git diff 2737d0d5 --stat -- src/core/emit/elements.ts src/core/normalise
   src/core/style/classes.ts src/core/style/strips.ts src/core/understand src/plugin/extract/dump.ts`); if one moved,
   apply by hand keeping both meanings.
2. Red first: apply only the patch's test hunks (`test/fixtures/row-arrows.ts`, `test/fixtures/row-arrows-base.json`,
   `test/unit/row-arrows.test.ts`, `test/browser/row-arrows.test.ts`, `tools/row-arrows-base.ts`); run
   `node --test test/unit/row-arrows.test.ts` and see both AC tests fail on assertions (2 fail, 1 pass). The pin
   `row-arrows-base.json` was recorded on the base by `node tools/row-arrows-base.ts` (it refuses to run once the fix
   is in); re-record it now only if main moved.
3. Apply the rest of the patch (source): `normalise/control-drawings.ts` + `normalise.ts` + `plugin/extract/dump.ts`
   (painted pair splits), `understand/ir.ts` (`rowArrows`), new `understand/row-arrows.ts` (`planRowArrows`, called in
   `understand.ts` right after `planArrows`), `understand/arrows.ts` (the note), `style/classes.ts` + `style/strips.ts`
   (the five classes, `rowControlsClass`), new `emit/row-arrows.ts` (`rowArrowScript`) and `emit/elements.ts`.
4. The Code inventory: add the new producer to `test/unit/emit-code-inventory.test.ts` (its SCRIPTS list: kind, the
   `rowArrowScript()` text, label "Card arrows"; the note regex for "move its cards round"). Not in the patch.
5. Green: `node --test test/unit/row-arrows.test.ts`; the browser file with Chrome
   (`CHROME_PATH=<the desktop's Chrome wrapper> node --test test/browser/row-arrows.test.ts`); then `npm run check`.
   A run that dies with SIGTERM/137 may be earlyoom: check its log before reading it as a failure.
6. Byte receipt: `npm run corpus` (no width worse), and the fixture's options stay required (no zero-argument export,
   so no pin list of `test/unit/lib/figma-fixture-pins.ts` changes). On the prototype the five real files (hydraulics,
   GRO, page-1, brainstorm, Services) pasted byte for byte as the base, both picture modes.
7. Records: a short `docs/HANDOFF.md` section (the rule, Q1–Q4 ⭐ A not yet confirmed, the known limits above as
   follow-ups, paste check for AC5), then the project's finish steps (BUILD bump and CLAUDE.md lines by the finisher or
   session, never in a copy).

## What stays byte for byte

A paste changes only where a section holds exactly one ‹ › pair and a qualifying card row (new: one Code element, five
classes, one note) or a pair with a filled, unstroked button (two pictures in place of one). Everything else is
untouched: proven on the prototype for hydraulics-home, gro-home, figma-to-bricks-debug-page-1, brainstorm and Services
(both picture modes, `base-vs-prototype-real-files.txt`); on Justin's file the rest of the paste, the warnings but the
new note, and the assets equal the base's. Strips that already have their script keep it, and `arrowScript()`'s text is
not changed.

Not run by the planner: `npm run check` and `npm run corpus` as wholes. The prototype's whole unit suite ran in a
scratch export: 1646 tests, 7 failed, 6 of them only because that export is no git repository (3 call `git show`, 3
are the offline tally's, which fail the same way on the untouched base export) and 1 (`lead photo pins`, the fixture list) fixed since by making the fixture's options
required and re-run green. `npm run typecheck` passes. The builder's task 5 and 6 are the real gates; whether a website
capture can reach the new rule was not checked separately (task 5's `npm run check` pins every capture fixture).
If a capture fixture's pin moves there, give `planRowArrows` the guard `planArrows` has (`!n.src?.measured`,
`understand/arrows.ts:62`) so website captures stay byte for byte.
