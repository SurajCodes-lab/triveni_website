const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const r = travelByCarRoutes['delhi-to-meerut'];
console.log(JSON.stringify({roadMap:r.roadMap, warn:r.seasonalWarnings, tips:r.drivingTips}, null, 1));
const HILL=/hill|ghat|mountain|narrow|steep|hairpin|bend|pass|ascent|descent|valley/i;
for (const s of r.roadMap) if (HILL.test(`${s.roadQuality||''} ${s.highlights||''} ${s.segment||''}`)) console.log('HILL MATCH on stage:', s.segment, '|', s.highlights);
const W=/snow|landslide|chains|black ice|BRO/i;
for (const k of ['winter','monsoon']) if (W.test(r.seasonalWarnings?.[k]||'')) console.log('WARN MATCH', k, ':', (r.seasonalWarnings[k].match(W)||[])[0], '->', r.seasonalWarnings[k]);
