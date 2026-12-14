// src/components/tempo/elevated/TempoKit.jsx
//
// The sections every page of the tempo traveller family shares, on the
// elevated template (December 2026 revamp): the five seaters as photo cards,
// the seater table, the included/excluded pair, the booking steps, the trust
// tiles, the rate-card tiles, and destination and city cards that carry a
// photograph of the place from the bank. Server-rendered; every figure is read
// from the issued group card (groupVehicleRates.js) or pricing.js, never typed.
import Link from '@/components/ui/CanonicalLink';
import { PhotoCards, Tile, CheckList, Chips, wa } from '@/components/elevated/Elevated';
import { rateFrom, rateText } from '@/utilis/groupVehicleRates';
import { OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees, groupDigits } from '@/utilis/pricing';
import { placeHero } from '@/utilis/placeImages';
import { tempoPhoto, destinationPhoto, TEMPO_SEATS } from '@/utilis/tempoPhotos';
import { IndianRupee, Route as RouteIcon, Users, Compass, CheckCircle2, XCircle, ArrowRight } from '@/components/ui/icons';

export const rate = (seats) => rateFrom('deluxe', seats);

/** What each seater is for, in the words the hub has used since the Week 60 redesign. */
export const SEATER_BEST = {
  12: 'Small families & friend groups',
  16: 'Bigger families & small tour groups',
  17: 'Mid-size groups & corporate outings',
  20: 'Large groups & tours',
  26: 'Very large groups & events',
};
export const SEATER_CAPACITY = { 12: 'Up to 11 + driver', 16: 'Up to 15 + driver', 17: 'Up to 16 + driver', 20: 'Up to 19 + driver', 26: 'Up to 25 + driver' };

export const INCLUDED = ['Experienced, verified driver', 'Fuel for the entire trip', 'Air conditioning throughout', 'Push-back seats & music system', 'GST invoice on request', '24/7 customer support'];
export const EXCLUDED = ['Tolls, parking & state taxes (at actuals)', 'Driver allowance for overnight trips', 'Night-driving charge after 11 PM', 'Monument / entry tickets', 'Meals & accommodation for guests', 'Anything not listed under inclusions'];

export const HOW_TO = [
  { title: 'Share your trip details', text: 'Call or WhatsApp us with your route, travel dates, and group size so we can recommend the right seater.' },
  { title: 'Get a transparent quote', text: 'Receive an instant per-km quote with the vehicle size, inclusions, and toll/driver-allowance details — no hidden charges.' },
  { title: 'Confirm your booking', text: 'Approve the quote and confirm with a small advance. We lock in your AC tempo traveller and assign an experienced driver.' },
  { title: 'Travel comfortably', text: 'Your tempo traveller arrives on time. Enjoy AC comfort, push-back seats, and 24/7 support throughout the journey.' },
];

/** The five seaters as photo cards, each linking where the caller says. */
export function FleetCards({ hrefFor = (seats) => `/${seats}-seater-tempo-traveller`, noteFor, badgeSeats = 17, cols = 'sm:grid-cols-2 lg:grid-cols-5' }) {
  return (
    <PhotoCards
      cols={cols}
      items={TEMPO_SEATS.map((seats) => ({
        href: hrefFor(seats),
        image: tempoPhoto(seats),
        alt: `${seats} Seater Tempo Traveller`,
        title: `${seats} Seater`,
        meta: `${SEATER_CAPACITY[seats]} · ${SEATER_BEST[seats]}`,
        price: `₹${groupDigits(rate(seats))}/km`,
        priceLabel: 'from',
        badge: seats === badgeSeats ? 'Popular' : undefined,
        note: noteFor ? noteFor(seats) : undefined,
      }))}
    />
  );
}

/** The seater chips the hub carries under the fleet: a link per size with its rate. */
export function SeaterChips({ hrefFor = (seats) => `/${seats}-seater-tempo-traveller`, labelFor = (seats) => `${seats} Seater` }) {
  return <Chips items={TEMPO_SEATS.map((seats) => ({ href: hrefFor(seats), label: labelFor(seats), note: `₹${groupDigits(rate(seats))}/km` }))} />;
}

/**
 * The seater table on the dark ground: capacity, what it suits, the card's
 * rate, what a minimum day starts at, and a quote link. `popular` is a column
 * of trips the hub shows; a city page passes none.
 */
