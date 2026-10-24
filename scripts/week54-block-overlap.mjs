/**
 * Week 54: overlap attributed to each h2 section of a page family.
 *
 * The section split showed the FAQ is not where most of the shared text lives.
 * This goes one level finer: every h2 section is measured against the same
 * section on unrelated sibling pages, so the rewrite can be aimed at the three
 * or four blocks actually producing the duplication instead of the whole page.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const family = process.argv[2] || "travel-by-car";
const listArg = process.argv.find((a) => a.startsWith("--list="));
const outArg = process.argv.find((a) => a.startsWith("--out="));

const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
const shingles = (ws, n = 3) => { const s = new Set(); for (let i = 0; i + n <= ws.length; i++) s.add(ws.slice(i, i + n).join(" ")); return s; };
const contained = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size || 1); };
const median = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

async function walk(dir, acc = []) {
  let es; try { es = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of es) { const p = path.join(dir, e.name); if (e.isDirectory()) await walk(p, acc); else if (e.name.endsWith(".html")) acc.push(p); }
  return acc;
}
const allHtml = await walk(APP);
const step = Math.max(1, Math.floor(allHtml.length / 400));
const sample = allHtml.filter((_, i) => i % step === 0).slice(0, 400);
const seen = new Map();
for (const f of sample) for (const t of shingles(text(await readFile(f, "utf8")))) seen.set(t, (seen.get(t) || 0) + 1);
const cut = Math.ceil(sample.length * 0.8);
const furniture = new Set([...seen].filter(([, n]) => n >= cut).map(([t]) => t));

/** Normalise a heading so the same block on two pages matches: strip the place
 *  names out by removing any word that is capitalised mid-sentence is fragile,
 *  so instead strip everything that is not a stop-word-ish shape. Simpler and
 *  more reliable: remove the origin/destination tokens taken from the slug. */
const norm = (h, slug) => {
  const parts = slug.split("-to-").flatMap((s) => s.split("-"));
  let t = h.toLowerCase();
  for (const p of parts) t = t.split(p).join("");
  return t.replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim() || "(untitled)";
};

function sections(html, slug) {
  const out = [];
  const re = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  const marks = [];
  let m;
  while ((m = re.exec(html))) marks.push({ at: m.index, end: m.index + m[0].length, title: text(m[1]).join(" ") });
  for (let i = 0; i < marks.length; i++) {
    const body = html.slice(marks[i].end, i + 1 < marks.length ? marks[i + 1].at : html.length);
    out.push({ key: norm(marks[i].title, slug), raw: marks[i].title, sh: new Set([...shingles(text(body))].filter((t) => !furniture.has(t))) });
  }
  return out;
}

const want = listArg ? new Set((await readFile(listArg.split("=")[1], "utf8")).split(/\r?\n/).map((s) => s.trim()).filter(Boolean)) : null;
const files = (await walk(path.join(APP, family))).filter((f) => !want || want.has(path.basename(f, ".html"))).sort();

const bySection = new Map();
const docs = [];
for (const f of files) {
  const slug = path.basename(f, ".html");
  const secs = sections(await readFile(f, "utf8"), slug);
  docs.push({ slug, secs });
  for (const s of secs) {
    if (!bySection.has(s.key)) bySection.set(s.key, []);
    bySection.get(s.key).push({ slug, sh: s.sh, raw: s.raw });
  }
}

const ends = (s) => s.split("-to-").map((x) => x.trim());
const unrelated = (a, b) => { const [a1, a2] = ends(a), [b1, b2] = ends(b); return ![a1, a2].some((x) => x === b1 || x === b2); };

const rows = [];
for (const [key, items] of bySection) {
  if (items.length < 4) continue;
  const ov = [];
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    if (!unrelated(items[i].slug, items[j].slug)) continue;
    ov.push(Math.max(contained(items[i].sh, items[j].sh), contained(items[j].sh, items[i].sh)));
  }
  if (!ov.length) continue;
  rows.push({ section: key, example: items[0].raw, pages: items.length, medianTrigrams: median(items.map((i) => i.sh.size)), overlap: median(ov) });
}
const totalTri = rows.reduce((a, r) => a + r.medianTrigrams, 0);
rows.forEach((r) => { r.shareOfPage = r.medianTrigrams / totalTri; r.contributedOverlap = r.shareOfPage * r.overlap; });
rows.sort((a, b) => b.contributedOverlap - a.contributedOverlap);

const pct = (x) => `${(x * 100).toFixed(1)}%`;
console.log(`\n${files.length} pages, ${rows.length} comparable h2 sections. Ranked by how much shared text each contributes to the page.\n`);
console.log(`  ${"overlap".padStart(8)} ${"% of page".padStart(10)} ${"contrib".padStart(8)}  section`);
for (const r of rows) console.log(`  ${pct(r.overlap).padStart(8)} ${pct(r.shareOfPage).padStart(10)} ${pct(r.contributedOverlap).padStart(8)}  ${r.example.slice(0, 64)}`);
console.log(`\n  sum of contributions = ${pct(rows.reduce((a, r) => a + r.contributedOverlap, 0))} (the page-level overlap, attributed)`);

if (outArg) { const out = outArg.split("=")[1]; await mkdir(path.dirname(out), { recursive: true }); await writeFile(out, JSON.stringify({ pages: files.length, rows }, null, 2), "utf8"); console.log(`\nwritten: ${out}`); }
