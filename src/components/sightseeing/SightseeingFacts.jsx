import OutboundCitations from '@/components/seo/OutboundCitations';
import { getCitationsForRoute } from '@/utilis/outboundCitations';

// Rendered on the server and passed through the interactive template as a slot.
// No complete citation dataset or second calculator is sent to the browser.
export default function SightseeingFacts({ tour, city }) {
  const prices=['sedan','suv','tempoTraveller','carRental'].map(key=>Number(tour.price?.[key])).filter(n=>Number.isFinite(n)&&n>0);
  const fare=prices.length ? Math.min(...prices) : null;
  // Week 54: Tour, Duration and the starting fare were removed from this list.
  // The page already states all three twice above - in the direct answer
  // ("What does X include and what does it cost?") and in the at-a-glance
  // tiles - so this was a third facts block repeating them at ~80% depth, under
  // a third facts heading. What is left is what only this block carries.
  const facts=[
    ...(tour.groupSize ? [['Group size',tour.groupSize]] : []),
    ...(tour.bestTimeToVisit ? [['Best time',tour.bestTimeToVisit]] : []),
  ];
  const citations=city?getCitationsForRoute({from:'',to:city,context:'sightseeing'}):[];
  if (!facts.length && !citations.length) return null;
  return <section className="bg-canvas-2 px-4 py-12 text-ink sm:px-6">
    <div className="mx-auto max-w-[var(--container-wide)]">
      <h2 className="font-display text-2xl font-bold text-ink">Group size and best time for {tour.name}</h2>
      <dl className="key-facts key-stats mt-6 grid gap-5 sm:grid-cols-2">{facts.filter(([,value])=>typeof value==='string'||typeof value==='number').map(([label,value])=><div key={label} className="rounded-xl border border-line bg-canvas p-4"><dt className="text-sm text-ink-muted">{label}</dt><dd className="mt-1 font-semibold text-ink">{value}</dd></div>)}</dl>
      <p className="mt-5 text-sm text-ink-secondary">The vehicle fare table above gives the complete-tour prices. Extra distance and optional activities follow the terms listed on this tour.</p>
      <p className="mt-3 text-xs text-ink-muted">Content updated <time dateTime="2026-09-13">13 September 2026</time></p>
      {citations.length>0 && <div className="mt-8"><OutboundCitations sources={citations} tone="light" heading={`Further reading for your ${city} visit`} /></div>}
    </div>
  </section>;
}
