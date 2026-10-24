// scripts/week54-enforce-desc-budget.mjs
//
// Put the published description budget back in charge of the pages that bypass it.
//
// WHY
// ---
// serp-ctr.js sets DESC_BUDGET = 200 and says why: "Google renders roughly
// 155-160 characters; 200 is the hard ceiling we allow." Measured across the
// build, the median description is 156 and the 95th percentile is 198, so the
// policy is working almost everywhere.
//
// 68 pages breach it, up to 345 characters. They are pages whose metadata was
// written as a literal by a generator that never routed it through
// tightenDescription, so the budget simply did not apply to them. Everything
// past ~160 characters is invisible in the result, and on these pages what is
// past it is the part worth reading: the trailing sentences are boilerplate
// ("Chauffeur-driven, fare fixed before travel. Call 7668570551.") while the
// named destinations and their distances sit in front of it.
//
// This wraps the literal in a tightenDescription() call rather than editing the
// text. The long string stays in the file as the authored source, the budget is
// applied at build time, and the next generator run cannot undo it — which a
// one-off trim of the text would not achieve.
import { readFileSync, writeFileSync } from 'node:fs';
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { load } = require('./week48-source-loader.cjs');
const { tightenDescription, DESC_BUDGET } = load('src/lib/seo/serp-ctr.js');

const ROUTES = path.join('src', 'app', '(routes)');
const IMPORT = "import { tightenDescription } from '@/lib/seo/serp-ctr';";

function walk(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name === 'page.js' || e.name === 'page.jsx') acc.push(p);
  }
  return acc;
}

/** The `description: '...'` entries in a file, with their quote style. */
function descLiterals(src) {
  const out = [];
  const re = /(\bdescription:\s*)(['"`])((?:\.|(?!\2)[\s\S])*)\2/g;
  let m;
  while ((m = re.exec(src))) {
    out.push({ at: m.index, len: m[0].length, prefix: m[1], quote: m[2], body: m[3] });
  }
  return out;
}

const files = walk(ROUTES);
let touched = 0;
let wrapped = 0;
const report = [];

for (const f of files) {
  let src = readFileSync(f, 'utf8');
  const lits = descLiterals(src).filter((l) => {
    // Measure the authored text the way a browser would see it.
    const text = l.body.replace(/\'/g, "'").replace(/\\"/g, '"').replace(/\n/g, ' ');
    return text.length > DESC_BUDGET;
  });
  if (!lits.length) continue;

  // Rewrite from the end so earlier offsets stay valid.
  let changed = 0;
  for (const l of [...lits].reverse()) {
    const text = l.body.replace(/\'/g, "'").replace(/\\"/g, '"').replace(/\n/g, ' ');
    const after = tightenDescription(text);
    // Only rewrite where the budget actually produces a usable description —
    // if tightening cannot get it under the ceiling without gutting it, leave
    // it alone and report it rather than shipping a stub.
    if (after.length > DESC_BUDGET || after.length < 70) {
      report.push([f, `tightening gave ${after.length} chars — left alone`]);
      continue;
    }
    const replacement = `${l.prefix}tightenDescription(${l.quote}${l.body}${l.quote})`;
    src = src.slice(0, l.at) + replacement + src.slice(l.at + l.len);
    changed++;
    wrapped++;
  }
  if (!changed) continue;

  if (!src.includes("from '@/lib/seo/serp-ctr'")) {
    const lines = src.split('\n');
    const lastImport = lines.reduce((acc, l, i) => (l.startsWith('import ') ? i : acc), -1);
    lines.splice(lastImport + 1, 0, IMPORT);
    src = lines.join('\n');
  } else if (!/tightenDescription/.test(src.split('\n').filter((l) => l.startsWith('import ')).join('\n'))) {
    src = src.replace(/import \{([^}]*)\} from '@\/lib\/seo\/serp-ctr';/, (m0, names) =>
      `import {${names.replace(/\s+$/, '')}, tightenDescription } from '@/lib/seo/serp-ctr';`);
  }

  writeFileSync(f, src, 'utf8');
  touched++;
}

console.log(`DESC_BUDGET = ${DESC_BUDGET}`);
console.log(`page files scanned          : ${files.length}`);
console.log(`files rewritten             : ${touched}`);
console.log(`description literals wrapped: ${wrapped}`);
if (report.length) {
  console.log(`\nleft alone (${report.length}):`);
  for (const [f, why] of report) console.log(`  ${f}  ${why}`);
}
