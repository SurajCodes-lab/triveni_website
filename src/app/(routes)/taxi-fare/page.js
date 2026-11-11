import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllTaxiFareSlugs, getTaxiFareCity, getStoredTaxiFareFaqs } from '@/utilis/taxiFareData';
import HubDetailSections from '@/components/hubs/HubDetailSections';
import { rupees } from '@/utilis/pricing';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'taxi-fare';
const LABEL = "Taxi Fare Guides";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');


// Week 56. Every figure below is read from the per-city fare records. The
// audit's point about this page was that a fare page which does not lead with
// a fare answers a service query rather than a price one.
function buildRateRows(cities) {
  const pick = (key) => cities.map((c) => c.baseFare && c.baseFare[key]).filter(Number.isFinite);
  const span = (key) => {
    const v = pick(key);
    if (!v.length) return null;
    const lo = Math.min(...v), hi = Math.max(...v);
    return lo === hi ? `${rupees(lo)}/km` : `${rupees(lo)} to ${rupees(hi)}/km`;
  };
  return [
    { vehicle: 'Sedan', seats: '4 + driver', perKm: span('sedan'), useFor: 'The default city and airport fare' },
    { vehicle: 'SUV', seats: '6 + driver', perKm: span('suv'), useFor: 'More luggage, rougher roads, hill routes' },
    { vehicle: 'Tempo Traveller', seats: '12 to 26', perKm: span('tempo'), useFor: 'Groups moving together' },
  ].filter((r) => r.perKm);
}

function buildExamples(cities) {
  const out = [];
  for (const city of cities) {
    const first = (city.popularFares || [])[0];
    if (!first || !Number.isFinite(first.fare)) continue;
    out.push({
      city: city.city,
      href: `/taxi-fare/${city.slug}`,
      journey: `${first.from} to ${first.to}`,
      distance: Number.isFinite(first.distance) ? `${first.distance} km` : '—',
      fare: rupees(first.fare),
    });
  }
  return out.slice(0, 12);
}

function getItems() {
  const slugs = getAllTaxiFareSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("Taxi Fare Guides — Transparent City & Route Pricing");
  const description = "Transparent taxi fares for North India cities and routes — sedan/SUV/tempo per-km rates and totals. Triveni Cabs™ 7668570551.";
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
  const cities = (getAllTaxiFareSlugs() || []).map((slug) => getTaxiFareCity(slug)).filter(Boolean);
  const rateRows = buildRateRows(cities);
  const examples = buildExamples(cities);
  const minimums = cities.map((c) => c.minimumFare).filter(Number.isFinite);
  // Keyed by city in the data file, so nothing is returned at hub level. These
  // are written from what the page itself shows: the per-km spread across the
  // city records, the minimum fares, and the surcharge fields each city holds.
  // Surcharges differ by city rather than being set nationally, which is the
  // thing people actually want to compare. Read from each city's own record.
  const surchargeRows = cities
    .map((city) => {
      const s = city.surcharges;
      if (!s) return null;
      return { key: city.slug, href: `/taxi-fare/${city.slug}`, cells: [city.city, s.night || '—', s.holiday || '—', s.airport || '—', Number.isFinite(city.minimumFare) ? rupees(city.minimumFare) : '—'] };
    })
    .filter(Boolean)
    .slice(0, 18);

  const faqs = [
    {
      question: 'How is a taxi fare worked out?',
      answer: 'Distance multiplied by the per-kilometre rate for the vehicle, with a minimum fare applied on very short trips. The rate depends on the vehicle rather than on the time of day or on how busy the service is.',
    },
    {
      question: 'Why is there a minimum fare?',
      answer: minimums.length
        ? `A short hop still commits a driver and a vehicle, so a floor applies. Across the cities on this page that floor runs between ${rupees(Math.min(...minimums))} and ${rupees(Math.max(...minimums))}, and each city page states its own.`
        : 'A short hop still commits a driver and a vehicle, so a floor applies. Each city page states its own minimum.',
    },
    {
      question: 'What surcharges can apply?',
      answer: 'Night travel, public holidays and airport pickups carry surcharges in most cities, and they differ by city rather than being set nationally. Each city page lists the ones that apply there, alongside toll and parking, which are billed at actuals.',
    },
    {
      question: 'Is the fare I am quoted the fare I pay?',
      answer: 'Yes. The figure is agreed before the journey and does not move with traffic, demand or the time of day. What sits outside it is named rather than absorbed: toll, parking, state entry where a border is crossed, and a night allowance where one applies.',
    },
    {
      question: 'How does this compare with an app-based cab?',
      answer: 'The difference is surge rather than the base rate. An app price is recalculated with demand, so the same journey can cost noticeably more at a peak hour. Each city page below sets its fares against app pricing for that city.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "Taxi Fare Guides — Transparent City & Route Pricing",
        description: "Transparent taxi fares for North India cities and routes — sedan/SUV/tempo per-km rates and totals. Triveni Cabs 7668570551.",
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
        name: 'Taxi fares across North India',
        serviceType: 'Taxi service',
        provider: { '@id': `${BASE}/#localbusiness` },
        areaServed: items.map((it) => ({ '@type': 'City', name: it.label })),
        ...(rateRows.length
          ? {
              offers: {
                '@type': 'AggregateOffer',
                priceCurrency: 'INR',
                lowPrice: String(Math.min(...cities.map((c) => (c.baseFare && c.baseFare.sedan) || Infinity).filter(Number.isFinite))),
                highPrice: String(Math.max(...cities.map((c) => (c.baseFare && c.baseFare.tempo) || 0))),
                offerCount: String(items.length),
                availability: 'https://schema.org/InStock',
                url,
              },
            }
          : {}),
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
      heroImage="/images/sightseeing/Jaipur/jaipur_hero_section.jpg"
      heroAlt="Taxi fares on North India routes"
        title={"Taxi Fare Guides — Transparent City & Route Pricing"}
        subtitle={"Know the fare before you book"}
        intro={"Check transparent taxi fares for cities and routes across North India — sedan, SUV and tempo rates, per-km pricing and estimated totals, with no hidden charges."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Taxi Fare Guides"}
      >
        <HubDetailSections
        rateRows={rateRows}
        rateNote={minimums.length ? `A minimum fare applies on short city trips, between ${rupees(Math.min(...minimums))} and ${rupees(Math.max(...minimums))} depending on the city. Night, holiday and airport pickup surcharges are listed on each city page.` : null}
        examples={examples}
        examplesTitle="Real fares from the city guides"
        examplesLead="One example from each city, taken from that city's own fare page. Every city page carries the rest, along with its surcharges and its comparison against app-based pricing."
        faqs={faqs}
        tables={[{
          title: 'Surcharges and minimum fares, city by city',
          lead: 'These are set locally rather than nationally, so they are the figures worth comparing before booking. Toll and parking sit outside all of them and are billed at actuals.',
          columns: ['City', 'Night', 'Holiday', 'Airport pickup', 'Minimum fare'],
          rows: surchargeRows,
        }]}
        closing={{
          title: 'Why a quoted fare and a metered fare are not the same thing',
          body: 'These are quoted fares. The figure is agreed before the journey starts and does not move with traffic, time of day or demand, which is the difference people usually mean when they compare a cab against an app. What sits outside the quote is stated rather than absorbed: toll, parking, state entry where a border is crossed, and a night allowance on late journeys.',
        }}
        />
      </CategoryHubClient>
    </>
  );
}
