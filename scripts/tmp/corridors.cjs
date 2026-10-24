const { load } = require('../week48-source-loader.cjs');
const fs = require('fs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const have = new Set(Object.keys(travelByCarRoutes));
const MANIFEST = JSON.parse(fs.readFileSync('src/generated/known-routes.json','utf8'));
const served = new Set(Array.isArray(MANIFEST) ? MANIFEST : (MANIFEST.routes || Object.keys(MANIFEST)));
console.log('manifest entries:', served.size);
// corridors that are bookable: a /distance/ or /one-way-cab/ page exists
const corridors = new Set();
for (const r of served) {
  const m = String(r).match(/^\/(distance|one-way-cab|round-trip)\/([a-z0-9-]+-to-[a-z0-9-]+)$/);
  if (m) corridors.add(m[2]);
}
console.log('bookable corridors:', corridors.size);
const missing = [...corridors].filter(c => !have.has(c)).sort();
console.log('with a driving guide:', [...corridors].filter(c=>have.has(c)).length);
console.log('without:', missing.length);
fs.writeFileSync('scripts/tmp/missing-corridors.txt', missing.join('\n'));
console.log(missing.slice(0,15).join('\n'));
