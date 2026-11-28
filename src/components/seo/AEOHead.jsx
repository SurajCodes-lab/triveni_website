/**
 * AEOHead — Server component for per-page AEO/GEO schema injection
 *
 * Drop this into any page.js to add Answer Engine Optimization schemas.
 * Generates page-specific Speakable + HowTo + LocalService schemas.
 *
 * Usage:
 *   <AEOHead pageType="route" data={{ url: '/one-way-cab/delhi-to-agra', title: '...', origin: 'Delhi', destination: 'Agra' }} />
 *   <AEOHead pageType="tour" data={{ url: '/sightseeing/agra', title: '...', city: 'Agra' }} />
 *   <AEOHead pageType="airport" data={{ url: '/airport-service/delhi', title: '...', city: 'Delhi' }} />
 *   <AEOHead pageType="cityHub" data={{ url: '/delhi', title: '...', city: 'Delhi' }} />
 *   <AEOHead pageType="wedding" data={{ url: '/wedding/agra', title: '...', city: 'Agra' }} />
 *   <AEOHead pageType="corporate" data={{ url: '/corporate/delhi', title: '...', city: 'Delhi' }} />
 *   <AEOHead pageType="event" data={{ url: '/event/slug', title: '...' }} />
 *   <AEOHead pageType="station" data={{ url: '/railway-station-taxi/agra-cantt', title: '...', city: 'Agra' }} />
 *   <AEOHead pageType="busStand" data={{ url: '/bus-stand-taxi/isbt-kashmere-gate', title: '...', city: 'Delhi' }} />
 */

import { BASE_URL, COMPANY_INFO, AGGREGATE_RATING } from '@/lib/seo/constants';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { rateFrom, rateFor } from '@/utilis/groupVehicleRates';

function buildSpeakableSchema(url, title, updatedOn) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    ...(updatedOn ? { dateModified: updatedOn } : {}),
    url: url?.startsWith('http') ? url : `${BASE_URL}${url}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: [
        '.direct-answer',
        // Week 56. Both of these are answer paragraphs the page templates
        // already render, and neither was listed — so 1,879 pages declared a
        // speakable section whose selectors matched no element on the page.
        // `speakable-answer` is the answer line in the SEO quick-answer card;
        // `speakable-lead` is the one-line answer under the heading on the
        // route, distance, toll and round-trip templates.
        '.speakable-answer',
        '.speakable-lead',
        '.faq-answer',
        '.key-info',
        '.key-stats',
        '[data-snippet-type]',
        '[data-citation-source]'
      ]
    }
  };
}

function buildHowToSchema(pageType, data) {
  const { origin, destination } = data;
  const isRoute = ['route', 'airport', 'station', 'busStand'].includes(pageType);
  const isTour = ['tour', 'event'].includes(pageType);

  const tripDesc = origin && destination
    ? `a taxi from ${origin} to ${destination}`
    : data.city
      ? `cab service in ${data.city}`
      : 'reliable cab service';

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Book ${isTour ? 'a Tour' : 'a Cab'} with Triveni Cabs${data.city ? ` in ${data.city}` : ''}`,
    description: `Step-by-step guide to book ${tripDesc} with Triveni Cabs™.`,
    totalTime: 'PT5M',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Choose Service', text: `Visit trivenicabs.in or call ${COMPANY_INFO.phone.display} to select your service.` },
      { '@type': 'HowToStep', position: 2, name: 'Select Vehicle', text: `Pick Sedan (₹11/km), SUV Ertiga (₹15/km) / Innova Crysta (₹18/km), or Tempo Traveller 12–26 seater (₹${rateFrom('deluxe', 12)}–${rateFor('deluxe', 26).range[1]}/km) based on group size.` },
      { '@type': 'HowToStep', position: 3, name: 'Share Trip Details', text: `Provide pickup${origin ? ` from ${origin}` : ''}, drop${destination ? ` to ${destination}` : ''}, date, time, and passengers.` },
      { '@type': 'HowToStep', position: 4, name: 'Get Quote', text: 'Receive transparent all-inclusive quote with no hidden charges.' },
      { '@type': 'HowToStep', position: 5, name: 'Confirm & Travel', text: `Confirm via WhatsApp or call. Driver arrives 15 min early. 24/7 support.` }
    ]
  };
}

function buildLocalServiceSchema(city, serviceType) {
  if (!city) return null;

  const serviceMap = {
    route: { name: `${city} Taxi Service`, type: 'TaxiService' },
    tour: { name: `${city} Sightseeing Tours`, type: 'TouristTrip' },
    airport: { name: `${city} Airport Transfer`, type: 'AirportTransfer' },
    cityHub: { name: `${city} Cab Service`, type: 'TaxiService' },
    wedding: { name: `${city} Wedding Car Rental`, type: 'WeddingCarRental' },
    corporate: { name: `${city} Corporate Transport`, type: 'CorporateTransport' },
    event: { name: `${city} Event Transportation`, type: 'EventTransportation' },
    station: { name: `${city} Railway Station Taxi`, type: 'TaxiService' },
    busStand: { name: `${city} Bus Stand Taxi`, type: 'TaxiService' },
    tempo: { name: `${city} Tempo Traveller`, type: 'TempoTravellerRental' },
  };

  const svc = serviceMap[serviceType] || serviceMap.route;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/${city.toLowerCase().replace(/\s+/g, '-')}/#${serviceType}service`,
    name: `${svc.name} — Triveni Cabs`,
    serviceType: svc.type,
    provider: {
      '@type': 'LocalBusiness',
      name: COMPANY_INFO.name,
      telephone: COMPANY_INFO.phone.primary
    },
    areaServed: {
      '@type': 'City',
      name: city,
      containedInPlace: { '@type': 'Country', name: 'India' }
    }
  };
}

export default function AEOHead({ pageType = 'route', data = {} }) {
  const schemas = [];

  // 1. Page-specific Speakable schema
  if (data.url) {
    schemas.push(buildSpeakableSchema(data.url, data.title || '', getContentUpdatedOn(data.url) || data.updatedOn));
  }

  // 2. HowTo schema for booking pages
  if (['route', 'tour', 'airport', 'cityHub', 'station', 'busStand', 'wedding', 'corporate', 'event', 'tempo'].includes(pageType)) {
    schemas.push(buildHowToSchema(pageType, data));
  }

  // 3. Local service schema for city pages
  if (data.city) {
    const localSchema = buildLocalServiceSchema(data.city, pageType);
    if (localSchema) schemas.push(localSchema);
  }

  // Week 49: the visible "last updated" line lives in the root layout
  // (PageUpdatedLine), so it reaches the templates that never render AEOHead;
  // the WebPage markup here carries the same date from the same record.
  if (schemas.length === 0) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
