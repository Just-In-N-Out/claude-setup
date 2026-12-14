# hero-overlay-fills: a shade over a hero photo follows the photo on wide screens

Quick fix (Justin's deadline): planner, then builder; no review rounds, no verifier, no auditor.
Base: `main` at `2737d0d5` (Build 2026-12-07.1). Evidence: `~/.hermes/plans/figma-to-bricks/evidence/hero-overlay-fills/`.

## Questions (the builder takes the ⭐ answers unless Justin says otherwise)

- **Q1. On a screen wider than the design, how does a shade drawn against one side of the photo (the hero's left
  gradient panel) grow?**
  - ⭐ **A.** Its outer side goes to the screen's side, its inner end stays where it is drawn next to the words. The
    fade gets longer on wide screens; the words always keep the shade under them. Also right for a solid panel.
  - B. It grows in proportion with the photo (80% of the screen). Closer to Figma's proportions, but a solid panel's
    end would move away from the words drawn on it.
  - C. It keeps its drawn size and its edge colour continues to the screen's side (a block of solid navy on very wide
    screens).
- **Q2. The sibling job bg-photo-fills-band has the same first cause** (its band "12 Final Call to Action" is a frame
  with a photo fill kept in a Container: it gets `width: 100vw` with no `max-width: none`, and measures 0..1440 on a
  1920 screen in `his/band-rects-main.txt`). ⭐ **A.** This job's Task 2 fixes that line for every such box; the
  sibling's builder rebases on it and keeps only what its band still needs. B. The sibling owns the line and this job
  waits (slower).
- **Q3. Seen, not planned here:** at 390 and 768 the hero's menu bar and words run past the right side of the screen
  (a hero drawn without auto layout stays placed on phones). ⭐ **A.** Its own job after this one. B. Add it here
  (not possible in the deadline).

## Playback

Justin's hero ("Homepage V05", 1440 wide) is a photo of a navy barn with two shades over it: a 30% navy tint over the
whole photo and a navy gradient over its left 80% that fades out to the right. In Figma the shade is smooth from side
to side. Pasted in Bricks on a screen wider than 1440, the shade is a box: a strip of unshaded photo on the left, a
hard start of dark navy where the page's content column begins, and a hard step further right where the 30% tint
stops. Expected: photo and shades reach both sides of the screen at every width, with no hard edge.

## Root cause (proven on his file: `his/findings.txt`, `his/hero-css.txt`, `his/hero-rects-main.txt`)

His hero frame has no auto layout and none can be inferred (`his/infer.txt`), so every layer stays in the section's
Container (`_widthMax: 1440`), placed absolutely. From the design width up, `src/core/style/wide.ts` widens layers
drawn across the frame to the screen:

1. **The 30% tint stops at the Container's width.** `widened` writes `left: calc(0vw - 50vw + 50%); width: 100vw`
   (`wide.ts:142`) for it, but `max-width: none` only for pictures (`wide.ts:144-146`, `ir.role === "image" ||
   "vector"`). Bricks caps every element (`[class*=brxe-]{max-width:100%}`), so the tint starts at the screen's left
   side and stays 1440 px wide. Measured: tint 0..1440 at 1527, 1920 and 2276; photo 0..window.
2. **The left gradient panel is never widened.** It doesn't reach both sides of the frame, so `wideParts` skips it
   (`wide.ts:56`, `if (!spans(c.src, frame)) continue;`). It keeps `_left: 0; _width: 1153` inside the centred
   Container while the photo under it reaches the screen's sides. Measured: panel 240..1393 at 1920, 44..1197 at 1527.

His screenshot matches both to the pixel: the opaque navy starts at the Container's left side (x=35), and the step at
x=715 is exactly a 30% navy tint ending (left of it 101,114,130; right of it 141,153,166). At 1440 and below nothing
is cut (all three layers start at 0).

## The general rule

From the design width up, in a frame whose layers are kept in its Container:

- **R1. Any layer widened to the screen may be wider than its Container**, not only a picture: a tint, a painted
  bar, a frame with a photo fill. (One added declaration, `max-width: none`.)
