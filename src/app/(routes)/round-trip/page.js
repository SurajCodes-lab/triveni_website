import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllRoundTripSlugs, getRoundTripRoute } from '@/utilis/roundTripData';
import RoundTripFareTable from '@/components/seo/RoundTripFareTable';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import Link from '@/components/ui/CanonicalLink';
import { NEW_ROUND_TRIP_SLUGS, getRoundTripCities } from '@/utilis/roundTripNewRoutes';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'round-trip';
const LABEL = "Round Trip Cabs";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

function getItems() {
  // The family's routes, then the 113 added in December 2026 (new-pages list, phases 8 and 9).
  const slugs = [...(getAllRoundTripSlugs() || []), ...NEW_ROUND_TRIP_SLUGS];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("Round Trip Cab Routes — Same Cab Both Ways");
  const description = "Round-trip cab routes across North India — same car both ways, transparent two-way fares, driver waiting included. Triveni Cabs™ 7668570551.";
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
        name: "Round Trip Cab Routes — Same Cab Both Ways",
        description: "Round-trip cab routes across North India — same car both ways, transparent two-way fares, driver waiting included. Triveni Cabs 7668570551.",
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
      heroImage="/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg"
      heroAlt="Round trip cab routes from Delhi and across North India"
        title={"Round Trip Cab Routes — Same Cab Both Ways"}
        subtitle={"Return journeys at the best round-trip fares"}
        intro={"Book a round-trip cab that keeps the same car and driver for your return, with transparent two-way fares and free waiting at your destination. Browse popular round-trip routes below."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Round Trip Cabs"}
      />
      {/* New-pages list, phase 8 (21 December 2026): the per-city round-trip pages. */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-600">By departure city</p>
        <h2 className="mt-2 text-2xl font-black sm:text-3xl">Round trips from your city</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">Every destination the site records a distance to, with the round-trip fare for the sedan, the Ertiga, the Innova Crysta and a tempo traveller on one page.</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {getRoundTripCities().map((c) => (
            <li key={c.slug}><Link href={c.href} className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-400 hover:text-amber-700">From {c.name}</Link></li>
          ))}
        </ul>
      </section>
      {/* Week 57: this hub ran to 849 words around 217 links with no figure
          on it. Fares below are read from the round-trip records, not
          recalculated - a second implementation of the pricing rule is how a
          table and a page start disagreeing. */}
      <RoundTripFareTable routes={getAllRoundTripSlugs().map(getRoundTripRoute).filter(Boolean)} />
    </>
  );
}
