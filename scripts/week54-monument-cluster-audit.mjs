/**
 * Week 54: why does the monument cluster convert at a fifth of site average?
 *
 * THE FACTS BEING EXPLAINED
 * -------------------------
 * Seventeen 2026 attraction guides carry 965,003 impressions — 15% of the
 * site's quarter — at 0.27% click rate, from positions 6 to 9. The same site
 * returns 1.51% from the toll guides at position 5.3 and 1.71% from the
 * near-city lists at position 8.2, so a page here CAN convert five times better
 * at these positions.
 *
 * It would be easy to file the whole cluster under "Google answers this in the
 * knowledge panel" and stop. Two things in the data say that is too convenient:
 *
 *   Nahargarh Fort, position 6.3 -> 0.43%
 *   Lotus Temple,   position 6.2 -> 0.22%
 *
 * Same position, half the click rate. Position is not what separates them, so
 * something on the page or in the listing is.
 *
 * WHAT THIS CHECKS
 * ----------------
 * For each page in the cluster, read from the built HTML:
 *
 *   * the title and description exactly as served, with their rendered width
 *   * whether the listing PROMISES the thing being searched — the opening time,
 *     the ticket price, the closed day, the last entry
 *   * whether the page ANSWERS it above the fold, and in what form
 *   * whether that answer is in structured data where a rich result can use it
 *   * how fast the specifics appear: the character offset of the first time and
 *     the first rupee figure in the visible text
 *
 * The output is a table, not a conclusion. The pattern is for a human to read.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const OUT = process.argv.find((a) => a.startsWith("--out="))?.split("=")[1];

/* The cluster, with its measured Search Console performance so the audit can be
 * read against it. Figures from the 18 October export. */
const CLUSTER = [
  { slug: "akshardham-temple-delhi-guide-2026", impr: 278599, clicks: 595, ctr: 0.21, pos: 8.3 },
  { slug: "ayodhya-ram-mandir-complete-travel-guide-2026", impr: 136313, clicks: 546, ctr: 0.40, pos: 7.3 },
  { slug: "india-gate-delhi-complete-guide-2026", impr: 99861, clicks: 294, ctr: 0.29, pos: 6.8 },
  { slug: "hawa-mahal-jaipur-complete-guide-2026", impr: 80049, clicks: 168, ctr: 0.21, pos: 6.8 },
  { slug: "city-palace-jaipur-complete-guide-2026", impr: 74572, clicks: 225, ctr: 0.30, pos: 7.3 },
  { slug: "lotus-temple-delhi-complete-guide-2026", impr: 73021, clicks: 163, ctr: 0.22, pos: 6.2 },
  { slug: "qutub-minar-delhi-complete-guide-2026", impr: 68760, clicks: 113, ctr: 0.16, pos: 9.1 },
  { slug: "nahargarh-fort-jaipur-complete-guide-2026", impr: 66819, clicks: 284, ctr: 0.43, pos: 6.3 },
  { slug: "mysore-palace-complete-guide-2026", impr: 64479, clicks: 162, ctr: 0.25, pos: 8.5 },
  { slug: "agra-fort-complete-guide-2026", impr: 12872, clicks: 24, ctr: 0.19, pos: 9.8 },
];

const NARROW = new Set("ijlftIJ1!|.,;:'`()[]{}-".split(""));
const WIDE = new Set("mwMW@%".split(""));
const widthOf = (s) => {
  let w = 0;
  for (const c of s) w += NARROW.has(c) ? 0.42 : WIDE.has(c) ? 1.25 : c === " " ? 0.45 : /[A-Z]/.test(c) ? 1.05 : 0.86;
  return Math.round(w * 10) / 10;
};
const TITLE_BUDGET = 52;

const decode = (s) =>
  String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#x2F;/g, "/")
    .replace(/&nbsp;/g, " ").replace(/&[a-z#0-9]+;/gi, " ").trim();

const TIME_RE = /\b\d{1,2}(?::\d{2})?\s?(?:AM|PM|am|pm)\b/;
const RUPEE_RE = /₹\s?\d[\d,]*/;
const CLOSED_RE = /\bclosed\b[^.]{0,40}\b(mon|tue|wed|thu|fri|sat|sun)/i;
const LASTENTRY_RE = /\blast entry\b/i;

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

const files = await walk(path.join(APP, "blog"));
const byName = new Map(files.map((f) => [path.basename(f, ".html"), f]));

const rows = [];
for (const c of CLUSTER) {
  const f = byName.get(c.slug);
  if (!f) { rows.push({ ...c, missing: true }); continue; }
  const html = await readFile(f, "utf8");

  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
  const desc = decode(
    (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) ||
      html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i) || [])[1]
  );

  // Visible text, in document order, so "how soon" is measurable.
  const vis = decode(
    html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " ")
  ).replace(/\s+/g, " ");

  // Where the page body genuinely starts — past the nav furniture.
  const h1 = vis.search(/\S/) >= 0 ? vis.indexOf(decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "@@none@@")) : -1;
  const bodyStart = h1 > 0 ? h1 : 0;
  const body = vis.slice(bodyStart);

  const firstTime = body.search(TIME_RE);
  const firstRupee = body.search(RUPEE_RE);

  rows.push({
    ...c,
    title,
    titleWidth: widthOf(title),
    titleTruncated: widthOf(title) > TITLE_BUDGET,
    // Detect the FIGURE, not the word. The first version tested for
    // "ticket|price|fee|free" and so scored "City Palace Jaipur: Timings,
    // Entry ₹75 & Delhi Cab ₹3,300" as giving no price away — the most
    // figure-laden title in the cluster. The conclusion drawn from that run
    // was wrong in the direction that flattered the hypothesis, which is the
    // direction to be most suspicious of.
    titleGivesTime: TIME_RE.test(title),
    titleGivesPrice: RUPEE_RE.test(title) || /free entry/i.test(title),
    titlePromisesTime: /(?:timing|timings|hours|open)/i.test(title),
    titlePromisesPrice: /(?:ticket|tickets|price|entry fee|fee)/i.test(title),
    descChars: desc.length,
    descHasTime: TIME_RE.test(desc),
    descHasPrice: RUPEE_RE.test(desc) || /\bfree\b/i.test(desc),
    descNamesSubject: desc.toLowerCase().includes(c.slug.split("-")[0]),
    // how far into the body before the reader meets a real figure
    timeAt: firstTime < 0 ? null : firstTime,
    priceAt: firstRupee < 0 ? null : firstRupee,
    hasClosedDay: CLOSED_RE.test(body),
    hasLastEntry: LASTENTRY_RE.test(body),
    // structured data a rich result could use
    schemaFaq: /"@type"\s*:\s*"FAQPage"/.test(html),
    schemaPlace: /"@type"\s*:\s*"(?:TouristAttraction|LandmarksOrHistoricalBuildings|Place|Museum|PlaceOfWorship)"/.test(html),
    schemaOpeningHours: /"openingHoursSpecification"/.test(html),
    schemaOffers: /"@type"\s*:\s*"Offer"/.test(html),
    words: body.split(" ").length,
  });
}

