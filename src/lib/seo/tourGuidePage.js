// src/lib/seo/tourGuidePage.js
//
// Server-side factory for the guide-hire family. Each exported function returns
// { generateMetadata, default } for one page, so a route file is six lines and
// the composition lives here once rather than 98 times.
//
// Three page types:
//   cityGuidePage('jaipur')                   -> /jaipur-tour-guide
//   cityLanguagePage('spanish', 'udaipur')    -> /spanish-speaking-tour-guide-udaipur
//   monumentGuidePage('taj-mahal')            -> /taj-mahal-guide
//
// SCHEMA
// ------
// Every page emits a Service node with a real Offer carrying the published
// rupee price, a BreadcrumbList, and a FAQPage built from the questions the page
// actually renders. The city and city-and-language pages also emit a
// TouristAttraction node per monument with its genuine coordinates, which is the
// one thing on these pages that search engines can tie to a physical place.
//
// Nothing here emits an aggregateRating. The only rating this business can
// publish is the verified 4.9 from 354 Google reviews, it belongs on the
// organisation node where it already sits, and attaching it to a guide-hire
// service would be claiming 354 reviews of the guides.

import { BASE_URL, COMPANY_INFO } from '@/lib/seo/constants';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import {
  GUIDE_CITIES, GUIDE_CITY_ORDER, getCity, cityMonuments, allCities,
  GUIDE_LANGUAGES, getLanguage, allLanguages, languagesByRate, LICENCE_BASIS,
  getCityLanguageNote,
  getMonumentGuide, allMonumentGuides,
  guideRates, guideDayRate, guideHalfDayRate, VEHICLE_LABELS,
  HALF_DAY_FACTOR,
  cityLanguageSlug,
} from '@/utilis/tourGuide';
import { routeExists } from '@/lib/seo/route-exists';
import { getGuidePageSpec } from '@/utilis/tourGuide/staticPages';
import { getGuideTour, GUIDE_TOURS, GUIDE_TOUR_SLUGS } from '@/utilis/tourGuide/tours';
import CityGuideView from '@/components/tourguide/CityGuideView';
import CityLanguageView from '@/components/tourguide/CityLanguageView';
import MonumentGuideView from '@/components/tourguide/MonumentGuideView';
import GuideArticleView from '@/components/tourguide/GuideArticleView';
import GuideTourView from '@/components/tourguide/GuideTourView';

const PHONE = COMPANY_INFO.phone.primary;
const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/* ------------------------------------------------------------------ *
 * Shared schema pieces
 * ------------------------------------------------------------------ */

function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${BASE_URL}${c.href}` } : {}),
    })),
  };
}

function faqSchema(faqs) {
  if (!faqs?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        // Markdown links are a display convenience; the schema takes plain text.
        text: String(f.answer).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1'),
      },
    })),
  };
}

/**
 * The Service node. `offers` carries two real prices — the half-day and full-day
 * guide fee — because an Offer without a price is a weaker claim than no Offer.
 */
function serviceSchema({ url, name, description, areaName, areaLat, areaLng, half, full, languageNames }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}${url}#service`,
    name,
    description,
    serviceType: 'Licensed tour guide hire',
    provider: {
      '@type': 'LocalBusiness',
      name: COMPANY_INFO.trademark.brandMarked,
      telephone: PHONE,
      url: BASE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY_INFO.address.streetAddress,
        addressLocality: COMPANY_INFO.address.addressLocality,
        addressRegion: COMPANY_INFO.address.addressRegion,
        postalCode: COMPANY_INFO.address.postalCode,
        addressCountry: COMPANY_INFO.address.addressCountry,
      },
    },
    areaServed: {
      '@type': 'City',
      name: areaName,
      ...(areaLat
        ? { geo: { '@type': 'GeoCoordinates', latitude: areaLat, longitude: areaLng } }
        : {}),
    },
    ...(languageNames?.length ? { availableLanguage: languageNames } : {}),
    offers: [
      {
        '@type': 'Offer',
        name: 'Half day (4 hours) with a licensed guide',
        price: String(half),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${BASE_URL}${url}`,
      },
      {
        '@type': 'Offer',
        name: 'Full day (8 hours) with a licensed guide',
        price: String(full),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${BASE_URL}${url}`,
      },
    ],
  };
}

