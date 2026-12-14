# debug-save: the panel says where the debug file really goes (quick fix)

Plan for a fresh builder. Base: `main` at `2737d0d5` (Build 2026-12-07.1). Quick fix: planner, then builder; no review
rounds, no verifier or auditor. The builder copies this file to `docs/plans/2026-12-14-debug-save.md`.
Evidence: `~/.hermes/plans/figma-to-bricks/evidence/debug-save/planner/` (`notes.txt` first).

## Questions (⭐ = the answer the builder takes unless Justin says otherwise)

- **Q1. The save works; only the panel's words are wrong. Fix the words, or leave it?**
  ⭐ **A: fix the words and catch failures** (two small edits, below). B: no code change; just remember the file is
  wherever Figma's Save window pointed (the Desktop on the Windows PC).
- **Q2. Is there something to do right now to get the file?** ⭐ Nothing: it saved. It is
  `C:\Users\Admin\Desktop\figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json` (15 MB, 15:01, build
  2026-12-07.1; a copy is in `/home/justin/f2b-files/`). On that PC, look on the Desktop, not in Downloads: Figma saves
  through its own Save window, which opens in the folder used last time.
- **Q3. Did a Save window open today, or did the file just appear on the Desktop?** (Not blocking; the new line is true
  either way. ⭐ Assumed: a window opened, as for the four earlier saves whose names he typed.)
- **Q4. Harden the save for a truly huge page too (a time limit per picture, pictures sent one by one)?**
  ⭐ **No, not now**: no real save has failed. It stays a recorded suspicion with its red proof (notes.txt, point 6).

## Playback

Justin pressed "Save debug file" on "Finalized Home page" on the Windows PC, looked in `C:\Users\Admin\Downloads`,
found nothing and reported that it downloads nothing. The file had in fact been saved, on the Desktop, under the
panel's default name. The panel told him "Saved … to your Downloads folder", which is not where Figma desktop puts it.

## Root cause (file:line)

1. **The save path works as designed.** Button → `{type:"debug"}` (`src/ui/main.ts:624-630`) → the plugin reads the
   selection with its pictures and posts one `debug` message (`src/plugin/main.ts:57-61`,
   `src/plugin/extract/snapshot.ts:28-108`, `pictures.ts:11-24`) → the panel builds the JSON and clicks a download link
   on a Blob address (`src/ui/main.ts:432-441`, `src/ui/debug.ts:15-30`). Today's file proves it end to end: one frame
   1440 × 10630, 664 layers, one 10 MB picture, 8 state pictures, 15.4 MB; smaller than his 16–20 MB saves of
   2026-10-31. No change to this path since 2026-10-19 (`git log -- src/ui/debug.ts`: only `515eec50`).
2. **The real bug is one false line.** `src/ui/main.ts:439` prints ``Saved ${name} to your Downloads folder.`` straight
   after the link is clicked, whatever happens next. Figma desktop saves through a Save window of its own that opens in
   the folder used last time: all five of his Windows saves are on the Desktop (four under names he typed), and his
   Downloads folder has never held one. The line sent him to the wrong folder.
3. **A cheap guard is missing.** The `debug` branch (`src/ui/main.ts:432-441`) has no try/catch. If building the file
   throws, the line stays on "Reading the selected frames…" and every button stays disabled, with no error. Proven in
   Chrome 156 with the panel's own functions in a null-origin frame: 11 pictures of 40 MB →
   `RangeError: Invalid string length` (`probe-download-large.txt`). Not his case; two lines close it.

## The general rule

After "Save debug file" the panel says only what it knows: the file's name and size, that Figma saves it through its
own Save window (opened in the folder used last time), and, when the file can't be made or handed over, the reason and
what to do. It never names a folder it can't know and never stays silent. This holds for every selection: one frame or
several (desktop and phone), any width, a nested frame, a group or instance, pages with any number of photos whatever
their fit (Fill, Fit, Crop, Tile), gradients or effects, and a website capture's part (`debugCapture`): the words come
from one function, not from the page.

## Acceptance criteria (all proposed)

