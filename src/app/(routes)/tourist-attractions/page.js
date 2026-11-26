// Index page for the /tourist-attractions family.
//
// Week 57: found by scripts/check-missing-index-pages.mjs. This directory held
// a [city] segment and no page.js, so /tourist-attractions returned 404 while
// all 14 city pages returned 200 — and nothing linked them from a hub.
import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getCitiesWithAttractions, getAttractionsForCity } from '@/utilis/touristAttractionsData';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'tourist-attractions';
const LABEL = 'Tourist Attractions by City';
const HERO = '/images/sightseeing/Sightseeingpage_hero_section_image.jpg';

const titleCase = (s) =>
  String(s || '').split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

function cities() {
  return (getCitiesWithAttractions() || []).map((c) => {
    const key = typeof c === 'string' ? c : c?.slug || c?.city;
    const list = getAttractionsForCity(key) || [];
    return { key, name: titleCase(typeof c === 'string' ? c : c?.city || key), count: list.length, list };
  }).filter((c) => c.key);
}

function getItems() {
  return cities().map((c) => ({
    href: `/${DIR}/${c.key}`,
    label: c.name,
    sub: c.count ? `${c.count} attractions` : undefined,
  }));
}

export async function generateMetadata() {
  const cs = cities();
  const total = cs.reduce((n, c) => n + c.count, 0);
  const title = tightenTitle(`Tourist Attractions by City — ${cs.length} Cities in North India`);
  const description = `What to see in ${cs.length} North India cities${total ? `, ${total} attractions` : ''} — with a car and driver to reach them. Timings, what is worth the stop and what to skip.`;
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
  const cs = cities();
  const items = getItems();
  const url = `${BASE}/${DIR}`;
  const total = cs.reduce((n, c) => n + c.count, 0);

  const faqs = [
    {
      question: 'Is a car worth it for city sightseeing?',
      answer: 'For a single monument, no — take whatever is cheapest. For a day covering three or more sights it almost always is, because the attractions are spread out, finding a return ride at each one wastes the day, and an hourly package means the car waits for you at no extra charge. That is the arrangement most visitors end up wanting by the second stop.',
    },
    {
      question: 'How many attractions fit in one day?',
      answer: 'Three or four, comfortably, in most cities. Five is possible if they are clustered and you start early. More than that and you are photographing entrances rather than seeing places. Our city pages group the sights by area so a day can be built that does not cross town twice.',
    },
    {
      question: 'Do you provide a guide as well as a driver?',
      answer: 'The driver knows the routes, the timings and where to park, which covers most of what a visitor needs. A licensed guide for the monument itself is a separate arrangement and worth it at the major sites — the Taj, Amber, Mehrangarh — where the building has a story the stones do not tell on their own.',
    },
    {
      question: 'Are entry tickets included?',
      answer: 'No. Monument entry is paid at the gate and varies by site and nationality. The cab fare covers the vehicle, the driver, fuel and GST; parking at the attractions is charged at actual.',
    },
    {
      question: 'What is the best time of day to visit?',
      answer: 'Early morning, almost everywhere. Crowds are thinnest, the light is better for photographs, and in summer it is the only comfortable part of the day. Several major sites are also closed one day a week — the Taj Mahal on Fridays, many museums on Mondays — which is the single most common trip-planning mistake.',
    },
  ];

  const faqSchema = hubFaqSchema(faqs);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'Tourist Attractions by City',
        description: `Attractions across ${cs.length} North India cities, with a car and driver to reach them.`,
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

  const rows = cs
    .slice()
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .map((c) => [
      <Link key={c.key} href={`/${DIR}/${c.key}`} className="font-semibold text-slate-900 hover:text-amber-700">{c.name}</Link>,
      c.count ? String(c.count) : '—',
      c.list.length
        ? c.list.slice(0, 3).map((a) => (typeof a === 'string' ? a : a?.name)).filter(Boolean).join(', ')
        : '—',
    ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <CategoryHubClient
        heroImage={HERO}
        heroAlt="Tourist attractions across North India"
        title="Tourist Attractions, City by City"
        subtitle="What to see, and how to get round it in a day"
        intro="What is actually worth stopping for in each city, grouped so a day can be built that does not cross town twice — with a car and driver to join them up."
        breadcrumbLabel={LABEL}
        items={items}
        waText="Hi, I want a car for city sightseeing"
      >
        <HubSection
          title={`${cs.length} cities${total ? `, ${total} attractions` : ''}`}
          lead="Each city page groups its sights by area, with timings and the ones worth skipping."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              Three or four attractions fit comfortably into a day in most of these cities; five
              if they are clustered and you start early. <strong>Early morning is the right time
              almost everywhere</strong> — thinner crowds, better light, and in summer the only
              comfortable part of the day. Check the weekly closing day before you plan: the Taj
              Mahal shuts on Fridays and many museums on Mondays, which is the most common
              trip-planning mistake we see. Entry tickets are paid at the gate and are not part of
              a cab fare.
            </HubAnswer>
          </div>
          <HubTable
            caption="Attractions covered by city"
            headings={['City', 'Attractions', 'Includes']}
            rows={rows}
            minWidth={560}
            note="Counts are the attractions written up on each city page, not every sight in the city."
          />
          {/* /tourist-spots covers the same ground as a single national round-up
              rather than city by city. The 14 city pages used to carry their
              breadcrumb to it, which left THIS page — their actual parent, and
              the only index of all 14 — with no inbound links at all. The
              breadcrumb now points here, so the link to that page belongs here
              instead, rather than stranding it. */}
          <p className="mt-6 text-sm text-slate-600">
            Prefer one list covering the whole country rather than a city at a time?{' '}
            <Link href="/tourist-spots" className="font-semibold text-amber-700 underline-offset-2 hover:underline">
              Tourist spots across India
            </Link>{' '}
            is the national round-up.
          </p>
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={faqs} />
    </>
  );
}
