// Sprint 12 update videos, video 1 ("The installer"): the live takes of beats 1.1 and 1.4 on the installer's own
// 127.0.0.1 pages, from a separate headless Chrome with its own empty profile (rec-installer.mjs). Never the installer's
// own window or profile, never its .dpapi files. Windows Node, run from C:\Users\Admin\AppData\Local\Temp\vs12-v1\
// (copy this file there beside rec-installer.mjs, vmask.mjs and mask.mjs).
//
//   node shots-v1.mjs prep      <base> <out>   Welcome -> Access Leorna -> Scaleway tile (the one POST /install/start),
//                                              then waits up to 240 s for the picker (the sign-in runs in the
//                                              installer's own window; if it is asked for, nothing more is pressed)
//   node shots-v1.mjs recon     <base> <out>   the picker, read only: names, marks, region, masked pictures
//   node shots-v1.mjs pick      <base> <out>   take "pick": beat 1.1's choreography, no Install press (rehearsal/retake)
//   node shots-v1.mjs take      <base> <out>   take "1.1-1.4": beat 1.1, then the ONE Install press on "Default"
//                                              (guarded), then the installed page (beat 1.4)
//   node shots-v1.mjs installed <base> <out>   take "inst": the installed page only, GET only (retake of 1.4's 2nd part)
//
// <base> is http://127.0.0.1:<port> (started-vid-look.json); <out> a Windows folder. Every take writes
// <out>\takes\take-<name>\frames + take.json (rec-installer.mjs); this script appends masked lines to <out>\v1-log.jsonl.
// Guard for the Install press (plan, V1 task 3): the chosen entry is exactly "Default" and carries "· Leorna installed",
// the "already installed" line shows, the region is fr-par; only then armSelect() allows the ONE POST /install/select.
// Nothing here ever goes near Delete instance: the pointer is kept off the Delete box, no /install/delete,
// /install/retry or /install/domain/* request can pass the route guard, and no form on the installed page is used.
import fs from 'node:fs';
import path from 'node:path';
import { launchWin, openCastTake, winPatterns } from './rec-installer.mjs';
import { rawMask, leaks } from './vmask.mjs';

const [mode, base, out] = process.argv.slice(2);
if (!['prep', 'recon', 'pick', 'take', 'installed'].includes(mode) || !/^http:\/\/127\.0\.0\.1:\d+$/.test(base || '') || !out) {
  console.error('usage: node shots-v1.mjs <prep|recon|pick|take|installed> http://127.0.0.1:<port> <out folder>');
  process.exit(2);
}
fs.mkdirSync(out, { recursive: true });
const TAKES = path.join(out, 'takes');
fs.mkdirSync(TAKES, { recursive: true });
const pats = winPatterns();
const serverRules = pats.filter((p) => p[0] === 'server').length;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const now = () => new Date().toISOString();
const LOG = path.join(out, 'v1-log.jsonl');
const log = (row) => {
  const line = rawMask(JSON.stringify({ at: now(), mode, ...row }), pats);
  fs.appendFileSync(LOG, line + '\n');
  console.log(line);
};
const WANT = 'Default';
const MARK = ' · Leorna installed';

// ---- page readers (no ids or values ever leave the page) ----
const pickerFacts = (page) => page.evaluate(([want, mark]) => {
  const s = document.getElementById('project');
  if (!s) return { picker: false };
  const opts = [...s.options].filter((o) => o.value);
  const base = (o) => (o.textContent.endsWith(mark) ? o.textContent.slice(0, -mark.length) : o.textContent);
  const named = opts.filter((o) => base(o) === want);
  const r = document.getElementById('region');
  const vis = (id) => { const e = document.getElementById(id); return !!e && !e.hidden && e.offsetParent !== null; };
  const btn = document.getElementById('install-btn');
  return {
    picker: true,
    offered: opts.length,
    names: opts.map((o) => o.textContent),
    marked: opts.filter((o) => o.hasAttribute('data-installed')).length,
    exact: named.length,
    want_marked: named.length === 1 && named[0].hasAttribute('data-installed') && named[0].textContent.endsWith(mark),
    want_index: named.length === 1 ? [...s.options].indexOf(named[0]) : -1,
    selected_index: s.selectedIndex,
    selected_is_want: named.length === 1 && s.selectedIndex === [...s.options].indexOf(named[0]),
    placeholder: s.options[s.selectedIndex] ? s.options[s.selectedIndex].textContent : null,
    region: r ? r.value : null,
    installed_line: vis('project-installed'),
    check_failed_line: vis('project-check-failed'),
    install_disabled: btn ? btn.hasAttribute('disabled') : null,
    label: (document.getElementById('install-label') || {}).textContent || null,
  };
}, [WANT, MARK]);

