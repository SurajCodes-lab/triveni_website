const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { routeClimbs } = load('src/utilis/routeTerrain.js');
// mirror the component's gate logic against the real records
const rows = [];
for (const [slug, r] of Object.entries(travelByCarRoutes)) {
  const hasStageTable = Array.isArray(r.roadMap) && r.roadMap.length > 0;
  const seasons = r.seasonalWarnings
    ? ['winter','monsoon','summer'].map(k=>r.seasonalWarnings[k]).filter(t=>String(t||'').trim())
    : [];
  const hilly = routeClimbs(r.roadMap, [r.highway, r.roadCondition, r.bestTime, r.localTip, ...(r.routeNotes||[]), r.description]);
  const sectionShows = seasons.length>0 || r.drivingTips.length>0 || r.foodStops.length>0 || r.bestCarType || r.petrolStops>0;
  rows.push({ slug, hasStageTable, seasons: seasons.length, tips: r.drivingTips.length,
    food: r.foodStops.length, pumps: r.petrolStops, car: !!r.bestCarType, hilly, sectionShows });
}
const w3 = rows.filter(r=>!r.hasStageTable);
const w12 = rows.filter(r=>r.hasStageTable);
console.log(`265 guides: ${w12.length} with a stage table, ${w3.length} without\n`);
const bad = w3.filter(r => r.seasons>0 || r.tips>0 || r.food>0 || r.pumps>0);
console.log('wave-3 pages that would render an EMPTY panel:', bad.length);
console.log('wave-3 pages rendering the planning section at all:', w3.filter(r=>r.sectionShows).length, '(all via bestCarType, which is real)');
console.log('wave-3 pages flagged hilly:', w3.filter(r=>r.hilly).length, 'of', w3.length);
console.log('\nspot check:');
for (const s of ['delhi-to-ajmer','delhi-to-almora','agra-to-lucknow','delhi-to-manali']) {
  const r = rows.find(x=>x.slug===s);
  console.log(`  ${s.padEnd(18)} stageTable=${r.hasStageTable} seasons=${r.seasons} tips=${r.tips} food=${r.food} pumps=${r.pumps} hilly=${r.hilly}`);
}