function attractionSchema(monuments, cityName) {
  return monuments
    .filter((m) => m.lat && m.lng)
    .map((m) => ({
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: m.name,
      ...(m.unesco ? { additionalType: 'https://schema.org/LandmarksOrHistoricalBuildings' } : {}),
      address: { '@type': 'PostalAddress', addressLocality: cityName, addressCountry: 'IN' },
      geo: { '@type': 'GeoCoordinates', latitude: m.lat, longitude: m.lng },
      ...(m.entry
        ? {
            isAccessibleForFree: /free/i.test(m.entry.indian || ''),
            publicAccess: true,
          }
        : {}),
      ...(m.open && m.close && m.open !== '24 hours'
        ? { openingHours: `${m.open} - ${m.close}` }
        : {}),
      ...(m.guide ? { sameAs: `${BASE_URL}${m.guide}` } : {}),
    }));
}

function speakableSchema(url, name) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `${BASE_URL}${url}`,
    name,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.direct-answer', '.key-stats', '.faq-answer'],
    },
  };
}

function metaBase({ url, title, description, image }) {
  const updatedOn = getContentUpdatedOn(url);
  return {
    title: tightenTitle(title),
    description: tightenDescription(description),
    alternates: { canonical: `${BASE_URL}${url}` },
    openGraph: {
      title: tightenTitle(title),
      description: tightenDescription(description),
      url: `${BASE_URL}${url}`,
      type: 'website',
      siteName: COMPANY_INFO.name,
      images: image ? [{ url: `${BASE_URL}${image}`, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: tightenTitle(title),
      description: tightenDescription(description),
      images: image ? [`${BASE_URL}${image}`] : undefined,
    },
    ...(updatedOn ? { other: { 'article:modified_time': updatedOn } } : {}),
  };
}

/** Drop any cross-link whose target the last build did not produce. */
const keep = (items) => items.filter((i) => routeExists(i.href));

/* ================================================================== *
 * City guide-hire page
 * ================================================================== */

export function cityGuidePage(cityKey) {
  const city = getCity(cityKey);
  if (!city) throw new Error(`cityGuidePage: unknown city "${cityKey}"`);

  const url = `/${city.slug}`;
  const monuments = cityMonuments(cityKey);
  const ticketed = monuments.filter((m) => m.entry);
  const half = guideHalfDayRate('english');
  const full = guideDayRate('english');

  const title = `Tour Guide in ${city.name} — ${rupees(full)}/day, ${rupees(half)} Half Day`;
  const description =
    `Hire a Ministry-of-Tourism licensed guide in ${city.name}: ${rupees(full)} for a full day, ` +
    `${rupees(half)} for a half day, in ten languages. Entry fees and opening hours for ` +
    `${city.monuments.length} monuments, a half-day and a full-day itinerary, and the licence card sent before you pay.`;

  // One row per language, carrying its two rates and the link to its own page
  // in this city, so the view never has to match a link back to a language.
  const languageRows = languagesByRate().map((l) => {
    const href = `/${cityLanguageSlug(l.key, cityKey)}`;
    return { ...l, href: routeExists(href) ? href : null };
  });

  const languageLinks = keep(
    languagesByRate().map((l) => ({
      href: `/${cityLanguageSlug(l.key, cityKey)}`,
      label: `${l.name}-speaking guide`,
      meta: rupees(guideDayRate(l.key)),
    }))
  );

  const otherCities = keep(
    allCities()
      .filter((c) => c.key !== cityKey)
      .map((c) => ({ href: `/${c.slug}`, label: `Tour guide in ${c.name}`, meta: c.state }))
  );

  const monumentPageLinks = keep(
    allMonumentGuides()
      .filter((m) => m.cityKey === cityKey)
      .map((m) => ({ href: `/${m.slug}`, label: `${m.name} — guide fee`, meta: m.verdict === 'yes' ? 'Worth it' : 'Maybe not' }))
  );

  const faqs = city.faqs;

  const schema = [
    speakableSchema(url, title),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: `${city.name} tour guide` },
    ]),
    serviceSchema({
      url,
      name: `Licensed tour guide hire in ${city.name}`,
      description,
      areaName: city.name,
      areaLat: city.lat,
      areaLng: city.lng,
      half,
      full,
      languageNames: allLanguages().map((l) => l.name),
    }),
    ...attractionSchema(monuments, city.name),
    faqSchema(faqs),
  ].filter(Boolean);

  async function generateMetadata() {
    return metaBase({ url, title, description, image: city.hero });
  }

  function Page() {
    return (
      <CityGuideView
        city={city}
        monuments={monuments}
        ticketed={ticketed}
        rates={guideRates('english')}
        vehicleLabels={VEHICLE_LABELS}
        licence={LICENCE_BASIS}
        languages={languageRows}
        languageLinks={languageLinks}
        monumentPageLinks={monumentPageLinks}
        otherCities={otherCities}
        cityLinks={keep(city.links)}
        faqs={faqs}
        url={url}
        schema={schema}
        halfDayFactor={HALF_DAY_FACTOR}
      />
    );
  }

  return { generateMetadata, default: Page };
}

