import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllBestTimeSlugs, getBestTimeData } from '@/utilis/bestTimeToVisitData';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'best-time-to-visit';
const LABEL = "Best Time to Visit Guides";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

function getRows() {
  return (getAllBestTimeSlugs() || [])
    .map((slug) => {
      const d = getBestTimeData(slug);
      if (!d?.peakSeason) return null;
      return {
        slug,
        destination: d.destination,
        peak: d.peakSeason,
        off: d.offSeason,
        stay: d.idealDuration,
        months: (d.recommendedMonths || []).length,
        seasons: d.seasons || [],
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.destination.localeCompare(b.destination));
}

function getItems() {
  const slugs = getAllBestTimeSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("Best Time to Visit — North India Destination Guides");
  const description = "Best time to visit North India destinations — weather, seasons, festivals. Plan and book a cab. Triveni Cabs™ 7668570551.";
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

  const bestFaqs = [
    {
      question: 'When is the best time to visit North India?',
      answer: `For most of North India, October to March. The monsoon has cleared, the plains are comfortable rather than punishing, and Himalayan visibility is at its best in October and November. The exception is the high mountains — Ladakh, Spiti and the high passes — which are only reliably open roughly June to September, the very months the plains are worst. That is why a single answer does not work, and why the table above lists ${rows.length} destinations separately.`,
    },
    {
      question: 'Which months should I avoid?',
      answer: 'April to June in the plains and the desert — Delhi, Agra, Jaipur, Bikaner and Jaisalmer regularly pass 45°C, and sightseeing on foot becomes genuinely unpleasant. July to September brings the monsoon, which matters less for the plains than for the hills, where it causes landslides and road closures on exactly the routes people want to drive.',
    },
    {
      question: 'Is the off season worth considering?',
      answer: 'Often, yes. Hill stations in the monsoon are green, empty and much cheaper, and if you are not chasing mountain views the trade is a good one. Rajasthan in summer is genuinely hard going, but the forts are quiet and rates fall sharply. The thing to avoid is the off season on a route where the roads close — that is not a bargain, it is a cancelled trip.',
    },
    {
      question: 'When do the Himalayan roads open and close?',
      answer: 'Broadly: the Manali–Leh and Spiti high passes open around late May or June and close around October, depending entirely on snow that year. The Atal Tunnel has made Lahaul reachable year-round, which it never used to be. Char Dham runs roughly late April to early November around the temple opening dates. These shift annually and should be confirmed close to travel rather than assumed.',
    },
    {
      question: 'When is the best Himalayan visibility?',
      answer: 'October and November, after the monsoon has washed the haze out and before the winter inversion sets in. This is the window for Nainital, Mussoorie, Dharamshala and the Kumaon lakes if the mountains are the reason you are going. It is also a quieter period than the May–June peak.',
    },
    {
      question: 'Does the best time change what a cab costs?',
      answer: 'The per-km rate does not change by season. What changes is availability — during peak season, school holidays, Char Dham season and the wedding months the larger vehicles and the hill-route drivers are booked first. Fares are the same whenever you travel; book earlier when everyone else is travelling too.',
    },
  ];
  const bestFaqSchema = hubFaqSchema(bestFaqs);


  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "Best Time to Visit — North India Destination Guides",
        description: "Best time to visit North India destinations — weather, seasons, festivals. Plan and book a cab. Triveni Cabs 7668570551.",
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
      {bestFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bestFaqSchema) }} />}
      <CategoryHubClient
      heroImage="/images/sightseeing/Kashmir_Valley/Kashmir_Valley_hero_section.jpg"
      heroAlt="Seasonal travel across North India — when to visit"
        title={"Best Time to Visit — North India Destination Guides"}
        subtitle={"Season-by-season advice for every destination"}
        intro={"Find the best time to visit popular North India destinations — weather by season, peak vs off-season, festivals and what to pack — then book a cab for a comfortable trip."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Best Time to Visit Guides"}
      >
        <HubSection
          title={`When to go: ${rows.length} destinations on one page`}
          lead="Peak season, the months to avoid, and how long to allow — so you can compare destinations against each other instead of opening twenty pages."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              For most of North India the answer is <strong>October to March</strong>: the
              monsoon has cleared, the plains are comfortable, and Himalayan visibility peaks
              in October and November. The high mountains invert that completely — Ladakh,
              Spiti and the high passes are only reliably open from roughly June to September,
              the same months the plains are at their worst. April to June is the window to
              avoid in the plains and the desert, where 45&deg;C is routine.
            </HubAnswer>
          </div>
          <HubTable
            caption="Peak season, off season and suggested trip length by destination"
            headings={['Destination', 'Peak season', 'Quieter / avoid', 'Allow']}
            rows={rows.map((r) => [
              <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">{r.destination}</Link>,
              r.peak || '—',
              r.off || '—',
              r.stay || '—',
            ])}
            minWidth={620}
            note="Hill and high-altitude routes depend on snow and road conditions that shift year to year — confirm pass and temple opening dates close to travel rather than assuming last year's."
          />
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={bestFaqs} />
    </>
  );
}
