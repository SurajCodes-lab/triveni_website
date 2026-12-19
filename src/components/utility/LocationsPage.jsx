// src/components/utility/LocationsPage.jsx
//
// /locations (new-pages list, phase 6): the offices the site records in
// officeLocations.js, each with its address, number and hours as recorded, the
// NCR localities dispatch picks up from, and the cities with a page of their
// own. Nothing here is typed that the records do not hold.
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, Chips, PhotoCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { officeLocations } from '@/utilis/officeLocations';
import { ncrLocalities, NCR_LOCALITY_ORDER } from '@/utilis/ncrLocalityData';
import { VEHICLE_CITY_TYPES } from '@/utilis/vehicleCityHireData';
import { resolveTempoSeaterCity } from '@/utilis/tempoSeaterCityData';
import { placeHero } from '@/utilis/placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { Building2, MapPin, Clock } from '@/components/ui/icons';

export function getLocationsData() {
  const offices = Object.entries(officeLocations).map(([city, o]) => ({ city, ...o, image: placeHero(city), href: routeExists(`/${city.toLowerCase()}`) ? `/${city.toLowerCase()}` : null }));
  const registered = offices.find((o) => /registered/i.test(o.name)) || offices[0];
  const ncr = NCR_LOCALITY_ORDER.map((slug) => { const l = ncrLocalities[slug]; if (!l) return null; const href = routeExists(`/local-taxi/${slug}`) ? `/local-taxi/${slug}` : routeExists(`/tempo-traveller/${slug}`) ? `/tempo-traveller/${slug}` : null; return href ? { href, label: l.displayName || l.name } : null; }).filter(Boolean);
  const cities = VEHICLE_CITY_TYPES.dzire.cities.map((s) => { const c = resolveTempoSeaterCity(s); return c && routeExists(`/${s}`) ? { href: `/${s}`, label: c.displayName || c.name } : null; }).filter(Boolean);
  const faqs = [
    { question: 'Where is Triveni Cabs based?', answer: `The registered office is at ${registered.fullAddress}. Bookings for the whole of North India are taken there, by phone and WhatsApp on ${registered.contact.phone}, ${registered.timings.toLowerCase()}.` },
    { question: 'Do I have to come to an office to book?', answer: 'No. Every booking is taken by phone or WhatsApp, the fare is confirmed in writing, and the car reports at your address; the offices are where the vehicles and the drivers are based in each city, not a counter you visit.' },
    { question: `Which cities have a Triveni Cabs office?`, answer: `${offices.map((o) => o.city).join(', ')}. Pickups are not limited to these: any city with a page on this site is served, and the NCR is covered locality by locality.` },
    { question: 'Can the car pick me up from a locality rather than the city centre?', answer: `Yes. Across the NCR dispatch works by locality: ${ncr.slice(0, 6).map((x) => x.label).join(', ')} and the rest each have a page with the pickup points and the drive times. Elsewhere, any address in the city.` },
    { question: 'What are the hours?', answer: `Dispatch answers ${registered.timings.toLowerCase()} on ${registered.contact.phone} and on WhatsApp; a booking confirmed at night is a car at the door in the morning.` },
  ];
  return { offices, registered, ncr, cities, faqs };
}

