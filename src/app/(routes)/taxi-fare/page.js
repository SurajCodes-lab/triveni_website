import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllTaxiFareSlugs } from '@/utilis/taxiFareData';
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
        title={"Taxi Fare Guides — Transparent City & Route Pricing"}
        subtitle={"Know the fare before you book"}
        intro={"Check transparent taxi fares for cities and routes across North India — sedan, SUV and tempo rates, per-km pricing and estimated totals, with no hidden charges."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Taxi Fare Guides"}
      />
    </>
  );
}
