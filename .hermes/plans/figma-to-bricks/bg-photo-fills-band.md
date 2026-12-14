# bg-photo-fills-band: a band's background photo fills the band at every width

Quick fix (Justin: planner then builder, no review rounds). Plugin only (Figma route); the website importer is untouched.
Base: `main` 2737d0d5 (Build 2026-12-07.1). Proven on Justin's debug file
`/home/justin/f2b-files/figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json`.
Evidence: `~/.hermes/plans/figma-to-bricks/evidence/bg-photo-fills-band/` (`root-cause.txt`, `his-file-base-boxes.txt`,
`his-file-prototype-boxes.txt`, `shots/base-band-1920.png`, `shots/prototype-band-1920.png`, `prototype.patch.txt`).

## Questions (⭐ = taken unless Justin says otherwise)

- Q1. Above the design width the photo grows with the screen and keeps its shape (a little more of its top and bottom is
  cut, as Figma's Fill does). ⭐ A: yes, the same as the 2026-10-30 "Fill edge to edge" rule. B: keep the photo at the
  design width's size and centre it.
- Q2. The band's frame is mirrored in Figma (flipped left to right). The paste drew its photo and its dark gradient
  unmirrored: the shed on the left under the words, the dark side on the right. Fix it in this job? ⭐ A: yes (same
  layer; without it the band still doesn't look like Figma). B: only the width now, the mirror as its own job.
- Q3. Sibling job hero-overlay-fills: **the same cause, above the design width**. His hero's "Overlay / Navy 30%" is a
  box widened to the screen with the same missing line: at 1920 it is 1440 wide while the photo under it is 1920
  (`his-file-hero-overlay-boxes.txt`). This job's Task 2 fixes that for every widened box, the hero's overlay
  included. What that job reports at about 1250 px (the hero starting 35 px from the left) is not this cause: at 1250
  both the overlay and the photo measure the full screen here. That part stays the sibling's.
- Q4. GRO's and brainstorm's "Photo tint" (corpus) have the same defect and gain the same one line. ⭐ A: accept (it is
  the fix reaching them). No other real file here changes by a byte.

## Playback

On Country Barns' "Finalized Home page" the closing band has one darkened photo (a red shed on a lawn) behind
everything. In Figma it covers the whole band. Pasted in Bricks, on a screen wider than the design (1440) the photo
covers only the left 1440 px and the rest shows the cream page colour; it is also the wrong way round (shed left, dark
right). Expected: the photo covers the whole band at every width, growing with it, mirrored as Figma shows it, the
darkening with it.

## Root cause (proven on his file; `root-cause.txt`)

The layer is a **frame** "12 Final Call to Action" (1440 × 2192, own fills: a Crop photo and a linear gradient at 0.6,
flipped left to right), 59 px taller than its parent, so it is placed absolutely in the band's Container (max-width
1440, centred). The paste writes for it `@media (min-width: 1440px) { left: calc(0vw - 50vw + 50%); width: 100vw; }`.

1. **Width (the reported bug).** `src/core/style/wide.ts`, the end of `widened()`: `max-width: none` is added only
   `if (ir.role === "image" || ir.role === "vector")`. Bricks caps every element at its parent's width
   (`[class*=brxe-]{max-width:100%}`), so a box's `width: 100vw` stays the Container's 1440 while `left` moves it to the
   screen's edge. Measured in Chrome on his replay: at 1527 / 1920 / 2560 the box is left 0, width 1440, computed
   `max-width: 100%`; the Container sits at left 44 / 240 / 560. At 390–1440 it fills the band.
2. **Shape.** The frame's own Crop photo is `background-size: 101.73% 104.54%` (parts of the box each way,
   `paint.ts` `cropOf`). Once the box is wider than drawn this stretches the photo sideways.
3. **Mirror.** `src/core/style/turn.ts:10` turns only text and shapes; a frame's layers are laid out where they show, so
   the frame is never turned, and `paint.ts` `backgroundStyle` draws its own photo and gradient unmirrored.

## The general rule

- **Any layer `wideParts` widens that is held in the Container, or drawn past its section's sides, keeps Bricks' width
  cap off** from the design width up, whatever its role (box, shape, picture). Any design width, any nesting.
