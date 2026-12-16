// Sprint 12 update videos, video 4 "Running it day to day": the takes, the still and pieces.json (Ubuntu).
//
//   node shots-v4.mjs takes [4.1,4.2,4.3]   record the live admin takes (demo sign-in, sign-out in finally)
//   node shots-v4.mjs still                  crop the "Client releases" box of the 1k5ntztyun5 picture (beat 4.2)
//   node shots-v4.mjs pieces                 write ~/.cache/vs12/v4/pieces.json from the takes and the still
//
// Every action is placed on the take's own clock (seconds after its "start" mark), timed to the beat's voice line
// (voice starts 0.4 s into the piece; pauses measured in ~/.cache/vs12/v4/voice/*.wav with silencedetect). No POST is
// allowed in any take of this video: the audit filter is a GET form, Details is a <details> fold, nothing is pressed
// on Updates ("Check now" is never touched) or Cloud providers.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { launch, readAdmin, signIn, signOut, openTake } from './rec-admin.mjs';

const HOME = process.env.HOME || '/home/justin';
const WORK = `${HOME}/.cache/vs12/v4`;
const TAKES = `${WORK}/takes`;
const STILLS = `${WORK}/stills`;
const EVID = `${HOME}/.hermes/plans/leorna/evidence`;
const STILL_SRC = `${EVID}/1k5ntztyun5/verifier/local/ac2-approved-with-one-click.png`;
const STILL_OUT = `${STILLS}/client-releases.png`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const durations = () => JSON.parse(fs.readFileSync(`${WORK}/voice/durations.json`, 'utf8'));
const pieceLen = (id) => +(0.4 + durations()[id].seconds + 0.6).toFixed(3);

// Where the pointer rests for a phrase: just right of the first visible occurrence of `text` inside `scope`, so the
// ring never covers the words it points at (range rects are in viewport px: CSS zoom is standardised in this Chrome,
// so they already include the body zoom; probe 2026-12-16). side 'left' rests it just left of the phrase instead.
async function wordAt(page, text, scope = 'body', side = 'right') {
  const r = await page.evaluate(([t, s]) => {
    const root = document.querySelector(s) || document.body;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode; const i = n.nodeValue.indexOf(t);
      if (i < 0) continue;
      const rg = document.createRange(); rg.setStart(n, i); rg.setEnd(n, i + t.length);
      const rects = [...rg.getClientRects()].filter((b) => b.width > 0 && b.height > 0);
      if (rects.length) { const a = rects[0]; const z = rects[rects.length - 1]; return { left: a.left, right: z.right, y: (z.top + z.bottom) / 2, y0: (a.top + a.bottom) / 2 }; }
    }
    return null;
  }, [text, scope]);
  if (!r) throw new Error(`text not on the page: ${text}`);
  return side === 'left' ? { x: r.left - 30, y: r.y0 } : { x: r.right + 30, y: r.y };
}

// A press ripple without a real mouse press (a real press on a <select> opens Chrome's popup, which is not filmed).
async function ripple(page, p) {
  await page.evaluate(({ x, y }) => {
    window.dispatchEvent(new MouseEvent('mousedown', { clientX: x, clientY: y, bubbles: true }));
    setTimeout(() => window.dispatchEvent(new MouseEvent('mouseup', { clientX: x, clientY: y, bubbles: true })), 90);
  }, p);
}