rows.sort((a, b) => b.ctr - a.ctr);

const yn = (b) => (b ? "y" : "·");
console.log("ranked by click rate, best first\n");
console.log(`  ${"CTR".padStart(6)} ${"pos".padStart(5)} ${"impr".padStart(8)} | title: ${"w".padStart(5)} trunc time price | desc: ${"len".padStart(4)} time price subj | body: ${"timeAt".padStart(7)} ${"priceAt".padStart(8)} closed lastEnt | schema: place hours offers`);
for (const r of rows) {
  if (r.missing) { console.log(`  ${r.ctr.toFixed(2)}%  — page not found in build: ${r.slug}`); continue; }
  console.log(
    `  ${(r.ctr.toFixed(2) + "%").padStart(6)} ${String(r.pos).padStart(5)} ${String(r.impr).padStart(8)} |` +
    ` ${String(r.titleWidth).padStart(5)} ${yn(r.titleTruncated).padStart(5)} ${yn(r.titleGivesTime).padStart(4)} ${yn(r.titleGivesPrice).padStart(5)} |` +
    ` ${String(r.descChars).padStart(4)} ${yn(r.descHasTime).padStart(4)} ${yn(r.descHasPrice).padStart(5)} ${yn(r.descNamesSubject).padStart(4)} |` +
    ` ${String(r.timeAt ?? "—").padStart(7)} ${String(r.priceAt ?? "—").padStart(8)} ${yn(r.hasClosedDay).padStart(6)} ${yn(r.hasLastEntry).padStart(7)} |` +
    ` ${yn(r.schemaPlace).padStart(5)} ${yn(r.schemaOpeningHours).padStart(5)} ${yn(r.schemaOffers).padStart(6)}`
  );
}

console.log("\ntitles as served:");
for (const r of rows) if (!r.missing) console.log(`  ${(r.ctr.toFixed(2) + "%").padStart(6)}  ${r.title}`);

console.log("\ndescriptions as served:");
for (const r of rows) if (!r.missing) console.log(`  ${(r.ctr.toFixed(2) + "%").padStart(6)}  ${(r.title || "").split(/[|:]/)[0].trim().slice(0, 22).padEnd(22)} ${String(r.descChars).padStart(3)}ch`);

/* the comparison the whole audit exists for */
const top = rows.filter((r) => !r.missing && r.ctr >= 0.29);
const bot = rows.filter((r) => !r.missing && r.ctr <= 0.22);
const share = (set, k) => (set.length ? set.filter((r) => r[k]).length / set.length : 0);
const avg = (set, k) => {
  const v = set.map((r) => r[k]).filter((x) => typeof x === "number");
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
};
console.log(`\nbetter half (CTR >= 0.29%, n=${top.length}) vs worse half (CTR <= 0.22%, n=${bot.length}):`);
for (const k of ["titleGivesTime", "titleGivesPrice", "titlePromisesTime", "titlePromisesPrice", "titleTruncated", "descHasTime", "descHasPrice", "hasClosedDay", "hasLastEntry", "schemaPlace", "schemaOpeningHours", "schemaOffers"]) {
  const a = share(top, k), b = share(bot, k);
  const mark = Math.abs(a - b) >= 0.34 ? "  <<<" : "";
  console.log(`  ${k.padEnd(22)} ${(100 * a).toFixed(0).padStart(4)}%  vs ${(100 * b).toFixed(0).padStart(4)}%${mark}`);
}
for (const k of ["titleWidth", "descChars", "timeAt", "priceAt", "words"]) {
  console.log(`  ${k.padEnd(22)} ${String(avg(top, k)).padStart(5)}  vs ${String(avg(bot, k)).padStart(5)}`);
}

if (OUT) {
  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(rows, null, 2), "utf8");
  console.log(`\nwritten: ${OUT}`);
}
