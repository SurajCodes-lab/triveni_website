/* Is the corridor family's 5.9% distinctness real, or an artefact of its size?
 *
 * The audit compared families of very different sizes. A 5-word shingle counts
 * as shared if ANY sibling carries it, so a family of 402 has far more chances
 * to collide than a family of 89 - for reasons that have nothing to do with how
 * well written its pages are. This holds page count constant across families
 * and also reports a threshold measure (shingles on >=10% of siblings), which
 * is what boilerplate actually looks like.
 */
const fs = require('fs');
const path = require('path');
const APP = '.next/server/app';
const known = require(path.resolve('src/generated/known-routes.json'));

const NOT_CORRIDOR = /^\/(?:how-to-reach|bus-routes|trip-cost|best-time-to-visit|packages|religious-tours|one-way-cab|round-trip|distance|toll|taxi-fare|cab-service|local-taxi|outstation|airport|sightseeing|tempo-traveller|blog|events|corporate|wedding|tours|chardham|places-to-visit|driving)/;
const FAMILIES = {
  corridor: u => /^\/[a-z]+(?:-[a-z]+)*-to-[a-z]+(?:-[a-z]+)*$/.test(u) && !NOT_CORRIDOR.test(u),
  'one-way-cab': u => u.startsWith('/one-way-cab/'),
  'tempo-traveller': u => /^\/tempo-traveller\//.test(u),
  'toll-cost': u => /^\/toll/.test(u),
  'tours-with-guide': u => /^\/tours\/.*guide/.test(u) || /-tour-with-guide$/.test(u),
};

function text(f) {
  const h = fs.readFileSync(f, 'utf8');
  const a = h.indexOf('</header>'), b = h.lastIndexOf('</main>');
  if (a < 0 || b <= a) return '';
  return h.slice(a + 9, b)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'")
    .replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}
const shingles = t => { const w = t.split(' '), out = []; for (let i = 0; i + 5 <= w.length; i++) out.push(w.slice(i, i + 5).join(' ')); return out; };

function measure(urls, label) {
  const pages = [];
  for (const u of urls) {
    const f = path.join(APP, u.slice(1) + '.html');
    if (!fs.existsSync(f)) continue;
    const t = text(f);
    if (t.split(' ').length < 200) continue;
    pages.push(shingles(t));
  }
  if (pages.length < 20) return null;
  const freq = new Map();
  for (const sh of pages) for (const s of new Set(sh)) freq.set(s, (freq.get(s) || 0) + 1);
  const uniq = [], thresh = [];
  for (const sh of pages) {
    const set = [...new Set(sh)];
    uniq.push(set.filter(s => freq.get(s) === 1).length / set.length * 100);
    thresh.push(set.filter(s => freq.get(s) < pages.length * 0.1).length / set.length * 100);
  }
  const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  return { label, pages: pages.length, unique: med(uniq), notBoiler: med(thresh) };
}

// Deterministic sample so the comparison is repeatable.
const take = (arr, n) => { const a = [...arr].sort(); const out = []; const step = a.length / n; for (let i = 0; i < n && Math.floor(i * step) < a.length; i++) out.push(a[Math.floor(i * step)]); return out; };

console.log('FULL FAMILIES (each measured against all its own siblings)');
console.log(`${'family'.padEnd(20)}${'pages'.padStart(7)}${'distinct'.padStart(10)}${'non-boilerplate'.padStart(18)}`);
const sets = {};
for (const [name, fn] of Object.entries(FAMILIES)) {
  sets[name] = known.filter(fn);
  const r = measure(sets[name], name);
  if (r) console.log(`${name.padEnd(20)}${String(r.pages).padStart(7)}${(r.unique.toFixed(1) + '%').padStart(10)}${(r.notBoiler.toFixed(1) + '%').padStart(18)}`);
}

const N = 85;
console.log(`\nSAME FAMILIES CUT TO ${N} PAGES EACH (family size held constant)`);
console.log(`${'family'.padEnd(20)}${'pages'.padStart(7)}${'distinct'.padStart(10)}${'non-boilerplate'.padStart(18)}`);
for (const [name, urls] of Object.entries(sets)) {
  if (urls.length < N) { console.log(`${name.padEnd(20)}${String(urls.length).padStart(7)}   (too few to sample)`); continue; }
  const r = measure(take(urls, N), name);
  if (r) console.log(`${name.padEnd(20)}${String(r.pages).padStart(7)}${(r.unique.toFixed(1) + '%').padStart(10)}${(r.notBoiler.toFixed(1) + '%').padStart(18)}`);
}
