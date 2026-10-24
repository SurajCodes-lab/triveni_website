/**
 * Week 54: what the search listing actually looks like, page by page.
 *
 * WHY THIS AND NOT A RANK CHECK
 * -----------------------------
 * The site averages position 8.5 across 6.53 million impressions, which means
 * the first page is mostly already won — 8.5 is the bottom of page one, not page
 * two. The click rate on those impressions is 0.60%, and position 8-10 on a
 * query that is not answered in the results page normally returns two to three
 * per cent. So a large part of the gap is not position at all: it is that the
 * listing arrives and does not get clicked.
 *
 * Three things decide that, and all three are measurable in the built HTML
 * without any external tool:
 *
 *   1. TRUNCATION. Google renders roughly 580px of title, which is about 60
 *      characters of mixed-case text. Past that the title is cut mid-phrase and
 *      whatever was at the end — the price, the city, the year — never appears.
 *      A description runs to about 155 characters on desktop and less on mobile.
 *
 *   2. DUPLICATION. Two pages with the same title compete for the same listing
 *      and neither accumulates the click history that the other is bleeding.
 *      This is the cheapest ranking fault on a 4,700-page site to create by
 *      accident and the easiest to find.
 *
 *   3. RICH-RESULT ELIGIBILITY. An FAQ block, a breadcrumb trail and a rating
 *      each change how much space the listing takes and therefore how much
 *      attention it gets. Missing markup is a listing competing at a size
 *      disadvantage.
 *
 * The output is per family, because the fix is per family: the near-city lists
 * convert at 3.42% and the distance pages at 0.02-0.17%, and spending a week on
 * the listings of the second group has already been measured as worthless.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const OUT = process.argv.find((a) => a.startsWith("--out="))?.split("=")[1];

/** Rough pixel width of a rendered title, which is what Google truncates on. */
const NARROW = new Set("ijlftIJ1!|.,;:'`()[]{}-".split(""));
const WIDE = new Set("mwMW@%".split(""));
const titleWidth = (s) => {
  let w = 0;
  for (const c of s) w += NARROW.has(c) ? 0.42 : WIDE.has(c) ? 1.25 : c === " " ? 0.45 : c === c.toUpperCase() && /[A-Z]/.test(c) ? 1.05 : 0.86;
  return Math.round(w * 10) / 10;
};
/** Google's title cut-off, in the same arbitrary units as titleWidth. */
const TITLE_BUDGET = 52;
const DESC_MAX = 160;
const DESC_MIN = 70;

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

