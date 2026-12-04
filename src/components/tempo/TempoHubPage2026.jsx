// src/components/tempo/TempoHubPage2026.jsx
//
// The /tempo-traveller hub. Phase 9 of the redesign. Replaces TempoMainClient
// (745 lines, 'use client', the "Aurora" dark template) behind the same props,
// so the route file changes one import.
//
// A server component on the design system (the FAQ is <details>, so nothing
// here needs state; the enquiry form and the sticky-bar setter are the client
// islands they always were). Same H1 text, same lede, same headings, same FAQ
// data and schema from page.js, same links. What changed in substance:
//
//   rates     every per-kilometre figure reads the fleet table (TEMPO_PER_KM)
//             or the issued card (rateFrom); the old file typed them, and the
//             seater chips carried a superseded card (20/22/24/26/28)
//   minimum   the pricing paragraph said "250 km per day"; the business rule
//             is OUTSTATION_MIN_KM (300), read from pricing.js
//   claims    "10,000+ Happy Travellers" (twice) is gone; the rating shown is
//             the verified one with its source and count

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  WhatsAppIcon, Phone, CheckCircle, XCircle, Star, Clock, Route, User, IndianRupee, Snowflake, ArrowRight, MapPin, ChevronRight, ShieldCheck,
} from '@/components/ui/icons';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { TEMPO_PER_KM } from '@/utilis/tempoFleetRates';
import { OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';

const PHONE = '7668570551';
const WHATSAPP = '917668570551';
const TRUST_ROW = '4.9★ · Since 2015 · No hidden charges · Pay after trip';
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const rate = (seats) => TEMPO_PER_KM[String(seats)];

const FLEET = [
  { seats: 12, image: '/images/tempo/12_seater.jpg', best: 'Small families & friend groups', features: ['Push-back seats', 'AC', 'Music system', 'Luggage space'] },
  { seats: 16, image: '/images/tempo/16_seater.jpg', best: 'Bigger families & small tour groups', features: ['Push-back seats', 'AC', 'Music system', 'GPS tracking'] },
  { seats: 17, image: '/images/tempo/17_seater.jpg', best: 'Mid-size groups & corporate outings', features: ['Push-back seats', 'AC', 'Music system', 'Extra legroom'], popular: true },
  { seats: 20, image: '/images/tempo/20_seater.jpg', best: 'Large groups & tours', features: ['Push-back seats', 'AC', 'Music system', 'Big luggage area'] },
  { seats: 26, image: '/images/tempo/26_seater.jpg', best: 'Very large groups & events', features: ['Push-back seats', 'AC', 'Music system', 'Maximum capacity'] },
];

const SEATER_ROWS = [
  { seats: 12, capacity: 'Up to 11 + driver', bestFor: 'Families, small friend groups', popular: 'Delhi to Agra, Vrindavan' },
  { seats: 16, capacity: 'Up to 15 + driver', bestFor: 'Bigger families, society groups', popular: 'Delhi to Rishikesh, Agra' },
  { seats: 17, capacity: 'Up to 16 + driver', bestFor: 'Corporate outings, mid groups', popular: 'Delhi to Jaipur, Haridwar' },
  { seats: 20, capacity: 'Up to 19 + driver', bestFor: 'Large tour groups, schools', popular: 'Chardham Yatra, Manali' },
  { seats: 26, capacity: 'Up to 25 + driver', bestFor: 'Weddings, big events', popular: 'Baraat, large pilgrimages' },
];

const INCLUDED = ['Experienced, verified driver', 'Fuel for the entire trip', 'Air conditioning throughout', 'Push-back seats & music system', 'GST invoice on request', '24/7 customer support'];
const EXCLUDED = ['Tolls, parking & state taxes (at actuals)', 'Driver allowance for overnight trips', 'Night-driving charge after 11 PM', 'Monument / entry tickets', 'Meals & accommodation for guests', 'Anything not listed under inclusions'];

const HOW_TO = [
  { title: 'Share your trip details', text: 'Call or WhatsApp us with your route, travel dates, and group size so we can recommend the right seater.' },
  { title: 'Get a transparent quote', text: 'Receive an instant per-km quote with the vehicle size, inclusions, and toll/driver-allowance details — no hidden charges.' },
  { title: 'Confirm your booking', text: 'Approve the quote and confirm with a small advance. We lock in your AC tempo traveller and assign an experienced driver.' },
  { title: 'Travel comfortably', text: 'Your tempo traveller arrives on time. Enjoy AC comfort, push-back seats, and 24/7 support throughout the journey.' },
];

const POPULAR_ROUTES = [
  ['Delhi to Agra', '/tempo-traveller/delhi-to-agra'], ['Delhi to Jaipur', '/tempo-traveller/delhi-to-jaipur'], ['Delhi to Manali', '/tempo-traveller/delhi-to-manali'],
  ['Delhi to Shimla', '/tempo-traveller/delhi-to-shimla'], ['Delhi to Haridwar', '/tempo-traveller/delhi-to-haridwar'], ['Delhi to Rishikesh', '/tempo-traveller/delhi-to-rishikesh'],
  ['Delhi to Nainital', '/tempo-traveller/delhi-to-nainital'], ['Delhi to Vrindavan', '/tempo-traveller/delhi-to-vrindavan'], ['Delhi to Amritsar', '/tempo-traveller/delhi-to-amritsar'],
  ['Delhi to Chandigarh', '/tempo-traveller/delhi-to-chandigarh'], ['Delhi to Dehradun', '/tempo-traveller/delhi-to-dehradun'],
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
  [User, 'Expert hill & highway drivers', 'Verified, route-trained drivers experienced on Chardham, Himachal, and Rajasthan circuits.'],
  [IndianRupee, 'Transparent per-km pricing', 'Clear per-km quotes with tolls and driver allowance stated upfront — no surprise charges.'],
  [Snowflake, 'Clean, AC, well-maintained fleet', 'Sanitised 12-26 seaters with push-back seats, music systems, and ample luggage space.'],
  [Clock, '24/7 support & on-time pick-up', 'Round-the-clock assistance and punctual arrivals so your group never waits.'],
];

export default function TempoHubPage2026({ faqData = [], jsonLd }) {
  const floor = rateFrom('deluxe', 9);
  const ceiling = rateFrom('deluxe', 26);

  return (
    <main className="bg-canvas text-ink">
      <SetStickyCta price={`From ₹${floor}/km`} label="Tempo Traveller Hire" whatsappText="Hi, I want to book a Tempo Traveller. Please share availability and fare." />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}

      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Image src="/images/tempo/17_seater.jpg" alt="AC Tempo Traveller on Rent — 12 to 26 seater with driver" fill priority sizes="100vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
          </div>
          <Container width="wide" className="pt-6 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li className="text-white" aria-current="page">Tempo Traveller</li>
              </ol>
            </nav>
            <div className="mt-5 max-w-3xl text-white">
              <Eyebrow tone="brand">Group travel · 12 to 26 seats</Eyebrow>
              <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
                Tempo Traveller on Rent{' '}
                <span className="mt-2 block text-lg font-semibold text-slate-200 sm:text-xl">
                  {`12–26 Seater AC · Driver & Fuel Included · From ₹${rate(12)}/km`}
                </span>
              </h1>
              <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
                {`Hire a 12, 17, 20, or 26 seater AC tempo traveller with an experienced driver from just ₹${floor}/km across Delhi NCR, Agra, Jaipur, Himachal, and the Chardham circuit. Fuel, driver, and AC are included, with transparent pricing and 24/7 support.`}
              </p>
            </div>
          </Container>
        </div>

        <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
              <p className="font-display text-2xl font-bold tabular-nums text-ink md:text-3xl">{`From ₹${floor}/km`}</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-secondary">
                <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
                <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Fuel, driver and AC in the rate</li>
                <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />24/7 dispatch</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button href={wa('Hi, I want to hire an AC tempo traveller. Please share rates.')} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp</Button>
                <Button href={`tel:${PHONE}`} variant="secondary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call Now</Button>
              </div>
              <p className="mt-3 text-xs text-ink-muted">{TRUST_ROW}</p>
            </div>
            <div className="rounded-panel border border-line bg-canvas p-2 shadow-[var(--elev-3)]">
              <QuickEnquiryForm pageType="tempo" />
            </div>
          </div>
        </Container>
      </header>

      {/* ----------------------------------------------------------- fleet */}
      <Section width="wide" eyebrow="The fleet" title="Our Tempo Traveller Fleet" lede="Choose the perfect size for your group. All vehicles are air-conditioned and come with experienced drivers.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLEET.map((v) => (
            <li key={v.seats}>
              <Card as="article" padding="none" className={`h-full ${v.popular ? 'border-ink' : ''}`}>
                <CardMedia ratio="4 / 3">
                  <Image src={v.image} alt={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 20vw" className="object-cover" />
                  {v.popular && <Badge tone="brand" className="absolute left-3 top-3"><Star className="h-3 w-3" fill="currentColor" aria-hidden="true" />Popular</Badge>}
                </CardMedia>
                <div className="flex flex-col p-4">
                  <h3 className="font-display text-lg font-bold text-ink">{v.seats} Seater</h3>
                  <p className="mt-0.5 text-sm text-ink-muted">{v.best}</p>
                  <div className="mt-2"><Price amount={rate(v.seats)} qualifier="from" unit="per km" size="sm" /></div>
                  <ul className="mt-3 space-y-1.5">
                    {v.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm text-ink-secondary"><CheckCircle className="h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{f}</li>)}
                  </ul>
                  <div className="mt-4 flex flex-col gap-2">
                    <Button href={wa(`Hi, I want to book a ${v.seats} seater tempo traveller. Please share availability and the fare.`)} variant="whatsapp" size="sm" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book {v.seats} Seater</Button>
                    <Link href={`/${v.seats}-seater-tempo-traveller`} className="inline-flex items-center gap-1 text-sm font-semibold text-ink underline-offset-4 hover:underline">View {v.seats} Seater details &amp; routes<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <p className="text-sm font-semibold text-ink-secondary">Browse tempo travellers by seating capacity</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {FLEET.map((v) => (
              <li key={v.seats}><Link href={`/${v.seats}-seater-tempo-traveller`} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:border-ink">{v.seats} Seater<span className="text-ink-muted">₹{rate(v.seats)}/km</span></Link></li>
            ))}
          </ul>
        </div>
      </Section>

      {/* --------------------------------------------------- pricing answer */}
      <Section tone="muted" tight width="wide">
        <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-8">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">How much does a tempo traveller cost per km?</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            A tempo traveller on rent in North India costs between{' '}
            <strong className="text-ink">₹{floor}/km and ₹{ceiling}/km</strong> depending on the seater size: a
            12-seater starts at ₹{rate(12)}/km, a 17-seater at ₹{rate(17)}/km, a 20-seater at ₹{rate(20)}/km, and a 26-seater at ₹{rate(26)}/km. These rates include the vehicle,
            fuel, air conditioning, and an experienced driver. For outstation trips a minimum of {OUTSTATION_MIN_KM} km per day applies, and tolls, parking, state
            taxes, and overnight driver allowance are billed separately or bundled into an all-inclusive package on request.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Local same-city tempo traveller hire (for sightseeing, weddings, or corporate transfers) is offered on an hourly or fixed-package basis.
            Whatever your plan, we share a transparent quote in advance so you know the exact cost before you confirm.
          </p>
        </div>
      </Section>

      {/* ----------------------------------------------------- mid-page CTA */}
      <Section tone="ink" tight width="wide">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Get your exact tempo traveller quote now</h2>
            <p className="mt-1 text-slate-300">Instant per-km pricing with fuel, driver &amp; AC included.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button href={wa('Hi, please send me a tempo traveller quote.')} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Quote</Button>
            <Button href={`tel:${PHONE}`} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {PHONE}</Button>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------ comparison */}
      <Section width="wide" id="seater-comparison" eyebrow="Compare sizes" title="Which tempo traveller seater should I choose?" lede="Compare the 12, 16, 17, 20, and 26 seater tempo travellers by capacity, best use, and price per km to pick the right vehicle for your group.">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <caption className="sr-only">Tempo traveller seater comparison — capacity, best use and per-km price</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Seater</th>
                <th scope="col" className="px-4 py-3">Capacity</th>
                <th scope="col" className="px-4 py-3">Best For</th>
                <th scope="col" className="px-4 py-3">Price / km</th>
                <th scope="col" className="px-4 py-3">Popular Trips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SEATER_ROWS.map((r) => (
                <tr key={r.seats} className="hover:bg-canvas-2">
                  <th scope="row" className="px-4 py-3 font-display font-bold text-ink">{r.seats} Seater</th>
                  <td className="px-4 py-3 text-ink-secondary">{r.capacity}</td>
                  <td className="px-4 py-3 text-ink-secondary">{r.bestFor}</td>
                  <td className="px-4 py-3"><Price amount={rate(r.seats)} qualifier="from" unit="per km" size="sm" /></td>
                  <td className="px-4 py-3 text-ink-secondary">{r.popular}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ---------------------------------------------- included / excluded */}
      <Section tone="muted" width="wide" eyebrow="No surprises" title="What's included in your tempo traveller fare" lede="Know exactly what you pay for. Everything below is confirmed in your quote before booking.">
        <div className="grid gap-6 md:grid-cols-2">
          <Card padding="lg">
            <h3 className="font-display text-xl font-bold text-ink">Included</h3>
            <ul className="mt-4 space-y-2.5">{INCLUDED.map((item) => <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink-secondary"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{item}</li>)}</ul>
          </Card>
          <Card padding="lg">
            <h3 className="font-display text-xl font-bold text-ink">Not Included</h3>
            <ul className="mt-4 space-y-2.5">{EXCLUDED.map((item) => <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink-secondary"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-danger" aria-hidden="true" />{item}</li>)}</ul>
          </Card>
        </div>
      </Section>

      {/* ------------------------------------------------------- how to book */}
      <Section width="wide" eyebrow="Four simple steps" title="How to book a tempo traveller" lede="Booking your AC tempo traveller with a driver takes just a few minutes.">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_TO.map((s, i) => (
            <li key={s.title}>
              <Card padding="lg" className="h-full">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand font-display font-bold text-ink">{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{s.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* ----------------------------------------------------------- why us */}
      <Section tone="muted" width="wide" eyebrow="Why Triveni Cabs™" title="Why book your tempo traveller with Triveni Cabs™" lede={`Rated ${VERIFIED.ratingValue} on ${VERIFIED.source} from ${VERIFIED.reviewCount} reviews, for group trips, weddings, and pilgrimages across North India.`}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(([Icon, title, text]) => (
            <li key={title}>
              <Card padding="lg" className="h-full">
                <span className="inline-flex rounded-xl bg-brand-soft p-3 text-ink"><Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------- routes and cities */}
      <Section width="wide" title="Popular tempo traveller routes" lede="One-way and round-trip tempo traveller packages on North India’s most-booked routes.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_ROUTES.map(([label, href]) => (
            <li key={href}>
              <Card interactive padding="none" className="h-full">
                <Link href={href} className="flex items-center justify-between gap-3 px-4 py-3.5 font-semibold text-ink focus-visible:outline-none">
                  <span className="inline-flex items-center gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-brand-strong" aria-hidden="true" />{label}</span>
                  <ArrowRight className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                </Link>
              </Card>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 font-display text-xl font-bold text-ink">Tempo traveller hire by city</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {POPULAR_CITIES.map((c) => <li key={c}><Link href={`/tempo-traveller/${c.toLowerCase()}`} className="inline-flex rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:border-ink">{c}</Link></li>)}
        </ul>
      </Section>

      {/* --------------------------------------------------------- related */}
      <Section tone="muted" width="wide" eyebrow="More from Triveni" title="Explore related services">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED.map(([label, href, desc]) => (
            <li key={href}>
              <Card interactive padding="md" className="h-full">
                <Link href={href} className="block focus-visible:outline-none">
                  <h3 className="font-display text-base font-bold text-ink">{label}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">Open<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      {faqData.length > 0 && (
        <Section width="wide" eyebrow="Good to know" title="Frequently Asked Questions">
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {faqData.map((faq, i) => (
              <details key={faq.question} className="rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
                <summary className="cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden">{faq.question}</summary>
                <div className={`mt-3 text-[15px] leading-relaxed text-ink-secondary${i === 0 ? ' speakable-faq-first' : ''}`}>{faq.answer}</div>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" width="wide" title="Book a tempo traveller today" lede="Tell us the date, the group size and where you are going. Dispatch confirms the vehicle and the fare in writing.">
        <div className="flex flex-wrap gap-3">
          <Button href={wa('Hi, I have a question about tempo traveller hire.')} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Us</Button>
          <Button href={`tel:${PHONE}`} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {PHONE}</Button>
        </div>
        <p className="mt-6 text-xs font-semibold text-slate-400">{TRUST_ROW}</p>
      </Section>
    </main>
  );
}
