const { load } = require('../week48-source-loader.cjs');
const m = load('src/utilis/corridorTripCostData.js');
const slugs = m.getAllCorridorTripCostSlugs();
// replicate the page's faq construction to measure it without a build
function build(t) {
  const sedan = t.vehicles[0];
  const plazas = (t.toll.plazas || []).filter(p => p && p.name);
  const fastag = plazas.filter(p => p.acceptsFASTag);
  const rupee = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
  const andList = (arr) => { const a = arr.filter(Boolean); if (a.length <= 1) return a[0] || ''; if (a.length === 2) return a[0] + ' and ' + a[1]; return a.slice(0,-1).join(', ') + ' and ' + a[a.length-1]; };
  const out = [
    `How much does a ${t.origin} to ${t.destination} trip cost in total? ${t.allInSedanDisplay} for a sedan: ${sedan.display} cab fare for the ${t.km} km plus ${rupee(t.toll.car)} in toll across ${plazas.length} plaza${plazas.length===1?'':'s'}. ${t.highway?`The route is ${t.highway}${t.duration?`, ${t.duration}`:''}. `:''}Three charges sit on top of that figure and are listed further down this page rather than being guessed at here.`,
  ];
  if (plazas.length) out.push(`Which toll plazas are on the ${t.origin} to ${t.destination} route? ${plazas.length} of them: ${andList(plazas.slice(0,6).map(p=>`${p.name}${Number.isFinite(Number(p.location))?` at ${p.location} km`:''}${Number(p.carCost)?`, ${rupee(p.carCost)} for a car`:''}`))}${plazas.length>6?`, and ${plazas.length-6} more`:''}. ${fastag.length===plazas.length?'All of them take FASTag, so the driver does not queue for cash.':fastag.length?`${fastag.length} of the ${plazas.length} take FASTag; the rest are cash lanes.`:''}`);
  out.push(`What is the toll from ${t.origin} to ${t.destination}? ${rupee(t.toll.car)} for a car and ${rupee(t.toll.suv||t.toll.car)} for an SUV, across ${plazas.length} plaza${plazas.length===1?'':'s'} over ${t.km} km — about ${rupee(Math.round((t.toll.car||0)/Math.max(t.km,1)*100)/100)} a kilometre. The driver pays each plaza on the road and the receipts are available, so you pay what the road charged rather than an estimate.`);
  if (t.fuel && t.fuel.petrol) out.push(`Is it cheaper to drive myself? On fuel alone, about ${rupee(t.fuel.petrol)} on petrol or ${rupee(t.fuel.diesel)} on diesel, plus the same toll — so roughly ${rupee((t.fuel.petrol||0)+(t.toll.car||0))} against ${t.allInSedanDisplay} chauffeur-driven. The gap is not the whole story: that figure excludes the car itself, its wear, and ${t.duration||'the hours'} of your own driving.`);
  if (t.vehicles && t.vehicles.length>1) out.push(`What does it cost in a bigger vehicle? ${andList(t.vehicles.slice(0,4).map(v=>v.name.split(' (')[0]+' '+v.display))} for the ${t.km} km, each at its published per-km rate. The toll rises too on anything above a car — ${rupee(t.toll.suv||t.toll.car)} rather than ${rupee(t.toll.car)} — because plazas charge by axle class, not by what you paid for the hire.`);
  return out.join(' ');
}
const tri=(x)=>{const w=x.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);const s=new Set();for(let i=0;i+3<=w.length;i++)s.add(w.slice(i,i+3).join(' '));return s;};
const cont=(a,b)=>{let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size||1);};
const texts = slugs.map(s=>{const t=m.getCorridorTripCost(s);return {s, txt: build(t)};});
const ends=(s)=>s.split('-to-');
const ov=[];
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
  const [a1,a2]=ends(texts[i].s), [b1,b2]=ends(texts[j].s);
  if ([a1,a2].some(x=>x===b1||x===b2)) continue;
  const A=tri(texts[i].txt),B=tri(texts[j].txt);
  ov.push(Math.max(cont(A,B),cont(B,A)));
}
ov.sort((a,b)=>a-b);
console.log(`new FAQ block overlap, ${ov.length} unrelated pairs: median ${(100*ov[Math.floor(ov.length/2)]).toFixed(1)}%  (was 65.0%)`);
console.log('\n--- delhi-to-meerut, the plaza question:');
const t=m.getCorridorTripCost('delhi-to-meerut');
console.log(build(t).split('Which toll plazas')[1]?.split('What is the toll')[0]?.slice(0,300));
