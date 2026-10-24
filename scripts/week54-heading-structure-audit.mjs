// scripts/week54-heading-structure-audit.mjs
//
// Heading structure across the built pages: the "Headings and structure" item
// on the SEO checklist, measured rather than assumed.
//
// WHAT IT CHECKS
//   1. Exactly one <h1>. Zero means nothing states what the page is; more than
//      one means the page states it twice with different words.
//   2. Level skips (h2 straight to h4). A screen reader announces the outline
//      from these, and a skipped level reads as a missing section.
//   3. Empty headings - a heading element whose text is blank after stripping
//      tags and icons. These come from icon-only or decorative markup and are
//      announced as an empty level.
//   4. The share of h2s that are question-shaped, per family. Not a target:
//      a fare table does not need a question over it. It is reported because
//      the families whose queries are overwhelmingly questions should look
//      different from the ones whose queries are not, and if they do not, that
//      is worth knowing.
//
// HOW IT READS THE PAGE
// ---------------------
// Only the SERVER-RENDERED markup, with <script> bodies removed first.
//
// That is not a detail. Four times this week a detector tested a proxy for the
// thing it was measuring and gave a wrong answer, and the one that reached
// production did so because a marker was present in the file but only inside
// an RSC payload. A heading inside a flight payload is not a heading on the
// page.
//
// Headings are also read from the DOM order they appear in, which for a
// Next.js page is document order - so the outline this reports is the outline
// a crawler builds.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");

function serverHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

/** Heading text as a reader hears it: tags gone, entities and icons collapsed. */
function headingText(inner) {
  return inner
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function headings(html) {
  const out = [];
  const re = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let m;
  while ((m = re.exec(html))) {
    out.push({ level: Number(m[1]), text: headingText(m[2]) });
  }
  return out;
}

const QUESTION = /^(how|what|where|when|which|why|who|is|are|do|does|can|should|will)\b/i;
const isQuestion = (t) => t.endsWith("?") || QUESTION.test(t);

function familyOf(route) {
  const s = route.replace(/^\//, "");
  const first = s.split("/")[0] || "root";
  if (/^blog/.test(s)) return "Blog";
  if (/^travel-by-car/.test(s)) return "Corridor / route";
  if (/^distance/.test(s)) return "Distance";
  if (/^toll-cost/.test(s)) return "Toll";
  if (/^one-way-cab/.test(s)) return "One-way cab";
  if (/^round-trip/.test(s)) return "Round trip";
  if (/^(railway-station-taxi|train-taxi|airport-service)/.test(s)) return "Station / airport";
  if (/airport-to-.*-(taxi|cab)$/.test(s)) return "Airport transfer";
  if (/^(tempo-traveller|force-urbania|maharaja|bus-)/.test(s)) return "Group vehicle";
  if (/^(wedding|corporate-transportation-service|event-transportation-service)/.test(s)) return "Wedding / corporate";
  if (/^(sightseeing|tour-package|tours-with-guide|religious-tours|chardham-yatra)/.test(s)) return "Tours";
  if (/^(local-taxi|cab-service|monthly-car-rental)/.test(s)) return "City service";
  if (!s.includes("/")) return "Root / landing";
  return `Other (${first})`;
}

async function walk(dir, base = "") {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, `${base}/${e.name}`)));
    else if (e.name.endsWith(".html")) {
      const slug = e.name.replace(/\.html$/, "");
      out.push({ file: full, route: slug === "index" ? base || "/" : `${base}/${slug}` });
    }
  }
  return out;
}

const pages = (await walk(APP)).filter((p) => !p.route.startsWith("/(") && !/\/_/.test(p.route));

const fam = new Map();
const noH1 = [];
const multiH1 = [];
const skips = [];
const empties = [];
let scanned = 0;

for (const p of pages) {
  let html;
  try {
    html = serverHtml(await readFile(p.file, "utf8"));
  } catch {
    continue;
  }
  scanned++;
  const hs = headings(html);
  const h1s = hs.filter((h) => h.level === 1);
  const f = familyOf(p.route);

  if (!fam.has(f)) fam.set(f, { pages: 0, h2: 0, q2: 0, noH1: 0, multiH1: 0, skip: 0, empty: 0 });
  const r = fam.get(f);
  r.pages++;

  if (h1s.length === 0) {
    r.noH1++;
    noH1.push(p.route);
  } else if (h1s.length > 1) {
    r.multiH1++;
    multiH1.push({ route: p.route, texts: h1s.map((h) => h.text).slice(0, 3) });
  }

  // Level skips, walking the outline in document order.
  let prev = 0;
  for (const h of hs) {
    if (prev && h.level > prev + 1) {
      r.skip++;
      skips.push({ route: p.route, from: prev, to: h.level, text: h.text.slice(0, 60) });
      break; // one report per page is enough to find the template
    }
    prev = h.level;
  }

  const blank = hs.filter((h) => !h.text);
  if (blank.length) {
    r.empty++;
    empties.push({ route: p.route, count: blank.length, levels: blank.map((b) => b.level) });
  }

  for (const h of hs.filter((h) => h.level === 2 && h.text)) {
    r.h2++;
    if (isQuestion(h.text)) r.q2++;
  }
}

const pad = (s, n) => String(s).padEnd(n);
console.log(`${scanned} built pages scanned\n`);

console.log(
  pad("family", 22) + pad("pages", 7) + pad("no h1", 7) + pad("2+ h1", 7) + pad("skips", 7) + pad("empty", 7) + pad("h2s", 7) + "question h2"
);
const rows = [...fam.entries()].sort((a, b) => b[1].pages - a[1].pages);
for (const [name, r] of rows) {
  const share = r.h2 ? `${Math.round((r.q2 / r.h2) * 100)}%` : "-";
  console.log(
    pad(name.slice(0, 20), 22) + pad(r.pages, 7) + pad(r.noH1 || "", 7) + pad(r.multiH1 || "", 7) +
      pad(r.skip || "", 7) + pad(r.empty || "", 7) + pad(r.h2, 7) + share
  );
}

const tot = (k) => rows.reduce((s, [, r]) => s + r[k], 0);
console.log(
  "\n" + pad("TOTAL", 22) + pad(tot("pages"), 7) + pad(tot("noH1"), 7) + pad(tot("multiH1"), 7) +
    pad(tot("skip"), 7) + pad(tot("empty"), 7) + pad(tot("h2"), 7) +
    `${Math.round((tot("q2") / Math.max(tot("h2"), 1)) * 100)}%`
);

const show = (label, list, fmt) => {
  if (!list.length) return;
  console.log(`\n${label} (${list.length}):`);
  for (const x of list.slice(0, 12)) console.log("   " + fmt(x));
  if (list.length > 12) console.log(`   ... and ${list.length - 12} more`);
};

show("Pages with NO h1", noH1, (x) => x);
show("Pages with MORE THAN ONE h1", multiH1, (x) => `${x.route}  ${x.texts.map((t) => `"${t.slice(0, 40)}"`).join(" + ")}`);
show("Heading level skips", skips, (x) => `${x.route}  h${x.from} -> h${x.to}  "${x.text}"`);
show("Empty headings", empties, (x) => `${x.route}  ${x.count} blank (h${x.levels.join(", h")})`);

console.log(
  "\nQuestion share is reported, not targeted: a fare table does not need a"
);
console.log(
  "question over it. It is here so a family whose queries are questions can be"
);
console.log("compared against one whose queries are not.");
