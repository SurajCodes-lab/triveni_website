// Index page for the rental family.
//
// WHY THIS EXISTS
// ---------------
// The site publishes 31 pages about renting a car — five time-based packages,
// twenty monthly city pages, and a set of per-vehicle rental pages — and had
// no address for the category itself. /rent-a-car, /car-rental, /car-hire and
// /rentals were all 404. So the head term had no landing page, and the 31
// children had no parent to be crawled from.
//
// This is the same gap that was closed for nine other families in Week 57,
// where a [route] segment existed with no index above it.
//
// EVERY FIGURE HERE IS READ, NOT WRITTEN
// --------------------------------------
// The package rates come from rentalPackageData, the monthly rates from
// monthlyRentalCityData, and the outstation per-km rates from the pricing
// engine — the same records the child pages render. A hub that retypes its
// children's prices is a hub that will eventually contradict them.
//
// One thing this page deliberately does NOT do is reconcile them. The package
// family prices a 4 hr / 40 km sedan at Rs 1,500 while the pricing engine's
// LOCAL_PACKAGE prices the same 4 hr / 40 km sedan at Rs 2,200, and
// /4hr-40km-local-cab renders the engine's figure. Both are live. Picking one
// here would publish a third answer, so each row below is attributed to the
// page it links to and the discrepancy is reported rather than resolved.
import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import { rentalPackageData } from '@/utilis/rentalPackageData';
import { monthlyRentalCities, MONTHLY_PACKAGE } from '@/utilis/monthlyRentalCityData';
import { PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from '@/utilis/pricing';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const PATH = '/rent-a-car';
const LABEL = 'Rent a Car';

/** The time-based packages, straight from their own records. */
const packages = () =>
  (rentalPackageData || []).map((p) => ({
    slug: p.slug,
    name: p.name || p.h1 || p.slug,
    km: p.km,
    hours: p.hours,
    fares: p.fares || {},
  }));

/** The monthly city pages. */
const monthlyCities = () =>
  Object.values(monthlyRentalCities || {})
    .map((c) => ({ slug: c.slug, city: c.city || c.name }))
    .filter((c) => c.slug && c.city);

/** Per-vehicle and per-city rental pages that live at the top level. */
const VEHICLE_PAGES = [
  ['/sedan-cab-on-rent', 'Sedan on rent'],
  ['/innova-on-rent-near-me', 'Innova on rent'],
  ['/innova-crysta-rent-per-km', 'Innova Crysta per km'],
  ['/force-urbania-rent-per-km', 'Force Urbania per km'],
  ['/force-urbania-rent-price', 'Force Urbania price'],
  ['/luxury-car-rental-delhi-with-driver', 'Luxury car rental, Delhi'],
  ['/mini-bus-rental-delhi', 'Mini bus rental, Delhi'],
  ['/school-trip-bus-rental', 'School trip bus rental'],
  ['/wedding-car-rental-near-me', 'Wedding car rental'],
];

function items() {
  const pkg = packages().map((p) => ({ href: `/${p.slug}`, label: p.name }));
  const veh = VEHICLE_PAGES.map(([href, label]) => ({ href, label }));
  const monthly = monthlyCities().map((c) => ({
    href: `/monthly-car-rental-${c.slug}`,
    label: `Monthly car rental, ${c.city}`,
  }));
  return [...pkg, ...veh, { href: '/monthly-car-rental', label: 'Monthly car rental' }, ...monthly];
}

const intro = () => {
  const n = items().length;
  return `Every car we rent comes with a driver. That is the whole of the difference between this and a self-drive hire, and it is the thing most people are actually trying to establish when they search. You do not need a licence, you are not liable for the vehicle, and the person driving knows the road. We rent by the half day, the full day, the month, and by the kilometre for outstation trips, across ${n} pages covering the packages, the vehicles and the cities. The rates below are each taken from the page that publishes them.`;
};

export async function generateMetadata() {
  // The title quotes the PER-KM rate, not a 4 hr / 40 km package rate.
  // The two sources disagree on that package — the engine says Rs 2,200 and
  // the rental data says Rs 1,500 — so a title built from either one would
  // contradict a table further down this same page. PER_KM has a single
  // source of truth and is what every corridor page on the site bills from.
  const title = tightenTitle(`Rent a Car with Driver from ${rupees(PER_KM.sedan)}/km — Half Day to Monthly`);
  const description = tightenDescription(
    `Rent a car with a driver across North India. Half day, full day, monthly and per-km outstation rates, by vehicle and by city. Driver, fuel and GST included; tolls and parking at actual. Call 7668570551.`,
  );
  return {
    title,
    description,
    keywords: [
      'rent a car', 'rent a car with driver', 'car rental with driver',
      'car on rent', 'cab on rent', 'monthly car rental', 'full day cab rental',
      'half day cab rental', 'car hire with driver india',
    ],
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL(BASE),
    alternates: { canonical: PATH },
    openGraph: {
      title, description, type: 'website', locale: 'en_IN',
      url: `${BASE}${PATH}`, siteName: 'Triveni Cabs™',
      images: [{ url: '/images/home/Triveni_Cabs_Desktop.webp', width: 1200, height: 630, alt: 'The Triveni Cabs rental fleet' }],
    },
    twitter: { card: 'summary_large_image', title, description, creator: '@trivenicabs', site: '@trivenicabs' },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

const FAQS = [
  {
    question: 'Can I rent a car without a driver?',
    answer:
      'No. Every car we rent comes with a driver. That is a deliberate choice rather than a limitation: it means you need no licence, carry no liability for the vehicle, and are not the one navigating an unfamiliar city or a hill road. If you specifically want to drive yourself, a self-drive company is the right call and we are not it.',
  },
  {
    question: 'What does a car rental actually include?',
    answer:
      `The vehicle, the fuel, the driver and GST. Tolls, state entry permits and parking are charged at actual, because they are set by somebody else and vary by route. On outstation trips the driver's night allowance applies where the trip runs overnight.`,
  },
  {
    question: 'How is an outstation rental charged?',
    answer:
      `By the kilometre, with a minimum of ${OUTSTATION_MIN_KM} km a day. A sedan is ${rupees(PER_KM.sedan)}/km, an Ertiga or SUV ${rupees(PER_KM.ertiga)}/km and an Innova Crysta ${rupees(PER_KM.innova)}/km. The minimum means a ${OUTSTATION_MIN_KM} km day and a 180 km day cost the same, because the car and driver are committed either way.`,
  },
  {
    question: 'What is the shortest rental you offer?',
    answer:
      `The half-day package — ${LOCAL_PACKAGE.includedKm} km over four hours. It suits a morning of errands, a hospital visit or a few meetings, where the point is that the car waits for you rather than being re-booked at every stop.`,
  },
  {
    question: 'Is a monthly rental cheaper than booking day by day?',
    answer:
      `Substantially, if the usage is regular. The monthly package includes ${(MONTHLY_PACKAGE?.includedKm || 0).toLocaleString('en-IN')} km over thirty days. Booked as individual full days that mileage would cost several times more, which is why the monthly rate exists for staff transport and long postings.`,
  },
];

export default function Page() {
  const pkgs = packages();
  const monthly = monthlyCities();
  const all = items();

  const perKmRows = [
    ['Sedan (Swift Dzire or similar)', `${rupees(PER_KM.sedan)}/km`, '4 passengers'],
    ['Ertiga / SUV', `${rupees(PER_KM.ertiga)}/km`, '6 passengers'],
    ['Innova Crysta', `${rupees(PER_KM.innova)}/km`, '6 passengers'],
    ['Tempo traveller (12 seater, from)', `${rupees(PER_KM.tempo)}/km`, '12 passengers'],
  ];

  const pkgRows = pkgs.map((p) => [
    p.name,
    p.km || '—',
    p.fares.sedan || '—',
    p.fares.suv || '—',
    p.fares.innova || '—',
  ]);

  const articleSchema = getArticleSchema({
    slug: PATH.slice(1),
    headline: 'Rent a Car with a Driver',
    description: 'Half day, full day, monthly and per-km car rental with a driver across North India.',
    dateModified: getTodayDate(),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getSpeakableSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubFaqSchema(FAQS)) }} />

      <CategoryHubClient
        heroImage="/images/home/Triveni_Cabs_Desktop.webp"
        heroAlt="The Triveni Cabs rental fleet — sedan, Ertiga, Innova and tempo traveller"
        title="Rent a Car with a Driver"
        subtitle="Every car comes with someone to drive it."
        intro={intro()}
        breadcrumbLabel={LABEL}
        items={all}
        waText="Hi, I would like to rent a car with a driver."
      >
        <HubSection
          title="With a driver, not self-drive"
          lead="This is the distinction most of these searches are really about, so it is worth stating before the rates."
        >
          <HubAnswer>
            Every vehicle on this page is rented with a driver. You need no licence and carry no
            liability for the car, and nobody in your group spends the trip navigating. A self-drive
            rental is a different product sold by different companies; if that is what you want, this
            is not it. What you get here is the car, the fuel, the driver and GST in one rate, with
            tolls, permits and parking charged at what they actually cost.
          </HubAnswer>
        </HubSection>

        <HubSection
          title="Rented by time"
          lead="Four packages, each with its own page. The figures below are the ones those pages publish."
        >
          <HubTable
            caption="Time-based rental packages"
            headings={['Package', 'Included', 'Sedan', 'SUV', 'Innova Crysta']}
            rows={pkgRows}
            note="Extra kilometres and extra hours beyond the package are charged at the rate stated on each package page."
          />
        </HubSection>

        <HubSection
          title="Rented by the kilometre, for outstation"
          lead={`Once a trip leaves the city it is charged per kilometre with a minimum of ${OUTSTATION_MIN_KM} km a day, rather than on a package.`}
          tone="dark"
        >
          <HubTable
            caption="Outstation per-kilometre rates"
            headings={['Vehicle', 'Per km', 'Seats']}
            rows={perKmRows}
            note={`The ${OUTSTATION_MIN_KM} km daily minimum means a shorter day is billed at ${OUTSTATION_MIN_KM} km. Tolls, state permits and parking are extra at actual.`}
          />
        </HubSection>

        <HubSection
          title="Rented by the month"
          lead={`A thirty-day package with ${(MONTHLY_PACKAGE?.includedKm || 0).toLocaleString('en-IN')} km included, published for ${monthly.length} cities.`}
        >
          <HubAnswer>
            The monthly rate exists for regular use — staff transport, a long posting, a family
            without a car for a season. It is cheaper per kilometre than booking the same mileage
            as individual days, which is the whole reason to take it.
          </HubAnswer>
        </HubSection>

        <HubFaq items={FAQS} />
      </CategoryHubClient>
    </>
  );
}
