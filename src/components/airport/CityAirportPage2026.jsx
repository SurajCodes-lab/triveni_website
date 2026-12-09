// src/components/airport/CityAirportPage2026.jsx
//
// The airport city page, twenty-three of them (/airport-service/delhi and its
// siblings). Week 61 rebuild of the airport family, the Delhi page first: it
// was the weakest commercial page on the site, and the pages above it win on
// decision details that this page carried only inside its FAQ.
//
// Replaces CityAirportServiceClient (568 lines, 'use client', a dark themed
// shell with the fleet rates typed into the template) with a server component
// on the design-system primitives and one client island, the enquiry panel.
// Same props, so the page file changes one import and passes one more prop.
//
// What is new on the page is placement, not claims: the meeting point per
// terminal, the free-waiting window, luggage per vehicle, what happens when
// the flight is late and the group option now sit in one block under the
// hero, each read from the record that already publishes it (the terminal
// records, the airport FAQ generator, the Week 53 luggage guide, the pricing
// module). No fare is typed: every per-kilometre figure is PER_KM.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, Eyebrow } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import AirportEnquiry from './AirportEnquiry';
import PublishedTerms from '@/components/seo/PublishedTerms';
import DataTable from '@/components/seo/DataTable';
import DestinationPhotos from '@/components/seo/DestinationPhotos';
import { generateAirportFAQs } from '@/lib/seo/faq-generator';
import { getCityImage } from '@/utilis/imageUtils';
import { PER_KM } from '@/utilis/pricing';
import { guide as luggageGuide } from '@/utilis/guides/week53/luggageCapacityByVehicle';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import { waHref } from '@/utilis/whatsapp';
import {
  Plane, Clock, MapPin, Car, ChevronRight, Phone, Luggage, Star, Users, Navigation, Camera, ArrowRight, ShieldCheck, Check,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// The published luggage guide's own summary, keyed by vehicle label.
const LUG = Object.fromEntries((luggageGuide?.keyFacts || []).map((k) => [k.label, k.value]));

// The fleet shown for an airport pickup. Rates are the engine's per-km
// figures; seats and bags are the luggage guide's published lines.
const FLEET = [
  { key: 'sedan', name: 'Sedan', cars: 'Dzire · Etios', fit: LUG['Sedan'], perKm: PER_KM.sedan, img: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'Ertiga', cars: 'Maruti Ertiga', fit: LUG['Ertiga'], perKm: PER_KM.ertiga, img: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'Innova Crysta', cars: 'Toyota Innova Crysta', fit: LUG['Innova Crysta'], perKm: PER_KM.innova, img: '/images/car/innova_crysta.jpg' },
  { key: 'tempo', name: 'Tempo Traveller', cars: '12 seater', fit: LUG['Tempo Traveller 12'], perKm: PER_KM.tempo, img: '/images/tempo/12_seater.jpg' },
];

// Terminal-level pages per airport city, one click from the city page.
const CITY_TERMINALS = {
  delhi: [
    { href: '/airport-service/delhi/igi-terminal-1-domestic', code: 'T1', name: 'Terminal 1 — Domestic', desc: 'IndiGo, SpiceJet and the low-cost domestic carriers.', img: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
    { href: '/airport-service/delhi/igi-terminal-2-domestic', code: 'T2', name: 'Terminal 2 — Domestic', desc: 'Additional domestic operations at IGI.', img: '/images/sightseeing/Delhi/red_fort.jpg' },
    { href: '/airport-service/delhi/igi-terminal-3-international', code: 'T3', name: 'Terminal 3 — International', desc: 'Emirates, Lufthansa, Singapore and premium domestic.', img: '/images/sightseeing/Delhi/India_Gate.jpg' },
  ],
  jaipur: [
    { href: '/airport-service/jaipur/jai-terminal-1-international', code: 'T1', name: 'Terminal 1 — International', desc: 'Dubai, Sharjah, Muscat, Bangkok and Kuala Lumpur.', img: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
    { href: '/airport-service/jaipur/jai-terminal-2-domestic', code: 'T2', name: 'Terminal 2 — Domestic', desc: 'IndiGo, Air India, SpiceJet and Akasa domestic arrivals.', img: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg' },
  ],
  agra: [
    { href: '/airport-service/agra/kheria-civil-terminal-domestic', code: 'AGR', name: 'Kheria Civil Terminal', desc: 'The single civil terminal — Taj Mahal in 30 minutes.', img: '/images/sightseeing/Agra/Taj_mahal.jpg' },
  ],
  chandigarh: [
    { href: '/airport-service/chandigarh/ixc-integrated-terminal', code: 'IXC', name: 'Integrated Terminal', desc: 'One building for domestic and international arrivals.', img: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
  ],
  hindon: [
    { href: '/airport-service/hindon/hindon-civil-terminal-domestic', code: 'HDO', name: 'Hindon Civil Terminal', desc: 'Ghaziabad RCS-UDAN domestic terminal.', img: '/images/airport_section.jpg' },
  ],
  jewar: [
    { href: '/airport-service/jewar/jewar-terminal-1-international', code: 'T1', name: 'Terminal 1 — International', desc: 'Noida International Airport greenfield terminal.', img: '/images/airport_section.jpg' },
  ],
};

const bookLink = 'inline-flex items-center justify-center rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-line-strong hover:bg-canvas-2';

export default function CityAirportPage2026({ city, citySlug, cityTours = [], corridorRows = [], terminalRows = [], onwardLinks = [], shortAnswer = null, group = null }) {
  const terminals = CITY_TERMINALS[citySlug] || [];
  const heroImage = getCityImage(city.name);
  const base = PER_KM.sedan;
  const heroWa = `Hi Triveni Cabs™, I need an airport taxi in ${city.name} (${city.airport}) with flight tracking. Please share availability and fare.`;

  // The same FAQ set the page has always carried: four from the airport
  // generator, the first drop's distance, the terminal question and the
  // after-arrival question.
  const policyFaqs = generateAirportFAQs({ city: city.name, airportName: city.airport, price: base, distance: (city.distance || '').replace(/[^0-9]/g, '') || '15' });
  const firstDrop = city.popularDestinations?.[0];
  const faqs = [
    ...[1, 3, 4, 6].map((i) => policyFaqs[i]),
    ...(firstDrop ? [{ question: `How far is ${city.airport} from ${firstDrop.name}?`, answer: `${firstDrop.name} is ${firstDrop.distance} from ${city.airport}${firstDrop.time ? `; the published driving estimate is ${firstDrop.time}` : ''}. Traffic and your exact drop point can change this.` }] : []),
    { question: `Which terminal should I book for my ${city.name} transfer?`, answer: `${city.airport}: ${city.terminals}. Share the terminal and flight number shown on your ticket so the meeting point can be confirmed.` },
    { question: `What can I visit after arriving in ${city.name}?`, answer: `Places listed in our ${city.name} guide include ${(city.nearbyAttractions || []).join(', ')}. Arrange sightseeing separately from your airport transfer.` },
  ];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
  const delayAnswer = policyFaqs[3]?.answer || '';
  const meetAnswer = policyFaqs[2]?.answer || '';

  // What to expect on landing: five cards, each from a published record.
  const expect = [
    {
      Icon: Navigation,
      title: 'Where the driver meets you',
      body: terminalRows.length
        ? terminalRows.map((t) => `${t.terminalCode}: ${t.meetingPoint}`).join('. ') + '.'
        : meetAnswer,
    },
    {
      Icon: Clock,
      title: 'Waiting after you land',
      body: terminalRows.length
        ? terminalRows.map((t) => `${t.terminalCode}: ${t.waitInfo}`).join('. ') + '. Your flight is tracked by its number, so the window starts at the actual landing.'
        : 'Up to 60 minutes of waiting after landing is free. Your flight is tracked by its number, so the window starts at the actual landing, not the scheduled one.',
    },
    {
      Icon: Luggage,
      title: 'Luggage, by vehicle',
      body: FLEET.filter((v) => v.fit).map((v) => `${v.name}: ${v.fit}`).join('. ') + '.',
    },
    {
      Icon: Plane,
      title: 'If the flight is late',
      body: delayAnswer,
    },
    {
      Icon: Users,
      title: 'Seven or more of you',
      body: `A Tempo Traveller from ${inr(PER_KM.tempo)}/km meets you at the same point, with the bags inside rather than on a roof rack.`,
      link: group,
    },
  ];

  return (
    <div className="bg-canvas">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SetStickyCta price={`From ${inr(base)}/km`} label={`${city.name} Airport Taxi`} whatsappText={heroWa} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate bg-canvas">
        <div className="absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden bg-canvas-ink md:h-[340px]">
          {heroImage && <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover object-center" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/airport-service" className="hover:text-white">Airport Service</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{city.name} Airport</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">{city.airportCode} · {city.terminals}</Eyebrow>
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {`${city.name} Airport Taxi`}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              {`${city.airport}, ${city.distance}. A fixed fare quoted before you land, from ${inr(base)}/km for a sedan. The driver meets you at arrivals with a nameboard, your flight is tracked, and up to 60 minutes of waiting after landing is free.`}
            </p>
          </div>

          <div id="airport-enquiry" className="mt-6 scroll-mt-24 md:mt-8">
            <AirportEnquiry
              title={`Get the fixed fare from ${city.airportCode}`}
              context={`airport-service-${citySlug}`}
              airport={city.airport}
              terminals={terminalRows.map((t) => ({ code: t.terminalCode, label: `${t.terminalCode} · ${t.terminalType}` }))}
              vehicles={FLEET.map((v) => ({ key: v.key, label: v.name, sub: v.fit ? v.fit.split(' · ')[0] : undefined }))}
              trackKey="airport_city_enquiry"
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><Plane className="h-4 w-4 text-brand-strong" aria-hidden="true" />Flight tracked, 24/7 dispatch</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Fixed fare, no surge at any hour</li>
          </ul>
        </Container>
      </section>

      {shortAnswer}

      {/* ----------------------------------------------- what to expect */}
      <Section eyebrow="On landing" title={`Landing at ${city.airport}: what to expect`} lede="The five things a pickup turns on, stated once, from the same records the terminal pages and the fare card use." width="wide">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expect.map(({ Icon, title, body, link }) => (
            <Card key={title} as="article" padding="lg">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-ink"><Icon className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{body}</p>
              {link?.href && (
                <Link href={link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">{link.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              )}
            </Card>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------ terminal picker */}
      {terminals.length > 0 && (
        <Section tone="muted" eyebrow="Choose your terminal" title="Pickup by terminal" lede={`Exact meeting point, free waiting time and fixed fares for each ${city.name} terminal.`} width="wide">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {terminals.map((t) => (
              <Link key={t.href} href={t.href} className="group overflow-hidden rounded-2xl border border-line bg-canvas transition hover:border-line-strong hover:shadow-[var(--elev-2)]">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image src={t.img} alt={t.name} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-canvas-ink/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm"><Plane className="h-3.5 w-3.5" aria-hidden="true" />{t.code}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-ink group-hover:underline">{t.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{t.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-strong">View fares <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
          {['delhi', 'jewar', 'hindon'].includes(citySlug) && (
            <p className="mt-8 text-[15px] text-ink-secondary">
              Delhi NCR has three airports.{' '}
              <Link href="/delhi-ncr-airports-guide" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">Compare IGI, Jewar and Hindon</Link>{' '}
              to see which is closest to you.
            </p>
          )}
        </Section>
      )}

      {/* ------------------------------------------------------- the fleet */}
      <Section eyebrow="Which vehicle" title={`Vehicles for a ${city.name} airport pickup`} lede="Per-kilometre rates from the published rate card. The airport fare itself is quoted as one fixed figure before you travel." width="wide">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <caption className="sr-only">Vehicles for {city.name} airport transfers: seats, bags and per-kilometre rate</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Vehicle</th>
                <th scope="col" className="px-4 py-3">Models</th>
                <th scope="col" className="px-4 py-3">Seats and bags</th>
                <th scope="col" className="px-4 py-3">Rate</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Book</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {FLEET.map((v) => (
                <tr key={v.key} className="hover:bg-canvas-2">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    <span className="flex items-center gap-3">
                      <span className="relative hidden h-12 w-16 shrink-0 overflow-hidden rounded-lg sm:block"><Image src={v.img} alt={`${v.name} for ${city.name} airport transfer`} fill sizes="64px" className="object-cover" /></span>
                      {v.name}
                    </span>
                  </th>
                  <td className="px-4 py-3 text-ink-secondary">{v.cars}</td>
                  <td className="px-4 py-3 text-ink-secondary">{v.fit || 'On request'}</td>
                  <td className="px-4 py-3 font-display text-base font-bold tabular-nums text-ink">{inr(v.perKm)}<span className="text-xs font-normal text-ink-muted">/km</span></td>
                  <td className="px-4 py-3 text-right"><a href={waHref(`Hi, I want to book a ${v.name} from ${city.airport}. Please confirm.`)} target="_blank" rel="noopener noreferrer" className={bookLink}>Book {v.name}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ------------------------------------------- popular destinations */}
      {Array.isArray(city.popularDestinations) && city.popularDestinations.length > 0 && (
        <Section tone="muted" eyebrow={`From ${city.airportCode}`} title="How far are the popular drop points?" width="wide">
          <div className="overflow-x-auto rounded-2xl border border-line bg-canvas">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">Distance and drive time from {city.airport} to popular drop points</caption>
              <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-3">Destination</th>
                  <th scope="col" className="px-4 py-3">Distance</th>
                  <th scope="col" className="px-4 py-3">Drive time</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Book</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {city.popularDestinations.map((d) => (
                  <tr key={d.name} className="hover:bg-canvas-2">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink"><span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-brand-strong" aria-hidden="true" />{d.name}</span></th>
                    <td className="px-4 py-3 tabular-nums text-ink-secondary">{d.distance}</td>
                    <td className="px-4 py-3 tabular-nums text-ink-secondary">{d.time || '—'}</td>
                    <td className="px-4 py-3 text-right"><a href={waHref(`Hi, I need an airport taxi from ${city.airport} to ${d.name}. Please share the fare.`)} target="_blank" rel="noopener noreferrer" className={bookLink}>Book this drop</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* ------------------------------------------------ reference tables */}
      <Container width="wide">
        <DataTable title={`Where do you meet the driver at ${city.airport}?`} columns={[{ key: 'terminalCode', label: 'Terminal' }, { key: 'terminalType', label: 'Traffic' }, { key: 'meetingPoint', label: 'Meeting point' }, { key: 'waitInfo', label: 'Published waiting policy' }]} rows={terminalRows} />
        <DataTable title={`Where can you drive from ${city.name}?`} columns={[{ key: 'label', label: 'City corridor' }, { key: 'distance', label: 'Distance' }, { key: 'duration', label: 'Drive time' }, { key: 'guide', label: 'Road guide' }]} rows={corridorRows.map((r) => ({ ...r, guide: <Link href={r.href} className="underline">{r.label} road guide</Link> }))} footnote="City-to-city reference distances; airport approaches may differ." />
      </Container>
      {citySlug !== 'ahmedabad' && <DestinationPhotos city={city.name} />}

      {/* ------------------------------------------------- onward journeys */}
      {onwardLinks.length > 0 && (
        <Section eyebrow="Onward journeys" title={`Outstation from ${city.name}`} lede="Straight from the terminal to the hills, the desert or the next city, in the same car." width="wide">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {onwardLinks.map((route) => (
              <Link key={route.label} href={route.href} aria-label={route.href.startsWith('#') ? `Request a quote for ${route.label}` : route.label} className="group flex items-center justify-between rounded-2xl border border-line bg-canvas px-5 py-4 transition hover:border-line-strong hover:shadow-[var(--elev-1)]">
                <span className="flex items-center gap-3 font-semibold text-ink"><Navigation className="h-5 w-5 text-brand-strong" aria-hidden="true" />{route.label}</span>
                <ArrowRight className="h-5 w-5 text-brand-strong transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* ------------------------------------------------------ city tours */}
      {cityTours.length > 0 && (
        <Section tone="muted" eyebrow="Land and explore" title={`${city.name} sightseeing tours`} width="wide">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cityTours.map((t) => (
              <Link key={t.slug} href={`/sightseeing/${t.slug}`} className="group rounded-2xl border border-line bg-canvas p-6 transition hover:border-line-strong hover:shadow-[var(--elev-1)]">
                <div className="flex items-center gap-2 text-brand-strong"><Star className="h-4 w-4 fill-current" aria-hidden="true" /><span className="text-xs font-bold uppercase tracking-wide">Guided tour</span></div>
                <h3 className="mt-3 font-display text-base font-bold text-ink group-hover:underline">{t.title || t.name}</h3>
                {t.duration && <p className="mt-1 text-sm text-ink-secondary">{t.duration}</p>}
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-brand-strong">View tour <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* ------------------------------------------------ after you land */}
      {Array.isArray(city.nearbyAttractions) && city.nearbyAttractions.length > 0 && (
        <Section eyebrow="After you land" title={`Explore ${city.name}`} width="wide">
          <ul className="flex flex-wrap gap-2.5">
            {city.nearbyAttractions.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink-secondary"><Camera className="h-4 w-4 text-brand-strong" aria-hidden="true" />{a}</li>
            ))}
          </ul>
        </Section>
      )}

      {/* ---------------------------------------------------- how it works */}
      <Section tone="muted" eyebrow="Three steps" title={`How a ${city.name} pickup works`} width="wide">
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            { n: '1', t: 'Share your flight', d: `Send your flight number and drop address for ${city.airport}. Call or WhatsApp, 24/7.` },
            { n: '2', t: 'We track it live', d: 'The driver is dispatched on your real landing time. A delay costs you nothing.' },
            { n: '3', t: 'Meet at the gate', d: 'Find your name on the placard, hand over the bags, and go.' },
          ].map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-canvas p-6">
              <span className="font-display text-3xl font-extrabold text-brand-strong">{s.n}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">{s.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <PublishedTerms hire="airport" luggage />

      {/* -------------------------------------------------------------- FAQ */}
      <Section eyebrow="Traveller help" title={`${city.name} airport taxi: common questions`} width="wide">
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {faqs.map((f, i) => (
            <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
              <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
              <p className="faq-answer mt-3 text-[15px] leading-relaxed text-ink-secondary" data-snippet-type="faq">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Book your ${city.name} airport cab`} lede={`Fixed fare from ${inr(base)}/km, flight tracked, nameboard at arrivals, 24/7. Tell us the flight and the drop; the fare comes back in writing.`} width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href={waHref(heroWa)} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp booking</Button>
          <Button href="/airport-service" variant="ghost" className="text-white hover:bg-white/10">All airport services<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-300">
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" aria-hidden="true" />No advance to ask</span>
          <span className="inline-flex items-center gap-1.5"><Car className="h-4 w-4" aria-hidden="true" />Clean AC vehicle</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />Available 24/7</span>
        </p>
      </Section>
    </div>
  );
}
