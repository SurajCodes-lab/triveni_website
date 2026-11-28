/**
 * THE service catalogue. One list, used by the sitewide schema and by anything
 * that needs to enumerate what the business sells.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * The GMB listing now carries fourteen service lines with prices. The sitewide
 * LocalBusiness node carried six, three of which were tour packages and none of
 * which named the outstation minimum, the airport transfer or the corporate
 * work. Google compares the services on the listing against what the site
 * publishes about itself, so a listing offering fourteen services and a site
 * offering six is a weaker pair than either would be alone.
 *
 * Keeping the two in step by hand is what produced the rate drift this file is
 * written to prevent: before Week 58 the tempo offer in the root layout
 * declared price "20" while its own description read "starting ₹24/km", on
 * every page of the site. So every per-kilometre figure here is read from the
 * rate card and the fare engine rather than typed.
 *
 * WHAT IS DELIBERATELY ABSENT
 * ---------------------------
 * The 4 hr / 40 km local package. The site quotes it at ₹1,799 on the
 * local-taxi family and ₹2,200 on the city pages and the dedicated page, and
 * until that is settled publishing either figure sitewide would contradict the
 * other half of the site. Every other line here is unambiguous.
 *
 * PRICE SEMANTICS
 * ---------------
 * `from` means the lowest figure the site actually publishes anywhere for that
 * service, so the claim is true across all 50+ cities rather than only in the
 * NCR. A GMB listing quoting the NCR figure is not a contradiction: it is
 * area-specific, and the area it describes is dearer than the floor.
 *
 * Lines with no price carry none. An Offer with an invented number is worse
 * than an Offer without one.
 */
import { PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';

/** Lowest published figures for the hourly packages, across the local-taxi family. */
const LOCAL_PACKAGE_FLOOR = {
  eightHour: 2499,
  twelveHour: 3499,
  fullDay: 3999,
};

/**
 * The catalogue. `category` mirrors the GMB category the line sits under, so the
 * two can be compared side by side without translation.
 */
export const SERVICE_CATALOG = [
  {
    name: 'One-Way Outstation Cab',
    category: 'Taxi service',
    description: `One-way intercity drop, charged per kilometre from ₹${PER_KM.sedan}/km with a ${OUTSTATION_MIN_KM} km per day minimum. No return fare.`,
    price: PER_KM.sedan,
    unit: 'per kilometer',
  },
  {
    name: 'Round-Trip Outstation Cab',
    category: 'Taxi service',
    description: `Return intercity hire from ₹${PER_KM.sedan}/km in a sedan and ₹${PER_KM.suv}/km in an SUV, with a ${OUTSTATION_MIN_KM} km per day minimum.`,
    price: PER_KM.sedan,
    unit: 'per kilometer',
  },
  {
    name: 'Local Taxi — 8 Hours / 80 km',
    category: 'Taxi service',
    description: `Eight-hour local package including eighty kilometres, from ₹${LOCAL_PACKAGE_FLOOR.eightHour} in an AC sedan.`,
    price: LOCAL_PACKAGE_FLOOR.eightHour,
  },
  {
    name: 'Local Taxi — 12 Hours / 120 km',
    category: 'Taxi service',
    description: `Twelve-hour local package including a hundred and twenty kilometres, from ₹${LOCAL_PACKAGE_FLOOR.twelveHour} in an AC sedan.`,
    price: LOCAL_PACKAGE_FLOOR.twelveHour,
  },
  {
    name: 'Local Taxi — Full Day, 24 Hours',
    category: 'Taxi service',
    description: `Twenty-four hour local hire from ₹${LOCAL_PACKAGE_FLOOR.fullDay} in an AC sedan.`,
    price: LOCAL_PACKAGE_FLOOR.fullDay,
  },
  {
    name: 'Delhi Airport Transfer — IGI T1, T2 and T3',
    category: 'Airport shuttle service',
    description: 'Fixed-fare pickup and drop at all three Delhi IGI terminals, flight tracked, with waiting time included.',
  },
  {
    name: 'Sedan Car Rental — Swift Dzire',
    category: 'Car rental agency',
    description: `Four-passenger AC sedan with driver, from ₹${PER_KM.sedan}/km.`,
    price: PER_KM.sedan,
    unit: 'per kilometer',
  },
  {
    name: 'SUV Car Rental — Ertiga',
    category: 'Car rental agency',
    description: `Six to seven passenger AC SUV with driver, from ₹${PER_KM.suv}/km.`,
    price: PER_KM.suv,
    unit: 'per kilometer',
  },
  {
    name: 'Innova Crysta with Driver',
    category: 'Car rental agency',
    description: `Seven-seater Innova Crysta with driver, from ₹${PER_KM.innova}/km.`,
    price: PER_KM.innova,
    unit: 'per kilometer',
  },
  {
    name: 'Tempo Traveller Rental — 12 to 26 Seater',
    category: 'Car rental agency',
    description: `Twelve to twenty-six seater AC Tempo Traveller with driver, from ₹${PER_KM.tempo}/km.`,
    price: PER_KM.tempo,
    unit: 'per kilometer',
  },
  {
    name: 'Force Urbania Rental — 12 to 17 Seater',
    category: 'Car rental agency',
    description: `Luxury Force Urbania van, twelve to seventeen seats, from ₹${rateFrom('urbania', 12)}/km.`,
    price: rateFrom('urbania', 12),
    unit: 'per kilometer',
  },
  {
    name: 'Wedding Car Rental',
    category: 'Chauffeur service',
    description: 'Decorated sedans, SUVs and luxury cars for weddings, with baraat Tempo Travellers. Priced per day on the venue and vehicle.',
  },
  {
    name: 'Corporate and Employee Transport',
    category: 'Chauffeur service',
    description: 'Monthly chauffeur-driven cars, employee pickup and drop, and event transport, with GST invoicing.',
  },
  {
    name: 'Char Dham Yatra by Car',
    category: 'Tour operator',
    description: 'Multi-day Char Dham pilgrimage by sedan, SUV or Tempo Traveller, with driver, stays and the full circuit planned.',
  },
  {
    name: 'Same-Day Agra Tour from Delhi',
    category: 'Tour operator',
    description: 'Taj Mahal and Agra Fort in one day from Delhi, by private car with driver.',
  },
  {
    name: 'Rajasthan and Himachal Tour Packages',
    category: 'Tour operator',
    description: 'Multi-day circuits across Rajasthan, Himachal and Uttarakhand by private car with driver.',
  },
];

/**
 * The catalogue as a schema.org OfferCatalog.
 *
 * An Offer with no price is emitted without price fields rather than with a
 * zero or a guess: Google drops an incomplete Offer, and it penalises a wrong
 * one.
 */
export function offerCatalogSchema() {
  return {
    '@type': 'OfferCatalog',
    name: 'Taxi, Car Rental and Tour Services',
    itemListElement: SERVICE_CATALOG.map((s) => {
      const offer = {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          serviceType: s.category,
          description: s.description,
          provider: { '@id': 'https://www.trivenicabs.in/#localbusiness' },
        },
      };
      if (s.price) {
        offer.price = String(s.price);
        offer.priceCurrency = 'INR';
        offer.priceSpecification = {
          '@type': 'UnitPriceSpecification',
          price: String(s.price),
          priceCurrency: 'INR',
          ...(s.unit ? { unitText: s.unit } : {}),
        };
      }
      return offer;
    }),
  };
}

export default SERVICE_CATALOG;
