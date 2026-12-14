'use client';

// src/components/tempo/elevated/TempoRouteSeaterPicker.jsx
//
// The one client island on the elevated tempo ROUTE page: the seater tabs and
// the selected seater's card, exactly the state the Week 60 template carried.
// The estimate is the published rate × the route distance × 2 (billed both
// ways), labelled as an estimate; nothing else is computed.
import { useState } from 'react';
import Image from 'next/image';
import Link from '@/components/ui/JourneyLink';
import { Users, Star, Phone, ArrowRight } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';
import { VERIFIED } from '@/lib/seo/business-rating';

export default function TempoRouteSeaterPicker({ fleet = [], origin, destination, displayDestination, distanceKmNum = null }) {
  const defaultIdx = Math.max(0, fleet.findIndex((v) => v?.popular));
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const selected = fleet[selectedIdx] || fleet[0] || null;
  if (!selected) return null;

  // The card prints a band ("₹28–₹30/km"); the estimate takes its floor. The
  // Week 60 template stripped every non-digit and read "2830", which put a
  // ₹13 lakh estimate on a 230 km route (found on the revamp's first build).
  const selectedRate = parseInt((String(selected.outstationRate || '').match(/\d+/) || [])[0], 10) || null;
  const estimate = distanceKmNum && selectedRate ? Math.round(distanceKmNum * 2 * selectedRate) : null;
  const selectedSeats = (selected.name || '').match(/^(\d+)/)?.[1] || '';
  const waHref = `https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want to book a ${selected.name || 'tempo traveller'} from ${origin} to ${displayDestination}. Please share the exact fare and availability.`)}`;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5" role="tablist" aria-label="Tempo traveller seater options">
        {fleet.map((vehicle, idx) => {
          const active = idx === selectedIdx;
          const seats = (vehicle.name || '').match(/^(\d+)/);
          return (
            <button key={vehicle.id} type="button" role="tab" aria-selected={active} onClick={() => setSelectedIdx(idx)}
              className={`group relative overflow-hidden rounded-[1.5rem] text-left ring-1 ring-inset transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${active ? 'bg-white/[0.06] ring-amber-400/60 shadow-[0_20px_60px_-30px_rgba(245,158,11,0.6)]' : 'bg-white/[0.03] ring-white/10 hover:ring-white/25'}`}>
              <div className="relative h-24 w-full sm:h-28">
                <Image src={vehicle.image} alt={`${vehicle.name} — ${vehicle.capacity}`} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/90 via-[#070B16]/10 to-transparent" />
                {vehicle.popular && <span className="absolute left-2 top-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-2.5 py-0.5 text-[11px] font-bold text-[#070B16] shadow-lg">Popular</span>}
              </div>
              <div className="p-3">
                <p className="font-display-serif text-sm font-bold leading-tight sm:text-base">{seats ? `${seats[1]} Seater` : vehicle.name}</p>
                <p className="mt-0.5 text-xs text-white/50">{vehicle.capacity}</p>
                <p className="mt-1.5 text-sm font-bold tabular-nums text-amber-300">{vehicle.outstationRate}<span className="ml-1 text-[11px] font-medium text-white/45">outstation</span></p>
              </div>
              {active && <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-amber-300 to-orange-500" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded-[2rem] bg-[#0B1224] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10">
        <div className="grid lg:grid-cols-[1fr_1.1fr]">
          <div className="relative h-52 w-full sm:h-64 lg:h-full lg:min-h-[320px]">
            <Image src={selected.image} alt={`${selected.name} for ${origin} to ${destination}`} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1224]/40" />
          </div>
          <div className="flex flex-col p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display-serif text-xl font-bold sm:text-2xl">{selected.name}</h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/65"><Users className="h-4 w-4 text-amber-400" aria-hidden="true" />{selected.capacity}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-400/25"><Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />{VERIFIED.ratingValue}</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {(selected.features || []).map((f, i) => <li key={i} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75">{f}</li>)}
            </ul>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-inset ring-white/10">
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">Outstation</dt>
                <dd className="mt-0.5 font-display-serif text-xl font-bold tabular-nums text-amber-300">{selected.outstationRate}</dd>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-inset ring-white/10">
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">Local (8 hrs / 80 km)</dt>
                <dd className="mt-0.5 text-base font-semibold text-white">{selected.localRate}</dd>
              </div>
              <div className="col-span-2 rounded-xl bg-amber-400/10 p-3.5 ring-1 ring-inset ring-amber-400/25 sm:col-span-1">
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200/80">{estimate ? 'Est. this route' : 'Exact fare'}</dt>
                <dd className="mt-0.5 font-display-serif text-xl font-bold tabular-nums text-white">{estimate ? `≈ ₹${estimate.toLocaleString('en-IN')}` : 'On request'}</dd>
                {estimate && <dd className="mt-0.5 text-[11px] text-white/60">{Math.round(distanceKmNum)} km billed both ways</dd>}
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-white/45">Rate covers fuel, driver and AC. Tolls, parking, state permits and the night driver allowance are extra. A one-way drop is billed at the same rate as a round trip.</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('tempo_route_seater_selector')} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book {selectedSeats} Seater on WhatsApp</a>
              <a href="tel:+917668570551" data-keep-call onClick={() => trackPhoneCall('tempo_route_seater_selector')} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"><Phone className="h-4 w-4" aria-hidden="true" />Call now</a>
            </div>
            {selectedSeats && (
              <Link href={`/${selectedSeats}-seater-tempo-traveller`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 underline-offset-4 hover:text-amber-200 hover:underline">
                View {selectedSeats} seater details, specs &amp; routes<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
