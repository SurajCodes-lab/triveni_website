// src/components/tempo/elevated/TempoCityElevated.jsx
//
// The tempo-traveller CITY page on the elevated template (December 2026
// revamp). Replaces TempoCityPage2026 behind the same props: every figure is
// the issued card's, the vehicle profile and the per-city notes are the city's
// own records, the FAQs are the array page.js builds its schema from, and the
// links are the same. What the revamp adds: the city's own photograph in the
// hero and a mosaic of it, every route as a photo card of where it goes, the
// seaters as photo cards, a stats band and a section navigation.
import Image from 'next/image';
import { Shell, Hero, SectionNav, Section, Heading, Tile, KeyValue, Chips, Gallery, PhotoCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { DestinationCards, CityCards, RateTiles, FleetTiers } from './TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import OtherVehicleStrip from '@/components/tempo/OtherVehicleStrip';
import TempoCityEnquiry from '@/components/tempo/TempoCityEnquiry';
import PublishedTerms from '@/components/seo/PublishedTerms';
import { tempoCalculatorVehicles } from '@/utilis/tempoFleetRates';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { LOCAL_PACKAGE, OUTSTATION_MIN_KM, rupees, groupDigits } from '@/utilis/pricing';
import { placeHero, placeGallery, isPlacePhoto } from '@/utilis/placeImages';
import { resolveRouteMetrics } from '@/utilis/routeMetrics';
import { tempoPhoto } from '@/utilis/tempoPhotos';
import { Users, Route as RouteIcon, IndianRupee, Landmark } from '@/components/ui/icons';

const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TERMS_DARK = 'bg-white/[0.025] py-12 md:py-16 text-white [&_h2]:text-white [&_h3]:text-white [&_p]:text-white/65 [&_dt]:text-white/50 [&_dd]:text-white/80 [&_li]:text-white/70 [&_.bg-canvas]:bg-white/[0.03] [&_.bg-canvas-2]:bg-white/[0.05] [&_.border-line]:border-white/10 [&_.text-ink]:text-white [&_.text-ink-secondary]:text-white/65 [&_.text-ink-muted]:text-white/50';

export default function TempoCityElevated({ data, planningGuide = null }) {
  const { cityData, cityLocal, routes = [], vehicleProfile, cityFaqs = [] } = data;
  const city = cityData.name;
  const seaters = tempoCalculatorVehicles();
  const floor = rateFrom('deluxe', 12);
  const ceiling = rateFrom('deluxe', 26);
  const localBase = LOCAL_PACKAGE?.base?.tempo;
  const waText = `Hi, I want to book a Tempo Traveller in ${city}. Please share seater options and the fare.`;
  const heroImage = placeHero(city) || (isPlacePhoto(cityData.image) ? cityData.image : null) || tempoPhoto(17);
  const gallery = placeGallery(city, 8);
  // Each route card carries the road's distance and drive time where the
  // corridor datasets hold them (the same lookup the route page itself uses).
  const routeItems = routes.map((r) => {
    const slug = `${cityData.slug}-to-${slugify(r.name)}`;
    const m = resolveRouteMetrics({ slug, origin: city, destination: r.name });
    const facts = [r.type, m.distance, m.duration].filter(Boolean).join(' · ');
    return { name: r.name, type: r.type, href: `/tempo-traveller/${slug}`, meta: facts || 'every seater priced on the page' };
  });
  const seaterLinks = Array.isArray(data.seaterLinks) ? data.seaterLinks : [];
  const seaterHref = (seats) => seaterLinks.find((l) => l.href.endsWith(`/${seats}-seater`))?.href || `/${seats}-seater-tempo-traveller`;
  const otherCities = (Array.isArray(data.allCities) ? data.allCities : []).filter((c) => c.slug && c.slug !== cityData.slug);
  const nav = [
    ...(routeItems.length ? [{ href: '#routes', label: 'Routes', count: routeItems.length }] : []),
    ...(seaterLinks.length ? [{ href: '#sizes', label: 'By size', count: seaterLinks.length }] : []),
    ...(cityLocal ? [{ href: '#city', label: `In ${city}` }] : []),
    { href: '#vehicles', label: 'The vehicles' },
    ...(gallery.length ? [{ href: '#pictures', label: 'In pictures', count: gallery.length }] : []),
    { href: '#questions', label: 'Questions', count: cityFaqs.length },
  ];

  return (
    <Shell>
      <SetStickyCta price={`From ₹${floor}/km`} label={`${city} Tempo Traveller`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/tempo-traveller', label: 'Tempo Traveller' }, { label: city }]}
        kicker={cityData.tagline || `${cityData.region || 'North India'}`}
        title={`Tempo Traveller in ${city}`}
        lead={<>12 to 26 seats with a driver, from <strong className="text-amber-300">₹{floor}/km</strong> outstation{localBase ? <> or <strong className="text-amber-300">₹{localBase.toLocaleString('en-IN')}</strong> for a local day</> : null}. Pickup anywhere in {city}.</>}
        price={`₹${floor}`}
        priceUnit="/km outstation, 12-seater"
        bullets={['Fuel, driver and AC in the rate', `${OUTSTATION_MIN_KM} km a day minimum, billed both ways`, 'Tolls and permits at actuals']}
        image={heroImage}
        imageAlt={`Tempo traveller in ${city}`}
        badge={city}
        badges={routes.length ? [`${routes.length} routes`] : []}
        inset={heroImage !== tempoPhoto(17) ? { src: tempoPhoto(17), alt: '17 seater tempo traveller' } : undefined}
        specs={[{ icon: RouteIcon, label: 'Routes', value: String(routes.length || '—') }, { icon: IndianRupee, label: 'From', value: `₹${floor}/km` }, { icon: Users, label: 'Seats', value: '12 to 26' }]}
        waText={waText}
        panel={<TempoCityEnquiry city={city} seaters={seaters} destinations={routes.slice(0, 8).map((r) => r.name)} tone="dark" />}
      />

      {/* At a glance: the written answer beside the four figures, one panel. */}
      <Section className="!py-10 lg:!py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">{planningGuide}</div>
          <dl className="grid grid-cols-2 overflow-hidden rounded-[2rem] bg-[#0B1224] ring-1 ring-inset ring-white/10 lg:col-span-5">
            {[
              [`₹${floor}/km`, '12-seater, outstation'],
              ...(localBase ? [[rupees(localBase), `a local day, ${LOCAL_PACKAGE.includedKm} km included`]] : []),
              [String(routes.length || '12 to 26'), routes.length ? `routes from ${city}` : 'seats, one driver'],
              [`${OUTSTATION_MIN_KM} km`, 'daily minimum, billed both ways'],
            ].map(([v, l], i) => (
              <div key={l} className={`px-6 py-7 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10' : ''}`}>
                <dd className="font-display-serif bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-3xl font-bold leading-none text-transparent sm:text-4xl">{v}</dd>
                <dt className="mt-2 text-[13px] text-white/55">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <SectionNav items={nav} />

      {/* -------------------------------------------------- this city, in its own words */}
      {cityLocal && (
        <Section tone="muted" id="city">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading kicker={`Hiring a group vehicle in ${city}`} title="What the road out of here is like" />
              {gallery[1] && (
                <figure className="relative mt-8 overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/10 lg:sticky lg:top-32">
                  <div className="relative aspect-[4/5] w-full"><Image src={gallery[1].src} alt={gallery[1].caption || city} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/85 via-transparent to-transparent" /></div>
                  {gallery[1].caption && <figcaption className="absolute bottom-4 left-5 right-5 text-sm font-semibold text-white drop-shadow">{gallery[1].caption}</figcaption>}
                </figure>
              )}
            </div>
            <ol className="divide-y divide-white/10 lg:col-span-7">
              {[['Who books here', cityLocal.groupMix], ['Where the group gets on', cityLocal.boarding], ['What the roads allow', cityLocal.terrain], ['Worth knowing', cityLocal.localNote]].filter(([, body]) => body).map(([title, body], i) => (
                <li key={title} className="grid gap-4 py-8 first:pt-0 sm:grid-cols-[4rem_1fr]">
                  <span className="font-display-serif text-4xl font-bold leading-none text-amber-300/50">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display-serif text-2xl font-bold">{title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-white/70">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      )}

      {/* -------------------------------------------------------- routes */}
      {routeItems.length > 0 && (
        <Section id="routes">
          <Heading kicker="Where groups go from here" title={`Tempo traveller routes from ${city}`} desc="Each route has its own page with the fare for every seater, the drive, and what to stop for." />
          <div className="mt-10"><DestinationCards origin={city} routes={routeItems.map((r) => ({ ...r, cta: 'Fares and the drive' }))} limit={12} featured /></div>
          {routeItems.length > 12 && <div className="mt-6"><Chips items={routeItems.slice(12).map((r) => ({ href: r.href, label: `${city} to ${r.name}`, note: r.type }))} /></div>}
        </Section>
      )}

      {/* --------------------------------------------------------- pictures */}
      {gallery.length > 0 && (
        <Section tone="muted" id="pictures">
          <Heading kicker="In pictures" title={`${city}, where the road starts`} desc="Photographs from the site's own bank." />
          <div className="mt-10"><Gallery items={gallery} /></div>
        </Section>
      )}

      {/* ----------------------------------------------------------- fleet */}
      <Section id="vehicles">
        <Heading kicker="The vehicles" title="Standard, luxury and Maharaja" desc={vehicleProfile?.intro} />
        <div className="mt-10"><FleetTiers hrefFor={seaterHref} place={city} /></div>
        <div className="mt-8"><RateTiles /></div>
        {vehicleProfile && (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="self-start"><KeyValue rows={[['Model', vehicleProfile.model], ['Capacity', vehicleProfile.capacity], ['Luggage', vehicleProfile.luggage]].filter(([, v]) => v)} /></div>
            <Tile className="lg:col-span-2">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Landmark className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif text-xl font-bold">Not sure it is the right vehicle?</h3></div>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">{vehicleProfile.comparison}</p>
              {Array.isArray(vehicleProfile.idealFor) && <div className="mt-4"><Chips items={vehicleProfile.idealFor.map((x) => ({ label: x }))} /></div>}
            </Tile>
          </div>
        )}
      </Section>

      {/* New-pages list, phases 3 and 4: one page per seater for this city, and the coach page */}
      {(seaterLinks.length > 0 || data.busHireHref) && (
        <Section tone="muted" id="sizes">
          <Heading kicker="By size" title={`Tempo traveller sizes in ${city}${data.busHireHref ? ', and the bus' : ''}`} desc="One page per seater for this city, with that size's fare and the trips it suits; the coach page when the group is bigger than 26." />
          <div className="mt-8"><Chips items={[...seaterLinks.map((l) => ({ href: l.href, label: l.label })), ...(data.busHireHref ? [{ href: data.busHireHref, label: `Bus hire in ${city}`, note: '22 to 56 seats' }] : [])]} /></div>
        </Section>
      )}

      <OtherVehicleStrip slug={cityData.slug} current="tempo-traveller" place="city" tone="dark" />

      {/* -------------------------------------------------- other cities */}
      {otherCities.length > 0 && (
        <Section>
          <Heading kicker="Elsewhere" title="Tempo traveller in other cities" desc="The same fleet table and the same dispatch desk, with each city's own routes and pickup notes." />
          <div className="mt-10"><CityCards cities={otherCities.map((c) => ({ name: c.name, slug: c.slug, routeCount: c.routeCount }))} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" /></div>
        </Section>
      )}

      <PublishedTerms hire="group" className={TERMS_DARK} />

      <div id="questions"><FaqGrid faqs={cityFaqs} title={`Tempo traveller in ${city}: your questions`} /></div>

      <CtaBand title={`Book a tempo traveller in ${city}`} lede={`Tell us the date, the group size and where you are going. Dispatch confirms the vehicle and the fare in writing, from ₹${floor} to ₹${ceiling} per kilometre by seater.`} waText={waText} secondary={{ href: '/tempo-traveller', label: 'All tempo traveller cities' }} />
    </Shell>
  );
}
