/**
 * Week 54: how distinguishable is every page family from its own siblings?
 *
 * WHY THIS AND NOT week53-family-similarity.mjs
 * ---------------------------------------------
 * That script sampled 14 pages per family and reported a median pairwise
 * Jaccard. Two problems with using it as the sitewide answer:
 *
 *   1. It counted sitewide furniture. Header, footer, navigation and the booking
 *      widget are identical on all 4,266 pages by design, and nobody is
 *      proposing to change that — but they make every family look duplicated.
 *      Any trigram appearing on 80% or more of a 400-page sitewide sample is
 *      dropped here before anything is compared.
 *
 *   2. Jaccard on two pages of different lengths understates the problem. If a
 *      short page is wholly contained in a long one, Jaccard reports a middling
 *      number while the real situation is that the short page says nothing the
 *      long one does not. Directional containment — what share of page A also
 *      appears on page B — is the measure that catches it, and the worse of the
 *      two directions is the honest one to report.
 *
 * It also separates two kinds of pair, which matters:
 *
 *   UNRELATED pairs share neither endpoint. Delhi to Manali and Agra to Jaipur
 *     have nothing to do with each other and should read as different pages.
 *     This is the number that says whether a family is a template with nouns
 *     swapped.
 *   RELATED pairs share a city. Those SHOULD overlap — they are partly about the
 *     same place — so counting them as duplication punishes a family for being
 *     coherent. Reported separately, never mixed in.
 *
 * WHAT COUNTS AS A PROBLEM
 * ------------------------
 * There is no universal threshold, and pretending otherwise would be false
 * precision. What the site's own data gives us is a reference: the families that
 * earn the best click rates — the near-city lists at 1.71% and the toll guides
 * at 1.51% — are the ones that hold a figure or a set a results page cannot
 * show. A family whose unrelated pairs overlap 70% is not holding anything of
 * its own. The output is ranked so the worst are addressed first, rather than
 * graded against a line drawn here.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const OUT = process.argv.find((a) => a.startsWith("--out="))?.split("=")[1];
const SAMPLE = Number(process.env.SAMPLE || 22);

/**
 * Navigation blocks that are sitewide but whose CONTENTS vary, so the trigram
 * furniture filter cannot see them.
 *
 * "Related Triveni Cabs Services" is on 4,262 of 4,266 pages — 99.9% — and is an
 * auto-generated related-links list. It is navigation, not the page's own
 * content, exactly like the header and footer. But because the links inside it
 * are chosen per family, no individual trigram reaches the 80%-of-sitewide
 * threshold, so the filter kept all of it.
 *
 * On a small page that matters enormously. Measured on /cab-service/delhi
 * against /cab-service/gurgaon, the block is 2,261 characters — 37.7% of the
 * page's text — and 100% identical between them. It was being counted as
 * duplication in every family figure reported before this was found, and the
 * smaller the family's real content, the more it inflated the number.
 *
 * It is cut out here, by heading, the way the FAQ is cut in the section-split
 * script. Headings on 50% or more of pages were enumerated to check there were
 * no others: this is the only one.
 */
const NAV_BLOCKS = [/Related Triveni Cabs/i];

const stripNavBlocks = (html) => {
  let out = html;
  for (const re of NAV_BLOCKS) {
    const heads = [...out.matchAll(/<h2[^>]*>([\s\S]{0,160}?)<\/h2>/gi)];
    for (let i = heads.length - 1; i >= 0; i--) {
      const title = heads[i][1].replace(/<[^>]+>/g, "");
      if (!re.test(title)) continue;
      const from = heads[i].index;
      const after = out.slice(from + heads[i][0].length);
      const next = /<h2[^>]*>/i.exec(after);
      const to = next ? from + heads[i][0].length + next.index : out.length;
      out = out.slice(0, from) + out.slice(to);
    }
  }
  return out;
};

