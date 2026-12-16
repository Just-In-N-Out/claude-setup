// Sprint 12 update videos, VIDEO 2 "Signing in and clear errors": the four admin takes, their checks and pieces.json.
//
//   node shots-v2.mjs recon                 masked viewport pictures + element positions (signs in, reads only, signs out)
//   node shots-v2.mjs 2.1|2.2|2.4           one take each (2.2 and 2.4 send one refused form; nothing is saved)
//   flock -w 120 ~/.hermes/plans/leorna/live/sprint12-live.lock env V2_LIVE_LOCK=held node shots-v2.mjs 2.3
//                                           beat 2.3 under the live lock: a second, unfilmed browser renames the
//                                           workspace to "Leorna Demo"; the filmed save is held; then the name is put
//                                           back to the original one (setup.json) and read back
//   node shots-v2.mjs state                 workspace name + company sign-in saved yes/no (names only)
//   node shots-v2.mjs pieces                ~/.cache/vs12/v2/pieces.json from the takes' take.json files
//
// Uses the video-2 copy of the admin recorder, ~/.cache/vs12/v2/rec-admin.mjs (one change in its pre-check: see its
// head). Every run signs out in `finally` and checks the session answers 401. The address stays in memory: nothing
// here prints or writes it. Request guard: same-origin GETs; POSTs only where a beat lists them; never a delete or
// remove path, never Company sign-in's "remove" form.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const HOME = process.env.HOME || '/home/justin';
const WORK = `${HOME}/.cache/vs12/v2`;
const TAKES = `${WORK}/takes`;
const PLAN_DIR = path.dirname(path.dirname(url.fileURLToPath(import.meta.url)));
const { launch, readAdmin, signIn, signOut, newCtx, openTake, readState } = await import(url.pathToFileURL(`${WORK}/rec-admin.mjs`).href);
const { leaks, maskCheck } = await import(url.pathToFileURL(`${PLAN_DIR}/scripts/vmask.mjs`).href);

const ORIGINAL = JSON.parse(fs.readFileSync(`${PLAN_DIR}/setup.json`, 'utf8')).demo_data.workspace_original_name; // "Dev Admin"
const OTHER_NAME = 'Leorna Demo';   // the off-camera rename (plan, beat 2.3)
const TYPED_NAME = 'Acme Engineering';
const TEAM = 'Platform Engineering'; // exists (setup S4)
const SSO_INPUT = { issuer: 'https:/login.example.com', client_id: '   ', client_secret: '   ', allowed_domains: 'acme' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const now = () => new Date().toISOString();
const LOG = `${WORK}/shots.log`;
let admin = null;
const log = (o) => {
  const line = JSON.stringify({ at: now(), ...o });
  if (admin && leaks(line, admin.pats).length) throw new Error('a log line would hold a private value');
  fs.appendFileSync(LOG, line + '\n'); console.log(line);
};
const pathOf = (page) => new URL(page.url()).pathname;

// ---------------------------------------------------------------- recon (reads only)
async function recon(browser, state) {
  const dir = `${WORK}/recon`; fs.mkdirSync(dir, { recursive: true });
  const out = [];
  const visit = async (name, p, st, sels) => {
    const ctx = await newCtx(browser, admin, st ? { state: st } : {});
    const page = await ctx.newPage();
    await page.goto(admin.base + p, { waitUntil: 'networkidle' });
    await sleep(400);
    const boxes = {};
    for (const [k, s] of Object.entries(sels)) {
      const loc = page.locator(s).first();
      boxes[k] = (await loc.count()) ? await loc.evaluate((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + window.scrollY), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }; }) : null;
    }
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const left = await page.evaluate(maskCheck, { pats: admin.pats });
    const shot = left.length ? null : `${dir}/${name}.png`;
    if (shot) await page.screenshot({ path: shot });
    out.push({ name, path_asked: p, final_path: pathOf(page), height: h, boxes, shot, left });
    await ctx.close();
  };
  await visit('signin', '/admin', null, { h1: 'h1', demo: '#demo-sign-in', notice: '#demo-install-notice' });
  await visit('signedout', '/login?signed_out=1', null, { h1: 'h1', notice: 'text=You are signed out.' });
  await visit('home', '/admin', state, { your_account: 'h2:has-text("Your account")', signout: 'form[action="/admin/logout"] button', pages: 'h2:has-text("Pages")', sso_link: 'a[href="/admin/sso"]', demo_box: '#demo-install-notice' });
  await visit('teams', '/admin/teams', state, { create: 'h2:has-text("Create a team")', input: 'form[action="/admin/teams"] input[name=name]', current: 'h2:has-text("Current teams")' });
  await visit('workspace', '/admin/workspace', state, { rename: 'h2:has-text("Rename workspace")', input: 'input#name', save: 'form[action="/admin/workspace"] button[type=submit]' });
  await visit('sso', '/admin/sso', state, { settings: '#step-settings', issuer: 'input[name=issuer]', save: 'form[action="/admin/sso"] button[type=submit]', test: '#step-settings ~ *' });
  fs.writeFileSync(`${dir}/recon.json`, JSON.stringify(out, null, 1));
  log({ step: 'recon', pages: out.map((o) => ({ name: o.name, final_path: o.final_path, height: o.height, boxes: o.boxes })) });
}

