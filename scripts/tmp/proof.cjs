const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
for (const slug of ['agra-to-lucknow','delhi-to-almora']) {
  const r = travelByCarRoutes[slug];
  console.log('='.repeat(76));
  console.log(`${slug}  —  ${r.totalDistance} km, ${r.drivingTime}, ${r.bestCarType}`);
  console.log('='.repeat(76));
  r.faqs.forEach((q,i)=>{ console.log(`\nQ${i+1}. ${q.question}`); console.log(`    ${q.answer}`); });
}
