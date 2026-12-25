// Server-rendered static sections lifted out of the client RouteClientContent
// (page-speed Part B, Dec 2026). These sections read only props — no trip-type
// toggle, no event handlers, no browser APIs — so there is no reason for them
// to sit inside the page's client component and be re-executed in the browser.
// page.js renders them on the server and passes the result into
// RouteClientContent as node props, so their markup never enters the hydration
// payload. The markup below is a verbatim copy of what RouteClientContent used
// to render inline; the only change is the two IIFE wrappers becoming plain
// conditionals, which produce identical output.

import Link from '@/components/ui/JourneyLink';
import OfficeLocations from '@/components/cities/OfficeLocations';
import { MapPin, ArrowRight, Clock, Navigation } from '@/components/ui/icons';
import { canonicalClientHref } from '@/lib/seo/client-route-exists';

// Local copies of the two slug helpers that lived in RouteClientContent. They
// are pure string functions; duplicated here so this server module needs no
// import from the client module.
function citySlug(name) {
  return String(name || '').trim().toLowerCase().replace(/\s+/g, '-');
}

function createRouteSlug(cityName, destination) {
  if (!cityName || !destination) return '';
  return `${cityName.toLowerCase().replace(/\s+/g, '-')}-to-${destination.toLowerCase().replace(/\s+/g, '-')}`;
}

export function OfficeAndRelatedRoutes({
  cityName,
  formattedCityName,
  formattedDestination,
  routeOffices = [],
  routes = [],
}) {
  return (
    <>
      {/* ==================== OFFICE LOCATIONS ==================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <OfficeLocations
            originCity={formattedCityName}
            destinationCity={formattedDestination}
            offices={routeOffices}
          />
        </div>
      </section>

      {/* ==================== RELATED ROUTES ==================== */}
      <section className="bg-aurora-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 px-4 py-2 rounded-full mb-4">
              <Navigation className="w-4 h-4 text-amber-600" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-700">Explore More</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-3">
              Which other routes can I book from <span className="text-gradient-gold">{formattedCityName}</span>?
            </h2>
            <p className="text-slate-600 mb-6">
              Explore other popular destinations with transparent pricing
            </p>
            <Link
              href={`/${citySlug(cityName)}`}
              className="inline-flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800 px-6 py-3 lg:py-2.5 rounded-full font-bold transition-colors"
            >
              View all routes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {routes
              .filter(r => r.destination !== formattedDestination)
              .slice(0, 8)
              .map((routeItem, index) => (
                <div key={index} className="group">
                  <Link
                    href={canonicalClientHref(`/${createRouteSlug(cityName, routeItem.destination)}`)}
                    className="block relative h-full"
                  >
                    <div className="relative h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 group-hover:border-amber-300 group-hover:shadow-xl group-hover:-translate-y-1">
                      <div className="h-1.5 bg-gradient-to-r from-[#FACF2D] via-amber-400 to-[#D4A017]" />
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 rounded-xl bg-amber-400/15 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
                            <MapPin className="w-5 h-5 text-amber-600 group-hover:text-slate-900 transition-colors" />
                          </div>
                          <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-lg mb-3 group-hover:text-amber-700 transition-colors">
                          {routeItem.destination}
                        </h3>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2.5 py-1 rounded-lg">
                            <Navigation className="w-3.5 h-3.5" />
                            {routeItem.distance}
                          </span>
                          <span className="flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2.5 py-1 rounded-lg">
                            <Clock className="w-3.5 h-3.5" />
                            {routeItem.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function TravelGuidesAndPopular({
  formattedCityName,
  relatedContent = [],
  relatedRoutes = [],
  serviceCrossLinks = [],
}) {
  return (
    <>
      {/* ==================== TRAVEL GUIDES & TOURS ==================== */}
      {relatedContent && relatedContent.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Want more travel guides &amp; tours?</h2>
            <p className="text-gray-600 mb-6">Plan your trip with our detailed guides</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedContent.slice(0, 6).map((item, index) => (
                <Link key={index} href={item.url} className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-yellow-400 hover:shadow-lg transition-all duration-300">
                  <h3 className="text-gray-900 font-semibold group-hover:text-yellow-600 transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== POPULAR ROUTES & SERVICES ==================== */}
      {(relatedRoutes.length > 0 || serviceCrossLinks.length > 0) && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {relatedRoutes.length > 0 && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">More Routes from {formattedCityName}</h2>
                <p className="text-gray-600 mb-6">Explore other popular cab routes</p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
                  {relatedRoutes.map((route, index) => (
                    <Link key={index} href={route.url} className="group bg-gray-50 rounded-xl border border-gray-200 p-4 hover:border-yellow-400 hover:shadow-md transition-all text-center">
                      <p className="text-gray-900 font-semibold text-sm group-hover:text-yellow-600">{route.origin} → {route.destination}</p>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {serviceCrossLinks.length > 0 && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">What other services do we offer in {formattedCityName}?</h2>
                <p className="text-gray-600 mb-6">Other taxi services available</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {serviceCrossLinks.slice(0, 8).map((service, index) => (
                    <Link key={index} href={service.url} className="group bg-gray-50 rounded-xl border border-gray-200 p-4 hover:border-yellow-400 hover:shadow-md transition-all">
                      <p className="text-gray-900 font-semibold text-sm group-hover:text-yellow-600">{service.name}</p>
                      <p className="text-gray-500 text-xs mt-1">{service.description}</p>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
