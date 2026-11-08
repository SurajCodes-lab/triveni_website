/**
 * The local-business identity node.
 *
 * Week 57. A sitewide read found 784 pages carrying no LocalBusiness or
 * TaxiService declaration at all — 346 city and corridor pages, 168 blog
 * articles, 108 event transport pages, 82 tours-with-guide pages, every one of
 * the 36 tour packages, and the vehicles and religious-tours families entire.
 *
 * For a city-based cab company this is the cheapest gap on the site and
 * probably the most valuable. Without it a page reads as an article about
 * taxis; with it, a named business with a phone number, an address and a
 * service area stands behind it. It is also the single largest determinant of
 * whether an assistant composing an answer can name the business at all rather
 * than describing an anonymous page.
 *
 * THE ONE RULE HERE: a wrong location is a worse signal than a missing one.
 *
 * `generateLocalBusinessSchema` always emits the head-office coordinates in
 * Agra and only swaps `addressLocality`, so a Rishikesh page built with it
 * claims to sit at 27.17, 78.01 — a Rishikesh address at Agra's coordinates,
 * which is a contradiction rather than a localisation. So this builder emits
 * GeoCoordinates ONLY for a city in CITY_GEO_COORDS, and for anything else
 * emits the service area and no coordinates whatsoever.
 *
 * The rating is included because it is the client-supplied, verified figure;
 * see business-rating.js for why that number and not the site's own claim.
 */
import { COMPANY_INFO, BASE_URL, SITE_CONFIG, CITY_GEO_COORDS } from './constants';
import { ratingAndReviews } from './business-rating';

/** Resolve a city name to its coordinates, case- and spacing-insensitively. */
function coordsFor(city) {
  if (!city) return null;
  const want = String(city).trim().toLowerCase();
  for (const [name, c] of Object.entries(CITY_GEO_COORDS)) {
    if (name.toLowerCase() === want) return { name, ...c };
  }
  return null;
}

/**
 * Build the identity node for a page.
 *
 * @param {string}   city        the city this page is about, if it has one
 * @param {string}   url         the page's absolute URL, used for @id
 * @param {string}   serviceName optional label for the service offered here
 * @param {string[]} alsoServes  extra service-area names (e.g. a corridor's far end)
 */
export function localIdentityNode({ city, url, serviceName, alsoServes = [] } = {}) {
  const geo = coordsFor(city);

  // The service area is what the page is actually about. It is always safe to
  // state, which is what makes it the right fallback when coordinates are not.
  const areaNames = [city, ...alsoServes].filter(Boolean);
  const areaServed = areaNames.length
    ? areaNames.map((n) => ({ '@type': 'City', name: n }))
    : [{ '@type': 'AdministrativeArea', name: 'North India' }];

  const node = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    '@id': url ? `${url}#business` : `${BASE_URL}/#localbusiness`,
    name: COMPANY_INFO.name,
    url: url || BASE_URL,
    telephone: COMPANY_INFO.phone.primary,
    email: COMPANY_INFO.email.primary,
    image: `${BASE_URL}${SITE_CONFIG.logoUrl}`,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      // The registered address does not move with the page. Only a page whose
      // city is genuinely known gets that city as its locality; everything else
      // keeps the real one rather than inventing a branch.
      streetAddress: COMPANY_INFO.address.streetAddress,
      addressLocality: geo ? geo.name : COMPANY_INFO.address.addressLocality,
      addressRegion: COMPANY_INFO.address.addressRegion,
      postalCode: COMPANY_INFO.address.postalCode,
      addressCountry: COMPANY_INFO.address.addressCountry,
    },
    areaServed,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    ...ratingAndReviews(),
  };

  // Coordinates only when they are this page's own. No fallback: see above.
  if (geo) {
    node.geo = { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng };
  }
  if (serviceName) {
    node.serviceType = serviceName;
  }
  return node;
}

/** Convenience: the node already serialised for a <script type="application/ld+json">. */
export function localIdentityJson(options) {
  return JSON.stringify(localIdentityNode(options));
}
