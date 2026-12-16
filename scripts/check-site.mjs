// Site check: crawls a running copy of the site and fails on anything that would hurt visitors or search.
//
//   npm run build && npm start        (in one terminal)
//   npm run check                     (in another; or: node scripts/check-site.mjs http://localhost:3000 --outbound)
//
// Checks every page reachable from the home page plus every URL of the live site (scripts/live-urls.txt):
//   - every page answers 200, or redirects to a page that does; the old live URLs keep working
//   - every image, video, script and stylesheet loads; every #anchor link has its target on the page
//   - each page has one H1, a title, a description, an absolute self-canonical, Open Graph image and
//     Twitter card, and no other page uses the same title
//   - search visibility matches the launch switch (WOW_ENABLE_INDEXING, see lib/site.js)
//   - with --outbound, external links answer (some sites block automated checks; those are warnings)
// Title and description lengths outside the usual ranges are reported as warnings, not failures.
import { readFileSync } from 'node:fs';

const BASE = (process.argv.find(a => a.startsWith('http')) || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://wowbookswitch.com';
const OUTBOUND = process.argv.includes('--outbound');
// Pages allowed to be indexable while the launch switch is off (the original project's exception; see lib/site.js).
const INDEX_EXCEPTIONS = new Set(['/quickbooks-desktop-to-xero']);
const LAUNCHED = process.env.WOW_ENABLE_INDEXING === 'true';

const live = readFileSync(new URL('./live-urls.txt', import.meta.url), 'utf8').split('\n').filter(Boolean);
const failures = [], warnings = [];
const fail = (msg) => failures.push(msg), warn = (msg) => warnings.push(msg);
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => { const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i')); return m ? decode(m[1]) : null; };

const pages = new Map(), assets = new Map(), anchors = [], outbound = new Map();
const queue = [...new Set(['/', ...live, '/sitemap.xml', '/robots.txt', '/manifest.webmanifest'])];

async function load(path, hops = 0) {
  const res = await fetch(BASE + path, { redirect: 'manual' });
  if (res.status >= 300 && res.status < 400) {
    const to = new URL(res.headers.get('location'), BASE + path);
    if (to.origin !== BASE || hops > 3) return { status: res.status, redirect: to.href, html: '' };
    const next = await load(to.pathname + to.search, hops + 1);
    return { ...next, redirectedFrom: path, finalPath: next.finalPath || to.pathname };
  }
  const html = (res.headers.get('content-type') || '').includes('html') ? await res.text() : (await res.arrayBuffer(), '');
  return { status: res.status, html };
}

try { await fetch(BASE); } catch { console.error(`Nothing is answering at ${BASE}. Start the site first (npm run build && npm start).`); process.exit(2); }

while (queue.length) {
  const path = queue.shift();
  if (pages.has(path)) continue;
  const page = await load(path);
  pages.set(path, page);
  if (page.status !== 200) { fail(`${path} answers ${page.status}${page.redirect ? ' → ' + page.redirect : ''}`); continue; }
  if (!page.html || page.redirectedFrom) continue;
  const html = page.html.replace(/<script[\s\S]*?<\/script>/gi, m => m.includes('application/ld+json') ? m : '');
  const head = html.slice(0, html.indexOf('</head>')), body = html.slice(html.indexOf('<body'));
  const metas = [...head.matchAll(/<meta[^>]*>/g)].map(m => m[0]);
  const meta = n => { const t = metas.find(m => attr(m, 'name') === n || attr(m, 'property') === n); return t ? attr(t, 'content') : null; };
  const title = decode((head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = meta('description') || '';
  const canonical = attr((head.match(/<link[^>]*rel="canonical"[^>]*>/) || [''])[0], 'href');
  const notFound = path !== '/' && /<meta name="robots" content="noindex"/.test(head) && !canonical;
  page.seo = { title, desc, canonical, robots: meta('robots') || '' };
  if (!notFound) {
    const h1 = (body.match(/<h1\b/g) || []).length;
    if (h1 !== 1) fail(`${path} has ${h1} H1 headings (needs exactly 1)`);
    if (!title) fail(`${path} has no title`);
    if (!desc) fail(`${path} has no meta description`);
    if (canonical !== SITE + (path === '/' ? '' : path) && canonical !== SITE + path) fail(`${path} canonical is ${canonical}`);
    if (!meta('og:image')) fail(`${path} has no og:image`);
    if (!meta('twitter:card')) fail(`${path} has no twitter:card`);
    if (title.length > 60) warn(`${path} title is ${title.length} characters (aim for 60 or fewer)`);
    if (desc && (desc.length < 120 || desc.length > 160)) warn(`${path} description is ${desc.length} characters (aim for 120–160)`);
    const indexable = !/noindex/.test(page.seo.robots);
    if (indexable && !LAUNCHED && !INDEX_EXCEPTIONS.has(path)) fail(`${path} is indexable but the launch switch is off`);
    if (!indexable && LAUNCHED) fail(`${path} is noindex but WOW_ENABLE_INDEXING=true`);
  }
  for (const m of html.matchAll(/<(a|link|img|source|video|script|iframe)\b[^>]*>/gi)) {
    const tag = m[0], kind = m[1].toLowerCase();
    if (kind === 'link' && /preconnect|dns-prefetch|canonical|alternate/.test(attr(tag, 'rel') || '')) continue;
    const urls = ['href', 'src', 'poster'].map(n => attr(tag, n)).filter(Boolean);
    const srcset = attr(tag, 'srcset') || attr(tag, 'imagesrcset');
    if (srcset) srcset.split(',').forEach(s => urls.push(s.trim().split(/\s+/)[0]));
    for (const raw of urls) {
      if (/^(mailto|tel|javascript|data):/.test(raw)) continue;
      let url; try { url = new URL(raw, BASE + path); } catch { continue; }
      if (url.origin !== BASE) {
        if (kind === 'a') { const k = url.href.split('#')[0]; if (!outbound.has(k)) outbound.set(k, path); }
        continue;
      }
      const isPage = kind === 'a' && !/\.[a-z0-9]{2,5}$/i.test(url.pathname);
      if (isPage) { if (url.hash) anchors.push([path, url.pathname, decodeURIComponent(url.hash.slice(1))]); if (!pages.has(url.pathname)) queue.push(url.pathname); }
      else if (!assets.has(url.pathname + url.search)) assets.set(url.pathname + url.search, path);
    }
  }
}

for (const [key, from] of assets) {
  const res = await fetch(BASE + key); await res.arrayBuffer();
  if (res.status !== 200) fail(`${key} (used on ${from}) answers ${res.status}`);
}
for (const [from, path, id] of anchors) {
  const target = pages.get(path);
  if (target?.html && !target.html.includes(`id="${id}"`)) fail(`${from} links to ${path}#${id}, which has no such id`);
}
const titles = new Map();
for (const [path, p] of pages) if (p.seo?.title && p.seo.canonical) { const t = p.seo.title; if (titles.has(t)) fail(`${path} and ${titles.get(t)} share the title "${t}"`); else titles.set(t, path); }

if (OUTBOUND) {
  for (const [url, from] of outbound) {
    try {
      const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (site link check)' }, signal: AbortSignal.timeout(15000) });
      if (res.status === 404 || res.status === 410) fail(`${url} (linked from ${from}) answers ${res.status}`);
      else if (res.status >= 400) warn(`${url} (linked from ${from}) answers ${res.status}; may be blocking automated checks`);
    } catch (e) { warn(`${url} (linked from ${from}) did not answer: ${e.cause?.code || e.message}`); }
  }
}

const htmlPages = [...pages.values()].filter(p => p.seo).length;
console.log(`Checked ${pages.size} URLs (${htmlPages} pages), ${assets.size} files, ${anchors.length} anchor links${OUTBOUND ? `, ${outbound.size} external links` : ''} at ${BASE}.`);
console.log(`Search visibility: ${LAUNCHED ? 'launched (WOW_ENABLE_INDEXING=true)' : 'pre-launch (noindex)'}; indexable pages: ${[...pages].filter(([, p]) => p.seo && p.seo.canonical && !/noindex/.test(p.seo.robots)).map(([k]) => k).join(', ') || 'none'}.`);
if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ` + warnings.slice(0, 40).join('\n  ') + (warnings.length > 40 ? `\n  …and ${warnings.length - 40} more` : ''));
if (failures.length) { console.log(`\n${failures.length} failures:\n  ` + failures.join('\n  ')); process.exit(1); }
console.log('\nAll checks passed.');