/* ================================================================== *
 * City x language page
 * ================================================================== */

export function cityLanguagePage(langKey, cityKey) {
  const city = getCity(cityKey);
  const language = getLanguage(langKey);
  if (!city || !language) throw new Error(`cityLanguagePage: unknown ${langKey}/${cityKey}`);

  const slug = cityLanguageSlug(langKey, cityKey);
  const url = `/${slug}`;
  const note = getCityLanguageNote(cityKey, langKey);
  const monuments = cityMonuments(cityKey);
  const rates = guideRates(langKey);
  const half = rates.guideOnly.halfDay;
  const full = rates.guideOnly.fullDay;

  const title = `${language.name}-Speaking Tour Guide in ${city.name} — ${rupees(full)}/day`;
  const description =
    `A licensed ${language.name}-speaking guide in ${city.name} is ${rupees(full)} for a full day and ` +
    `${rupees(half)} for a half day. ${city.monuments.length} monuments with entry fees and hours, a half-day and ` +
    `full-day itinerary, and the Ministry-of-Tourism licence card sent on WhatsApp before you pay.`;

  // The other nine languages in this city, and this language in the other seven
  // cities. Together these are the two axes a reader actually navigates.
  const siblingLanguages = keep(
    languagesByRate()
      .filter((l) => l.key !== langKey)
      .map((l) => ({
        href: `/${cityLanguageSlug(l.key, cityKey)}`,
        label: `${l.name} in ${city.name}`,
        meta: rupees(guideDayRate(l.key)),
      }))
  );

  const siblingCities = keep(
    allCities()
      .filter((c) => c.key !== cityKey)
      .map((c) => ({
        href: `/${cityLanguageSlug(langKey, c.key)}`,
        label: `${language.name} in ${c.name}`,
        meta: c.state,
      }))
  );

  const faqs = [
    note.faq,
    ...city.faqs.slice(0, 3),
    {
      question: `How far ahead should I book a ${language.name}-speaking guide?`,
      answer:
        `${language.noticeNote} We confirm in writing with a photograph of the guide's Regional Level Guide licence card — ` +
        `the number, the issuing region and the languages they are examined in — before anything is paid. ` +
        `If we cannot field a ${language.name} speaker on your dates we say so rather than substituting an English-speaking guide on the morning.`,
    },
    {
      question: `What does a ${language.name}-speaking guide cost per day in ${city.name}?`,
      answer:
        `${rupees(full)} for a full day of eight hours and ${rupees(half)} for a half day of four. ` +
        `With a vehicle and driver on the published packages it is ${rupees(rates.fullDay.sedan)} for a sedan, ` +
        `${rupees(rates.fullDay.suv)} for an SUV and ${rupees(rates.fullDay.innova)} for an Innova Crysta on the full day. ` +
        `Monument entry tickets are paid at the gate and are listed on this page. The whole card is on [tour guide charges](/tour-guide-charges).`,
    },
  ];

  const schema = [
    speakableSchema(url, title),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: `${language.name}-speaking guides`, href: language.hubPath },
      { label: city.name },
    ]),
    serviceSchema({
      url,
      name: `${language.name}-speaking licensed tour guide in ${city.name}`,
      description,
      areaName: city.name,
      areaLat: city.lat,
      areaLng: city.lng,
      half,
      full,
      languageNames: [language.name],
    }),
    ...attractionSchema(monuments, city.name),
    faqSchema(faqs),
  ].filter(Boolean);

  async function generateMetadata() {
    return metaBase({ url, title, description, image: city.hero });
  }

  function Page() {
    return (
      <CityLanguageView
        city={city}
        language={language}
        note={note}
        monuments={monuments}
        rates={rates}
        vehicleLabels={VEHICLE_LABELS}
        licence={LICENCE_BASIS}
        siblingLanguages={siblingLanguages}
        siblingCities={siblingCities}
        cityLinks={keep(city.links)}
        languages={allLanguages()}
        faqs={faqs}
        url={url}
        schema={schema}
        cityGuideHref={routeExists(`/${city.slug}`) ? `/${city.slug}` : null}
        languageHubHref={routeExists(language.hubPath) ? language.hubPath : null}
      />
    );
  }

  return { generateMetadata, default: Page };
}