- **R2. A shade on a widened backdrop follows it (Q1 A).** A shade is a painted shape holding nothing (`role ===
  "shape"`, no children), placed absolutely in the frame, drawn against exactly one side of the frame (within 2 px),
  lying inside a layer of the same frame painted under it that R1 widens. Its outer side goes to the screen's side,
  its inner end stays where drawn. Left as drawn: a picture or vector, a turned shape, one pinned to the centre
  (`constraints.h === "CENTER"`), one holding words or buttons, one with no widened layer under it, one placed
  straight in the section.

Variations: any design width (the rule reads the frame's box, never 1440); a frame nested in wrappers drawn across
the section (the existing `visit` walk); Fill, Fit or Crop photos (the photo's own rule is untouched); flat tints
with opacity and gradients alike (the element's box stretches, its paint follows); a left or a right shade. Groups:
a group's layers are placed in the frame like any other. Not covered (HANDOFF "Deferred"): a side shade placed
straight in a section with a layout (it starts at the screen's side already, its inner end doesn't follow the
content); a turned shade (wide.ts widens a rotated layer by its upright box: seen on a fixture, not on his file);
the phone overflow of Q3.

**Bricks pro standard:** nothing in the structure, classes or settings changes; the two layers gain two to four
lines in the wide-screen block of their own Custom CSS, where the photo's already are (Bricks has no control for
"from the design width up").

## Acceptance criteria (all proposed)

- AC1 (proposed): Given a hero frame without auto layout holding a photo and a flat tint, both drawn across it, the tint's wide-screen CSS ends with `max-width: none`, and its settings at the design width are unchanged. Test, in `test/unit/style-wide-shade.test.ts`:
  `AC1 a tint drawn across a hero kept in its Container may be wider than the Container on a wider screen`
- AC2 (proposed): Given the same hero with a gradient shade against the left side of the photo, the shade's wide-screen CSS is exactly `left: calc(50% - 50vw)`, `right: auto`, `width: calc(<its inner end>px + 50vw - 50%)`, `max-width: none`, the section clips sideways, and a mirrored shade gets the same from the right; a picture, a turned shape, a centre-pinned shape, a shape holding words and a shape with no widened layer under it get nothing. Test, same file:
  `AC2 a shade against one side of a widened photo reaches the screen's side and keeps its inner end`
- AC3 (proposed): Given that hero rendered in Chrome at the design width, 1.25 times it and 1.6 times it, the tint's box is 0 to the window's width at each, the shade's box starts at 0 and ends at the Container's left side plus its drawn inner end, and at the design width both boxes are the drawn ones. Test, in `test/browser/hero-shade.test.ts`:
  `AC3 on a screen wider than the design the hero's tint and side shade leave no unshaded strip`
- AC4 (proposed) (live): Justin converts "Homepage V05" in Figma, pastes it on his site and looks at 1920, 1440, 768 and 390 (and his widest screen): the shade over the hero photo reaches both sides and fades as in Figma, with no strip on the left and no hard step. (The words running off on phones are Q3, not this check.)

## Tasks (test first; one commit a task; no `BUILD` bump; never commit CLAUDE.md)

Work in the job's worktree. Chrome on this desktop: `export CHROME_PATH=<a wrapper script running
/home/justin/.cache/chrome-for-testing/chrome-f2b --use-gl=disabled --disable-software-rasterizer "$@">` and a short
`TMPDIR`. A command that dies with SIGTERM, 137, 143 or "Killed" may be earlyoom: check
`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` and rerun under
`systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.

1. **Fixture and red tests.** New `test/fixtures/hero-shade.ts`: a page of three sections (a plain section, the
   hero, a plain section) at a design width that is not 1440 (1200). The hero: `frame` 1200x850 with no layout
   holding, in paint order, an `image` "Photo" [0,0 1200x750], a `rect` "Tint" [0,0 1200x750] solid with opacity 0.3,
   a `rect` "Shade" [0,0 900x750] with a linear gradient fill, a row "Bar" [20,20 1160x72] with words, a column
   "Words" [64,240 620x295], a row "Cards" [64,670 1072x180] hanging below the photo (so photo and tint cover under
   90% of the frame and the frame's layout can't be inferred). Options make the variants AC2 names (mirrored, a
   picture, turned, centre-pinned, holding a text, no Photo and Tint under it). A working generator of this shape is
   `evidence/hero-overlay-fills/probe/gen2.ts.txt` (fixture R2; use the builders in `test/fixtures/builders.ts`).
   Write the AC1 and AC2 tests in `test/unit/style-wide-shade.test.ts` (styled as `test/unit/style-wide.test.ts`
   does: `normalise` → `understand` → `styleAll`, read `style.fromDesign`), and the AC3 test in
   `test/browser/hero-shade.test.ts` (convert, `renderPage`, `launchChrome`, `getBoundingClientRect`, as
   `test/browser/edge-panel.test.ts` does). Run them: all three fail on the assertions (AC1: no `max-width: none`;
   the shade has no `fromDesign`; in Chrome the tint ends at 1200 and the shade starts at the Container's left side).
   `node --test test/unit/style-wide-shade.test.ts` and `node --test test/browser/hero-shade.test.ts`.
2. **R1 in `src/core/style/wide.ts` `widened`:** after the picture branch (`wide.ts:144-146`), `else if (held ===
   "container") css.push("max-width: none");`. The AC1 test goes green.
3. **R2 in `wide.ts`:** add `sides: Map<string, "left" | "right">` to `WideParts` (and to `NOT_WIDE` in
   `src/core/style/style.ts:49`); in `wideParts`' `visit`, keep the frame's Container-held widened layers so far
   (`backs`, pushed where `out.parts.set` runs with `held === "container"`), and where a layer doesn't span, ask
   `shadeSide(c, frame, backs)` when `held === "container"`: set `out.sides` and `out.clip.add(s.key)`; in `widened`,
   before the `held` lookup, a layer in `wide.sides` returns `fromDesign: { width: design, css: [<side>: calc(50% -
   50vw), <other side>: auto, width: calc(<inner>px + 50vw - 50%), "max-width: none"] }` merged with `extra`, where
   `inner` is the px from the frame's side to the layer's inner end. The planner's prototype, written but not run
   before the deadline (check it, don't trust it): `evidence/hero-overlay-fills/proto/wide.ts.diff.txt` and
   `style.ts.diff.txt`. The AC2 and AC3 tests go green.
4. **Gates.** `npm run check`; update only the pins that change because of R1 (an existing expectation of a
   Container-held widened box's CSS, such as in `test/unit/style-wide.test.ts`, gains `max-width: none`): list each
   in the ledger. `npm run corpus` (on this desktop the corpus paths are Mac paths: convert `corpus/files/*.json`
   and the two repo-root debug files on base and head and diff the payloads; memory "Checks on the desktop"). Every
   changed element must be one R1 or R2 names; list them in the ledger.
5. **His file.** Convert `/home/justin/f2b-files/figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json`
   and measure the hero's three layers at 1920, 1527, 1440, 768 and 390 (`evidence/hero-overlay-fills/probe/
   measure.ts.txt` does it): tint 0..window at each; panel 0..(Container's left + 1153) at 1920 and 1527; 1440 and
   below as on main (`his/hero-rects-main.txt`). Save the output and one shot per width in the evidence folder.
6. **Records.** `docs/plans/<date>-hero-overlay-fills.md` (this file), a HANDOFF section (the rule, Q1–Q3 ⭐ A not
   yet confirmed, the Deferred items above, paste check for the live criterion), the ledger.

## What stays byte for byte

R1 and R2 write only inside an element's `@media (min-width: <design>px)` block. A paste changes only where it holds
(a) a box that isn't a picture, drawn across its frame and kept in the Container: it gains `max-width: none` there
(today it stops at the Container's width on wider screens, the bug); or (b) a shade as R2 defines it. Every other
element, every setting, everything at the design width and below, phone designs (`NOT_WIDE`) and website captures
(`wideParts` skips measured sections) are untouched. Not measured by the planner before the deadline: how many
corpus elements fall under (a); Task 4 lists them.
