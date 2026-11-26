import { fareFor, rupees, rupeeText } from './pricing';

// Apply the existing corridor policy at the shared data boundary, so city
// cards, metadata and booking pages all receive the same car prices.
// Group vehicles and unknown-distance records retain their recorded prices.
// Group-vehicle fares are recorded as strings in cityRoutesData.js and most of
// them carry no thousands separator ("₹34,500"), while the car fares below are
// rebuilt through rupees() and do ("₹8,250"). rupeeText closes that gap without
// touching any amount. It lives in ./pricing so the other families that render
// pre-stored fare strings can use the same one.
const withThousandsSeparators = rupeeText;

export function rateCardPrices(route) {
  if (!route || !Array.isArray(route.prices)) return route?.prices || [];
  const tidy = row => ({ ...row, price: withThousandsSeparators(row.price), roundTrip: withThousandsSeparators(row.roundTrip) });
  const match = /^(\d[\d,]*(?:\.\d+)?)\s*km\b/i.exec(String(route.distance || '').trim());
  const km = match ? Number(match[1].replace(/,/g, '')) : null;
  if (!Number.isFinite(km) || km <= 0) return route.prices.map(tidy);
  const vehicles = { Sedan: 'sedan', 'SUV Ertiga': 'ertiga', 'SUV Innova': 'innova' };
  return route.prices.map(row => {
    const vehicle = vehicles[row.vehicle];
    if (!vehicle) return tidy(row);
    // Group vehicles are deliberately NOT in the map above. A tempo or a bus has
    // no return load, so a one-way booking is billed as a round trip either way
    // and the two columns SHOULD read the same for them. Only cars get a
    // genuine return price.
    return { ...row, price: rupees(fareFor(km, vehicle).amount), roundTrip: rupees(roundTripFare(km, vehicle)) };
  });
}

/**
 * The return fare for a car.
 *
 * THE BUG THIS FIXES
 * ------------------
 * This used to be `fareFor(km * 2, vehicle)`, which looks right and is wrong on
 * short corridors. fareFor() bills `Math.max(distanceKm, OUTSTATION_MIN_KM)`,
 * and OUTSTATION_MIN_KM is 300. So on Chandigarh to Shimla, 120 km:
 *
 *   one way    max(120, 300) * 11  =  Rs 3,300
 *   round trip max(240, 300) * 11  =  Rs 3,300
 *
 * Both legs clamp to the same 300 km minimum and the two columns collapse to an
 * identical number. Flipping the trip toggle then changes nothing on screen,
 * which reads as a broken button rather than as a pricing rule -- that is how
 * this was reported. It affected the 16 corridors whose recorded distance makes
 * both legs clamp -- those from the 100 km outstation threshold up to 150 km.
 *
 * THE RULE
 * --------
 * A return journey is twice the one-way fare. That is the rule the business
 * works to, it is the one a customer can check in their head, and it is what
 * this project's own recorded data already uses -- Delhi to Mathura is stored
 * as Rs 2,760 one way and Rs 5,520 return, exactly double.
 *
 * Applying it to the DISTANCE rather than the FARE is what caused the bug. The
 * minimum has to be charged once per leg, not once per booking: a 120 km return
 * trip is two 120 km legs, each of which clamps to the 300 km minimum, so it is
 * 2 x Rs 3,300 and not Rs 3,300.
 *
 * A NOTE ON THE INTERMEDIATE FIX THAT WAS DISCARDED
 * ------------------------------------------------
 * `max(2 * km, OUTSTATION_MIN_KM + km)` was tried on the way here. It was wrong
 * twice over: it returned roughly a 40% uplift rather than a doubling, and
 * because it was reasoned about as a patch for only the broken corridors it
 * produced a cliff where 150 km cost more than 160 km. Doubling the fare has
 * neither problem -- the one-way fare already rises with distance, so twice it
 * rises with distance too.
 */
function roundTripFare(km, vehicle) {
  return fareFor(km, vehicle).amount * 2;
}

/* Note: calcRoundTripFares() in roundTripData.js applies a standing 10%
 * round-trip discount on top of the same doubling, so that family quotes a
 * lower return fare on shared corridors. Whether that discount survives is a
 * pricing decision, so it is left as it is rather than mirrored here. */

export function normalizeCityRoutePrices(cities) {
  return Object.fromEntries(Object.entries(cities).map(([city, routes]) => [
    city, routes.map(route => ({ ...route, prices: rateCardPrices(route) })),
  ]));
}
