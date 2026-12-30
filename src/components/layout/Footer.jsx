// Server component. The 'use client' directive was removed deliberately.
//
// WHY (Week 54)
// -------------
// This file was 463 lines and marked 'use client' for one reason: fourteen
// inline onClick handlers firing analytics events. No state, no effects, no
// browser APIs. It renders on every page, so all 463 lines and everything they
// render were going into the hydration payload of all 4,266 pages so that a
// link click could be counted.
//
// That is the same fault HomeRedesign.jsx was fixed for, and the comment at the
// top of that file records what it cost there: the hero image finished
// downloading in 37 ms and could not paint for another 1,155 ms because the
// browser was busy hydrating a tree that needed none of it.
//
// Measurement now goes through <TrackedLink>, the client island built for
// exactly this, and the footer renders on the server.
//
// WHAT ELSE CHANGED
// -----------------
// * Flat instead of gradient. Nine bg-gradient-to-* and two 384px blurred
//   decorative orbs were doing work the eye does not notice at the bottom of a
//   page, and the blur orbs in particular are expensive to composite.
//
// * Height. Every link was a 48px row with its own icon: `py-3 px-3
//   min-h-[48px]` across roughly fifty of them, so two columns of links alone
//   stood over 1,100px tall. Links are chips now — still a 44px tap target on
//   touch, which is what the guideline is actually for, but laid out in rows
//   rather than one per line.
//
// * Seven blocks became four. Quick Links largely duplicated Our Services
//   (both listed /services, /tour-package, /chardham-yatra); Vehicles and
//   Event Cities were sub-sections buried inside the services column where
//   nobody would look for them.
//
// WHAT WAS DELIBERATELY KEPT
// --------------------------
// * The exact-match route anchors ("Delhi to Dehradun Taxi" rather than "Delhi
//   to Dehradun"). The original comment says the "Cab"/"Taxi" word is there for
//   booking queries stuck at position 8-25 and must not be trimmed. It is not
//   trimmed.
//
// * The Week 49 orphan-rescue links — Urbania vs Tempo Traveller, Bachelor trip
//   North India, Rajasthan trip cost, New Year road trips, Durga Puja
//   transport, Maha Shivratri cabs. An audit found these had no inbound
//   internal link anywhere on the site, which is what "discovered, currently
//   not indexed" looks like. Dropping them from the footer would orphan them
//   again, so they are still here.
//
// * canonical(), which resolves hrefs through the Week 43 redirect map. A stale
//   href in a footer aims the whole site's internal linking at a redirect.
//
// WHERE THE LINKS POINT, AND WHY
// ------------------------------
// The 18 October Search Console export measured click rate by page family:
// corporate 4.60%, wedding 4.05%, tempo traveller 1.91%, sightseeing 1.86%,
// near-city lists 1.71%, toll guides 1.51% — against distance pages at 0.15%
// on 2.79 million impressions. The footer leads with the families that convert
// and points at no distance page, which is the same rule HomeRedesign follows.

import React from "react";
import { VERIFIED } from '@/lib/seo/business-rating';
import Link from '@/components/ui/CanonicalLink';
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "@/components/ui/icons";
import { blurDataURL } from "@/utilis/imageUtils";
import TrackedLink from "@/components/ui/TrackedLink";
import { bookingCanonicalRedirects } from '@/lib/seo/booking-canonical-redirects.mjs';
import { COMPANY_INFO } from '@/lib/seo/constants';

// Module scope, not component scope: the link arrays are initialised inside the
// component body, and a helper declared after them fails at prerender with
// "Cannot access 't' before initialization".
const CANONICAL = new Map(bookingCanonicalRedirects.map((r) => [r.source, r.destination]));
const canonical = (href) => CANONICAL.get(href) || href;

/* ── link data ─────────────────────────────────────────────────────────────
   Ordered by measured click rate, best first, within each group. */

const BOOK = [
  { name: "Outstation cabs", href: "/outstation-cabs" },
  { name: "One-way cab", href: "/one-way-cab" },
  { name: "Round trip", href: "/round-trip-cab" },
  { name: "Airport transfer", href: "/airport-service" },
  { name: "Local taxi", href: "/local-taxi" },
  { name: "Tempo traveller", href: "/tempo-traveller" },
  { name: "Bus hire", href: "/bus-routes" },
  { name: "Wedding cars", href: "/wedding" },
  { name: "Corporate transport", href: "/corporate-transportation-service" },
  { name: "Sightseeing tours", href: "/sightseeing" },
  { name: "Religious tours", href: "/religious-tours" },
  { name: "Char Dham Yatra", href: "/chardham-yatra" },
  { name: "Rent a car with driver", href: "/rent-a-car" },
  { name: "Private driver hire", href: "/private-driver-hire-india" },
  { name: "Tour packages", href: "/tour-package" },
];

