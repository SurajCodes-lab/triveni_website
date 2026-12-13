// src/components/tours/TourPackagesFromCityPage.jsx
//
// The "tour packages from {city}" hub (new-pages list, phase 5) on the elevated
// template: every departing trip the site holds, grouped by kind, each linking
// to its own page. Figures appear only where the record's figure is the engine's.
import { Shell, Hero, StatsBand, Section, Heading, Chips, LinkCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { PER_KM } from '@/utilis/pricing';
import { Map, Route as RouteIcon, Landmark } from '@/components/ui/icons';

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

      {d.sections.map((s, i) => (
        <Section key={s.key} tone={i % 2 ? 'muted' : 'plain'} id={s.key}>
          <Heading kicker={s.kicker} title={s.title} />
          <div className="mt-10"><LinkCards items={s.items.map((it) => ({ href: it.href, title: it.title, meta: it.meta, price: it.price, cta: 'The itinerary and fare' }))} /></div>
        </Section>
      ))}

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
