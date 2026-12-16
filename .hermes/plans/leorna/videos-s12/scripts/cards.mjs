// Sprint 12 update videos: title card, end card, pill captions and text cards as 1920x1080 PNGs (Ubuntu Playwright).
//
//   node cards.mjs --video <n> --out <dir> [--beats <beats.json>] [--sub <id>=<second line>]
//
// Writes <out>/title.png (dark, the installer's gradient logo square, the kicker, the title), <out>/end.png (the logo
// square and a gradient "Leorna."), <out>/cap-<id>.png per beat (transparent; the pill caption, gradient #3ad6f0 ->
// #9b8cff, dark bold text, bottom centre, 72 px above the edge) and <out>/text-<id>.png for each beat with src "card"
// (the caption in the pill style, large, with a second line under it). Inter is loaded from the local OFL font file;
// the script refuses to write if the font did not load.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { launch } from './rec-admin.mjs';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const HOME = process.env.HOME || '/home/justin';
const FONT = `${HOME}/.cache/vs12/tool/fonts/InterVariable.ttf`;
// Second lines of text cards, from the plan's shot list (beat 4.4).
const SUBS = { '4.4': 'Scaleway provider pinned to 2.94.1 · PR #197' };

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const beatsFile = opt('--beats', path.join(path.dirname(HERE), 'beats.json'));
const n = Number(opt('--video'));
const out = opt('--out');
for (let i = 0; i < args.length; i++) if (args[i] === '--sub') { const [k, ...v] = args[i + 1].split('='); SUBS[k] = v.join('='); }
if (!out || !n) { console.error('usage: node cards.mjs --video <n> --out <dir> [--beats f] [--sub id=text]'); process.exit(2); }
const data = JSON.parse(fs.readFileSync(beatsFile, 'utf8'));
const video = data.videos.find((v) => v.n === n);
if (!video) { console.error(`no video ${n} in ${beatsFile}`); process.exit(2); }
fs.mkdirSync(out, { recursive: true });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOGO = (px) => `<div class="logo" style="width:${px}px;height:${px}px;border-radius:${Math.round(px * 0.283)}px"><svg style="width:${px / 2}px;height:${px / 2}px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" stroke="#06131a" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 7v10M7.5 9.5v5M16.5 9.5v5" stroke="#06131a" stroke-width="1.6" stroke-linecap="round"/></svg></div>`;
const BASE_CSS = `@font-face{font-family:'InterV';src:url('${url.pathToFileURL(FONT).href}') format('truetype');font-weight:100 900;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1920px;height:1080px;overflow:hidden;font-family:'InterV',sans-serif;-webkit-font-smoothing:antialiased}
.dark{background:#070b14;position:relative}
.dark::before{content:'';position:absolute;inset:0;background:
 radial-gradient(900px 620px at 18% 12%,rgba(34,211,238,.16),transparent 62%),
 radial-gradient(820px 600px at 86% 18%,rgba(167,139,250,.15),transparent 60%),
 radial-gradient(900px 700px at 50% 110%,rgba(99,102,241,.13),transparent 60%)}
.stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.logo{background:linear-gradient(135deg,#22d3ee,#a78bfa);box-shadow:0 16px 48px rgba(34,211,238,.38);display:grid;place-items:center}
.kicker{margin-top:44px;font-size:34px;font-weight:600;letter-spacing:.06em;color:#3ad6f0}
.title{margin-top:18px;font-size:104px;font-weight:780;letter-spacing:-.03em;color:#f4f7fb;line-height:1.05}
.brand{margin-top:40px;font-size:150px;font-weight:800;letter-spacing:-.045em;line-height:1.1;padding:0 .08em .06em;
 background:linear-gradient(90deg,#3ad6f0,#9b8cff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.pill{display:inline-block;background:linear-gradient(90deg,#3ad6f0,#9b8cff);color:#06131a;font-weight:750;border-radius:999px;
 box-shadow:0 10px 34px rgba(0,0,0,.45),0 0 0 2px rgba(6,19,26,.25)}
.cap{position:absolute;left:0;right:0;bottom:72px;display:flex;justify-content:center}
.cap .pill{font-size:42px;padding:20px 46px;letter-spacing:-.005em}
.big .pill{font-size:76px;padding:30px 72px}
.sub{margin-top:46px;font-size:40px;font-weight:550;color:#cbd5e1;letter-spacing:.005em}`;

const pages = [
  ['title.png', false, `<body class="dark"><div class="stage">${LOGO(112)}<div class="kicker">${esc(video.kicker)}</div><div class="title">${esc(video.title)}</div></div></body>`],
  ['end.png', false, `<body class="dark"><div class="stage">${LOGO(150)}<div class="brand">Leorna.</div></div></body>`],
];
for (const b of video.beats) {
  pages.push([`cap-${b.id}.png`, true, `<body style="background:transparent"><div class="cap"><span class="pill">${esc(b.cap)}</span></div></body>`]);
  if (b.src === 'card') {
    const sub = SUBS[b.id];
    if (!sub) { console.error(`beat ${b.id} is a text card but has no second line (--sub ${b.id}=...)`); process.exit(2); }
    pages.push([`text-${b.id}.png`, false, `<body class="dark"><div class="stage big"><span class="pill">${esc(b.cap)}</span><div class="sub">${esc(sub)}</div></div></body>`]);
  }
}

const browser = await launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.route('**/*', (r) => (r.request().url().startsWith('file:') ? r.continue() : r.abort()));
  const written = [];
  for (const [file, transparent, body] of pages) {
    const html = path.join(out, `.card-${file}.html`);
    fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head>${body}</html>`);
    await page.goto(url.pathToFileURL(html).href);
    await page.evaluate(() => document.fonts.ready);
    const ok = await page.evaluate(() => document.fonts.check("700 40px 'InterV'") && [...document.fonts].some((f) => f.family.replace(/'/g, '') === 'InterV' && f.status === 'loaded'));
    if (!ok) throw new Error('Inter did not load');
    await page.screenshot({ path: path.join(out, file), omitBackground: transparent });
    fs.rmSync(html);
    written.push(file);
  }
  fs.writeFileSync(path.join(out, 'cards.json'), JSON.stringify({ video: n, kicker: video.kicker, title: video.title, files: written, font: 'Inter 4.1 (InterVariable.ttf, OFL)' }, null, 1));
  console.log(`cards: ${written.join(' ')}`);
} finally { await browser.close(); }
