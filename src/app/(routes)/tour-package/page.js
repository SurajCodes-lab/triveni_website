import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { tourDetails } from '@/utilis/data';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';
import { TOUR_HUB_CITY_SLUGS } from '@/utilis/tourPackagesFromCityData';
import { busHireCityName } from '@/utilis/busHireCities';
export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'tour-package';
const LABEL = 'Tour Packages';

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

const priceNum = (v) => Number(String(v ?? '').replace(/[^\d]/g, '')) || 0;

function getRows() {
  return Object.keys(tourDetails || {})
    .map((slug) => {
      const t = tourDetails[slug] || {};
      const price = priceNum(t.price);
      if (!price) return null;
      return {
        slug,
        title: t.title || humanize(slug),
        price,
        priceText: t.price,
        duration: t.duration || '',
        category: t.category || '',
        from: t.startingPoint || '',
        covers: t.destination || '',
        days: Number(String(t.duration || '').match(/(\d+)\s*Day/i)?.[1] || 0),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.price - b.price);
}

function getItems() {
  const slugs = Object.keys(tourDetails || {});
  return slugs.map((slug) => {
    const t = tourDetails[slug] || {};
    return {
      href: `/${DIR}/${slug}`,
      label: t.title || t.name || humanize(slug),
      sub: t.duration || undefined,
    };
  });
}

export async function generateMetadata() {
  const title = tightenTitle('Tour Packages by Car — Curated North India Trips');
  const description =
    'Browse curated multi-day tour packages across North India — Golden Triangle, Rajasthan, Himachal, Kashmir, Char Dham and more — with chauffeur-driven cabs. Triveni Cabs™ 7668570551.';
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
  const lo = rows.length ? Math.min(...rows.map((r) => r.price)) : 0;
  const hi = rows.length ? Math.max(...rows.map((r) => r.price)) : 0;
  const perDay = rows.filter((r) => r.days).map((r) => Math.round(r.price / r.days));
  const perDayLo = perDay.length ? Math.min(...perDay) : 0;
  const perDayHi = perDay.length ? Math.max(...perDay) : 0;
  const cats = [...new Set(rows.map((r) => r.category).filter(Boolean))];
  const tourFaqs = [
    {
      question: 'What is included in a tour package?',
      answer: 'A private chauffeur-driven car for the whole itinerary, the driver, fuel, tolls and parking, and accommodation for the nights stated. Sightseeing is driven to a day-by-day plan rather than left to you to arrange. Flights and trains to the start point, monument entry tickets, and meals beyond breakfast are normally extra — each package page lists its own inclusions.',
    },
    {
      question: 'How much does a tour package cost per day?',
      answer: `Across the ${rows.length} packages here the range works out at roughly ${inr(perDayLo)} to ${inr(perDayHi)} per day, with the longer Himalayan trips at the upper end because the driving is harder and the vehicle covers more ground. Whole-package prices run from ${inr(lo)} to ${inr(hi)}. The per-day figure is the fairer comparison between a 3-day and a 10-day trip.`,
    },
    {
      question: 'Is the car private or shared?',
      answer: 'Private, with your own driver for the whole trip. You are not grouped with strangers and the itinerary is not run to a coach timetable. The same driver and vehicle stay with you from the first day to the last.',
    },
    {
      question: 'Can the itinerary be changed?',
      answer: 'Yes. The published itineraries are a sensible default, not a fixed product — days can be added, a destination swapped, or the pace slowed for travelling with children or elderly parents. Tell us roughly what you want and we will build the plan around it.',
    },
    {
      question: 'What kind of tours do you run?',
      answer: `${cats.length ? cats.join(', ') + ' itineraries' : 'Heritage, cultural, adventure, nature and pilgrimage itineraries'} across North India — the Golden Triangle, Rajasthan, Himachal, Kashmir, Ladakh, Spiti, the Char Dham and the Uttarakhand and Varanasi pilgrimage routes.`,
    },
    {
      question: 'When should I book a multi-day tour?',
      answer: 'Two to three weeks ahead for anything in the hills during May and June, Char Dham season, or the wedding months — accommodation on those routes sells out before vehicles do. Ladakh and Spiti should be booked further ahead still, because the season is short and the qualified drivers for those roads are a small pool.',
    },
  ];
  const tourFaqSchema = hubFaqSchema(tourFaqs);


  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'Tour Packages by Car — Curated North India Trips',
        description:
          'Curated multi-day tour packages across North India with chauffeur-driven cabs.',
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
      {tourFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tourFaqSchema) }} />}
      <CategoryHubClient
      heroImage="/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg"
      heroAlt="Tour packages across North India"
        title="Tour Packages by Car"
        subtitle="Curated multi-day North India trips with a chauffeur-driven cab"
        intro="Explore hand-picked tour packages — Golden Triangle, Rajasthan, Himachal, Kashmir, Char Dham and more — each with day-by-day itineraries and a private car with an experienced driver. Pick a package below or tell us your dates for a custom quote."
        breadcrumbLabel={LABEL}
        items={items}
        waText="Hi, I'm interested in a tour package. Please share details."
      >
        <HubSection
          title={`All ${rows.length} itineraries, priced and compared`}
          lead="Cheapest first, with a per-day figure — which is the only fair way to compare a two-day weekend against a ten-day Ladakh run."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              Every tour here is a <strong>private car with your own driver</strong> for the whole
              itinerary — not a shared coach — with fuel, tolls, parking and the nights stated
              included. Whole-trip prices run {inr(lo)} to {inr(hi)}, which works out at roughly{' '}
              <strong>{inr(perDayLo)} to {inr(perDayHi)} a day</strong>. The longer Himalayan
              trips sit at the top of that range because the driving is harder and covers more
              ground. Flights, trains and monument tickets are extra.
            </HubAnswer>
          </div>
          <HubTable
            caption="Tour packages by price, with per-day cost"
            headings={['Tour', 'Covers', 'Length', 'From', 'Per day', 'Type']}
            rows={rows.map((r) => [
              <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">{r.title}</Link>,
              r.covers || '—',
              r.duration || '—',
              <span key="p" className="font-bold text-amber-700">{r.priceText || inr(r.price)}</span>,
              r.days ? inr(Math.round(r.price / r.days)) : '—',
              r.category || '—',
            ])}
            minWidth={760}
            note="Starting prices for the published accommodation grade. Itineraries are a default rather than a fixed product — days can be added, destinations swapped, or the pace slowed."
          />
        </HubSection>
      </CategoryHubClient>

      {/* New-pages list, phase 5: every departing trip, by city. */}
      <section className="border-t border-slate-200 bg-slate-50" aria-labelledby="tours-by-city">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">By departure city</p>
          <h2 id="tours-by-city" className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">Tour packages from your city</h2>
          <p className="mt-2 max-w-3xl text-[15px] text-slate-600">Every package, yatra, same-day trip and round trip the site publishes from the city, on one page.</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {TOUR_HUB_CITY_SLUGS.map((c) => <li key={c}><Link href={`/tour-packages-from-${c}`} className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-amber-400">From {busHireCityName(c)}</Link></li>)}
          </ul>
        </div>
      </section>

      <HubFaq items={tourFaqs} />
    </>
  );
}