// ---------------------------------------------------------------- 2.1 sign in, demo, sign out (its own session)
async function beat21(browser) {
  const take = await openTake(browser, admin, { name: '2.1', out: TAKES, allow: [['POST', /^\/admin\/logout$/]] });
  const { page } = take;
  let after = null;
  try {
    await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' });
    await page.locator('#demo-sign-in').waitFor({ timeout: 15000 });
    await take.ready(1200);
    await take.mark('start');
    await take.hold(2000);               // the sign-in page while "asks you to sign in, says it is a demo" is spoken
    await take.click('#demo-sign-in', { duration: 650 });
    await take.mark('demo-press');
    await page.waitForURL((u) => new URL(u).pathname === '/admin', { timeout: 15000 });
    await page.locator('form[action="/admin/logout"] button').waitFor({ timeout: 15000 });
    await take.mark('home');
    // cut here (crossfade): the signed-in home, already at "Your account"
    await take.scroll('form[action="/admin/logout"]', { duration: 600, block: 'center' });
    await take.hold(250);
    await take.mark('scrolled');
    await take.click('form[action="/admin/logout"] button', { duration: 450 });
    await take.mark('signout-press');
    await page.waitForURL((u) => new URL(u).pathname === '/login', { timeout: 15000 });
    await page.getByText('You are signed out.').waitFor({ timeout: 15000 });
    await take.key('signed-out');
    await take.hold(2600);
    const r = await page.request.get(admin.base + '/v1/session', { failOnStatusCode: false, maxRedirects: 0 });
    after = r.status();
  } finally {
    const info = await take.finish();
    log({ beat: '2.1', video: info.video ? path.basename(info.video) : null, precheck_total: info.precheck_total, marks: info.marks_video_s, blocked: info.blocked_requests, allowed: info.allowed_requests.map((a) => a.replace(/ \S+$/, '')), session_after_sign_out: after });
  }
}

// ---------------------------------------------------------------- 2.2 duplicate team name
async function beat22(browser, state) {
  const take = await openTake(browser, admin, { name: '2.2', out: TAKES, state, allow: [['POST', /^\/admin\/teams$/]] });
  const { page } = take;
  const countTeam = async () => page.evaluate((t) => [...document.querySelectorAll('td,th,li,div,span,p')].filter((e) => e.children.length === 0 && e.innerText.trim() === t).length, TEAM);
  let before = null; let afterCount = null;
  try {
    await page.goto(admin.base + '/admin/teams', { waitUntil: 'networkidle' });
    before = await countTeam();
    if (before < 1) throw new Error('team Platform Engineering is not listed: stop (a create would add it)');
    await take.ready(1200);
    await take.mark('start');
    await take.hold(400);
    await take.type('form[action="/admin/teams"] input[name=name]', TEAM, { delay: 70 });
    await take.hold(250);
    await take.click('form[action="/admin/teams"] button', { duration: 550 });
    await page.locator('#team-name-error').waitFor({ timeout: 15000 });
    await take.key('refused');
    await take.hold(3600);
    afterCount = await countTeam();
  } finally {
    const info = await take.finish();
    log({ beat: '2.2', video: info.video ? path.basename(info.video) : null, precheck_total: info.precheck_total, marks: info.marks_video_s, blocked: info.blocked_requests, allowed: info.allowed_requests.map((a) => a.replace(/ \S+$/, '')), team_cells_before: before, team_cells_after: afterCount });
  }
}

