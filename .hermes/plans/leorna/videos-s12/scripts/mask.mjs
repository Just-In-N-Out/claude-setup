// Masks server addresses, emails, ids, keys and tokens in a page before a screenshot,
// then reports anything still readable on screen. Used by both drivers (Ubuntu and Windows).
//
//   const left = await page.evaluate(maskPage, { hosts: [...], mask: true });
//   if (left.length) throw new Error(...)   // never take the screenshot
//
// maskPage runs inside the page, so it must stay self-contained (no outside names).
export function maskPage(opts) {
  const block = '▇▇▇▇▇▇';
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = [
    ['address', /https?:\/\/(?!127\.0\.0\.1[:/]|localhost[:/])[^\s"'<>)]+/gi],
    ['host', /\b[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.scw\.cloud\b/gi],
    ['host', /\b[A-Za-z0-9-]+\.functions\.fnc\.[a-z-]+\b/gi],
    ['email', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
    ['id', /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi],
    // The workspace handle is "tenant-" plus the first 12 characters of the tenant id.
    ['handle', /\btenant-[0-9a-f]{12}\b/gi],
    ['key', /\bSCW[A-Z0-9]{17}\b/g],
    ['ip', /\b(?!127\.0\.0\.1\b)(?:\d{1,3}\.){3}\d{1,3}\b/g],
    ['token', /\b[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g],
  ];
  for (const h of (opts && opts.hosts) || []) if (h) rx.push(['host', new RegExp(esc(h), 'gi')]);
  const fix = (s) => { let out = s; for (const [, r] of rx) { r.lastIndex = 0; out = out.replace(r, block); } return out; };
  if (!opts || opts.mask !== false) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) { const v = fix(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    for (const el of document.querySelectorAll('input, textarea')) {
      if (el.type === 'hidden') continue;
      const v = fix(el.value); if (v !== el.value) el.value = v;
      if (el.placeholder) el.placeholder = fix(el.placeholder);
    }
    for (const el of document.querySelectorAll('option')) { const v = fix(el.textContent); if (v !== el.textContent) el.textContent = v; }
    document.title = fix(document.title);
  }
  const seen = [document.title, document.body.innerText,
    ...[...document.querySelectorAll('input:not([type=hidden]), textarea')].map((e) => `${e.value} ${e.placeholder || ''}`),
    ...[...document.querySelectorAll('option')].map((e) => e.textContent)].join('\n');
  const left = [];
  for (const [name, r] of rx) { r.lastIndex = 0; const m = seen.match(r); if (m) left.push(`${name}: ${m[0].slice(0, 4)}…`); }
  return left;
}
