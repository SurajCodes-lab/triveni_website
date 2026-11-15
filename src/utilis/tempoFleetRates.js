/**
 * Per-km rates for the tempo seaters, read out of the published fleet table.
 *
 * WHY THIS EXISTS (Week 54)
 * -------------------------
 * `tempoFleet` in tempoTravellerData.js is what the tempo pages actually print
 * and what their structured data declares: 12-seater ₹25/km, 17-seater ₹28/km,
 * 20-seater ₹32/km, 26-seater ₹36/km. The stat panel and the fare calculator on
 * the same pages had a second set typed into the component — 20, 24, 26 and 28 —
 * so three of the four contradicted the fare chart sitting a few hundred pixels
 * above them, on 357 pages.
 *
 * The component even said so: "Canonical tempo card rates (12 to ₹24/km, 17 to
 * ₹25/km) — must match the fare chart, the seater selector and the
 * PriceCalculator below", directly above `const seater12 = 20`.
 *
 * Reading the number out of the published string is deliberately the only
 * mechanism here. Nothing in this file is a new price; it cannot be, because
 * there is no number in it.
 */
// From the extracted module, NOT from tempoTravellerData: that one is
// 346 KB and importing it here put all of it in the client bundle.
import { tempoFleet } from './tempoFleet';
import { rateFrom } from './groupVehicleRates';

// Week 58: the rates now come from the issued card in groupVehicleRates.js
// rather than from parsing the printed string. Same property as before — no
// number is written in this file — but one less step to drift through, and a
// band like "Rs25-Rs26/km" no longer has to be parsed to find its floor.

/** First seat count mentioned in a fleet entry's name, e.g. "17 Seater …" -> 17 */
const seatsOf = (name) => {
  const m = String(name || '').match(/(\d+)\s*Seater/i);
  return m ? Number(m[1]) : null;
};

/** The ₹NN in "₹25/km" -> 25 */
const perKmOf = (rate) => {
  const m = String(rate || '').match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
};

/** seats -> per-km rate, built from the published table. */
export const TEMPO_PER_KM = Object.freeze(
  tempoFleet.reduce((acc, v) => {
    const seats = seatsOf(v.name);
    if (seats && acc[seats] === undefined) acc[seats] = rateFrom('deluxe', seats);
    return acc;
  }, {})
);

/**
 * The rate a given seater is published at, or null when that seater is not in
 * the fleet table. Null rather than a guess: a seater we do not publish a rate
 * for should not appear in a calculator at all.
 *
 * @param {number} seats
 * @returns {number|null}
 */
export function tempoRateFor(seats) {
  const r = TEMPO_PER_KM[seats];
  return typeof r === 'number' ? r : null;
}

/**
 * Calculator rows for the seaters we publish, in seat order.
 * @returns {{key:string,label:string,ratePerKm:number}[]}
 */
export function tempoCalculatorVehicles(seaterList = [12, 17, 20, 26]) {
  return seaterList
    .map((seats) => ({ seats, ratePerKm: tempoRateFor(seats) }))
    .filter((v) => v.ratePerKm !== null)
    .map((v) => ({ key: `tempo${v.seats}`, label: `${v.seats}-Seater`, ratePerKm: v.ratePerKm }));
}
