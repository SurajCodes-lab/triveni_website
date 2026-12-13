// src/components/bus/BusHireCityPage.jsx
//
// The bus-and-coach hire CITY page (new-pages list, phase 4). A server component
// on the design-system primitives, in the shape of TempoCityPage2026 so the
// group-vehicle pages for one city read as one family. Every figure is the bus
// card's (busFleet.js) or the daily minimum times the card's lower bound; the
// Price primitive formats, never computes. The city's own notes (groupMix,
// boarding, terrain, localNote) come from the Week 55 per-city record where one
// exists; the routes are the bus pages built from the city, or the corridor
// pages where the bus family has none yet.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import PublishedTerms from '@/components/seo/PublishedTerms';
import { OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import {
  ArrowRight, Users, Snowflake, MapPin, Clock, ShieldCheck, Star, Phone, ChevronRight, Compass, Route as RouteIcon, Landmark,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

export default function BusHireCityPage({ data }) {
  const { city, fleet, smallest, largest, busFrom, corridors, stands, local, seaterLinks, tempoHref, intro, faqs, otherCities, seaterPages = [] } = data;
  const name = city.displayName;
  const wa = (text) => `https://wa.me/917668570551?text=${encodeURIComponent(text)}`;
  const routes = busFrom.length ? busFrom : corridors;

  return (
    <div className="bg-canvas">
      <SetStickyCta price={`From ₹${smallest.from}/km`} label={`Bus hire in ${name}`} whatsappText={`Hi, I want to hire a bus in ${name}. Please share the coach sizes and the fare.`} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate bg-canvas">
        <div className="absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden bg-canvas-ink md:h-[340px]">
          <Image src={city.image || '/images/bus/hero_section_image.webp'} alt="" fill priority sizes="100vw" className="object-cover object-[center_60%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/bus-routes" className="hover:text-white">Bus Hire</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{name}</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">{city.tagline || city.region || 'North India'}</Eyebrow>
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              Bus Hire in {name}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              {smallest.seats} to {largest.seats} seater AC coaches with a driver, from <strong className="text-brand">₹{smallest.from}/km</strong> outstation on the distance both ways, {OUTSTATION_MIN_KM} km a day minimum. Pickup anywhere in {name}.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
            <Button href={wa(`Hi, I want to hire a bus in ${name}. Please share the coach sizes and the fare.`)} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp the trip</Button>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Licensed heavy-vehicle drivers</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />Dispatch answers 24x7</li>
          </ul>
        </Container>
      </section>

      {/* ----------------------------------------------- the four figures, up front */}
      <section className="border-b border-line bg-canvas-ink text-white">
        <Container width="wide" className="py-6">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              [`₹${smallest.from}/km`, `${smallest.seats}-seater, the card's lower bound`],
              [rupees(smallest.dayFare), `a ${OUTSTATION_MIN_KM} km day starts at`],
              [`${smallest.seats} to ${largest.seats}`, 'seats across eight coaches'],
              [smallest.driverAllowance.replace('/day', ''), "driver's allowance a day, from"],
            ].map(([v, l]) => (
              <li key={l} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                <p className="font-display text-2xl font-extrabold text-brand md:text-3xl">{v}</p>
                <p className="mt-1 text-[13px] text-slate-300">{l}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------------- the answer */}
      <section className="border-b border-line bg-canvas-2" aria-label="Quick answer">
        <Container width="wide" className="py-8">
          <div className="rounded-2xl border border-line bg-canvas p-5 shadow-sm sm:p-6">
            <p className="text-[15px] leading-relaxed text-ink-secondary md:text-base">{intro}</p>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------- the coaches, as the card has them */}
      <Section eyebrow="Pick the coach" title={`Which bus for your ${name} group`} lede={`The published bus card, read for ${name}: the rate band per kilometre, what a ${OUTSTATION_MIN_KM} km day starts at, the driver's daily allowance and the local 8-hour package. Outstation bills the distance both ways because the coach returns empty.`} width="wide">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[760px] text-left text-[15px]">
            <caption className="sr-only">Coach sizes, rates and minimums for bus hire in {name}</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Coach</th>
                <th scope="col" className="px-4 py-3">Rate per km</th>
                <th scope="col" className="px-4 py-3">A {OUTSTATION_MIN_KM} km day from</th>
                <th scope="col" className="px-4 py-3">Driver allowance</th>
                <th scope="col" className="px-4 py-3">Local day (8 hrs / 100 km)</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Enquire</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {fleet.map((b) => (
                <tr key={b.seats} className="hover:bg-canvas-2">
                  <th scope="row" className="px-4 py-4 font-display text-base font-bold text-ink">{b.name}<span className="block text-xs font-medium text-ink-muted">{b.idealFor}</span></th>
                  <td className="px-4 py-4 text-ink">{b.band}</td>
                  <td className="px-4 py-4"><Price amount={b.dayFare} size="sm" /><span className="block text-xs text-ink-muted">before the allowance and tolls</span></td>
                  <td className="px-4 py-4 text-ink-secondary">{b.driverAllowance}</td>
                  <td className="px-4 py-4 text-ink-secondary">{b.localMinimum.replace(' (8 hrs / 100 km)', '')}</td>
                  <td className="px-4 py-4 text-right"><a href={wa(`Hi, I want a ${b.name} in ${name}. Please share the fare.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-ink underline-offset-4 hover:underline">Get a quote<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13px] text-ink-muted">Fuel and AC are in the rate. Tolls, parking, state permits and entry taxes are billed at actual and itemised. GST invoice on request.</p>
      </Section>

      {/* -------------------------------------------------- this city, in its own words */}
      {local && (
        <Section tone="muted" eyebrow={`Hiring a coach in ${name}`} title="What the road out of here is like" width="wide">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ['Who books here', local.groupMix, Users],
              ['Where the group gets on', local.boarding, MapPin],
              ['What the roads allow', local.terrain, RouteIcon],
              ['Worth knowing', local.localNote, Compass],
            ].filter(([, body]) => body).map(([title, body, Icon]) => (
              <Card key={title} as="article" padding="lg">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-ink"><Icon className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.75} /></span>
                  <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{body}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* -------------------------------------------------------- routes */}
      {routes.length > 0 && (
        <Section eyebrow="Where groups go from here" title={busFrom.length ? `Bus routes from ${name}` : `Journeys from ${name}`} lede={busFrom.length ? 'Each route has its own bus page with the distance, the drive and the fare for every coach.' : 'Each corridor page carries the distance, the drive and the fare for every vehicle, the coaches included.'} width="wide">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {routes.slice(0, 12).map((r) => (
              <li key={r.href}>
                <Card as="article" interactive padding="md" className="h-full">
                  <Link href={r.href} className="flex h-full flex-col focus-visible:outline-none">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-base font-bold leading-snug text-ink">{name} <span className="text-ink-faint">to</span> {r.name}</p>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink"><Landmark className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} /></span>
                    </div>
                    {r.distance && <p className="mt-2 text-[13px] text-ink-muted">{r.distance}{r.duration ? ` · ${r.duration}` : ''}</p>}
                    {r.type && <Badge className="mt-2 self-start">{r.type}</Badge>}
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-ink">Fares and the drive<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ----------------------------------------------------------- fleet photographs */}
      <Section tone="muted" eyebrow="The coaches" title="Mini bus to Volvo" lede={`The coaches on the card, as they run out of ${name}. Pushback seats and AC on every size; the Volvo and luxury coaches add reclining seats and a luggage hold for the long routes.`} width="wide">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((b) => (
            <li key={b.seats}>
              <Card as="article" padding="none" className="h-full">
                <CardMedia ratio="4 / 3">
                  <Image src={b.image} alt={`${b.name} for hire in ${name}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </CardMedia>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold leading-snug text-ink">{b.name}</h3>
                  <p className="mt-0.5 text-[13px] text-ink-muted">{b.capacity}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-ink-secondary">
                    {b.features.slice(0, 3).map((f) => <li key={f} className="inline-flex items-center gap-1"><Snowflake className="h-3 w-3 text-ink-faint" aria-hidden="true" />{f}</li>)}
                  </ul>
                  <div className="mt-3"><Price amount={b.from} qualifier="from" unit="per km" size="sm" /></div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------- one page per coach size, where the city has them */}
      {seaterPages.length > 0 && (
        <Section eyebrow="By size" title={`One page per coach size in ${name}`} lede="Each size with its own band, day figure and allowance, read for this city." width="wide">
          <ul className="flex flex-wrap gap-2">
            {seaterPages.map((p) => <li key={p.href}><Link href={p.href} className="inline-flex items-center rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:bg-canvas-2">{p.seats} seater bus in {name}</Link></li>)}
          </ul>
        </Section>
      )}

      {/* ------------------------------------------- stands, smaller vehicles */}
      {(stands.length > 0 || tempoHref || seaterLinks.length > 0) && (
        <Section eyebrow={`Also in ${name}`} title={stands.length ? 'Bus stands, and the smaller vehicles' : 'Smaller than a bus'} width="wide">
          <div className="grid gap-6 md:grid-cols-2">
            {stands.length > 0 && (
              <Card as="article" padding="lg">
                <h3 className="font-display text-lg font-bold text-ink">Groups arriving by road</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">A coach can meet a party at the terminal; the stand pages give the pickup point and the local cab fares from it.</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stands.map((s) => <li key={s.href}><Link href={s.href} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-sm font-semibold text-ink hover:bg-canvas-2"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{s.name}</Link></li>)}
                </ul>
              </Card>
            )}
            {(tempoHref || seaterLinks.length > 0) && (
              <Card as="article" padding="lg">
                <h3 className="font-display text-lg font-bold text-ink">Fewer than {smallest.seats} people?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">A tempo traveller seats 12 to 26 and is the smaller group vehicle in {name}{tempoHref ? ', with its own page' : ''}.</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tempoHref && <li><Link href={tempoHref} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-sm font-semibold text-ink hover:bg-canvas-2"><Users className="h-3.5 w-3.5" aria-hidden="true" />Tempo traveller in {name}</Link></li>}
                  {seaterLinks.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex items-center rounded-full border border-line bg-canvas px-3 py-1.5 text-sm text-ink-secondary hover:bg-canvas-2">{l.label}</Link></li>)}
                </ul>
              </Card>
            )}
          </div>
        </Section>
      )}

      {/* -------------------------------------------------- other cities */}
      <Section tone="muted" eyebrow="Elsewhere" title="Bus hire in other cities" lede="The same card and the same dispatch desk, with each city's own routes and boarding notes." width="wide">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
          {otherCities.map((c) => (
            <li key={c.slug}><Link href={`/bus-hire/${c.slug}`} className="text-[15px] text-ink-secondary underline-offset-4 hover:text-ink hover:underline">{c.name}</Link></li>
          ))}
        </ul>
      </Section>

      <PublishedTerms hire="group" />

      {/* -------------------------------------------------------------- FAQ */}
      <Section eyebrow="Before you book" title={`Bus hire in ${name}: your questions`} width="wide">
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {faqs.map((f, i) => (
            <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
              <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Hire a bus in ${name}`} lede={`Tell us the date, the group size and where you are going. Dispatch confirms the coach and the fare in writing, from ₹${smallest.from} to ₹${largest.from} per kilometre by size.`} width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href={wa(`Hi, I want to hire a bus in ${name}. Please share the coach sizes and the fare.`)} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp the trip</Button>
          <Button href="/bus-routes" variant="ghost" className="text-white hover:bg-white/10">All bus routes<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
        </div>
      </Section>
    </div>
  );
}
