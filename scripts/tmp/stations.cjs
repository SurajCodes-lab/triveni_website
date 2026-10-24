const { load } = require('../week48-source-loader.cjs');
const m = load('src/utilis/railwayStationData.js');
console.log('exports:', Object.keys(m).join(', '));
const key = Object.keys(m).find(k=>typeof m[k]==='object' && m[k] && !Array.isArray(m[k]));
const data = m[key];
console.log('main export:', key, '| entries:', Object.keys(data||{}).length);
const first = Object.entries(data||{})[0];
if (first) { console.log('sample key:', first[0]); console.log('fields:', Object.keys(first[1]).join(', ')); }
console.log('\nall station slugs:');
console.log(Object.keys(data||{}).join('\n'));
