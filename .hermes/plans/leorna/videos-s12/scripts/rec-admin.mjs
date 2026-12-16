// Sprint 12 update videos: the admin-server recorder (Ubuntu). A library for scripts/shots-v<n>.mjs, plus a small CLI.
//
// One browser context per take: viewport 1920x1080 with the page body zoomed 1.5x (vmask.zoomPage), so the page lays
// out 1280 wide and the recorded video is a true 1920x1080 (Playwright recordVideo, VP9 webm, 25 fps); bypassCSP; init
// scripts that mask text before paint (vmask.liveMask) and draw a pointer ring with a click ripple
// (vmask.pointerOverlay, outside the zoom, so no zoom maths). deviceScaleFactor 1.5 on 1280x720 was tried and dropped:
// screencast frames come in CSS pixels, so it recorded 1280x720 scaled up.
//
//   import { launch, readAdmin, signIn, signOut, openTake } from './rec-admin.mjs';
//   const browser = await launch();
//   const admin = readAdmin();                         // { base, pats } - the address stays in memory
//   const state = await signIn(browser, admin);        // demo button; storage state in memory only
//   const take = await openTake(browser, admin, { name: '2.2', out: '/home/justin/.cache/vs12/v2/takes', state,
//                                                 allow: [['POST', /^\/admin\/teams$/]] });
//   await take.page.goto(admin.base + '/admin/teams'); await take.ready();      // used part starts after ready()
//   await take.mark('start'); await take.type('#team-name', 'Platform Engineering'); await take.click('text=Create team');
//   await take.key('refused'); await take.hold(2500); const info = await take.finish();
//   await signOut(browser, admin, state); await browser.close();
//
// take.json (next to the video): name, video, start_ms/key_ms (from the video's own frame 0, calibrated), marks,
// prechecks (pattern names only, never text), blocked requests. A take whose pre-check finds anything readable is
// thrown away (video deleted, take.json says so).
//
// CLI (all sign out when done):
//   node rec-admin.mjs recon <out dir> <path> [<path> ...]   masked full-page pictures + a masked page summary
//   node rec-admin.mjs state <out json>                        workspace name, company sign-in saved yes/no
//   node rec-admin.mjs smoke <file:// or http://127.0.0.1 page> <out dir>   one test take, no server
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';
import { liveMask, maskCheck, pointerOverlay, zoomPage, patternsFor, readHosts, defaultAddressFiles, rawMask, leaks, BLOCK } from './vmask.mjs';
import { maskPage } from './mask.mjs';

const HOME = process.env.HOME || '/home/justin';
export const TOOL = `${HOME}/.cache/vs12/tool`;
const SHORT_TMP = `${HOME}/.cache/vs12/t`;
fs.mkdirSync(SHORT_TMP, { recursive: true });
process.env.TMPDIR = SHORT_TMP; // Chrome's socket path limit: keep the profile path short
const require = createRequire(`${TOOL}/package.json`);
const { chromium } = require('playwright-core');

