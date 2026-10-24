// scripts/week54-title-meta-audit.mjs
//
// Title and meta-description lengths across the built pages: the "Title tags
// and meta descriptions" item on the SEO checklist.
//
// WHAT THE NUMBERS MEAN
// ---------------------
// The checklist says 50-60 characters for a title. That is a display budget,
// not a ranking rule: Google truncates the link text at roughly 580px on
// desktop, which lands near 60 characters for mixed-case Latin text. Under 50
// is not a fault - it is a short title, and a short accurate title beats a
// padded one. Over ~60 is a real cost, because the end of the line is replaced
// with an ellipsis and whatever fact sat there is not read.
//
// So this reports three bands and treats only the over-budget one as a defect:
//
//   under 30      suspiciously terse - worth a look, not a fault
//   30-60         fine
//   over 60       truncated in the SERP
//
// Descriptions are measured the same way against ~155 characters, which is
// where the two-line desktop snippet ends.
//
// WHY IT READS THE BUILT HTML
// ---------------------------
// Because that is what ships. Next.js resolves `metadata` at build time
// through generateMetadata, tightenTitle and - until Week 53 - a layout
// title.template that silently added 16 characters after the tightening had
// already been done. A source-level check of the title strings would have
// missed that entirely; the rendered <title> would not.
//
// Duplicate titles are also reported. Two pages competing on one title is a
// self-inflicted cannibalisation that no amount of content work fixes.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const APP = path.join(process.cwd(), ".next", "server", "app");
const TITLE_MAX = 60;
const TITLE_SHORT = 30;

// The description ceiling is NOT a number chosen here. serp-ctr.js sets
// DESC_BUDGET = 200 and documents why: "Google renders roughly 155-160
// characters; 200 is the hard ceiling we allow." A description between 160 and
// 200 is a deliberate choice - the visible part carries the facts and the tail
// carries the boilerplate - so measuring against 155 would report 2,173
// "defects" that are the policy working as designed.
//
// Read from the module so this audit cannot drift away from the policy it is
// supposed to be checking.
const require_ = createRequire(import.meta.url);
const { DESC_BUDGET } = require_("./week48-source-loader.cjs").load("src/lib/seo/serp-ctr.js");
const DESC_MAX = DESC_BUDGET;
const DESC_RENDERED = 160; // where Google actually truncates; reported, not enforced
const DESC_SHORT = 70;

function decode(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function head(html) {
  const i = html.search(/<\/head>/i);
  return i > 0 ? html.slice(0, i) : html.slice(0, 120000);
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

const rows = [];
for (const p of pages) {
  let html;
  try {
    html = head(await readFile(p.file, "utf8"));
  } catch {
    continue;
  }
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const d =
    html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) ||
    html.match(/<meta\s+content="([^"]*)"\s+name="description"/i);
  rows.push({
    route: p.route,
    title: t ? decode(t[1]) : "",
    desc: d ? decode(d[1]) : "",
  });
}

const noTitle = rows.filter((r) => !r.title);
const noDesc = rows.filter((r) => !r.desc);
const longTitle = rows.filter((r) => r.title.length > TITLE_MAX).sort((a, b) => b.title.length - a.title.length);
const shortTitle = rows.filter((r) => r.title && r.title.length < TITLE_SHORT);
const longDesc = rows.filter((r) => r.desc.length > DESC_MAX).sort((a, b) => b.desc.length - a.desc.length);
const shortDesc = rows.filter((r) => r.desc && r.desc.length < DESC_SHORT);

const byTitle = new Map();
for (const r of rows) {
  if (!r.title) continue;
  const k = r.title.toLowerCase();
  if (!byTitle.has(k)) byTitle.set(k, []);
  byTitle.get(k).push(r.route);
}
const dupTitles = [...byTitle.entries()].filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length);

const byDesc = new Map();
for (const r of rows) {
  if (!r.desc) continue;
  const k = r.desc.toLowerCase();
  if (!byDesc.has(k)) byDesc.set(k, []);
  byDesc.get(k).push(r.route);
}
const dupDescs = [...byDesc.entries()].filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length);

const avg = (xs) => (xs.length ? Math.round(xs.reduce((s, n) => s + n, 0) / xs.length) : 0);

console.log(`${rows.length} built pages\n`);
console.log("TITLES");
console.log(`  missing                      ${noTitle.length}`);
console.log(`  over ${TITLE_MAX} chars (truncated)     ${longTitle.length}`);
console.log(`  under ${TITLE_SHORT} chars              ${shortTitle.length}`);
console.log(`  average length               ${avg(rows.filter((r) => r.title).map((r) => r.title.length))}`);
console.log(`  duplicated across pages      ${dupTitles.length} title(s) on ${dupTitles.reduce((s, [, v]) => s + v.length, 0)} pages`);

console.log("\nDESCRIPTIONS");
console.log(`  missing                      ${noDesc.length}`);
console.log(`  over the ${DESC_MAX}-char policy ceiling  ${longDesc.length}`);
console.log(`  over ~${DESC_RENDERED} (tail not shown)      ${rows.filter((r) => r.desc.length > DESC_RENDERED).length}   <- by design, see the note in this file`);
console.log(`  under ${DESC_SHORT} chars              ${shortDesc.length}`);
console.log(`  average length               ${avg(rows.filter((r) => r.desc).map((r) => r.desc.length))}`);
console.log(`  duplicated across pages      ${dupDescs.length} description(s) on ${dupDescs.reduce((s, [, v]) => s + v.length, 0)} pages`);

const show = (label, list, fmt, n = 12) => {
  if (!list.length) return;
  console.log(`\n${label} (${list.length}):`);
  for (const x of list.slice(0, n)) console.log("   " + fmt(x));
  if (list.length > n) console.log(`   ... and ${list.length - n} more`);
};

show("Titles over budget, longest first", longTitle, (r) => `${String(r.title.length).padStart(3)}  ${r.route}\n        "${r.title}"`);
show("Pages with no description", noDesc, (r) => r.route);
show("Descriptions over budget", longDesc, (r) => `${String(r.desc.length).padStart(3)}  ${r.route}`);
show("Duplicate titles", dupTitles, ([t, v]) => `${v.length}x  "${t.slice(0, 64)}"\n        ${v.slice(0, 3).join("  ")}${v.length > 3 ? "  ..." : ""}`);
show("Duplicate descriptions", dupDescs, ([t, v]) => `${v.length}x  "${t.slice(0, 64)}"\n        ${v.slice(0, 3).join("  ")}${v.length > 3 ? "  ..." : ""}`);
show("Suspiciously short titles", shortTitle, (r) => `${String(r.title.length).padStart(3)}  ${r.route}  "${r.title}"`);

console.log("\nUnder-budget is not a defect: a short accurate title beats a padded one.");
console.log("Only the over-budget and duplicate rows are things to fix.");
