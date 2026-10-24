/**
 * Week 54: WHERE in a driving guide does the duplication actually live?
 *
 * The week-53 fix gave 42 reverse guides six questions of their own, and the
 * FAQ overlap on those pages fell a long way. But the whole-page figure barely
 * moved — 67.7% unfixed against 63.9% fixed. That gap is the finding: the FAQ
 * was never where most of the shared text was.
 *
 * This splits each built page at the FAQ heading and measures the two halves
 * separately, so the next fix is aimed at the part that is actually generating
 * the overlap rather than the part that was easiest to see.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const family = process.argv[2] || "travel-by-car";
const lists = process.argv.slice(3).filter((a) => a.startsWith("--list="))
  .map((a) => { const [, v] = a.split("="); const [label, file] = v.split(":"); return { label, file }; });
const outArg = process.argv.find((a) => a.startsWith("--out="));

const text = (html) => {
  let t = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ");
  return t.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
};
const shingles = (ws, n = 3) => { const s = new Set(); for (let i = 0; i + n <= ws.length; i++) s.add(ws.slice(i, i + n).join(" ")); return s; };
const contained = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size || 1); };
const median = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

async function walk(dir, acc = []) {
  let es; try { es = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of es) { const p = path.join(dir, e.name); if (e.isDirectory()) await walk(p, acc); else if (e.name.endsWith(".html")) acc.push(p); }
  return acc;
}

/* furniture, same rule as week54-pair-overlap */
const allHtml = await walk(APP);
const step = Math.max(1, Math.floor(allHtml.length / 400));
const sample = allHtml.filter((_, i) => i % step === 0).slice(0, 400);
const seen = new Map();
for (const f of sample) for (const t of shingles(text(await readFile(f, "utf8")))) seen.set(t, (seen.get(t) || 0) + 1);
const cut = Math.ceil(sample.length * 0.8);
const furniture = new Set([...seen].filter(([, n]) => n >= cut).map(([t]) => t));

/* split a page at its FAQ heading. Everything from that heading to the next
 * h2 is the FAQ; the rest of the main content is "body". */
const FAQ_H2 = /<h2[^>]*>(?:(?!<\/h2>).)*FAQ(?:(?!<\/h2>).)*<\/h2>/is;
function split(html) {
  const m = FAQ_H2.exec(html);
  if (!m) return { faq: new Set(), body: null };
  const after = html.slice(m.index + m[0].length);
  const next = /<h2[^>]*>/i.exec(after);
  const faqHtml = next ? after.slice(0, next.index) : after;
  const bodyHtml = html.slice(0, m.index) + (next ? after.slice(next.index) : "");
  const strip = (s) => new Set([...shingles(text(s))].filter((t) => !furniture.has(t)));
  return { faq: strip(faqHtml), body: strip(bodyHtml) };
}

const ends = (s) => s.split("-to-").map((x) => x.trim());
const unrelated = (a, b) => { const [a1, a2] = ends(a), [b1, b2] = ends(b); return ![a1, a2].some((x) => x === b1 || x === b2); };

const report = {};
for (const { label, file } of lists) {
  const want = new Set((await readFile(file, "utf8")).split(/\r?\n/).map((s) => s.trim()).filter(Boolean));
  const files = (await walk(path.join(APP, family))).filter((f) => want.has(path.basename(f, ".html"))).sort();
  const docs = [];
  for (const f of files) {
    const { faq, body } = split(await readFile(f, "utf8"));
    if (!body) { console.warn(`  no FAQ heading found: ${path.basename(f)}`); continue; }
    docs.push({ slug: path.basename(f, ".html"), faq, body });
  }
  const fo = [], bo = [];
  for (let i = 0; i < docs.length; i++) for (let j = i + 1; j < docs.length; j++) {
    if (!unrelated(docs[i].slug, docs[j].slug)) continue;
    fo.push(Math.max(contained(docs[i].faq, docs[j].faq), contained(docs[j].faq, docs[i].faq)));
    bo.push(Math.max(contained(docs[i].body, docs[j].body), contained(docs[j].body, docs[i].body)));
  }
  report[label] = {
    pages: docs.length, pairs: fo.length,
    faqOverlap: median(fo), bodyOverlap: median(bo),
    medianFaqTrigrams: median(docs.map((d) => d.faq.size)),
    medianBodyTrigrams: median(docs.map((d) => d.body.size)),
  };
  const pct = (x) => `${(x * 100).toFixed(1)}%`;
  const r = report[label];
  console.log(`\n${label}  (${r.pages} pages, ${r.pairs} unrelated pairs)`);
  console.log(`  FAQ block overlap        : ${pct(r.faqOverlap)}   (${r.medianFaqTrigrams} trigrams, ${(100 * r.medianFaqTrigrams / (r.medianFaqTrigrams + r.medianBodyTrigrams)).toFixed(0)}% of the page)`);
  console.log(`  everything else overlap  : ${pct(r.bodyOverlap)}   (${r.medianBodyTrigrams} trigrams)`);
}

if (outArg) { const out = outArg.split("=")[1]; await mkdir(path.dirname(out), { recursive: true }); await writeFile(out, JSON.stringify(report, null, 2), "utf8"); console.log(`\nwritten: ${out}`); }
