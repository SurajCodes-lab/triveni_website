/**
 * Week 54: pairwise content overlap inside one page family, boilerplate removed.
 *
 * WHY THIS SCRIPT EXISTS SEPARATELY FROM week53-family-similarity.mjs
 * ------------------------------------------------------------------
 * That script samples a family and reports a median. This one answers a
 * narrower question that the driving-guide fix turns on: take two pages in the
 * family that have nothing to do with each other — different origins, different
 * destinations, different states — and ask what share of one page's text also
 * appears on the other. If the answer is 61%, then the template is writing the
 * page and the corridor is only supplying nouns.
 *
 * WHAT IS EXCLUDED, AND WHY IT MATTERS
 * ------------------------------------
 * Header, footer, navigation and the booking widget are identical on all 4,300
 * pages by design, and nobody is proposing to change that. Counting them makes
 * every family on the site look duplicated. So any trigram appearing on 80% or
 * more of a 400-page sitewide sample is treated as furniture and dropped before
 * the comparison. The figure that comes out is about the part of the page that
 * is supposed to be about the corridor.
 *
 * Usage:
 *   node scripts/week54-pair-overlap.mjs travel-by-car
 *   node scripts/week54-pair-overlap.mjs travel-by-car --only=slugs.txt --label=unfixed
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const family = process.argv[2];
if (!family) { console.error("usage: node scripts/week54-pair-overlap.mjs <family-dir> [--only=file] [--label=name]"); process.exit(1); }
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const labelArg = process.argv.find((a) => a.startsWith("--label="));
const label = labelArg ? labelArg.split("=")[1] : family;
const outArg = process.argv.find((a) => a.startsWith("--out="));

const words = (html) => {
  let t = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
  t = t.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ");
  return t.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
};
const shingles = (ws, n = 3) => {
  const s = new Set();
  for (let i = 0; i + n <= ws.length; i++) s.add(ws.slice(i, i + n).join(" "));
  return s;
};
const jaccard = (a, b) => {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter || 1);
};
/** share of A that also appears in B — directional, which is what we want */
const contained = (a, b) => {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size || 1);
};
const median = (a) => {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/* ---- sitewide furniture ------------------------------------------------ */
async function walk(dir, acc = []) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, acc);
    else if (e.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}

const allHtml = await walk(APP);
const step = Math.max(1, Math.floor(allHtml.length / 400));
const sample = allHtml.filter((_, i) => i % step === 0).slice(0, 400);
const seen = new Map();
for (const f of sample) {
  const sh = shingles(words(await readFile(f, "utf8")));
  for (const t of sh) seen.set(t, (seen.get(t) || 0) + 1);
}
const cut = Math.ceil(sample.length * 0.8);
const furniture = new Set([...seen].filter(([, n]) => n >= cut).map(([t]) => t));
console.log(`sitewide sample ${sample.length} pages -> ${furniture.size} furniture trigrams excluded (on >=80% of pages)`);

/* ---- the family -------------------------------------------------------- */
const famDir = path.join(APP, family);
let files = (await walk(famDir)).sort();
if (onlyArg) {
  const list = new Set((await readFile(onlyArg.split("=")[1], "utf8")).split(/\r?\n/).map((s) => s.trim()).filter(Boolean));
  files = files.filter((f) => list.has(path.basename(f, ".html")));
}
if (files.length < 2) { console.error(`only ${files.length} page(s) matched in ${famDir}`); process.exit(1); }

const docs = [];
for (const f of files) {
  const all = shingles(words(await readFile(f, "utf8")));
  const body = new Set([...all].filter((t) => !furniture.has(t)));
  docs.push({ slug: path.basename(f, ".html"), body, raw: all.size });
}

/* An "unrelated pair" shares neither endpoint. Two pages that share a city
 * SHOULD overlap — they are about the same place — so including them would
 * flatter or punish the template unfairly depending on the family's shape. */
const ends = (slug) => slug.split("-to-").map((s) => s.trim());
const unrelated = (a, b) => {
  const [a1, a2] = ends(a), [b1, b2] = ends(b);
  return ![a1, a2].some((x) => x === b1 || x === b2);
};

const pairs = [], related = [];
for (let i = 0; i < docs.length; i++)
  for (let j = i + 1; j < docs.length; j++) {
    const o = Math.max(contained(docs[i].body, docs[j].body), contained(docs[j].body, docs[i].body));
    (unrelated(docs[i].slug, docs[j].slug) ? pairs : related).push({ a: docs[i].slug, b: docs[j].slug, overlap: o });
  }

/* unique share: trigrams on this page that appear on NO sibling */
const uniq = docs.map((d, i) => {
  const others = new Set();
  docs.forEach((o, k) => { if (k !== i) for (const t of o.body) others.add(t); });
  let u = 0;
  for (const t of d.body) if (!others.has(t)) u++;
  return { slug: d.slug, uniqueShare: u / (d.body.size || 1), bodyTrigrams: d.body.size };
});

pairs.sort((x, y) => y.overlap - x.overlap);
const result = {
  label, family, pages: docs.length,
  unrelatedPairs: pairs.length,
  medianOverlapUnrelated: median(pairs.map((p) => p.overlap)),
  p90OverlapUnrelated: pairs.length ? pairs[Math.floor(pairs.length * 0.1)].overlap : 0,
  worstPair: pairs[0] || null,
  medianOverlapRelated: median(related.map((p) => p.overlap)),
  medianUniqueShare: median(uniq.map((u) => u.uniqueShare)),
  medianBodyTrigrams: median(uniq.map((u) => u.bodyTrigrams)),
  leastUnique: [...uniq].sort((a, b) => a.uniqueShare - b.uniqueShare).slice(0, 8),
};

const pct = (x) => `${(x * 100).toFixed(1)}%`;
console.log(`\n${label}: ${docs.length} pages, ${pairs.length} unrelated pairs`);
console.log(`  median overlap, unrelated pair : ${pct(result.medianOverlapUnrelated)}`);
console.log(`  worst 10% of unrelated pairs   : ${pct(result.p90OverlapUnrelated)} or more`);
if (result.worstPair) console.log(`  worst pair                     : ${pct(result.worstPair.overlap)}  ${result.worstPair.a} / ${result.worstPair.b}`);
console.log(`  median overlap, pair sharing a city : ${pct(result.medianOverlapRelated)}`);
console.log(`  median unique share per page   : ${pct(result.medianUniqueShare)}`);
console.log(`  median body trigrams per page  : ${result.medianBodyTrigrams}`);
console.log(`  least unique: ${result.leastUnique.map((u) => `${u.slug} ${pct(u.uniqueShare)}`).join(", ")}`);

if (outArg) {
  const out = outArg.split("=")[1];
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(result, null, 2), "utf8");
  console.log(`\nwritten: ${out}`);
}
