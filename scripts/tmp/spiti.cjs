const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
for (const s of ['delhi-to-spiti','delhi-to-spiti-valley','spiti-valley-to-delhi','spiti-to-delhi','amritsar-to-wagah-border','golden-temple-to-wagah-border']) {
  const r = travelByCarRoutes[s];
  console.log(s.padEnd(30), r ? `${String(r.totalDistance).padStart(4)}km  "${r.origin}" -> "${r.destination}"  stages=${r.roadMap.length}` : 'MISSING');
}