/* ================================================================== *
 * Monument guide page
 * ================================================================== */

export function monumentGuidePage(key) {
  const mon = getMonumentGuide(key);
  if (!mon) throw new Error(`monumentGuidePage: unknown monument "${key}"`);

  const city = getCity(mon.cityKey);
  const url = `/${mon.slug}`;
  const half = guideHalfDayRate('english');
  const full = guideDayRate('english');
  const f = mon.monumentFacts;

  const needs = mon.verdict === 'yes';
  // Kept inside the 58-character display budget for every one of the ten names —
  // "City Palace Jaipur" is the longest and lands exactly on it. The earlier
  // version ended "...and Whether You Need One" and was being cut mid-phrase to
  // "...and Whether You", which is worse than not saying it: the question is in
  // the H1 and the description instead, and the title carries the two figures a
  // search result cannot otherwise show.
  const title = `${mon.name} Guide Fee — ${rupees(half)} Half Day, ${rupees(full)} a Day`;
  const description =
    `A licensed guide at ${mon.name} is ${rupees(half)} for a half day and ${rupees(full)} for a full day. ` +
    `Entry is ${f.entry.indian} for Indian visitors and ${f.entry.foreign} for foreign visitors. ` +
    `${needs ? 'Worth it, and here is what the guide actually does.' : 'Honestly, not for this monument alone — here is why.'}`;

  const faqs = mon.faqs;

  const otherMonuments = keep(
    allMonumentGuides()
      .filter((m) => m.key !== key)
      .map((m) => ({
        href: `/${m.slug}`,
        label: `${m.name} guide fee`,
        meta: GUIDE_CITIES[m.cityKey]?.name,
      }))
  );

  const languageLinks = keep(
    languagesByRate().map((l) => ({
      href: `/${cityLanguageSlug(l.key, mon.cityKey)}`,
      label: `${l.name} guide in ${city.name}`,
      meta: rupees(guideDayRate(l.key)),
    }))
  );

  const schema = [
    speakableSchema(url, title),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: `${city.name} tour guide`, href: `/${city.slug}` },
      { label: `${mon.name} guide` },
    ]),
    serviceSchema({
      url,
      name: `Licensed guide at ${mon.name}`,
      description,
      areaName: city.name,
      areaLat: city.lat,
      areaLng: city.lng,
      half,
      full,
      languageNames: allLanguages().map((l) => l.name),
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: mon.name,
      description: mon.verdictLine,
      address: { '@type': 'PostalAddress', addressLocality: city.name, addressCountry: 'IN' },
      geo: { '@type': 'GeoCoordinates', latitude: f.lat, longitude: f.lng },
      isAccessibleForFree: /free/i.test(f.entry.indian || ''),
      publicAccess: true,
      ...(f.open && f.close && f.open !== '24 hours' ? { openingHours: `${f.open} - ${f.close}` } : {}),
      ...(f.source ? { sameAs: `${BASE_URL}${f.source}` } : {}),
    },
    faqSchema(faqs),
  ].filter(Boolean);

  async function generateMetadata() {
    return metaBase({ url, title, description, image: mon.hero });
  }

  function Page() {
    return (
      <MonumentGuideView
        monument={mon}
        city={city}
        rates={guideRates('english')}
        vehicleLabels={VEHICLE_LABELS}
        licence={LICENCE_BASIS}
        faqs={faqs}
        otherMonuments={otherMonuments}
        languageLinks={languageLinks}
        cityLinks={keep(city.links)}
        cityGuideHref={routeExists(`/${city.slug}`) ? `/${city.slug}` : null}
        url={url}
        schema={schema}
      />
    );
  }

  return { generateMetadata, default: Page };
}

