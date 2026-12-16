// Sprint 12 update videos: the installer recorder (Windows Node, next to the installer). Adapted from
// ~/.cache/b4-live-ac6/ac6.mjs (never edited there). A separate headless Chrome with its own empty profile on the
// installer's 127.0.0.1 pages: never the installer's own window or profile, never its .dpapi files.
//
// Run from C:\Users\Admin\AppData\Local\Temp\vs12-v1\ (copy this file, vmask.mjs and mask.mjs there; node_modules
// holds playwright-core, copied from the 2026-12-15 run's folder). Windows Node's recordVideo writes nothing, so
// frames come from CDP Page.startScreencast (JPEG q90, max 1920x1080) with their timestamps; frames2mp4.py on Ubuntu
// turns them into a 25 fps piece at real time.
//
//   import { launchWin, openCastTake } from './rec-installer.mjs';
//   const browser = await launchWin();
//   const take = await openCastTake(browser, { name: '1.1-1.4', out: 'C:\\...\\vs12-v1\\takes', base: 'http://127.0.0.1:<port>' });
//   await take.page.goto(base + '/install/select'); await take.ready(); await take.mark('start'); ...
//   take.armSelect();            // allows the ONE POST /install/select (only after the Default + "Leorna installed" guard)
//   await take.click('#install-btn'); ... const info = await take.finish();
//
// Route guard (every take): only GETs of 127.0.0.1; one POST /install/start; one POST /install/select, and only after
// armSelect(); /install/delete, /install/retry, /install/domain/* and every other request are aborted and logged.
// Same viewport (1920x1080, body zoom 1.5), mask and pointer as rec-admin.mjs. Marks are epoch ms; take.json
// also gives them in seconds from the first frame (marks_rel_s), which is frames2mp4.py's time 0.
//
//   node rec-installer.mjs selftest <out folder>    a local 127.0.0.1 test page only: frames, mask, guard
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import url from 'node:url';
import { liveMask, maskCheck, pointerOverlay, zoomPage, patternsFor, readHosts, defaultAddressFiles, rawMask, leaks, BLOCK } from './vmask.mjs';
import { maskPage } from './mask.mjs';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(HERE, 'pw');
const { chromium } = await import('playwright-core');
const CHROME = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
export const VIEW = { width: 1920, height: 1080 }; // body zoom 1.5 (vmask.zoomPage): lays out 1280 wide
export const DSF = 1;
export const ZOOM = 1.5;
const now = () => new Date().toISOString();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export async function launchWin() {
  return chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-first-run', '--no-default-browser-check', '--font-render-hinting=none'] });
}

export function winPatterns() { return patternsFor(readHosts(defaultAddressFiles(true))); }