const pressState = (page) => page.evaluate(() => {
  const t = (id) => { const e = document.getElementById(id); return e ? e.textContent.trim() : ''; };
  const shown = (id) => { const e = document.getElementById(id); return !!e && /\bshow\b/.test(e.className); };
  return { label: t('install-label'), note: shown('install-note') ? t('install-note') : '', err: shown('install-err') ? t('install-err') : '' };
});

async function openPicker(take) {
  const { page } = take;
  page.setDefaultNavigationTimeout(15000);
  await page.goto(base + '/install/select');
  await page.locator('#project option[data-installed], #project option[value]:not([value=""])').first().waitFor({ state: 'attached', timeout: 15000 });
  // The camera: the page centres its card in 100vh, which the 1.5 body zoom makes 1620 px, so at the top the card's
  // lower half is below the frame. Scroll (before anything is used) so the card's top sits 50 px from the top: heading,
  // box, lines, region and Install all stay above the caption pill (rows 912-1032).
  const y = await page.evaluate(() => { const c = document.querySelector('.card'); const t = c.getBoundingClientRect().top + scrollY - 50; window.scrollTo(0, Math.max(0, t)); return scrollY; });
  page.setDefaultNavigationTimeout(2500); // the picker keeps an EventSource open: networkidle never comes, don't wait 30 s
  await take.ready(600);
  page.setDefaultNavigationTimeout(15000);
  await take.glide({ x: 1480, y: 330 }, { duration: 200 });
  await take.hold(700);
  log({ step: 'picker-camera', scrollY: Math.round(y) });
}

// Beat 1.1: "Choose a project…" and Install dimmed; the pointer goes to the box; the list opens (size = entries, as the
// 2026-12-15 pictures did: a native dropdown cannot be filmed); pick "Default"; the "already installed" line appears
// (key, list still open, so the frame shows the names, the marks and the line); the box closes.
async function beat11(take) {
  const { page } = take;
  const f0 = await pickerFacts(page);
  log({ step: '1.1-before', ...f0 });
  if (!f0.picker || f0.exact !== 1) throw new Error(`STOP: ${f0.exact} projects are named exactly "${WANT}"`);
  if (f0.selected_index !== 0 || !f0.install_disabled) throw new Error('STOP: the picker does not start on "Choose a project…" with Install dimmed');
  await take.mark('start');
  await take.hold(700);
  await take.glide('#project', { duration: 700 });
  await take.hold(150);
  await page.evaluate(() => { const s = document.getElementById('project'); s.size = [...s.options].filter((o) => o.value).length; });
  await take.mark('list-open');
  await take.hold(1500);
  // click the entry to the right of its words (not on them), so the ring never covers "· Leorna installed"
  const ob = await page.locator('#project option').nth(f0.want_index).boundingBox();
  await take.click({ x: Math.round(ob.x + ob.width * 0.62), y: Math.round(ob.y + ob.height / 2) }, { duration: 650 });
  await take.hold(150);
  let f1 = await pickerFacts(page);
  if (!f1.selected_is_want) {
    // the click did not select it (should not happen): select by index, same change event as a pick
    await page.locator('#project').selectOption({ index: f0.want_index });
    await take.hold(150);
    f1 = await pickerFacts(page);
    log({ step: '1.1-select-fallback', selected_is_want: f1.selected_is_want });
  }
  await page.locator('#project-installed').waitFor({ state: 'visible', timeout: 3000 });
  await take.key('installed-line', { settle: 350 });
  await take.hold(700);
  await page.evaluate(() => { const s = document.getElementById('project'); s.size = 1; s.removeAttribute('size'); });
  await take.mark('list-closed');
  f1 = await pickerFacts(page);
  log({ step: '1.1-after', ...f1 });
  return f1;
}