- **A widened box's own Crop photo keeps its shape**: as wide a part of the box as drawn, as tall as that width makes
  it (in `vw`, since the box is a fixed part of the screen's width from the design width up), never less of the box's
  height than drawn. Exact at the design width. Fill photos are already `cover`; Fit and Tile are left as they are.
- **A mirrored frame that holds layers and is painted with a photo or a gradient** gets its paint as a mirrored layer
  of its own under its layers (a "Background" shape, as `videos.ts` `videoLayer` does for a video fill); the frame
  keeps its box, corners, clip and layers. A frame painted only with plain colours, a frame also turned (rotation ≠ 0)
  and a frame with no layers stay as before.
- Nothing is keyed on a name, size or colour. Below the design width nothing changes for an unmirrored frame; a
  mirrored one differs only by where its paint is drawn.

## Acceptance criteria

- AC1 (proposed): Given a box (a frame with its own fill) drawn across its section and held in the Container, when the
  page is converted, then its design-width rule holds `max-width: none` beside `left: calc(…vw - 50vw + 50%)` and
  `width: …vw`, and a section with no widened layer converts exactly as before. Test (`test/unit/style-wide.test.ts`):
  `a box drawn across its section and held in the Container keeps Bricks' width cap off from the design width up`
- AC2 (proposed): Given such a box whose own fill is a Crop photo, when converted, then its design-width rule holds
  `background-size: <W>% max(<H>%, <N>vw)` with W and H the Crop's parts and N = H × the box's height ÷ the frame's
  width, and a box with a Fill photo gets no such line. Test (`test/unit/style-wide.test.ts`):
  `a widened box's own Crop photo keeps its shape from the design width up`
- AC3 (proposed): Given a frame flipped left to right that holds a layer and is painted with a photo and a gradient,
  when normalised, then the frame has no fills and its first child is a shape named "Background" with those fills,
  `flipX: true` and the frame's box; and the same frame unflipped, or flipped with only a plain colour, is unchanged.
  Test (`test/unit/normalise-mirrored-paint.test.ts`, new):
  `a mirrored frame's photo and gradient become a mirrored layer under its layers`
- AC4 (live): Justin converts "Finalized Home page" in Figma with this build, pastes it on his site and looks at 1920,
  1440, 768 and 390: the closing band's photo covers the whole band at each width, the shed on the right, the dark
  side behind the words on the left, as in Figma.

## Tasks (in order; a worktree of `main`, test first, one commit a task)

1. **Tests, red.** Write the three tests above on generic fixtures (`test/fixtures/builders.ts`: `frame`, `imageFill`,
   `gradient`, `solid`, `text`, `flip`, `snapshot`, `resetIds`; never his file). Shape for the first two: a page of
   three sections; in one, a band frame 1440 × 1200 with a solid fill and no auto layout holding a frame "BG"
   1440 × 960 with a photo fill plus a text beside it (the working copy is shape J in
   `~/.hermes/plans/figma-to-bricks/evidence/bg-photo-fills-band/probes/render.ts`; `test/unit/style-wide.test.ts`
   shows how to read `style.fromDesign.css`). For the third, a flipped frame's children need Figma's own boxes: see
   `fixAbs` in `probes/shapes.ts`. Run them: all three fail on `main`.
2. **Width.** In `src/core/style/wide.ts` `widened()`: add `max-width: none` when the layer is a picture **or**
   `held === "container"` **or** its width share is over 100; keep the picture's `background-size`/`object-fit` lines
   for pictures only. The first test goes green.
3. **Shape.** `paint.ts`: `cropOf` also returns the Crop's parts as numbers (`w`, `h`), `PaintLayer` gains an optional
   `crop`. `wide.ts`: `WideParts.crops` (a widened layer and the layers covering it → the width of the frame it is
   placed in), filled in `wideParts`; a `cropKept` helper writes the `background-size` line as `fromDesign`;
   `style.ts` `NOT_WIDE` gains `crops`. The second test goes green.
4. **Mirror.** New `src/core/normalise/mirrored-paint.ts` (`mirroredPaint`, `paintLayer`), called in
   `normalise.ts` right after the `videoLayer` line; `adapt/rules/crop.ts` roles gain `"shape"` so the paint layer
   keeps the tablet `cover`. The third test goes green.
   The whole of Tasks 2–4 exists as a working patch: `evidence/bg-photo-fills-band/prototype.patch.txt`
   (`patch -p1` from the repo root; made on 2737d0d5; typecheck clean, unit tests run on it). Apply it task by task
   or whole, after the red run.
5. **His file.** `npm run replay -- <his file> <scratch>`, then
   `node ~/.hermes/plans/figma-to-bricks/evidence/bg-photo-fills-band/probes/his-file.ts <scratch> <the "Background"
   block's id> 390,768,1440,1527,1920,2560 <scratch>/band` from the repo folder: the box is as wide as the screen at
   every width, `page N/N` (no sideways scroll). Save the output and the 1920 and 1440 shots as AC evidence.
6. **Gates.** `npm run check`; `npm run corpus` (on this desktop set `CHROME_PATH=$HOME/.cache/bgp/chrome` and
   `TMPDIR=$HOME/.cache/bgp/tmp`; a run that dies with SIGTERM/137/"Killed": check
   `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` and rerun under
   `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). A pin that names GRO's or brainstorm's "Photo
   tint" rule is updated to the new line (Q4), nothing else.
7. **Notes.** A short HANDOFF section (the rule, Q1–Q4 ⭐ not yet confirmed, paste check for the live AC), copy this
   plan to `docs/plans/2026-12-14-bg-photo-fills-band.md`. Don't bump `BUILD` in the copy.

## Every other paste stays as it was

Measured with the patch against `main` (`corpus-bytes-prototype.txt`): hydraulics-home, `figma-to-bricks-debug-page-1`
and the Services page are byte-identical; gro-home and brainstorm each change one element, "Photo tint", whose
design-width rule gains `max-width: none` (Q4). On his file 2 elements change (the band's frame, the hero's overlay)
and 1 is new (the band's "Background"); the warnings are the same. A page with no layer widened in its Container, no
widened Crop box and no mirrored painted frame converts byte for byte as before; website captures don't reach this code
with such layers (a capture holds no flipped frame; `wideParts` skips phone designs). Each test above asserts its own
"unchanged" case.

## Not in this job (follow-ups)

- A photo holder that `photoBacks` registers but that is drawn over only part of its band stays Container-wide and
  centred above the design width (shapes H and I in `probes/render-out.txt`).
- A photo drawn at the page's level under several sections shows the page colour over it (`probes/page-level-out.txt`).
- No browser test was planned for the deadline; Task 5's measurement on his file stands in for it.
