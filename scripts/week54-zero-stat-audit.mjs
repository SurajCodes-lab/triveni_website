/**
 * Week 54: how many pages serve a zero where a number should be?
 *
 * AnimatedStatCounter holds its value in useState(0) and counts up to the real
 * figure once the browser runs it. That is fine for a person. It is not fine
 * for what gets served: the HTML contains "0 km", "0.0 hr" and "Rs 0" where the
 * distance, the drive time and the fare should be — and on the driving guides
 * that block carries the speakable-headline / speakable-lead classes, which is
 * to say it is the block we have explicitly nominated as the page's answer.
 *
 * This counts the pages affected and the zeros on them, so the scale of the
 * fix is a measurement rather than an impression.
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
/* A stat counter renders as: <div class="stat-counter ..."><div class="text-4xl..."><prefix><span>VALUE</span>... */
const COUNTER = /class="stat-counter[^"]*"[^>]*>\s*<div[^>]*>([\s\S]{0,400}?)<\/div>\s*(?:<div[^>]*>([\s\S]{0,160}?)<\/div>)?/g;
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();

let pagesWithCounter = 0, pagesWithZero = 0, zeros = 0, counters = 0;
const byFamily = new Map();
const examples = [];

for (const f of files) {
  const html = await readFile(f, "utf8");
  if (!html.includes("stat-counter")) continue;
  pagesWithCounter++;
  const rel = "/" + path.relative(APP, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^\(routes\)\//, "");
  const parts = rel.replace(/^\//, "").split("/");
  const famKey = parts.length > 1 ? parts[0] : "(root-level pages)";
  let z = 0, c = 0;
  COUNTER.lastIndex = 0;
  let m;
  const local = [];
  while ((m = COUNTER.exec(html))) {
    c++;
    const value = strip(m[1]);
    const label = strip(m[2] || "");
    if (/^(?:₹|Rs\.?|\+|~)?\s*0(?:\.0+)?\s*(?:km|hr|hrs|%|★|\+|k|K)?$/i.test(value)) { z++; local.push(`${value} — ${label}`); }
  }
  counters += c; zeros += z;
  if (z) {
    pagesWithZero++;
    const e = byFamily.get(famKey) || { pages: 0, zeros: 0, counters: 0 };
    e.pages++; e.zeros += z; e.counters += c; byFamily.set(famKey, e);
    if (examples.length < 12) examples.push({ url: rel, zeros: local });
  } else {
    const e = byFamily.get(famKey) || { pages: 0, zeros: 0, counters: 0 };
    e.counters += c; byFamily.set(famKey, e);
  }
}

const rows = [...byFamily].filter(([, v]) => v.zeros).sort((a, b) => b[1].zeros - a[1].zeros);
console.log(`pages built                     : ${files.length}`);
console.log(`pages with an animated stat     : ${pagesWithCounter}`);
console.log(`pages serving at least one zero : ${pagesWithZero}`);
console.log(`stat counters found             : ${counters}`);
console.log(`counters serving a zero         : ${zeros}  (${((100 * zeros) / (counters || 1)).toFixed(1)}%)`);
console.log(`\n  ${"zeros".padStart(7)} ${"pages".padStart(7)}  family`);
for (const [fam, v] of rows) console.log(`  ${String(v.zeros).padStart(7)} ${String(v.pages).padStart(7)}  ${fam}`);
console.log(`\nexamples:`);
for (const e of examples.slice(0, 6)) console.log(`  ${e.url}\n    ${e.zeros.join("\n    ")}`);

if (OUT) { await mkdir(path.dirname(OUT), { recursive: true }); await writeFile(OUT, JSON.stringify({ files: files.length, pagesWithCounter, pagesWithZero, counters, zeros, byFamily: Object.fromEntries(rows), examples }, null, 2), "utf8"); console.log(`\nwritten: ${OUT}`); }