// The installed page: pre-scroll so the custom-domain status line and the six tiles are in view, rest the pointer on
// the status line (checked: neither before nor after the scroll is it over the Delete box), hold, one eased scroll down
// to the Delete box, hold.
async function installedPart(take, { navigate = true, camera = 'status' } = {}) {
  const { page } = take;
  if (navigate) {
    await page.goto(base + '/installed', { waitUntil: 'load' });
  }
  await page.locator('.grid .tile').first().waitFor({ state: 'visible', timeout: 15000 });
  const geo = await page.evaluate(() => {
    const r = (sel) => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return { top: b.top + scrollY, bottom: b.bottom + scrollY, left: b.left, right: b.right, h: b.height }; };
    const tiles = [...document.querySelectorAll('.grid .tile')].map((t) => (t.querySelector('.ttl') || {}).textContent || '');
    const st = document.querySelector('.domain-status');
    return {
      ih: innerHeight, sh: document.documentElement.scrollHeight, status: r('.domain-status'), status_text: st ? st.textContent.trim() : null,
      card: r('#company-domain'), grid: r('.grid'), danger: r('.danger-zone'), tiles,
      danger_text: ((document.querySelector('.danger-zone p') || {}).textContent || '').trim(),
      h1: ((document.querySelector('h1') || {}).textContent || '').trim(),
    };
  });
  const max = Math.max(0, geo.sh - geo.ih);
  const anchor = geo.status || geo.card || geo.grid;
  let firstY = anchor.top - 120;
  if (geo.grid.bottom - firstY > geo.ih - 40) firstY = geo.grid.bottom - geo.ih + 40;
  firstY = Math.round(Math.max(0, Math.min(max, firstY)));
  if (camera === 'top') firstY = 0; // retake: open on "Leorna is installed", then one eased scroll to the tiles and the Delete box
  const finalY = max;
  await page.evaluate((y) => window.scrollTo(0, y), firstY);
  // pointer rest: on the status line (or the domain card heading), only if it is off the Delete box both before and after
  const restDoc = geo.status ? { x: geo.status.left + 150, y: (geo.status.top + geo.status.bottom) / 2 } : { x: geo.grid.left + 200, y: geo.grid.top - 60 };
  const rest = { x: restDoc.x, y: restDoc.y - firstY };
  const afterDocY = rest.y + finalY;
  const safe = rest.y > 40 && rest.y < geo.ih - 40 && afterDocY < geo.danger.top - 30 && restDoc.y < geo.danger.top - 30;
  const margin = { x: Math.min(1860, geo.danger.right + 120), y: Math.round(geo.ih * 0.45) };
  log({ step: 'installed-geometry', h1: geo.h1, status_text: geo.status_text, tiles: geo.tiles, danger_text_has_keys: /access keys of this project/.test(geo.danger_text), ih: geo.ih, sh: geo.sh, firstY, finalY, rest_safe: safe });
  await take.hold(900); // the screencast restarts on load; let the new page's frames arrive
  await take.mark('inst-in');
  if (camera === 'top') {
    // hold on the top, one eased scroll to the bottom (tiles, status line, Delete box sentence), then the ring rests
    // just right of the words "Managed MongoDB" (beside them, never on them; far from the Delete box)
    await take.hold(900);
    await take.scroll(finalY, { duration: 1300 });
    await take.mark('scrolled');
    const tb = await page.evaluate(() => {
      const t = [...document.querySelectorAll('.grid .tile .ttl')].find((e) => e.textContent.trim() === 'Managed MongoDB');
      if (!t) return null; const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect();
      const d = document.querySelector('.danger-zone').getBoundingClientRect();
      return { x: b.right + 48, y: (b.top + b.bottom) / 2, dangerTop: d.top };
    });
    const spot = tb && tb.y < tb.dangerTop - 60 ? { x: tb.x, y: tb.y } : margin;
    await take.glide(spot, { duration: 700 });
    await take.mark('rest');
    await take.key('delete-box', { settle: 400 });
    await take.hold(4300);
    const end = await page.evaluate(() => { const p = document.getElementById('__vs_ptr'); const x = parseFloat(p.style.left); const y = parseFloat(p.style.top); const e = document.elementFromPoint(x, y); return { y: scrollY, ptrOnDanger: !!(e && e.closest('.danger-zone')) }; });
    log({ step: 'installed-end', camera, scrollY: end.y, pointer_on_delete_box: end.ptrOnDanger, rest_beside_mongodb: !!tb });
    if (end.ptrOnDanger) throw new Error('the pointer ended on the Delete box: take not used');
    return geo;
  }
  await take.hold(500);
  await take.glide(safe ? rest : margin, { duration: 800 });
  await take.mark('rest');
  await take.hold(1500);
  await take.scroll(finalY, { duration: 1000 });
  await take.mark('scrolled');
  await take.key('delete-box', { settle: 400 });
  await take.hold(4200);
  const end = await page.evaluate(() => ({ y: scrollY, ptrOnDanger: (() => { const p = document.getElementById('__vs_ptr'); if (!p) return null; const x = parseFloat(p.style.left); const y = parseFloat(p.style.top); const e = document.elementFromPoint(x, y); return !!(e && e.closest('.danger-zone')); })() }));
  log({ step: 'installed-end', scrollY: end.y, pointer_on_delete_box: end.ptrOnDanger });
  if (end.ptrOnDanger) throw new Error('the pointer ended on the Delete box: take not used');
  return geo;
}

