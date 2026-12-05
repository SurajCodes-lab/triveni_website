import { notFound } from 'next/navigation';
import { getCorridorTripCost, getAllCorridorTripCostSlugs } from '@/utilis/corridorTripCostData';
import TripCostClient from '@/components/trip-cost/TripCostClient';
import { getCorridorNotes } from '@/utilis/corridorNotes';
import { getCorridorLinks } from '@/utilis/corridorLinks';
// All 44 pages in this family rendered no photograph. TripCostClient has
// always accepted a media prop; this page never passed one.
import { getCorridorTripCostMedia } from '@/utilis/tripCostMedia';
import DirectAnswer from '@/components/content/DirectAnswer';
import { deriveTripCostAnswer } from '@/utilis/directAnswers';
import { servedHref } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';

// Week 53. The end-to-end cost page — the one cost question the site answered in
// pieces and nowhere in whole. The distance page gives the fare, the toll page
// gives the toll, and nothing added them together or named the three charges
// that sit on top.
//
// Built only where a researched toll record AND a fare record both exist, and
// where no hand-written {destination}-trip-cost-from-delhi page already answers
// the same journey — 25 of those exist and duplicating them would be the same
// page twice. getAllCorridorTripCostSlugs filters on exactly that.

export const revalidate = 3600;

export async function generateStaticParams() {
  return getAllCorridorTripCostSlugs().map((route) => ({ route }));
}