- AC1 (proposed): Given a debug file the panel made, when it is handed to the browser, then it is handed over once, under its name, whole, and the status line names the file and its size, says Figma saves it through its Save window opened in the folder used last time, and no longer says "Saved … to your Downloads folder". Test: `AC1 the saved line names the file and its size and points at Figma's Save window, never promising Downloads` in `test/unit/debug-save-line.test.ts`.
- AC2 (proposed): Given the file can't be made (building its text throws) or can't be handed over (the download throws), then nothing is thrown, the line is an error line giving the reason and "Select one section's frame instead of the whole page and press Save debug file again.", and the panel is no longer busy. Test: `AC2 a debug file that can't be made or handed over gives a plain line with the reason and what to do, nothing thrown` in `test/unit/debug-save-line.test.ts`.
- AC3 (proposed) (live): Justin, in Figma desktop on the Windows PC with the new build: select the frame "Finalized Home page", open "Something looks wrong in Bricks?", press Save debug file. The line reads "Reading the selected frames…", then "The debug file is ready: figma-to-bricks-debug-homepage-v05-blue-heritage-finalized.json (about 15 MB). Figma saves it through its own Save window, which opens in the folder you saved to last time: look there, not only in Downloads."; the file is in the folder the Save window showed. No paste check is owed: Convert and copy gives the same paste as before (nothing in the conversion changes), so the page at 1920, 1440, 768 and 390 is untouched by this job.

## What stays byte for byte

Only `src/ui/debug.ts` (three new functions, nothing existing touched) and the `debug` branch of `src/ui/main.ts`
change. Nothing under `src/core`, `src/plugin` or `src/shared` changes, so every conversion, every paste and the debug
file's own bytes are as before (`assembleDebugFile`, `captureDebugFile` and `JSON.stringify` are called exactly as
today). Proof: `npm run check` (the plugin = replay test `test/unit/plugin-convert.test.ts` and the existing
`test/unit/debug-file.test.ts` stay green) and `npm run corpus` (on this desktop the corpus paths don't resolve, so it
measures nothing: `npm run check` is the gate here; say so in the ledger).

## Tasks (in order; one commit, test first)

**Task 1. Red.** Create `test/unit/debug-save-line.test.ts` with exactly this content, then run
`node --test test/unit/debug-save-line.test.ts`: it fails (the three functions don't exist yet: an import error, the
honest red for new functions).

```ts
// debug-save: what the panel says after Save debug file. Figma desktop saves through its own Save window, opened in the
// folder used last time (Justin's file was on the Desktop while the panel said "Downloads"), and a failure is a line.
import { test } from "node:test";
import assert from "node:assert/strict";
import { failedLine, fileSize, saveDebugFile, savedLine } from "../../src/ui/debug.ts";

test("AC1 the saved line names the file and its size and points at Figma's Save window, never promising Downloads", () => {
  const calls: Array<[string, number]> = [];
  const text = "x".repeat(15 * 1048576 + 7);
  const done = saveDebugFile(() => ({ name: "figma-to-bricks-debug-home.json", text }), (name, t) => { calls.push([name, t.length]); });
  assert.deepEqual(calls, [["figma-to-bricks-debug-home.json", text.length]], "handed to the browser once, under its name, whole");
  assert.equal(done.kind, "ok");
  assert.equal(done.line, savedLine("figma-to-bricks-debug-home.json", text.length));
  assert.match(done.line, /figma-to-bricks-debug-home\.json \(about 15 MB\)/);
  assert.match(done.line, /Save window/);
  assert.match(done.line, /folder you saved to last time/);
  assert.doesNotMatch(done.line, /to your Downloads folder/);
  assert.doesNotMatch(done.line, /^Saved /);
  assert.equal(fileSize(200000), "under 1 MB");
  assert.equal(fileSize(1.6 * 1048576), "about 2 MB");
});

test("AC2 a debug file that can't be made or handed over gives a plain line with the reason and what to do, nothing thrown", () => {
  let handed = 0;
  const made = saveDebugFile(() => { throw new RangeError("Invalid string length"); }, () => { handed++; });
  assert.equal(handed, 0);
  assert.equal(made.kind, "error");
  assert.equal(made.line, failedLine(new RangeError("Invalid string length")));
  assert.match(made.line, /^Couldn't make the debug file: Invalid string length\./);
  assert.match(made.line, /Select one section's frame instead of the whole page and press Save debug file again\.$/);
  const handedOver = saveDebugFile(() => ({ name: "a.json", text: "{}" }), () => { throw new Error("blocked"); });
  assert.equal(handedOver.kind, "error");
  assert.match(handedOver.line, /^Couldn't make the debug file: blocked\./);
  assert.match(saveDebugFile(() => { throw "odd"; }, () => {}).line, /^Couldn't make the debug file: odd\./);
});
```