export async function openCastTake(browser, { name, out, base, pats = winPatterns(), limits = { '/install/start': 1, '/install/select': 1 } } = {}) {
  if (!name || !out || !/^http:\/\/127\.0\.0\.1:\d+$/.test(base || '')) throw new Error('openCastTake needs name, out and base http://127.0.0.1:<port>');
  const dir = path.join(out, `take-${name}`);
  fs.rmSync(dir, { recursive: true, force: true });
  const fdir = path.join(dir, 'frames');
  fs.mkdirSync(fdir, { recursive: true });
  const blocked = []; const allowed = []; const posts = {}; let selectArmed = false;
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: DSF, bypassCSP: true, locale: 'en-US' });
  await ctx.addInitScript(liveMask, { pats, block: BLOCK });
  await ctx.addInitScript(zoomPage, { zoom: ZOOM });
  await ctx.addInitScript(pointerOverlay, { ring: 44 });
  await ctx.route('**/*', (route) => {
    const req = route.request(); const m = req.method();
    let u; try { u = new URL(req.url()); } catch { blocked.push(`bad-url ${m}`); return route.abort(); }
    if (u.protocol === 'data:' || u.protocol === 'blob:') return route.continue();
    if (u.hostname !== '127.0.0.1') { blocked.push(`off-host ${m}`); return route.abort(); }
    if (u.pathname.startsWith('/install/domain') || u.pathname === '/install/delete' || u.pathname === '/install/retry') { blocked.push(`${m} ${u.pathname}`); return route.abort(); }
    if (m === 'GET' || m === 'HEAD') return route.continue();
    if (m === 'POST' && u.pathname in limits) {
      if (u.pathname === '/install/select' && !selectArmed) { blocked.push(`POST ${u.pathname} (not armed)`); return route.abort(); }
      posts[u.pathname] = (posts[u.pathname] || 0) + 1;
      if (posts[u.pathname] > limits[u.pathname]) { blocked.push(`POST ${u.pathname} (limit)`); return route.abort(); }
      allowed.push(`POST ${u.pathname} ${now()}`);
      return route.continue();
    }
    blocked.push(`${m} ${u.pathname}`); return route.abort();
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
    const f = `f${String(frames.length + 1).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(fdir, f), Buffer.from(data, 'base64'));
    frames.push({ f, t: metadata.timestamp || Date.now() / 1000 });
    try { await cdp.send('Page.screencastFrameAck', { sessionId }); } catch { /* closing */ }
  });
  const startCast = () => cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  await startCast();
  // A new document needs the screencast restarted (stop, then start), or no frame of it arrives.
  // Restart on each load and force one repaint (a tiny opacity change of the pointer ring), so the new page's first
  // frame arrives even when it never changes again (2026-12-15 selftest: without this the piece kept the old page).
  let navs = 0;
  const nudge = () => page.evaluate(() => { const d = document.getElementById('__vs_ptr'); if (d) d.style.opacity = d.style.opacity === '0.999' ? '1' : '0.999'; else { document.documentElement.style.outline = document.documentElement.style.outline ? '' : '0px solid transparent'; } }).catch(() => {});
  const restart = async () => { await cdp.send('Page.stopScreencast').catch(() => {}); await startCast().catch(() => {}); for (const ms of [60, 250, 600]) { await sleep(ms); await nudge(); } };
  page.on('framenavigated', (fr) => { if (fr === page.mainFrame()) navs++; });
  page.on('domcontentloaded', () => { restart(); });
  page.on('load', () => { restart(); });
  const marks = {}; const prechecks = []; let bad = false; let pos = { x: VIEW.width * 0.62, y: VIEW.height * 0.58 };
  const center = async (target) => {
    if (target && typeof target.x === 'number') return target;
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    await loc.waitFor({ state: 'visible', timeout: 15000 });
    const b = await loc.boundingBox(); if (!b) throw new Error('target has no box');
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const take = {
    page, ctx, dir, marks, frames,
    armSelect() { selectArmed = true; },
    posts() { return { ...posts }; },
    async ready(minMs = 1000) {
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.evaluate((p) => window.__vsPointer && window.__vsPointer.at(p.x, p.y), pos).catch(() => {});
      await sleep(minMs);
      marks.ready = Date.now();
      await take.check('ready');
    },
    async mark(label) { marks[label] = Date.now(); return marks[label]; },
    // The key moment: call it once the result is on screen; it waits `settle` ms more so the frame shows the result.
    async key(label = 'key', { settle = 300 } = {}) { await sleep(settle); await take.check(`key:${label}`); marks[`key:${label}`] = Date.now(); return marks[`key:${label}`]; },
    async hold(n) { await sleep(n); },
    async glide(target, { duration = 750, steps = 25 } = {}) {
      const to = await center(target); const from = { ...pos };
      for (let i = 1; i <= steps; i++) { const k = ease(i / steps); await page.mouse.move(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k); await sleep(duration / steps); }
      pos = to; return to;
    },
    async click(target, opts = {}) { await take.glide(target, opts); await sleep(120); marks._last_press = Date.now(); await page.mouse.down(); await sleep(90); await page.mouse.up(); },
    async scroll(target, { duration = 800, block = 'center', offset = 0 } = {}) {
      let y;
      if (typeof target === 'number') y = target;
      else {
        const loc = typeof target === 'string' ? page.locator(target).first() : target;
        y = await loc.evaluate((el, b) => { const r = el.getBoundingClientRect(); const top = r.top + window.scrollY; return b === 'start' ? top : top - (window.innerHeight - r.height) / 2; }, block);
      }
      await page.evaluate(([to, d, off]) => new Promise((res) => {
        const from = window.scrollY; const max = document.documentElement.scrollHeight - window.innerHeight;
        const dest = Math.max(0, Math.min(max, to + off)); const t1 = performance.now();
        const e = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = (t) => { const k = Math.min(1, (t - t1) / d); window.scrollTo(0, from + (dest - from) * e(k)); if (k < 1) requestAnimationFrame(step); else res(); };
        requestAnimationFrame(step);
      }), [y, duration, offset]);
    },
    async check(label) {
      let a = []; let b = [];
      try { a = await page.evaluate(maskCheck, { pats }); b = await page.evaluate(maskPage, { hosts: [], mask: false }); } catch (e) { a = [`check-failed:${String(e.message).slice(0, 40)}`]; }
      const names = [...new Set([...a, ...b.map((x) => x.split(':')[0])])];
      prechecks.push({ label, at: Date.now(), count: names.length, patterns: names });
      if (names.length) bad = true;
      return names;
    },
    async finish() {
      await take.check('end').catch(() => {});
      marks.end = Date.now(); // frames2mp4.py holds the last frame until here
      await cdp.send('Page.stopScreencast').catch(() => {});
      await sleep(300);
      await ctx.close();
      const t0 = frames.length ? frames[0].t : null;
      const info = {
        name, recorded: now(), navigations: navs, final_path: (() => { try { return new URL(page.url()).pathname; } catch { return null; } })(), view: VIEW, device_scale_factor: DSF, zoom: ZOOM, frames: frames.length, first_frame_epoch_s: t0,
        marks_epoch_ms: marks, marks_rel_s: t0 ? Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, +(v / 1000 - t0).toFixed(3)])) : {},
        prechecks, precheck_total: prechecks.reduce((n, p) => n + p.count, 0), allowed_requests: allowed, blocked_requests: blocked, posts, bad,
      };
      if (bad) { fs.rmSync(fdir, { recursive: true, force: true }); info.thrown_away = 'something was readable before the mask'; }
      else fs.writeFileSync(path.join(fdir, 'frames.json'), JSON.stringify(frames));
      const text = JSON.stringify(info, null, 1);
      if (leaks(text, pats).length) fs.writeFileSync(path.join(dir, 'take-masked.json'), rawMask(text, pats));
      else fs.writeFileSync(path.join(dir, 'take.json'), text);
      fs.appendFileSync(path.join(out, 'guard.log'), `${now()} take ${name} allowed=${JSON.stringify(allowed.map((a2) => a2.split(' ').slice(0, 2).join(' ')))} blocked=${JSON.stringify(blocked)}\n`);
      return info;
    },
  };
  return take;
}

// ---- selftest: a local test page on 127.0.0.1 only (never the installer) ----
async function selftest(out) {
  fs.mkdirSync(out, { recursive: true });
  // Made-up values the mask must hide, put together at run time so this file holds none (the folder's leak grep).
  const fakeHost = ['demo-abc', 'functions', 'fnc', 'fr-par', 'scw', 'cloud'].join('.');
  const fakeAddr = 'https' + '://' + fakeHost;
  const fakeId = ['5c2a1b3e', '1111', '2222', '3333', '444455556666'].join('-');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Installer selftest</title><style>body{background:#070a10;color:#eef3f8;font-family:sans-serif;margin:0}
  .c{max-width:640px;margin:70px auto;padding:30px;background:#0f1622;border-radius:18px}select{font-size:16px;width:100%}button{margin-top:16px;font-size:17px;padding:12px 20px;border-radius:12px;border:0;background:#22d3ee}
  #done{margin-top:16px;color:#34d399}</style></head><body><div class="c"><h1>Where should Leorna live?</h1>
  <p>Project ID: ${fakeId} · server ${fakeAddr}</p>
  <select id="project"><option value="">Choose a project…</option><option value="p1">Default · Leorna installed</option><option value="p2">Other</option></select>
  <form method="post" action="/install/select"><button id="install-btn">Install Leorna</button></form>
  <form method="post" action="/install/delete"><button id="delete-btn">Delete instance</button></form>
  <div id="done"></div></div><script>let n=0;setInterval(()=>{document.getElementById('done').textContent='tick '+(++n)+' at 10.0.0.'+n},300)</script></body></html>`;
  const srv = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/install/select') { res.writeHead(303, { Location: '/installed' }); return res.end(); }
    if (req.url === '/installed') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<!doctype html><body style="background:#070a10;color:#eef3f8;font:20px sans-serif"><h1>Leorna is installed</h1><p>Open ' + fakeAddr + '</p></body>'); }
    res.writeHead(200, { 'content-type': 'text/html' }); res.end(html);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await launchWin();
  let info;
  try {
    const take = await openCastTake(browser, { name: 'selftest', out, base, pats: patternsFor([]) });
    await take.page.goto(base + '/');
    await take.ready(1000);
    await take.mark('start');
    await take.glide('#project');
    await take.page.evaluate(() => { const s = document.getElementById('project'); s.size = s.options.length; });
    await take.hold(500);
    await take.click('#project option[value=p1]');
    await take.page.evaluate(() => { document.getElementById('project').size = 1; });
    await take.hold(400);
    // a Delete request and an unarmed Install request must both be aborted (fetch, so the page stays: an aborted form
    // navigation would leave Chrome's error page)
    await take.page.evaluate(() => fetch('/install/delete', { method: 'POST' }).catch(() => 'aborted'));
    await take.page.evaluate(() => fetch('/install/select', { method: 'POST' }).catch(() => 'aborted'));
    await take.hold(400);
    take.armSelect();
    await take.click('#install-btn');
    await take.page.waitForURL(base + '/installed', { timeout: 5000 }).catch(() => {});
    await take.key('installed');
    await take.hold(800);
    info = await take.finish();
  } finally { await browser.close(); srv.close(); }
  const summary = { final_path: info.final_path, navigations: info.navigations, frames: info.frames, precheck_total: info.precheck_total, allowed: info.allowed_requests.map((a) => a.split(' ').slice(0, 2).join(' ')), blocked: info.blocked_requests, posts: info.posts, marks_rel_s: info.marks_rel_s };
  fs.writeFileSync(path.join(out, 'selftest.json'), JSON.stringify(summary, null, 1));
  console.log(JSON.stringify(summary));
}

if (process.argv[1] && url.pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [cmd, out] = process.argv.slice(2);
  (cmd === 'selftest' ? selftest(out) : Promise.reject(new Error('usage: node rec-installer.mjs selftest <out>'))).catch((e) => { console.error(String(e.message || e).slice(0, 300)); process.exit(1); });
}
