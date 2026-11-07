/* Which BLOCKS of text do the corridor pages share?
 *
 * The shingle measure says 6.2% distinct but does not say what to rewrite. This
 * splits each page's in-content region into the blocks a reader sees -
 * paragraphs, headings, list items, table cells - and counts how many pages
 * carry each block verbatim. Ranked by (pages carrying it x its words), which
 * is the number of duplicated words each block is responsible for.
 */
const fs = require('fs');
const path = require('path');

const APP = '.next/server/app';
const known = new Set(require(require('path').resolve('src/generated/known-routes.json')));
const NOT_CORRIDOR = /^\/(?:how-to-reach|bus-routes|trip-cost|best-time-to-visit|packages|religious-tours|one-way-cab|round-trip|distance|toll|taxi-fare|cab-service|local-taxi|outstation|airport|sightseeing|tempo-traveller|blog|events|corporate|wedding|tours|chardham|places-to-visit|driving)/;
const corridors = [...known].filter(u => u.startsWith(process.argv[2] || '/'));

function inContent(html) {
  const a = html.indexOf('</header>');
  const b = html.lastIndexOf('</main>');
  return a >= 0 && b > a ? html.slice(a + 9, b) : '';
}

// Split on block-level tag boundaries, strip inline tags, keep the text.
function blocks(region) {
  return region
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .split(/<\/?(?:p|h[1-6]|li|td|th|div|section|article|dt|dd|figcaption|blockquote|button|a)\b[^>]*>/i)
    .map(s => s.replace(/<[^>]*>/g, '')
               .replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&rsquo;/g, "'")
               .replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/g, ' ')
               .replace(/<!--.*?-->/g, '').replace(/\s+/g, ' ').trim())
    .filter(s => s.split(' ').length >= 6);
}

const count = new Map();     // block text -> pages carrying it
const perPage = new Map();   // page -> its blocks
let read = 0;
for (const url of corridors) {
  const f = path.join(APP, url.slice(1) + '.html');
  if (!fs.existsSync(f)) continue;
  read++;
  const bs = blocks(inContent(fs.readFileSync(f, 'utf8')));
  perPage.set(url, bs);
  for (const b of new Set(bs)) count.set(b, (count.get(b) || 0) + 1);
}

const words = b => b.split(' ').length;
const ranked = [...count.entries()]
  .filter(([, n]) => n >= read * 0.5)
  .map(([b, n]) => ({ b, n, w: words(b), cost: n * words(b) }))
  .sort((x, y) => y.cost - x.cost);

console.log(`corridor pages read: ${read} of ${corridors.length} known`);
const totalWords = [...perPage.values()].reduce((s, bs) => s + bs.reduce((t, b) => t + words(b), 0), 0);
const sharedWords = ranked.reduce((s, r) => s + r.cost, 0);
console.log(`block words across all pages: ${totalWords.toLocaleString()}`);
console.log(`of which in blocks on >=50% of pages: ${sharedWords.toLocaleString()} (${(sharedWords / totalWords * 100).toFixed(1)}%)\n`);
console.log('THE BLOCKS THAT COST THE MOST DUPLICATED WORDS');
console.log('pages  words  dup-words  text');
for (const r of ranked.slice(0, 32)) {
  console.log(`${String(r.n).padStart(5)}${String(r.w).padStart(7)}${String(r.cost).padStart(11)}  ${r.b.slice(0, 104)}`);
}
fs.writeFileSync('docs/week56/corridor-shared-blocks.json',
  JSON.stringify({ pages: read, totalWords, sharedWords, blocks: ranked.slice(0, 200) }, null, 2));
console.log('\nWritten: docs/week56/corridor-shared-blocks.json');
