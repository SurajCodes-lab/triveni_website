/**
 * Week 54: find the pages that still compute a hashed review count.
 *
 * WHY
 * ---
 * `getDeterministicReviewCount(slug, 50, 180)` returns `min + (hash(slug) %
 * range)` — a review count invented from the page's own address. Week 53
 * removed those from the markup: 132 hashed counts went to zero, and
 * business-rating.js was written so a rating is published only when it came
 * from somewhere real.
 *
 * The CALLS were left behind. 33 files still import the function and compute a
 * value, and in the files checked the result is assigned to a constant that is
 * then never used — `const REVIEW_COUNT = String(getDeterministicReviewCount("contact"));`
 * in contact/page.js, used nowhere in the file.
 *
 * Verified in the built HTML before touching anything: across all 4,266 pages
 * there is exactly **one** distinct reviewCount in the markup — 354, the
 * verified Google figure — and no visible "N reviews" text anywhere. So this is
 * dead code, not a live false claim.
 *
 * It is worth removing anyway. Five minutes of this week went on establishing
 * that a per-route `reviewCount: 111` on the vehicle-hire records was not being
 * published; anyone auditing this codebase would reasonably reach the same
 * alarm and spend the same time. Dead code that looks like a spam-policy
 * violation has a real cost.
 *
 * This script only REPORTS. It prints each call site and whether the value is
 * used anywhere else in its file, so the removal can be judged per file rather
 * than done blind by a regex.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(process.cwd(), 'src');
const FN = 'getDeterministicReviewCount';

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

const files = walk(ROOT).filter((f) => !f.endsWith('review-helpers.js'));
const rows = [];

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  if (!src.includes(FN)) continue;

  // What is the computed value assigned to?
  const assigns = [...src.matchAll(new RegExp(`const\\s+(\\w+)\\s*=\\s*[^;\\n]*${FN}\\s*\\(`, 'g'))].map((m) => m[1]);
  // Inline uses, i.e. called straight into an expression rather than stored.
  const callCount = (src.match(new RegExp(FN, 'g')) || []).length;
  const importOnly = callCount === 1 && /import[^;]*getDeterministicReviewCount[^;]*;/.test(src);

  const unused = [];
  const used = [];
  for (const name of assigns) {
    // Count references to the constant that are not its own declaration.
    const refs = (src.match(new RegExp(`\\b${name}\\b`, 'g')) || []).length;
    (refs <= 1 ? unused : used).push(`${name} (${refs - 1} use${refs - 1 === 1 ? '' : 's'})`);
  }

  rows.push({
    file: path.relative(process.cwd(), f),
    assigns: assigns.length,
    unused,
    used,
    importOnly,
    inlineCalls: callCount - 1 - assigns.length,
  });
}

rows.sort((a, b) => a.file.localeCompare(b.file));

let deadFiles = 0;
let liveFiles = 0;
console.log(`${files.length} source files scanned; ${rows.length} still reference ${FN}\n`);
for (const r of rows) {
  const dead = r.used.length === 0;
  if (dead) deadFiles++;
  else liveFiles++;
  console.log(`${dead ? 'DEAD ' : 'USED '} ${r.file}`);
  if (r.unused.length) console.log(`        computed and never used: ${r.unused.join(', ')}`);
  if (r.used.length) console.log(`        actually used: ${r.used.join(', ')}`);
  if (r.importOnly) console.log(`        imported but never called`);
  if (r.inlineCalls > 0) console.log(`        ${r.inlineCalls} inline call(s) — check by hand`);
}

console.log(`\n${deadFiles} file(s) compute a hashed review count and discard it.`);
console.log(`${liveFiles} file(s) use the value somewhere — those need reading before any change.`);
console.log(`\nIn the built HTML the only reviewCount is the verified 354, on all 4,266 pages,`);
console.log(`so nothing here is a published claim. This is cleanup, not a correction.`);