/* ================================================================== *
 * The six commercial and trust pages
 * ================================================================== */

export function guideArticlePage(slug) {
  const spec = getGuidePageSpec(slug);
  if (!spec) throw new Error(`guideArticlePage: unknown slug "${slug}"`);

  const url = spec.path;
  const rates = guideRates('english');

  // The hero lead is the page's own answer, so it doubles as the description —
  // trimmed to the snippet budget rather than written twice and allowed to drift.
  const description = spec.lead;
  const title = `${spec.title} ${spec.titleAccent || ''}`.replace(/\s+/g, ' ').trim();

  const schema = [
    speakableSchema(url, title),
    breadcrumbSchema(spec.breadcrumb),
    serviceSchema({
      url,
      name: title,
      description,
      areaName: 'North India',
      half: rates.guideOnly.halfDay,
      full: rates.guideOnly.fullDay,
      languageNames: allLanguages().map((l) => l.name),
    }),
    faqSchema(spec.faqs),
  ].filter(Boolean);

  // The how-to page earns a HowTo node, because its steps are genuinely
  // sequential instructions rather than a list of features.
  if (spec.sections[0]?.blocks?.[0]?.kind === 'steps') {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: title,
      description,
      step: spec.sections[0].blocks[0].steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.title,
        text: s.body,
      })),
    });
  }

  async function generateMetadata() {
    return metaBase({ url, title, description, image: spec.hero });
  }

  function Page() {
    return (
      <GuideArticleView
        spec={{ ...spec, related: keep(spec.related || []) }}
        rates={rates}
        vehicleLabels={VEHICLE_LABELS}
        licence={LICENCE_BASIS}
        faqs={spec.faqs}
        schema={schema}
      />
    );
  }

  return { generateMetadata, default: Page };
}

/* ================================================================== *
 * The seven guided-tour pages under /tours-with-guide/
 * ================================================================== */

