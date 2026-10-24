// src/lib/seo/monument-glance.js
//
// Week 48, strategy action 3: a direct-answer block on the monument and temple
// guides. These are the site's biggest pages by impressions (the Akshardham
// guide alone is shown about 247,000 times a quarter) and they are shown for
// searches that want three facts: when it opens, when it is closed, and what
// the ticket costs. Google prints those facts in its own panel above the
// result, so a page that buries them under history loses the click. This block
// puts them at the top of the page in plain rows.
//
// Every value comes from the post's own `attractionData`, the structured
// object the guide already renders further down; nothing is added here that
// the page does not already say. Only the primary guide for each monument is
// on the list: the older history/architecture siblings carry slightly
// different figures and would contradict the guide next to them, and the two
// out-of-region guides (Mysore, Mumbai) stay as they are.

import { extractEntityName } from '@/lib/seo/serp-ctr';

const GLANCE_SLUGS = new Set([
  'akshardham-temple-delhi-guide-2026',
  'india-gate-delhi-complete-guide-2026',
  'hawa-mahal-jaipur-complete-guide-2026',
  'lotus-temple-delhi-complete-guide-2026',
  'nahargarh-fort-jaipur-complete-guide-2026',
  'amber-fort-jaipur-complete-guide-2026',
  'qutub-minar-delhi-complete-guide-2026',
  'city-palace-jaipur-complete-guide-2026',
  'red-fort-delhi-complete-guide-2026',
  'golden-temple-amritsar-complete-guide-2026',
  'jaigarh-fort-jaipur-complete-guide-2026',
  'mehrangarh-fort-jodhpur-complete-guide-2026',
  'chittorgarh-fort-complete-guide-2026',
  'agra-fort-complete-guide-2026',
  'humayuns-tomb-delhi-complete-guide-2026',
  'fatehpur-sikri-complete-guide-2026',
  'taj-mahal-complete-guide-2026',
  'kedarnath-temple-complete-guide-2026',
  // Week 54: added. Its data is clean and in region - open "24/7 (living
  // fort)" which ALL_DAY reads correctly, closedOn "Open all days", and
  // "Free (fort complex)" for both entry tiers. It was simply never listed.
  'jaisalmer-fort-complete-guide-2026',
]);

/**
 * The destination guides. These cannot use the block above and it is not an
 * oversight: Nainital, Mussoorie, Jim Corbett, Mathura-Vrindavan and Varanasi
 * have no single opening time to state. Their `timings` hold per-site hours -
 * mall road, Kempty Falls, the morning safari, the Ganga aarti - and a page
 * that answered "Hours: 10:00 AM to 5:00 PM" for Nainital would be answering
 * for the zoo and implying it was the town.
 *
 * What a visitor searching "nainital" or "mussoorie" actually wants first is a
 * different set of facts, and every one of the five carries all of them:
 * how far it is from Delhi and how long that drive takes, how many days to
 * give it, which season, and which part of the day. So they get the same
 * at-a-glance shape filled with those instead.
 *
 * Deliberately NOT here:
 *   lake-palace-udaipur  - a working hotel, not a public attraction. Its open
 *                          value is "24 hours (hotel guests)", which ALL_DAY
 *                          above would render as "Open 24 hours" - wrong in a
 *                          way a reader would act on.
 *   mysore-palace        - clean data, but out of the North India service area.
 *   gateway-of-india     - likewise.
 *   the four history/architecture siblings - they carry figures that differ
 *                          from the primary guide, which is why the Week 48
 *                          list excluded them too. Resolving which figures are
 *                          right is an open data question, not a layout one.
 */
const DESTINATION_SLUGS = new Set([
  'nainital-complete-guide-2026',
  'mussoorie-complete-guide-2026',
  'jim-corbett-complete-guide-2026',
  'mathura-vrindavan-complete-guide-2026',
  'varanasi-complete-guide-2026',
]);

const ALL_DAY = /^24 ?hours|^24\/7/i;

function clean(v) {
  return typeof v === 'string' && v.trim() ? v.trim() : null;
}

function titleCase(key) {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()).trim();
}

/**
 * Returns { name, rows: [{ label, value }], publishedOn } or null when the
 * post is not on the list or its data cannot fill the block.
 */
