const { load } = require('../week48-source-loader.cjs');
const m = load('src/utilis/sightseeingData.js');
console.log('exports:', Object.keys(m).join(', '));
const key = Object.keys(m).find(k => m[k] && typeof m[k] === 'object' && !Array.isArray(m[k]) && typeof m[k] !== 'function');
const data = m[key] || {};
const entries = Object.entries(data);
console.log(`${key}: ${entries.length} entries`);
if (entries.length) console.log('fields:', Object.keys(entries[0][1]).join(', '));
// the subjects from the GSC cluster
const want = ['akshardham','nahargarh','qutub','india gate','hawa mahal','city palace','ram mandir','amer fort','lotus temple','agra fort','mysore palace'];
console.log('\nwhich of the high-impression monuments do we have a page for?');
for (const w of want) {
  const hit = entries.filter(([k,v]) => (k + ' ' + JSON.stringify(v.name||'')).toLowerCase().includes(w));
  console.log(`  ${w.padEnd(16)} ${hit.length ? hit.map(h=>h[0]).slice(0,3).join(', ') : 'NO PAGE'}`);
}