async function main() {
  log({ step: 'begin', server_rules: serverRules });
  if (serverRules < 2) throw new Error('STOP: the server address rules were not read; nothing is filmed without them');
  const browser = await launchWin();
  let info = null;
  let exit = 0;
  try {
    if (mode === 'prep') {
      const take = await openCastTake(browser, { name: 'prep', out: TAKES, base, pats, limits: { '/install/start': 1 } });
      const { page } = take;
      try {
        page.setDefaultNavigationTimeout(15000);
        await page.goto(base + '/');
        await take.hold(1200);
        const home = await page.evaluate(() => ({ h1: ((document.querySelector('h1') || {}).textContent || '').trim(), access: [...document.querySelectorAll('a')].filter((a) => a.textContent.trim() === 'Access Leorna').length }));
        log({ step: 'welcome', ...home });
        if (home.access !== 1) throw new Error('STOP: the first page has no single "Access Leorna" link');
        await page.getByRole('link', { name: 'Access Leorna' }).click();
        await page.waitForURL(base + '/providers');
        await take.hold(800);
        await page.locator('#tile-scaleway').click();
        log({ step: 'scaleway-tile', pressed: true, posts: take.posts() });
        const t0 = Date.now();
        let ready = false;
        while (Date.now() - t0 < 240000) {
          const r = await take.ctx.request.get(base + '/install/select', { maxRedirects: 0, failOnStatusCode: false }).catch(() => null);
          if (r && r.status() === 200) {
            const b = await r.text();
            if (/Where should Leorna live\?/.test(b) && /<option value="[^"]+"/.test(b.replace(/<select id="region"[\s\S]*?<\/select>/, ''))) { ready = true; break; }
          }
          await sleep(3000);
        }
        const status = await page.evaluate(() => ((document.getElementById('status-msg') || {}).textContent || '').trim()).catch(() => null);
        log({ step: 'sign-in', picker_ready: ready, seconds: Math.round((Date.now() - t0) / 1000), providers_status: status });
        if (!ready) { exit = 5; throw new Error('STOP: no picker after 240 s (the Scaleway sign-in is asked for): fallback stills'); }
      } finally {
        info = await take.finish();
      }
    } else if (mode === 'recon') {
      const take = await openCastTake(browser, { name: 'recon', out: TAKES, base, pats, limits: {} });
      const { page } = take;
      try {
        await openPicker(take);
        const f = await pickerFacts(page);
        log({ step: 'recon-picker', ...f });
        const pics = [];
        const shot = async (name) => {
          const left = await take.check(`shot:${name}`);
          if (left.length) throw new Error(`readable before the picture ${name}: ${left.join(',')}`);
          const file = path.join(out, `recon-${name}.png`);
          await page.screenshot({ path: file });
          pics.push(path.basename(file));
        };
        await shot('picker');
        await page.evaluate(() => { const s = document.getElementById('project'); s.size = [...s.options].filter((o) => o.value).length; });
        await take.hold(300);
        const boxes = await page.evaluate(() => [...document.querySelectorAll('#project option')].map((o) => { const b = o.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; }));
        const sel = await page.locator('#project').boundingBox();
        const btn = await page.locator('#install-btn').boundingBox();
        log({ step: 'recon-boxes', options: boxes, select: sel, install: btn });
        await shot('list-open');
        await page.evaluate(() => { const s = document.getElementById('project'); s.size = 1; s.removeAttribute('size'); });
        log({ step: 'recon-pictures', pics });
      } finally {
        info = await take.finish();
      }
    } else if (mode === 'pick') {
      const take = await openCastTake(browser, { name: 'pick', out: TAKES, base, pats, limits: {} });
      try {
        await openPicker(take);
        await beat11(take);
        await take.hold(2600);
      } finally {
        info = await take.finish();
      }
    } else if (mode === 'take') {
      // one Install press per installer run, ever: refuse when an earlier take (or its guard log line) exists
      const g = path.join(TAKES, 'guard.log');
      if (fs.existsSync(path.join(TAKES, 'take-1.1-1.4')) || (fs.existsSync(g) && /POST \/install\/select/.test(fs.readFileSync(g, 'utf8').split('\n').filter((l) => /allowed=/.test(l)).map((l) => l.split('blocked=')[0]).join('\n')))) {
        exit = 10; throw new Error('STOP: an Install press was already made from this folder: use pick / installed for retakes');
      }
      const take = await openCastTake(browser, { name: '1.1-1.4', out: TAKES, base, pats, limits: { '/install/select': 1 } });
      const { page } = take;
      try {
        await openPicker(take);
        const f1 = await beat11(take);
        await take.hold(2400);
        // ---- beat 1.4: the ONE Install press, only on the exact guard ----
        const guard = { exact_default: f1.exact === 1, default_marked: f1.want_marked, default_chosen: f1.selected_is_want, installed_line: f1.installed_line, region_fr_par: f1.region === 'fr-par', label: f1.label, posts_before: take.posts() };
        const ok = guard.exact_default && guard.default_marked && guard.default_chosen && guard.installed_line && guard.region_fr_par && guard.label === 'Install Leorna' && !Object.keys(guard.posts_before).length;
        log({ step: 'install-guard', ok, ...guard });
        if (!ok) { exit = 6; throw new Error('STOP: the Install guard is not met: nothing pressed (fallback stills for 1.4)'); }
        await take.mark('p14');
        take.armSelect();
        await take.click('#install-btn', { duration: 700 });
        await take.mark('press');
        let last = '';
        let note = null; let err = null;
        const tp = Date.now();
        while (Date.now() - tp < 150000) {
          const s = await pressState(page);
          const k = JSON.stringify(s);
          if (k !== last) { last = k; log({ step: 'after-press', secs: +((Date.now() - tp) / 1000).toFixed(1), ...s }); }
          if (s.err) { err = s.err; break; }
          if (s.note) { note = s.note; break; }
          await sleep(250);
        }
        if (Date.now() - tp < 1500) await take.hold(1500 - (Date.now() - tp));
        await take.mark('after-press-1.5s');
        log({ step: 'press-result', note, err, posts: take.posts() });
        if (err || !note || !/already installed/i.test(note)) { exit = 7; throw new Error('STOP: the press did not say "already installed": no installed page filmed from this take'); }
        await take.key('note', { settle: 300 });
        // park the pointer in the right margin (off the content) before the navigation, so the ring never lands on
        // the installed page's Delete box
        await take.glide({ x: 1830, y: 520 }, { duration: 600 });
        // the flow sets the installed state, then moves its own window: wait until /installed carries the state
        const tw = Date.now();
        let stateSet = false;
        while (Date.now() - tw < 150000) {
          const r = await take.ctx.request.get(base + '/installed', { failOnStatusCode: false }).catch(() => null);
          if (r && r.status() === 200) { const b = await r.text(); if (/id="cp-url"[^>]*value="[^"]+"/.test(b) || /value="[^"]+"[^>]*id="cp-url"/.test(b)) { stateSet = true; break; } }
          await sleep(1000);
        }
        log({ step: 'installed-state', set: stateSet, seconds: Math.round((Date.now() - tw) / 1000) });
        if (!stateSet) { exit = 8; throw new Error('STOP: the installed state never showed: 1.4 falls back to stills'); }
        await installedPart(take);
      } finally {
        info = await take.finish();
      }
    } else if (mode === 'installed') {
      const take = await openCastTake(browser, { name: 'inst', out: TAKES, base, pats, limits: {} });
      try {
        take.page.setDefaultNavigationTimeout(15000);
        await take.page.goto(base + '/');
        await take.hold(300);
        await take.glide({ x: 1830, y: 520 }, { duration: 300 });
        await installedPart(take, { camera: 'top' });
      } finally {
        info = await take.finish();
      }
    }
  } catch (e) {
    exit = exit || 1;
    log({ step: 'error', error: String(e.message || e).slice(0, 300) });
  } finally {
    await browser.close().catch(() => {});
  }
  if (info) {
    const sum = { take: info.name, frames: info.frames, navigations: info.navigations, final_path: info.final_path, precheck_total: info.precheck_total, bad: info.bad, thrown_away: info.thrown_away || null, allowed: info.allowed_requests.map((a) => a.split(' ').slice(0, 2).join(' ')), blocked: info.blocked_requests, posts: info.posts, marks_rel_s: info.marks_rel_s };
    log({ step: 'take-summary', ...sum });
    if (info.bad) exit = exit || 4;
  }
  const leftovers = leaks(fs.readFileSync(LOG, 'utf8'), pats);
  if (leftovers.length) { console.error('log still matches: ' + leftovers.join(',')); exit = exit || 9; }
  fs.writeFileSync(path.join(out, `exit-${mode}.txt`), String(exit));
  process.exit(exit);
}

main().catch((e) => { console.error(String(e.message || e).slice(0, 300)); process.exit(1); });
