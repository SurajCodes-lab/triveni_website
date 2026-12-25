// Server-rendered Why-Choose / Route-Information / Route-Highlights sections
// lifted out of the client RouteClientContent (page-speed Part B, increment 2,
// Dec 2026). Static: reads only props, no toggle/handlers/browser APIs, so it
// renders on the server and never enters the hydration payload. The JSX below
// is a verbatim move of what RouteClientContent rendered inline.

import Link from '@/components/ui/JourneyLink';
import { phoneNumber } from '@/utilis/contact';
import {
  Phone, MapPin, Car, ChevronRight, Users, ArrowRight, Clock,
  Star, Shield, CheckCircle, Navigation, CreditCard, Headphones,
  Award, Sparkles, Route, Fuel, Zap, Gift, Bus,
  BadgeCheck, Snowflake, CircleDot, ShieldCheck
} from '@/components/ui/icons';

// Pure helpers copied from RouteClientContent (they lived there as locals).
const article = (word) => (/^[aeiou]/i.test(String(word || '').trim()) ? 'an' : 'a');

function LaneDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <span className="h-[2px] w-14 route-dashed text-amber-400/70" />
      <CircleDot className="h-3.5 w-3.5 text-amber-400" />
      <span className="h-[2px] w-14 route-dashed text-amber-400/70" />
    </div>
  );
}

