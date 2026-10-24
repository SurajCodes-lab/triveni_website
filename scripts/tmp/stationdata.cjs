const { load } = require('../week48-source-loader.cjs');
for (const f of ['src/utilis/trainTaxiData.js','src/utilis/stationTaxiEnrichment.js']) {
  try { const m = load(f); console.log(f, '->', Object.keys(m).join(', ')); 
    for (const [k,v] of Object.entries(m)) {
      if (v && typeof v==='object' && !Array.isArray(v) && typeof v!=='function') {
        const ks = Object.keys(v); console.log('   ', k, 'entries:', ks.length, '| sample:', ks.slice(0,6).join(', '));
        if (ks.length) console.log('     fields:', Object.keys(v[ks[0]]||{}).join(', ').slice(0,200));
      }
    }
  } catch(e){ console.log(f, 'FAIL', e.message.slice(0,70)); }
}
const { railwayStations } = load('src/utilis/railwayStationData.js');
const r = railwayStations['bareilly'];
console.log('\n--- a thinner existing record (bareilly):');
for (const [k,v] of Object.entries(r)) console.log('  '+k+':', Array.isArray(v)? `[${v.length}] ${JSON.stringify(v[0]||'').slice(0,90)}` : String(v).slice(0,110));
