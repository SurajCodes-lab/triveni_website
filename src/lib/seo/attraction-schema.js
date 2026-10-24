/**
 * TouristAttraction markup for the attraction guides.
 *
 * WHY THIS EXISTS (Week 54)
 * -------------------------
 * The attraction cluster is the single largest block of impressions on the
 * site - 965,003 in the quarter, 15% of everything - converting at 0.27%.
 * Measured against the built HTML, every one of those pages carried:
 *
 *   BlogPosting, FAQPage, HowTo, BreadcrumbList, TaxiService, Offer,
 *   OpeningHoursSpecification, AggregateRating, City, AdministrativeArea
 *
 * and not one node describing the monument the page is about. That
 * OpeningHoursSpecification and those six Offers belong to Triveni Cabs. The
 * `about` array pointed at the *city* - "this article is about Delhi" - on a
 * page titled "Akshardham Temple Delhi". So a page answering "akshardham
 * timings" was telling Google its opening hours were a cab company's.
 *
 * Every fact below is already published in prose on the page and already held
 * as structured data in attractionBlogs.js (`attractionData`). Nothing here is
 * new information and nothing is inferred - it is the same claim the visitor
 * reads, in a form a machine can read.
 *
 * WHAT IT REFUSES
 * ---------------
 * The data is human-written, and several shapes cannot become a clock time or
 * a price without guessing. Each is dropped rather than approximated:
 *
 *   "30 minutes before sunrise"   -> no openingHours. Varies daily by date and
 *                                    latitude; any fixed time would be wrong.
 *   "November to April (winter    -> no openingHours. Kedarnath is shut half
 *     closure)"                      the year, and a weekly Mon-Sun schedule
 *                                    would assert it is open in January.
 *   timings with no open/close    -> no openingHours. The hill-station and
 *     pair                           pilgrimage posts list per-site hours
 *                                    (mall road, ghats, aarti) and have no
 *                                    single opening time for the destination.
 *   camera / audioGuide / vehicle -> add-ons, not admission. Pricing a page at
 *                                    "Rs 50" when that is the camera charge is
 *                                    worse than pricing nothing.
 *   "Free (Boating: Rs 200-500)"  -> a sub-attraction, not an entry tier.
 *
 * A partial node is fine. An attraction with geo and tickets but no hours is
 * still a correctly described entity. A wrong opening time is a wrong fact
 * published in the one format built to be taken on trust.
 */
import { parseLeadingNumber } from '@/utilis/parseLeadingNumber';
import { extractEntityName } from '@/lib/seo/serp-ctr';

const SITE = 'https://www.trivenicabs.in';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * closedOn, hand-classified. There are exactly eight distinct values across the
 * attraction posts and they are listed here rather than parsed, because a
 * regex that reads "Open all days (except Holi)" and "November to April (winter
 * closure)" the same way is precisely the bug this file exists to avoid.
 *
 *   null  -> emit no opening hours at all
 *   []    -> open every day
 *   [day] -> open every day except these
 */
const CLOSED_ON = {
  'open all days': [],
  never: [],
  'holi festival day': [], // one festival day a year; the weekly schedule holds
  'open all days (except holi)': [],
  friday: ['Friday'],
  monday: ['Monday'],
  'november to april (winter closure)': null, // seasonal - see WHAT IT REFUSES
};

/** An all-day site: "24 hours", "Open 24 hours (shops 9 AM - 10 PM)", "24/7". */
const ALL_DAY = /^(?:open\s+)?24\s*(?:hours?\b|\/\s*7\b)/i;

/** Restricted access: Lake Palace is a working hotel, not a public monument. */
const GUESTS_ONLY = /\bhotel\s+guests?\b|\bguests?\s+only\b|\bresidents?\s+only\b/i;

/**
 * "7:00 AM" -> "07:00". Returns null when there is no clock time to read.
 *
 * Takes the FIRST clock time anywhere in the string rather than requiring one
 * at the start. That reads this data correctly in every shape it comes in:
 *
 *   "7:00 AM"                      -> 07:00
 *   "5:30 PM (Last entry 5:00 PM)" -> 17:30  the headline time, not the note
 *   "Last entry 6:30 PM"           -> 18:30  the only time in the field
 *   "Sunrise (approx 6:00 AM)"     -> 06:00  the source's own approximation
 *   "30 minutes before sunrise"    -> null   no clock time exists to read
 *   "Sunrise"                      -> null   likewise
 *
 * Anchoring at the start instead dropped thirteen of the thirty-one pages,
 * Akshardham among them - the largest page in the cluster - because its close
 * field reads "Last entry 6:30 PM". Taking the clock time out of a field named
 * `close` is reading the data as written; inventing one is not, which is why
 * "30 minutes before sunrise" still refuses.
 */
export function toIso24(value) {
  const s = String(value ?? '').trim();
  if (!s) return null;
  if (ALL_DAY.test(s)) return '00:00';
  const m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b/i);
  if (!m) return null;
  let hour = parseInt(m[1], 10);
  const minute = m[2] ? parseInt(m[2], 10) : 0;
  if (hour < 1 || hour > 12 || minute > 59) return null;
  const pm = m[3].toUpperCase() === 'PM';
  if (hour === 12) hour = 0;
  if (pm) hour += 12;
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

