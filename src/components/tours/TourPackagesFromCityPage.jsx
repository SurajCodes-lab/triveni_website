// src/components/tours/TourPackagesFromCityPage.jsx
//
// The "tour packages from {city}" hub (new-pages list, phase 5) on the elevated
// template: every departing trip the site holds, grouped by kind, each card
// carrying a photograph of where it goes and linking to its own page, with a
// section navigation row, a photo mosaic of the city, and the fares only where
// the record's figure is the engine's.
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Chips, PhotoCards, Gallery, Tile, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { Map, Route as RouteIcon, Landmark, Compass, IndianRupee, Users } from '@/components/ui/icons';

const KIND_LEAD = {
  packages: 'Multi-day packages with the hotels in, priced for the published accommodation grade; the itinerary is a default and can be changed.',
  yatras: 'The pilgrimage circuits with their days set out, a hill-trained driver where the road needs one, and the darshan stops in order.',
  chardham: 'Char Dham, Kedarnath and Do Dham by car from this city, the approach and the circuit on one page each.',
  sameDay: 'Out in the morning and back by night, the car waiting at every stop; billed on the distance both ways with the daily minimum applied once.',
  roundTrips: 'Two days or more with the same car and driver throughout; two one-way fares at the published rate, the night allowance at actual.',
  honeymoon: 'For two: the scenic road, a decorated car on request, and the stays suggested by area rather than by property.',
  local: "The city's own sightseeing tours: a day or a half day with the car waiting at every gate, the itinerary on each tour's page.",
  drives: "The corridors out of the city with the recorded distance and the sedan's one-way fare on the card; a day trip is billed on the distance both ways.",
  more: 'Trip-cost guides, family trips and day trips written for this departure city.',
};

export default function TourPackagesFromCityPage({ data: d }) {
  const waText = `Hi, I want a tour package from ${d.name}. Please share the options and the fare.`;
  const first = d.sections[0];
  return (
    <Shell>
      <SetStickyCta price={`${d.total} trips`} label={`Tours from ${d.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/tour-package', label: 'Tour Packages' }, { label: `From ${d.name}` }]}
        kicker={`Tour packages · from ${d.name}`}
        title={`Tour Packages from ${d.name}`}
        lead={d.intro}
        highlight={`${d.total} trips by car`}
        highlightNote={`sedan ₹${PER_KM.sedan}/km on the card`}
        bullets={['Fuel and driver included', 'Itineraries can be changed', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={`Tour packages from ${d.name}`}
        badge={d.name}
        specs={[{ icon: Map, label: 'Trips', value: String(d.total) }, { icon: RouteIcon, label: 'Corridors', value: String(d.corridors) }, { icon: Landmark, label: 'Kinds', value: String(d.sections.length) }]}
        waText={waText}
      />
      <StatsBand stats={d.sections.slice(0, 4).map((s) => ({ value: String(s.items.length), label: s.title.toLowerCase() }))} />
      <SectionNav items={d.sections.map((s) => ({ href: `#${s.key}`, label: s.kicker, count: s.items.length }))} />

      {d.sections.map((s, i) => (
        <Section key={s.key} tone={i % 2 ? 'muted' : 'plain'} id={s.key}>
          <Heading kicker={s.kicker} title={s.title} desc={KIND_LEAD[s.key]} />
          <div className="mt-10"><PhotoCards items={s.items.map((it) => ({ href: it.href, image: it.image, title: it.title, meta: it.meta, price: it.price, priceLabel: 'from' }))} /></div>
        </Section>
      ))}

      {d.gallery.length > 0 && (
        <Section tone="muted">
          <Heading kicker="In pictures" title={d.galleryTitle} desc="Photographs from the site's own bank, the places these trips are built around." />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <Section>
        <Heading kicker="How the fare works" title="One rate card behind every trip" desc="Every figure on these pages comes from the same published card, so a trip can be compared with another and with the corridor pages." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [IndianRupee, `₹${PER_KM.sedan} / ₹${PER_KM.suv} / ₹${PER_KM.innova}`, 'per km for a sedan, an SUV and an Innova Crysta'],
            [RouteIcon, `${OUTSTATION_MIN_KM} km`, 'minimum per day outstation; a same-day trip is the distance both ways'],
            [Users, 'Both ways', 'how a tempo traveller or a coach is billed, because it returns empty'],
            [Compass, 'At actual', 'tolls, parking, state entry taxes and the driver\'s night allowance, itemised'],
          ].map(([Icon, v, l]) => (
            <Tile key={l}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-5 w-5" aria-hidden="true" /></span><p className="font-display-serif mt-4 text-2xl font-bold">{v}</p><p className="mt-2 text-[15px] leading-relaxed text-white/65">{l}</p></Tile>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading kicker="Build your own" title={`${d.corridors} corridors out of ${d.name}`} desc="Any destination with a corridor page can be a tour: the page gives the distance and the fare for every vehicle, and dispatch strings the days together on the same card." />
            {d.outstationHref && <div className="mt-6"><Chips items={[{ href: d.outstationHref, label: `Outstation cabs from ${d.name}`, note: 'every corridor' }, { href: '/tour-package', label: 'All tour packages' }]} /></div>}
          </div>
          <div>
            <Heading kicker="Other departure cities" title="Tour packages from" />
            <div className="mt-6"><Chips items={d.otherCities} /></div>
          </div>
        </div>
      </Section>

      <FaqGrid faqs={d.faqs} title={`Tours from ${d.name}: your questions`} />
      <CtaBand title={`Plan a tour from ${d.name}`} lede="Tell us the dates, the group and the places. Dispatch builds the days on the published card and confirms the fare in writing." waText={waText} secondary={first ? { href: `#${first.key}`, label: first.title } : null} />
    </Shell>
  );
}
