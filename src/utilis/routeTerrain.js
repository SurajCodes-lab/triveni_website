/**
 * Does this corridor climb?
 *
 * WHY IT IS ITS OWN FILE, AND WHY IT IGNORES THE SEASONAL WARNINGS
 * ---------------------------------------------------------------
 * Two generators needed this and both guessed at it from the same two places:
 * the road map, and the route's seasonal warnings. The warnings were the
 * mistake. Delhi to Meerut — 70 km of access-controlled expressway, flat the
 * whole way — was classified as a hill route because its monsoon note reads
 * "Good drainage on the new alignment and no landslide exposure", and a test
 * for /landslide/ matches the sentence that says there isn't any. The page then
 * asked "How hard is the mountain section from Delhi to Meerut?"
 *
 * Prose written by a person will keep producing that: a warning is as likely to
 * say a hazard is absent as present. So terrain is decided from the road map,
 * which is structured — segment names, surface grades and highlights, each
 * describing what is actually there.
 *
 * The vocabulary is anchored on word boundaries for the same class of reason.
 * An unanchored /pass/ matches "bypass" and "passengers"; an unanchored /BRO/,
 * case-insensitively, matches "broken", "brought" and "bronze".
 */

/** Terms that only appear when a road is actually in the hills. */
const HILL_TERMS = [
  'hill', 'hills', 'hilly',
  'ghat', 'ghats',
  'mountain', 'mountains', 'mountainous',
  'hairpin', 'hairpins',
  'switchback', 'switchbacks',
  'steep',
  'ascent', 'descent', 'descents',
  'gradient',
  'uphill', 'downhill',
  'pass', 'passes',
  'ridge', 'ridgeline',
  'valley',
  'altitude',
  'snowline',
];

const HILL_RE = new RegExp(`\\b(?:${HILL_TERMS.join('|')})\\b`, 'i');

/**
 * Terms that describe a road the driver has to work at, hill or not — used for
 * the "hardest stage" framing rather than for terrain itself.
 */
const DEMANDING_RE = /\b(?:narrow|single[- ]lane|unpaved|broken|potholed|landslide[- ]prone|under construction)\b/i;

const fieldsOf = (segment) =>
  `${segment?.segment || ''} ${segment?.roadQuality || ''} ${segment?.highlights || ''}`;

/**
 * @param {Array<{segment?:string, roadQuality?:string, highlights?:string}>} roadMap
 * @returns {boolean}
 */
export function isHillRoute(roadMap) {
  if (!Array.isArray(roadMap)) return false;
  return roadMap.some((s) => HILL_RE.test(fieldsOf(s)));
}

/** How many stages read as hill driving. Useful for "most of the route" claims. */
export function hillStageCount(roadMap) {
  if (!Array.isArray(roadMap)) return 0;
  return roadMap.filter((s) => HILL_RE.test(fieldsOf(s))).length;
}

/** Stages that are demanding for a reason other than altitude. */
export function demandingStages(roadMap) {
  if (!Array.isArray(roadMap)) return [];
  return roadMap.filter((s) => DEMANDING_RE.test(fieldsOf(s)));
}

/**
 * Terrain for a corridor that has no road map.
 *
 * The 178 generated guides carry written notes instead of a stage table, so
 * isHillRoute returns false for all of them — and that is not a harmless
 * false negative. Delhi to Almora climbs to a Kumaon ridge town at about 1,650
 * metres, and with terrain reading false the page told the reader an overnight
 * departure was fine because the route "is highway for most of its length".
 * That is bad advice about a mountain road.
 *
 * So prose is consulted where there is no map — but only prose that is actually
 * asserting the hill, which is the trap that caught the first version of
 * isHillRoute. A note reading "no landslide exposure" matched /landslide/ and
 * made a flat expressway a hill route. Here a hill term is ignored when a
 * negation sits within the few words before it.
 *
 * @param {string[]} notes  highway, roadCondition, bestTime, localTip, description…
 */
const NEGATION_BEFORE = /\b(?:no|not|none|never|without|free of|avoids?|avoiding|rather than|instead of)\b[^.]{0,24}$/i;

export function isHillRouteFromProse(notes) {
  const blob = (Array.isArray(notes) ? notes : [notes]).map((n) => String(n || '')).join('. ');
  if (!blob) return false;
  const re = new RegExp(HILL_RE.source, 'gi');
  let m;
  while ((m = re.exec(blob))) {
    const before = blob.slice(Math.max(0, m.index - 40), m.index);
    if (!NEGATION_BEFORE.test(before)) return true;
  }
  return false;
}

/**
 * Terrain for any record: the road map when it has one, the written notes when
 * it does not. The map is preferred because it is structured.
 */
export function routeClimbs(roadMap, notes) {
  if (Array.isArray(roadMap) && roadMap.length) return isHillRoute(roadMap);
  return isHillRouteFromProse(notes);
}

export { HILL_RE, DEMANDING_RE };
