const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { generateUniqueIntro } = load('src/utilis/uniqueIntroGenerator.js');
let bad = 0, total = 0, examples = [];
for (const [slug, r] of Object.entries(travelByCarRoutes)) {
  total++;
  const t = generateUniqueIntro({ origin:r.origin, destination:r.destination, distance:`${r.totalDistance} km`, time:r.drivingTime, highway:r.highway, attractions:[], vehicleType:r.bestCarType, slug });
  const m = t.match(/\ba ([AEIOU][a-z]+)/);
  if (m) { bad++; if (examples.length<6) examples.push(`${slug}: "a ${m[1]}"`); }
}
console.log(`driving guides with "a <vowel>": ${bad} of ${total}`);
examples.forEach(e=>console.log('  '+e));
