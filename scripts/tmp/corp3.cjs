const { load } = require('../week48-source-loader.cjs');
const c=load('src/utilis/corporateComboData.js');
const loc=load('src/utilis/corporateCityLocal.js');
const g=load('src/utilis/corporateComboFaqs.js');
const tri=(x)=>{const w=x.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+3<=w.length;i++)s.add(w.slice(i,i+3).join(' '));return s;};
const cont=(a,b)=>{let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size||1);};
const rows=[];
for (const p of c.getCorporateComboParams()) {
  const combo=c.getCorporateCombo(p.city,p.sub); if(!combo) continue;
  const f=g.corporateComboFaqs(combo.city,combo.item,loc.getCorporateCityLocal(p.city),combo.kind);
  rows.push({city:p.city, sub:p.sub, n:f.length, t:f.map(q=>q.question+' '+q.answer).join(' ')});
}
function med(pick){
  const ov=[];
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    if(!pick(rows[i],rows[j])) continue;
    const a=tri(rows[i].t),b=tri(rows[j].t);
    if(!a.size||!b.size)continue;
    ov.push(Math.max(cont(a,b),cont(b,a)));
  }
  ov.sort((x,y)=>x-y);
  return ov.length? [100*ov[Math.floor(ov.length/2)], ov.length] : [0,0];
}
const cases=[
 ['same industry, different city',(x,y)=>x.sub===y.sub&&x.city!==y.city, 96.8, 49.5],
 ['same city, different industry',(x,y)=>x.city===y.city&&x.sub!==y.sub, 46.9, 86.3],
 ['both different',(x,y)=>x.city!==y.city&&x.sub!==y.sub, 43.5, 40.9],
];
console.log('  '+'case'.padEnd(32)+'orig    v1      v2      pairs');
for (const [name,pick,orig,v1] of cases){
  const [a,n]=med(pick);
  console.log('  '+name.padEnd(32)+(orig+'%').padEnd(8)+(v1+'%').padEnd(8)+(a.toFixed(1)+'%').padEnd(8)+n);
}
console.log('\nquestion counts:', [...new Set(rows.map(r=>r.n))].sort((a,b)=>a-b).join(', '));
