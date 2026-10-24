const { load } = require('../week48-source-loader.cjs');
const fs = require('fs');
const slugs = ['akshardham-temple-delhi-guide-2026','qutub-minar-delhi-complete-guide-2026','nahargarh-fort-jaipur-complete-guide-2026','lotus-temple-delhi-complete-guide-2026'];
// find which module holds them
const files = fs.readdirSync('src/utilis').filter(f=>f.endsWith('.js'));
for (const f of files) {
  const txt = fs.readFileSync('src/utilis/'+f,'utf8');
  const found = slugs.filter(s=>txt.includes(s));
  if (found.length) console.log(f, '->', found.length, 'of', slugs.length);
}