const ROUTES = [
  { name: "Delhi to Agra Taxi", href: canonical("/delhi-to-agra") },
  { name: "Delhi to Jaipur Taxi", href: canonical("/delhi-to-jaipur") },
  { name: "Jaipur to Agra Taxi", href: canonical("/jaipur-to-agra") },
  { name: "Delhi to Chandigarh Cab", href: canonical("/delhi-to-chandigarh") },
  { name: "Delhi to Haridwar Cab", href: canonical("/one-way-cab/delhi-to-haridwar") },
  { name: "Delhi to Shimla Taxi", href: canonical("/delhi-to-shimla") },
  { name: "Delhi to Manali Cab", href: canonical("/one-way-cab/delhi-to-manali") },
  { name: "Chandigarh to Shimla Taxi", href: canonical("/chandigarh-to-shimla") },
  { name: "Chandigarh to Manali Cab", href: canonical("/chandigarh-to-manali") },
  { name: "Delhi to Amritsar Taxi", href: canonical("/delhi-to-amritsar") },
  // The "Cab"/"Taxi" word on every entry here is intentional — exact-match anchors for
  // booking queries stuck at position 8-25. Do not trim to match the style
  // of the entries above.
  { name: "Delhi to Dehradun Taxi", href: canonical("/one-way-cab/delhi-to-dehradun") },
  { name: "Chandigarh to Amritsar Cab", href: canonical("/chandigarh-to-amritsar") },
  { name: "Mussoorie to Delhi Cab", href: canonical("/mussoorie-to-delhi") },
  { name: "Chandigarh to Kasauli Cab", href: canonical("/chandigarh-to-kasauli") },
  { name: "Delhi to Kasol Cab", href: "/round-trip/delhi-to-kasol" },
];

// Anchor text, not just the link. Measured across the rendered site: about 95%
// of the ~4,600 internal links to each city page used the bare city name, so
// the site was describing these pages as PLACES. They rank 2nd-3rd on a bare
// city name and 11th-40th on "taxi service in <city>" - which is the search
// that converts, and the one the page's own h1 already targets.
//
// "<City> taxi" still contains the city name, so the place signal is kept and
// a service signal is added. Nothing is traded away. This list renders on every
// page, which makes it the highest-leverage anchor text on the site.
const CITIES = [
  "Ghaziabad", "Delhi", "Noida", "Gurgaon", "Faridabad", "Agra", "Jaipur",
  "Chandigarh", "Shimla", "Manali", "Amritsar", "Haridwar", "Rishikesh",
  "Dehradun", "Udaipur", "Varanasi", "Lucknow", "Ahmedabad",
].map((c) => ({ name: `${c} taxi`, href: `/${c.toLowerCase()}` }));

const NCR_AREAS = [
  { name: "Sahibabad taxi", href: "/local-taxi/sahibabad" },
  { name: "Indirapuram taxi", href: "/local-taxi/indirapuram" },
  { name: "Vaishali taxi", href: "/local-taxi/vaishali" },
  { name: "Kaushambi taxi", href: "/local-taxi/kaushambi" },
  { name: "Vasundhara taxi", href: "/local-taxi/vasundhara" },
  { name: "Ghaziabad local taxi", href: "/local-taxi/ghaziabad" },
  { name: "Ghaziabad outstation cabs", href: "/outstation-cabs/ghaziabad" },
  { name: "Ghaziabad taxi fare", href: "/taxi-fare/ghaziabad" },
  { name: "Tempo Traveller Ghaziabad", href: "/tempo-traveller/ghaziabad" },
  { name: "Tempo Traveller Indirapuram", href: "/tempo-traveller/indirapuram" },
  { name: "Tempo Traveller Noida", href: "/tempo-traveller/noida" },
  { name: "Greater Noida taxi", href: "/greater-noida" },
  { name: "Raj Nagar Extension taxi", href: "/local-taxi/raj-nagar-extension" },
  { name: "Crossings Republik taxi", href: "/local-taxi/crossings-republik" },
  { name: "Anand Vihar taxi", href: "/local-taxi/anand-vihar" },
  { name: "Preet Vihar taxi", href: "/local-taxi/preet-vihar" },
  { name: "Laxmi Nagar taxi", href: "/local-taxi/laxmi-nagar" },
  { name: "Mayur Vihar taxi", href: "/local-taxi/mayur-vihar" },
  { name: "Greater Noida West taxi", href: "/local-taxi/greater-noida-west" },
  { name: "Modinagar taxi", href: "/local-taxi/modinagar" },
  { name: "Muradnagar taxi", href: "/local-taxi/muradnagar" },
  { name: "Hapur taxi", href: "/local-taxi/hapur" },
  { name: "Meerut taxi", href: "/local-taxi/meerut" },
];

