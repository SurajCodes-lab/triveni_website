const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const own = [];
for (const [slug, r] of Object.entries(travelByCarRoutes)) {
  const q0 = r.faqs?.[0]?.question || '';
  if (!(/^How far is .+ from .+ by car\?$/.test(q0) && r.faqs.length === 12)) own.push(slug);
}
console.log(own.join('\n'));
