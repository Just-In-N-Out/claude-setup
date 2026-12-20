// Architecture video: render page.html frame by frame (25 fps) and encode it with the narration.
//
//   node render.mjs --work ~/.cache/vcs-arch --out <file.mp4>          (whole video)
//   node render.mjs --work ~/.cache/vcs-arch --stills 5.2,20,41.7      (PNG stills at these seconds, into <work>/stills)
//
// The page is deterministic: window.setT(t) draws the state at t seconds, so each frame is a screenshot after setT.
// Frames go to ffmpeg as JPEG over a pipe (no frame files). Chromium: Playwright's, with the desktop's chrome-libs.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const HOME = process.env.HOME || '/home/justin';
const require = createRequire(`${HOME}/.cache/vs12/tool/package.json`);
const { chromium } = require('playwright-core');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const work = opt("--work", `${HOME}/.cache/vcs-arch2`);
const out = opt('--out');
const stills = opt('--stills');
const FPS = 25;
const tl = JSON.parse(fs.readFileSync(path.join(work, 'timeline.json'), 'utf8'));

const SHORT_TMP = `${HOME}/.cache/vcs-arch2/t`;
fs.mkdirSync(SHORT_TMP, { recursive: true });
const env = { ...process.env, LD_LIBRARY_PATH: `${HOME}/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, TMPDIR: SHORT_TMP };
delete env.DISPLAY; delete env.WAYLAND_DISPLAY;
const browser = await chromium.launch({ channel: 'chromium', headless: true, env, args: ['--no-first-run', '--font-render-hinting=none', '--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
// offline page: only file: URLs
await page.route('**/*', (r) => (r.request().url().startsWith('file:') ? r.continue() : r.abort()));
await page.goto(url.pathToFileURL(path.join(work, 'page.html')).href);
const info = await page.evaluate((t) => window.init(t), tl);
console.log(JSON.stringify(info));
if (!info.ok) { console.error('fonts did not load'); process.exit(3); }
if (info.overflow.length) console.error('card overflow:', info.overflow.join('; '));
if (errors.length) { console.error('page errors:', errors.join(' | ')); process.exit(4); }

if (stills) {
  const dir = path.join(work, 'stills');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of stills.split(',')) {
    const t = Number(s);
    await page.evaluate((x) => window.setT(x), t);
    const f = path.join(dir, `t${t.toFixed(1).padStart(5, '0')}.png`);
    await page.screenshot({ path: f, type: 'png' });
    console.log(f);
  }
  await browser.close();
  process.exit(0);
}

if (!out) { console.error('--out or --stills is required'); process.exit(2); }
const n = Math.round(tl.total * FPS);
const audio = path.join(work, 'build', 'narration.wav');
const fadeAt = (tl.total - 0.8).toFixed(2);
const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', 'pipe:0',
  '-i', audio,
  '-filter_complex', `[1:a]aresample=48000,afade=t=out:st=${fadeAt}:d=0.8[a]`,
  '-map', '0:v', '-map', '[a]',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
  '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-t', tl.total.toFixed(3), out], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg ' + c)))));
const t0 = Date.now();
for (let i = 0; i < n; i++) {
  await page.evaluate((x) => window.setT(x), i / FPS);
  const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 250 === 0) console.log(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
ff.stdin.end();
await done;
await browser.close();
if (errors.length) { console.error('page errors:', errors.join(' | ')); process.exit(4); }
console.log(`wrote ${out} (${n} frames)`);