const PLAN = [
  { name: "Fare calculator", href: "/fare-calculator" },
  { name: "Rate card", href: "/pricing" },
  { name: "Our vehicles", href: "/vehicles" },
  { name: "Sedan", href: "/vehicles/sedan" },
  { name: "SUV", href: "/vehicles/suv" },
  { name: "Tempo traveller sizes", href: "/vehicles/tempo-traveller" },
  { name: "Bus sizes", href: "/vehicles/bus" },
  { name: "Sedan vs SUV", href: "/sedan-vs-suv" },
  { name: "Tempo vs bus", href: "/tempo-vs-bus" },
  // Week 49 orphan rescue — these had no inbound internal link anywhere.
  { name: "Urbania vs Tempo Traveller", href: "/force-urbania-vs-tempo-traveller" },
  { name: "Rajasthan trip cost", href: "/rajasthan-trip-cost-budget" },
  { name: "Bachelor trip, North India", href: "/bachelor-trip-north-india" },
  { name: "New Year road trips", href: "/new-year-road-trip-packages" },
  { name: "Durga Puja transport", href: "/durga-puja-travel-transport" },
  { name: "Maha Shivratri cabs", href: "/maha-shivratri-pilgrimage-cab" },
  { name: "Long weekend calendar", href: "/long-weekend-calendar-2026" },
  { name: "Blog", href: "/blog" },
];

const TOURS = [
  { name: "Delhi city tour", href: "/sightseeing/delhi-full-day-city-tour" },
  { name: "Jaipur full day", href: "/sightseeing/jaipur-full-day-city-tour" },
  { name: "Agra Taj Mahal", href: "/sightseeing/agra-full-day-city-tour" },
  { name: "Golden Triangle", href: "/sightseeing/golden-triangle-tour-3-days" },
  { name: "Shimla Kufri", href: "/sightseeing/shimla-kufri-tour" },
  { name: "Manali Solang", href: "/sightseeing/manali-solang-valley-tour" },
  { name: "Golden Temple, Amritsar", href: "/sightseeing/amritsar-golden-temple-wagah-border-tour" },
  { name: "Haridwar & Rishikesh", href: "/sightseeing/haridwar-rishikesh-same-day" },
];

const EVENT_CITIES = [
  "Delhi", "Jaipur", "Chandigarh", "Agra", "Dehradun",
].map((c) => ({ name: c, href: `/event-transportation-service/city/${c.toLowerCase()}` }));

const COMPANY = [
  { name: "About us", href: "/about" },
  { name: "Trust and credentials", href: "/trust" },
  { name: "Contact", href: "/contact" },
  { name: "Reviews", href: "/reviews" },
  { name: "FAQ", href: "/faq" },
];

const LEGAL = [
  { name: "Privacy policy", href: "/privacy-policy" },
  { name: "Refund & cancellation", href: "/cancellation-and-refund-policy" },
  { name: "Terms of service", href: "/terms-and-conditions" },
];

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/trivenicabs", Icon: Facebook, key: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/cabstriveni", Icon: Instagram, key: "instagram" },
  { name: "Twitter", href: "https://twitter.com/trivenicabs", Icon: Twitter, key: "twitter" },
];

/* ── presentation ──────────────────────────────────────────────────────────
   One chip style, one heading style. The old file had three link styles and
   two heading styles, which is why nothing lined up. */

const CHIP =
  "inline-flex min-h-[44px] items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 " +
  "text-[13px] leading-none text-slate-300 transition-colors hover:border-amber-400/40 hover:bg-white/[0.08] " +
  "hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-amber-400 sm:min-h-0 sm:py-1.5";

