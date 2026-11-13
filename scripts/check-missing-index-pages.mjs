#!/usr/bin/env node
/**
 * Assert that every route directory containing a dynamic segment also has its
 * own index page.
 *
 * Week 57: seven families were found with a [route] child and no page.js of
 * their own, so the parent URL returned 404 while all 149 children returned
 * 200. /innova-hire was one of four URLs the client plan told the client to
 * open and check.
 *
 * This is invisible to per-page auditing: the children are in the sitemap,
 * they build, they return 200, and nothing flags a page that was never built
 * because there is no page to measure. Hence this check.
 *
 *   node scripts/check-missing-index-pages.mjs
 *
 * Exits 1 if any parent is missing an index page.
 */
import { readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROUTES = join(process.cwd(), 'src', 'app', '(routes)');
const DYNAMIC = /^\[.+\]$/;

// Families that are deliberately child-only. Add a slug here ONLY with a
// reason — a parent that should 404 is unusual.
const ALLOWED_WITHOUT_INDEX = new Set([
  // (none at present)
]);

if (!existsSync(ROUTES)) {
  console.error(`route directory not found: ${ROUTES}`);
  process.exit(1);
}

const offenders = [];
let checked = 0;

for (const name of readdirSync(ROUTES)) {
  const dir = join(ROUTES, name);
  if (!statSync(dir).isDirectory()) continue;

  const entries = readdirSync(dir);
  const hasDynamicChild = entries.some(
    (e) => DYNAMIC.test(e) && statSync(join(dir, e)).isDirectory(),
  );
  if (!hasDynamicChild) continue;

  checked += 1;
  const hasIndex = entries.includes('page.js') || entries.includes('page.jsx');
  if (!hasIndex && !ALLOWED_WITHOUT_INDEX.has(name)) {
    const dynamicSegs = entries.filter((e) => DYNAMIC.test(e));
    offenders.push({ name, dynamicSegs });
  }
}

console.log(`route families with a dynamic segment: ${checked}`);

if (offenders.length === 0) {
  console.log('all have an index page — OK');
  process.exit(0);
}

console.error(`\nMISSING INDEX PAGE on ${offenders.length} famil${offenders.length === 1 ? 'y' : 'ies'}:`);
for (const o of offenders) {
  console.error(`  /${o.name}  (has ${o.dynamicSegs.join(', ')} but no page.js)`);
  console.error(`     -> https://www.trivenicabs.in/${o.name} will return 404`);
}
console.error('\nEither add src/app/(routes)/<name>/page.js, or add the slug to');
console.error('ALLOWED_WITHOUT_INDEX in this script with a reason.');
process.exit(1);