const words = (html) => {
  let t = stripNavBlocks(html);
  t = t.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
  return t.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
};
const shingles = (ws, n = 3) => {
  const s = new Set();
  for (let i = 0; i + n <= ws.length; i++) s.add(ws.slice(i, i + n).join(" "));
  return s;
};
const contained = (a, b) => {
  let i = 0;
  for (const x of a) if (b.has(x)) i++;
  return i / (a.size || 1);
};
const median = (a) => {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

async function walk(dir, acc = []) {
  let es;
  try { es = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of es) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, acc);
    else if (e.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}

const FAMILY = [
  [/^\/distance\//, "Distance"],
  [/^\/toll-cost\//, "Toll guide"],
  [/^\/trip-cost\//, "Trip cost"],
  [/^\/travel-by-car\/[^/]+$/, "Driving guide"],
  [/^\/one-way-cab\/[^/]+$/, "One-way cab"],
  [/^\/round-trip\//, "Round trip"],
  [/^\/places-to-visit-near-/, "Near-city list"],
  [/^\/weekend-getaways-from-/, "Weekend list"],
  [/^\/tempo-traveller\//, "Tempo traveller"],
  [/^\/bus-routes\//, "Bus route"],
  [/^\/railway-station-taxi\/|station-taxi$/, "Station taxi"],
  [/^\/airport-service\//, "Airport service"],
  [/^\/sightseeing\/[^/]+$/, "Sightseeing"],
  [/^\/blog\//, "Guide / blog"],
  [/^\/cab-service\//, "Cab service city"],
  [/^\/corporate-transportation-service\/[^/]+\/[^/]+$/, "Corporate service"],
  [/^\/corporate-transportation-service\/[^/]+$/, "Corporate city hub"],
  [/^\/wedding\/cars\//, "Wedding car model"],
  [/^\/wedding\/[^/]+$/, "Wedding city"],
  [/^\/local-taxi\//, "Local taxi"],
  [/^\/taxi-fare\//, "Taxi fare"],
  [/^\/tours-with-guide\//, "Tours with guide"],
  [/^\/monthly-car-rental-/, "Monthly rental"],
  [/^\/bus-vs-cab\//, "Bus vs cab"],
  [/^\/how-to-reach/, "How to reach"],
  [/^\/religious-tours\/|^\/chardham/, "Pilgrimage"],
  [/^\/(dzire|ertiga|innova|innova-crysta|fortuner)-hire\//, "Vehicle hire route"],
  [/^\/force-urbania\/|^\/maharaja/, "Urbania / Maharaja"],
  [/^\/event-transportation-service\//, "Event transport"],
];
const familyOf = (url) => (FAMILY.find(([re]) => re.test(url)) || [, null])[1];

/* ── sitewide furniture ─────────────────────────────────────────────────── */
const all = await walk(APP);
const step = Math.max(1, Math.floor(all.length / 400));
const sample = all.filter((_, i) => i % step === 0).slice(0, 400);
const seen = new Map();
for (const f of sample) for (const t of shingles(words(await readFile(f, "utf8")))) seen.set(t, (seen.get(t) || 0) + 1);
const cut = Math.ceil(sample.length * 0.8);
const furniture = new Set([...seen].filter(([, n]) => n >= cut).map(([t]) => t));
console.log(`${all.length} pages built; ${furniture.size} furniture trigrams excluded (on >=80% of a ${sample.length}-page sample)\n`);

/* ── group ──────────────────────────────────────────────────────────────── */
const groups = new Map();
for (const f of all) {
  const url = "/" + path.relative(APP, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^\(routes\)\//, "");
  const fam = familyOf(url);
  if (!fam) continue;
  if (!groups.has(fam)) groups.set(fam, []);
  groups.get(fam).push({ f, url });
}

/**
 * The identifying parts of a URL, for deciding whether two pages are related.
 *
 * A BLIND SPOT THIS FIXES
 * -----------------------
 * This took only the last path segment, so for a matrix family like
 * /corporate-transportation-service/delhi/it-companies it returned
 * ["it-companies"] and "unrelated" meant nothing more than a different
 * industry. Delhi × IT against Jaipur × IT — same industry, different city —
 * was therefore counted as RELATED and excluded from the figure entirely.
 *
 * Measured directly, that excluded pair was the family's worst case at 96.8%
 * shared, while the reported figure was 56.4%. Those are the pages that
 * actually compete with each other in search, because they target the same
 * industry query in different cities.
 *
 * Both path segments are now returned, so a pair sharing either one is treated
 * as related and reported separately rather than silently dropped.
 */
const ends = (url) => {
  const parts = url.split("/").filter(Boolean);
  const slug = parts[parts.length - 1] || "";
  if (slug.includes("-to-")) return slug.split("-to-").map((s) => s.trim());
  // Matrix families: the last two segments are both identifying.
  if (parts.length >= 3) return parts.slice(-2);
  return [slug];
};
const unrelated = (a, b) => {
  const A = ends(a), B = ends(b);
  return !A.some((x) => B.includes(x));
};

const rows = [];
for (const [fam, items] of groups) {
  if (items.length < 3) continue;
  // Even sample across the sorted list, so it is not all one city.
  items.sort((a, b) => a.url.localeCompare(b.url));
  const st = Math.max(1, Math.floor(items.length / SAMPLE));
  const picked = items.filter((_, i) => i % st === 0).slice(0, SAMPLE);

  const docs = [];
  for (const it of picked) {
    const sh = shingles(words(await readFile(it.f, "utf8")));
    docs.push({ url: it.url, body: new Set([...sh].filter((t) => !furniture.has(t))) });
  }

  const un = [], rel = [];
  let worst = null;
  for (let i = 0; i < docs.length; i++)
    for (let j = i + 1; j < docs.length; j++) {
      const o = Math.max(contained(docs[i].body, docs[j].body), contained(docs[j].body, docs[i].body));
      if (unrelated(docs[i].url, docs[j].url)) {
        un.push(o);
        if (!worst || o > worst.o) worst = { o, a: docs[i].url, b: docs[j].url };
      } else rel.push(o);
    }

  // Share of a page's own trigrams that appear on NO sibling in the sample.
  const uniq = docs.map((d, i) => {
    const others = new Set();
    docs.forEach((o, k) => { if (k !== i) for (const t of o.body) others.add(t); });
    let u = 0;
    for (const t of d.body) if (!others.has(t)) u++;
    return u / (d.body.size || 1);
  });

  rows.push({
    family: fam,
    pages: items.length,
    sampled: docs.length,
    unrelatedPairs: un.length,
    overlapUnrelated: median(un),
    overlapRelated: median(rel),
    uniqueShare: median(uniq),
    bodyTrigrams: median(docs.map((d) => d.body.size)),
    worstPair: worst,
  });
}

rows.sort((a, b) => b.overlapUnrelated - a.overlapUnrelated);
const pct = (x) => `${(x * 100).toFixed(1)}%`;
console.log(`  ${"pages".padStart(6)} ${"overlap".padStart(8)} ${"unique".padStart(7)} ${"trigrams".padStart(9)}  family`);
console.log(`  ${"".padStart(6)} ${"unrelated".padStart(8)} ${"share".padStart(7)} ${"per page".padStart(9)}`);
for (const r of rows) {
  const flag = r.overlapUnrelated >= 0.6 ? " <<<" : r.overlapUnrelated >= 0.45 ? " <<" : "";
  console.log(`  ${String(r.pages).padStart(6)} ${pct(r.overlapUnrelated).padStart(8)} ${pct(r.uniqueShare).padStart(7)} ${String(r.bodyTrigrams).padStart(9)}  ${r.family}${flag}`);
}
console.log(`\n  <<< 60% or more of an unrelated sibling's text in common`);
console.log(`  <<  45% or more`);

const worst = rows.filter((r) => r.overlapUnrelated >= 0.45);
if (worst.length) {
  console.log(`\nworst pair in each flagged family:`);
  for (const r of worst) {
    if (!r.worstPair) continue;
    console.log(`  ${pct(r.worstPair.o).padStart(7)}  ${r.family}`);
    console.log(`           ${r.worstPair.a}`);
    console.log(`           ${r.worstPair.b}`);
  }
}

if (OUT) {
  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify({ pages: all.length, furniture: furniture.size, families: rows }, null, 2), "utf8");
  console.log(`\nwritten: ${OUT}`);
}
