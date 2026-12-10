/**
 * The published cancellation and refund policy — single source of truth.
 *
 * WHY THIS FILE EXISTS (Week 54)
 * ------------------------------
 * /cancellation-and-refund-policy publishes this:
 *
 *     7 or more days before the journey   100% refund of the advance
 *     3 to 6 days before                   50% refund
 *     within 72 hours                       no refund
 *     no-show                               no refund
 *     processing                            5-7 working days
 *
 * Four other places on the site answered the same question differently, and
 * none of them matched:
 *
 *   src/app/page.js — the home page — "Free cancellation up to 6 hours before
 *     pickup. Cancellations within 6 hours of pickup attract a 25% charge.
 *     No-show ... attracts a 50% charge. Full refunds are processed within 3
 *     working days."
 *   src/app/(routes)/outstation-cabs/page.js — the same, worded differently.
 *   src/app/(routes)/one-way-cab/page.js — the same again.
 *   src/utilis/outstationCityData.js — "Free cancellation up to 6 hours before
 *     pickup. 50% charge for cancellations within 6 hours." A fourth set of
 *     numbers.
 *
 * So the site offered free cancellation six hours before pickup in four places
 * while its policy page said nothing is refundable inside 72 hours. Every one of
 * those is more generous than the policy, which is the direction that costs
 * money rather than merely looking untidy — and a customer who read the home
 * page and then cancelled two days out would have been right to be angry.
 *
 * Changing the policy is not the fix available here. Making every page state the
 * published one is. If the commercial decision is later taken to offer a
 * shorter cancellation window, it changes here and on the policy page, and
 * every consumer follows.
 */

export const CANCELLATION_POLICY = Object.freeze({
  href: '/cancellation-and-refund-policy',
  fullRefundDays: 7,
  halfRefundFrom: 3,
  halfRefundTo: 6,
  noRefundHours: 72,
  processingDays: '5-7 working days',
});

const P = CANCELLATION_POLICY;

/**
 * The policy as one answer, in prose. Takes an optional subject so a page can
 * name what is being cancelled without the sentence reading oddly.
 *
 * @param {string} [subject]  e.g. "an outstation booking", "a one-way cab"
 */
export function cancellationAnswer(subject = 'a booking') {
  return (
    `Cancel ${subject} ${P.fullRefundDays} or more days before the journey and the advance is refunded in full. ` +
    `Cancel ${P.halfRefundFrom} to ${P.halfRefundTo} days before and half is returned. ` +
    `Inside ${P.noRefundHours} hours there is no refund, and the same applies to a no-show. ` +
    `Eligible refunds are processed within ${P.processingDays} to the original payment method, and the full terms are at ${P.href}. ` +
    `If we cancel — a breakdown, a driver emergency, a road closed by weather — you get everything back, or an alternative vehicle or date, whichever you prefer.`
  );
}

/**
 * Station transfers have their own window, and it is not a contradiction of the
 * schedule above so much as a gap in it.
 *
 * These four lines are already published on all 33 railway-station pages, so
 * they are the business's stated terms for that product. But the policy page
 * describes only the 7-day / 3-6 day / 72-hour schedule, which plainly
 * describes a journey booked in advance. Nobody books a station pickup a week
 * out, and applying "no refund inside 72 hours" to a taxi meeting a train would
 * be absurd — it would deny a refund to every station booking ever made.
 *
 * So rather than force one schedule onto the other, both are stated here and
 * the policy page now names the station window explicitly. Two published
 * schedules for two products is coherent. Two published schedules for one
 * product, which is what the site had in five other places, is not.
 */
export const STATION_TRANSFER_WINDOWS = Object.freeze([
  { window: 'More than 2 hours before train arrival', charge: 'Free cancellation — full refund if advance paid' },
  { window: '30 minutes to 2 hours before arrival', charge: '₹150 cancellation fee, or held as credit for your next booking' },
  { window: 'Under 30 minutes before arrival, or a no-show', charge: '50% of the fare' },
  { window: 'Train cancelled, or a platform change', charge: 'No charge — send us the new ETA on WhatsApp' },
]);

/**
 * Short forms for the places that state the terms in a badge, a chip or a
 * clause rather than a paragraph, and the schedule as rows for the pages that
 * show it as a table. All read the same constants, so a change on the policy
 * page is a change here and nowhere else.
 */
export function cancellationShort() {
  return `Full refund ${P.fullRefundDays}+ days before travel`;
}

export function cancellationClause() {
  return `a full refund if you cancel ${P.fullRefundDays} or more days before the journey`;
}

export const CANCELLATION_SCHEDULE = Object.freeze([
  { window: `${P.fullRefundDays} or more days before the journey`, charge: 'Full refund of the advance' },
  { window: `${P.halfRefundFrom} to ${P.halfRefundTo} days before`, charge: 'Half the advance refunded' },
  { window: `Within ${P.noRefundHours} hours of the journey`, charge: 'No refund' },
  { window: 'No-show', charge: 'No refund' },
]);

export default CANCELLATION_POLICY;
