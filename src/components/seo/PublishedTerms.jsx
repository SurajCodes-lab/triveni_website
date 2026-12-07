// src/components/seo/PublishedTerms.jsx
//
// "The terms behind the fare." Week 61, for the commercial pages that quote a
// fare without stating the terms that govern it: the billing basis, waiting,
// what is in the rate and what is at actual, cancellation, and (where asked
// for) luggage. Every line is taken from the record that already publishes it
// and linked to the page that explains it:
//
//   billing basis   OUTSTATION_MIN_KM, LOCAL_PACKAGE   src/utilis/pricing.js
//   waiting         the Week 53 waiting guide            /cab-waiting-charges-explained
//   at actual       the Week 53 night-charges guide      /driver-night-charges-explained
//   cancellation    CANCELLATION_POLICY                  src/lib/seo/cancellation-policy.js
//   luggage         the Week 53 luggage guide's keyFacts /luggage-capacity-by-vehicle
//
// Plain component: no 'use client', nothing server-only, no hooks, so it
// renders inside either kind of template. No number is typed here except the
// four hours of the published local package, which has no constant of its own
// (see the LOCAL_PACKAGE comment in pricing.js and /4hr-40km-local-cab).

import Link from '@/components/ui/CanonicalLink';
import { OUTSTATION_MIN_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { CANCELLATION_POLICY as P, STATION_TRANSFER_WINDOWS } from '@/lib/seo/cancellation-policy';
import { guide as luggageGuide } from '@/utilis/guides/week53/luggageCapacityByVehicle';

const LOCAL_HOURS = 4;

const DAY_HIRE_WAITING = {
  text: 'No waiting charge on a day hire. The vehicle and driver are yours for the day, and a sightseeing day is mostly waiting.',
  href: '/cab-waiting-charges-explained',
  label: 'How waiting is charged',
};

const BASIS = {
  outstation: {
    text: `Outstation hire is billed per kilometre with a minimum of ${OUTSTATION_MIN_KM} km a day. A day inside one city is sold as the ${LOCAL_HOURS} hour / ${LOCAL_PACKAGE.includedKm} km local package instead, which is the cheaper form for it.`,
    href: '/local-package-or-outstation-which-applies',
    label: 'Local package or outstation: which applies',
  },
  local: {
    text: `The local package is ${LOCAL_HOURS} hours and ${LOCAL_PACKAGE.includedKm} km. Hours beyond ${LOCAL_HOURS} and kilometres beyond ${LOCAL_PACKAGE.includedKm} are added at the published extra rate, and a trip that leaves the city becomes outstation hire on the ${OUTSTATION_MIN_KM} km a day minimum.`,
    href: '/local-package-or-outstation-which-applies',
    label: 'Local package or outstation: which applies',
  },
  group: {
    text: `A tempo traveller, Urbania or bus on a one-way booking is billed for the distance both ways, because the vehicle returns empty. Outstation days carry the ${OUTSTATION_MIN_KM} km a day minimum.`,
    href: '/tempo-traveller-or-two-sedans',
    label: 'Tempo traveller or two sedans',
  },
  station: {
    text: 'A station pickup is a fixed point-to-point fare, confirmed in writing before the train arrives, with no meter and no surge.',
    href: null,
    label: null,
  },
  airport: {
    text: 'An airport transfer is a fixed fare, quoted in writing before you land and worked from the published per-kilometre rate card, with no surge at any hour. Airport parking and entry charges are at actual.',
    href: '/airport-pickup-vs-prepaid-taxi',
    label: 'Pre-booked pickup or the prepaid counter',
  },
  oneway: {
    text: `A one-way drop is one fixed fare for the journey, billed per kilometre on a minimum of ${OUTSTATION_MIN_KM} km. It costs more than half of a round trip because the car returns empty, and sits between half and the full round-trip figure depending on the corridor.`,
    href: '/one-way-drop-charges-explained',
    label: 'Why a one-way drop is not half a round trip',
  },
};

const WAITING = {
  outstation: DAY_HIRE_WAITING,
  local: {
    text: `Waiting is included inside the ${LOCAL_HOURS} hours of the package. Beyond that the extra-hour rate applies.`,
    href: '/cab-waiting-charges-explained',
    label: 'How waiting is charged',
  },
  group: DAY_HIRE_WAITING,
  station: {
    text: 'A point-to-point fare does not include waiting. Share the train number: a late train, a cancelled train or a platform change is handled on WhatsApp at no charge.',
    href: '/cab-waiting-charges-explained',
    label: 'How waiting is charged',
  },
  airport: {
    text: 'Up to 60 minutes of waiting after landing is free on an airport pickup. The flight is tracked by its number, so the clock starts at the actual landing, not the scheduled one.',
    href: '/cab-waiting-charges-explained',
    label: 'How waiting is charged',
  },
  oneway: {
    text: 'A one-way drop is point to point, so waiting is not included. A stop on the way is fine when it is agreed before the trip; a wait of hours at a destination is a day hire, which is the cheaper way to book it.',
    href: '/cab-waiting-charges-explained',
    label: 'How waiting is charged',
  },
};

const ACTUALS = {
  text: 'The rate covers the vehicle, fuel, the driver and GST. Tolls, parking, state entry and the driver night allowance, charged per night the driver is away, are at actual and are stated before you travel.',
  href: '/driver-night-charges-explained',
  label: 'Night charges, tolls and state entry explained',
};

const CANCELLATION = {
  text: `Cancel ${P.fullRefundDays} or more days before the journey for a full refund of the advance, or ${P.halfRefundFrom} to ${P.halfRefundTo} days before for half of it. Inside ${P.noRefundHours} hours, and on a no-show, there is no refund. Refunds reach the original payment method in ${P.processingDays}.`,
  href: P.href,
  label: 'Cancellation and refund policy',
};

const asRow = (v) => (typeof v === 'string' ? { text: v, href: null, label: null } : v);

/**
 * @param {object} props
 * @param {'outstation'|'local'|'group'|'station'} [props.hire]  which billing basis and waiting rule apply
 * @param {string|{text,href,label}} [props.basis]    override the billing-basis row (for pages whose own record states it)
 * @param {string|{text,href,label}} [props.waiting]  override the waiting row
 * @param {boolean} [props.luggage]                   add the luggage row from the published guide
 * @param {string} [props.title]
 * @param {string} [props.eyebrow]
 * @param {string} [props.className]                  outer section classes (background, spacing); default is a light band
 * @param {string} [props.id]                         heading id; one block per page
 */
export default function PublishedTerms({
  hire = 'outstation',
  basis,
  waiting,
  luggage = false,
  title = 'The terms behind the fare',
  eyebrow = 'Before you book',
  className = 'bg-canvas-2 py-12 md:py-16',
  id = 'published-terms',
}) {
  const kind = BASIS[hire] ? hire : 'outstation';
  const rows = [
    ['Billing basis', asRow(basis || BASIS[kind])],
    ['Waiting', asRow(waiting || WAITING[kind])],
    ['In the rate, and at actual', ACTUALS],
  ];
  if (luggage && Array.isArray(luggageGuide?.keyFacts) && luggageGuide.keyFacts.length) {
    rows.push(['Luggage', {
      text: luggageGuide.keyFacts.map((k) => `${k.label}: ${k.value}`).join('. ') + '.',
      href: '/luggage-capacity-by-vehicle',
      label: 'Luggage capacity by vehicle',
    }]);
  }

  return (
    <section aria-labelledby={id} className={className} data-snippet-type="terms">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-strong">{eyebrow}</p>
        <h2 id={id} className="mt-2 font-display text-2xl font-extrabold leading-tight text-ink md:text-3xl">{title}</h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink-secondary">
          The same terms apply to every booking on this site. They are published once and linked here so the fare on this page can be read against them.
        </p>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {rows.map(([label, r]) => (
            <div key={label} className="rounded-2xl border border-line bg-canvas p-5">
              <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                {r.text}
                {r.href && r.label && (
                  <>
                    {' '}
                    <Link href={r.href} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">{r.label}</Link>
                  </>
                )}
              </dd>
            </div>
          ))}
          <div className={`rounded-2xl border border-line bg-canvas p-5 ${rows.length % 2 === 0 ? 'md:col-span-2' : ''}`}>
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">Cancellation</dt>
            {kind === 'station' ? (
              <dd className="mt-2">
                <ul className="grid gap-2 text-[15px] leading-relaxed text-ink-secondary sm:grid-cols-2">
                  {STATION_TRANSFER_WINDOWS.map((w) => (
                    <li key={w.window} className="flex flex-col rounded-xl bg-canvas-2 px-3 py-2">
                      <span className="font-semibold text-ink">{w.window}</span>
                      <span>{w.charge}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                  Journeys booked in advance follow the standard schedule in the{' '}
                  <Link href={P.href} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">cancellation and refund policy</Link>.
                </p>
              </dd>
            ) : (
              <dd className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                {CANCELLATION.text}{' '}
                <Link href={CANCELLATION.href} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">{CANCELLATION.label}</Link>
              </dd>
            )}
          </div>
        </dl>
      </div>
    </section>
  );
}