export const VIEW = { width: 1920, height: 1080 }; // body zoom 1.5 (vmask.zoomPage): lays out 1280 wide
export const DSF = 1;
export const ZOOM = 1.5;
export const VIDEO = { width: 1920, height: 1080 };
export const VIDEO_MINUS_MARK_MS = -65;
const now = () => new Date().toISOString();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  const env = { ...process.env, LD_LIBRARY_PATH: `${HOME}/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, TMPDIR: SHORT_TMP };
  delete env.DISPLAY; delete env.WAYLAND_DISPLAY;
  return chromium.launch({ channel: 'chromium', headless: true, env, args: ['--no-first-run', '--no-default-browser-check', '--font-render-hinting=none'] });
}

// The admin server's address, read from its mode-600 file into memory (Q1 B: the Default test install).
export function readAdmin(file = defaultAddressFiles()[0]) {
  const base = fs.readFileSync(file, 'utf8').trim().replace(/\/+$/, '');
  if (!/^https:\/\/[^/\s]+$/.test(base)) throw new Error('address file does not hold one https origin');
  const hosts = readHosts(defaultAddressFiles());
  return { base, host: new URL(base).host, pats: patternsFor(hosts) };
}

// Request guard for admin takes: same-origin GET/HEAD always; other methods only when listed in allow
// ([method, RegExp on the path]); never a path with delete/remove/revoke in it; off-origin requests aborted.
function guard(ctx, admin, allow, blocked, allowed) {
  return ctx.route('**/*', (route) => {
    const req = route.request();
    let u;
    try { u = new URL(req.url()); } catch { blocked.push(`bad-url ${req.method()}`); return route.abort(); }
    if (u.protocol === 'data:' || u.protocol === 'blob:') return route.continue();
    const sameOrigin = admin && u.host === admin.host;
    const local = (u.hostname === '127.0.0.1' || u.hostname === 'localhost' || u.protocol === 'file:') && !admin;
    if (!sameOrigin && !local) { blocked.push(`off-origin ${req.method()}`); return route.abort(); }
    if (/delete|remove|revoke|destroy/i.test(u.pathname)) { blocked.push(`${req.method()} ${u.pathname}`); return route.abort(); }
    const m = req.method();
    if (m === 'GET' || m === 'HEAD') return route.continue();
    if ((allow || []).some(([am, rx]) => am === m && rx.test(u.pathname))) { allowed.push(`${m} ${u.pathname} ${now()}`); return route.continue(); }
    blocked.push(`${m} ${u.pathname}`);
    return route.abort();
  });
}

// A plain (not recorded) context with the same mask, pointer and request guard: for setup and checks.
export async function newCtx(browser, admin, { state, video, allow, blocked = [], allowed = [] } = {}) {
  const opts = { viewport: VIEW, deviceScaleFactor: DSF, bypassCSP: true, locale: 'en-US', timezoneId: 'UTC' };
  if (state) opts.storageState = state;
  if (video) opts.recordVideo = { dir: video, size: VIDEO };
  const ctx = await browser.newContext(opts);
  await ctx.addInitScript(liveMask, { pats: admin ? admin.pats : patternsFor([]), block: BLOCK });
  await ctx.addInitScript(zoomPage, { zoom: ZOOM });
  await ctx.addInitScript(pointerOverlay, { ring: 44 });
  await guard(ctx, admin, allow, blocked, allowed);
  return ctx;
}

// Sign in with the demo button only. Returns the storage state (in memory; never written to disk).
export async function signIn(browser, admin) {
  const blocked = [];
  const ctx = await newCtx(browser, admin, { blocked, allow: [['POST', /^\/(dev\/login|v1\/session|auth\/.*|login.*|admin\/login.*)$/]] });
  try {
    const page = await ctx.newPage();
    await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' });
    const btn = page.getByRole('button', { name: /Sign in as Dev Admin \(demo\)/ }).or(page.getByRole('link', { name: /Sign in as Dev Admin \(demo\)/ }));
    if (!(await btn.count())) throw new Error(`no demo sign-in button on ${new URL(page.url()).pathname}`);
    await btn.first().click();
    await page.waitForLoadState('networkidle');
    for (let i = 0; i < 40 && !/^\/admin\/?$/.test(new URL(page.url()).pathname); i++) await sleep(250);
    const r = await page.request.get(admin.base + '/v1/session', { failOnStatusCode: false, maxRedirects: 0 });
    if (r.status() !== 200) throw new Error(`sign-in did not take (session ${r.status()}, at ${new URL(page.url()).pathname}, blocked ${blocked.join('; ')})`);
    return await ctx.storageState();
  } finally { await ctx.close(); }
}

// Sign out ("Sign out securely") and check the session endpoint answers 401.
export async function signOut(browser, admin, state) {
  const ctx = await newCtx(browser, admin, { state, allow: [['POST', /^\/(logout|signout|sign-out|auth\/.*|v1\/session.*|admin\/.*logout.*|admin\/sign-?out.*)$/]] });
  try {
    const page = await ctx.newPage();
    await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' });
    const btn = page.getByRole('button', { name: /Sign out securely/ }).or(page.getByRole('link', { name: /Sign out securely/ }));
    if (await btn.count()) { await btn.first().click(); await page.waitForLoadState('networkidle'); }
    const r = await page.request.get(admin.base + '/v1/session', { failOnStatusCode: false, maxRedirects: 0 });
    return { signed_out: r.status() === 401, session_status: r.status() };
  } finally { await ctx.close(); }
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export async function openTake(browser, admin, { name, out, state, allow } = {}) {
  if (!name || !out) throw new Error('openTake needs name and out');
  const dir = path.join(out, `take-${name}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const blocked = []; const allowed = [];
  const ctx = await newCtx(browser, admin, { state, video: dir, allow, blocked, allowed });
  const tCtx = Date.now();
  const page = await ctx.newPage();
  const t0 = Date.now(); // the video starts with the page; finish() calibrates the exact offset from the file
  const pats = admin ? admin.pats : patternsFor([]);
  const marks = {}; const prechecks = []; let bad = false; let readyAt = null;
  let pos = { x: VIEW.width * 0.62, y: VIEW.height * 0.58 };
  const ms = () => Date.now() - t0;

  const center = async (target) => {
    if (target && typeof target.x === 'number') return target;
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    await loc.waitFor({ state: 'visible', timeout: 15000 });
    const b = await loc.boundingBox();
    if (!b) throw new Error('target has no box');
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const take = {
    page, ctx, dir, marks,
    ms,
    async ready(minMs = 1000) {
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.evaluate((p) => window.__vsPointer && window.__vsPointer.at(p.x, p.y), pos).catch(() => {});
      const wait = Math.max(0, minMs - ms()); if (wait) await sleep(wait);
      readyAt = ms();
      await take.check('ready');
    },
    async mark(label) { marks[label] = ms(); return marks[label]; },
    // The key moment: call it once the result is on screen (wait for its locator first); it waits `settle` ms more so
    // the frame at the mark shows the result (smoke 2026-12-15: a mark taken right after mouse-up came one frame early).
    async key(label = 'key', { settle = 300 } = {}) { await sleep(settle); await take.check(`key:${label}`); marks[`key:${label}`] = ms(); return marks[`key:${label}`]; },
    async hold(n) { await sleep(n); },
    async glide(target, { duration = 750, steps = 25 } = {}) {
      const to = await center(target);
      const from = { ...pos };
      for (let i = 1; i <= steps; i++) {
        const k = ease(i / steps);
        const p = { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
        await page.mouse.move(p.x, p.y);
        await sleep(duration / steps);
      }
      pos = to;
      return to;
    },
    async click(target, opts = {}) {
      await take.glide(target, opts);
      await sleep(120);
      marks._last_press = ms();
      await page.mouse.down(); await sleep(90); await page.mouse.up();
    },
    async type(target, text, { delay = 70, clear = true } = {}) {
      await take.click(target);
      const loc = typeof target === 'string' ? page.locator(target).first() : target;
      if (clear) { await loc.fill(''); }
      await loc.pressSequentially(text, { delay });
    },
    async scroll(target, { duration = 800, block = 'center', offset = 0 } = {}) {
      let y;
      if (typeof target === 'number') y = target;
      else {
        const loc = typeof target === 'string' ? page.locator(target).first() : target;
        y = await loc.evaluate((el, b) => {
          const r = el.getBoundingClientRect();
          const top = r.top + window.scrollY;
          return b === 'start' ? top : top - (window.innerHeight - r.height) / 2;
        }, block);
      }
      await page.evaluate(([to, d, off]) => new Promise((res) => {
        const from = window.scrollY; const max = document.documentElement.scrollHeight - window.innerHeight;
        const dest = Math.max(0, Math.min(max, to + off)); const t1 = performance.now();
        const e = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = (t) => { const k = Math.min(1, (t - t1) / d); window.scrollTo(0, from + (dest - from) * e(k)); if (k < 1) requestAnimationFrame(step); else res(); };
        requestAnimationFrame(step);
      }), [y, duration, offset]);
    },
    // Pre-check: vmask.maskCheck plus the hunt's maskPage(mask:false). Anything readable marks the take bad.
    async check(label) {
      let a = []; let b = [];
      try { a = await page.evaluate(maskCheck, { pats }); b = await page.evaluate(maskPage, { hosts: [], mask: false }); } catch (e) { a = [`check-failed:${String(e.message).slice(0, 40)}`]; }
      const names = [...new Set([...a, ...b.map((x) => x.split(':')[0])])];
      prechecks.push({ label, at_ms: ms(), count: names.length, patterns: names });
      if (names.length) bad = true;
      return names;
    },
    async finish({ keepBad = false } = {}) {
      await take.check('end').catch(() => {});
      const video = page.video();
      await ctx.close();
      let vpath = null;
      try { vpath = await video.path(); } catch { /* none */ }
      const file = vpath ? path.join(dir, `take-${name}.webm`) : null;
      if (vpath && fs.existsSync(vpath)) fs.renameSync(vpath, file);
      const info = {
        name, video: file && fs.existsSync(file) ? file : null, recorded: now(),
        view: VIEW, device_scale_factor: DSF, zoom: ZOOM, video_size: VIDEO, page_opened_ms_after_context: t0 - tCtx,
        ready_ms: readyAt, marks,
        // Video time = mark - 65 ms (two smoke calibrations 2026-12-15: a colour change set at a mark showed in the video
        // 51-93 ms earlier; frames are 40 ms apart). Cut pieces with marks_video_s.
        video_minus_mark_ms: VIDEO_MINUS_MARK_MS,
        marks_video_s: Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, Math.max(0, (v + VIDEO_MINUS_MARK_MS) / 1000)])),
        prechecks, precheck_total: prechecks.reduce((n, p) => n + p.count, 0),
        blocked_requests: blocked, allowed_requests: allowed, bad,
      };
      if (bad && !keepBad && info.video) { fs.rmSync(info.video, { force: true }); info.video = null; info.thrown_away = 'something was readable before the mask'; }
      const text = JSON.stringify(info, null, 1);
      if (leaks(text, pats).length) throw new Error(`take.json would hold: ${leaks(text, pats).join(',')}`);
      fs.writeFileSync(path.join(dir, 'take.json'), text);
      return info;
    },
  };
  return take;
}

