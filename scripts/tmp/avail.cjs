const { load } = require('../week48-source-loader.cjs');
const fs=require('fs');
const want = fs.readFileSync('scripts/tmp/missing-corridors.txt','utf8').split(/\r?\n/).filter(Boolean);
const { distanceRoutes } = load('src/utilis/distanceData.js');
const { oneWayRoutes } = load('src/utilis/oneWayCabData.js');
const { resolveRouteMetrics } = load('src/utilis/routeMetrics.js');

const ow = oneWayRoutes[Object.keys(oneWayRoutes)[0]];
console.log('one-way record fields:', Object.keys(ow).join(', '));
console.log();

const nonEmpty = (v) => Array.isArray(v) ? v.filter(x=>String(x||'').trim()).length : String(v||'').trim().length>0;
const tally = {};
const bump = (k) => tally[k]=(tally[k]||0)+1;
const rows = [];
for (const slug of want) {
  const d = distanceRoutes[slug] || null;
  const o = oneWayRoutes[slug] || null;
  const src = d || o || {};
  const km = d?.distance?.km ?? (o && (o.distanceKm || o.distance)) ?? null;
  const dur = src.duration || o?.duration || '';
  const hwy = src.highway || o?.highway || '';
  const best = src.bestRoute || o?.bestRoute || '';
  const stops = src.majorStops || o?.majorStops || [];
  const cond = src.roadCondition || o?.roadCondition || '';
  const bt = src.bestTime || o?.bestTime || '';
  const tip = src.localTip || o?.localTip || '';
  const waypoints = String(best).split(/→|->/).map(s=>s.trim()).filter(Boolean);
  const mid = waypoints.length > 2 ? waypoints.slice(1,-1).filter(Boolean) : [];
  if (km) bump('distance km');
  if (nonEmpty(dur)) bump('duration');
  if (nonEmpty(hwy)) bump('highway');
  if (mid.length) bump('bestRoute waypoints');
  if (nonEmpty(stops)) bump('majorStops');
  if (nonEmpty(cond)) bump('roadCondition');
  if (nonEmpty(bt)) bump('bestTime');
  if (nonEmpty(tip)) bump('localTip');
  if (!d && !o) bump('NO RECORD AT ALL');
  rows.push({slug, km, dur, hwy, mid: mid.length, stops: Array.isArray(stops)?stops.filter(x=>String(x||'').trim()).length:0, cond: nonEmpty(cond), bt: nonEmpty(bt), tip: nonEmpty(tip)});
}
console.log(`field availability across ${want.length} corridors:`);
for (const [k,v] of Object.entries(tally).sort((a,b)=>b[1]-a[1])) console.log(`  ${String(v).padStart(4)}  ${k}`);
const full = rows.filter(r=>r.km&&r.dur&&r.hwy&&(r.mid>=1||r.stops>=1));
console.log(`\ncorridors with km + duration + highway + at least one intermediate point: ${full.length}`);
const thin = rows.filter(r=>!r.km||!r.dur);
console.log(`corridors missing km or duration: ${thin.length}`);
if (thin.length) console.log('  ' + thin.slice(0,12).map(r=>r.slug).join(', '));
fs.writeFileSync('scripts/tmp/corridor-data.json', JSON.stringify(rows,null,1));
