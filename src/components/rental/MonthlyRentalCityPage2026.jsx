// src/components/rental/MonthlyRentalCityPage2026.jsx
//
// The monthly-rental city page, nineteen of them. Week 61 redesign of the
// rental family.
//
// Replaces MonthlyRentalCityClient (262 lines, 'use client', a 58vh photo
// hero) with a server component on the design-system primitives and one
// client island, the enquiry panel. Same props, so each page.js changes one
// import and one tag. Nothing it says is new: the package table reads
// MONTHLY_PACKAGE, the five local sections and the FAQs are the city's own
// record, and the H1 and lede are the same sentences the old page carried.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, Eyebrow } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import RentalEnquiry from './RentalEnquiry';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import {
  ArrowRight, MapPin, Clock, ShieldCheck, Star, Phone, ChevronRight, Check, Calendar, Users, Building2, Route as RouteIcon, Car,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function MonthlyRentalCityPage2026({ data, pkg, shortAnswer = null, otherCities = [] }) {
  const city = data.city;
  const km = pkg.includedKm.toLocaleString('en-IN');
  const waText = `Hi, I'd like a monthly car rental with driver in ${city}.`;
  const waHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(waText)}`;
  const local = [
    [Building2, `Who rents monthly in ${city}`, data.whoRentsMonthly],
    [RouteIcon, `What ${km} km means here`, data.usagePattern],
    [MapPin, `Getting around ${city}`, data.cityGeography],
    [Car, 'Which vehicle suits this city', data.vehicleFit],
    [Calendar, 'When to book ahead', data.seasonNote],
  ].filter(([, , body]) => body);

  return (
    <div className="bg-canvas">
      <SetStickyCta price={`From ${inr(pkg.vehicles[0].monthly)}/month`} label={`Monthly rental, ${city}`} whatsappText={waText} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate bg-canvas">
        <div className="absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden bg-canvas-ink md:h-[340px]">
          {data.heroImage && <Image src={data.heroImage} alt="" fill priority sizes="100vw" className="object-cover object-center" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/monthly-car-rental" className="hover:text-white">Monthly car rental</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{city}</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">{pkg.days} days · {km} km · {pkg.includedHoursPerDay} hours a day</Eyebrow>
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {`Monthly Car Rental with Driver in ${city}`}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              {`A dedicated vehicle and a professional driver for ${pkg.days} days, from ${inr(pkg.vehicles[0].monthly)} a month with ${km} km and ${pkg.includedHoursPerDay} hours a day included.`}
            </p>
          </div>

          <div className="mt-6 md:mt-8">
            <RentalEnquiry
              title={`Get a written monthly rate for ${city}`}
              context={`monthly-car-rental-${data.slug}`}
              vehicles={pkg.vehicles.map((v) => ({ key: v.key, label: v.name, sub: `${inr(v.monthly)}/month` }))}
              cities={[city]}
              placeLabel="Pickup area"
              trackKey="monthly_city_enquiry"
              submitLabel="Get the monthly rate"
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-brand-strong" aria-hidden="true" />Same driver throughout</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Fuel, driver and GST included</li>
          </ul>
        </Container>
      </section>

      {shortAnswer}

      {/* ------------------------------------------------------ the package */}
      <Section eyebrow="The package" title={`What a month costs in ${city}`} lede={`The same published monthly package applies in every city we serve. Each rate covers ${pkg.days} days with one dedicated vehicle and driver, ${km} km and ${pkg.includedHoursPerDay} hours a day.`} width="wide">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <caption className="sr-only">Monthly car rental rates in {city}</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Vehicle</th>
                <th scope="col" className="px-4 py-3">Seats</th>
                <th scope="col" className="px-4 py-3">Included</th>
                <th scope="col" className="px-4 py-3">Per month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pkg.vehicles.map((v) => (
                <tr key={v.key} className="hover:bg-canvas-2">
                  <th scope="row" className="px-4 py-4 font-semibold text-ink">{v.name}</th>
                  <td className="px-4 py-4 tabular-nums text-ink-secondary">{v.seats}</td>
                  <td className="px-4 py-4 tabular-nums text-ink-secondary">{km} km · {pkg.includedHoursPerDay} hrs/day</td>
                  <td className="px-4 py-4 font-display text-base font-bold tabular-nums text-ink">{inr(v.monthly)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {[
            'Fuel, the driver and GST are included in the monthly rate.',
            `Kilometres beyond the included ${km} and hours beyond ${pkg.includedHoursPerDay} a day are charged at the published extra rate.`,
            'Tolls, parking, state permits and the driver night allowance are charged at actuals.',
            'One vehicle and one driver for the whole month, not a rotating fleet.',
          ].map((t) => <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-secondary"><Check className="mt-1 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{t}</li>)}
        </ul>
      </Section>

      {/* ----------------------------------------------------- the local part */}
      {local.length > 0 && (
        <Section tone="muted" eyebrow={`Monthly hire in ${city}, specifically`} title="The rate is the same everywhere. What differs is how a car gets used here." width="wide">
          <div className="grid gap-6 md:grid-cols-2">
            {local.map(([Icon, title, body]) => (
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

      {/* -------------------------------------------------------------- FAQ */}
      {Array.isArray(data.faqs) && data.faqs.length > 0 && (
        <Section eyebrow="Before you book" title={`Monthly car rental in ${city}: common questions`} width="wide">
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {data.faqs.map((f, i) => (
              <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
                <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
                <p className="faq-answer mt-3 text-[15px] leading-relaxed text-ink-secondary" data-snippet-type="faq">{f.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* ------------------------------------------------------ other cities */}
      {otherCities.length > 0 && (
        <Section tone="muted" eyebrow="Elsewhere" title="Monthly car rental in other cities" lede="The same package and the same dispatch desk, with each city's own notes on how a car gets used there." width="wide">
          <ul className="flex flex-wrap gap-2.5">
            {otherCities.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="inline-flex items-center rounded-full border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink-secondary transition hover:border-line-strong hover:text-ink">{c.city}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-ink-secondary">
            Looking for the package itself rather than a city?{' '}
            <Link href="/monthly-car-rental" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">Monthly car rental with driver</Link>
          </p>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Need a car for a month in ${city}?`} lede="Tell us the dates, the vehicle and roughly how far you expect to travel each day. We confirm the car, the driver and the monthly rate before it starts, and there is no advance payment." width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href={waHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp us</Button>
          <Button href="/monthly-car-rental" variant="ghost" className="text-white hover:bg-white/10">The monthly package<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-300">
          <span>From {inr(pkg.vehicles[0].monthly)} a month</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />Available 24/7</span>
        </p>
      </Section>
    </div>
  );
}
