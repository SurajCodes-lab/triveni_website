const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const all = Object.entries(travelByCarRoutes);
console.log('total driving guides now:', all.length);
const noMap = all.filter(([,r])=>!r.roadMap.length);
console.log('with a stage table      :', all.length - noMap.length);
console.log('without (wave 3)        :', noMap.length);
const counts={};
for (const [,r] of all) counts[r.faqs.length]=(counts[r.faqs.length]||0)+1;
console.log('question-count distribution:', counts);
const thin = all.filter(([,r])=>r.faqs.length<5).map(([s])=>s);
console.log('pages with fewer than 5 questions:', thin.length, thin.slice(0,10).join(', '));
for (const s of ['delhi-to-ajmer','agra-to-lucknow','delhi-to-almora']) {
  const r = travelByCarRoutes[s];
  if (!r) { console.log('MISSING', s); continue; }
  console.log(`\n=== ${s}  ${r.totalDistance}km / ${r.drivingTime} / ${r.bestCarType}`);
  console.log('  highway   :', r.highway);
  console.log('  routeLine :', r.routeLine.join(' -> '));
  console.log('  namedStops:', r.namedStops.join(', '));
  r.faqs.forEach((q,i)=>console.log(`  ${i+1}. ${q.question}`));
}
console.log('\n--- sample answer ---');
console.log(travelByCarRoutes['delhi-to-ajmer'].faqs[1].answer);
