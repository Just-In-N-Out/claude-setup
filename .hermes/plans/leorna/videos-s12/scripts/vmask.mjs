// Sprint 12 update videos: the one mask and pointer used by both recorders (rec-admin.mjs on Ubuntu,
// rec-installer.mjs on Windows Node) and by check.py's text leak grep (PATTERNS, exported as JSON by `node vmask.mjs`).
//
// Extends mask.mjs (copied unchanged from the hunt's driver; its maskPage stays a second check) with what the
// evidence-capture notes added since: the server's own host rules run first, an address needs a host character after
// "://" (a bare "https://." in UI text stays readable), 32-hex runs (problem+json traceIds), IPv6 (hh:mm:ss left alone),
// registry namespaces, input values, placeholders, option text, title attributes and link targets.
// Masked text reads "••••••". Date, month, number and time inputs are left alone (webapp-testing).
//
// Page functions (liveMask, maskCheck, pointerOverlay) run inside the page: they must stay self-contained.
import fs from 'node:fs';
import url from 'node:url';

export const BLOCK = '••••••';

const H6 = '[0-9a-fA-F]{1,4}';
// IPv6 (full and compressed forms, as references/mask-ipv6.py). Colons are written [:] so this source text holds no
// double colon, which the folder's own leak grep would read as an IPv6 address.
const C = '[:]';
const IPV6 = [`(?:${H6}${C}){7}${H6}`, `(?:${H6}${C}){1,7}${C}`, `(?:${H6}${C}){1,6}${C}${H6}`, `(?:${H6}${C}){1,5}(?:${C}${H6}){1,2}`,
  `(?:${H6}${C}){1,4}(?:${C}${H6}){1,3}`, `(?:${H6}${C}){1,3}(?:${C}${H6}){1,4}`, `(?:${H6}${C}){1,2}(?:${C}${H6}){1,5}`,
  `${H6}${C}(?:${C}${H6}){1,6}`, `${C}(?:(?:${C}${H6}){1,7}|${C})`].join('|');

// [name, source, flags]. Order matters: the server's own host rules (added by patternsFor) run before these.
export const PATTERNS = [
  ['address', String.raw`https?:\/\/(?!127\.0\.0\.1(?![\w.-])|localhost(?![\w.-])|www\.w3\.org\/)[A-Za-z0-9\[][^\s"'<>)]*`, 'gi'],
  ['host', String.raw`\b[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.scw\.cloud\b`, 'gi'],
  ['host', String.raw`\b[A-Za-z0-9-]+\.functions\.fnc\.[a-z-]+\b`, 'gi'],
  ['email', String.raw`[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}`, 'g'],
  ['id', String.raw`\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b`, 'gi'],
  ['handle', String.raw`\btenant-[0-9a-f]{12}\b`, 'gi'],
  ['key', String.raw`\bSCW[A-Z0-9]{17}\b`, 'g'],
  ['namespace', String.raw`\bleorna-[0-9a-f]{32}\b`, 'gi'],
  ['hex32', String.raw`\b[0-9a-f]{32}\b`, 'gi'],
  ['token', String.raw`\b[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b`, 'g'],
  ['ip', String.raw`\b(?!127\.0\.0\.1\b)(?:\d{1,3}\.){3}\d{1,3}\b`, 'g'],
  ['ipv6', `(?<![0-9A-Za-z:.])(?:${IPV6})(?![0-9A-Za-z:])`, 'g'],
];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Reads server addresses from mode-600 files into memory only. Returns [full address, host] pairs, never printed.
export function readHosts(files) {
  const hosts = [];
  for (const f of files) {
    let a = '';
    try { a = fs.readFileSync(f, 'utf8').trim(); } catch { continue; }
    if (!a) continue;
    hosts.push(a.replace(/\/+$/, ''));
    try { const u = new URL(a); hosts.push(u.host); if (u.hostname !== u.host) hosts.push(u.hostname); } catch { /* bare host */ }
  }
  return [...new Set(hosts)];
}