export function guideTourPage(slug) {
  const tour = getGuideTour(slug);
  if (!tour) throw new Error(`guideTourPage: unknown tour "${slug}"`);

  const city = getCity(tour.cityKey);
  const url = `/tours-with-guide/${slug}`;
  const rates = guideRates('english');
  const multi = tour.kind === 'multi';

  // Only the monuments this tour actually visits, with their photography and
  // their own fees — resolved from the city records rather than restated.
  const pool = GUIDE_CITY_ORDER.flatMap((k) => cityMonuments(k));
  const monuments = tour.monuments
    .map((name) => pool.find((m) => m.name === name))
    .filter(Boolean);

  // Single-day tours price from the rental package; multi-day from the published
  // Golden Triangle package. The Ranthambore itinerary prices from neither,
  // because two of its lines are the forest department's rather than ours.
  const priced = tour.noTotal
    ? null
    : multi
      ? {
          days: tour.pkg.days,
          guideTotal: tour.pkg.days * rates.guideOnly.fullDay,
          from: tour.pkg.price + tour.pkg.days * rates.guideOnly.fullDay,
        }
      : { from: rates.fullDay.sedan };

  const title = multi
    ? `${tour.name} — ${priced ? `from ${rupees(priced.from)}` : 'quoted in writing'}`
    : `${tour.name} — ${rupees(priced.from)} with Car and Driver`;

  const description = multi
    ? `${tour.duration} through ${tour.cities.join(', ')} with a Ministry-of-Tourism licensed guide` +
      `${priced ? `, from ${rupees(priced.from)} including the vehicle, driver and guide` : ', quoted in writing'}. ` +
      `${tour.monuments.length} monuments with entry fees and opening hours, a day-by-day plan, and the licence card sent before you pay.`
    : `${tour.name} — ${rupees(priced.from)} with a sedan, driver and English-speaking licensed guide on the published ` +
      `8 hr / 80 km package. ${tour.monuments.length} monuments with entry fees and hours, and a timed plan.`;

  const siblingTours = keep(
    GUIDE_TOUR_SLUGS.filter((s) => s !== slug).map((s) => ({
      href: `/tours-with-guide/${s}`,
      label: GUIDE_TOURS[s].name,
      meta: GUIDE_TOURS[s].duration,
    }))
  );

  const languageLinks = keep(
    languagesByRate().map((l) => ({
      href: `/${cityLanguageSlug(l.key, tour.cityKey)}`,
      label: `${l.name} guide in ${city.name}`,
      meta: rupees(guideDayRate(l.key)),
    }))
  );

  const faqs = tour.faqs;

  const schema = [
    speakableSchema(url, title),
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Tours with guide', href: '/tours-with-guide' },
      { label: tour.name },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      '@id': `${BASE_URL}${url}#trip`,
      name: tour.name,
      description,
      touristType: multi ? 'Multi-day guided circuit' : 'Guided day tour',
      itinerary: {
        '@type': 'ItemList',
        numberOfItems: monuments.length,
        itemListElement: monuments.map((m, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'TouristAttraction',
            name: m.name,
            geo: { '@type': 'GeoCoordinates', latitude: m.lat, longitude: m.lng },
          },
        })),
      },
      provider: {
        '@type': 'LocalBusiness',
        name: COMPANY_INFO.trademark.brandMarked,
        telephone: PHONE,
        url: BASE_URL,
      },
      ...(priced
        ? {
            offers: {
              '@type': 'Offer',
              price: String(priced.from),
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
              url: `${BASE_URL}${url}`,
              description: multi
                ? `${tour.pkg.label} vehicle package plus a licensed guide for ${priced.days} days`
                : 'Sedan, driver and English-speaking licensed guide on the 8 hr / 80 km package',
            },
          }
        : {}),
    },
    ...attractionSchema(monuments, multi ? tour.cities.join(', ') : city.name),
    faqSchema(faqs),
  ].filter(Boolean);

  async function generateMetadata() {
    return metaBase({ url, title, description, image: tour.hero });
  }

  function Page() {
    return (
      <GuideTourView
        tour={tour}
        city={city}
        monuments={monuments}
        rates={rates}
        vehicleLabels={VEHICLE_LABELS}
        licence={LICENCE_BASIS}
        faqs={faqs}
        priced={priced}
        siblingTours={siblingTours}
        languageLinks={languageLinks}
        cityLinks={keep(city.links)}
        url={url}
        schema={schema}
      />
    );
  }

  return { generateMetadata, default: Page };
}

export default { cityGuidePage, cityLanguagePage, monumentGuidePage, guideArticlePage, guideTourPage };