// ---------------------------------------------------------------- 2.3 renamed meanwhile (live lock held by the caller)
async function readName(page) {
  await page.goto(admin.base + '/admin/workspace', { waitUntil: 'networkidle' });
  return page.evaluate(() => { const h = document.querySelector('section h2'); return h ? h.innerText.trim() : null; });
}
async function renameTo(page, to) {
  await page.goto(admin.base + '/admin/workspace', { waitUntil: 'networkidle' });
  const form = page.locator('form[action="/admin/workspace"]');
  await form.locator('input#name').fill(to);
  await Promise.all([page.waitForLoadState('networkidle'), form.locator('button[type=submit]').click()]);
  await sleep(300);
  return readName(page);
}
async function beat23(browser, state) {
  if (process.env.V2_LIVE_LOCK !== 'held') throw new Error('beat 2.3 runs only under the live lock: flock -w 120 <lock> env V2_LIVE_LOCK=held node shots-v2.mjs 2.3');
  const blocked = []; const allowed = [];
  const side = await newCtx(browser, admin, { state, allow: [['POST', /^\/admin\/workspace$/]], blocked, allowed });
  const sp = await side.newPage();
  const res = { beat: '2.3', original: ORIGINAL };
  let take = null; let info = null;
  try {
    res.name_at_start = await readName(sp);
    if (res.name_at_start !== ORIGINAL) throw new Error('workspace name is not the original at the start: stop, change nothing');
    take = await openTake(browser, admin, { name: '2.3', out: TAKES, state, allow: [['POST', /^\/admin\/workspace$/]] });
    const { page } = take;
    await page.goto(admin.base + '/admin/workspace', { waitUntil: 'networkidle' });
    await take.scroll('h2:has-text("Rename workspace")', { duration: 1, block: 'start', offset: -40 });
    // off camera: someone else renames the workspace while this page is open
    res.side_rename = await renameTo(sp, OTHER_NAME);
    if (res.side_rename !== OTHER_NAME) throw new Error('the off-camera rename did not take');
    await take.ready(1200);
    await take.mark('start');
    await take.hold(300);
    await take.type('input#name', TYPED_NAME, { delay: 70 });
    await take.hold(200);
    await take.click('form[action="/admin/workspace"] button[type=submit]', { duration: 500 });
    await page.locator('#name-changed').waitFor({ timeout: 15000 });
    await take.mark('held');
    await take.hold(150);
    // where the name field will sit once the page is scrolled: the pointer rests just right of it, off every word
    const rest = await page.evaluate(() => {
      const el = document.querySelector('input#name'); const r = el.getBoundingClientRect();
      const h = [...document.querySelectorAll('h2')].find((e) => /Rename workspace/.test(e.innerText));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const to = Math.max(0, Math.min(max, h.getBoundingClientRect().top + window.scrollY - 40));
      return { x: r.right + 150, y: r.top + window.scrollY - to + r.height / 2 };
    });
    await Promise.all([take.scroll('h2:has-text("Rename workspace")', { duration: 750, block: 'start', offset: -40 }), take.glide(rest, { duration: 700 })]);
    await take.mark('scrolled');
    await take.key('held');
    await take.hold(3200);
    res.button = await page.locator('form[action="/admin/workspace"] button[type=submit]').innerText();
    res.name_after_filmed_save = await readName(sp);
  } finally {
    if (take) info = await take.finish();
    // keep the current name (Save name anyway is never pressed), then put the original name back and read it
    try {
      let n = await readName(sp);
      res.name_before_putting_back = n;
      for (let i = 0; i < 2 && n !== ORIGINAL; i++) n = await renameTo(sp, ORIGINAL);
      res.name_at_end = await readName(sp);
      res.put_back = res.name_at_end === ORIGINAL;
    } catch (e) { res.put_back_error = String(e.message).slice(0, 160); }
    res.side_requests = { allowed: allowed.map((a) => a.replace(/ \S+$/, '')), blocked };
    await side.close();
    if (info) Object.assign(res, { video: info.video ? path.basename(info.video) : null, precheck_total: info.precheck_total, marks: info.marks_video_s, blocked: info.blocked_requests, allowed: info.allowed_requests.map((a) => a.replace(/ \S+$/, '')) });
    log(res);
    if (!res.put_back) throw new Error('STOP: the workspace name is not the original one: put it back by hand');
  }
}

