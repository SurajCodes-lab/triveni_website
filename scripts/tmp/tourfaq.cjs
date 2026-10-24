const { load } = require('../week48-source-loader.cjs');
const d = load('src/utilis/toursWithGuideData.js');
const e = load('src/utilis/toursWithGuideEnrichment.js');
const slugs = d.getAllTourSlugs();
const tri=(x)=>{const w=x.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+3<=w.length;i++)s.add(w.slice(i,i+3).join(' '));return s;};
const cont=(a,b)=>{let i=0;for(const x of a)i+=b.has(x)?1:0;return i/(a.size||1);};
const texts = slugs.map(s=>{
  const r = d.getTourBySlug(s);
  const f = e.getFaqs(r);
  // neutralise the obvious shared nouns so the comparison is about structure
  let t = f.map(q=>q.q+' '+q.a).join(' ');
  for (const w of [r.city, r.vehicle, r.vehicleCategory, ...(r.monuments||[])]) if (w) t = t.split(w).join('<X>');
  return { s, n: f.length, t };
});
const ov=[];
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
  if (texts[i].s.split('-')[0] === texts[j].s.split('-')[0]) continue; // skip same-city
  const a=tri(texts[i].t),b=tri(texts[j].t);
  ov.push(Math.max(cont(a,b),cont(b,a)));
}
ov.sort((a,b)=>a-b);
console.log(`${slugs.length} tours, ${ov.length} cross-city pairs`);
console.log(`FAQ block overlap: median ${(100*ov[Math.floor(ov.length/2)]).toFixed(1)}%   (was 95%)`);
console.log('question counts:', [...new Set(texts.map(x=>x.n))].sort((a,b)=>a-b).join(', '));
const r = d.getTourBySlug('agra-family-tour-with-guide-tempo');
console.log('\n--- agra-family-tour-with-guide-tempo:');
e.getFaqs(r).slice(0,7).forEach((q,i)=>console.log(`  ${i+1}. ${q.q}`));
console.log('\nticket answer:', e.getFaqs(r).find(q=>/ticket/i.test(q.q))?.a.slice(0,190));
