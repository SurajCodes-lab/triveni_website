// src/components/sightseeing/SightseeingCityPage2026.jsx
//
// The sightseeing CITY page (/sightseeing/jaipur and 36 others). Phase 6 of
// the redesign. Replaces CityToursPage (590 lines, 'use client', a 72vh
// slate-950 hero with emerald foil, glass tiles and an accordion FAQ).
//
// A server component on the design-system primitives with one client island,
// the enquiry panel. Everything it says comes from the same inputs the old
// template read - the city's tours, the nearby destinations and the related
// guides resolved on the server in page.js - so the page is a redesign and not
// a rewrite of its claims:
//
//   H1            unchanged ("{City} sightseeing, done the unhurried way.")
//   quick answer  the same fact-first sentence, built the same way
//   tours table   CityToursTable, the same component, in its light tone
//   tour cards    the same tours, the lowest published fare on each
//   FAQs          generateCityFAQs with the same arguments, and the same
//                 FAQPage schema emitted from the same array
//   links         every link the old page carried: tours, nearby cities,
//                 cross-service, related guides
//
// The one factual correction: the "Highly rated" tile had a typed rating and
// review count. It now reads the verified business rating, like every other
// rating on the site.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import QuickAnswer from '@/components/seo/QuickAnswer';
import CityToursTable from '@/components/seo/CityToursTable';
import { CrossServiceLinks } from '@/components/seo/RelatedContent';
import { generateCityFAQs } from '@/lib/seo/faq-generator';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import SightseeingEnquiry from './SightseeingEnquiry';
import FaqBlock from './FaqBlock';
import {
  ArrowRight, ChevronRight, Clock, MapPin, Star, ShieldCheck, Users, Calendar, Sparkles, Phone, Compass,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const durationHours = (d) => {
  const text = String(d || '');
  const days = text.match(/(\d+)\s*days?/i);
  if (days) return parseInt(days[1], 10) * 24;
  if (/^half day/i.test(text)) return 5;
  const hours = text.match(/(\d+(?:\.\d+)?)\s*hours?/i);
  if (hours) return parseFloat(hours[1]);
  return 12;
};
const fareOf = (t) => {
  const f = [t.price?.sedan, t.price?.suv, t.price?.tempoTraveller, t.price?.carRental].filter(Boolean);
  return f.length ? Math.min(...f) : null;
};
const placeNames = (t) => {
  const hs = (t.highlights || []).map(String);
  const structured = hs.filter((h) => h.includes(' - '));
  return (structured.length ? structured : hs).slice(0, 4).map((h) => h.split(' - ')[0].trim());
};

export default function SightseeingCityPage2026({ city, initialTours = [], nearbyDestinations = [], relatedContent = [] }) {
  const tours = initialTours;
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  if (!tours || tours.length === 0) {
    return (
      <Section width="wide">
        <h1 className="font-display text-3xl font-bold text-ink">No Tours Found</h1>
        <p className="mt-3 text-ink-secondary">We don’t have tours for {cityName} yet.</p>
        <Button href="/sightseeing" variant="secondary" className="mt-6">Browse all tours<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
      </Section>
    );
  }

  const heroImage = tours[0]?.heroImage || `/images/destinations/${city}.jpg`;
  const cityWhatsappText = `Hi, I want to book a ${cityName} sightseeing tour. Please share tour options and best rates.`;
  const cityWhatsappHref = `https://wa.me/917668570551?text=${encodeURIComponent(cityWhatsappText)}`;

  // --- the quick answer, built exactly as the old template built it ---
  const byLength = [...tours].sort((a, b) => durationHours(a.duration) - durationHours(b.duration));
  const dayTours = byLength.filter((t) => durationHours(t.duration) <= 24);
  const spotSource = dayTours.length ? dayTours : byLength;
  const dayFares = spotSource.map(fareOf).filter(Boolean);
  const allFares = tours.map(fareOf).filter(Boolean);
  const fromFare = dayFares.length ? Math.min(...dayFares) : (allFares.length ? Math.min(...allFares) : null);
  const topSpots = spotSource
    .slice(0, 3)
    .flatMap(placeNames)
    .filter(Boolean)
    .reduce((acc, spot) => {
      const lower = spot.toLowerCase();
      if (acc.some((s) => s.toLowerCase().includes(lower) || lower.includes(s.toLowerCase()))) return acc;
      acc.push(spot);
      return acc;
    }, [])
    .slice(0, 6);
  const multiDayCount = tours.length - dayTours.length;
  const farePhrase = fromFare
    ? `, ${dayTours.length ? 'with day tours from' : 'from'} ₹${fromFare.toLocaleString()} for an AC sedan`
    : '';
  const cityQuickAnswer = [
    `Triveni Cabs™ runs ${tours.length} ready-to-book ${cityName} sightseeing tour${tours.length === 1 ? '' : 's'}${farePhrase}.`,
    topSpots.length ? ` The most-visited stops are ${topSpots.join(', ')}.` : '',
    dayTours.length && multiDayCount > 0
      ? ` ${multiDayCount} multi-day package${multiDayCount > 1 ? 's run' : ' runs'} onward from ${cityName} as well.`
      : '',
    ` Every tour is a private car with a driver — fuel, tolls and parking included — with free pickup from your ${cityName} hotel, home or station. Call +91-7668570551 or WhatsApp to confirm dates.`
  ].join('');
  const cityQuickFacts = [
    { label: 'Tours available', value: `${tours.length}` },
    fromFare ? { label: dayTours.length ? 'Day tour from' : 'Tours from', value: `₹${fromFare.toLocaleString()}` } : null,
    spotSource[0]?.duration ? { label: 'Typical length', value: spotSource[0].duration } : null,
    { label: 'Pickup', value: `Free ${cityName} pickup` }
  ].filter(Boolean).slice(0, 4);

  const faqs = generateCityFAQs({
    city: cityName,
    services: ['Airport Transfer', 'Sightseeing Tours', 'Corporate Transport', 'Wedding Cars'],
    tours: tours.slice(0, 5)
  });

  const choices = tours.map((t) => ({ label: t.name, note: t.duration }));

  return (
    <main className="bg-canvas" itemScope itemType="https://schema.org/CollectionPage">
      <SetStickyCta price={fromFare ? `From ₹${fromFare.toLocaleString('en-IN')}` : undefined} label={`${cityName} sightseeing`} whatsappText={cityWhatsappText} />

      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        {/* the photo band grows with its text, so a long intro never runs past the photograph; the card below overlaps it */}
        <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src={heroImage} alt={`${cityName} Sightseeing Tours`} fill priority quality={80} sizes="100vw" className="object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/sightseeing" className="hover:text-white">Sightseeing</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{cityName} Tours</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">Explore {cityName}</Eyebrow>
            <h1 className="mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {cityName} sightseeing, <span className="text-brand">done the unhurried way.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              {tours.length} curated {cityName} tour{tours.length === 1 ? '' : 's'} — a private AC car, a driver who
              knows every gate and every queue, and free pickup from your hotel, home or station.
            </p>
          </div>

        </Container>
        </div>
        <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
          <div>
            <SightseeingEnquiry
              subject={`${cityName} sightseeing`}
              heading={`Plan a ${cityName} day with a driver`}
              choiceLabel="Tour"
              choicePlaceholder="Which tour, or 'not sure yet'"
              choices={choices}
              choiceRequired={false}
              pickupHint={`${cityName} hotel, home or station`}
              trackingId="sightseeing_city_enquiry"
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Fuel, tolls, parking and driver included</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />Free {cityName} pickup</li>
          </ul>
        </Container>
      </header>

      {/* ---------------------------------------------------- quick answer */}
      <Section tight width="wide">
        <QuickAnswer
          question={`What are the top things to do in ${cityName}, and what does a day tour cost?`}
          answer={cityQuickAnswer}
          facts={cityQuickFacts}
          tone="light"
        />
      </Section>

      {/* ------------------------------------------------ comparison table */}
      <CityToursTable city={cityName} tours={tours} tone="light" />

      {/* ------------------------------------------------------- the tours */}
      <Section id="tours" eyebrow="Pick your day" title={`All ${cityName} tours`} lede={`${tours.length} curated sightseeing experience${tours.length === 1 ? '' : 's'} — every fare covers the car, fuel, driver, tolls and parking.`} width="wide" aria-labelledby="city-tours-heading" itemScope itemType="https://schema.org/ItemList">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => {
            const lowest = fareOf(tour);
            return (
              <li key={tour.id || tour.slug}>
                <Card as="article" interactive padding="none" className="h-full">
                  <Link href={`/sightseeing/${tour.slug}`} className="flex h-full flex-col focus-visible:outline-none">
                    <CardMedia ratio="16 / 9">
                      {tour.heroImage && <Image src={tour.heroImage} alt={tour.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />}
                    </CardMedia>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-bold leading-snug text-ink">{tour.name}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">{tour.shortDescription}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {tour.duration && <Badge><Clock className="h-3 w-3" aria-hidden="true" />{tour.duration}</Badge>}
                        {tour.category && <Badge tone="brand"><MapPin className="h-3 w-3" aria-hidden="true" />{tour.category}</Badge>}
                      </div>
                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
                        <div>
                          {typeof lowest === 'number' ? <Price amount={lowest} qualifier="from" /> : <span className="text-sm text-ink-muted">Fare on request</span>}
                          <span className="block text-xs text-ink-muted">for the complete tour</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">See the day<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                      </div>
                    </div>
                  </Link>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------------------------------------------------------- why us */}
      <Section tone="muted" eyebrow="The Triveni difference" title={`Why travellers book ${cityName} with Triveni Cabs™`} width="wide">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Users, 'Expert Local Guides', `Certified ${cityName} guides with deep cultural knowledge, arranged on request`],
            [Calendar, 'Flexible Booking', 'Confirm on WhatsApp or a call — instant confirmation, free date changes'],
            [Sparkles, 'Premium Experience', 'Clean AC cars, courteous chauffeurs and a pace you set yourself'],
            [Star, 'Highly Rated', `${VERIFIED.ratingValue}-star rating on our Google Business Profile, from ${VERIFIED.reviewCount} reviews`],
          ].map(([Icon, title, body]) => (
            <Card key={title} as="article" padding="lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      <FaqBlock faqs={faqs} eyebrow="Good to know" title={`${cityName} tours, answered`} lede={`Everything you need to know about sightseeing in ${cityName} — pricing, pickup, guides and timings.`} headingId="city-faq-heading" />

      {/* -------------------------------------------- cross-service links */}
      <CrossServiceLinks city={cityName} title={`Other Services Available in ${cityName}`} className="bg-canvas-2" />

      {/* ------------------------------------------------ nearby destinations */}
      {nearbyDestinations.length > 0 && (
        <Section eyebrow="Keep going" title="Explore Nearby Destinations" lede={`Cities within a day's drive of ${cityName}, each with its own cab page.`} width="wide">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {nearbyDestinations.slice(0, 6).map((dest) => (
              <li key={dest.slug || dest.name}>
                <Link href={dest.url || `/${dest.slug || String(dest.name || '').toLowerCase().replace(/\s+/g, '-')}`} className="group block focus-visible:outline-none">
                  <CardMedia ratio="4 / 3" className="rounded-2xl">
                    {dest.image && <Image src={dest.image} alt={dest.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />}
                  </CardMedia>
                  <p className="mt-2 font-display text-base font-bold text-ink">{dest.name}</p>
                  {dest.distance && <p className="text-xs text-ink-muted">{dest.distance} km from {cityName}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ------------------------------------------------ related guides */}
      {relatedContent && relatedContent.length > 0 && (
        <Section tone="muted" eyebrow="Keep reading" title="Travel guides & articles" lede={`Explore more about ${cityName}`} width="wide">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedContent.slice(0, 6).map((item) => (
              <li key={item.url}>
                <Card as="article" interactive padding="md" className="h-full">
                  <Link href={item.url} className="block focus-visible:outline-none">
                    <p className="font-display text-base font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-ink-secondary">{item.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">Read<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Ready to explore ${cityName}?`} lede={`Book your ${cityName} sightseeing tour today — one message, and your car, driver and itinerary are set.`} width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={cityWhatsappHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book Now via WhatsApp</Button>
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href="/sightseeing" variant="ghost" className="text-white hover:bg-white/10"><Compass className="h-4 w-4" aria-hidden="true" />All sightseeing cities</Button>
        </div>
      </Section>
    </main>
  );
}
