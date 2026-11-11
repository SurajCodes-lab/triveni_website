import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllPackageSlugs, getPackage } from '@/utilis/packageData';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'packages';
const LABEL = "Hotel + Cab Packages";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

function getRows() {
  return (getAllPackageSlugs() || [])
    .map((slug) => {
      const d = getPackage(slug);
      if (!d?.startingPrice) return null;
      return {
        slug,
        destination: d.destination,
        duration: d.duration,
        price: d.startingPrice,
        perPerson: !!d.perPerson,
        includes: d.includes || [],
        nights: Number(String(d.duration || '').match(/(\d+)\s*Night/i)?.[1] || 0),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.price - b.price);
}

function getItems() {
  const slugs = getAllPackageSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("Hotel + Cab Packages — Stay & Travel Bundled");
  const description = "Hotel + cab packages across North India — stay plus chauffeur-driven car, one booking. Triveni Cabs™ 7668570551.";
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
  const rows = getRows();
  const url = `${BASE}/${DIR}`;
  const lowest = rows.length ? Math.min(...rows.map((r) => r.price)) : 0;
  const highest = rows.length ? Math.max(...rows.map((r) => r.price)) : 0;
  const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
  const pkgFaqs = [
    {
      question: 'What does a hotel + cab package include?',
      answer: 'The hotel nights, a chauffeur-driven AC car for the whole trip including all sightseeing and transfers, the driver, fuel, and normally breakfast at the hotel. Tolls and parking are typically bundled in these packages rather than charged separately. Flights, train fares, monument entry tickets, lunches and dinners are not included unless the package says so.',
    },
    {
      question: 'Is the price per person or for the whole trip?',
      answer: `It varies by package and the one you are looking at will say which. Most are quoted per person on a two-sharing basis, which is the industry convention — so a couple pays roughly twice the headline figure, not the headline figure. Packages here currently run from ${inr(lowest)} to ${inr(highest)}. Always confirm the total for your group size before booking rather than reading the headline as the trip price.`,
    },
    {
      question: 'Is a package cheaper than booking the hotel and cab separately?',
      answer: 'Usually slightly, because the cab is priced for the whole trip rather than day by day and the hotel is on a contracted rate. The bigger saving is not money though — it is that one booking covers the whole trip, so there is nobody to argue with when the hotel is an hour from where you thought it was, or the car does not turn up on day three.',
    },
    {
      question: 'Can I change the hotel in a package?',
      answer: 'Yes. The hotels listed are the default at that price point, and most packages have alternatives at a higher or lower grade. Tell us the standard you want and we will requote rather than make you take the bundle as published.',
    },
    {
      question: 'Can I add or remove days?',
      answer: 'Yes — these are starting points, not fixed products. Adding a night adds the hotel cost plus the car for that day; removing one does the reverse. Custom itineraries for the same destinations are quoted the same way.',
    },
    {
      question: 'When should I book?',
      answer: 'For peak season in the hills (May to June), Char Dham season, and the wedding months, two to three weeks ahead — hotels in those windows sell out before the cars do. Off season a few days is usually enough.',
    },
  ];
  const pkgFaqSchema = hubFaqSchema(pkgFaqs);


  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "Hotel + Cab Packages — Stay & Travel Bundled",
        description: "Hotel + cab packages across North India — stay plus chauffeur-driven car, one booking. Triveni Cabs 7668570551.",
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
      {pkgFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pkgFaqSchema) }} />}
      <CategoryHubClient
      heroImage="/images/sightseeing/Udaipur/Udaipur_hero_section.jpg"
      heroAlt="Hotel and cab packages across North India"
        title={"Hotel + Cab Packages — Stay & Travel Bundled"}
        subtitle={"Curated trips with stay and chauffeur-driven cab"}
        intro={"Browse value bundles that pair comfortable stays with a chauffeur-driven cab for sightseeing and transfers — one simple booking for a stress-free North India trip."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Hotel + Cab Packages"}
      >
        <HubSection
          title={`All ${rows.length} packages, priced`}
          lead="Cheapest first, with the trip length and what the bundle covers — so you can compare across destinations without opening every page."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              A hotel + cab package bundles your stay with a chauffeur-driven car for the whole
              trip — sightseeing, transfers, fuel and driver included, and usually breakfast.
              Prices here run from <strong>{inr(lowest)}</strong> to <strong>{inr(highest)}</strong>.
              Most are quoted per person on two sharing, so read the headline figure as one
              traveller&rsquo;s share rather than the cost of the trip, and confirm the total for
              your group before booking. Flights, train fares and monument tickets are extra.
            </HubAnswer>
          </div>
          <HubTable
            caption="Hotel and cab packages by price"
            headings={['Package', 'Destination', 'Length', 'From', 'Basis']}
            rows={rows.map((r) => [
              <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">
                {r.slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </Link>,
              r.destination || '—',
              r.duration || '—',
              <span key="p" className="font-bold text-amber-700">{inr(r.price)}</span>,
              r.perPerson ? 'per person' : 'whole trip',
            ])}
            minWidth={660}
            note="Starting prices for the published hotel grade. Hotels can be moved up or down a grade and nights added or removed — tell us what you want and we will requote rather than hold you to the bundle as listed."
          />
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={pkgFaqs} />
    </>
  );
}
