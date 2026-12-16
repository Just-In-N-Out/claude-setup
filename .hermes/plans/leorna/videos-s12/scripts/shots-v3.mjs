// Sprint 12 update videos, video 3 "Admin home and setup": the two live admin takes (beats 3.1 and 3.3) on the admin
// server (Q1 B: the Default test install). Beat 3.2 is stills (build.py makes them from pieces.json).
//
//   node shots-v3.mjs recon            masked framing pictures + element positions (numbers only) -> ~/.cache/vs12/v3/recon/
//   node shots-v3.mjs takes [3.1,3.3]  the takes -> ~/.cache/vs12/v3/takes/take-<id>/ (+ takes.json summary)
//
// Both modes sign in with the demo button and sign out in finally. No POST is allowed in any take (beat 3.3 never
// presses Assign or Skip: the pointer only rests on lines). Times below are ms after the take's 'start' mark, which is
// the first frame of the beat's piece (pieces.json: in_mark 'start', in_offset 0), so they follow the voice line:
//   3.1 (piece 5.52 s, voice 0.40-4.92, pause 3.06-3.20): top of /admin while "speaks plain words"; scroll to Pages at
//       2.10; the pointer visits the five headings 2.95-4.65; key after the last one.
//   3.3 (piece 4.86 s, voice 0.40-4.26, pause 2.01-2.25): framed on "Your workspace is ready" + the quick start; rest on
//       the base pack line from ~1.0, move to the role starter pack line at 2.20; key at ~3.2.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { launch, readAdmin, signIn, signOut, openTake, newCtx } from './rec-admin.mjs';
import { maskCheck, leaks } from './vmask.mjs';

const HOME = process.env.HOME || '/home/justin';
const WORK = `${HOME}/.cache/vs12/v3`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HEADINGS = ['Teams and projects', 'What engineers receive', 'Usage and costs', 'Sign-in and security', 'Server and updates'];
const CAP_TOP = 905; // the caption pill covers y 915-1023, x 595-1324 (measured from cap-3.x.png): keep key text above