/**
 * Entry tiers only. Every other entryFee key is an add-on (camera, audioGuide,
 * vehicle) or a separately ticketed sub-attraction (palaceMuseum, jeepsafari,
 * zoo), and pricing a page at the camera charge is worse than pricing nothing.
 *
 * `temple` and `exhibition` are here for Akshardham, the only post using them
 * and the largest page in the cluster. Its fee block is {temple: "Free",
 * exhibition: "Rs 260 ...", musicalFountain: ...} with no indian/foreign keys,
 * so the standard tiers alone left it with no price at all. Both are published
 * together deliberately: the temple is genuinely free to enter, but publishing
 * only that would set isAccessibleForFree and bury the ticketed exhibition the
 * page is largely about.
 */
const FEE_TIERS = [
  ['indian', 'Indian nationals'],
  ['foreign', 'Foreign nationals'],
  ['saarc', 'SAARC and BIMSTEC nationals'],
  ['children', 'Children'],
  ['student', 'Students'],
  ['temple', 'Temple entry'],
  ['exhibition', 'Exhibition'],
];

export function buildOffers(entryFee) {
  if (!entryFee) return [];
  const offers = [];
  for (const [key, label] of FEE_TIERS) {
    const raw = entryFee[key];
    if (raw === undefined || raw === null) continue;
    const text = String(raw).trim();
    if (!text) continue;

    let price;
    if (/^free\b/i.test(text)) {
      price = 0; // "Free", "Free (below 15 years)"
    } else if (text.includes('₹')) {
      // Leading figure from the first rupee sign: "Rs 50 (+Rs 200 for the main
      // mausoleum, optional)" is a 50 ticket with an optional extra, not 250.
      price = parseLeadingNumber(text.slice(text.indexOf('₹')));
    } else {
      continue; // prose with no figure - skip the tier rather than guess
    }
    if (price === null || !Number.isFinite(price)) continue;

    offers.push({
      '@type': 'Offer',
      name: label,
      price: String(price),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      // Deliberately no `url` and no `seller`. The ticket is sold at the gate
      // by the site's own authority; naming us would read as our offer.
    });
  }
  return offers;
}

export function buildOpeningHours(timings) {
  if (!timings) return [];
  // A site open to its own guests only has no public opening hours to publish.
  if (GUESTS_ONLY.test(`${timings.open ?? ''} ${timings.close ?? ''}`)) return [];

  const openIso = toIso24(timings.open);
  // An all-day site needs no close time: "24/7 (living fort)" leaves `close`
  // empty because there is nothing to put in it.
  const allDay = ALL_DAY.test(String(timings.open ?? '').trim());
  const closeIso = allDay ? '23:59' : toIso24(timings.close);
  if (!openIso || !closeIso) return [];

  const key = String(timings.closedOn ?? '').trim().toLowerCase();
  // An unrecognised closedOn is unknown, not "open all week".
  if (!(key in CLOSED_ON)) return [];
  const closedDays = CLOSED_ON[key];
  if (closedDays === null) return [];

  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAYS.filter((d) => !closedDays.includes(d)).map((d) => `https://schema.org/${d}`),
      opens: openIso,
      closes: closeIso,
    },
  ];
}

/**
 * The specific schema.org type, where the post declares one. Posts carrying no
 * attractionType stay a plain TouristAttraction - the alternative is reading
 * the type out of the slug, which is a guess dressed up as data.
 */
const TYPE_MAP = {
  temple: 'PlaceOfWorship',
  gurudwara: 'PlaceOfWorship',
  pilgrimage: 'PlaceOfWorship',
  monument: 'LandmarksOrHistoricalBuildings',
  fort: 'LandmarksOrHistoricalBuildings',
  palace: 'LandmarksOrHistoricalBuildings',
  // hill-station and wildlife have no close schema.org equivalent that is not
  // a stretch (a hill station is not a `Mountain`), so they stay generic.
};

