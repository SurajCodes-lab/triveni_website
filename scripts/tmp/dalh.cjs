const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { routeClimbs } = load('src/utilis/routeTerrain.js');
const r = travelByCarRoutes['dalhousie-to-delhi'];
console.log('record present:', !!r);
if (!r) process.exit(0);
for (const k of ['origin','destination','totalDistance','drivingTime','bestCarType','highway','roadCondition','bestTime','localTip','description']) {
  console.log('  '+k.padEnd(16)+JSON.stringify(r[k]||null).slice(0,70));
}
console.log('  roadMap len     ', (r.roadMap||[]).length);
console.log('  routeNotes      ', JSON.stringify(r.routeNotes));
console.log('  foodStops       ', (r.foodStops||[]).length);
console.log('  petrolStops     ', r.petrolStops);
console.log('  seasonalWarnings', r.seasonalWarnings ? Object.keys(r.seasonalWarnings) : null);
console.log('  faqs            ', (r.faqs||[]).length);
try {
  const h = routeClimbs(r.roadMap, [r.highway, r.roadCondition, r.bestTime, r.localTip, ...(r.routeNotes||[]), r.description]);
  console.log('routeClimbs ok:', h);
} catch(e) { console.log('routeClimbs THREW:', e.message); }
// the roadMap entries themselves
console.log('\nroadMap entries:');
(r.roadMap||[]).forEach((s,i)=>console.log('  '+i+' '+JSON.stringify(s).slice(0,120)));
