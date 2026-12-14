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
 * pictorial page and a tempo page. Phase 7 of the redesign moved the classes
 * onto the design tokens (which are global), so it now matches the redesigned
 * templates and the older ones alike. `accent` is still accepted so callers
 * compile; it no longer paints anything.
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
  // December 2026 tempo revamp: the tempo family renders on a dark ground.
  tone = 'light',
}) {
  if (!profile) return null;
  const dark = tone === 'dark';
  const c = dark
    ? { section: 'border-y border-white/[0.07] bg-white/[0.025] text-white', eyebrow: 'text-amber-300', h2: 'text-white', p: 'text-white/65', tile: 'rounded-2xl bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10', dt: 'text-white/50', dd: 'text-white', panel: 'rounded-2xl bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10', h3: 'text-white/50', li: 'text-white/70', dot: 'bg-amber-400', cmp: 'rounded-2xl bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25', cmpH3: 'text-amber-200', cmpP: 'text-white/75' }
    : { section: 'border-y border-line bg-canvas', eyebrow: 'text-ink-muted', h2: 'text-ink', p: 'text-ink-secondary', tile: 'rounded-2xl border border-line bg-canvas-2 p-5', dt: 'text-ink-muted', dd: 'text-ink', panel: 'rounded-2xl border border-line bg-canvas-2 p-6', h3: 'text-ink-muted', li: 'text-ink-secondary', dot: 'bg-brand-strong', cmp: 'rounded-2xl border border-line bg-brand-soft p-6', cmpH3: 'text-ink', cmpP: 'text-ink-secondary' };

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
    <section className={c.section}>
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-[var(--space-section)] sm:px-6 md:py-[var(--space-section-md)]">
        <p className={`text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.eyebrow}`}>
          The vehicle
        </p>
        <h2 className={`mt-2 font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] md:text-3xl ${c.h2}`}>
          {where
            ? `What a ${name} is, and who hires one ${/ to /i.test(where) ? 'on the' : 'in'} ${where}${/ to /i.test(where) ? ' route' : ''}`
            : `What a ${name} is, and who books one`}
        </h2>

        {profile.intro && (
          <p className={`mt-4 max-w-3xl text-base leading-relaxed ${c.p}`}>
            {profile.intro}
          </p>
        )}

        {specs.length > 0 && (
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {specs.map((s) => (
              <div
                key={s.label}
                className={c.tile}
              >
                <dt className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.dt}`}>
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                  {s.label}
                </dt>
                <dd className={`mt-2 font-display text-base font-bold ${c.dd}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {Array.isArray(profile.idealFor) && profile.idealFor.length > 0 && (
            <div className={c.panel}>
              <h3 className={`text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.h3}`}>
                {where ? `Booked most often in ${where} for` : 'Booked most often for'}
              </h3>
              <ul className="mt-4 space-y-2">
                {profile.idealFor.map((use) => (
                  <li key={use} className={`flex gap-2 text-[15px] leading-relaxed ${c.li}`}>
                    <span aria-hidden="true" className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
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
            <div className={c.cmp}>
              <h3 className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.cmpH3}`}>
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                Tempo, Urbania or Maharaja?
              </h3>
              <p className={`mt-4 text-[15px] leading-relaxed ${c.cmpP}`}>
                {profile.comparison}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