// Time-based pointer moves. rec-admin's glide sleeps duration/steps after each of its 25 mouse moves, so every move
// ran ~0.5 s longer than asked (first takes, 2026-12-16: a 420 ms glide took ~0.9 s) and the 4.1 key moment fell after
// the line. These place the pointer by the wall clock instead, then sync rec-admin's own position with a 1-step glide.
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function mover(take, start) {
  let pos = { ...start };
  const m = {
    async place(to) { pos = { ...to }; await take.glide(to, { duration: 0, steps: 1 }); },
    async glide(to, dur = 500) {
      if (typeof to === 'string' || (to && typeof to.x !== 'number')) {
        const loc = typeof to === 'string' ? take.page.locator(to).first() : to;
        await loc.waitFor({ state: 'visible', timeout: 15000 });
        const b = await loc.boundingBox(); to = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      }
      const from = { ...pos }; const t1 = Date.now();
      for (;;) {
        const k = Math.min(1, (Date.now() - t1) / dur); const e = ease(k);
        await take.page.mouse.move(from.x + (to.x - from.x) * e, from.y + (to.y - from.y) * e);
        if (k >= 1) break;
        await sleep(12);
      }
      await m.place(to);
      return to;
    },
    async click(to, dur = 450) { await m.glide(to, dur); await sleep(90); await take.page.mouse.down(); await sleep(80); await take.page.mouse.up(); },
  };
  return m;
}

function clock(take, t0) {
  return async (s) => { const w = t0 + s * 1000 - take.ms(); if (w > 0) await sleep(w); return (take.ms() - t0) / 1000; };
}

// 4.1 Change history: varied rows as sentences (the first rows below the run of "Signed out" rows each agent's sign-out
// adds) -> ease up to the filter -> pick "Workspace" in "What changed" by keyboard -> Filter (GET) -> open the first
// rename row's Details -> ease it above the caption. Line (piece s): 0.5-2.7 "reads as plain sentences,", 3.07-4.83
// "filters by person or object,", 5.17-7.22 "and now records workspace renames." Piece 7.82 s.
// Shot-list note: the plan picks "Team Platform Engineering"; "Workspace" is picked instead so the end of the line
// ("now records workspace renames", card 1k5ntztyukp) lands on a rename row with its Before/After names open. The
// shot list's must-show allows either ("a workspace rename row or a team row as a sentence").
const sentenceCells = (p) => p.evaluate(() => {
  const th = [...document.querySelectorAll('th')].find((t) => /What happened/.test(t.innerText));
  const idx = [...th.parentElement.children].indexOf(th);
  return [...document.querySelectorAll('tbody tr.change')].map((tr) => tr.children[idx]).filter(Boolean).map((td) => {
    const rg = document.createRange(); rg.selectNodeContents(td);
    const rs = [...rg.getClientRects()].filter((r) => r.width > 0);
    const a = rs[0]; const z = rs[rs.length - 1];
    return { t: td.innerText.trim(), left: a ? a.left : 0, right: z ? z.right : 0, y: a ? (a.top + a.bottom) / 2 : -1, docTop: td.getBoundingClientRect().top + window.scrollY };
  });
});

