const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const all = Object.entries(travelByCarRoutes);
const counts = {};
for (const [slug,r] of all) counts[r.faqs.length] = (counts[r.faqs.length]||0)+1;
console.log('question-count distribution:', counts);
console.log('total pages:', all.length);
for (const slug of ['manali-to-delhi','rishikesh-to-delhi','kasol-to-chandigarh']) {
  const r = travelByCarRoutes[slug];
  console.log(`\n=== ${slug} (${r.faqs.length})`);
  r.faqs.forEach((q,i)=>console.log(`  ${i+1}. ${q.question}`));
}
