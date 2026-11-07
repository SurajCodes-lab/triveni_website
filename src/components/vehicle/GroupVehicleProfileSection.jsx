'use client';

/**
 * What the vehicle is — rendered on every group vehicle page.
 *
 * One component rather than a copy per client, deliberately. These pages are
 * built by two different page factories and five different clients: the two
 * pictorial clients share a UI kit, the two tempo clients predate it and do
 * not. The last time per-vehicle-family content was added here it went into one
 * client and silently missed a whole vehicle type, and the miss was only caught
 * by counting the pages that actually rendered it. A single component imported
 * in five places cannot drift that way.
 *
 * Self-contained styling for the same reason: it has to look the same on a
 * pictorial page and a tempo page, and the tempo clients cannot reach the kit.
 * `accent` is the raw colour string the kit passes around, used only for the
 * eyebrow rule, and it falls back to a neutral so a caller may omit it.
 *
 * Every string rendered here comes from vehicleTypeData.js via
 * getGroupVehicleProfile. Nothing is composed or inferred in this file.
 */

import { BadgeCheck, GitCompare, Luggage, Users } from 'lucide-react';

export default function GroupVehicleProfileSection({
  profile,
  label,
  accent = '#f97316',
  // Week 56: without this the two headings below varied only by vehicle name,
  // and there are three vehicle names across 1,069 pages - so 372 pages shipped
  // "What a Tempo Traveller is, and who books one" word for word, and 1,069
  // shipped "Booked most often for". `place` is the city, locality or corridor
  // the calling page is about; every caller already has it to hand. Optional,
  // so a caller that genuinely has no place still renders.
  place = null,
}) {
  if (!profile) return null;

  const name = label || 'this vehicle';
  const where = String(place || '').trim();

  // Three specs, each dropped if the record does not carry it. These are the
  // figures that differ between the three vehicles — the platform underneath,
  // the seat range and how much luggage goes with a full load — and the
  // luggage figure appears nowhere else on the page.
  const specs = [
    profile.model && { icon: BadgeCheck, label: 'Platform', value: profile.model },
    profile.capacity && { icon: Users, label: 'Seating', value: profile.capacity },
    profile.luggage && { icon: Luggage, label: 'Luggage', value: profile.luggage },
  ].filter(Boolean);

  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: accent }}
        >
          The vehicle
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {where
            ? `What a ${name} is, and who hires one ${/ to /i.test(where) ? 'on the' : 'in'} ${where}${/ to /i.test(where) ? ' route' : ''}`
            : `What a ${name} is, and who books one`}
        </h2>

        {profile.intro && (
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-slate-700">
            {profile.intro}
          </p>
        )}

        {specs.length > 0 && (
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {specs.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                  {s.label}
                </dt>
                <dd className="mt-2 text-[15px] font-semibold text-slate-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {Array.isArray(profile.idealFor) && profile.idealFor.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                {where ? `Booked most often in ${where} for` : 'Booked most often for'}
              </h3>
              <ul className="mt-4 space-y-2">
                {profile.idealFor.map((use) => (
                  <li key={use} className="flex gap-2 text-[15px] leading-relaxed text-slate-700">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* The comparison text is the reason this section exists. It is the
              only copy on the site that tells a reader which of the three
              vehicles to book and why, and it names the other two — which is
              the question somebody weighing an Urbania against a Maharaja for
              the same city came to answer. */}
          {profile.comparison && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-amber-700">
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                Tempo, Urbania or Maharaja?
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                {profile.comparison}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