/** "delhi" -> "Delhi". The post's `city` is a slug, not a display name. */
function displayCity(city) {
  return String(city || '')
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function absolute(src) {
  const s = String(src || '');
  if (/^https?:\/\//i.test(s)) return s;
  return `https://www.trivenicabs.in${s.startsWith('/') ? '' : '/'}${s}`;
}

/**
 * ONE ENTITY, ONE NODE.
 *
 * Four monuments have two posts each - a complete guide and a history/ticket
 * angle - and the two posts DISAGREE about the facts:
 *
 *   Qutub Minar   closes 5:00 PM, Rs 35 / Rs 550  vs  9:00 PM, Rs 40 / Rs 600
 *   Agra Fort     6am-6pm, closed Friday, Rs 40   vs  Sunrise-Sunset, open all days, Rs 50
 *   Amber Fort    Rs 100 / Rs 500                 vs  Rs 50 / Rs 550
 *   City Palace   Rs 75 + Rs 190                  vs  Rs 300 / Rs 700
 *
 * In prose that is a content-accuracy problem. Emitted as schema it is a worse
 * one: two TouristAttraction nodes for one real-world monument, each asserting
 * a different closing time and ticket price, published by the same site. An
 * entity resolver has no way to choose, and the contradiction becomes
 * machine-readable rather than merely present.
 *
 * So the full node is emitted on the PRIMARY post only, and the sibling
 * references the same @id instead of describing the monument again. One
 * identifier, one description, two articles pointing at it - which is what @id
 * is for.
 *
 * The primary is chosen by the same rule the listing builder already uses on
 * these same groups (serp-ctr.js: complete-guide, or a -guide-YYYY suffix), so
 * the two agree by construction. Note this picks the primary by slug
 * convention, NOT by which figures are correct - that cannot be settled from
 * the repo and is recorded as an open data question.
 */
let primaryByEntity = null;

function entityNameFor(post) {
  const data = post && post.attractionData;
  if (!data) return null;
  const name =
    data.name || post.attractionName || extractEntityName(post.metaTitle || post.title);
  return name && String(name).trim().length >= 3 ? String(name).trim() : null;
}

function primarySlugFor(post, allPosts) {
  if (!Array.isArray(allPosts) || !allPosts.length) return post && post.slug;
  if (!primaryByEntity) {
    const groups = new Map();
    for (const p of allPosts) {
      if (!p || !p.slug || !p.attractionData) continue;
      const name = entityNameFor(p);
      if (!name) continue;
      const key = name.toLowerCase();
      if (!groups.has(key)) groups.set(key, []);
      if (!groups.get(key).includes(p.slug)) groups.get(key).push(p.slug);
    }
    primaryByEntity = new Map();
    for (const [key, slugs] of groups) {
      const primary = slugs.find((sl) => /complete-guide|-guide-20\d\d$/.test(sl)) || slugs[0];
      primaryByEntity.set(key, primary);
    }
  }
  const name = entityNameFor(post);
  return name ? primaryByEntity.get(name.toLowerCase()) || post.slug : post.slug;
}

/**
 * The @id of the attraction a post is about, wherever its full node lives. The
 * primary and its sibling return the SAME id, so `about` on either article
 * points at one entity.
 */
export function getAttractionId(post, allPosts) {
  if (!entityNameFor(post)) return null;
  return `${SITE}/blog/${primarySlugFor(post, allPosts)}#attraction`;
}

/**
 * Build the node. Returns null when the post is not an attraction guide, so the
 * caller renders nothing rather than an empty node.
 *
 * @param {object} post an entry from attractionBlogPosts
 * @returns {object|null}
 */
export function getAttractionSchema(post, allPosts) {
  const data = post?.attractionData;
  if (!data) return null;

  // The post's own title is an SEO listing, not an entity name: "Qutub Minar
  // Timings, Entry Fee & Tips (2026)". extractEntityName already cuts a title
  // back to the thing it is about, and is what the listing builder uses to spot
  // two posts covering one monument - so the schema and the titles agree on the
  // entity by construction rather than by coincidence.
  const name = entityNameFor(post);
  if (!name) return null;

  // A sibling post describes no monument of its own. See ONE ENTITY, ONE NODE.
  if (primarySlugFor(post, allPosts) !== post.slug) return null;

  const specific = TYPE_MAP[String(post.attractionType || '').toLowerCase()];
  const url = `${SITE}/blog/${post.slug}`;

  const offers = buildOffers(data.entryFee);
  const hours = buildOpeningHours(data.timings);
  const coords = data.coordinates || post.coordinates;
  const hasGeo =
    coords && Number.isFinite(Number(coords.latitude)) && Number.isFinite(Number(coords.longitude));

  return {
    '@context': 'https://schema.org',
    '@type': specific ? ['TouristAttraction', specific] : 'TouristAttraction',
    '@id': `${url}#attraction`,
    name,
    ...(post.description || post.excerpt
      ? { description: String(post.description || post.excerpt) }
      : {}),
    ...(data.location
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: String(data.location),
            ...(post.city ? { addressLocality: displayCity(post.city) } : {}),
            addressCountry: 'IN',
          },
        }
      : {}),
    ...(hasGeo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: Number(coords.latitude),
            longitude: Number(coords.longitude),
          },
        }
      : {}),
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    ...(offers.length ? { offers } : {}),
    // True only when every published entry tier is free. Akshardham's temple is
    // free and its exhibition is ticketed, so it is correctly absent there.
    ...(offers.length && offers.every((o) => o.price === '0') ? { isAccessibleForFree: true } : {}),
    // Lake Palace is a working Taj hotel reachable only by its own boat. Claiming
    // public access for it would be wrong, and it is the one entry here where
    // the timings field says so ("24 hours (hotel guests)").
    publicAccess: !GUESTS_ONLY.test(
      `${(data.timings || {}).open ?? ''} ${(data.timings || {}).close ?? ''}`
    ),
    ...(post.image ? { image: absolute(post.image) } : {}),
    // The page is the article; the attraction is its subject. subjectOf points
    // back at the BlogPosting without claiming the monument's site is ours.
    subjectOf: { '@id': `${url}#article` },
  };
}

export default getAttractionSchema;
