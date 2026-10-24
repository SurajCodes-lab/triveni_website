/**
 * Week 54: pages promising cancellation terms the policy page does not offer.
 *
 * /cancellation-and-refund-policy publishes: 100% refund 7+ days before,
 * 50% refund 3-6 days before, nothing inside 72 hours, nothing on a no-show,
 * and refunds processed in 5-7 working days.
 *
 * The long-tail FAQ generator answers the same question with: free
 * cancellation up to 6 hours before pickup, a 25% charge inside 6 hours, a 50%
 * charge for a no-show, and a refund in 3 working days. Four claims, four
 * contradictions, all of them more generous than the policy — which is the
 * direction that costs money rather than merely looking untidy.
 *
 * This counts where each claim is served.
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

const CLAIMS = [
  ["free cancellation up to 6 hours", /free cancellation up to 6 hours before pickup/i],
  ["25% charge inside 6 hours", /within 6 hours of pickup attract a 25% charge/i],
  ["50% no-show charge", /no.show[^.]{0,80}attracts 50% charge/i],
  ["refund in 3 working days", /refund processed within 3 working days/i],
  ["cancellation free up to 6 hours (delay answer)", /cancellation is free up to 6 hours before scheduled pickup/i],
  ["waiting charge Rs150/hour", /waiting charge of ₹150\/hour/i],
  ["night allowance Rs250", /night.driving allowance of ₹250/i],
  ["monsoon demand down ~30%", /sees ~30% lower demand/i],
  ["complimentary child seats", /complimentary child seats are available/i],
  ["minimum 5 years commercial experience", /minimum 5 years of commercial experience/i],
  ["tolls typically Rs400-1,200", /typically ₹400-1,200 for one-way/i],
];

const files = await walk(APP);
const counts = new Map(CLAIMS.map(([k]) => [k, { pages: 0, byFamily: new Map() }]));
let affected = 0;

for (const f of files) {
  const html = await readFile(f, "utf8");
  const rel = "/" + path.relative(APP, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^\(routes\)\//, "");
  const fam = rel.replace(/^\//, "").split("/");
  const famKey = fam.length > 1 ? fam[0] : "(root-level pages)";
  let hit = false;
  for (const [key, re] of CLAIMS) {
    if (re.test(html)) {
      hit = true;
      const c = counts.get(key);
      c.pages++;
      c.byFamily.set(famKey, (c.byFamily.get(famKey) || 0) + 1);
    }
  }
  if (hit) affected++;
}

console.log(`pages built                         : ${files.length}`);
console.log(`pages carrying at least one of these: ${affected}\n`);
console.log(`  ${"pages".padStart(6)}  claim served`);
const rows = {};
for (const [key, c] of counts) {
  console.log(`  ${String(c.pages).padStart(6)}  ${key}`);
  if (c.pages) console.log(`          families: ${[...c.byFamily].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  rows[key] = { pages: c.pages, families: Object.fromEntries(c.byFamily) };
}

if (OUT) { await mkdir(path.dirname(OUT), { recursive: true }); await writeFile(OUT, JSON.stringify({ files: files.length, affected, claims: rows }, null, 2), "utf8"); console.log(`\nwritten: ${OUT}`); }
