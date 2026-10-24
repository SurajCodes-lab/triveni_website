const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const all = Object.entries(travelByCarRoutes);
let gen=0, derived=0, custom=0;
for (const [slug,r] of all) {
  const q0 = r.faqs?.[0]?.question || '';
  if (/^How far is .+ from .+ by car\?$/.test(q0) && r.faqs.length === 12) gen++;
  else if (/^How far is .+ from .+ by car\?$/.test(q0)) derived++;
  else custom++;
}
console.log(`total ${all.length} | still 12-question fallback: ${gen} | derived: ${derived} | week-53 custom: ${custom}`);
for (const slug of ['delhi-to-manali','agra-to-jaipur','delhi-to-meerut','varanasi-to-ayodhya']) {
  const r = travelByCarRoutes[slug];
  console.log(`\n=== ${slug} (${r.faqs.length} questions)`);
  r.faqs.forEach((q,i)=>console.log(`  ${i+1}. ${q.question}`));
}
const r = travelByCarRoutes['delhi-to-manali'];
console.log('\n--- answers, delhi-to-manali ---');
r.faqs.slice(0,4).forEach(q=>console.log('\nQ: '+q.question+'\nA: '+q.answer));
