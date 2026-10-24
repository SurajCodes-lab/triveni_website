const { load } = require('../week48-source-loader.cjs');
const fs=require('fs');
const want = fs.readFileSync('scripts/tmp/missing-corridors.txt','utf8').split(/\r?\n/).filter(Boolean);
const { distanceRoutes } = load('src/utilis/distanceData.js');
const { oneWayRoutes } = load('src/utilis/oneWayCabData.js');
const probe = want.filter(s => distanceRoutes[s]).slice(0,2);
for (const s of probe) {
  console.log('=== distance/' + s);
  const r = distanceRoutes[s];
  for (const [k,v] of Object.entries(r)) {
    const str = Array.isArray(v) ? `[${v.length}] ` + JSON.stringify(v[0]||'').slice(0,140) : typeof v === 'object' && v ? JSON.stringify(v).slice(0,160) : String(v).slice(0,140);
    console.log('  ' + k.padEnd(22) + str);
  }
  break;
}
let dHit=0,oHit=0,both=0;
for (const s of want){ const d=!!distanceRoutes[s], o=!!oneWayRoutes[s]; if(d)dHit++; if(o)oHit++; if(d&&o)both++; }
console.log(`\nof ${want.length} missing corridors: distance record ${dHit}, one-way record ${oHit}, both ${both}`);