function Group({ title, links, children }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand">{title}</h3>
      {links && (
        <ul className="flex flex-wrap gap-1.5">
          {links.map((l) => (
            <li key={l.href}>
              <TrackedLink as={Link} href={l.href} className={CHIP} track="navigation" args={[l.name, l.href, 'footer']}>
                {l.name}
              </TrackedLink>
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}

const Footer = ({ seasonLinks: seasonLinksProp = null }) => {
  // Resolved by date in the root layout — see src/utilis/seasonalFooter.js. The
  // list used to be written in this file and was still pointing at August in
  // October. The fallback is evergreen on purpose: if the prop ever goes
  // missing the block must not silently advertise a season that has passed.
  const seasonLinks =
    seasonLinksProp && seasonLinksProp.length
      ? seasonLinksProp
      : [
          { name: "Wedding cars", href: "/wedding" },
          { name: "Monthly car rental", href: "/monthly-car-rental" },
          { name: "Corporate travel", href: "/corporate-transportation-service" },
          { name: "Fare calculator", href: "/fare-calculator" },
        ];

  return (
    <footer className="border-t border-white/10 bg-canvas-ink text-slate-300" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <Group title="Book a cab" links={BOOK} />
          <Group title="Popular routes" links={ROUTES} />

          <div className="min-w-0 space-y-7">
            <Group title="Plan your trip" links={PLAN} />
            <Group title="Sightseeing" links={TOURS} />
          </div>

          <div className="min-w-0 space-y-7">
            <Group title="Cities we serve" links={CITIES} />
            <Group title="NCR & Ghaziabad pickup areas" links={NCR_AREAS} />
            <Group title="This season" links={seasonLinks} />
            <Group title="Event transport" links={EVENT_CITIES} />
          </div>
        </div>

        {/* Contact and company. A horizontal band rather than a fifth column —
            a phone number is the most-wanted thing in a footer and should not
            be at the bottom of the narrowest column. */}
        <div className="mt-10 grid gap-7 border-t border-white/10 pt-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10">
          <div>
            <Image
              src="/images/logo/logo2-tm.webp"
              alt="Triveni Cabs™"
              width={103}
              height={36}
              quality={100}
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="h-9 w-auto"
            />
            <p className="mt-3 max-w-xs text-sm leading-snug text-slate-400">
              Chauffeur-driven cabs across North India. Based in Ghaziabad, operating since 2015.
            </p>
            <div className="mt-4 flex items-center gap-2" role="group" aria-label="Social media links">
              {SOCIAL.map(({ name, href, Icon, key }) => (
                <TrackedLink
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  track="social"
                  args={[key, 'footer']}
                  aria-label={`${name} (opens in a new tab)`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-amber-400/40 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
              ))}
            </div>
          </div>

          <address className="not-italic">
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand">Talk to us</h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <TrackedLink
                href="tel:+917668570551"
                track="phone"
                args={['footer']}
                className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-brand"
                aria-label="Call +91 76685 70551"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                +91 76685 70551
              </TrackedLink>
              <TrackedLink
                href="mailto:cabstriveni@gmail.com"
                track="button"
                args={['email_contact', 'footer', 'mailto:cabstriveni@gmail.com']}
                className="inline-flex items-center gap-2.5 text-slate-300 hover:text-brand"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                cabstriveni@gmail.com
              </TrackedLink>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad, Ghaziabad, Uttar Pradesh 201007
              </p>
              <p className="pl-[26px] text-xs text-slate-500">
                Dispatch answers 24×7 ·{" "}
                <a
                  href="https://www.google.com/maps?cid=12208988950485332730"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand/90 underline underline-offset-2 hover:text-brand"
                >
                  View on Google Maps (4.9★ · {VERIFIED.reviewCount} reviews)
                </a>
              </p>
              <p className="pl-[26px] mt-1 text-xs text-slate-500">
                Travelled with us?{" "}
                <a
                  href={COMPANY_INFO.gbp.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand/90 underline underline-offset-2 hover:text-brand"
                >
                  Review us on Google
                </a>
              </p>
            </div>
          </address>

          <nav aria-label="Company links">
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand">Company</h3>
            <ul className="flex flex-wrap gap-1.5 md:flex-col md:gap-1">
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <TrackedLink as={Link} href={l.href} className={CHIP} track="navigation" args={[l.name, l.href, 'footer']}>
                    {l.name}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Triveni Cabs™. All rights reserved.</p>
            {/* Swap ™ for ® and "is a trademark of" for "is a registered
                trademark of" once the application is granted. */}
            <p>Triveni Cabs™ is a trademark of Triveni Cabs™. Made in India.</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal links">
            {LEGAL.map((l) => (
              <TrackedLink
                as={Link}
                key={l.href}
                href={l.href}
                className="hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                track="navigation"
                args={[l.name, l.href, 'footer']}
              >
                {l.name}
              </TrackedLink>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