// ---------------------------------------------------------------- 2.4 Company sign-in, one sentence per field
async function beat24(browser, state) {
  const before = await readState(browser, admin, state);
  if (before.company_sign_in_saved) throw new Error('company sign-in is saved: stop (the plan expects it unsaved)');
  const take = await openTake(browser, admin, { name: '2.4', out: TAKES, state, allow: [['POST', /^\/admin\/sso$/]] });
  const { page, ctx } = take;
  const refused = [];
  // never the remove form, whatever happens
  await ctx.route('**/admin/sso*', (route) => {
    const r = route.request();
    if (r.method() === 'POST' && /(^|&)kind=(?!save(&|$))/.test(r.postData() || '')) { refused.push('POST /admin/sso kind!=save'); return route.abort(); }
    return route.fallback();
  });
  let fields = null;
  try {
    await page.goto(admin.base + '/admin', { waitUntil: 'networkidle' });
    await take.scroll('h2:has-text("Pages")', { duration: 1, block: 'start', offset: -60 });
    await take.ready(1200);
    await take.mark('start');
    await take.hold(500);
    await take.click('a[href="/admin/sso"]', { duration: 650 });
    await page.waitForURL((u) => new URL(u).pathname === '/admin/sso', { timeout: 15000 });
    await page.locator('#step-settings').waitFor({ timeout: 15000 });
    await take.mark('sso');
    await take.hold(1400);
    await take.mark('cut');
    // off camera (cut out by a crossfade): fill the form with the wrong values and send it once
    const form = page.locator('form[action="/admin/sso"]').filter({ has: page.locator('input[name=issuer]') });
    for (const [k, v] of Object.entries(SSO_INPUT)) await form.locator(`input[name=${k}]`).fill(v);
    await take.scroll(form.locator('button[type=submit]'), { duration: 400, block: 'center' });
    await take.click(form.locator('button[type=submit]'), { duration: 400 });
    await page.locator('#issuer-error').waitFor({ timeout: 15000 });
    await take.mark('result');
    await take.scroll('#step-settings', { duration: 1, block: 'start', offset: -30 });
    await take.mark('scrolled');
    await take.hold(250);
    await take.glide('#issuer-error', { duration: 700 });
    await take.key('fields');
    await take.hold(3800);
    fields = await page.evaluate(() => [...document.querySelectorAll('p.field-error')].map((p) => ({ id: p.id, text: p.innerText.trim() })));
  } finally {
    const info = await take.finish();
    log({ beat: '2.4', video: info.video ? path.basename(info.video) : null, precheck_total: info.precheck_total, marks: info.marks_video_s, blocked: [...info.blocked_requests, ...refused], allowed: info.allowed_requests.map((a) => a.replace(/ \S+$/, '')), fields });
  }
  const after = await readState(browser, admin, state);
  log({ beat: '2.4', company_sign_in_before: before.sso, company_sign_in_after: after.sso, saved_after: after.company_sign_in_saved });
  if (after.company_sign_in_saved) throw new Error('STOP: company sign-in shows as saved after the take');
}