export function SeaterTable({ caption, place, popular = {}, waFor }) {
  const seats = TEMPO_SEATS;
  const showPopular = Object.keys(popular).length > 0;
  return (
    <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
      <table className="w-full min-w-[720px] text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
          <tr>
            <th scope="col" className="px-5 py-3">Seater</th>
            <th scope="col" className="px-5 py-3">Capacity</th>
            <th scope="col" className="px-5 py-3">Best for</th>
            <th scope="col" className="px-5 py-3">Price / km</th>
            <th scope="col" className="px-5 py-3">Billing</th>
            {showPopular && <th scope="col" className="px-5 py-3">Popular trips</th>}
            <th scope="col" className="px-5 py-3"><span className="sr-only">Enquire</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.07]">
          {seats.map((s) => (
            <tr key={s} className="hover:bg-white/[0.03]">
              <th scope="row" className="px-5 py-4 font-display-serif text-base font-bold">{s} Seater<span className="block font-sans text-xs font-medium text-white/45">AC · pushback seats</span></th>
              <td className="px-5 py-4 text-white/70">{SEATER_CAPACITY[s]}</td>
              <td className="px-5 py-4 text-white/70">{SEATER_BEST[s]}</td>
              <td className="px-5 py-4 font-bold text-amber-300">₹{groupDigits(rate(s))}<span className="text-xs font-medium text-white/45"> per km</span></td>
              <td className="px-5 py-4 text-[13px] text-white/60">{OUTSTATION_MIN_KM} km/day minimum, both ways</td>
              {showPopular && <td className="px-5 py-4 text-white/70">{popular[s]}</td>}
              <td className="px-5 py-4 text-right">
                <a href={wa(waFor ? waFor(s) : `Hi, I want to book a ${s} seater tempo traveller${place ? ` in ${place}` : ''}. Please share availability and the fare.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-white/80 underline-offset-4 hover:text-amber-200 hover:underline">Get a quote<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IncludedExcluded({ included = INCLUDED, excluded = EXCLUDED }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Tile className="ring-emerald-400/25 bg-gradient-to-b from-emerald-400/[0.07] to-transparent">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Included</p>
        <h3 className="font-display-serif mt-2 text-xl font-bold">In every fare</h3>
        <div className="mt-4"><CheckList items={included} tone="emerald" /></div>
      </Tile>
      <Tile>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Not included</p>
        <h3 className="font-display-serif mt-2 text-xl font-bold">At actuals, itemised</h3>
        <ul className="mt-4 space-y-2.5">
          {excluded.map((x) => <li key={x} className="flex items-start gap-3 text-[15px] text-white/65"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-white/30" aria-hidden="true" />{x}</li>)}
        </ul>
      </Tile>
    </div>
  );
}

export function Steps({ steps = HOW_TO }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <Tile key={s.title} as="li">
          <span className="font-display-serif flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-xl font-bold text-[#070B16] shadow-lg">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.text}</p>
        </Tile>
      ))}
    </ol>
  );
}

/** Tiles of [Icon, title, text]. */
export function TrustTiles({ items = [], cols = 'sm:grid-cols-2 lg:grid-cols-4' }) {
  return (
    <ul className={`grid gap-5 ${cols}`}>
      {items.map(([Icon, title, text]) => (
        <Tile key={title} as="li">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-6 w-6" aria-hidden="true" /></span>
          <h3 className="font-display-serif mt-5 text-xl font-bold leading-tight">{title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/60">{text}</p>
        </Tile>
      ))}
    </ul>
  );
}

/** The four facts of the group rate card, as tiles. */
export function RateTiles() {
  const local = LOCAL_PACKAGE?.base?.tempo;
  const items = [
    [IndianRupee, `₹${groupDigits(rate(12))} to ₹${groupDigits(rate(26))}`, 'per km, from the 12-seater to the 26-seater, fuel, driver and AC in the rate'],
    [RouteIcon, `${OUTSTATION_MIN_KM} km`, 'minimum per day outstation, on every seater, before tolls and permits'],
    [Users, 'Both ways', 'a one-way booking is billed on the distance both ways, because the vehicle returns empty'],
    [Compass, local ? rupees(local) : 'At actuals', local ? `a local day in the city, ${LOCAL_PACKAGE.includedKm} km included; tolls and parking at actuals` : 'tolls, parking, state permits and the night allowance, itemised'],
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([Icon, v, l]) => (
        <Tile key={l}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-5 w-5" aria-hidden="true" /></span><p className="font-display-serif mt-4 text-2xl font-bold">{v}</p><p className="mt-2 text-[15px] leading-relaxed text-white/65">{l}</p></Tile>
      ))}
    </div>
  );
}

/**
 * Routes out of a city as photo cards: the destination's photograph from the
 * bank, the vehicle where the place has none. `routes` carry name, href and
 * an optional type and meta.
 */
export function DestinationCards({ origin, routes = [], limit, cols = 'sm:grid-cols-2 lg:grid-cols-4', fallbackSeats = 17 }) {
  const list = typeof limit === 'number' ? routes.slice(0, limit) : routes;
  if (!list.length) return null;
  return (
    <PhotoCards
      cols={cols}
      items={list.map((r) => ({
        href: r.href,
        image: destinationPhoto(r.name) || tempoPhoto(fallbackSeats),
        alt: `${origin ? `${origin} to ` : ''}${r.name} by tempo traveller`,
        title: origin ? `${origin} to ${r.name}` : r.name,
        meta: r.meta || r.type || null,
        price: r.price || null,
        priceLabel: r.priceLabel || 'from',
        badge: r.badge,
        note: r.note,
      }))}
    />
  );
}

/** Cities as photo cards, each with the city's own photograph from the bank. */
export function CityCards({ cities = [], hrefFor = (c) => `/tempo-traveller/${c.slug}`, cols = 'sm:grid-cols-2 lg:grid-cols-4', fallbackSeats = 17 }) {
  if (!cities.length) return null;
  return (
    <PhotoCards
      cols={cols}
      items={cities.map((c) => ({
        href: hrefFor(c),
        image: placeHero(c.name) || tempoPhoto(fallbackSeats),
        alt: `Tempo traveller in ${c.name}`,
        title: c.name,
        meta: c.meta || (c.routeCount ? `${c.routeCount} routes` : null),
        price: c.price || null,
        priceLabel: c.priceLabel || 'from',
        note: c.note,
      }))}
    />
  );
}

/** A short rate line for a seater, in the card's words ("₹25-₹26/km" or "₹25/km"). */
export const bandText = (seats) => rateText('deluxe', seats);

/** A closing strip with a heading and the two actions, for the middle of a long page. */
export function QuoteStrip({ title, lede, waText }) {
  return (
    <section className="border-y border-white/[0.07] bg-white/[0.03]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div>
          <h2 className="font-display-serif text-2xl font-bold">{title}</h2>
          {lede && <p className="mt-1 text-white/60">{lede}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={wa(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5">WhatsApp quote</a>
          <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">Call +91 76685 70551</a>
        </div>
      </div>
    </section>
  );
}

export { Link, CheckCircle2 };
