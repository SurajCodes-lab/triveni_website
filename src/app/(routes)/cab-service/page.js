import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllCabServiceSlugs, getCabServiceCity, getStoredCabServiceFaqs } from '@/utilis/cabServiceCityData';
import HubDetailSections from '@/components/hubs/HubDetailSections';
import { PER_KM, rupees } from '@/utilis/pricing';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'cab-service';
const LABEL = "City Cab Services";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');


// Week 56. The fleet rates are the ones src/utilis/pricing.js holds; the
// service list and the per-city starting prices come from the city records.
// A city without a price contributes nothing rather than a guessed one.
const RATE_ROWS = [
  { vehicle: 'Sedan', seats: '4 + driver', perKm: `${rupees(PER_KM.sedan)}/km`, useFor: 'Couples, small families, airport runs with light luggage' },
  { vehicle: 'Ertiga or SUV', seats: '6 + driver', perKm: `${rupees(PER_KM.suv)}/km`, useFor: 'Families with luggage, hill roads, longer outstation legs' },
  { vehicle: 'Innova Crysta', seats: '6 + driver', perKm: `${rupees(PER_KM.innova)}/km`, useFor: 'Executive travel and comfort over long distances' },
  { vehicle: 'Tempo Traveller', seats: '12 to 26', perKm: `${rupees(PER_KM.tempo)}/km`, useFor: 'Groups travelling together, pilgrimages, office outings' },
];

function buildServiceHighlights(cities) {
  const byName = new Map();
  for (const city of cities) {
    for (const service of city.services || []) {
      if (!service.name) continue;
      const entry = byName.get(service.name) || { name: service.name, description: service.description, prices: [] };
      if (!entry.description && service.description) entry.description = service.description;
      if (Number.isFinite(service.startingPrice)) entry.prices.push(service.startingPrice);
      byName.set(service.name, entry);
    }
  }
  return [...byName.values()]
    .map((entry) => ({
      name: entry.name,
      description: entry.description,
      price: entry.prices.length ? `from ${rupees(Math.min(...entry.prices))}` : null,
    }))
    .slice(0, 8);
}

function getItems() {
  const slugs = getAllCabServiceSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("City Cab & Taxi Services Across North India");
  const description = "City-wise cab and taxi services across North India: local, outstation, airport. Verified drivers, transparent fares. Triveni Cabs™ 7668570551.";
  return {
    title,
    description: tightenDescription(description),
    alternates: { canonical: `${BASE}/${DIR}` },
    openGraph: {
      title: `${title} | Triveni Cabs™`,
      description,
      url: `${BASE}/${DIR}`,
      type: 'website',
      images: ['/images/og/og-default.jpg'],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function Page() {
  const items = getItems();
  const url = `${BASE}/${DIR}`;
  const cities = (getAllCabServiceSlugs() || []).map((slug) => getCabServiceCity(slug)).filter(Boolean);
  const highlights = buildServiceHighlights(cities);
  // The stored helper is keyed by city, so it answers nothing at hub level.
  // These are written from the figures this page already states: the per-km
  // card in pricing.js, the 300 km outstation minimum, and what the fare does
  // and does not include. No figure appears here that is not on the page.
  // One published route from each city record, so the page shows what a real
  // journey costs rather than only a per-km rate.
  const routeRows = cities
    .map((city) => {
      const r = (city.popularRoutes || [])[0];
      if (!r || !r.to || !r.fare) return null;
      return { key: city.slug, href: `/cab-service/${city.slug}`, cells: [city.city, r.to, r.distance || '—', r.time || '—', r.fare] };
    })
    .filter(Boolean)
    .slice(0, 14);

  const faqs = [
    {
      question: 'What does a cab cost per kilometre?',
      answer: `A sedan is ${rupees(PER_KM.sedan)} per kilometre, an Ertiga or SUV ${rupees(PER_KM.suv)}, an Innova Crysta ${rupees(PER_KM.innova)} and a tempo traveller ${rupees(PER_KM.tempo)}. Fuel, the driver and air conditioning are included in those rates.`,
    },
    {
      question: 'Is an hourly package cheaper than paying per kilometre?',
      answer: 'For a day that stays inside one city, usually yes, because an hourly package prices the driver’s time rather than the distance covered. Once the journey leaves the city the per-kilometre rate applies instead, with a daily minimum.',
    },
    {
      question: 'What is not included in the fare?',
      answer: 'Toll, parking, state entry charges where a journey crosses a border, and a driver night allowance on late or multi-day trips. These are billed at actuals rather than marked up, and they are stated separately so the quoted fare does not move.',
    },
    {
      question: 'Is there a minimum billing on outstation journeys?',
      answer: 'Yes. Outstation trips bill a minimum of 300 kilometres per day, which is the standard for chauffeur-driven hire because the vehicle and driver are committed to you for the day whether or not you use the distance.',
    },
    {
      question: 'Which cities is this available in?',
      answer: `Cab service pages are published for ${items.length} cities across North India, each with its own rate card, fleet list and popular routes. The city pages below carry those details.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "City Cab & Taxi Services Across North India",
        description: "City-wise cab and taxi services across North India: local, outstation, airport. Verified drivers, transparent fares. Triveni Cabs 7668570551.",
        url,
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${BASE}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: LABEL, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'City cab and taxi service',
        serviceType: 'Taxi service',
        provider: { '@id': `${BASE}/#localbusiness` },
        areaServed: items.map((it) => ({ '@type': 'City', name: it.label })),
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: String(PER_KM.sedan),
          highPrice: String(PER_KM.tempo),
          offerCount: String(items.length),
          availability: 'https://schema.org/InStock',
          url,
        },
      },
      ...(faqs.length
        ? [{
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }]
        : []),
      {
        '@type': 'ItemList',
        '@id': `${url}#itemlist`,
        numberOfItems: items.length,
        itemListElement: items.slice(0, 200).map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.label,
          url: `${BASE}${it.href}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryHubClient
      heroImage="/images/sightseeing/Lucknow/Lucknow_hero_section.jpg"
      heroAlt="City cab service across North India"
        title={"City Cab & Taxi Services Across North India"}
        subtitle={"Local trips, outstation, airport transfers — city by city"}
        intro={"Book reliable AC cabs in any of our service cities for local sightseeing, outstation tours, airport transfers and corporate travel — verified drivers, transparent fares, 24/7 support."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — City Cab Services"}
      >
        <HubDetailSections
        rateRows={RATE_ROWS}
        rateNote={`Outstation journeys are billed on a ${'300 km'} per day minimum. Local hire is sold as hourly packages instead, so a short day in one city does not pay an outstation minimum.`}
        highlights={highlights}
        highlightsTitle="What a city cab booking covers"
        highlightsLead={`The same services run in all ${cities.length} cities, with the starting price set by that city's own rate card.`}
        faqs={faqs}
        tables={[{
          title: 'What a real journey costs',
          lead: 'One published route from each city, with the distance, the drive time and the sedan fare. Each city page carries the rest.',
          columns: ['From', 'To', 'Distance', 'Drive time', 'Sedan fare'],
          rows: routeRows,
        }]}
        closing={{
          title: 'Choosing between a local package and a per-kilometre fare',
          body: 'If the day stays inside one city, an hourly package is almost always cheaper, because it prices the driver’s time rather than the distance. The moment the journey leaves the city limits the per-kilometre rate and the daily minimum apply instead. Each city page below states which of the two its prices refer to.',
        }}
        />
      </CategoryHubClient>
    </>
  );
}
