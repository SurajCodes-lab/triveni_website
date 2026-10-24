const { load } = require('../week48-source-loader.cjs');
const { distanceRoutes } = load('src/utilis/distanceData.js');
const { oneWayRoutes } = load('src/utilis/oneWayCabData.js');
for (const s of ['delhi-to-ajmer','agra-to-lucknow','delhi-to-almora']) {
  const d=distanceRoutes[s], o=oneWayRoutes[s];
  console.log('=== '+s);
  if(d){ console.log('  bestRoute :', JSON.stringify(d.bestRoute));
         console.log('  majorStops:', JSON.stringify(d.majorStops));
         console.log('  tollPlazas:', JSON.stringify(d.tollPlazas));
         console.log('  roadCond  :', JSON.stringify(d.roadCondition));
         console.log('  bestTime  :', JSON.stringify(d.bestTime).slice(0,160));
         console.log('  localTip  :', JSON.stringify(d.localTip).slice(0,200));
         console.log('  highway   :', JSON.stringify(d.highway), '| dur', JSON.stringify(d.duration), '| km', d.distance?.km); }
  if(o){ console.log('  [1w] popularStops:', JSON.stringify(o.popularStops));
         console.log('  [1w] highlights  :', JSON.stringify(o.highlights));
         console.log('  [1w] time/dist   :', JSON.stringify(o.time), JSON.stringify(o.distance), o.distanceNum);
         console.log('  [1w] description :', JSON.stringify(o.description).slice(0,200)); }
}