// Text extent of an element (a Range over its contents), in viewport px, plus Playwright's own box for comparison.
async function textBox(page, loc) {
  await loc.waitFor({ state: 'visible', timeout: 15000 });
  const r = await loc.evaluate((el) => { const rg = document.createRange(); rg.selectNodeContents(el); const b = rg.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
  const pw = await loc.boundingBox();
  return { range: r, pw };
}

// The point just right of a text's end, on its middle line: the ring rests there without covering the words.
// The range's rect is in viewport px, the same space as Playwright's box and mouse (recon 2026-12-15: equal x/y; the
// box of a block element is its column width, the range is the words only).
async function besideEnd(page, loc, dx = 34) {
  const { range } = await textBox(page, loc);
  return { x: range.x + range.w + dx, y: range.y + range.h / 2 };
}

// The point just left of a text's start: for an inline phrase with more words after it (the base pack line), where a
// ring after its end would cover the next words.
async function beforeStart(page, loc, dx = 36) {
  const { range } = await textBox(page, loc);
  return { x: range.x - dx, y: range.y + range.h / 2 };
}

async function scrollToY(page, y) {
  await page.evaluate((to) => window.scrollTo(0, to), y);
  await sleep(150);
}

// Page Y (document px) of an element's top, read the same way take.scroll reads it.
const pageTop = (loc) => loc.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);

const locs = {
  greeting: (p) => p.getByText('Add your teams, choose what your engineers receive', { exact: false }).first(),
  pagesH2: (p) => p.locator('h2', { hasText: /^\s*Pages\s*$/ }).first(),
  heading: (p, t) => p.locator('h3', { hasText: t }).first(),
  readyH2: (p) => p.locator('h2', { hasText: 'Your workspace is ready' }).first(),
  basePack: (p) => p.locator('strong, b', { hasText: /^\s*Leorna base pack\s*$/ }).first(),
  quickH2: (p) => p.locator('h2', { hasText: 'Quick start: give a team a role starter pack' }).first(),
  backend: (p) => p.getByText('Backend starter pack · 16 items', { exact: false }).first(),
};

// Framing: where each take's page is scrolled for its key moment.
async function frame31(page) {
  // the Pages box's top edge ~40 px below the viewport top
  const h2 = locs.pagesH2(page);
  const boxTop = await h2.evaluate((el) => { let n = el.parentElement; while (n && n !== document.body && getComputedStyle(n).borderTopWidth === '0px') n = n.parentElement; const b = (n && n !== document.body ? n : el).getBoundingClientRect(); return b.top + window.scrollY; });
  return Math.max(0, Math.round(boxTop - 40));
}
async function frame33(page) {
  return Math.max(0, Math.round((await pageTop(locs.readyH2(page))) - 40));
}

async function recon() {
  const out = path.join(WORK, 'recon');
  fs.mkdirSync(out, { recursive: true });
  const admin = readAdmin();
  const browser = await launch();
  let state = null; const res = { at: new Date().toISOString(), pages: {} };
  try {
    state = await signIn(browser, admin);
    const ctx = await newCtx(browser, admin, { state });
    const page = await ctx.newPage();
    // /admin
    await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' }); await sleep(400);
    const r1 = { scrollH: await page.evaluate(() => document.documentElement.scrollHeight), top_readable: await page.evaluate(maskCheck, { pats: admin.pats }) };
    r1.greeting = await textBox(page, locs.greeting(page));
    if (!r1.top_readable.length) await page.screenshot({ path: path.join(out, 'f31-top.png') });
    const y31 = await frame31(page); r1.scroll_to = y31;
    await scrollToY(page, y31);
    r1.headings = {};
    for (const h of HEADINGS) r1.headings[h] = { ...(await textBox(page, locs.heading(page, h))), rest: await besideEnd(page, locs.heading(page, h)) };
    r1.key_readable = await page.evaluate(maskCheck, { pats: admin.pats });
    if (!r1.key_readable.length) await page.screenshot({ path: path.join(out, 'f31-key.png') });
    res.pages['/admin'] = r1;
    // /admin/setup
    await page.goto(admin.base + '/admin/setup', { waitUntil: 'networkidle' }); await sleep(400);
    const r3 = { scrollH: await page.evaluate(() => document.documentElement.scrollHeight) };
    const y33 = await frame33(page); r3.scroll_to = y33;
    await scrollToY(page, y33);
    r3.basePack = { ...(await textBox(page, locs.basePack(page))), rest: await besideEnd(page, locs.basePack(page)) };
    r3.quickH2 = await textBox(page, locs.quickH2(page));
    r3.backend = { ...(await textBox(page, locs.backend(page))), rest: await besideEnd(page, locs.backend(page)) };
    r3.assign_skip_buttons = await page.locator('button', { hasText: /Assign the starter pack|Skip for now/ }).count();
    r3.key_readable = await page.evaluate(maskCheck, { pats: admin.pats });
    if (!r3.key_readable.length) await page.screenshot({ path: path.join(out, 'f33-key.png') });
    res.pages['/admin/setup'] = r3;
    await ctx.close();
  } finally {
    if (state) res.sign_out = await signOut(browser, admin, state).catch((e) => ({ error: e.message }));
    await browser.close();
  }
  const text = JSON.stringify(res, null, 1);
  if (leaks(text, admin.pats).length) throw new Error('recon json would hold a private value');
  fs.writeFileSync(path.join(out, 'positions.json'), text);
  console.log(text.slice(0, 4000));
}

async function take31(browser, admin, state, outDir) {
  const take = await openTake(browser, admin, { name: '3.1', out: outDir, state, allow: [] });
  const page = take.page;
  await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' });
  await scrollToY(page, 0);
  // where the pointer will go (positions after the scroll are measured now, from the page Y of each heading)
  const y31 = await frame31(page);
  const greet = await besideEnd(page, locs.greeting(page), 40);
  const rests = [];
  for (const h of HEADINGS) { const p = await besideEnd(page, locs.heading(page, h)); rests.push({ x: p.x, y: p.y - y31 }); }
  const facts = { workspace_line_dev_admin: await page.getByText('workspace Dev Admin', { exact: false }).count() > 0, scroll_to: y31 };
  await take.glide({ x: 1480, y: 330 }, { duration: 40, steps: 2 }); // the ring's resting place before the used part
  await take.ready(1200);
  const T0 = await take.mark('start');
  const at = async (t) => { const w = T0 + t - take.ms(); if (w > 0) await sleep(w); };
  await at(350); await take.glide(greet, { duration: 900, steps: 25 }); await take.mark('greeting');
  await at(2100); await take.mark('scroll'); await take.scroll(y31, { duration: 800 }); await take.mark('scrolled');
  let t = 2950;
  for (let i = 0; i < rests.length; i++) { await at(t); await take.glide(rests[i], { duration: i === 3 ? 280 : 220, steps: 10 }); await take.mark(`h${i + 1}`); t += 330; }
  await page.locator('h3', { hasText: HEADINGS[4] }).first().waitFor({ state: 'visible' });
  await take.key('headings', { settle: 250 });
  await take.hold(1600);
  const info = await take.finish();
  return { ...facts, info };
}

async function take33(browser, admin, state, outDir) {
  const take = await openTake(browser, admin, { name: '3.3', out: outDir, state, allow: [] });
  const page = take.page;
  await page.goto(admin.base + '/admin/setup', { waitUntil: 'networkidle' });
  const y33 = await frame33(page);
  await scrollToY(page, y33);
  const base = await beforeStart(page, locs.basePack(page));
  const backend = await besideEnd(page, locs.backend(page));
  const facts = { scroll_to: y33, assign_skip_buttons_on_page: await page.locator('button', { hasText: /Assign the starter pack|Skip for now/ }).count() };
  await take.glide({ x: 1480, y: 300 }, { duration: 40, steps: 2 }); // the ring's resting place before the used part
  await take.ready(1200);
  const T0 = await take.mark('start');
  const at = async (t) => { const w = T0 + t - take.ms(); if (w > 0) await sleep(w); };
  await at(300); await take.glide(base, { duration: 700, steps: 25 }); await take.mark('base');
  await at(2200); await take.glide(backend, { duration: 700, steps: 25 }); await take.mark('starter');
  await take.key('starter', { settle: 250 });
  await take.hold(2200);
  const info = await take.finish();
  return { ...facts, info };
}

async function takes(ids) {
  const outDir = path.join(WORK, 'takes');
  fs.mkdirSync(outDir, { recursive: true });
  const admin = readAdmin();
  const browser = await launch();
  let state = null; const res = { at: new Date().toISOString(), takes: {} };
  try {
    state = await signIn(browser, admin);
    for (const id of ids) {
      const r = id === '3.1' ? await take31(browser, admin, state, outDir) : id === '3.3' ? await take33(browser, admin, state, outDir) : null;
      if (!r) throw new Error(`no take ${id}`);
      res.takes[id] = { ...r, info: { video: r.info.video, marks_video_s: r.info.marks_video_s, precheck_total: r.info.precheck_total, bad: r.info.bad, blocked: r.info.blocked_requests, allowed: r.info.allowed_requests } };
    }
  } finally {
    if (state) res.sign_out = await signOut(browser, admin, state).catch((e) => ({ error: e.message }));
    await browser.close();
  }
  const text = JSON.stringify(res, null, 1);
  if (leaks(text, admin.pats).length) throw new Error('takes json would hold a private value');
  const prev = fs.existsSync(path.join(outDir, 'takes.json')) ? JSON.parse(fs.readFileSync(path.join(outDir, 'takes.json'), 'utf8')) : { runs: [] };
  prev.runs.push(res);
  fs.writeFileSync(path.join(outDir, 'takes.json'), JSON.stringify(prev, null, 1));
  console.log(text);
}

if (process.argv[1] && url.pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [cmd, list] = process.argv.slice(2);
  const run = cmd === 'recon' ? recon() : cmd === 'takes' ? takes((list || '3.1,3.3').split(',')) : Promise.reject(new Error('usage: recon | takes [3.1,3.3]'));
  run.catch((e) => { console.error(String(e && e.message ? e.message : e).slice(0, 400)); process.exit(1); });
}
