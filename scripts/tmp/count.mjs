import { travelByCarRoutes } from '../../src/utilis/travelByCarData.js';
const all = Object.entries(travelByCarRoutes);
console.log('total routes:', all.length);
const gen = [], own = [];
for (const [slug, r] of all) {
  const q0 = r.faqs?.[0]?.question || '';
  if (/^How far is .+ from .+ by car\?$/.test(q0) && r.faqs.length === 12) gen.push(slug); else own.push(slug);
}
console.log('generated (unfixed):', gen.length);
console.log('own questions (fixed):', own.length);
console.log('\nUNFIXED:'); console.log(gen.join('\n'));