// Default address files on this desktop (Q1 B: the Default test install; the Sprint 12 server too, as a guard).
export function defaultAddressFiles(winPaths = false) {
  if (winPaths) {
    const base = '\\\\wsl.localhost\\Ubuntu\\home\\justin\\.hermes\\plans\\leorna\\live\\';
    return [base + 'default-test-server-address.txt', base + 'sprint12-server-address.txt'];
  }
  const home = process.env.HOME || '/home/justin';
  return [`${home}/.hermes/plans/leorna/live/default-test-server-address.txt`, `${home}/.hermes/plans/leorna/live/sprint12-server-address.txt`];
}

export function patternsFor(hosts) {
  return [...hosts.map((h) => ['server', esc(h), 'gi']), ...PATTERNS];
}

// Node side: mask a string for logs and take.json.
export function rawMask(s, pats) {
  let o = String(s);
  for (const [, src, fl] of pats) o = o.replace(new RegExp(src, fl), BLOCK);
  return o;
}

// Node side: names of the patterns that still match (never the matched text).
export function leaks(s, pats) {
  const out = [];
  for (const [name, src, fl] of pats) if (new RegExp(src, fl.replace('g', '')).test(String(s))) out.push(name);
  return [...new Set(out)];
}

// Init script: masks every text node, visible input value, placeholder, option, title attribute and link target as
// it is inserted or changed, before the page paints it. A requestAnimationFrame sweep catches values set by scripts.
// opts = { pats: [[name, source, flags], ...], block }
export function liveMask(opts) {
  if (window.__vsMask) return;
  const block = opts.block || '••••••';
  const rx = opts.pats.map(([, s, f]) => new RegExp(s, f));
  const fix = (s) => { if (!s) return s; let o = s; for (const r of rx) { r.lastIndex = 0; o = o.replace(r, block); } return o; };
  const skipType = /^(hidden|date|month|number|time|datetime-local|week|checkbox|radio|submit|button|reset|range|color|file)$/i;
  const fixEl = (el) => {
    if (el.matches('input,textarea') && !skipType.test(el.type || '')) {
      const v = fix(el.value); if (v !== el.value) el.value = v;
      if (el.placeholder) { const p = fix(el.placeholder); if (p !== el.placeholder) el.placeholder = p; }
    }
    if (el.hasAttribute && el.hasAttribute('title')) { const t = fix(el.getAttribute('title')); if (t !== el.getAttribute('title')) el.setAttribute('title', t); }
    if (el.tagName === 'A' && el.hasAttribute('href')) { const h = el.getAttribute('href'); if (fix(h) !== h) { el.setAttribute('href', '#masked'); } }
    if (el.tagName === 'IMG' && el.alt) { const a = fix(el.alt); if (a !== el.alt) el.alt = a; }
  };
  const fixNode = (n) => {
    if (n.nodeType === 3) { const v = fix(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const t = w.currentNode; const v = fix(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; }
    fixEl(n);
    for (const el of n.querySelectorAll('input,textarea,[title],a[href],img[alt]')) fixEl(el);
  };
  const mo = new MutationObserver((recs) => {
    for (const r of recs) {
      if (r.type === 'characterData') fixNode(r.target);
      else if (r.type === 'attributes') fixEl(r.target);
      else for (const n of r.addedNodes) fixNode(n);
    }
    if (document.title) { const t = fix(document.title); if (t !== document.title) document.title = t; }
  });
  mo.observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['value', 'placeholder', 'title', 'href', 'alt'] });
  const sweep = () => {
    for (const el of document.querySelectorAll('input,textarea')) fixEl(el);
    if (document.title) { const t = fix(document.title); if (t !== document.title) document.title = t; }
    requestAnimationFrame(sweep);
  };
  requestAnimationFrame(sweep);
  document.addEventListener('input', (e) => { if (e.target && e.target.matches && e.target.matches('input,textarea')) fixEl(e.target); }, true);
  window.__vsMask = { fix };
}

// Pre-check: names of patterns still readable anywhere a viewer could see (title, text, visible values, placeholders,
// options, title attributes). Never returns the text itself. opts = { pats }
export function maskCheck(opts) {
  const rx = opts.pats.map(([n, s, f]) => [n, new RegExp(s, f.replace('g', ''))]);
  const skipType = /^(hidden|date|month|number|time|datetime-local|week|checkbox|radio|submit|button|reset|range|color|file)$/i;
  const seen = [document.title, document.body ? document.body.innerText : '',
    ...[...document.querySelectorAll('input,textarea')].filter((e) => !skipType.test(e.type || '')).map((e) => `${e.value} ${e.placeholder || ''}`),
    ...[...document.querySelectorAll('option')].map((e) => e.textContent),
    ...[...document.querySelectorAll('[title]')].map((e) => e.getAttribute('title')),
    ...[...document.querySelectorAll('a[href]')].map((e) => e.getAttribute('href'))].join('\n');
  const left = [];
  for (const [name, r] of rx) if (r.test(seen)) left.push(name);
  return [...new Set(left)];
}