export default function LocationsPage({ data: d }) {
  const waText = 'Hi, I want to know which office or pickup point is nearest to me.';
  const cards = d.offices.filter((o) => o.image);
  const rest = d.offices.filter((o) => !o.image);
  return (
    <Shell>
      <SetStickyCta price={d.registered.contact.phone} label="Triveni Cabs offices" whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/about', label: 'About' }, { label: 'Locations' }]}
        kicker="Offices and pickup points · North India"
        title="Where Triveni Cabs Is"
        lead={`${d.offices.length} offices from the registered office in the NCR to the hill cities · pickup anywhere in ${d.cities.length} cities and across the NCR by locality · dispatch ${d.registered.timings.toLowerCase()}`}
        highlight={`${d.offices.length} offices`}
        highlightNote="and pickup at any address in the cities served"
        bullets={['One dispatch number for every city', 'Fare in writing before the car reports', "Driver's details before the pickup"]}
        image={d.registered.image || d.offices.find((o) => o.image)?.image}
        imageAlt="Delhi, where Triveni Cabs is registered"
        inset={{ src: '/images/car/innova_crysta.jpg', alt: 'Innova Crysta with driver' }}
        badge="Locations"
        specs={[{ icon: Building2, label: 'Offices', value: String(d.offices.length) }, { icon: MapPin, label: 'Cities', value: String(d.cities.length) }, { icon: Clock, label: 'Dispatch', value: '24x7' }]}
        waText={waText}
      />
      <StatsBand stats={[{ value: String(d.offices.length), label: 'offices recorded' }, { value: String(d.cities.length), label: 'cities with their own page' }, { value: String(d.ncr.length), label: 'NCR localities served by name' }, { value: '24x7', label: 'dispatch by phone and WhatsApp' }]} />
      <SectionNav items={[{ href: '#offices', label: 'Offices', count: d.offices.length }, { href: '#ncr', label: 'The NCR' }, { href: '#cities', label: 'Cities' }, { href: '#faq', label: 'Questions' }]} />

      <Section id="offices">
        <Heading kicker="The offices" title="Ten cities, one dispatch" desc={`The registered office is in the NCR; the other offices are where the vehicles and drivers for that city are based. Every one is reached on the same number, ${d.registered.contact.phone}, and bookings are confirmed in writing, so the office you need is the one nearest your pickup.`} />
        <div className="mt-10"><PhotoCards items={cards.map((o) => ({ href: o.href, image: o.image, alt: `${o.city}, Triveni Cabs`, title: o.name.replace('Triveni Cabs ', ''), meta: o.area || o.landmark || null, note: `${o.fullAddress}. ${o.timings}.`, cta: o.href ? `Cabs in ${o.city}` : undefined }))} /></div>
        {rest.length > 0 && <div className="mt-6"><Chips items={rest.map((o) => ({ href: o.href || undefined, label: o.name, note: o.area }))} /></div>}
        <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55"><tr><th className="px-5 py-4 font-semibold">Office</th><th className="px-5 py-4 font-semibold">Address</th><th className="px-5 py-4 font-semibold">Phone</th><th className="px-5 py-4 font-semibold">Hours</th></tr></thead>
            <tbody className="divide-y divide-white/[0.07]">
              {d.offices.map((o) => (
                <tr key={o.city}>
                  <td className="px-5 py-4 font-semibold text-white">{o.name}</td>
                  <td className="px-5 py-4 text-white/70">{o.fullAddress}</td>
                  <td className="px-5 py-4 text-amber-300"><a href={`tel:+91${o.contact.phone}`} data-keep-call className="hover:text-amber-200">{o.contact.phone}</a></td>
                  <td className="px-5 py-4 text-white/70">{o.timings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="ncr" tone="muted">
        <Heading kicker="The NCR" title="Pickup by locality across Delhi NCR" desc="In the NCR dispatch works by locality, because a street name does not find you in a high-rise sector: each of these has its own page with the pickup points, the drive times to the airport and the stations, and the vehicles that reach it." />
        <div className="mt-8"><Chips items={d.ncr} /></div>
      </Section>

      <Section id="cities">
        <Heading kicker="The cities" title="Cities with a page of their own" desc="Each city page carries the local packages, the corridors out of the city and the group vehicles; a pickup is any address in it." />
        <div className="mt-8"><Chips items={d.cities} /></div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Book</p><p className="mt-3 text-[15px] text-white/75">By phone or WhatsApp on {d.registered.contact.phone}; the fare in writing before the car is assigned.</p></Tile>
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Pay</p><p className="mt-3 text-[15px] text-white/75">After the trip, or as agreed on the quote; <a href="/pay-online" className="text-amber-300 hover:text-amber-200">pay online</a> opens dispatch on WhatsApp for a payment link.</p></Tile>
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Work with us</p><p className="mt-3 text-[15px] text-white/75">Vehicle owners and drivers in these cities: <a href="/attach-your-car" className="text-amber-300 hover:text-amber-200">attach your car</a> or <a href="/driver-application" className="text-amber-300 hover:text-amber-200">apply to drive</a>.</p></Tile>
        </div>
      </Section>

      <div id="faq"><FaqGrid faqs={d.faqs} title="Offices and pickups: the questions" /></div>
      <CtaBand title="Book from any of these cities" lede={`One number, ${d.registered.contact.phone}; the fare in writing and the driver's details before the pickup.`} waText={waText} secondary={{ href: '/contact', label: 'Contact' }} />
    </Shell>
  );
}