// ---------------- CLI ----------------
async function recon(outDir, paths) {
  fs.mkdirSync(outDir, { recursive: true });
  const admin = readAdmin();
  const browser = await launch();
  let state = null; const res = { at: now(), pages: [] };
  try {
    state = await signIn(browser, admin);
    for (const p of paths) {
      const ctx = await newCtx(browser, admin, { state });
      const page = await ctx.newPage();
      const r = await page.goto(admin.base + p, { waitUntil: 'networkidle' });
      await sleep(400);
      const left = await page.evaluate(maskCheck, { pats: admin.pats });
      const sum = await page.evaluate(() => {
        const pick = (sel, n = 40) => [...document.querySelectorAll(sel)].slice(0, n).map((e) => (e.innerText || e.value || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 140)).filter(Boolean);
        const forms = [...document.querySelectorAll('form')].map((f) => ({ action: (f.getAttribute('action') || '').replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, '<id>'), method: f.method,
          fields: [...f.querySelectorAll('input:not([type=hidden]),select,textarea,button')].map((e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.name ? '[name=' + e.name + ']' : ''}${e.type ? '(' + e.type + ')' : ''}${e.tagName === 'BUTTON' ? ' "' + e.innerText.trim().slice(0, 40) + '"' : ''}`) }));
        return { title: document.title, h1: pick('h1'), h2: pick('h2'), h3: pick('h3', 60), buttons: pick('button'), links: pick('a', 80), labels: pick('label', 60), forms, height: document.documentElement.scrollHeight };
      });
      const file = `recon${p.replace(/[^a-z0-9]+/gi, '-')}.png`;
      let shot = null;
      if (!left.length) { await page.screenshot({ path: path.join(outDir, file), fullPage: sum.height < 4000 }); shot = file; }
      res.pages.push({ path: p, status: r ? r.status() : null, final_path: new URL(page.url()).pathname, readable_before_shot: left, shot, ...sum });
      await ctx.close();
    }
  } finally {
    if (state) res.sign_out = await signOut(browser, admin, state).catch((e) => ({ error: e.message }));
    await browser.close();
  }
  const text = JSON.stringify(res, null, 1);
  const hit = leaks(text, admin.pats);
  fs.writeFileSync(path.join(outDir, 'recon.json'), hit.length ? rawMask(text, admin.pats) : text);
  console.log(`recon: ${res.pages.length} pages, leaks masked: ${hit.join(',') || 'none'}, sign-out: ${JSON.stringify(res.sign_out)}`);
}

// Workspace name and whether company sign-in is saved (names and yes/no only).
export async function readState(browser, admin, state) {
  const ctx = await newCtx(browser, admin, { state });
  try {
    const page = await ctx.newPage();
    await page.goto(admin.base + '/admin/workspace', { waitUntil: 'networkidle' });
    const ws = await page.evaluate(() => {
      const inp = document.querySelector('input[name=name], input[name=display_name], input#workspace-name, input[name=workspace_name]');
      return inp ? inp.value : null;
    });
    await page.goto(admin.base + '/admin/sso', { waitUntil: 'networkidle' });
    const sso = await page.evaluate(() => ({
      test_link: [...document.querySelectorAll('a,button')].some((e) => /Test company sign-in/i.test(e.innerText)),
      remove_heading: [...document.querySelectorAll('h1,h2,h3,h4')].some((e) => /Remove company sign-in/i.test(e.innerText)),
    }));
    return { workspace_name: ws, company_sign_in_saved: sso.test_link || sso.remove_heading, sso };
  } finally { await ctx.close(); }
}

async function stateCli(outFile) {
  const admin = readAdmin(); const browser = await launch(); let st = null; let out = {};
  try { st = await signIn(browser, admin); out = await readState(browser, admin, st); }
  finally { if (st) out.sign_out = await signOut(browser, admin, st).catch((e) => ({ error: e.message })); await browser.close(); }
  const text = JSON.stringify({ at: now(), ...out }, null, 1);
  if (leaks(text, admin.pats).length) throw new Error('state would hold a private value');
  fs.writeFileSync(outFile, text); console.log(text);
}

async function smoke(pageUrl, outDir) {
  const browser = await launch();
  try {
    const take = await openTake(browser, null, { name: 'smoke', out: outDir });
    await take.page.goto(pageUrl);
    await take.ready(1200);
    await take.mark('start');
    await take.glide('#box');
    await take.click('#btn');
    await take.key('clicked');
    await take.hold(600);
    await take.scroll('#bottom', { duration: 800 });
    await take.mark('scrolled');
    await take.hold(1200);
    const info = await take.finish();
    console.log(JSON.stringify({ video: info.video, marks: info.marks, precheck_total: info.precheck_total }));
  } finally { await browser.close(); }
}

if (process.argv[1] && url.pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [cmd, ...rest] = process.argv.slice(2);
  const run = cmd === 'recon' ? recon(rest[0], rest.slice(1)) : cmd === 'state' ? stateCli(rest[0]) : cmd === 'smoke' ? smoke(rest[0], rest[1]) : Promise.reject(new Error('usage: recon|state|smoke'));
  run.catch((e) => { console.error(String(e && e.message ? e.message : e).slice(0, 300)); process.exit(1); });
}