// Init script: zoom the page body 1.5x on a 1920x1080 viewport, so it lays out 1280 wide and the frames are a true
// 1920x1080 (screencast frames, and so Playwright's recordVideo, come in CSS pixels: deviceScaleFactor 1.5 on 1280x720
// gave 1280x720 frames scaled up, measured 2026-12-15). The zoom sits on body, not html, so the pointer ring below
// (appended to html) is placed with the events' clientX/clientY as they are. opts = { zoom: 1.5 }
export function zoomPage(opts) {
  const add = () => {
    if (document.getElementById('__vs_zoom') || !document.documentElement) return;
    const s = document.createElement('style'); s.id = '__vs_zoom'; s.textContent = `body{zoom:${opts.zoom || 1.5} !important}`;
    (document.head || document.documentElement).appendChild(s);
  };
  add(); document.addEventListener('DOMContentLoaded', add);
}

// Init script: a soft pointer ring that follows real mouse events, and a ripple on each press. Positions are viewport
// px (the ring hangs off html, outside the body zoom). The last position survives a navigation through
// sessionStorage. opts = { ring: 44 }
export function pointerOverlay(opts) {
  if (window.__vsPointer) return;
  const size = (opts && opts.ring) || 44;
  const css = `#__vs_ptr{position:fixed;left:0;top:0;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px;border-radius:50%;
    border:3px solid rgba(255,255,255,.95);background:rgba(58,214,240,.28);box-shadow:0 0 0 2px rgba(6,19,26,.55),0 4px 16px rgba(0,0,0,.45);
    pointer-events:none;z-index:2147483647;transition:transform .12s ease;display:none}
    #__vs_ptr.down{transform:scale(.82)}
    .__vs_rip{position:fixed;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px;border-radius:50%;border:3px solid rgba(155,140,255,.95);
    pointer-events:none;z-index:2147483646;animation:__vs_rip .55s ease-out forwards}
    @keyframes __vs_rip{from{transform:scale(.6);opacity:1}to{transform:scale(2.6);opacity:0}}`;
  const put = () => {
    if (!document.documentElement || document.getElementById('__vs_ptr')) return;
    const st = document.createElement('style'); st.id = '__vs_ptr_css'; st.textContent = css;
    const p = document.createElement('div'); p.id = '__vs_ptr';
    document.documentElement.appendChild(st); document.documentElement.appendChild(p);
    let last = null; try { last = JSON.parse(sessionStorage.getItem('__vs_ptr') || 'null'); } catch { /* none */ }
    if (last) { p.style.left = last.x + 'px'; p.style.top = last.y + 'px'; p.style.display = 'block'; }
  };
  const at = (x, y) => {
    put(); const p = document.getElementById('__vs_ptr'); if (!p) return;
    p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.display = 'block';
    try { sessionStorage.setItem('__vs_ptr', JSON.stringify({ x, y })); } catch { /* none */ }
  };
  window.addEventListener('mousemove', (e) => at(e.clientX, e.clientY), true);
  window.addEventListener('mousedown', (e) => {
    at(e.clientX, e.clientY);
    const p = document.getElementById('__vs_ptr'); if (p) p.classList.add('down');
    const r = document.createElement('div'); r.className = '__vs_rip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.documentElement.appendChild(r); setTimeout(() => r.remove(), 700);
  }, true);
  window.addEventListener('mouseup', () => { const p = document.getElementById('__vs_ptr'); if (p) p.classList.remove('down'); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
  window.__vsPointer = { at, hide: () => { const p = document.getElementById('__vs_ptr'); if (p) p.style.display = 'none'; } };
}

// `node vmask.mjs` prints the base pattern list as JSON (check.py reads it; no hosts in it).
if (process.argv[1] && url.pathToFileURL(process.argv[1]).href === import.meta.url) {
  process.stdout.write(JSON.stringify(PATTERNS));
}
