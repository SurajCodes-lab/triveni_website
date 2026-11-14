/**
 * THE group-vehicle rate card. Week 58.
 *
 * Client-issued rates for the three group-vehicle classes. This file is the
 * ONLY place these numbers appear. Everything that quotes a tempo traveller,
 * Maharaja or Force Urbania rate reads from here:
 *
 *   - tempoFleet in tempoTravellerData.js  (what the tempo pages print)
 *   - vehicleTypeData.js                   (the per-seater family pages)
 *   - PER_KM.tempo in pricing.js           (the outstation fare engine)
 *
 * WHY ONE FILE
 * ------------
 * Before this, the same seater was priced in three places and they disagreed.
 * tempoFleet said the 20-seater was 31/km while vehicleTypeData said 28 and
 * the fare engine used a flat 23 for every tempo regardless of size. (Those
 * figures are written without a currency mark on purpose: they describe the
 * state before this card, and a sweep that rewrites rate literals should not
 * rewrite the history that explains why the card exists.) A reader
 * comparing a 17-seater against a 20-seater got different answers depending on
 * which page they happened to land on.
 *
 * Adding a rate anywhere else re-creates that. If a page needs a group-vehicle
 * rate, it imports one from here.
 *
 * RANGES
 * ------
 * The card quotes a band (₹25–₹26/km) because the real rate varies with route,
 * season and duration. `rateFrom()` returns the lower bound and is what a page
 * should show as a "from" price — quoting the top of a band as though it were
 * the price is how a quote ends up above the listing. `rateText()` gives the
 * full band for a rate table, where showing both ends is the honest form.
 */

/**
 * class -> seat count -> [min, max] rupees per kilometre.
 * Seat counts are the canonical ones; `rateFor` snaps a nearby count to the
 * right band so a 14-seater resolves against the 14/15 entry.
 */
export const GROUP_VEHICLE_RATES = {
  deluxe: {
    label: 'Deluxe Tempo Traveller',
    note: 'Pushback seats',
    seats: {
      9: { range: [24, 24], layout: '1x1 / 2x1' },
      12: { range: [25, 26], layout: '1x1 / 2x1' },
      14: { range: [27, 28], layout: '2x1' },
      15: { range: [27, 28], layout: '2x1' },
      16: { range: [28, 30], layout: '2x1' },
      17: { range: [28, 30], layout: '2x1' },
      20: { range: [32, 34], layout: '2x1' },
      25: { range: [36, 40], layout: '2x2' },
      26: { range: [36, 40], layout: '2x2' },
    },
  },
  maharaja: {
    label: 'Maharaja Tempo Traveller',
    note: 'Luxury modified',
    seats: {
      9: { range: [28, 30], layout: '1x1' },
      12: { range: [30, 32], layout: '1x1' },
      15: { range: [33, 35], layout: '2x1' },
      16: { range: [33, 35], layout: '2x1' },
    },
  },
  urbania: {
    label: 'Force Urbania',
    note: 'Luxury van',
    seats: {
      9: { range: [36, 38], layout: '1x1' },
      12: { range: [38, 40], layout: '2x1' },
      13: { range: [38, 40], layout: '2x1' },
      16: { range: [42, 45], layout: '2x1' },
      17: { range: [42, 45], layout: '2x1' },
    },
  },
  urbaniaVip: {
    label: 'Maharaja Urbania VIP',
    note: 'Luxury van, VIP interior',
    seats: {
      9: { range: [50, 55], layout: '1x1' },
      12: { range: [50, 55], layout: '1x1' },
    },
  },
};

/** Classes in the order they should be presented: cheapest tier first. */
export const GROUP_VEHICLE_CLASSES = ['deluxe', 'maharaja', 'urbania', 'urbaniaVip'];

const rupee = (n) => `₹${n}`;

/**
 * Resolve a class and seat count to its band.
 * An unlisted seat count snaps to the nearest listed one rather than failing,
 * so a 13-seater deluxe resolves against the 12-seater band.
 */
export function rateFor(vehicleClass = 'deluxe', seats = 12) {
  const cls = GROUP_VEHICLE_RATES[vehicleClass] || GROUP_VEHICLE_RATES.deluxe;
  const want = Number(seats) || 12;
  if (cls.seats[want]) return { ...cls.seats[want], seats: want, class: vehicleClass, label: cls.label };
  const listed = Object.keys(cls.seats).map(Number).sort((a, b) => a - b);
  const nearest = listed.reduce(
    (best, n) => (Math.abs(n - want) < Math.abs(best - want) ? n : best),
    listed[0],
  );
  return { ...cls.seats[nearest], seats: nearest, class: vehicleClass, label: cls.label };
}

/** Lower bound of the band — the correct figure for a "from" price. */
export function rateFrom(vehicleClass = 'deluxe', seats = 12) {
  return rateFor(vehicleClass, seats).range[0];
}

/** "₹25–₹26/km", or "₹24/km" where the band is a single figure. */
export function rateText(vehicleClass = 'deluxe', seats = 12) {
  const [lo, hi] = rateFor(vehicleClass, seats).range;
  return lo === hi ? `${rupee(lo)}/km` : `${rupee(lo)}–${rupee(hi)}/km`;
}

/** "from ₹25/km" — for a heading or a listing, where a band reads badly. */
export function rateFromText(vehicleClass = 'deluxe', seats = 12) {
  return `from ${rupee(rateFrom(vehicleClass, seats))}/km`;
}

/** Every row of one class, cheapest first — for a rate table on a page. */
export function rateCard(vehicleClass = 'deluxe') {
  const cls = GROUP_VEHICLE_RATES[vehicleClass] || GROUP_VEHICLE_RATES.deluxe;
  const seen = new Set();
  return Object.keys(cls.seats)
    .map(Number)
    .sort((a, b) => a - b)
    .map((n) => {
      const e = cls.seats[n];
      const key = `${e.range[0]}-${e.range[1]}-${e.layout}`;
      const dup = seen.has(key);
      seen.add(key);
      return { seats: n, layout: e.layout, range: e.range, text: rateText(vehicleClass, n), duplicateBand: dup };
    });
}

/**
 * The whole card, grouped, with the paired seat counts collapsed
 * ("14 / 15 seater") the way the client issued it.
 */
export function fullRateCard() {
  return GROUP_VEHICLE_CLASSES.map((key) => {
    const cls = GROUP_VEHICLE_RATES[key];
    const rows = [];
    const used = new Set();
    for (const n of Object.keys(cls.seats).map(Number).sort((a, b) => a - b)) {
      if (used.has(n)) continue;
      const e = cls.seats[n];
      const peers = Object.keys(cls.seats)
        .map(Number)
        .filter((m) => cls.seats[m].range[0] === e.range[0]
          && cls.seats[m].range[1] === e.range[1]
          && cls.seats[m].layout === e.layout)
        .sort((a, b) => a - b);
      peers.forEach((m) => used.add(m));
      rows.push({
        seatLabel: `${peers.join(' / ')} seater`,
        seats: peers,
        layout: e.layout,
        range: e.range,
        text: rateText(key, n),
      });
    }
    return { key, label: cls.label, note: cls.note, rows };
  });
}

/**
 * The flat rate the outstation engine uses when it is told only "tempo".
 * The 12-seater deluxe is the default group vehicle, so its lower bound is the
 * honest floor for a generic tempo quote.
 */
export const TEMPO_DEFAULT_PER_KM = rateFrom('deluxe', 12);

export default GROUP_VEHICLE_RATES;
