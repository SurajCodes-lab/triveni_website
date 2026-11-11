import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllTrainTaxiSlugs, getTrainTaxiRoute } from '@/utilis/trainTaxiData';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'train-taxi';
const LABEL = "Train + Taxi Guides";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

function getRows() {
  return (getAllTrainTaxiSlugs() || [])
    .map((slug) => {
      const r = getTrainTaxiRoute(slug);
      if (!r?.train) return null;
      const cheapest = (r.taxiPackages || []).reduce(
        (lo, p) => (p.sedan && (!lo || p.sedan < lo.sedan) ? p : lo), null);
      return {
        slug,
        train: r.train.name,
        number: r.train.number,
        city: r.city,
        duration: r.train.duration,
        departure: r.train.departure,
        cheapest,
        packages: (r.taxiPackages || []).length,
        total: r.totalTripCost,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.city || '').localeCompare(b.city || ''));
}

function getItems() {
  const slugs = getAllTrainTaxiSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

export async function generateMetadata() {
  const title = tightenTitle("Train + Taxi — Station Transfers & Last-Mile Cabs");
  const description = "Train + taxi guides: railway station pickups and onward cabs across North India. Triveni Cabs™ 7668570551.";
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
  const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
  const ttFaqs = [
    {
      question: 'Why combine a train with a taxi instead of just driving?',
      answer: 'On the plains corridors the train is genuinely faster and cheaper than driving — Delhi to Agra on the Gatimaan takes 1 hour 40 minutes, which no car can match. What the train cannot do is take you to the Taj, then Agra Fort, then Fatehpur Sikri and back to the platform. The combination plays to both: the train for the long leg, a car for the part that actually needs one.',
    },
    {
      question: 'Will the driver wait if my train is late?',
      answer: 'Yes. Share your train number and PNR when booking and arrivals are tracked, so a delayed train means the driver arrives later rather than leaving without you. This is the single most common worry about the arrangement and it is the reason to pre-book rather than find a taxi on the platform.',
    },
    {
      question: 'Where does the driver meet me?',
      answer: 'At the platform or the station exit, by name on a board, depending on the station. The pickup point is confirmed before travel. For early-morning arrivals this matters more than people expect — finding a fair-priced taxi at a station at 6am with luggage is the worst part of most trips.',
    },
    {
      question: 'Is a station taxi cheaper if I just book on arrival?',
      answer: 'Almost never. Prepaid booths are usually fair but queue; everything else at a station quotes a stranger-with-luggage price. A pre-booked fixed fare removes both the queue and the negotiation, and you know the figure before you travel.',
    },
    {
      question: 'Can the taxi take me onward to another city?',
      answer: 'Yes. A station pickup can run straight into an outstation trip — arrive at Haridwar by train and continue to Rishikesh, Mussoorie or the Char Dham by road, for example. That is billed as an outstation trip from the station rather than as a local transfer.',
    },
    {
      question: 'Which trains do you cover?',
      answer: `${rows.length} train-and-taxi combinations across North India, including the Gatimaan and Shatabdi services to Agra and the main arrivals into Haridwar, Varanasi, Amritsar, Lucknow and Kathgodam. Each page lists the train timings and the taxi packages that fit around them.`,
    },
  ];
  const ttFaqSchema = hubFaqSchema(ttFaqs);


  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: "Train + Taxi — Station Transfers & Last-Mile Cabs",
        description: "Train + taxi guides: railway station pickups and onward cabs across North India. Triveni Cabs 7668570551.",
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
      {ttFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ttFaqSchema) }} />}
      <CategoryHubClient
      heroImage="/images/sightseeing/Varanasi/varanasi_hero_section.jpg"
      heroAlt="Train and taxi combinations to North India destinations"
        title={"Train + Taxi — Station Transfers & Last-Mile Cabs"}
        subtitle={"Seamless onward travel from the railway station"}
        intro={"Combine train travel with a reliable taxi for the last mile — station pickups with flight/PNR tracking, fixed fares and onward outstation cabs from major railway stations."}
        breadcrumbLabel={LABEL}
        items={items}
        waText={"Hi, I need help choosing — Train + Taxi Guides"}
      >
        <HubSection
          title={`${rows.length} train arrivals, and the car that meets them`}
          lead="Train timings against the taxi packages built around them, so the last mile is arranged before you board rather than negotiated on a platform."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              On the plains corridors the train beats the car outright — Delhi to Agra on the
              Gatimaan is 1 hour 40 minutes. What it cannot do is the sightseeing at the far
              end, or the two-to-six hour mountain drive that most hill destinations still
              require from their railhead. Pre-booking the car means{' '}
              <strong>the driver tracks your train</strong>, so a late arrival moves the pickup
              rather than losing it, and the fare is fixed before you travel instead of
              negotiated at a station with your luggage.
            </HubAnswer>
          </div>
          <HubTable
            caption="Train services and the taxi packages that meet them"
            headings={['Train', 'No.', 'Arrives at', 'Journey', 'Taxi from', 'Typical trip total']}
            rows={rows.map((r) => [
              <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">{r.train}</Link>,
              r.number || '—',
              r.city || '—',
              r.duration || '—',
              r.cheapest ? <span key="c" className="font-bold text-amber-700">{inr(r.cheapest.sedan)}</span> : '—',
              r.total || '—',
            ])}
            minWidth={740}
            note="Taxi fares are the lowest sedan package at each destination; longer sightseeing packages cost more and are listed on each page. Share your train number and PNR when booking so arrivals can be tracked."
          />
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={ttFaqs} />
    </>
  );
}
