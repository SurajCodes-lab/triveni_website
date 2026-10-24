const { load } = require('../week48-source-loader.cjs');
const fs=require('fs');
const want = fs.readFileSync('scripts/tmp/missing-corridors.txt','utf8').split(/\r?\n/).filter(Boolean);
const mods = ['src/utilis/distanceData.js','src/utilis/distanceReverse.js','src/utilis/routeMetrics.js','src/utilis/cityRoutesData.js','src/utilis/oneWayCabData.js','src/utilis/distanceTripPlanning.js'];
for (const m of mods) {
  let x; try { x = load(m); } catch(e){ console.log('LOAD FAIL', m, e.message.slice(0,80)); continue; }
  console.log('\n=== ' + m + ' exports: ' + Object.keys(x).slice(0,12).join(', '));
}
