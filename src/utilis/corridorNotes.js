/**
 * What the drive is actually like — the corridor prose, for every family that
 * publishes a page per corridor.
 *
 * WHY THIS EXISTS
 * ---------------
 * distanceData.js carries, for each of its 126 corridors, a roadCondition, a
 * bestTime and a localTip. All three are populated on all 126. They are
 * specific to the corridor, they were written and reviewed, and they answer
 * what a reader planning that particular drive wants to know.
 *
 * Sixteen families publish a page per corridor. Checked against the built
 * output: the distance family renders nearly all of this prose (123 of 126
 * road conditions, 126 of 126 best-time notes), and the travel-by-car family
 * renders about half. Every other family renders essentially none of it —
 * one-way cab 0 of 99, the five vehicle-hire families 0 of 96, trip cost 0 of
 * 29, bus vs cab 0 of 20, and the three group-vehicle families 0 of 180.
 *
 * The distance family is also the best-measuring family in its group at 24.6%
 * unique, against 23.1% for one-way cab, 15.4% for round trip and 12.3% for
 * bus route. It is the one that renders the corridor prose. That is not proof
 * on its own, but it is consistent with what the per-city records measured on
 * the group vehicle pages, where a per-place block of about this size was
 * worth roughly ten points.
 *
 * FORWARD SLUGS ONLY
 * ------------------
 * A corridor is matched only when the page's own slug exists in distanceData.
 * The reverse direction is deliberately not derived. distanceReverse.js can
 * build a reverse record, and routeMetrics is right that kilometres and drive
 * time are the same either way — but roadCondition prose is directional.
 * "Good highway till Ambala, well-maintained mountain roads after Una" is
 * wrong in the other direction, and distanceData already carries hand-written
 * reverse entries where the reverse matters. Deriving one would be inventing
 * the order of a road nobody had checked.
 *
 * Only strings are returned. Callers resolve this server-side and pass the
 * strings down, so a 110 KB data module never crosses into a client bundle and
 * no unrendered field is serialised into the RSC payload.
 */
import { distanceRoutes } from './distanceData';
import { routeDescriptions } from './tempoTravellerData';
import { getCorridorNotesSupplement } from './corridorNotesSupplement';
import { getWeek56CorridorNotes } from './week56CorridorNotes';

/**
 * Week 56, second correction. The first attempt added written notes for the
 * NCR and hill journeys and they never rendered, because routeDescriptions
 * already holds an entry for every one of them and is consulted first. Those
 * entries are the reason the pages are thin rather than a reason to leave them
 * alone: their road note is written per DESTINATION and shared across every
 * origin, so "NH-44 is excellent dual carriageway to Ambala" is the road
 * condition on the Noida, Faridabad, Ghaziabad and Gurgaon pages alike, and
 * twelve pages carry it word for word.
 *
 * So the specific note is merged OVER the generic one rather than behind it.
 * It wins on the three prose fields it defines and leaves everything else the
 * existing record supplies -- the stops, the overview, the route line -- in
 * place, because those are already per-route and worth keeping.
 */
function withWeek56(notes, slug) {
  const written = getWeek56CorridorNotes(slug);
  if (!written) return notes;
  return { ...(notes || {}), ...written };
}

export function getCorridorNotes(slug) {
  if (!slug) return null;
  const record = distanceRoutes?.[String(slug)];

  if (!record) {
    const route = routeDescriptions?.[String(slug)];
    if (!route) {
      // Week 56. Neither source covers 63 journeys out of the nine cities added
      // to these families later, and those 169 pages measured 6.8% unique --
      // the weakest on the site. The supplement carries written notes for them.
      return getCorridorNotesSupplement(slug);
    }

    const routeNotes = {};
    if (route.roadConditions) routeNotes.roadCondition = route.roadConditions;
    if (route.bestSeason) routeNotes.bestTime = route.bestSeason;
    if (route.highlights) routeNotes.overview = route.highlights;
    if (Array.isArray(route.stops) && route.stops.length) {
      routeNotes.majorStops = route.stops.slice(0, 6);
    }

    const merged = withWeek56(routeNotes, slug);
    return merged.roadCondition || merged.bestTime || merged.overview || merged.localTip
      ? merged
      : null;
  }

  const notes = {};
  if (record.roadCondition) notes.roadCondition = record.roadCondition;
  if (record.bestTime) notes.bestTime = record.bestTime;
  if (record.localTip) notes.localTip = record.localTip;
  if (record.highway) notes.highway = record.highway;
  if (Array.isArray(record.majorStops) && record.majorStops.length) {
    notes.majorStops = record.majorStops.slice(0, 6);
  }
  if (record.origin) notes.origin = record.origin;
  if (record.destination) notes.destination = record.destination;

  // Nothing to say without at least one piece of prose. The route line alone
  // repeats what the page's own breadcrumb and heading already carry.
  const merged = withWeek56(notes, slug);
  if (!merged.roadCondition && !merged.bestTime && !merged.localTip) return null;
  return merged;
}

export default getCorridorNotes;
