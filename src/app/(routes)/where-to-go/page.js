// Index page for the /where-to-go family.
//
// Week 57: found by scripts/check-missing-index-pages.mjs. This directory held
// a [month] segment and no page.js, so /where-to-go returned 404 while all 12
// month pages returned 200. OAI-SearchBot was observed crawling
// /where-to-go/october and /where-to-go/november while the parent 404'd.
//
// A month-by-month index is the natural entry point for "where to go in
// <month>" queries, which are seasonal, recurring and high-intent. It did not
// exist.
import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllMonthsData } from '@/utilis/monthlyCalendarData';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'where-to-go';
const LABEL = 'Where to Go by Month';
const HERO = '/images/sightseeing/Kashmir_Valley/Kashmir_Valley_hero_section.jpg';

const months = () => getAllMonthsData() || [];

function getItems() {
  return months().map((m) => ({ href: `/${DIR}/${m.slug}`, label: m.month, sub: m.tagline }));
}

export async function generateMetadata() {
  const ms = months();
  const title = tightenTitle('Where to Go in India by Month — All 12 Months');
  const description = `Month-by-month travel guide for North India: where the weather suits, which festivals fall when, and what to avoid. All ${ms.length} months, with a car and driver for each.`;
  return {
    title,
    description: tightenDescription(description),
    alternates: { canonical: `${BASE}/${DIR}` },
    openGraph: {
      title: `${title} | Triveni Cabs™`,
      description,
      url: `${BASE}/${DIR}`,
      type: 'website',
      images: [HERO],
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Page() {
  const ms = months();
  const items = getItems();
  const url = `${BASE}/${DIR}`;

  const faqs = [
    {
      question: 'What is the best month to travel in North India?',
      answer: 'October and November, for most of it. The monsoon has cleared, the plains are comfortable rather than punishing, and Himalayan visibility is at its best of the year. February and March are the next best window. The high mountains invert this completely — Ladakh, Spiti and the high passes are only reliably open roughly June to September, which are the worst months on the plains.',
    },
    {
      question: 'Which months should I avoid?',
      answer: 'April to June in the plains and the desert, where 45°C is routine and sightseeing on foot stops being enjoyable. July to September is the monsoon, which matters less for the plains than for the hills, where it brings landslides and road closures on exactly the routes people want to drive.',
    },
    {
      question: 'When is the cheapest time to travel?',
      answer: 'The off season for whichever region you are visiting — the monsoon in the hills, high summer in Rajasthan. Hill stations in the rain are green, empty and much cheaper, which is a good trade if you are not chasing mountain views. The thing to avoid is the off season on a route where the roads actually close.',
    },
    {
      question: 'Do cab fares change by season?',
      answer: 'No. The per-kilometre rate is the same all year and there is no surge pricing. What changes is availability — in peak season, Char Dham season, school holidays and the wedding months the larger vehicles and the hill-route drivers are booked first. Travel whenever you like; just book earlier when everyone else is travelling too.',
    },
    {
      question: 'When do the Himalayan roads open and close?',
      answer: 'Broadly, the Manali–Leh and Spiti high passes open around late May or June and close around October, entirely depending on that year’s snow. The Atal Tunnel has made Lahaul reachable year-round, which it never used to be. Char Dham runs roughly late April to early November around the temple opening dates. These shift annually and should be confirmed close to travel.',
    },
  ];

  const faqSchema = hubFaqSchema(faqs);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'Where to Go in India by Month',
        description: `Month-by-month travel guidance for North India across all ${ms.length} months.`,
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
        '@type': 'ItemList',
        '@id': `${url}#itemlist`,
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.label,
          url: `${BASE}${it.href}`,
        })),
      },
    ],
  };

  const rows = ms.map((m) => [
    <Link key={m.slug} href={`/${DIR}/${m.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">{m.month}</Link>,
    m.tagline || '—',
    Array.isArray(m.destinations) && m.destinations.length
      ? m.destinations.slice(0, 3).map((d) => (typeof d === 'string' ? d : d?.name)).filter(Boolean).join(', ')
      : '—',
    Array.isArray(m.festivals) && m.festivals.length
      ? m.festivals.slice(0, 2).map((f) => (typeof f === 'string' ? f : f?.name)).filter(Boolean).join(', ')
      : '—',
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <CategoryHubClient
        heroImage={HERO}
        heroAlt="Where to go in North India, month by month"
        title="Where to Go in India, Month by Month"
        subtitle="The right place at the right time of year"
        intro="North India has no single best season — it has twelve, and they point at different places. Pick the month you can travel and this tells you where it actually works, which festivals fall in it, and what to avoid."
        breadcrumbLabel={LABEL}
        items={items}
        waText="Hi, I need help choosing where to go — which month suits?"
      >
        <HubSection
          title={`All ${ms.length} months at a glance`}
          lead="Where the weather suits, what is on, and the pages that go into detail."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              For most of North India the answer is <strong>October to March</strong> — the monsoon
              has cleared, the plains are comfortable, and Himalayan visibility peaks in October and
              November. The high mountains invert that: Ladakh, Spiti and the high passes are only
              reliably open roughly <strong>June to September</strong>, the same months the plains
              are at their worst. April to June is the window to avoid on the plains and in the
              desert, where 45&deg;C is routine. Cab fares do not change by season — only
              availability does.
            </HubAnswer>
          </div>
          <HubTable
            caption="Month-by-month travel guidance for North India"
            headings={['Month', 'In short', 'Where it suits', 'What is on']}
            rows={rows}
            minWidth={680}
            note="Hill and high-altitude routes depend on snow and road conditions that shift year to year — confirm pass and temple opening dates close to travel rather than assuming last year's."
          />
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={faqs} />
    </>
  );
}
