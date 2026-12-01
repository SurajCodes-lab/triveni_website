// src/components/tempo/TempoCityAnswer.jsx
//
// The direct answer for a tempo-traveller CITY page.
//
// Week 60. The 50 tempo-traveller city pages render through two templates.
// The 26 NCR localities (Indirapuram, Vaishali, Noida, Dwarka ...) go through
// VehicleLocalityClient, which opens with an "In short" block: the per-km band,
// the local package, what is included, and a pickup line. The 24 outstation
// cities (Lucknow, Jaipur, Agra, Shimla, Manali ...) go through TempoCityClient,
// which had no such block. The answer lived only in the FAQPage JSON-LD, where
// a reader never sees it.
//
// That split put the gap on exactly the wrong half. The outstation cities are
// the bigger-ticket pages, and two of them are in the page-two set this week's
// work is aimed at: "tempo traveller in lucknow" at 10.6 - one place off page
// one - and "tempo traveller in jodhpur" at 12.9.
//
// Every figure is read from the issued card at render time, never typed:
//   rateFrom('deluxe', 12)  the 12-seater floor, the cheapest tempo
//   rateFrom('deluxe', 26)  the 26-seater, the top of the band
//   LOCAL_PACKAGE           the published 4 hr / 40 km local package
// A card change moves this block with it. The route count and the destination
// names come from the city's own record, so the sentence is specific to the
// city rather than a template with a name dropped in.
//
// Server component. No hooks, no client state, so the answer is in the HTML
// the crawler fetches and in the first paint for the reader.

import { rateFrom } from '@/utilis/groupVehicleRates';
import { LOCAL_PACKAGE, groupDigits } from '@/utilis/pricing';

export default function TempoCityAnswer({ city, routeCount = 0, destinations = [] }) {
  if (!city) return null;

  const low = rateFrom('deluxe', 12);
  const high = rateFrom('deluxe', 26);
  const localBase = LOCAL_PACKAGE?.base?.tempo;
  const localKm = LOCAL_PACKAGE?.includedKm;

  const named = destinations.filter(Boolean).slice(0, 3);
  const whereTo = named.length
    ? `${routeCount > named.length ? `${routeCount} outstation routes, including ` : 'outstation runs to '}${named.join(', ')}`
    : routeCount
      ? `${routeCount} outstation routes`
      : 'outstation group travel';

  return (
    <section className="border-b border-slate-200 bg-slate-50" aria-label="Quick answer">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700">In short</p>
          <h2 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
            What a tempo traveller costs in {city}
          </h2>
          <p
            data-snippet-type="direct-answer"
            className="direct-answer speakable-answer mt-2 text-[15px] leading-relaxed text-slate-700 sm:text-base"
          >
            A tempo traveller in {city} costs{' '}
            <strong className="text-slate-900">
              ₹{groupDigits(low)} to ₹{groupDigits(high)} per kilometre
            </strong>{' '}
            depending on the seater, from a 12-seater up to a 26-seater
            {localBase && localKm ? (
              <>
                , or <strong className="text-slate-900">₹{groupDigits(localBase)}</strong> for a local
                {' '}package covering {localKm} km
              </>
            ) : null}
            . Fuel and an experienced driver are included; tolls, parking and state permits are billed
            at actuals. Outstation trips bill a 300 km daily minimum and a one-way booking is charged
            both ways, because the vehicle returns empty. From {city} we run {whereTo}, with pickup
            anywhere in the city at no extra charge.
          </p>
        </div>
      </div>
    </section>
  );
}
