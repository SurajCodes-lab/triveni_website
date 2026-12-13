// src/components/tempo/TempoCityPage2026.jsx
//
// The tempo-traveller CITY page. Phase 5 of the redesign.
//
// Replaces TempoCityClient (997 lines, 'use client', a 70vh gradient hero and
// animated counters) for the 24 outstation cities. A server component on the
// design-system primitives, with two client islands: the sticky-bar setter
// and the enquiry panel. Nothing it says is new - every figure and every
// paragraph is the city's own record, read the same way the old template read
// it, so the page is a redesign and not a rewrite of its claims:
//
//   fares          TEMPO_PER_KM and tempoCalculatorVehicles() from the
//                  published fleet table; the Price primitive formats, never
//                  computes
//   the vehicle    vehicleProfile (model, capacity, luggage, intro, comparison)
//   this city      cityLocal (groupMix, boarding, terrain, localNote) - the
//                  Week 55 per-city prose, kept verbatim and given the room it
//                  deserves instead of a grey box under the hero
//   routes         tempoRoutes[city] with their types, linked to the route pages
//   FAQs           cityFaqs, unchanged, because the FAQPage schema is built
//                  from the same array in page.js
//
// What the brief asked of this page type (section D): a seating-capacity
// selector, a vehicle comparison, standard and luxury variants, interior
// gallery, per-km pricing, driver charges and conditions, group benefits,
// popular routes, a booking enquiry. The seater table IS the comparison and
// the selector; the gallery is the five fleet photographs on disk at a fixed
// ratio (no interior shots exist - the photography ask stands); the enquiry
// composes a WhatsApp message with the city and seats in it, through the same
// sheet-backed gate every enquiry uses.
//
// Props are exactly what page.js already builds as cityPageData, so page.js
// changes one import and one tag.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import OtherVehicleStrip from '@/components/tempo/OtherVehicleStrip';
import TempoCityEnquiry from './TempoCityEnquiry';
import { TEMPO_PER_KM, tempoCalculatorVehicles } from '@/utilis/tempoFleetRates';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { LOCAL_PACKAGE } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import {
  ArrowRight, Users, Snowflake, MapPin, Clock, ShieldCheck, Star, Phone, ChevronRight, Mountain, Landmark, Compass, Route as RouteIcon,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import PublishedTerms from '@/components/seo/PublishedTerms';

const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TYPE_ICON = { Spiritual: Compass, Heritage: Landmark, Hill: Mountain, Metro: MapPin, Circuit: RouteIcon };

export default function TempoCityPage2026({ data, planningGuide = null }) {
  const { cityData, cityLocal, routes = [], fleet = [], vehicleProfile, cityFaqs = [], topDestinations = [] } = data;
  const city = cityData.name;
  const seaters = tempoCalculatorVehicles();
  const floor = rateFrom('deluxe', 12);
  const ceiling = rateFrom('deluxe', 26);
  const localBase = LOCAL_PACKAGE?.base?.tempo;

  return (
    <div className="bg-canvas">
      <SetStickyCta price={`From ₹${floor}/km`} label={`${city} Tempo Traveller`} whatsappText={`Hi, I want to book a Tempo Traveller in ${city}. Please share seater options and the fare.`} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate bg-canvas">
        <div className="absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden bg-canvas-ink md:h-[340px]">
          <Image src="/images/tempo/17_seater.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[center_60%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/tempo-traveller" className="hover:text-white">Tempo Traveller</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{city}</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">{cityData.tagline || `${cityData.region || 'North India'}`}</Eyebrow>
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              Tempo Traveller in {city}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              12 to 26 seats with a driver, from <strong className="text-brand">₹{floor}/km</strong> outstation
              {localBase ? <> or <strong className="text-brand">₹{localBase.toLocaleString('en-IN')}</strong> for a local day</> : null}. Pickup anywhere in {city}.
            </p>
          </div>

          {/* the enquiry card overhangs the band, as the homepage engine does */}
          <div className="mt-6 md:mt-8">
            <TempoCityEnquiry city={city} seaters={seaters} destinations={routes.slice(0, 8).map((r) => r.name)} />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Verified drivers</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />Dispatch answers 24x7</li>
          </ul>
        </Container>
      </section>

      {planningGuide}

      {/* --------------------------------------------- seater table (selector + comparison) */}
      <Section eyebrow="Pick the size" title={`Which tempo traveller for your ${city} trip`} lede="Per-kilometre rates from the published fleet table. Outstation bills a 300 km daily minimum and a one-way booking both ways, because the vehicle returns empty." width="wide">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <caption className="sr-only">Tempo traveller sizes and per-kilometre rates in {city}</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Seater</th>
                <th scope="col" className="px-4 py-3">Best for</th>
                <th scope="col" className="px-4 py-3">Outstation rate</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Enquire</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {seaters.map((s) => {
                const seats = parseInt(s.label, 10);
                const best = seats <= 12 ? 'A family or two, a small office group' : seats <= 17 ? 'The most booked size: 14 to 17 people' : seats <= 20 ? 'Larger groups, LED screen on board' : 'Wedding parties and yatra groups';
                return (
                  <tr key={s.key} className="hover:bg-canvas-2">
                    <th scope="row" className="px-4 py-4 font-display text-base font-bold text-ink">{s.label}<span className="block text-xs font-medium text-ink-muted">AC · pushback seats</span></th>
                    <td className="px-4 py-4 text-ink-secondary">{best}</td>
                    <td className="px-4 py-4"><Price amount={s.ratePerKm} unit="per km" size="sm" /><span className="block text-xs text-ink-muted">300 km/day minimum, billed both ways</span></td>
                    <td className="px-4 py-4 text-right"><a href={`https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want a ${s.label} tempo traveller in ${city}. Please share the fare.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-ink underline-offset-4 hover:underline">Get a quote<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13px] text-ink-muted">Tolls, parking, state permits and the driver's night halt are billed at actuals and itemised. GST invoice on request.</p>
      </Section>

      {/* -------------------------------------------------- this city, in its own words */}
      {cityLocal && (
        <Section tone="muted" eyebrow={`Hiring a group vehicle in ${city}`} title="What the road out of here is like" width="wide">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ['Who books here', cityLocal.groupMix, Users],
              ['Where the group gets on', cityLocal.boarding, MapPin],
              ['What the roads allow', cityLocal.terrain, RouteIcon],
              ['Worth knowing', cityLocal.localNote, Compass],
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
        <Section eyebrow="Where groups go from here" title={`Tempo traveller routes from ${city}`} lede="Each route has its own page with the fare for every seater, the drive, and what to stop for." width="wide">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {routes.slice(0, 12).map((r) => {
              const Icon = TYPE_ICON[r.type] || MapPin;
              return (
                <li key={r.name}>
                  <Card as="article" interactive padding="md" className="h-full">
                    <Link href={`/tempo-traveller/${cityData.slug}-to-${slugify(r.name)}`} className="flex h-full flex-col focus-visible:outline-none">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-base font-bold leading-snug text-ink">{city} <span className="text-ink-faint">to</span> {r.name}</p>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink"><Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} /></span>
                      </div>
                      {r.type && <Badge className="mt-2 self-start">{r.type}</Badge>}
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-ink">Fares and the drive<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                    </Link>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {/* ----------------------------------------------------------- fleet */}
      <Section tone="muted" eyebrow="The vehicles" title="Standard, luxury and Maharaja" lede={vehicleProfile?.intro} width="wide">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {fleet.map((v) => {
            const seats = parseInt(v.name, 10);
            const rate = TEMPO_PER_KM[String(seats)] ?? null;
            return (
              <li key={v.id || v.name}>
                <Card as="article" padding="none" className="h-full">
                  <CardMedia ratio="4 / 3">
                    {v.image && <Image src={v.image} alt={v.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-cover" />}
                  </CardMedia>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold leading-snug text-ink">{v.name}</h3>
                    <p className="mt-0.5 text-[13px] text-ink-muted">{v.capacity}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-ink-secondary">
                      {(v.features || []).slice(0, 3).map((f) => <li key={f} className="inline-flex items-center gap-1"><Snowflake className="h-3 w-3 text-ink-faint" aria-hidden="true" />{f}</li>)}
                    </ul>
                    <div className="mt-3">{rate ? <Price amount={rate} qualifier="from" unit="per km" size="sm" /> : <span className="text-sm text-ink-muted">{v.outstationRate}</span>}</div>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
        {vehicleProfile && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-canvas p-5">
              <dl className="space-y-3 text-[15px]">
                <div className="flex justify-between gap-4"><dt className="text-ink-muted">Model</dt><dd className="text-right font-semibold text-ink">{vehicleProfile.model}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-ink-muted">Capacity</dt><dd className="text-right font-semibold text-ink">{vehicleProfile.capacity}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-ink-muted">Luggage</dt><dd className="text-right font-semibold text-ink">{vehicleProfile.luggage}</dd></div>
              </dl>
            </div>
            <div className="md:col-span-2 rounded-2xl border border-line bg-canvas p-5">
              <h3 className="font-display text-base font-bold text-ink">Not sure it is the right vehicle?</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{vehicleProfile.comparison}</p>
              {Array.isArray(vehicleProfile.idealFor) && (
                <ul className="mt-3 flex flex-wrap gap-2">{vehicleProfile.idealFor.map((x) => <li key={x}><Badge tone="brand">{x}</Badge></li>)}</ul>
              )}
            </div>
          </div>
        )}
      </Section>

      {/* New-pages list, phases 3 and 4: one page per seater for this city, and the coach page */}
      {((Array.isArray(data.seaterLinks) && data.seaterLinks.length > 0) || data.busHireHref) && (
        <Section eyebrow="By size" title={`Tempo traveller sizes in ${city}${data.busHireHref ? ', and the bus' : ''}`} lede="One page per seater for this city, with that size's fare and the trips it suits; the coach page when the group is bigger than 26." width="wide">
          <ul className="flex flex-wrap gap-2">
            {(data.seaterLinks || []).map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-flex items-center rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:bg-canvas-2">{l.label}</Link></li>
            ))}
            {data.busHireHref && (
              <li><Link href={data.busHireHref} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink hover:bg-canvas-2">Bus hire in {city}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
            )}
          </ul>
        </Section>
      )}

      <OtherVehicleStrip slug={cityData.slug} current="tempo-traveller" place="city" />

      {/* -------------------------------------------------- other cities */}
      {Array.isArray(data.allCities) && data.allCities.length > 0 && (
        <Section tone="muted" eyebrow="Elsewhere" title="Tempo traveller in other cities" lede="The same fleet table and the same dispatch desk, with each city's own routes and pickup notes." width="wide">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
            {data.allCities.filter((c) => c.slug && c.slug !== cityData.slug).map((c) => (
              <li key={c.slug}>
                <Link href={`/tempo-traveller/${c.slug}`} className="inline-flex items-center gap-1.5 text-[15px] text-ink-secondary underline-offset-4 hover:text-ink hover:underline">
                  {c.name}{c.routeCount ? <span className="text-xs text-ink-faint">{c.routeCount} routes</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Week 61: the published terms behind the fare, before the FAQ */}
      <PublishedTerms hire="group" />

      {/* -------------------------------------------------------------- FAQ */}
      {cityFaqs.length > 0 && (
        <Section eyebrow="Before you book" title={`Tempo traveller in ${city}: your questions`} width="wide">
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {cityFaqs.map((f, i) => (
              <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
                <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{f.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Book a tempo traveller in ${city}`} lede={`Tell us the date, the group size and where you are going. Dispatch confirms the vehicle and the fare in writing, from ₹${floor} to ₹${ceiling} per kilometre by seater.`} width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href={`https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want to book a Tempo Traveller in ${city}. Please share seater options and the fare.`)}`} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp the trip</Button>
          <Button href="/tempo-traveller" variant="ghost" className="text-white hover:bg-white/10">All tempo traveller cities<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
        </div>
      </Section>
    </div>
  );
}