// ---------------------------------------------------------------- pieces.json
function pieces() {
  const tj = (b) => JSON.parse(fs.readFileSync(`${TAKES}/take-${b}/take.json`, 'utf8'));
  const vid = (b) => `${TAKES}/take-${b}/take-${b}.webm`;
  const dur = JSON.parse(fs.readFileSync(`${WORK}/voice/durations.json`, 'utf8'));
  const len = (b) => 0.4 + dur[b].seconds + 0.6; // build.py: lead-in + line + tail
  // One-take beats: start at the 'start' mark, later only if the result would otherwise get under `after` s on screen.
  const one = (b, keyMark, after) => {
    const m = tj(b).marks_video_s;
    const off = Math.max(0, (m[keyMark] - m.start) - (len(b) - after));
    return { segments: [{ take: vid(b), in_mark: 'start', in_offset: Math.round(off * 1000) / 1000 }], key_mark: keyMark };
  };
  const m4 = tj('2.4').marks_video_s;
  const seg1 = Math.min(3.3, Math.max(2.4, m4.sso - m4.start + 1.0)); // home -> the Company sign-in click -> the page opens
  const off2 = 0.1;                                                     // just after the (instant) scroll to the fields
  const key24 = (seg1 - 0.4) + (m4['key:fields'] - (m4.scrolled + off2));
  const m1 = tj('2.1').marks_video_s;
  const seg21 = Math.max(3.0, m1['demo-press'] - m1.start + 0.45);      // the sign-in page and the demo click
  const key21 = (seg21 - 0.4) + (m1['key:signed-out'] - (m1.scrolled - 0.05));
  const out = { beats: {
    '2.1': { segments: [{ take: vid('2.1'), in_mark: 'start', in_offset: 0, dur: Math.round(seg21 * 1000) / 1000 },
      { take: vid('2.1'), in_mark: 'scrolled', in_offset: -0.05 }], key: Math.round(key21 * 1000) / 1000 },
    '2.2': one('2.2', 'key:refused', 2.4),
    '2.3': one('2.3', 'key:held', 1.5),
    '2.4': { segments: [{ take: vid('2.4'), in_mark: 'start', in_offset: 0, dur: Math.round(seg1 * 1000) / 1000 },
      { take: vid('2.4'), in_mark: 'scrolled', in_offset: off2 }], key: Math.round(key24 * 1000) / 1000 },
  } };
  fs.writeFileSync(`${WORK}/pieces.json`, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out));
}

// ---------------------------------------------------------------- main
const mode = process.argv[2];
if (mode === 'pieces') { pieces(); process.exit(0); }
if (!['recon', 'state', '2.1', '2.2', '2.3', '2.4'].includes(mode)) { console.error('usage: node shots-v2.mjs recon|state|2.1|2.2|2.3|2.4|pieces'); process.exit(2); }
fs.mkdirSync(TAKES, { recursive: true });
admin = readAdmin();
const browser = await launch();
let state = null; let code = 0;
const deadline = setTimeout(() => { console.error('deadline: 150 s'); code = 3; }, 150000);
try {
  if (mode !== '2.1') state = await signIn(browser, admin);
  if (mode === 'recon') await recon(browser, state);
  if (mode === 'state') log({ step: 'state', ...(await readState(browser, admin, state)) });
  if (mode === '2.1') await beat21(browser);
  if (mode === '2.2') await beat22(browser, state);
  if (mode === '2.3') await beat23(browser, state);
  if (mode === '2.4') await beat24(browser, state);
} catch (e) {
  code = 1; try { log({ mode, error: String(e && e.message ? e.message : e).slice(0, 240) }); } catch { console.error('error (not logged)'); }
} finally {
  clearTimeout(deadline);
  if (state) { const so = await signOut(browser, admin, state).catch((e) => ({ error: String(e.message).slice(0, 80) })); log({ mode, sign_out: so }); }
  await browser.close();
  console.log(`EXIT=${code}`);
  process.exit(code);
}
