/**
 * Week 54: verify the TouristAttraction markup in the BUILT HTML.
 *
 * WHY THIS READS THE BUILD AND NOT THE SOURCE
 * -------------------------------------------
 * The claim being checked is "the published page carries a node describing the
 * monument". Only the built HTML can settle that. Twice this week a source-level
 * check gave the wrong answer about what actually ships: a static analyser
 * reported 10,634 unresolved identifiers that were almost all false positives,
 * and a per-route reviewCount that looked like fabricated review data turned out
 * never to reach the markup at all.
 *
 * WHY IT PARSES JSON RATHER THAN GREPPING
 * ---------------------------------------
 * The audit this replaces tested for the string `Place` and was contradicted by
 * a grep, because `Place` matches "Places to Visit in Delhi" (a keyword) and
 * "Connaught Place" (prose). Every check here parses the ld+json blocks and
 * inspects real `@type` values. A substring test is not evidence about
 * structured data.
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(process.cwd(), '.next', 'server', 'app');
const CANON = 'https://www.trivenicabs.in';

function ldBlocks(html) {
  const out = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    let raw = m[1];
    // React escapes these when the JSON is injected via dangerouslySetInnerHTML.
    raw = raw.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#x27;/g, "'");
    try {
      out.push(JSON.parse(raw));
    } catch (err) {
      out.push({ __parseError: String(err.message).slice(0, 90) });
    }
  }
  return out;
}

function typesOf(node) {
  const t = node && node['@type'];
  if (!t) return [];
  return Array.isArray(t) ? t : [t];
}

/** Walk a node tree collecting every @type, so nested nodes are counted too. */
function allTypes(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((n) => allTypes(n, acc));
    return acc;
  }
  typesOf(node).forEach((t) => acc.push(t));
  Object.values(node).forEach((v) => {
    if (v && typeof v === 'object') allTypes(v, acc);
  });
  return acc;
}

const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.error('usage: node scripts/week54-verify-attraction-schema.cjs <slug> [slug...]');
  console.error('   or: node scripts/week54-verify-attraction-schema.cjs --all');
  process.exit(1);
}

let targets = slugs;
if (slugs[0] === '--all') {
  const dir = path.join(APP, 'blog');
  targets = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.html'))
    .map((f) => f.replace(/\.html$/, ''));
}

const rows = [];
let missingFile = 0;