export function WhyChooseRouteInfoHighlights({
  route,
  stopLinks,
  estimatedDistance,
  estimatedTime,
  formattedCityName,
  formattedDestination,
  destination,
}) {
  return (
    <>
{/* ==================== WHY CHOOSE US — DARK GLASS GRID (v2) ==================== */}
      <section className="bg-aurora grain-overlay relative overflow-hidden py-16 md:py-24">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-amber-400 mb-3">Why Triveni Cabs™</p>
            <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
              Why book {article(formattedCityName)} {formattedCityName} to {formattedDestination} cab with <span className="text-gradient-gold">Triveni Cabs™</span>?
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              A reliable {formattedCityName} to {formattedDestination} taxi service, the fare in writing before pickup
            </p>
            <LaneDivider className="mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

            {/* Large Card - Safety */}
            <div className="lg:col-span-2 border-gradient-gold group glass-dark rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex rounded-2xl bg-amber-400/15 p-4">
                  <Shield className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">100% Safe &amp; Secure Journey</h3>
                <p className="text-white/70 text-lg mb-6 max-w-xl">
                  Drivers are police-verified and experienced on the {formattedCityName} to{' '}
                  {formattedDestination} road, which matters more on a {route.time || estimatedTime}{' '}
                  drive than general experience does. Live GPS tracking, an SOS button and
                  round-the-clock monitoring run for the whole journey.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Verified Drivers', 'GPS Tracking', 'Live Trip Sharing', 'SOS Support'].map((item, i) => (
                    <span key={i} className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="glass-dark rounded-3xl p-6 md:p-8 transition-colors duration-300 hover:border-amber-400/40">
              <div className="mb-5 inline-flex rounded-2xl bg-amber-400/15 p-4">
                <CreditCard className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Transparent Pricing</h3>
              <p className="text-white/60 mb-4">
                No hidden charges. Pay per km with clear breakdown of toll, parking, and taxes.
              </p>
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle className="w-5 h-5" />
                <span>Fixed rates guaranteed</span>
              </div>
            </div>

            {/* Fleet Card */}
            <div className="glass-dark rounded-3xl p-6 md:p-8 transition-colors duration-300 hover:border-amber-400/40">
              <div className="mb-5 inline-flex rounded-2xl bg-amber-400/15 p-4">
                <Car className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Premium Fleet</h3>
              <p className="text-white/60 mb-4">
                Well-maintained AC vehicles from Sedan to 56-seater buses. Clean and sanitized.
              </p>
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle className="w-5 h-5" />
                <span>Regular maintenance</span>
              </div>
            </div>

            {/* Support Card */}
            <div className="glass-dark rounded-3xl p-6 md:p-8 text-white transition-colors duration-300 hover:border-amber-400/40">
              <div className="mb-5 inline-flex rounded-2xl bg-amber-400/15 p-4">
                <Headphones className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Customer Support</h3>
              <p className="text-white/60 mb-4">
                Round-the-clock assistance via call and WhatsApp. We are always here to help.
              </p>
              <a href={`tel:+91${phoneNumber}`} className="text-[#FACF2D] font-bold text-lg">
                {phoneNumber}
              </a>
            </div>

            {/* Experience Card */}
            <div className="border-gradient-gold group glass-dark rounded-3xl p-6 md:p-8 text-white">
              <div className="mb-5 inline-flex rounded-2xl bg-amber-400/15 p-4">
                <Award className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Trusted Since 2015</h3>
              <p className="text-white/60 mb-4">
                Trusted by families, corporates, and tour operators across India.
              </p>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-amber-400" fill="currentColor" />
                ))}
                <span className="ml-2 font-bold">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ==================== ROUTE INFORMATION — v2 STAT TILES ==================== */}
      <section className="bg-aurora-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 px-4 py-2 rounded-full mb-4">
              <Route className="w-4 h-4 text-amber-600" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-700">Route Guide</span>
            </div>
            <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4">
              What route does the {formattedCityName} to <span className="text-gradient-gold">{formattedDestination}</span> cab take?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Distance, travel time, stops &amp; fare for {formattedCityName} to {formattedDestination} by car
            </p>
            <LaneDivider className="mt-5" />
          </div>

          {/* Journey stat tiles — glass, gold icon chips, foil key figures */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-10">
            {[
              { icon: Navigation, label: 'Distance', value: route.distance || estimatedDistance },
              { icon: Clock, label: 'Duration', value: route.time || estimatedTime },
              { icon: Route, label: 'Best Route', value: 'NH48 Highway' },
              { icon: CheckCircle, label: 'Road Condition', value: 'Excellent' },
            ].map((tile, i) => (
              <div key={i} className="rounded-2xl border border-amber-100 bg-white/70 backdrop-blur-sm p-5 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-lg">
                <div className="mb-3 inline-flex rounded-xl bg-amber-400/15 p-2.5">
                  <tile.icon className="h-5 w-5 text-amber-600" />
                </div>
                <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500 mb-1">{tile.label}</p>
                <p className="text-lg md:text-xl font-black text-gradient-gold leading-tight">{tile.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Best Travel Times */}
            <div className="group rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl h-full">
              <div className="h-1.5 bg-gradient-to-r from-[#FACF2D] via-amber-400 to-[#D4A017]" />
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="rounded-xl bg-amber-400/15 p-3">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Best Travel Times</h3>
                </div>
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-emerald-50 to-green-50/50 rounded-xl p-4 border border-emerald-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-900">Early Morning</span>
                      <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        Fastest
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm">5:00 AM - 7:00 AM</p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-sky-50/50 rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-900">Late Morning</span>
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">Comfortable</span>
                    </div>
                    <p className="text-slate-600 text-sm">10:00 AM - 12:00 PM</p>
                  </div>
                  <div className="bg-gradient-to-r from-amber-50 to-yellow-50/50 rounded-xl p-4 border border-amber-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-900">Evening</span>
                      <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">Traffic</span>
                    </div>
                    <p className="text-slate-600 text-sm">5:00 PM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What's Included */}
            <div className="group rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl h-full">
              <div className="h-1.5 bg-gradient-to-r from-[#D4A017] via-amber-400 to-[#FACF2D]" />
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="rounded-xl bg-amber-400/15 p-3">
                    <Gift className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">What’s Included</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { icon: Fuel, label: 'Fuel charges' },
                    { icon: Users, label: 'Professional driver' },
                    { icon: Snowflake, label: 'Air conditioning' },
                    { icon: MapPin, label: 'GPS navigation' },
                    { icon: Shield, label: 'Insurance coverage' },
                    { icon: Headphones, label: '24/7 support' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3 border border-slate-100 hover:border-amber-200 hover:bg-amber-50/40 transition-all">
                      <div className="w-8 h-8 rounded-lg bg-amber-400/15 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-amber-600" />
                      </div>
                      <span className="text-slate-700 font-medium text-sm">{item.label}</span>
                      <CheckCircle className="w-4 h-4 text-emerald-500 ml-auto shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ==================== ROUTE HIGHLIGHTS + GOLD LANE TIMELINE ==================== */}
      {route.routeHighlights && (
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl font-black tracking-tight text-slate-900 mb-8">
              How long does the {formattedCityName} to <span className="text-gradient-gold">{formattedDestination}</span> drive take?
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              <div className="space-y-5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-amber-300">
                  <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <span className="rounded-lg bg-amber-400/15 p-1.5"><Route className="w-4 h-4 text-amber-600" /></span> Route Highlights
                  </h3>
                  <p className="text-slate-600">{route.routeHighlights}</p>
                </div>
                {route.bestTimeToTravel && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-amber-300">
                    <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <span className="rounded-lg bg-amber-400/15 p-1.5"><Clock className="w-4 h-4 text-amber-600" /></span> Best Time to Travel
                    </h3>
                    <p className="text-slate-600">{route.bestTimeToTravel}</p>
                  </div>
                )}
                {route.localTip && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-amber-300">
                    <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                      <span className="rounded-lg bg-amber-400/15 p-1.5"><Sparkles className="w-4 h-4 text-amber-600" /></span> Local Tip
                    </h3>
                    <p className="text-slate-600">{route.localTip}</p>
                  </div>
                )}
              </div>

              {/* Gold lane timeline: origin → stops → foil destination badge */}
              {route.popularStops?.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 md:p-8">
                  <h3 className="font-semibold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="rounded-lg bg-amber-400/15 p-1.5"><MapPin className="w-4 h-4 text-amber-600" /></span> Popular Stops Along the Way
                  </h3>
                  <div className="relative pl-5">
                    {/* gold lane line */}
                    <div className="absolute left-[9px] top-2 bottom-2 w-px border-l-2 border-dashed border-amber-400/50" aria-hidden="true" />

                    {/* origin node */}
                    <div className="relative mb-4 flex items-center gap-4">
                      <span className="absolute -left-5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 ring-4 ring-amber-100" aria-hidden="true">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                      </span>
                      <span className="ml-4 text-sm font-black uppercase tracking-wide text-slate-900">{formattedCityName}</span>
                    </div>

                    {/* Stop cards. Each href is resolved on the server and handed
                          down as stopLinks, because this is a client component
                          and the build manifest never reaches the browser. A
                          stop with no page of its own — the waypoint towns on
                          the Dehradun and Haridwar corridors — is still shown,
                          as a card rather than a link: the halt is useful
                          information about the route, and it was previously a
                          link to a 404. */}
                      <div className="space-y-3">
                        {(stopLinks?.length ? stopLinks : (route.popularStops || []).map((s) => ({ name: s, href: null }))).map(({ name, href }) => {
                          const card = "ml-4 flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm";
                          return (
                            <div key={name} className="relative flex items-center">
                              <span className="absolute -left-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-amber-400 bg-white" aria-hidden="true" />
                              {href ? (
                                <Link href={href} className={`${card} transition-all hover:border-amber-300 hover:text-amber-700 hover:shadow-md`}>
                                  {name}
                                  <ArrowRight className="h-4 w-4 text-amber-500 shrink-0" />
                                </Link>
                              ) : (
                                <span className={card}>{name}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                    {/* destination foil badge */}
                    <div className="relative mt-4 flex items-center gap-4">
                      <span className="absolute -left-5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 ring-4 ring-amber-100" aria-hidden="true">
                        <MapPin className="h-3 w-3 text-amber-400" />
                      </span>
                      <span className="ml-4 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5">
                        <span className="text-sm font-black text-gradient-gold">{formattedDestination}</span>
                        <span className="text-[0.6rem] font-bold uppercase tracking-widest text-white/50">Destination</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function ThingsToDo({
  formattedCityName,
  formattedDestination,
  destinationInfo,
  sightseeingHref,
}) {
  return (
    <>
{/* ==================== THINGS TO DO AT DESTINATION ==================== */}
      {destinationInfo && destinationInfo.localAttractions && destinationInfo.localAttractions.length > 0 && (
        <section className="py-12 md:py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-4xl font-black tracking-tight text-slate-900 mb-3">
              What can you do in <span className="text-gradient-gold">{formattedDestination}</span> after you arrive?
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-3xl">
              {destinationInfo.description || `Explore the best of ${formattedDestination} after your cab ride from ${formattedCityName}.`}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {destinationInfo.localAttractions.slice(0, 6).map((attraction, index) => (
                <div key={index} className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-400/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-amber-700 font-black text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{attraction.name || attraction}</h3>
                      {attraction.description && (
                        <p className="text-slate-600 text-sm mt-1 leading-relaxed">{attraction.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {destinationInfo.travelTips && destinationInfo.travelTips.length > 0 && (
              <div className="mt-8 bg-amber-50 rounded-2xl p-6 border border-amber-200/50">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600" /> Travel Tips for {formattedDestination}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {destinationInfo.travelTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-800 transition-colors"
              >
                Explore {formattedDestination} Cab Services <ArrowRight className="w-4 h-4" />
              </Link>
              {(sightseeingHref === undefined || sightseeingHref) && (
              <Link
                href={sightseeingHref || `/sightseeing/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-amber-200 transition-colors"
              >
                {formattedDestination} Sightseeing Tours <ArrowRight className="w-4 h-4" />
              </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
