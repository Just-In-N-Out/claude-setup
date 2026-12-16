// Sprint 12 update videos, setup task S4: demo data on the admin server (Q1 B: the Default test install), made through
// the admin pages, signed in with the demo button only. Names are made up; nobody is added to a team.
//
//   flock -w 120 ~/.hermes/plans/leorna/live/sprint12-live.lock node demo-data.mjs <out json> [--dry]
//
// 1. records the workspace's original name; 2. creates teams "Platform Engineering" and "Desktop Client" and project
// "Pilot Demos" in team Platform Engineering (skips any that exist); 3. renames the workspace to "Leorna Demo" and back
// to the original name, checked; 4. signs out and checks the session answers 401. --dry reads and reports only.
// Request guard: same-origin GET, and POST only to /admin/teams, /admin/projects, /admin/workspace, /admin/logout.
import fs from 'node:fs';
import { launch, readAdmin, signIn, signOut, newCtx, readState } from './rec-admin.mjs';
import { leaks } from './vmask.mjs';

const [outFile, flag] = process.argv.slice(2);
const DRY = flag === '--dry';
if (!outFile) { console.error('usage: node demo-data.mjs <out json> [--dry]'); process.exit(2); }
const TEAMS = ['Platform Engineering', 'Desktop Client'];
const PROJECT = { name: 'Pilot Demos', team: 'Platform Engineering' };
const RENAME = 'Leorna Demo';
const ALLOW = [['POST', /^\/admin\/(teams|projects|workspace|logout)$/]];
const now = () => new Date().toISOString();

const admin = readAdmin();
const browser = await launch();
const res = { at: now(), dry: DRY, server: 'B: Default test install', steps: [] };
const step = (o) => { res.steps.push({ at: now(), ...o }); console.log(JSON.stringify(o)); };
let state = null;
let code = 0;
try {
  state = await signIn(browser, admin);
  const blocked = []; const allowed = [];
  const ctx = await newCtx(browser, admin, { state, allow: ALLOW, blocked, allowed });
  const page = await ctx.newPage();
  const go = async (p) => { await page.goto(admin.base + p, { waitUntil: 'networkidle' }); };
  const sectionText = async (heading) => page.evaluate((h) => {
    const hh = [...document.querySelectorAll('h2')].find((e) => e.innerText.trim() === h);
    const box = hh ? (hh.closest('section,article,div.card,div') || hh.parentElement) : null;
    return box ? box.innerText : '';
  }, heading);

  // 1. original workspace name
  const before = await readState(browser, admin, state);
  res.workspace_original_name = before.workspace_name;
  res.company_sign_in_saved_before = before.company_sign_in_saved;
  step({ step: 'workspace name read', name: before.workspace_name, company_sign_in_saved: before.company_sign_in_saved });

  // 2. teams
  res.created = []; res.existed = [];
  for (const team of TEAMS) {
    await go('/admin/teams');
    const list = await sectionText('Current teams');
    if (list.split('\n').some((l) => l.trim() === team || l.trim().startsWith(team + ' ') || l.trim().startsWith(team + '\t'))) { res.existed.push(`team ${team}`); step({ step: 'team exists', team }); continue; }
    if (DRY) { step({ step: 'would create team', team }); continue; }
    const form = page.locator('form[action="/admin/teams"]').first();
    await form.locator('input[name=name]').fill(team);
    await Promise.all([page.waitForLoadState('networkidle'), form.getByRole('button', { name: 'Create team' }).click()]);
    await go('/admin/teams');
    const after = await sectionText('Current teams');
    const ok = after.includes(team);
    if (!ok) throw new Error(`team ${team} not listed after create`);
    res.created.push(`team ${team}`); step({ step: 'team created', team });
  }

  // 3. project in team Platform Engineering
  await go('/admin/projects');
  const plist = await sectionText('Current projects');
  if (plist.includes(PROJECT.name)) { res.existed.push(`project ${PROJECT.name}`); step({ step: 'project exists', project: PROJECT.name }); }
  else {
    const fields = await page.evaluate(() => [...document.querySelectorAll('form')].map((f) => ({ action: f.getAttribute('action'),
      fields: [...f.querySelectorAll('input:not([type=hidden]),select,textarea,button')].map((e) => ({ tag: e.tagName.toLowerCase(), name: e.name, type: e.type, required: e.required,
        options: e.tagName === 'SELECT' ? [...e.options].map((o) => o.textContent.trim()).slice(0, 20) : undefined, text: e.tagName === 'BUTTON' ? e.innerText.trim() : undefined })) })));
    step({ step: 'project form', forms: fields });
    if (!DRY) {
      const form = page.locator('form[action="/admin/projects"]').first();
      await form.locator('input[name=name]').fill(PROJECT.name);
      const sel = form.locator('select').first();
      if (await sel.count()) await sel.selectOption({ label: PROJECT.team });
      const btn = form.locator('button[type=submit], button:not([type])').first();
      await Promise.all([page.waitForLoadState('networkidle'), btn.click()]);
      await go('/admin/projects');
      const after = await sectionText('Current projects');
      if (!after.includes(PROJECT.name)) throw new Error('project not listed after create');
      res.created.push(`project ${PROJECT.name} (team ${PROJECT.team})`); step({ step: 'project created', project: PROJECT.name });
    }
  }

  // 4. workspace rename and back
  const rename = async (to) => {
    await go('/admin/workspace');
    const form = page.locator('form[action="/admin/workspace"]').first();
    await form.locator('input#name').fill(to);
    await Promise.all([page.waitForLoadState('networkidle'), form.getByRole('button', { name: 'Save name' }).click()]);
    await go('/admin/workspace');
    return page.locator('input#name').inputValue();
  };
  if (!DRY) {
    const orig = res.workspace_original_name;
    if (!orig) throw new Error('no original workspace name read');
    const v1 = await rename(RENAME);
    step({ step: 'renamed', to: RENAME, now: v1 });
    if (v1 !== RENAME) throw new Error('rename to the demo name did not take');
    const v2 = await rename(orig);
    step({ step: 'renamed back', to: orig, now: v2 });
    if (v2 !== orig) throw new Error('rename back did not take: STOP and put it back by hand');
    res.workspace_renamed_and_back = true;
  }
  // 5. Change history rows (a count of rows that mention the demo names; sentences only)
  await go('/admin/audit');
  res.change_history = await page.evaluate(() => {
    const t = document.body.innerText;
    return { mentions_platform_engineering: /Platform Engineering/.test(t), mentions_leorna_demo: /Leorna Demo/.test(t), mentions_pilot_demos: /Pilot Demos/.test(t) };
  });
  step({ step: 'change history', ...res.change_history });
  res.after = await readState(browser, admin, state);
  res.requests = { allowed: allowed.map((a) => a.replace(/ \S+$/, '')), blocked };
  await ctx.close();
} catch (e) {
  res.error = String(e.message).slice(0, 300); code = 1;
} finally {
  if (state) res.sign_out = await signOut(browser, admin, state).catch((e) => ({ error: e.message }));
  await browser.close();
  const text = JSON.stringify(res, null, 1);
  const hit = leaks(text, admin.pats);
  if (hit.length) { console.error(`refused to write: ${hit.join(',')}`); code = 4; }
  else fs.writeFileSync(outFile, text);
  console.log(`EXIT=${code} sign_out=${JSON.stringify(res.sign_out)}`);
  process.exit(code);
}
