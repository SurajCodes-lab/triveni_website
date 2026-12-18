// src/components/tempo/elevated/TempoHubElevated.jsx
//
// The /tempo-traveller hub on the elevated template (December 2026 revamp).
// Replaces TempoHubPage2026 behind the same props. Same H1 text and markup,
// same lede, same headings, same FAQ data and schema from page.js, same links;
// every rate reads the issued card; the rating is the verified one. What the
// revamp adds: the seaters as photo cards, the popular routes and the cities
// as photo cards with the place's own photograph from the bank, the stats band
// and a section navigation, and the enquiry form beside the pricing answer.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, Crumbs, CtaRow, Stars, Glow, StatsBand, SectionNav, Section, Heading, Tile, LinkCards, FaqGrid, CtaBand, wa } from '@/components/elevated/Elevated';
import { FleetCards, SeaterChips, SeaterTable, IncludedExcluded, Steps, TrustTiles, DestinationCards, CityCards, QuoteStrip, rate } from './TempoKit';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { OUTSTATION_MIN_KM, groupDigits } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import { tempoPhoto } from '@/utilis/tempoPhotos';
import { resolveRouteMetrics } from '@/utilis/routeMetrics';
import { Users, IndianRupee, Snowflake, Clock, CheckCircle2, ShieldCheck } from '@/components/ui/icons';

const SEATER_POPULAR = { 12: 'Delhi to Agra, Vrindavan', 16: 'Delhi to Rishikesh, Agra', 17: 'Delhi to Jaipur, Haridwar', 20: 'Chardham Yatra, Manali', 26: 'Baraat, large pilgrimages' };

const POPULAR_ROUTES = [
  ['Agra', '/tempo-traveller/delhi-to-agra'], ['Jaipur', '/tempo-traveller/delhi-to-jaipur'], ['Manali', '/tempo-traveller/delhi-to-manali'],
  ['Shimla', '/tempo-traveller/delhi-to-shimla'], ['Haridwar', '/tempo-traveller/delhi-to-haridwar'], ['Rishikesh', '/tempo-traveller/delhi-to-rishikesh'],
  ['Nainital', '/tempo-traveller/delhi-to-nainital'], ['Vrindavan', '/tempo-traveller/delhi-to-vrindavan'], ['Amritsar', '/tempo-traveller/delhi-to-amritsar'],
  ['Chandigarh', '/tempo-traveller/delhi-to-chandigarh'], ['Dehradun', '/tempo-traveller/delhi-to-dehradun'],
];
const POPULAR_CITIES = ['Delhi', 'Agra', 'Jaipur', 'Mathura', 'Vrindavan', 'Rishikesh', 'Haridwar', 'Manali', 'Shimla', 'Dehradun', 'Nainital', 'Amritsar'];
const RELATED = [
  ['Chardham Yatra by Tempo', '/chardham-yatra', 'Group pilgrimage packages'],
  ['12 vs 17 Seater Tempo', '/12-seater-vs-17-seater-tempo', 'Which size is right for you'],
  ['Tempo Traveller vs Bus', '/tempo-vs-bus', 'Compare cost & comfort'],
  ['Bus Routes & Hire', '/bus-routes', '27-49 seater coaches'],
  ['Wedding Transportation', '/wedding', 'Baraat & guest fleet'],
];
const TRUST = [
  [Users, 'Expert hill & highway drivers', 'Verified, route-trained drivers experienced on Chardham, Himachal, and Rajasthan circuits.'],
  [IndianRupee, 'Transparent per-km pricing', 'Clear per-km quotes with tolls and driver allowance stated upfront — no surprise charges.'],
  [Snowflake, 'Clean, AC, well-maintained fleet', 'Sanitised 12-26 seaters with push-back seats, music systems, and ample luggage space.'],
  [Clock, '24/7 support & on-time pick-up', 'Round-the-clock assistance and punctual arrivals so your group never waits.'],
];
const NAV = [
  { href: '#fleet', label: 'The fleet', count: 5 },
  { href: '#pricing', label: 'Pricing' },
  { href: '#seater-comparison', label: 'Compare sizes' },
  { href: '#included', label: "What's included" },
  { href: '#how-to-book', label: 'How to book' },
  { href: '#routes', label: 'Routes', count: POPULAR_ROUTES.length },
  { href: '#cities', label: 'Cities', count: POPULAR_CITIES.length },
  { href: '#faq', label: 'Questions' },
];