async function take41(browser, admin, state) {
  const len = pieceLen('4.1');
  const take = await openTake(browser, admin, { name: '4.1', out: TAKES, state, allow: [] });
  const p = take.page;
  await p.goto(admin.base + '/admin/audit', { waitUntil: 'networkidle' });
  const all = await sentenceCells(p);
  const firstVaried = all.findIndex((c) => c.t && c.t !== 'Signed out');
  if (firstVaried < 0) throw new Error('no row other than Signed out');
  await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, all[firstVaried].docTop - 170));
  const cells = (await sentenceCells(p)).filter((c) => c.t !== 'Signed out' && c.y > 120 && c.y < 860);
  if (cells.length < 3) throw new Error(`only ${cells.length} rows on screen`);
  const mv = mover(take, { x: cells[0].left - 34, y: cells[0].y });
  await mv.place({ x: cells[0].left - 34, y: cells[0].y });
  await take.ready(1200);
  const t0 = await take.mark('start');
  const at = clock(take, t0);
  await at(0.45);
  await mv.glide({ x: cells[0].right + 30, y: cells[0].y }, 500);
  await mv.glide({ x: cells[2].right + 30, y: cells[2].y }, 900);
  await at(1.95);
  await take.scroll(250, { duration: 600 });
  await take.mark('scrolled-up');
  const sel = await (async () => { const b = await p.locator('select[name=target]').boundingBox(); return { x: b.x + b.width * 0.80, y: b.y + b.height / 2 }; })();
  await mv.glide(sel, 420);
  await ripple(p, sel);
  await p.evaluate(() => document.querySelector('select[name=target]').focus());
  await sleep(120);
  await p.keyboard.type('W', { delay: 50 });
  await take.mark('picked');
  const shown = await p.evaluate(() => document.querySelector('select[name=target]').selectedOptions[0].textContent.trim());
  if (shown !== 'Workspace') throw new Error(`the list shows ${shown}`);
  await at(3.3);
  await mv.click('button:has-text("Filter")', 400);
  await p.waitForURL(/target=workspace/, { timeout: 8000 });
  await p.waitForLoadState('domcontentloaded');
  await take.mark('filtered');
  const firstRow = p.locator('tbody tr.change').first();
  await firstRow.waitFor({ state: 'visible', timeout: 8000 });
  if (!/Renamed the workspace/.test(await firstRow.innerText())) throw new Error('first filtered row is not a rename');
  await at(4.6);
  const sum = p.locator('tbody tr.exact details summary').first();
  await mv.click(sum, 420);
  await p.waitForFunction(() => document.querySelector('tbody tr.exact details')?.open === true, null, { timeout: 3000 });
  await take.mark('opened');
  const bottom = await p.evaluate(() => document.querySelector('tbody tr.exact details').getBoundingClientRect().bottom);
  const delta = Math.max(0, bottom - 850);
  // while the fold eases up, the pointer moves with its row to rest just right of "Renamed the workspace"
  const row = (await sentenceCells(p))[0];
  await Promise.all([take.scroll(delta, { duration: 700 }), mv.glide({ x: row.right + 30, y: row.y - delta }, 700)]);
  const key = await take.key('details', { settle: 150 });
  await at(len + 0.6);
  return { take, key_rel_s: (key - t0) / 1000 };
}

// 4.2 Updates, live part (4.5 s on screen, fading out from 4.1): "no access token" -> LEORNA_UPDATE_FEED_TOKEN ->
// "Whoever runs this server sets it". Line: 0.5-4.1 "Updates and Client versions say which token is missing and who
// sets it." "Check now" is never touched.
async function take42(browser, admin, state) {
  const take = await openTake(browser, admin, { name: '4.2', out: TAKES, state, allow: [] });
  const p = take.page;
  await p.goto(admin.base + '/admin/updates', { waitUntil: 'networkidle' });
  const noTok = await wordAt(p, 'no access token');
  const tok = await wordAt(p, 'LEORNA_UPDATE_FEED_TOKEN');
  const who = await wordAt(p, 'Whoever runs this server sets it');
  const mv = mover(take, { x: noTok.x + 520, y: noTok.y - 95 });
  await mv.place({ x: noTok.x + 520, y: noTok.y - 95 });
  await take.ready(1200);
  const t0 = await take.mark('start');
  const at = clock(take, t0);
  await at(0.5);
  await mv.glide(noTok, 700);
  await at(1.6);
  await mv.glide(tok, 700);
  await take.key('token', { settle: 200 });
  await at(2.95);
  await mv.glide(who, 650);
  await at(4.5 + 0.8);
  return { take };
}

// 4.3 Cloud providers: the Scaleway tile; the pointer rests beside "Connected". Line: 0.5-4.9, "as connected" ~2.6-3.4.
async function take43(browser, admin, state) {
  const len = pieceLen('4.3');
  const take = await openTake(browser, admin, { name: '4.3', out: TAKES, state, allow: [] });
  const p = take.page;
  await p.goto(admin.base + '/admin/cloud', { waitUntil: 'networkidle' });
  const scw = await wordAt(p, 'Scaleway');
  const con = await wordAt(p, 'Connected');
  if (await p.locator('a:has-text("Connect"), button:has-text("Connect")').filter({ hasNotText: 'coming soon' }).count()) throw new Error('a Connect link is on the page');
  const mv = mover(take, { x: scw.x + 420, y: scw.y - 190 });
  await mv.place({ x: scw.x + 420, y: scw.y - 190 });
  await take.ready(1200);
  const t0 = await take.mark('start');
  const at = clock(take, t0);
  await at(0.55);
  await mv.glide(scw, 800);
  await at(2.05);
  await mv.glide(con, 700);
  await take.key('connected', { settle: 400 });
  await at(len + 0.6);
  return { take };
}

