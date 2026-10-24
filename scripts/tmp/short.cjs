const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { travelByCarFaqs } = load('src/utilis/travelByCarFaqs.js');
const { isHillRoute } = load('src/utilis/routeTerrain.js');
for (const [slug,r] of Object.entries(travelByCarRoutes)) {
  const d = travelByCarFaqs(r);
  if (d.length >= 5) continue;
  const q = [...new Set((r.roadMap||[]).map(s=>s.roadQuality))];
  console.log(`${slug.padEnd(28)} got ${d.length} | ${r.totalDistance}km | stages ${(r.roadMap||[]).length} | qualities ${q.length} [${q.join('/')}] | hilly ${isHillRoute(r.roadMap)} | stops ${(r.foodStops||[]).length} | tips ${(r.drivingTips||[]).length}`);
  console.log('   ids: ' + d.map(x=>x.question.slice(0,50)).join(' // '));
}
console.log('\n--- delhi-to-meerut now ---');
travelByCarFaqs(travelByCarRoutes['delhi-to-meerut']).forEach((q,i)=>console.log(` ${i+1}. ${q.question}`));