export default function TempoHubElevated({ faqData = [], jsonLd }) {
  const floor = rateFrom('deluxe', 9);
  const ceiling = rateFrom('deluxe', 26);
  const waHero = 'Hi, I want to hire an AC tempo traveller. Please share rates.';

  return (
    <Shell>
      <SetStickyCta price={`From ₹${floor}/km`} label="Tempo Traveller Hire" whatsappText="Hi, I want to book a Tempo Traveller. Please share availability and fare." />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}

      {/* ----------------------------------------------------------- hero */}
      <Hero
        crumbs={[{ label: 'Tempo Traveller' }]}
        kicker="Group travel · 12 to 26 seats"
        titleNode={<>Tempo Traveller on Rent{' '}<span className="mt-3 block font-sans text-lg font-semibold text-white/80 sm:text-xl">{`12–26 Seater AC · Driver & Fuel Included · From ₹${rate(12)}/km`}</span></>}
        lead={`Hire a 12, 17, 20, or 26 seater AC tempo traveller with an experienced driver from just ₹${floor}/km across Delhi NCR, Agra, Jaipur, Himachal, and the Chardham circuit. Fuel, driver, and AC are included, with transparent pricing and 24/7 support.`}
        price={`From ₹${floor}`}
        priceUnit="/km onwards"
        bullets={['Fuel, driver and AC in the rate', '24/7 dispatch', 'No hidden charges', 'Pay after trip']}
        image={tempoPhoto(17)}
        imageAlt="AC Tempo Traveller on Rent — 12 to 26 seater with driver"
        badge="17 seater · most booked"
        specs={[{ icon: Users, label: 'Seats', value: '12 to 26' }, { icon: IndianRupee, label: 'From', value: `₹${floor}/km` }, { icon: ShieldCheck, label: 'Driver', value: 'Included' }]}
        waText={waHero}
      />

      <StatsBand stats={[
        { value: `₹${rate(12)}/km`, label: '12-seater, the card\'s floor' },
        { value: `₹${ceiling}/km`, label: '26-seater Maharaja edition' },
        { value: `${OUTSTATION_MIN_KM} km`, label: 'daily minimum outstation' },
        { value: `${VERIFIED.ratingValue}★`, label: `${VERIFIED.reviewCount} reviews on ${VERIFIED.source}` },
      ]} />
      <SectionNav items={NAV} />

      {/* ----------------------------------------------------------- fleet */}
      <Section id="fleet">
        <Heading kicker="The fleet" title="Our Tempo Traveller Fleet" desc="Choose the perfect size for your group. All vehicles are air-conditioned and come with experienced drivers." />
        <div className="mt-10"><FleetCards /></div>
        <div className="mt-8">
          <p className="text-sm font-semibold text-white/70">Browse tempo travellers by seating capacity</p>
          <div className="mt-3"><SeaterChips /></div>
        </div>
      </Section>

      {/* -------------------------------------------- pricing answer + enquiry */}
      <Section tone="muted" id="pricing">
        <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-3">
            <Heading kicker="Pricing" title="How much does a tempo traveller cost per km?" />
            <p className="mt-6 text-base leading-relaxed text-white/70">
              A tempo traveller on rent in North India costs between{' '}
              <strong className="text-white">₹{floor}/km and ₹{ceiling}/km</strong> depending on the seater size: a
              12-seater starts at ₹{rate(12)}/km, a 17-seater at ₹{rate(17)}/km, a 20-seater at ₹{rate(20)}/km, and a 26-seater at ₹{rate(26)}/km. These rates include the vehicle,
              fuel, air conditioning, and an experienced driver. For outstation trips a minimum of {OUTSTATION_MIN_KM} km per day applies, and tolls, parking, state
              taxes, and overnight driver allowance are billed separately or bundled into an all-inclusive package on request.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              Local same-city tempo traveller hire (for sightseeing, weddings, or corporate transfers) is offered on an hourly or fixed-package basis.
              Whatever your plan, we share a transparent quote in advance so you know the exact cost before you confirm.
            </p>
          </div>
          <div className="lg:col-span-2"><QuickEnquiryForm pageType="tempo" /></div>
        </div>
      </Section>

      <QuoteStrip title="Get your exact tempo traveller quote now" lede="Instant per-km pricing with fuel, driver & AC included." waText="Hi, please send me a tempo traveller quote." />

      {/* ------------------------------------------------------ comparison */}
      <Section id="seater-comparison">
        <Heading kicker="Compare sizes" title="Which tempo traveller seater should I choose?" desc="Compare the 12, 16, 17, 20, and 26 seater tempo travellers by capacity, best use, and price per km to pick the right vehicle for your group." />
        <div className="mt-10"><SeaterTable caption="Tempo traveller seater comparison — capacity, best use and per-km price" popular={SEATER_POPULAR} /></div>
      </Section>

      {/* ---------------------------------------------- included / excluded */}
      <Section tone="muted" id="included">
        <Heading kicker="No surprises" title="What's included in your tempo traveller fare" desc="Know exactly what you pay for. Everything below is confirmed in your quote before booking." />
        <div className="mt-10"><IncludedExcluded /></div>
      </Section>

      {/* ------------------------------------------------------- how to book */}
      <Section id="how-to-book">
        <Heading kicker="Four simple steps" title="How to book a tempo traveller" desc="Booking your AC tempo traveller with a driver takes just a few minutes." />
        <div className="mt-10"><Steps /></div>
      </Section>

      {/* ----------------------------------------------------------- why us */}
      <Section tone="muted">
        <Heading kicker="Why Triveni Cabs™" title="Why book your tempo traveller with Triveni Cabs™" desc={`Rated ${VERIFIED.ratingValue} on ${VERIFIED.source} from ${VERIFIED.reviewCount} reviews, for group trips, weddings, and pilgrimages across North India.`} />
        <div className="mt-10"><TrustTiles items={TRUST} /></div>
      </Section>

      {/* ------------------------------------------------- routes and cities */}
      <Section id="routes">
        <Heading kicker="Where groups go" title="Popular tempo traveller routes" desc="One-way and round-trip tempo traveller packages on North India’s most-booked routes." />
        <div className="mt-10"><DestinationCards origin="Delhi" routes={POPULAR_ROUTES.map(([name, href]) => { const m = resolveRouteMetrics({ slug: href.replace('/tempo-traveller/', ''), origin: 'Delhi', destination: name }); return { name, href, meta: [m.distance, m.duration].filter(Boolean).join(' · ') || 'from Delhi' }; })} /></div>
      </Section>
      <Section tone="muted" id="cities">
        <Heading kicker="By city" title="Tempo traveller hire by city" desc="Each city page carries its own routes, pickup notes and the same card." />
        <div className="mt-10"><CityCards cities={POPULAR_CITIES.map((c) => ({ name: c, slug: c.toLowerCase(), meta: `Tempo traveller in ${c}` }))} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" /></div>
      </Section>

      {/* --------------------------------------------------------- related */}
      <Section>
        <Heading kicker="More from Triveni" title="Explore related services" />
        <div className="mt-10"><LinkCards cols="sm:grid-cols-2 lg:grid-cols-5" items={RELATED.map(([label, href, desc]) => ({ href, title: label, meta: desc, cta: 'Open' }))} /></div>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      <div id="faq"><FaqGrid kicker="Good to know" title="Frequently Asked Questions" faqs={faqData} /></div>

      <CtaBand title="Book a tempo traveller today" lede="Tell us the date, the group size and where you are going. Dispatch confirms the vehicle and the fare in writing." waText="Hi, I have a question about tempo traveller hire." secondary={{ href: '#fleet', label: 'See the fleet' }} />
    </Shell>
  );
}
