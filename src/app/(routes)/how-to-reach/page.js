import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllHowToReachSlugs, getHowToReachRoute } from '@/utilis/howToReachRouteData';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'how-to-reach';
const LABEL = "How to Reach Guides";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

const pickMode = (modes, needle) =>
  (modes || []).find((m) => (m.mode || '').toLowerCase().includes(needle)) || null;

function getRows() {
  return (getAllHowToReachSlugs() || [])
    .map((slug) => {
      const r = getHowToReachRoute(slug);
      if (!r?.travelModes?.length) return null;
      const car = pickMode(r.travelModes, 'car');
      const train = pickMode(r.travelModes, 'train');
      const flight = pickMode(r.travelModes, 'flight');
      const bus = pickMode(r.travelModes, 'bus');
      const recommended = r.travelModes.find((m) => m.recommended);
      return {
        slug,
        origin: r.origin,
        destination: r.destination,
        car, train, flight, bus,
        recommended: recommended?.mode || null,
        modeCount: r.travelModes.length,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.destination.localeCompare(b.destination));
}

function getItems() {
  const slugs = getAllHowToReachSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("How to Reach — Complete Route & Transport Guides");
  const description = "How to reach North India destinations by car, train, bus and air, with the best cab option. Triveni Cabs™ 7668570551.";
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

  const carRecommended = rows.filter((r) => (r.recommended || '').toLowerCase().includes('car')).length;
  const noFlight = rows.filter((r) => !r.flight).length;
  const reachFaqs = [
    {
      question: 'What is the best way to reach most North India destinations?',
      answer: `By road, for more places than people expect — a car is the recommended mode on ${carRecommended} of the ${rows.length} routes here. The reason is rarely speed in a straight line: it is that most Himalayan and heritage destinations have no airport and no station of their own, so a flight or a train still ends in a two-to-six hour drive. Going by road from the start removes a transfer, a waiting period and a luggage handover.`,
    },
    {
      question: 'Why do so many of these destinations have no direct flight?',
      answer: `${noFlight} of the ${rows.length} destinations on this page have no usable airport, which is normal in the hills. Manali, Mussoorie, Nainital, Rishikesh, Spiti, Kasol and most of the Char Dham have no commercial airport at all. The nearest one is often further by road than the origin city, which is why "fly then drive" frequently takes longer than simply driving.`,
    },
    {
      question: 'Is the train a good option?',
      answer: 'For the plains corridors, often excellent — Delhi to Agra, Lucknow, Varanasi and Amritsar are all well served and a fast train beats a car. For hill destinations the train only ever gets you to the railhead at the bottom, and the real journey starts there. Kathgodam for Nainital, Haridwar for Rishikesh and the Char Dham, Chandigarh or Kalka for Shimla, Pathankot for Dharamshala.',
    },
    {
      question: 'How long does the last-mile drive take from the nearest railhead?',
      answer: 'Typically one to six hours depending on the destination, and it is almost always the slowest part of the journey because it is the mountain part. This is the leg people underestimate when planning a trip around train times, and it is why we recommend pre-booking the cab to meet the train rather than finding one on arrival.',
    },
    {
      question: 'Which is cheapest?',
      answer: 'A bus seat, almost always, if you are travelling alone or as a couple. A car becomes competitive when four or more share it and clearly cheaper in a tempo for a larger group. The honest route-by-route arithmetic is on the bus vs cab comparison pages, including the routes where the bus simply wins.',
    },
    {
      question: 'Can a cab collect me from the airport or station?',
      answer: 'Yes, and for hill destinations it is the normal arrangement. The driver meets the flight or the train and takes you the rest of the way, so the transfer is a single handover rather than a scramble for transport at a railhead at midnight. Share your train or flight number when booking so arrivals can be tracked.',
    },
  ];
  const reachFaqSchema = hubFaqSchema(reachFaqs);


  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "How to Reach — Complete Route & Transport Guides",
        description: "How to reach North India destinations by car, train, bus and air, with the best cab option. Triveni Cabs 7668570551.",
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
      {reachFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reachFaqSchema) }} />}
      <CategoryHubClient
      heroImage="/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg"
      heroAlt="How to reach destinations across North India"
        title={"How to Reach — Complete Route & Transport Guides"}
        subtitle={"Every way to get there, with the easiest option"}
        intro={"Detailed \"how to reach\" guides for North India destinations — by car, train, bus and air — with distances, times and the most comfortable door-to-door cab option."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — How to Reach Guides"}
      >
        <HubSection
          title={`Every way in, for ${rows.length} destinations`}
          lead="Drive time by road against the alternatives, so you can see at a glance where a flight or a train genuinely helps and where it just adds a transfer."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              Road is the recommended route on <strong>{carRecommended} of these {rows.length}
              {' '}destinations</strong>, and the reason is not speed — it is that most
              Himalayan and heritage places have no airport or station of their own.
              {noFlight > 0 && <> {noFlight} of them have no usable airport at all.</>} A flight
              or train still ends in a two-to-six hour drive, so going by road from the start
              removes a transfer, a wait and a luggage handover rather than adding time.
            </HubAnswer>
          </div>
          <HubTable
            caption="Travel options by destination — road, rail, air and bus"
            headings={['Destination', 'From', 'By road', 'By train + cab', 'By air + cab', 'Best option']}
            rows={rows.map((r) => [
              <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">{r.destination}</Link>,
              r.origin || '—',
              r.car ? `${r.car.duration || '—'}${r.car.distance ? ` · ${r.car.distance}` : ''}` : '—',
              r.train ? (r.train.duration || 'Available') : <span key="n" className="text-slate-400">no direct rail</span>,
              r.flight ? (r.flight.duration || 'Available') : <span key="f" className="text-slate-400">no airport</span>,
              <span key="b" className="font-semibold text-amber-700">{r.recommended || '—'}</span>,
            ])}
            minWidth={820}
            note="Durations are door-to-door where the data allows, and include the last-mile drive from the railhead or airport — which for hill destinations is usually the longest leg of the journey."
          />
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={reachFaqs} />
    </>
  );
}
