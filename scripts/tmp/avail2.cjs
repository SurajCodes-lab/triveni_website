const { load } = require('../week48-source-loader.cjs');
const fs=require('fs');
const want = fs.readFileSync('scripts/tmp/missing-corridors.txt','utf8').split(/\r?\n/).filter(Boolean);
const { distanceRoutes } = load('src/utilis/distanceData.js');
const { oneWayRoutes } = load('src/utilis/oneWayCabData.js');
const rev = load('src/utilis/distanceReverse.js');
let reverseRoutes = {};
try { reverseRoutes = rev.buildReverseDistanceRoutes(distanceRoutes) || {}; } catch(e) { console.log('reverse build failed:', e.message.slice(0,90)); }
console.log('reverse distance records:', Object.keys(reverseRoutes).length);
let roundTrip = {};
try { const rt = load('src/utilis/roundTripData.js'); roundTrip = rt.roundTripRoutes || rt.default || {}; console.log('roundTrip exports:', Object.keys(rt).join(', ')); } catch(e){ console.log('rt fail', e.message.slice(0,60)); }

const num = (v) => { const m = String(v??'').replace(/(\d),(?=\d{3}\b)/g,'$1').match(/\d+(?:\.\d+)?/); return m?Number(m[0]):null; };
const rows=[];
for (const slug of want) {
  const d = distanceRoutes[slug] || reverseRoutes[slug] || null;
  const o = oneWayRoutes[slug] || null;
  const t = roundTrip[slug] || null;
  const km = d?.distance?.km ?? num(o?.distance) ?? o?.distanceNum ?? num(t?.distance) ?? null;
  const dur = d?.duration || o?.time || t?.duration || '';
  const hwy = d?.highway || o?.highway || '';
  const stops = [].concat(d?.majorStops||[], o?.popularStops||[], o?.highlights||[]).map(x=>String(x||'').trim()).filter(Boolean);
  const best = d?.bestRoute || '';
  const mid = String(best).split(/→|->/).map(s=>s.trim()).filter(Boolean);
  rows.push({ slug, km, dur: String(dur).trim(), hwy: String(hwy).trim(),
    stops: [...new Set(stops)], waypoints: mid.length>2?mid.slice(1,-1):[],
    cond: String(d?.roadCondition||'').trim(), bestTime: String(d?.bestTime||o?.bestTime||'').trim(),
    tip: String(d?.localTip||'').trim(), desc: String(o?.description||'').trim(),
    src: [distanceRoutes[slug]&&'distance', reverseRoutes[slug]&&'distance-reverse', o&&'one-way', t&&'round-trip'].filter(Boolean).join('+') });
}
const c = (f) => rows.filter(f).length;
console.log(`\nacross ${rows.length} corridors:`);
console.log('  km            ', c(r=>r.km));
console.log('  duration      ', c(r=>r.dur));
console.log('  highway       ', c(r=>r.hwy));
console.log('  >=1 stop      ', c(r=>r.stops.length>=1));
console.log('  >=2 stops     ', c(r=>r.stops.length>=2));
console.log('  waypoints     ', c(r=>r.waypoints.length>=1));
console.log('  roadCondition ', c(r=>r.cond));
console.log('  bestTime      ', c(r=>r.bestTime));
console.log('  localTip      ', c(r=>r.tip));
console.log('  description   ', c(r=>r.desc));
console.log('  NO SOURCE     ', c(r=>!r.src));
console.log('\nkm + duration             :', c(r=>r.km&&r.dur));
console.log('km + duration + highway   :', c(r=>r.km&&r.dur&&r.hwy));
console.log('km + dur + hwy + >=2 stops:', c(r=>r.km&&r.dur&&r.hwy&&r.stops.length>=2));
fs.writeFileSync('scripts/tmp/corridor-data.json', JSON.stringify(rows,null,1));
const miss = rows.filter(r=>!r.km||!r.dur);
console.log('\nmissing km or duration:', miss.length);
console.log(miss.map(r=>`  ${r.slug} [${r.src||'none'}] km=${r.km} dur="${r.dur}"`).slice(0,14).join('\n'));