**Task 2. Green: `src/ui/debug.ts`.** Append (change nothing above it):

```ts

// What the panel says once the debug file is handed to Figma, or why it couldn't be (debug-save). Figma desktop saves
// through a Save window of its own, opened in the folder used last time: the line never promises the Downloads folder.
export function fileSize(chars: number): string {
  const mb = chars / 1048576;
  return mb < 1 ? "under 1 MB" : `about ${Math.round(mb)} MB`;
}

export const savedLine = (name: string, chars: number): string =>
  `The debug file is ready: ${name} (${fileSize(chars)}). Figma saves it through its own Save window, which opens in the folder you saved to last time: look there, not only in Downloads.`;

export const failedLine = (e: unknown): string =>
  `Couldn't make the debug file: ${e instanceof Error ? e.message : String(e)}. Select one section's frame instead of the whole page and press Save debug file again.`;

// Makes the file's text and hands it to the browser; whatever goes wrong comes back as a line, never as a throw
export function saveDebugFile(make: () => { name: string; text: string }, download: (name: string, text: string) => void): { line: string; kind: "ok" | "error" } {
  try {
    const { name, text } = make();
    download(name, text);
    return { line: savedLine(name, text.length), kind: "ok" };
  } catch (e) {
    return { line: failedLine(e), kind: "error" };
  }
}
```

Run `node --test test/unit/debug-save-line.test.ts`: 2 pass (proven on a scratch copy of `2737d0d5`).

**Task 3. Wire it: `src/ui/main.ts`.**
- Line 6: `import { assembleDebugFile, debugFileName, downloadText, saveDebugFile } from "./debug.ts";`
- Replace the `debug` branch (lines 432-441, from `} else if (msg.type === "debug") {` up to, not including,
  `} else if (msg.type === "result") {`) with:

```ts
  } else if (msg.type === "debug") {
    const { type: _type, ...data } = msg;
    const cap = debugCap;
    debugCap = null;
    // a website capture's part comes back with its pictures put back (ui/capture.ts captureDebugFile); whatever goes
    // wrong making or handing over the file is the status line, never a silent stop (debug-save)
    const done = saveDebugFile(() => {
      const file = cap ? captureDebugFile(data, cap.capture) : assembleDebugFile(data);
      return { name: cap ? captureDebugName(cap.capture, cap.part) : debugFileName(file.page.name), text: JSON.stringify(file) };
    }, downloadText);
    setStatus(done.line, done.kind);
    setBusy(false);
```

**Task 4. Gates and records.** `npm run check` (all green; if a pin test names `src/ui/main.ts` or `src/ui/debug.ts`
as unchanged, add this job to that pin's own list as earlier jobs did in `test/fixtures/later-jobs.ts`; never weaken
the pin). `npm run corpus`. Add a short section at the top of `docs/HANDOFF.md` ("debug-save: the panel says where
the debug file really goes": the two edits, AC3 owed live, Q1–Q4 ⭐ not yet confirmed, and the deferred suspicion from
notes.txt point 6: a whole-frame picture Figma never hands over would leave the save waiting; not seen on a real
file). Commit by file: the test, `src/ui/debug.ts`, `src/ui/main.ts`, `docs/plans/2026-12-14-debug-save.md`,
`docs/HANDOFF.md`. Never `CLAUDE.md`; no `Co-Authored-By`; don't bump `BUILD` (the merge does).

## Out of scope (don't build)

A time limit per picture, sending pictures one message each, a watchdog, a "Save it again" button, a size cap: none is
needed for a real file seen so far (Q4).

## Report

The commit, the red and green lines of Task 1–2, `npm run check`'s tally, and AC3 as owed to Justin.
