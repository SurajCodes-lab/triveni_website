const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const all = Object.entries(travelByCarRoutes);
const gen = [], own = [];
for (const [slug, r] of all) {
  const q0 = r.faqs?.[0]?.question || '';
  if (/^How far is .+ from .+ by car\?$/.test(q0) && r.faqs.length === 12) gen.push(slug); else own.push(slug);
}
console.log('total routes:', all.length);
console.log('generated (unfixed):', gen.length);
console.log('own questions (fixed):', own.length);
console.log('\nUNFIXED:\n' + gen.join('\n'));
