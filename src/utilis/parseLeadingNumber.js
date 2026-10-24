/**
 * Read the first number out of a human-written measurement string.
 *
 * WHY THIS EXISTS (Week 54)
 * -------------------------
 * Durations and distances in the data are written the way a person would say
 * them: "12-13 hours", "18-20 hours (2-day journey)", "about 3.5 hrs". Three
 * separate components needed a number out of those and all three did it the
 * same wrong way:
 *
 *   parseFloat(String(duration).replace(/[^0-9.]/g, ''))
 *
 * Stripping every non-digit from "12-13 hours" does not give 12. It glues the
 * two ends of the range together and gives 1213, and "18-20 hours (2-day
 * journey)" gives 18202. The stat panels fed by this were displaying a
 * 1,213-hour drive to Manali — concealed only by a second fault that made those
 * panels render zeros server-side, so nobody saw the real output until the
 * zeros were fixed.
 *
 * The first figure in a range is the right one to show: a panel labelled
 * "Driving time" above a sublabel of "plus stops" is quoting a floor, and "from
 * 12 hours" is what the range's lower end means.
 *
 * Returns null rather than a fallback constant. A caller that cannot show a
 * real figure should drop the slot, not invent one — the previous fallbacks
 * ("|| 8", "|| 6", "|| 3") were how a constant ended up presented as this
 * route's own measurement.
 *
 * @param {unknown} input
 * @returns {number|null}
 */
export function parseLeadingNumber(input) {
  if (typeof input === 'number') return Number.isFinite(input) ? input : null;
  // Thousands separators go first, or "1,500-2,000 km (full circuit)" matches
  // the single digit "1" and reports a 1 km journey.
  const s = String(input ?? '').replace(/(\d),(?=\d{3}\b)/g, '$1');
  const m = s.match(/\d+(?:\.\d+)?/);
  if (!m) return null;
  const n = parseFloat(m[0]);
  return Number.isFinite(n) ? n : null;
}

export default parseLeadingNumber;
