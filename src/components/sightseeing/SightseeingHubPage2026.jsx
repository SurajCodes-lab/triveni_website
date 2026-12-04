// src/components/sightseeing/SightseeingHubPage2026.jsx
//
// The /sightseeing hub. Phase 9 of the redesign. Replaces SightseeingMainClient
// (791 lines, 'use client', emerald foil on slate-950) behind the same props,
// so the route file changes one import.
//
// A server component on the design system (the enquiry form and the sticky-bar
// setter are the client islands they always were; the FAQ is <details>). Same
// H1, same lede, same headings, same two FAQ lists, same six destination
// cards, same tour cards with the same links and the same sedan starting
// fare. What changed in substance:
//
//   urgency     every tour card carried "{n} booked this month" and "{n}
//               viewing · last booked {x} ago", derived from a hash of the
//               slug (getUrgencySignals). The detail pages lost that layer in
//               Week 54; the hub had kept it. Gone.
//   claims      "4.9★ average rating from 5000+ tourists" read the verified
//               rating and count now; "Free cancellation · No card needed"
//               under the form is gone (neither is a published policy)
//   favourites  the heart button that saved to component state and nowhere
//               else is gone

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  MapPin, Clock, Sparkles, Star, Users, Calendar, ChevronRight, Heart, CheckCircle, Phone, Compass, Camera, ArrowRight,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import SocialProofStrip from '@/components/shared/SocialProofStrip';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { VERIFIED } from '@/lib/seo/business-rating';

const WA_TEXT = 'Hi, I want to book a sightseeing tour. Please share tour options and best rates.';
const WA_HREF = `https://wa.me/917668570551?text=${encodeURIComponent(WA_TEXT)}`;

const HUB_FAQS = [
  { question: 'What destinations do you cover?', answer: 'We offer tours across 20+ destinations including Delhi, Agra (Taj Mahal), Jaipur, Udaipur, Jodhpur, Varanasi, Mumbai, Goa, and more.', icon: MapPin },
  { question: 'Are tour guides included?', answer: 'Yes! Professional guides fluent in English, Hindi, French, Spanish, German & Chinese are included with every tour.', icon: Users },
  { question: 'Can I customize my tour?', answer: 'Absolutely! Choose your monuments, duration, meal preferences & special interests. We create your perfect itinerary.', icon: Sparkles },
  { question: 'What’s included in packages?', answer: 'AC transport, professional driver, tour guide, fuel, parking, tolls & complete itinerary planning. Entrance fees extra.', icon: CheckCircle },
  { question: 'How long are the tours?', answer: 'Flexible durations: Half-day (4-5 hrs), Full-day (8-10 hrs), or multi-day packages customized to your schedule.', icon: Clock },
  { question: 'What vehicles are available?', answer: 'Sedan (4 pax), SUV (6 pax), Tempo Traveller (12-16 pax). All AC, well-maintained with experienced drivers.', icon: MapPin },
  { question: 'How do I book a tour?', answer: 'Easy! WhatsApp us at +91-7668570551, call directly, or use our website. Instant confirmation guaranteed!', icon: Calendar },
  { question: 'Family-friendly tours?', answer: 'Yes! Flexible schedules, comfortable vehicles & child-friendly attractions. We customize pace for families.', icon: Heart },
];

