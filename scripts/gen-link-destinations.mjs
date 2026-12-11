import fs from 'node:fs';
const manifest = JSON.parse(fs.readFileSync('.next/routes-manifest.json', 'utf8'));
const known = new Set(JSON.parse(fs.readFileSync('src/generated/known-routes.json', 'utf8')));
const rules = new Map(manifest.redirects.filter(r => !r.has && !r.source.includes(':') && r.destination.startsWith('/')).map(r => [r.source, r.destination]));
const destinations = {};
for (const source of rules.keys()) {
  let target = source;
  const seen = new Set();
  while (rules.has(target)) {
    if (seen.has(target)) throw new Error(`Redirect cycle: ${source}`);
    seen.add(target); target = rules.get(target);
  }
  if (!known.has(target) && target !== '/') throw new Error(`Missing final destination for ${source}: ${target}`);
  destinations[source] = target;
}
const file = 'src/generated/link-destinations.json';
const output = JSON.stringify(destinations);
if (process.argv.includes('--check')) {
  const current = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (JSON.stringify(current) !== output) {
    console.error('Link destinations changed: run node scripts/gen-link-destinations.mjs, then rebuild so source and served links agree.');
    process.exitCode = 1;
  }
} else fs.writeFileSync(file, output);
console.log(`Verified ${Object.keys(destinations).length} final internal-link destinations.`);
