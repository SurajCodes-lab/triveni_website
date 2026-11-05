// Crawl-quality audit over actual Next output and the generated redirect rules.
// Redirects run before filesystem routes, matching Next's routing order.
const fs = require('node:fs');
const path = require('node:path');
const SITE = 'https://www.trivenicabs.in';
const ROOT = path.resolve('.next/server/app');
const manifest = JSON.parse(fs.readFileSync('.next/routes-manifest.json', 'utf8'));
const known = new Set(JSON.parse(fs.readFileSync('src/generated/known-routes.json', 'utf8')));
const exact = new Map((manifest.redirects || []).filter(r => !r.source.includes(':') && !r.has).map(r => [r.source, r.destination]));
const patterns = (manifest.redirects || []).filter(r => r.source.includes(':') && !r.has).map(r => ({ ...r, regex: new RegExp(r.regex) }));
const decode = s => String(s || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
function normalise(href, base = '/') {
  try {
    const url = new URL(decode(href), SITE + base);
    if (!['https:', 'http:'].includes(url.protocol) || !['www.trivenicabs.in', 'trivenicabs.in'].includes(url.hostname)) return null;
    return decodeURI(url.pathname).replace(/\/$/, '') || '/';
  } catch { return null; }
}
function resolve(url) {
  if (!url) return { target: url, chain: [], status: 'external' };
  const chain = [];
  let target = url;
  while (chain.length < 15) {
    if (chain.includes(target)) return { target, chain, status: 'loop' };
    if (exact.has(target)) {
      chain.push(target);
      const next = normalise(exact.get(target));
      if (!next) return { target: exact.get(target), chain, status: 'external' };
      target = next; continue;
    }
    const rule = patterns.find(r => r.regex.test(target));
    if (rule) {
      // Only substitute named path parameters that this site's simple suffix
      // rules use. Never silently invent a destination for an unknown pattern.
      let destination = rule.destination;
      const params = [...rule.source.matchAll(/:([\w]+)(\*)?/g)];
      const sourcePattern = rule.source.replace(/:([\w]+)\*/g, '(.*)').replace(/:([\w]+)/g, '([^/]+)');
      const match = new RegExp('^' + sourcePattern + '$').exec(target);
      if (!match) return { target, chain, status: 'pattern-unresolved' };
      params.forEach((p, index) => { destination = destination.replace(':' + p[1] + (p[2] || ''), match[index + 1]); });
      chain.push(target); target = normalise(destination); continue;
    }
    const asset = target.startsWith('/_next/') ? fs.existsSync('.next/' + target.slice(7)) : known.has(target);
    return { target, chain, status: asset || target === '/' ? 'ok' : 'missing' };
  }
  return { target, chain, status: 'too-many-redirects' };
}
function* files(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(file);
    else if (file.endsWith('.html')) yield file;
  }
}
const issues = [];
const add = (rule, url, detail) => issues.push({ rule, url, detail: JSON.parse(JSON.stringify(detail)) });
const incoming = new Map();
const titles = new Map();
const descriptions = new Map();
const pages = [];
const schemaTypes = {};
const redirectLinks = new Map();
function countTypes(value) {
  if (!value || typeof value !== 'object') return;
  if (value['@type']) for (const type of [value['@type']].flat()) schemaTypes[type] = (schemaTypes[type] || 0) + 1;
  for (const child of Object.values(value)) countTypes(child);
}
for (const file of files(ROOT)) {
  let url = '/' + path.relative(ROOT, file).split(path.sep).join('/').slice(0, -5);
  if (url === '/index') url = '/';
  if (url.startsWith('/_') || url === '/404') continue;
  const raw = fs.readFileSync(file, 'utf8');
  const html = raw.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<style\b[^>]*>.*?<\/style>/gs, '');
  if (/<meta[^>]*http-equiv="refresh"/.test(html) || exact.has(url)) continue;
  const indexable = !/<meta name="robots" content="[^"]*noindex/i.test(html);
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]*)"/g)].map(m => decode(m[1]));
  if (indexable && canonicals.length !== 1) add('canonical-count', url, canonicals);
  for (const canonical of canonicals) {
    if (normalise(canonical) !== url || !canonical.startsWith(SITE)) add('non-self-canonical', url, canonical);
    if (resolve(normalise(canonical)).status !== 'ok') add('canonical-destination', url, canonical);
  }
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map(m => m[1].replace(/<[^>]*>/g, '').trim());
  if (indexable && headings.length !== 1) add('primary-heading-count', url, headings.length);
  if (indexable && headings.some(h => /not found|error 404/i.test(h))) add('indexable-error-state', url, headings);
  if (!/<html\b[^>]*lang="[^"]+"/.test(html)) add('missing-language', url, 'html lang');
  const title = decode(/<title>(.*?)<\/title>/s.exec(html)?.[1]);
  const description = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1]);
  if (indexable) {
    for (const [map, value] of [[titles, title], [descriptions, description]]) {
      const key = Buffer.from(value).toString();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(url);
    }
  }
  for (const match of raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    try { countTypes(JSON.parse(match[1])); } catch { add('invalid-jsonld', url, 'JSON parse failed'); }
  }
  let images = 0, imagesWithoutAlt = 0;
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    images++;
    if (!/\balt=/.test(match[0])) imagesWithoutAlt++;
  }
  if (imagesWithoutAlt) add('image-without-alt', url, imagesWithoutAlt);
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>/g)) {
    const href = match[1];
    if (!href || href.startsWith('#')) continue;
    const target = normalise(href, url);
    if (!target) continue;
    const result = resolve(target);
    if (result.status === 'ok' && indexable && target !== url) {
      if (!incoming.has(result.target)) incoming.set(result.target, new Set());
      incoming.get(result.target).add(url);
    }
    if (result.chain.length) {
      const key = `${target} -> ${result.target}`;
      redirectLinks.set(key, (redirectLinks.get(key) || 0) + 1);
    }
    if (result.status !== 'ok' && result.status !== 'external') add('broken-internal-link', url, { href: target, ...result });
  }
  pages.push({ url, indexable, h1: headings[0] || '', images });
}
const sitemapFile = path.join(ROOT, 'sitemap.xml.body');
const sitemap = fs.existsSync(sitemapFile) ? [...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => normalise(m[1])) : [];
for (const url of sitemap) {
  const resolution = resolve(url);
  if (resolution.status !== 'ok' || resolution.chain.length) add('sitemap-destination', url, resolution);
  if (pages.find(p => p.url === url && !p.indexable)) add('sitemap-noindex', url, 'Excluded by page robots');
}
for (const [url] of exact) {
  const resolution = resolve(url);
  if (resolution.status !== 'ok' && resolution.status !== 'external') add('redirect-destination', url, resolution);
}
const duplicates = map => [...map].filter(([value, urls]) => value && urls.length > 1).map(([value, urls]) => ({ value, urls }));
const orphanPages = pages.filter(p => p.indexable && p.url !== '/' && !incoming.has(p.url)).map(p => p.url);
const summary = { pages: pages.length, indexable: pages.filter(p => p.indexable).length, sitemapUrls: sitemap.length,
  issueCounts: Object.fromEntries([...new Set(issues.map(i => i.rule))].map(rule => [rule, issues.filter(i => i.rule === rule).length])),
  duplicateTitles: duplicates(titles).length, duplicateDescriptions: duplicates(descriptions).length,
  pagesWithoutIncomingLinks: orphanPages.length, redirectLinkTargets: redirectLinks.size };
const out = process.argv[2] || 'docs/week56/technical-audit.json';
fs.writeFileSync(out, JSON.stringify({ buildId: fs.readFileSync('.next/BUILD_ID', 'utf8').trim(), summary, issues, orphanPages,
  duplicateTitles: duplicates(titles), duplicateDescriptions: duplicates(descriptions), schemaTypes,
  redirectLinks: Object.fromEntries(redirectLinks), pages }, null, 2));
console.log(JSON.stringify(summary, null, 2));
