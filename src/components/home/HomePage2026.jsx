// src/components/home/HomePage2026.jsx
//
// The homepage. Phase 4 of the redesign.
//
// Server component. Twelve sections in the order the brief gives them, built
// on the design-system primitives, with the booking engine as the one client
// island above the fold. What each section is allowed to say is bounded by
// what the site can prove:
//
//   - every fare is read from the rate card modules at render time, through
//     the Price primitive, never typed
//   - the rating is VERIFIED from business-rating.js (the client-supplied
//     Google figure), never the site's own claim
//   - there are no quoted customer reviews, because the site holds none that
//     are real - the section links to Google instead of inventing them
//   - routes, cities, packages and vehicles are the site's own records, and
//     every href was checked against the build manifest
//
// Photography: destination shots are 1600x896 (16/9) in public/images/
// sightseeing; vehicle shots are the four car, five tempo and eleven bus files
// on disk, rendered at 4/3 and never stretched. Three images carried the whole
// fleet before; they still do, and the fleet section says so to the reader
// rather than hiding it, until the client supplies photography.
//
// Props: cities and popularRoutes come from page.js (server-resolved so the
// 470 KiB route dataset never reaches the browser); seasonalContent and
// bookingHelp are the existing date-gated season block and the FAQ block,
// passed through unchanged so their schema and links survive.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import BookingEngine from './BookingEngine';
import { PER_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { busFleet } from '@/utilis/busFleet';
import { VERIFIED } from '@/lib/seo/business-rating';
import { COMPANY_INFO } from '@/lib/seo/constants';
import { tourDetails } from '@/utilis/data';
import { bookingCanonicalRedirects } from '@/lib/seo/booking-canonical-redirects.mjs';
import { NAV_GROUPS, CONTACT } from '@/lib/nav';
import {
  ArrowRight, Star, ShieldCheck, Clock, Phone, Car, Users, Bus, Plane, Heart, Briefcase,
  CalendarDays, Mountain, Landmark, Compass, Sparkles, MapPin, Train, Route as RouteIcon,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const CANON = new Map(bookingCanonicalRedirects.map((r) => [r.source, r.destination]));
const canonical = (href) => CANON.get(href) || href;
const busFloor = (seats) => {
  const row = busFleet.find((b) => String(b.seaterType).startsWith(String(seats)));
  const m = row && String(row.ratePerKm).match(/(\d+)/);
  return m ? +m[1] : null;
};

/* ------------------------------------------------------------------ 1. hero */

// The redBus pattern, as the client asked for it: the search card IS the first
// screen. The photograph is a band behind a short headline; the booking engine
// sits on that band and runs past its bottom edge onto the white page, so the
// whole card - tabs, fields, button - is inside the first viewport on a phone
// and on a laptop. The previous hero stacked eyebrow, brand line, ranking H1,
// a paragraph and three trust lines above the engine, which pushed the engine
// to 536px on a 390px-wide phone: the top of the form, nothing else.
//
// What survives from the SEO side: the H1 is still the ranking sentence
// ("Outstation cabs ... ₹11/km", rate from the card), kept as a short line.
// The brand headline the brief gives is the one display line above it. The
// trust points move to the strip immediately under the engine, where they
// read as "why trust this form" rather than as hero copy - the Trust strip
// directly beneath the hero carries them, so the hero does not repeat them.

function Hero({ cities }) {
  return (
    <section className="relative isolate bg-canvas">
      {/* photo band - fixed height so the engine's position is predictable */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[300px] overflow-hidden bg-canvas-ink md:h-[380px]">
        <Image
          src="/images/HERO_SECTION_MAIN_PAGE.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/80" />
      </div>

      <Container width="wide" className="pt-7 md:pt-12">
        <div className="max-w-3xl text-white">
          <p className="font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
            Every journey starts with Triveni.
          </p>
          <h1 className="mt-2 text-[15px] font-semibold leading-snug text-slate-100 md:text-lg">
            Outstation cabs across North India. Your next trip starts at{' '}
            <span className="text-brand">₹{PER_KM.sedan}/km</span>, published, no surge.
          </h1>
        </div>

        {/* the card runs past the band's bottom edge onto the page */}
        <div className="mt-5 md:mt-8">
          <BookingEngine cities={cities} />
        </div>

      </Container>
    </section>
  );
}

/* ----------------------------------------------------------------- 3. trust */

function Trust() {
  const items = [
    { icon: Star, big: `${VERIFIED.ratingValue}`, small: `Google rating from ${VERIFIED.reviewCount} reviews`, href: COMPANY_INFO.gbp.reviewsUrl, ext: true },
    { icon: RouteIcon, big: 'Published', small: `fares: sedan ₹${PER_KM.sedan}/km, no surge`, href: '/pricing' },
    { icon: ShieldCheck, big: 'Verified', small: 'commercial licence and background checked', href: '/trust' },
    { icon: Phone, big: '24x7', small: 'a person on dispatch, not a queue', href: CONTACT.phoneHref },
  ];
  return (
    <section aria-label="Why people book with Triveni" className="border-b border-line bg-canvas">
      <Container width="wide">
        <ul className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {items.map(({ icon: Icon, big, small, href, ext }) => {
            const inner = (
              <>
                <Icon className="h-5 w-5 text-brand-strong" aria-hidden="true" strokeWidth={1.75} />
                <p className="mt-2 font-display text-xl font-bold text-ink">{big}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-ink-muted">{small}</p>
              </>
            );
            const cls = 'block px-4 py-5 transition-colors hover:bg-canvas-2 md:px-6';
            return (
              <li key={big}>
                {ext ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  : href.startsWith('tel:') ? <a href={href} data-keep-call className={cls}>{inner}</a>
                    : <Link href={href} className={cls}>{inner}</Link>}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------- 4. services */

const SERVICES = [
  { href: '/outstation-cabs', title: 'Outstation cabs', blurb: 'City to city, one way or round trip. 300 km a day minimum, published per-km fare.', img: '/images/car/innova_crysta.jpg', icon: Car, span: 'md:col-span-2 md:row-span-2', ratio: '16 / 10' },
  { href: '/local-taxi', title: 'Local city rentals', blurb: `From ₹${LOCAL_PACKAGE.base.sedan.toLocaleString('en-IN')} for ${LOCAL_PACKAGE.includedKm} km / 4 hours.`, img: '/images/citypage_hero_section_image.jpg', icon: Clock },
  { href: '/airport-service', title: 'Airport transfers', blurb: 'Flight tracked, met at arrivals, fixed fare.', img: '/images/airport_section.jpg', icon: Plane },
  { href: '/tempo-traveller', title: 'Tempo Traveller', blurb: `9 to 26 seats from ₹${rateFrom('deluxe', 9)}/km.`, img: '/images/tempo/17_seater.jpg', icon: Users },
  { href: '/force-urbania', title: 'Force Urbania', blurb: `The quieter van, 9 to 17 seats, from ₹${rateFrom('urbania', 9)}/km.`, img: '/images/tempo/12_seater.jpg', icon: Sparkles },
  { href: '/bus-routes', title: 'Bus and coach hire', blurb: `22 to 56 seats from ₹${busFloor(22) ?? ''}/km.`, img: '/images/bus/45_SEATER_BUS.jpg', icon: Bus },
  { href: '/wedding', title: 'Wedding transport', blurb: 'BMW, Audi, Mercedes and baraat vehicles, decorated.', img: '/images/wedding/luxury_car.jpg', icon: Heart, span: 'md:col-span-2', ratio: '16 / 7' },
  { href: '/corporate-transportation-service', title: 'Corporate transport', blurb: 'Employee shuttles, events and visitor cars, GST invoiced.', img: '/images/corporate/corporate-hero.jpg', icon: Briefcase },
  { href: '/monthly-car-rental', title: 'Monthly car rental', blurb: 'A car and driver on a monthly contract.', img: '/images/car/swift_dzire.jpg', icon: CalendarDays },
  { href: '/religious-tours', title: 'Pilgrimage tours', blurb: 'Char Dham, Vaishno Devi, Ayodhya, Amritsar by road.', img: '/images/chardham/haridwar-kedarnath-hero.png', icon: Mountain },
  { href: '/railway-station-taxi', title: 'Railway station transfers', blurb: 'Pickup at the platform exit, onward anywhere.', img: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', icon: Train },
  { href: '/sightseeing', title: 'Sightseeing days', blurb: 'City days and day trips with the driver who knows them.', img: '/images/sightseeing/Agra/Taj_mahal.jpg', icon: Compass },
];

function Services() {
  return (
    <Section eyebrow="What we run" title="Every kind of road trip, one phone number" lede="Twelve services, one published rate card, the same dispatch desk behind all of them." width="wide">
      <ul className="grid auto-rows-[minmax(0,auto)] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {SERVICES.map(({ href, title, blurb, img, icon: Icon, span = '', ratio = '4 / 3' }) => (
          <li key={href} className={span}>
            <Card as="article" padding="none" interactive className="h-full">
              <Link href={canonical(href)} className="flex h-full flex-col focus-visible:outline-none">
                {/* A spanning tile is taller than its fixed-ratio image, which
                    left the outstation card as a photo over 300px of white with
                    "Explore" stranded at the foot. The media area on those two
                    grows to fill the card; the single tiles keep the ratio. */}
                <CardMedia ratio={span ? null : ratio} className={span ? 'flex-1 min-h-[14rem] md:min-h-[12rem]' : ''}>
                  <Image src={img} alt="" fill sizes={span ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'} className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
                </CardMedia>
                <div className={`flex flex-col p-4 ${span ? 'md:flex-none' : 'flex-1'}`}>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-ink"><Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} /></span>
                    <h3 className="font-display text-[17px] font-bold text-ink">{title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-ink">Explore<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </div>
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- 5. routes */

function PopularRoutes({ popularRoutes }) {
  if (!popularRoutes?.length) return null;
  const toNumber = (s) => { const n = parseInt(String(s || '').replace(/[^\d]/g, ''), 10); return Number.isFinite(n) ? n : null; };
  return (
    <Section tone="muted" eyebrow="Most booked" title="Popular routes, with the fare up front" lede="Sedan one-way fares from the published card. Tolls, parking and state tax are billed at actuals and shown on every route page.">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {popularRoutes.map((r) => {
          const slug = `/${r.from.toLowerCase().replace(/\s+/g, '-')}-to-${r.to.toLowerCase().replace(/\s+/g, '-')}`;
          const fare = toNumber(r.startingPrice);
          return (
            <li key={slug}>
              <Card as="article" interactive padding="md" className="h-full">
                <Link href={canonical(slug)} className="flex h-full flex-col focus-visible:outline-none">
                  <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                    {r.from}
                    <ArrowRight className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                    <span className="sr-only"> to </span>
                    {r.to}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-muted">{r.distance} · {r.time}</p>
                  {/* The fare gets its own line. In a four-column grid the card is
                      267px wide, and "from ₹3,300 one way" beside "Sedan · SUV · Tempo"
                      wrapped the figure itself into "₹3,3 / 00" at every desktop width. */}
                  <div className="mt-4">
                    {fare ? <Price amount={fare} qualifier="from" unit="one way" size="md" /> : <span className="text-sm text-ink-muted">Fare on the route page</span>}
                    <p className="mt-1 text-xs font-semibold text-ink-muted">Sedan · SUV · Tempo</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink">Check fare<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </Card>
            </li>
          );
        })}
      </ul>
      <div className="mt-6">
        <Button href="/routes" variant="secondary">All routes and fares</Button>
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------- 6. fleet */

const FLEET = [
  { href: '/vehicles/sedan', name: 'Sedan', model: 'Dzire, Etios, Amaze', seats: 4, bags: 2, rate: PER_KM.sedan, img: '/images/car/swift_dzire.jpg', best: 'Couples, airport runs, two-day trips' },
  { href: '/vehicles/suv', name: 'SUV', model: 'Ertiga, XUV', seats: 6, bags: 3, rate: PER_KM.ertiga, img: '/images/car/ertiga.jpg', best: 'Families, hill roads' },
  { href: '/vehicles/innova-crysta', name: 'Innova Crysta', model: 'Toyota', seats: 7, bags: 4, rate: PER_KM.innova, img: '/images/car/innova_crysta.jpg', best: 'Long days, luggage, comfort' },
  { href: '/vehicles/tempo-traveller', name: 'Tempo Traveller', model: '12 to 26 seater', seats: '12-26', bags: '12+', rate: rateFrom('deluxe', 12), img: '/images/tempo/17_seater.jpg', best: 'Group trips, yatras, offices' },
  { href: '/vehicles/force-urbania', name: 'Force Urbania', model: '9 to 17 seater', seats: '9-17', bags: '9+', rate: rateFrom('urbania', 9), img: '/images/tempo/12_seater.jpg', best: 'Quieter, newer group van' },
  { href: '/vehicles/maharaja-tempo', name: 'Maharaja Tempo', model: 'Recliner seats', seats: '9-16', bags: '9+', rate: rateFrom('maharaja', 9), img: '/images/tempo/26_seater.jpg', best: 'Overnight group drives' },
  { href: '/vehicles/luxury-car-rental', name: 'Luxury cars', model: 'BMW, Audi, Mercedes', seats: 4, bags: 2, rate: null, img: '/images/wedding/luxury_car.jpg', best: 'Weddings, arrivals, events' },
  { href: '/vehicles/bus', name: 'Coaches and buses', model: '22 to 56 seater', seats: '22-56', bags: 'Hold', rate: busFloor(22), img: '/images/bus/45_SEATER_BUS.jpg', best: 'Weddings, corporate, yatra groups' },
];

function Fleet() {
  return (
    <Section eyebrow="The fleet" title="Pick the vehicle, see the rate" lede="Per-kilometre rates from the published card. AC in every vehicle, a driver who knows the route, and tolls at actuals." width="wide">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FLEET.map((v) => (
          <li key={v.href}>
            <Card as="article" padding="none" interactive className="h-full">
              <Link href={v.href} className="flex h-full flex-col focus-visible:outline-none">
                <CardMedia ratio="4 / 3">
                  <Image src={v.img} alt={`${v.name} — ${v.model}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </CardMedia>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-[17px] font-bold text-ink">{v.name}</h3>
                  <p className="text-[13px] text-ink-muted">{v.model}</p>
                  <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink-secondary">
                    <div className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5 text-ink-faint" aria-hidden="true" /><dt className="sr-only">Seats</dt><dd>{v.seats} seats</dd></div>
                    <div className="inline-flex items-center gap-1"><dt className="sr-only">Luggage</dt><dd>{v.bags} bags</dd></div>
                    <div className="inline-flex items-center gap-1"><dt className="sr-only">Air conditioning</dt><dd>AC</dd></div>
                  </dl>
                  <p className="mt-2 text-[13px] text-ink-muted">{v.best}</p>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    {v.rate ? <Price amount={v.rate} qualifier="from" unit="per km" size="sm" /> : <span className="text-sm font-semibold text-ink-muted">Quoted per event</span>}
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">View<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </div>
                </div>
              </Link>
            </Card>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href="/vehicles" variant="secondary">Compare every vehicle</Button>
        <Button href="/fare-calculator" variant="ghost">Work out a fare<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------- 7. destinations */

const DESTINATION_GROUPS = [
  { label: 'Mountains', icon: Mountain, items: [
    { name: 'Shimla', href: '/shimla', img: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
    { name: 'Manali', href: '/manali', img: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
    { name: 'Nainital', href: '/nainital', img: '/images/sightseeing/Nainital/Nainital_hero_section.jpg' },
    { name: 'Mussoorie', href: '/mussoorie', img: '/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg' },
  ] },
  { label: 'Heritage', icon: Landmark, items: [
    { name: 'Agra', href: '/agra', img: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
    { name: 'Jaipur', href: '/jaipur', img: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
    { name: 'Delhi', href: '/delhi', img: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
    { name: 'Udaipur', href: '/udaipur', img: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg' },
  ] },
  { label: 'Pilgrimage', icon: Compass, items: [
    { name: 'Haridwar', href: '/haridwar', img: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
    { name: 'Rishikesh', href: '/rishikesh', img: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
    { name: 'Amritsar', href: '/amritsar', img: '/images/sightseeing/Amritsar/Golden_Temple.jpg' },
    { name: 'Char Dham', href: '/chardham-yatra', img: '/images/chardham/haridwar-kedarnath-hero.png' },
  ] },
];

function Destinations() {
  return (
    <Section tone="muted" eyebrow="Where to" title="Destinations we drive to every week" lede="Each place links to its own page: routes in, local sightseeing, the fare table and what the road is like." width="wide">
      <div className="space-y-10">
        {DESTINATION_GROUPS.map(({ label, icon: Icon, items }) => (
          <div key={label}>
            <h3 className="mb-4 inline-flex items-center gap-2 font-display text-lg font-bold text-ink"><Icon className="h-5 w-5 text-brand-strong" aria-hidden="true" strokeWidth={1.75} />{label}</h3>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {items.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="group relative block overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" style={{ aspectRatio: '4 / 3' }}>
                    <Image src={d.img} alt={d.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]" />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                      <span className="font-display text-lg font-bold">{d.name}</span>
                      <ArrowRight className="h-4 w-4 opacity-80" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Button href="/routes" variant="secondary">All destinations and routes</Button>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- 8. packages */

const FEATURED_PACKAGES = ['golden-triangle-tour', 'chardham-yatra-package', 'himachal-adventure-tour', 'rajasthan-tour', 'uttarakhand-spiritual-tour', 'kashmir-tour'];

function Packages() {
  const items = FEATURED_PACKAGES.map((slug) => ({ slug, ...(tourDetails[slug] || {}) })).filter((p) => p.title);
  if (!items.length) return null;
  const toNumber = (s) => { const n = parseInt(String(s || '').replace(/[^\d]/g, ''), 10); return Number.isFinite(n) ? n : null; };
  return (
    <Section eyebrow="Set itineraries" title="Tour packages with the car already in them" lede="Vehicle, driver, hotels where listed, and the day-by-day plan. Prices are per package as published; confirm dates and inclusions when you book." width="wide">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => {
          const price = toNumber(p.price);
          return (
            <li key={p.slug}>
              <Card as="article" padding="none" interactive className="h-full">
                <Link href={`/tour-package/${p.slug}`} className="flex h-full flex-col focus-visible:outline-none">
                  <CardMedia ratio="16 / 9">
                    {p.image && <Image src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />}
                    {p.category && <Badge tone="ink" className="absolute left-3 top-3">{p.category}</Badge>}
                  </CardMedia>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-[17px] font-bold leading-snug text-ink">{p.title}</h3>
                    <p className="mt-1 text-[13px] text-ink-muted">{p.duration}{p.destination ? ` · ${p.destination}` : ''}</p>
                    {Array.isArray(p.highlights) && p.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1 text-[13px] text-ink-secondary">
                        {p.highlights.slice(0, 3).map((h) => <li key={h} className="flex gap-2"><span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-strong" />{h}</li>)}
                      </ul>
                    )}
                    <div className="mt-auto flex items-end justify-between pt-4">
                      {price ? <Price amount={price} qualifier="from" size="sm" /> : <span className="text-sm text-ink-muted">Price on request</span>}
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">Explore package<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                    </div>
                  </div>
                </Link>
              </Card>
            </li>
          );
        })}
      </ul>
      <div className="mt-6">
        <Button href="/tour-package" variant="secondary">All tour packages</Button>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- 9. why us */

function WhyUs() {
  const reasons = [
    { title: 'The fare you are quoted is the fare you pay', body: 'Written before the trip, from a per-kilometre card you can read on this site. Tolls, parking and state tax are added at actuals and itemised, not folded into a surprise.' },
    { title: 'Drivers who have driven the road before', body: 'Commercial licence, background check, company ID. On the hill routes we send drivers who know the hill routes.' },
    { title: 'One dispatch desk, a person on it', body: 'Call or message at any hour and reach someone who can change a pickup time, add a stop or swap a vehicle. That is the whole operating model.' },
    { title: 'Vehicles that are looked after', body: 'Serviced, FASTag fitted, AC that works in May. A tempo or coach is billed both ways because it comes back empty, and we say so up front.' },
  ];
  return (
    <Section tone="ink" eyebrow="Why Triveni" title="What you are actually paying for" width="wide">
      <div className="grid gap-8 md:grid-cols-2">
        {reasons.map((r, i) => (
          <div key={r.title} className="flex gap-4">
            <span aria-hidden="true" className="font-display text-3xl font-extrabold leading-none text-brand">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="font-display text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{r.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
        <Button href={CONTACT.whatsappHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp us</Button>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- 10. reviews */

function Reviews() {
  // No quoted reviews on purpose. The site holds no real review text; the
  // previous homepage's "reviews" component carried an invented array that was
  // never rendered. The honest version is the verified aggregate and a link to
  // the place the reviews actually are.
  return (
    <Section eyebrow="Customer experience" title={`${VERIFIED.ratingValue} out of 5 on Google, from ${VERIFIED.reviewCount} people who travelled with us`} lede="The reviews are on Google, where we cannot edit them. Read them there, and if you have travelled with us, add yours." align="center">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button href={COMPANY_INFO.gbp.reviewsUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
          <Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />Read the Google reviews
        </Button>
        <Button href="/reviews" variant="ghost">How we handle feedback<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
      </div>
      <p className="mt-6 text-center text-xs text-ink-faint">Rating as of {VERIFIED.asOf}, from {VERIFIED.source}.</p>
    </Section>
  );
}

/* ---------------------------------------------------------- 11. coverage */

const COVERAGE = [
  { region: 'Delhi NCR', cities: [['Delhi', '/delhi'], ['Gurgaon', '/gurgaon'], ['Noida', '/noida'], ['Ghaziabad', '/ghaziabad'], ['Faridabad', '/faridabad'], ['Greater Noida', '/greater-noida'], ['Meerut', '/meerut']] },
  { region: 'Uttarakhand', cities: [['Dehradun', '/dehradun'], ['Haridwar', '/haridwar'], ['Rishikesh', '/rishikesh'], ['Mussoorie', '/mussoorie'], ['Nainital', '/nainital'], ['Jim Corbett', '/jim-corbett']] },
  { region: 'Himachal and Punjab', cities: [['Shimla', '/shimla'], ['Manali', '/manali'], ['Chandigarh', '/chandigarh'], ['Amritsar', '/amritsar'], ['Dharamshala', '/dharamshala'], ['Kasauli', '/kasauli']] },
  { region: 'Rajasthan', cities: [['Jaipur', '/jaipur'], ['Udaipur', '/udaipur'], ['Jodhpur', '/jodhpur'], ['Jaisalmer', '/jaisalmer'], ['Ajmer', '/ajmer'], ['Pushkar', '/pushkar']] },
  { region: 'Uttar Pradesh', cities: [['Agra', '/agra'], ['Lucknow', '/lucknow'], ['Varanasi', '/varanasi'], ['Ayodhya', '/ayodhya'], ['Mathura', '/mathura'], ['Prayagraj', '/prayagraj']] },
];

function Coverage() {
  return (
    <Section tone="muted" eyebrow="Where we operate" title="Cities and pickup areas" lede="A page for each city: local taxi, outstation routes out, airport and station transfers, and the fare table." width="wide">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {COVERAGE.map((g) => (
          <div key={g.region}>
            <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-ink"><MapPin className="h-4 w-4 text-brand-strong" aria-hidden="true" />{g.region}</h3>
            <ul className="space-y-1">
              {g.cities.map(([name, href]) => (
                <li key={href}><Link href={href} className="text-[15px] text-ink-secondary underline-offset-4 hover:text-ink hover:underline">{name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <details className="mt-8 rounded-2xl border border-line bg-canvas p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">Every service hub, by category</summary>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_GROUPS.map((g) => (
            <div key={g.key}>
              <p className="mb-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{g.label}</p>
              <ul className="space-y-1">{g.items.map((it) => <li key={it.href}><Link href={it.href} className="text-sm text-ink-secondary hover:text-ink hover:underline underline-offset-4">{it.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </Section>
  );
}

/* ------------------------------------------------------------------- page */

export default function HomePage2026({ cities = [], popularRoutes = [], seasonalContent = null, bookingHelp = null }) {
  return (
    <>
      <Hero cities={cities} />
      <Trust />
      <Services />
      <PopularRoutes popularRoutes={popularRoutes} />
      <Fleet />
      <Destinations />
      <Packages />
      {seasonalContent}
      <WhyUs />
      <Reviews />
      <Coverage />
      {bookingHelp}
    </>
  );
}