for (const slug of targets) {
  const file = path.join(APP, 'blog', `${slug}.html`);
  if (!fs.existsSync(file)) {
    missingFile++;
    rows.push({ slug, built: false });
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const blocks = ldBlocks(html);
  const parseErrors = blocks.filter((b) => b.__parseError);

  const attraction = blocks.find((b) => typesOf(b).includes('TouristAttraction'));
  const article = blocks.find((b) => typesOf(b).includes('BlogPosting'));

  const row = {
    slug,
    built: true,
    blocks: blocks.length,
    parseErrors: parseErrors.length,
    hasAttraction: Boolean(attraction),
  };

  if (attraction) {
    const hours = attraction.openingHoursSpecification || [];
    const offers = attraction.offers || [];
    row.name = attraction.name;
    row.types = typesOf(attraction).join('+');
    row.id = attraction['@id'];
    row.hours = hours.length ? `${hours[0].opens}-${hours[0].closes}/${(hours[0].dayOfWeek || []).length}d` : '-';
    row.offers = offers.length;
    row.geo = Boolean(attraction.geo);
    row.free = attraction.isAccessibleForFree === true;
    row.publicAccess = attraction.publicAccess;

    // The @id must be on the canonical host, or subjectOf/about point nowhere.
    row.hostOk = String(attraction['@id'] || '').startsWith(`${CANON}/blog/${slug}#`);

    // about[] on the article must reference the attraction, and lead with it.
    const about = (article && article.about) || [];
    const ids = about.map((a) => a && a['@id']).filter(Boolean);
    row.aboutRefs = ids.includes(attraction['@id']);
    row.aboutFirst = about.length > 0 && about[0] && about[0]['@id'] === attraction['@id'];

    // subjectOf must resolve to the article node actually on the page.
    row.subjectOk =
      Boolean(article) &&
      attraction.subjectOf &&
      attraction.subjectOf['@id'] === article['@id'];

    // A price of "" or "null" would be worse than no offer.
    row.badPrice = offers.filter(
      (o) => !/^\d+$/.test(String(o.price || ''))
    ).length;

    // Hours must be real 24h clock strings.
    row.badTime = hours.filter(
      (h) => !/^\d{2}:\d{2}$/.test(h.opens || '') || !/^\d{2}:\d{2}$/.test(h.closes || '')
    ).length;
  }
  rows.push(row);
}

/* ---- one entity, one node ------------------------------------------------
 *
 * The check that matters most, and the one the first version of this script did
 * not have. Four monuments have two posts each and the posts disagree about
 * closing times and ticket prices. Emitting a node on both would publish two
 * contradictory descriptions of one real monument. So: every @id must be
 * described exactly ONCE across the whole cluster, and a page that references
 * an @id it does not define must point at one that something else defines.
 */
const definedBy = new Map();   // @id -> [slugs that carry the full node]
const referencedBy = new Map(); // @id -> [slugs whose about[] points at it]

for (const slug of targets) {
  const file = path.join(APP, 'blog', `${slug}.html`);
  if (!fs.existsSync(file)) continue;
  const blocks = ldBlocks(fs.readFileSync(file, 'utf8'));
  const attraction = blocks.find((b) => typesOf(b).includes('TouristAttraction'));
  if (attraction && attraction['@id']) {
    if (!definedBy.has(attraction['@id'])) definedBy.set(attraction['@id'], []);
    definedBy.get(attraction['@id']).push(slug);
  }
  const article = blocks.find((b) => typesOf(b).includes('BlogPosting'));
  for (const a of (article && article.about) || []) {
    const id = a && a['@id'];
    if (!id || !/#attraction$/.test(id)) continue;
    if (!referencedBy.has(id)) referencedBy.set(id, []);
    referencedBy.get(id).push(slug);
  }
}

const entityProblems = [];
for (const [id, slugs] of definedBy) {
  if (slugs.length > 1) {
    entityProblems.push(
      `${id} is described ${slugs.length} times: ${slugs.join(', ')} - two nodes for one monument`
    );
  }
}
for (const [id, slugs] of referencedBy) {
  if (!definedBy.has(id)) {
    entityProblems.push(`${id} is referenced by ${slugs.join(', ')} but defined nowhere`);
  }
}

console.log(`\nEntity integrity: ${definedBy.size} @id(s) defined, ${referencedBy.size} referenced`);
const shared = [...referencedBy.entries()].filter(([, v]) => v.length > 1);
if (shared.length) {
  console.log(`${shared.length} monument(s) covered by more than one page:`);
  for (const [id, slugs] of shared) {
    const owner = (definedBy.get(id) || ['NOBODY'])[0];
    console.log(`   ${id.split('/blog/')[1]}`);
    console.log(`      node on: ${owner}`);
    slugs.filter((x) => x !== owner).forEach((x) => console.log(`      ref by:  ${x}`));
  }
}
if (entityProblems.length) {
  console.log(`\n${entityProblems.length} entity problem(s):`);
  entityProblems.forEach((e) => console.log('   ' + e));
  process.exitCode = 1;
} else {
  console.log('Every @id is described exactly once and every reference resolves.');
}

const withAttr = rows.filter((r) => r.hasAttraction);
const built = rows.filter((r) => r.built);

console.log(`${targets.length} target page(s); ${built.length} built; ${withAttr.length} carry a TouristAttraction node\n`);

if (withAttr.length) {
  console.log('slug'.padEnd(46) + 'hours'.padEnd(16) + 'off'.padEnd(5) + 'geo'.padEnd(5) + 'name');
  for (const r of withAttr) {
    console.log(
      r.slug.slice(0, 44).padEnd(46) +
        String(r.hours).padEnd(16) +
        String(r.offers).padEnd(5) +
        (r.geo ? 'y' : '-').padEnd(5) +
        String(r.name).slice(0, 34)
    );
  }
}

const problems = [];
for (const r of rows) {
  if (!r.built) {
    problems.push(`${r.slug}: NOT BUILT`);
    continue;
  }
  if (r.parseErrors) problems.push(`${r.slug}: ${r.parseErrors} ld+json block(s) do not parse`);
  if (!r.hasAttraction) continue;
  if (!r.hostOk) problems.push(`${r.slug}: @id is not on ${CANON} (${r.id})`);
  if (!r.aboutRefs) problems.push(`${r.slug}: article about[] does not reference the attraction`);
  if (!r.aboutFirst) problems.push(`${r.slug}: about[] does not LEAD with the attraction`);
  if (!r.subjectOk) problems.push(`${r.slug}: subjectOf does not resolve to the BlogPosting @id`);
  if (r.badPrice) problems.push(`${r.slug}: ${r.badPrice} offer(s) with a non-numeric price`);
  if (r.badTime) problems.push(`${r.slug}: ${r.badTime} opening-hours entry with a malformed time`);
  if (!r.name || String(r.name).length < 3) problems.push(`${r.slug}: no usable name`);
  if (/timings?|entry fee|ticket price|complete guide|20\d\d/i.test(String(r.name))) {
    problems.push(`${r.slug}: name still reads as an SEO title ("${r.name}")`);
  }
}

console.log('');
if (problems.length) {
  console.log(`${problems.length} problem(s):`);
  problems.forEach((p) => console.log('   ' + p));
} else {
  console.log('No problems. Every node is on the canonical host, is referenced first');
  console.log('from the article\'s about[], resolves its subjectOf, and carries only');
  console.log('numeric prices and well-formed times.');
}

// What the cab company's own nodes look like, for contrast - this is the thing
// that was being mistaken for the monument's hours.
if (withAttr.length) {
  const sample = withAttr[0];
  const html = fs.readFileSync(path.join(APP, 'blog', `${sample.slug}.html`), 'utf8');
  const counts = {};
  ldBlocks(html).forEach((b) => allTypes(b).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  console.log(`\n@types on ${sample.slug}:`);
  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([t, n]) => console.log(`   ${String(n).padStart(3)}  ${t}`));
}

if (missingFile) process.exitCode = 1;
if (problems.length) process.exitCode = 1;
