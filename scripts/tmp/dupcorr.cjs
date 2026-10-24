const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
for (const s of ['delhi-to-corbett','delhi-to-jim-corbett','corbett-to-delhi','jim-corbett-to-delhi']) {
  const r = travelByCarRoutes[s];
  if (!r) { console.log(s, '-> MISSING'); continue; }
  console.log(`${s.padEnd(22)} ${String(r.totalDistance).padStart(4)}km  ${r.drivingTime.padEnd(12)} stages=${r.roadMap.length} faqs=${r.faqs.length}  origin="${r.origin}" dest="${r.destination}"`);
}
// any other pairs where one slug is a prefix-variant of another?
const keys = Object.keys(travelByCarRoutes);
const norm = (s) => s.replace(/jim-corbett/g,'corbett').replace(/-national-park/g,'').replace(/spiti-valley/g,'spiti').replace(/wagah-border/g,'wagah').replace(/golden-temple/g,'amritsar');
const byNorm = {};
for (const k of keys) { const n = norm(k); (byNorm[n] = byNorm[n] || []).push(k); }
const dups = Object.entries(byNorm).filter(([,v]) => v.length > 1);
console.log('\nslug pairs that describe the same corridor:', dups.length);
for (const [n, v] of dups) console.log('  ', n, '->', v.join('  |  '));