async function takes(ids) {
  fs.mkdirSync(TAKES, { recursive: true });
  const admin = readAdmin();
  const browser = await launch();
  let state = null; const out = {};
  try {
    state = await signIn(browser, admin);
    for (const id of ids) {
      const fn = { '4.1': take41, '4.2': take42, '4.3': take43 }[id];
      if (!fn) throw new Error(`no take ${id}`);
      let r;
      try { r = await fn(browser, admin, state); } catch (e) { out[id] = { error: String(e.message).slice(0, 200) }; continue; }
      const info = await r.take.finish();
      out[id] = { video: info.video, bad: info.bad, precheck_total: info.precheck_total, marks_video_s: info.marks_video_s,
        blocked: info.blocked_requests, allowed: info.allowed_requests };
    }
  } finally {
    if (state) out.sign_out = await signOut(browser, admin, state).catch((e) => ({ error: e.message }));
    await browser.close();
  }
  fs.writeFileSync(`${TAKES}/takes-run.json`, JSON.stringify({ at: new Date().toISOString(), ...out }, null, 1));
  console.log(JSON.stringify(out, null, 1));
}

// Beat 4.2's still: the "Client releases" box only (rows 0-419 of the picture, down to its last row and border), so
// the "Approved versions" box with its colour block stays out (plan, shot list 4.2). still.py centres it on #070b14.
function still() {
  fs.mkdirSync(STILLS, { recursive: true });
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', STILL_SRC, '-vf', 'crop=1118:420:0:0', STILL_OUT]);
  console.log(JSON.stringify({ still: STILL_OUT, from: STILL_SRC, crop: '1118x420+0+0' }));
}

function pieces() {
  const t = (id) => `${TAKES}/take-${id}/take-${id}.webm`;
  for (const id of ['4.1', '4.2', '4.3']) if (!fs.existsSync(t(id))) throw new Error(`no take ${id}`);
  if (!fs.existsSync(STILL_OUT)) throw new Error('no still (node shots-v4.mjs still)');
  const spec = {
    beats: {
      '4.1': { segments: [{ take: t('4.1'), in_mark: 'start' }], key_mark: 'key:details' },
      // live Updates 4.5 s (the crossfade starts at 4.1 s, in the pause after "who sets it."), then the still; the key
      // moment is on the still (Approve buttons and "Approved"); the token frame is kept as keys/key-4.2-token.png.
      '4.2': { segments: [{ take: t('4.2'), in_mark: 'start', dur: 4.5 }, { still: `${STILL_OUT}@top` }], key: 6.3 },
      '4.3': { segments: [{ take: t('4.3'), in_mark: 'start' }], key_mark: 'key:connected' },
      '4.4': { segments: [{ card: 'text' }], key: 2.4 },
    },
  };
  fs.writeFileSync(`${WORK}/pieces.json`, JSON.stringify(spec, null, 1));
  console.log(JSON.stringify(spec));
}

const [cmd, arg] = process.argv.slice(2);
const run = cmd === 'takes' ? takes((arg || '4.1,4.2,4.3').split(',')) : cmd === 'still' ? Promise.resolve(still()) : cmd === 'pieces' ? Promise.resolve(pieces()) : Promise.reject(new Error('usage: takes [ids] | still | pieces'));
run.catch((e) => { console.error(String(e && e.message ? e.message : e).slice(0, 300)); process.exit(1); });
