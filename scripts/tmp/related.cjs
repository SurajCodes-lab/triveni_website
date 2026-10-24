const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes, getRelatedTravelByCarRoutes, getAllTravelByCarSlugs } = load('src/utilis/travelByCarData.js');
const slugs = getAllTravelByCarSlugs();
let none=0; const inbound = {};
for (const s of slugs) inbound[s]=0;
for (const s of slugs) {
  const r = getRelatedTravelByCarRoutes(s);
  if (!r.length) none++;
  for (const x of r) inbound[x.slug] = (inbound[x.slug]||0)+1;
}
const orphans = slugs.filter(s=>inbound[s]===0);
console.log('total guides            :', slugs.length);
console.log('with no outbound related:', none);
console.log('with no inbound related :', orphans.length);
if (orphans.length) console.log('  ', orphans.slice(0,10).join(', '));
for (const s of ['delhi-to-ajmer','agra-to-lucknow','delhi-to-almora']) {
  console.log(`\n${s} ->`, getRelatedTravelByCarRoutes(s).map(r=>r.slug).join(', '));
}
