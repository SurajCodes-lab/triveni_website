/**
 * Week 54: microdata Question nodes published without an answer.
 *
 * LongTailFAQ wraps each row in itemtype="https://schema.org/Question" with an
 * itemprop="name", and renders the acceptedAnswer only for the row that is
 * currently open — one of sixteen. So the served HTML carries fifteen Question
 * nodes per page that assert a question and declare no answer, and the fifteen
 * answers reach neither a crawler nor the page's JSON-LD.
 *
 * The component's own header says it "renders each Q as a <details> ... so AI
 * engines see structured Q&A even without parsing JSON-LD". It does not use
 * <details>, and the Q&A is not there to see.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const OUT = process.argv.find((a) => a.startsWith("--out="))?.split("=")[1];

async function walk(dir, acc = []) {
  let es; try { es = await readdir(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of es) { const p = path.join(dir, e.name); if (e.isDirectory()) await walk(p, acc); else if (e.name.endsWith(".html")) acc.push(p); }
  return acc;
}

const files = await walk(APP);
let pages = 0, nodes = 0, answerless = 0;
const byFamily = new Map();

for (const f of files) {
  const html = await readFile(f, "utf8");
  if (!html.includes("long-tail-faq")) continue;
  // Each row is an <article ... itemtype=".../Question"> ... </article>. Count
  // the rows, and the rows that contain an acceptedAnswer.
  // Matches both shapes this component has had: the <article> accordion it was,
  // and the <details> element it is now. A detector pinned to the old tag
  // reports a clean zero after the fix regardless of what the page says, which
  // is worse than no detector at all.
  const rows = html.split(/<(?:article|details)[^>]*itemtype="https:\/\/schema\.org\/Question"/i).slice(1);
  if (!rows.length) continue;
  pages++;
  const withAnswer = rows.filter((r) => /itemprop="acceptedAnswer"/i.test(r.slice(0, 4000))).length;
  nodes += rows.length;
  answerless += rows.length - withAnswer;
  const rel = path.relative(APP, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^\(routes\)\//, "");
  const fam = rel.split("/").length > 1 ? rel.split("/")[0] : "(root-level pages)";
  const e = byFamily.get(fam) || { pages: 0, nodes: 0, answerless: 0 };
  e.pages++; e.nodes += rows.length; e.answerless += rows.length - withAnswer;
  byFamily.set(fam, e);
}

console.log(`pages with a long-tail FAQ block : ${pages}`);
console.log(`Question nodes published         : ${nodes}`);
console.log(`...of those, with no answer      : ${answerless}  (${((100 * answerless) / (nodes || 1)).toFixed(1)}%)`);
console.log(`\n  ${"pages".padStart(6)} ${"answerless".padStart(11)}  family`);
const rows = [...byFamily].sort((a, b) => b[1].answerless - a[1].answerless);
for (const [fam, v] of rows) console.log(`  ${String(v.pages).padStart(6)} ${String(v.answerless).padStart(11)}  ${fam}`);

if (OUT) { await mkdir(path.dirname(OUT), { recursive: true }); await writeFile(OUT, JSON.stringify({ pages, nodes, answerless, byFamily: Object.fromEntries(rows) }, null, 2), "utf8"); console.log(`\nwritten: ${OUT}`); }