export function getMonumentGlance(post) {
  if (!post || !GLANCE_SLUGS.has(post.slug)) return null;
  const a = post.attractionData || {};
  const t = a.timings || {};
  const f = a.entryFee || {};
  const rows = [];

  const open = clean(t.open);
  const close = clean(t.close);
  if (open && ALL_DAY.test(open)) rows.push({ label: 'Hours', value: 'Open 24 hours' });
  else if (open && close) rows.push({ label: 'Hours', value: `${open} to ${close}` });
  else if (open) rows.push({ label: 'Opens', value: open });

  const lastEntry = clean(t.lastEntry);
  if (lastEntry) rows.push({ label: 'Last entry', value: lastEntry });

  const closedOn = clean(t.closedOn);
  if (closedOn) {
    const never = /^(never|open all days)/i.test(closedOn);
    rows.push({ label: 'Closed', value: never ? 'Open every day' : closedOn });
  }

  const indian = clean(f.indian);
  const foreign = clean(f.foreign);
  if (indian && foreign && indian === foreign) rows.push({ label: 'Entry', value: indian });
  else {
    if (indian) rows.push({ label: 'Entry, Indian', value: indian });
    if (foreign) rows.push({ label: 'Entry, foreign', value: foreign });
  }
  if (!indian && !foreign) {
    // Temple-style fee objects (Akshardham: temple / exhibition / fountain).
    for (const k of ['temple', 'exhibition', 'musicalFountain']) {
      const v = clean(f[k]);
      if (v) rows.push({ label: titleCase(k), value: v });
    }
  }
  const children = clean(f.children);
  if (children) rows.push({ label: 'Children', value: children });

  for (const k of ['lightShow', 'musicalFountain']) {
    const v = clean(t[k]);
    if (v) rows.push({ label: titleCase(k), value: v });
  }

  if (rows.length < 3) return null;

  // Week 54: extractEntityName, with the original chain as a fallback.
  //
  // The chain below cut at the first " - " and at a parenthesised year, which
  // left a bare year or the words "Complete Guide" in a VISIBLE h2 on nine of
  // these pages:
  //
  //   "Taj Mahal 2026 at a glance"
  //   "Agra Fort 2026 at a glance"
  //   "Chittorgarh Fort Complete Guide 2026 at a glance"
  //   "Jaisalmer Fort Complete Guide 2026 at a glance"
  //   "Humayun's Tomb Delhi Guide 2026 at a glance"
  //   ... and Mehrangarh, Fatehpur Sikri, Jaigarh, Kedarnath
  //
  // extractEntityName already strips "complete", "guide", "timings", "entry",
  // "fees" and a bare year, and it is the same function the listing titles and
  // the TouristAttraction `name` use - so the visible heading and the markup
  // now carry one identical string for the entity instead of two near-misses.
  const name = extractEntityName(post.metaTitle || post.title)
    || (post.attractionName || post.title || '')
      .replace(/\s*[|:–—-]\s*.*$/, '')
      .replace(/\s*\(20\d\d\)\s*$/, '')
      .replace(/\s+(Timings?|Entry Fee|Ticket Price|Darshan).*$/i, '')
      .trim();

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let publishedLabel = null;
  const d = post.date ? new Date(post.date) : null;
  if (d && !Number.isNaN(d.getTime())) publishedLabel = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

  return { name: name || 'This monument', rows, publishedLabel };
}

/**
 * The same at-a-glance shape for a destination rather than a monument.
 *
 * Returns { name, rows, publishedLabel, note } or null, so the page and the
 * component need no new branch: BlogPostPageClient already renders whatever
 * `name` and `rows` it is handed.
 *
 * `note` is new and optional. The monument block's footnote ends "Hours and
 * fees change on festival days", which is the right caution for a ticket desk
 * and the wrong one for a 290 km drive, so a destination supplies its own.
 */
export function getDestinationGlance(post) {
  if (!post || !DESTINATION_SLUGS.has(post.slug)) return null;
  const a = post.attractionData || {};
  const h = a.howToReach || {};
  const b = a.bestTimeToVisit || {};
  const rows = [];

  // Distance first. It is the question a destination page is most often shown
  // for, and the value is already written as "290 km, 7-8 hours by road via
  // Haldwani" - distance, driving time and the route in one line.
  const fromDelhi = clean(h.fromDelhi);
  if (fromDelhi) rows.push({ label: 'From Delhi', value: fromDelhi });

  const needed = clean(a.timeNeeded);
  if (needed) rows.push({ label: 'Time needed', value: needed });

  const season = clean(b.season);
  if (season) rows.push({ label: 'Best season', value: season });

  const avoid = clean(b.avoid);
  if (avoid) rows.push({ label: 'Avoid', value: avoid });

  const timeOfDay = clean(b.timeOfDay);
  if (timeOfDay) rows.push({ label: 'Best time of day', value: timeOfDay });

  const railway = clean(h.nearestRailway);
  if (railway) rows.push({ label: 'Nearest station', value: railway });

  const airport = clean(h.nearestAirport);
  if (airport) rows.push({ label: 'Nearest airport', value: airport });

  // Same floor as the monument block: fewer than three rows is not a glance.
  if (rows.length < 3) return null;

  const name = extractEntityName(post.metaTitle || post.title);
  if (!name || name.length < 3) return null;

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let publishedLabel = null;
  const d = post.date ? new Date(post.date) : null;
  if (d && !Number.isNaN(d.getTime())) publishedLabel = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

  return {
    name,
    rows,
    publishedLabel,
    note: 'Road times are typical driving times without stops; hill roads and monsoon add to them.',
  };
}