export async function generateMetadata({ params }) {
  const { route } = await params;
  const t = getCorridorTripCost(route);
  if (!t) return {};

  const sedan = t.vehicles[0];
  const total = t.allInSedanDisplay;
  const title = tightenTitle(
    `${t.origin} to ${t.destination}: Fare + Toll ${total}`,
  );
  // Wrapped, because this is assembled from place names and so its length
  // varies with them: 9 of the 44 trip-cost pages crossed the 200-character
  // ceiling, "Statue of Unity to Ahmedabad" worst at 209. A literal can be
  // written to fit; a template has to be clamped.
  const description = tightenDescription(
    `What a ${t.origin} to ${t.destination} trip actually costs: ${sedan.display} cab fare for ` +
    `${t.km} km plus ${t.toll.car === null ? 'toll' : `₹${t.toll.car.toLocaleString('en-IN')} toll`} ` +
    `across ${t.toll.plazas.length} plaza${t.toll.plazas.length === 1 ? '' : 's'} = ${total}. ` +
    `Plus parking, state entry and the driver night allowance at actual. Call 7668570551.`,
  );

  return {
    title,
    description: tightenDescription(description),
    keywords: `${t.origin.toLowerCase()} to ${t.destination.toLowerCase()} trip cost, ${t.origin.toLowerCase()} ${t.destination.toLowerCase()} total cost by car, cab fare plus toll ${t.origin.toLowerCase()} ${t.destination.toLowerCase()}, how much does ${t.origin.toLowerCase()} to ${t.destination.toLowerCase()} cost, ${t.origin.toLowerCase()} to ${t.destination.toLowerCase()} by road budget`,
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL('https://www.trivenicabs.in'),
    alternates: { canonical: `/trip-cost/${route}` },
    openGraph: {
      title: `${t.origin} to ${t.destination}: Fare + Toll ${total}`,
      description: `Cab fare ${sedan.display} + toll across ${t.toll.plazas.length} plazas. The whole figure, honestly.`,
      type: 'website',
      locale: 'en_IN',
      url: `https://www.trivenicabs.in/trip-cost/${route}`,
      siteName: 'Triveni Cabs',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${t.origin} to ${t.destination}: Fare + Toll ${total}`,
      description: `Cab fare ${sedan.display} + toll. Plus the three charges at actual.`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

export default async function TripCostPage({ params }) {
  const { route } = await params;
  const t = getCorridorTripCost(route);
  if (!t) notFound();

  const answer = deriveTripCostAnswer(t);
  const sedan = t.vehicles[0];

  // Every link resolved against the build manifest, so none can 404 and each
  // appears automatically once its target exists.
  const links = [
    { label: `${t.origin} to ${t.destination} distance and fare`, href: servedHref(`/distance/${route}`) },
    { label: `${t.origin} to ${t.destination} toll breakdown`, href: servedHref(`/toll-cost/${route}`) },
    { label: `Book a one-way ${t.origin} to ${t.destination} cab`, href: servedHref(`/one-way-cab/${route}`) },
    { label: `${t.origin} to ${t.destination} round trip`, href: servedHref(`/round-trip/${route}`) },
    { label: 'How the rate card works', href: servedHref('/week-long-cab-hire-cost') },
    { label: 'Driver night charges explained', href: servedHref('/driver-night-charges-explained') },
    { label: 'FASTag and tolls on highway trips', href: servedHref('/fastag-and-tolls-on-highway-trips') },
  ].filter((l) => l.href);

  // Week 54 — rewritten after block attribution.
  //
  // This block was 28.4% of the page at 65% overlap with an unrelated corridor,
  // and the cause was not thin data: these answers already read the all-in
  // figure, the toll, the plaza count, the fuel figures and the state crossing.
  // The cause was REPETITION WITHIN THE PAGE. The sentence
  //
  //   "Parking, state entry and the driver night allowance are charged at
  //    actual on top and are not in that figure"
  //
  // appeared in the all-in answer, again in the "does the fare include toll"
  // answer, and a third time as a dedicated section — "The three charges we
  // will not put a number on" — which is 23.3% of the page and 86.8% identical
  // between corridors. Three statements of one policy on one page.
  //
  // It is now stated once, in the section built for it, and the answers point
  // at it instead of restating it. The space goes to the plaza list, which is
  // the most corridor-specific thing on the record and was only in a table.
  const plazas = (t.toll.plazas || []).filter((p) => p && p.name);
  const fastagPlazas = plazas.filter((p) => p.acceptsFASTag);
  const rupee = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const andList = (arr) => {
    const a = arr.filter(Boolean);
    if (a.length <= 1) return a[0] || '';
    if (a.length === 2) return `${a[0]} and ${a[1]}`;
    return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
  };

  const faqs = [
    {
      question: `How much does a ${t.origin} to ${t.destination} trip cost in total?`,
      answer:
        `${t.allInSedanDisplay} for a sedan: ${sedan.display} cab fare for the ${t.km} km plus ` +
        `${rupee(t.toll.car)} in toll across ${plazas.length} plaza` +
        `${plazas.length === 1 ? '' : 's'}${t.toll.estimate ? ' as a planning estimate' : ''}. ` +
        `${t.highway ? `The route is ${t.highway}${t.duration ? `, ${t.duration}` : ''}. ` : ''}` +
        `Three charges sit on top of that figure and are listed further down this page rather than ` +
        `being guessed at here.`,
    },
    plazas.length
      ? {
          question: `Which toll plazas are on the ${t.origin} to ${t.destination} route?`,
          answer:
            `${plazas.length} of them: ` +
            `${andList(
              plazas
                .slice(0, 6)
                .map(
                  (p) =>
                    `${p.name}${Number.isFinite(Number(p.location)) ? ` at ${p.location} km` : ''}` +
                    `${Number(p.carCost) ? `, ${rupee(p.carCost)} for a car` : ''}`
                )
            )}` +
            `${plazas.length > 6 ? `, and ${plazas.length - 6} more` : ''}. ` +
            `${fastagPlazas.length === plazas.length
              ? 'All of them take FASTag, so the driver does not queue for cash.'
              : fastagPlazas.length
                ? `${fastagPlazas.length} of the ${plazas.length} take FASTag; the rest are cash lanes.`
                : ''}`,
        }
      : null,
    {
      question: `What is the toll from ${t.origin} to ${t.destination}?`,
      answer:
        `${rupee(t.toll.car)} for a car and ${rupee(t.toll.suv || t.toll.car)} for an SUV, ` +
        `across ${plazas.length} plaza${plazas.length === 1 ? '' : 's'} over ${t.km} km — ` +
        `about ${rupee(Math.round((t.toll.car || 0) / Math.max(t.km, 1) * 100) / 100)} a kilometre. ` +
        `The driver pays each plaza on the road and the receipts are available, so you pay what the ` +
        `road charged rather than an estimate.` +
        (t.toll.estimate
          ? ' These figures are planning estimates built from the published plaza schedule rather than a notified tariff.'
          : ''),
    },
    {
      question: `Is it cheaper to drive myself from ${t.origin} to ${t.destination}?`,
      answer: t.fuel && t.fuel.petrol
        ? `On fuel alone, about ${rupee(t.fuel.petrol)} on petrol or ${rupee(t.fuel.diesel)} on diesel, ` +
          `plus the same toll — so roughly ${rupee((t.fuel.petrol || 0) + (t.toll.car || 0))} against ` +
          `${t.allInSedanDisplay} chauffeur-driven. ` +
          `The gap is not the whole story: that figure excludes the car itself, its wear, and ` +
          `${t.duration || 'the hours'} of your own driving.`
        : `Self-drive fuel plus the same toll is usually less than the chauffeur-driven fare, but it ` +
          `excludes the vehicle, the wear and the driving itself.`,
    },
    {
      question: `Is there a state entry charge on the ${t.origin} to ${t.destination} route?`,
      answer: t.crossing === null
        ? `A commercial vehicle entering another state pays that state a levy at or near the border. ` +
          `Ask us which states this route crosses and we will tell you before you travel.`
        : t.crossing.crosses
          ? `Yes. This route runs from ${t.crossing.from} into ${t.crossing.to}, so a state entry levy ` +
            `applies, set by the state government and charged at actual.`
          : `No, not for a locally registered vehicle: both ${t.origin} and ${t.destination} are in ` +
            `${t.crossing.from}. A vehicle registered in another state pays on entry.`,
    },
    t.vehicles && t.vehicles.length > 1
      ? {
          question: `What does the ${t.origin} to ${t.destination} trip cost in a bigger vehicle?`,
          answer:
            `${andList(
              t.vehicles.slice(0, 4).map((v) => `${v.name.split(' (')[0]} ${v.display}`)
            )} for the ${t.km} km, each at its published per-km rate. ` +
            `The toll rises too on anything above a car — ${rupee(t.toll.suv || t.toll.car)} rather ` +
            `than ${rupee(t.toll.car)} — because plazas charge by axle class, not by what you paid for the hire.`,
        }
      : null,
  ].filter(Boolean);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Outstation cab with end-to-end cost breakdown',
    name: `${t.origin} to ${t.destination} trip cost`,
    description: `The all-in cost of a ${t.origin} to ${t.destination} journey by car: cab fare, toll, and the charges billed at actual.`,
    areaServed: [
      { '@type': 'City', name: t.origin },
      { '@type': 'City', name: t.destination },
    ],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Triveni Cabs',
      telephone: '+91-7668570551',
      url: 'https://www.trivenicabs.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad',
        addressLocality: 'Agra',
        postalCode: '201007',
        addressCountry: 'IN',
      },
      ...getRatingAndReviews(),
    },
    offers: t.vehicles.map((v) => ({
      '@type': 'Offer',
      name: v.name,
      price: String(v.amount),
      priceCurrency: 'INR',
      description: `${v.name} for ${t.origin} to ${t.destination}, ${t.km} km. Toll, parking, state entry and driver allowance extra at actual.`,
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.trivenicabs.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${t.origin} to ${t.destination} trip cost`,
        item: `https://www.trivenicabs.in/trip-cost/${route}`,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <TripCostClient
        data={t}
        media={getCorridorTripCostMedia(route, { origin: t.origin, destination: t.destination })}
        corridorNotes={getCorridorNotes(route)}
        corridorLinks={getCorridorLinks(route, 'trip-cost').filter((l) => l.kind !== 'city')}
        links={links}
        shortAnswer={answer ? (
          <DirectAnswer heading={answer.heading} lead={answer.lead} facts={answer.facts} note={answer.note} />
        ) : null}
      />
      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.origin} to {t.destination} cost — common questions
          </h2>
          <div className="mt-7 space-y-5">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">{f.question}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