const DESTINATIONS = [
  { name: 'Delhi', slug: 'delhi', desc: 'Capital Heritage', tagline: 'Red Fort • Qutub Minar • India Gate', tours: '8+ Tours', image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
  { name: 'Agra', slug: 'agra', desc: 'Wonder of the World', tagline: 'Taj Mahal • Agra Fort • Fatehpur Sikri', tours: '6+ Tours', image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
  { name: 'Jaipur', slug: 'jaipur', desc: 'The Pink City', tagline: 'Amber Fort • Hawa Mahal • City Palace', tours: '7+ Tours', image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
  { name: 'Udaipur', slug: 'udaipur', desc: 'City of Lakes', tagline: 'Lake Palace • City Palace • Pichola', tours: '5+ Tours', image: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg' },
  { name: 'Varanasi', slug: 'varanasi', desc: 'Spiritual Capital', tagline: 'Ghats • Temples • Ganga Aarti', tours: '4+ Tours', image: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg' },
  { name: 'Jodhpur', slug: 'jodhpur', desc: 'The Blue City', tagline: 'Mehrangarh • Jaswant Thada • Blue Streets', tours: '4+ Tours', image: '/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg' },
];

const fareOf = (t) => {
  const f = [t.price?.sedan, t.price?.suv, t.price?.tempoTraveller, t.price?.carRental].filter(Boolean);
  return f.length ? Math.min(...f) : null;
};

function TourCard({ tour, featured = false }) {
  // a record with a zero sedan price (one tour has one) falls back to its lowest positive fare, never shows ₹0
  const sedan = typeof tour.price?.sedan === 'number' && tour.price.sedan > 0 ? tour.price.sedan : null;
  const fare = sedan ?? fareOf(tour);
  return (
    <li>
      <Card as="article" interactive padding="none" className="h-full" itemScope itemType="https://schema.org/TouristTrip">
        <Link href={`/sightseeing/${tour.slug}`} itemProp="url" className="flex h-full flex-col focus-visible:outline-none">
          <CardMedia ratio="16 / 9">
            {tour.heroImage && <Image src={tour.heroImage} alt={tour.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />}
            {featured && <Badge tone="brand" className="absolute left-3 top-3"><Star className="h-3 w-3" fill="currentColor" aria-hidden="true" />Featured</Badge>}
          </CardMedia>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-lg font-bold leading-snug text-ink" itemProp="name">{tour.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">{tour.shortDescription}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tour.duration && <Badge><Clock className="h-3 w-3" aria-hidden="true" />{tour.duration}</Badge>}
              {tour.category && <Badge tone="brand"><MapPin className="h-3 w-3" aria-hidden="true" />{tour.category}</Badge>}
            </div>
            <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
              <div>
                {typeof fare === 'number' ? <Price amount={fare} /> : <span className="text-sm text-ink-muted">Fare on request</span>}
                <span className="block text-xs text-ink-muted">{sedan ? 'Starting price (Sedan)' : 'Starting price'}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">View Tour<ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
            </div>
          </div>
        </Link>
      </Card>
    </li>
  );
}

export default function SightseeingHubPage2026({ data, faqData = [] }) {
  const allTours = data.allTours || [];
  const featuredTours = data.featuredTours || [];
  // the lowest SEDAN fare: the figure every tour card already shows, so the hero introduces no new number
  const fares = allTours.map((t) => t.price?.sedan).filter((n) => typeof n === 'number' && n > 0);
  const fromFare = fares.length ? Math.min(...fares) : null;

  return (
    <main className="bg-canvas text-ink" itemScope itemType="https://schema.org/CollectionPage">
      <SetStickyCta label="Sightseeing Tours" whatsappText={WA_TEXT} />

      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Image src="/images/sightseeing/Sightseeingpage_hero_section_image.jpg" alt="Discover India's Hidden Treasures - Sightseeing Tours" fill priority fetchPriority="high" quality={80} sizes="100vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
          </div>
          <Container width="wide" className="pt-6 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li className="text-white" aria-current="page">Sightseeing Tours</li>
              </ol>
            </nav>
            <div className="mt-5 max-w-3xl text-white">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand"><Camera className="h-3.5 w-3.5" aria-hidden="true" />{allTours.length}+ curated tours · 20+ destinations</p>
              <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
                Sightseeing tours <span className="text-brand">across North India.</span>
              </h1>
              <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
                Expertly curated sightseeing tours across India’s most breathtaking destinations —
                a private AC car, a driver who knows every gate, and free hotel pickup on every tour.
              </p>
            </div>
          </Container>
        </div>

        <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
              {typeof fromFare === 'number' && <p className="font-display text-2xl font-bold tabular-nums text-ink md:text-3xl">Day tours from ₹{fromFare.toLocaleString('en-IN')}</p>}
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-secondary">
                <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount.toLocaleString('en-IN')} reviews</li>
                <li className="inline-flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-brand-strong" aria-hidden="true" />Car, fuel, driver, tolls and parking in the fare</li>
                <li className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-strong" aria-hidden="true" />Free hotel pickup</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button href={WA_HREF} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book via WhatsApp</Button>
                <Button href="tel:+917668570551" variant="secondary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</Button>
                <Button href="#tours" variant="ghost">Explore tours<ChevronRight className="h-4 w-4" aria-hidden="true" /></Button>
              </div>
            </div>
            <div className="rounded-panel border border-line bg-canvas p-2 shadow-[var(--elev-3)]">
              <div className="px-3 pt-3 text-center">
                <h2 className="font-display text-lg font-bold text-ink">Get Tour Quote in 2 Min</h2>
                <p className="mt-0.5 text-xs text-ink-muted">No spam · Reply on WhatsApp in ~2 minutes</p>
              </div>
              <QuickEnquiryForm pageType="sightseeing" />
            </div>
          </div>
        </Container>
      </header>

      <SocialProofStrip theme="light" />

      {/* ---------------------------------------------------------- rating */}
      <Section tone="muted" tight width="wide" aria-labelledby="quote-cta-heading">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow>Our rating</Eyebrow>
            <h2 id="quote-cta-heading" className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">Rated {VERIFIED.ratingValue} on {VERIFIED.source}</h2>
          </div>
          <Card padding="lg">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-bold text-ink">{VERIFIED.ratingValue}</span>
              <div>
                <div className="flex gap-0.5" aria-hidden="true">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-brand-strong" fill="currentColor" />)}</div>
                <p className="mt-1 text-sm text-ink-secondary">{VERIFIED.reviewCount.toLocaleString('en-IN')} reviews</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">That is our rating across every journey we run, not a score for sightseeing alone. The reviews themselves are on our Google listing, where you can see who wrote them.</p>
          </Card>
        </div>
      </Section>

      {/* --------------------------------------------------------- featured */}
      {featuredTours.length > 0 && (
        <Section id="tours" width="wide" eyebrow="Traveller favourites" title="Featured tours" lede="Our most popular and highly-rated sightseeing experiences" aria-labelledby="featured-tours-heading">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map((tour) => <TourCard key={tour.id} tour={tour} featured />)}
          </ul>
        </Section>
      )}

      {/* -------------------------------------------------------- all tours */}
      <Section tone="muted" width="wide" eyebrow="The full collection" title="All sightseeing tours" lede={`${allTours.length} ${allTours.length === 1 ? 'tour' : 'tours'} available — every fare covers the car, fuel, driver, tolls and parking`} aria-labelledby="all-tours-heading" itemScope itemType="https://schema.org/ItemList">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {allTours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
        </ul>
      </Section>

      {/* ----------------------------------------------------------- why us */}
      <Section width="wide" eyebrow="The Triveni difference" title="Why choose our tours?">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Users, 'Expert Guides', 'Certified local guides with deep cultural knowledge'],
            [Calendar, 'Flexible Booking', 'Easy online booking with instant confirmation'],
            [Sparkles, 'Premium Experience', 'Comfortable transport and personalized service'],
            [Star, 'Highly Rated', `${VERIFIED.ratingValue}★ on ${VERIFIED.source} from ${VERIFIED.reviewCount.toLocaleString('en-IN')} reviews`],
          ].map(([Icon, title, body]) => (
            <li key={title}>
              <Card padding="lg" className="h-full">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* --------------------------------------------------------- FAQ cards */}
      <Section tone="muted" width="wide" id="faq" eyebrow="Got questions?" title="Frequently asked, answered" lede="Everything you need to know about our sightseeing tours">
        <ul className="grid gap-4 md:grid-cols-2">
          {HUB_FAQS.map((faq) => (
            <li key={faq.question}>
              <Card padding="lg" className="h-full">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><faq.icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-base font-bold text-ink sm:text-lg">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{faq.answer}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ----------------------------------------------------------- mid CTA */}
      <Section tone="ink" tight width="wide">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">Still have questions?</h3>
            <p className="mt-1 text-slate-300">Our travel experts are available 24/7 to help you plan the perfect tour</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button href="tel:+917668570551" variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call Now</Button>
            <Button href={WA_HREF} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Us</Button>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------ destinations */}
      <Section width="wide" eyebrow="Explore India" title="Popular destinations" lede="Discover India’s most iconic cities with our expert-guided tours">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((city) => (
            <li key={city.slug}>
              <Card as="article" interactive padding="none" className="h-full">
                <Link href={`/sightseeing/${city.slug}`} className="flex h-full flex-col focus-visible:outline-none">
                  <CardMedia ratio="16 / 10">
                    {city.image && <Image src={city.image} alt={`${city.name} Tours`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />}
                    <Badge tone="brand" className="absolute right-3 top-3">{city.tours}</Badge>
                  </CardMedia>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{city.desc}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-ink">{city.name}</h3>
                    <p className="mt-1 text-sm text-ink-secondary">{city.tagline}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-ink">Explore Tours<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </div>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------- FAQ (server data) */}
      {faqData && faqData.length > 0 && (
        <Section tone="muted" width="wide" eyebrow="Before you book" title="More questions, more answers" lede="Everything you need to know about our sightseeing tours">
          <div className="grid items-start gap-3 md:grid-cols-2">
            {faqData.map((faq, index) => (
              <details key={faq.question} className="rounded-2xl border border-line bg-canvas p-5" open={index === 0}>
                <summary className="cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden">{faq.question}</summary>
                <p className="faq-answer mt-3 text-[15px] leading-relaxed text-ink-secondary">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" width="wide" title="Ready to start your adventure?" lede="Book your perfect sightseeing tour today and create memories that last a lifetime">
        <div className="flex flex-wrap gap-3">
          <Button href={WA_HREF} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book Now via WhatsApp</Button>
          <Button href="tel:+917668570551" variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</Button>
          <Button href="#tours" variant="ghost" className="text-white hover:bg-white/10"><Compass className="h-4 w-4" aria-hidden="true" />Browse the tours</Button>
        </div>
      </Section>
    </main>
  );
}
