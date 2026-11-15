/**
 * Per-km rates for the coach sizes, read out of the published bus fleet table.
 *
 * WHY THIS EXISTS (Week 54)
 * -------------------------
 * busRoutesData.js publishes a range per coach — "₹36 - ₹40/km" for a 35-seater
 * luxury coach, "₹45 - ₹50/km" for a 45-seater Volvo. The fare calculator on the
 * bus route pages had its own set typed in: 22 at ₹30, 35 at ₹42, 45 at ₹52, 56
 * at ₹65. Two of those four sit ABOVE the ceiling of the published range for
 * that coach — a customer who read the fare chart and then used the calculator
 * on the same page got a higher number than the page had just promised.
 *
 * The component immediately above already derives its min and max from the
 * fleet table, with a comment saying the figures "can never drift from the size
 * selector and fare chart further down the page". The calculator beside it was
 * the drift.
 *
 * The lower bound is the right figure for a calculator labelled "from": it is
 * what the fare chart's "from ₹30/km" means, and it is the bound the page's own
 * fare estimate already uses.
 */
// Imported from the extracted module, NOT from busRoutesData: that one is
// 1,512 KB and pulling it in here put all of it in the client bundle.
import { busFleet } from './busFleet';

const seatsOf = (name) => {
  const m = String(name || '').match(/(\d+)\s*Seater/i);
  return m ? Number(m[1]) : null;
};

/** Lower bound of "₹36 - ₹40/km" -> 36 */
const fromRateOf = (rate) => {
  const m = String(rate || '').match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
};

/** Every coach we publish a rate for: { seats, fromRatePerKm, label } */
export const BUS_RATES = Object.freeze(
  busFleet
    .map((b) => ({ seats: seatsOf(b.name), fromRatePerKm: fromRateOf(b.ratePerKm), label: b.name }))
    .filter((b) => b.seats && b.fromRatePerKm)
    .sort((a, b) => a.seats - b.seats)
);

/** The published "from" rate for a coach size, or null if we do not publish it. */
export function busRateFor(seats) {
  const hit = BUS_RATES.find((b) => b.seats === seats);
  return hit ? hit.fromRatePerKm : null;
}

/**
 * Calculator rows. Defaults to the smallest, two in the middle and the largest
 * coach, so the spread of the fleet is represented without listing all eight.
 */
export function busCalculatorVehicles(seaterList) {
  const list = seaterList || (() => {
    if (BUS_RATES.length <= 4) return BUS_RATES.map((b) => b.seats);
    const mid = [BUS_RATES[Math.floor(BUS_RATES.length / 3)], BUS_RATES[Math.floor((2 * BUS_RATES.length) / 3)]];
    return [BUS_RATES[0], ...mid, BUS_RATES[BUS_RATES.length - 1]].map((b) => b.seats);
  })();
  return [...new Set(list)]
    .map((seats) => ({ seats, ratePerKm: busRateFor(seats) }))
    .filter((v) => v.ratePerKm !== null)
    .map((v) => ({ key: `bus${v.seats}`, label: `${v.seats}-Seater`, ratePerKm: v.ratePerKm }));
}

/** Smallest and largest published "from" rates across the fleet. */
export const BUS_RATE_FLOOR = BUS_RATES.length ? BUS_RATES[0].fromRatePerKm : null;
export const BUS_RATE_CEILING = BUS_RATES.length ? BUS_RATES[BUS_RATES.length - 1].fromRatePerKm : null;