const decode = (s) =>
  String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#x2F;/g, "/")
    .replace(/&nbsp;/g, " ").replace(/&[a-z#0-9]+;/gi, " ").trim();

const FAMILY = [
  [/^\/distance\//, "Distance"],
  [/^\/toll-cost\//, "Toll guide"],
  [/^\/trip-cost\//, "Trip cost"],
  [/^\/travel-by-car\//, "Driving guide"],
  [/^\/one-way-cab\//, "One-way cab"],
  [/^\/round-trip\//, "Round trip"],
  [/^\/places-to-visit-near-/, "Near-city list"],
  [/^\/weekend-getaways-/, "Weekend list"],
  [/^\/tempo-traveller\//, "Tempo traveller"],
  [/^\/bus-routes\//, "Bus route"],
  [/^\/railway-station-taxi\/|station-taxi$/, "Station taxi"],
  [/^\/airport-service\//, "Airport service"],
  [/^\/sightseeing\//, "Sightseeing"],
  [/^\/blog\//, "Guide / blog"],
  [/^\/cab-service\//, "Cab service city"],
  [/^\/corporate-transportation-service\//, "Corporate"],
  [/^\/wedding\//, "Wedding"],
  [/^\/local-taxi\//, "Local taxi"],
  [/^\/taxi-fare\//, "Taxi fare"],
  [/^\/tours-with-guide\//, "Tours with guide"],
];
const familyOf = (url) => (FAMILY.find(([re]) => re.test(url)) || [, "Other / root"])[1];

const files = await walk(APP);
const rows = [];
const byTitle = new Map();
const byDesc = new Map();

for (const f of files) {
  const html = await readFile(f, "utf8");
  const url = "/" + path.relative(APP, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^\(routes\)\//, "").replace(/^index$/, "");

  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
  const desc = decode(
    (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) ||
      html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i) || [])[1]
  );

  const row = {
    url,
    family: familyOf(url),
    title,
    titleChars: title.length,
    titleWidth: titleWidth(title),
    truncated: titleWidth(title) > TITLE_BUDGET,
    descChars: desc.length,
    descMissing: !desc,
    descShort: Boolean(desc) && desc.length < DESC_MIN,
    descLong: desc.length > DESC_MAX,
    hasFaq: /"@type"\s*:\s*"FAQPage"/.test(html) || /itemtype="https:\/\/schema\.org\/FAQPage"/i.test(html),
    hasBreadcrumb: /"@type"\s*:\s*"BreadcrumbList"/.test(html),
    hasRating: /"aggregateRating"/.test(html),
    hasSpeakable: /"@type"\s*:\s*"SpeakableSpecification"/.test(html),
  };
  rows.push(row);

  if (title) {
    if (!byTitle.has(title)) byTitle.set(title, []);
    byTitle.get(title).push(url);
  }
  if (desc) {
    if (!byDesc.has(desc)) byDesc.set(desc, []);
    byDesc.get(desc).push(url);
  }
}

const dupTitles = [...byTitle].filter(([, us]) => us.length > 1).sort((a, b) => b[1].length - a[1].length);
const dupDescs = [...byDesc].filter(([, us]) => us.length > 1).sort((a, b) => b[1].length - a[1].length);
const dupTitlePages = dupTitles.reduce((n, [, us]) => n + us.length, 0);
const dupDescPages = dupDescs.reduce((n, [, us]) => n + us.length, 0);

const pct = (n, d) => `${((100 * n) / (d || 1)).toFixed(1)}%`;
console.log(`pages audited                 : ${rows.length}`);
console.log(`titles truncated in the SERP  : ${rows.filter((r) => r.truncated).length}  (${pct(rows.filter((r) => r.truncated).length, rows.length)})`);
console.log(`titles missing                : ${rows.filter((r) => !r.title).length}`);
console.log(`pages sharing a title         : ${dupTitlePages} across ${dupTitles.length} duplicated titles`);
console.log(`descriptions missing          : ${rows.filter((r) => r.descMissing).length}`);
console.log(`descriptions over ${DESC_MAX} chars   : ${rows.filter((r) => r.descLong).length}`);
console.log(`descriptions under ${DESC_MIN} chars  : ${rows.filter((r) => r.descShort).length}`);
console.log(`pages sharing a description   : ${dupDescPages} across ${dupDescs.length} duplicated descriptions`);
console.log(`\nrich-result markup present:`);
console.log(`  FAQ          ${rows.filter((r) => r.hasFaq).length}  (${pct(rows.filter((r) => r.hasFaq).length, rows.length)})`);
console.log(`  breadcrumb   ${rows.filter((r) => r.hasBreadcrumb).length}  (${pct(rows.filter((r) => r.hasBreadcrumb).length, rows.length)})`);
console.log(`  rating       ${rows.filter((r) => r.hasRating).length}  (${pct(rows.filter((r) => r.hasRating).length, rows.length)})`);
console.log(`  speakable    ${rows.filter((r) => r.hasSpeakable).length}  (${pct(rows.filter((r) => r.hasSpeakable).length, rows.length)})`);

// per family
const fams = new Map();
for (const r of rows) {
  const e = fams.get(r.family) || { pages: 0, truncated: 0, descMissing: 0, descLong: 0, noFaq: 0, noBreadcrumb: 0, noRating: 0, medianWidth: [] };
  e.pages++;
  if (r.truncated) e.truncated++;
  if (r.descMissing) e.descMissing++;
  if (r.descLong) e.descLong++;
  if (!r.hasFaq) e.noFaq++;
  if (!r.hasBreadcrumb) e.noBreadcrumb++;
  if (!r.hasRating) e.noRating++;
  e.medianWidth.push(r.titleWidth);
  fams.set(r.family, e);
}
const median = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

console.log(`\n  ${"pages".padStart(6)} ${"trunc".padStart(6)} ${"noDesc".padStart(7)} ${"longDesc".padStart(9)} ${"noFAQ".padStart(6)} ${"noRating".padStart(9)}  family`);
for (const [fam, e] of [...fams].sort((a, b) => b[1].pages - a[1].pages)) {
  console.log(`  ${String(e.pages).padStart(6)} ${String(e.truncated).padStart(6)} ${String(e.descMissing).padStart(7)} ${String(e.descLong).padStart(9)} ${String(e.noFaq).padStart(6)} ${String(e.noRating).padStart(9)}  ${fam}`);
}

if (dupTitles.length) {
  console.log(`\nworst duplicated titles:`);
  for (const [t, us] of dupTitles.slice(0, 10)) console.log(`  ${String(us.length).padStart(4)} pages  "${t.slice(0, 84)}"\n              e.g. ${us.slice(0, 3).join(", ")}`);
}

if (OUT) {
  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(
    OUT,
    JSON.stringify(
      {
        pages: rows.length,
        truncated: rows.filter((r) => r.truncated).length,
        dupTitles: dupTitles.map(([t, us]) => ({ title: t, count: us.length, urls: us.slice(0, 20) })),
        dupDescs: dupDescs.slice(0, 50).map(([d, us]) => ({ description: d.slice(0, 120), count: us.length, urls: us.slice(0, 20) })),
        byFamily: Object.fromEntries([...fams].map(([k, v]) => [k, { ...v, medianTitleWidth: median(v.medianWidth) }])),
        worstTitles: [...rows].filter((r) => r.truncated).sort((a, b) => b.titleWidth - a.titleWidth).slice(0, 40).map((r) => ({ url: r.url, title: r.title, width: r.titleWidth })),
      },
      null,
      2
    ),
    "utf8"
  );
  console.log(`\nwritten: ${OUT}`);
}
