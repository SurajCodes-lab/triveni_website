'use client';

import React, { useCallback } from 'react';
// Centralized icon imports for better bundle optimization
import { MapPin, Phone, Clock, Navigation, Mail, Sparkles, Building2, CheckCircle, ArrowRight } from '@/components/ui/icons';
import { WhatsAppIcon as BsWhatsapp } from '@/components/ui/icons';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';

/**
 * Turn an office's human-readable timings into a schema.org opening-hours
 * string, or null when it cannot be read confidently.
 *
 * "24/7 Available", "24/7 Open", "Open all day"  ->  Mo-Su 00:00-23:59
 * "9:00 AM to 5:00 PM", "10 AM - 8 PM"           ->  Mo-Su 09:00-17:00
 * anything else                                  ->  null (key omitted)
 */
function scheduleFor(timings) {
  const t = String(timings || '').trim();
  if (!t) return null;
  if (/24\s*[/x×]\s*7|all day|round the clock/i.test(t)) return 'Mo-Su 00:00-23:59';

  const m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*(?:to|-|–)\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);
  if (!m) return null;
  const to24 = (h, min, mer) => {
    let hh = Number(h);
    if (!Number.isFinite(hh)) return null;
    const M = (mer || '').toUpperCase();
    if (M === 'PM' && hh < 12) hh += 12;
    if (M === 'AM' && hh === 12) hh = 0;
    if (hh > 23) return null;
    return String(hh).padStart(2, '0') + ':' + String(Number(min || 0)).padStart(2, '0');
  };
  // A missing meridiem on the opening time takes the closing one, which is how
  // "10 AM - 8 PM" and "9 to 5" are meant to read.
  const open = to24(m[1], m[2], m[3] || m[6]);
  const close = to24(m[4], m[5], m[6] || m[3]);
  if (!open || !close) return null;
  return 'Mo-Su ' + open + '-' + close;
}

const OfficeCard = ({ office, cityName, isOrigin = false, index }) => {
  const handleCall = useCallback(() => {
    trackPhoneCall('office_locations');
    window.open(`tel:+91${office.contact.phone}`, '_blank');
  }, [office.contact.phone]);

  const handleWhatsApp = useCallback(() => {
    trackWhatsAppClick('office_locations');
    const message = `Hi, I'm interested in your taxi services at ${office.name}, ${cityName}. Please share more details about cab booking and rates.`;
    window.open(`https://wa.me/${office.contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  }, [office.contact.whatsapp, office.name, cityName]);

  const handleGetDirections = useCallback(() => {
    const address = encodeURIComponent(office.fullAddress);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  }, [office.fullAddress]);

  // What this office card is allowed to claim.
  //
  // It used to emit a full LocalBusiness per card: its own name, street
  // address, phone, opening hours and geo coordinates. Rendered on the city
  // pages, that published nine separate business premises across roughly 1,100
  // pages — one for Agra, Jaipur, Shimla, Manali and the rest.
  //
  // Google's guidelines allow a listing only where there is a real, staffed
  // address. A LocalBusiness node asserting premises that are not staffed is
  // the single most common cause of a profile suspension, and it also competes
  // with the one genuine entity declared in the root layout.
  //
  // So the registered office emits nothing here — the root layout already
  // declares it, and a second copy would be a duplicate entity — and every
  // city office emits a Service instead: we serve this city, provided by the
  // one business, with no address and no coordinates of its own. The card on
  // the page is unchanged; only what the markup claims has changed.
  const isRegisteredOffice = /registered office/i.test(office.name || '');

  const generateOfficeStructuredData = () => {
    if (isRegisteredOffice) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `Taxi Service in ${cityName}`,
      "serviceType": "Taxi service",
      "description": `Cab booking, outstation trips and local sightseeing in ${cityName}.`,
      "areaServed": { "@type": "Place", "name": cityName },
      "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" }
    };
  };

  return (
    <>
      {!isRegisteredOffice && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOfficeStructuredData()) }}
        />
      )}
      <article className="group h-full reveal-up">
        <div className="relative bg-white rounded-2xl border-2 border-slate-100 overflow-hidden transition-all duration-500 hover:border-[#FACF2D] hover:shadow-2xl hover:shadow-[#FACF2D]/20 hover:-translate-y-1 h-full flex flex-col">
          {/* Top Gradient Bar */}
          <div className={`h-1.5 bg-gradient-to-r ${isOrigin ? 'from-blue-400 via-blue-500 to-blue-600' : 'from-green-400 via-emerald-400 to-green-500'}`} />

          <div className="p-6 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex items-start gap-4 mb-5">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                isOrigin
                  ? 'bg-gradient-to-br from-blue-100 to-blue-50 group-hover:bg-blue-500'
                  : 'bg-gradient-to-br from-green-100 to-emerald-50 group-hover:bg-green-500'
              }`}>
                <Building2 className={`w-7 h-7 transition-colors ${isOrigin ? 'text-blue-600 group-hover:text-white' : 'text-green-600 group-hover:text-white'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                  {office.name}
                </h3>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                  isOrigin
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {isOrigin ? '📍 Pickup Office' : '🎯 Drop Office'}
                </span>
              </div>
            </div>

            {/* Address */}
            <div className="flex-1">
              <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4A017] mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-slate-700 font-medium text-sm leading-relaxed">
                      {office.address}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      <span>{cityName}</span> - <span>{office.pincode}</span>
                    </p>
                    {office.landmark && (
                      <p className="text-sm text-slate-500 mt-1">
                        <span className="font-medium">Landmark:</span> {office.landmark}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Timing & Contact */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50/50 rounded-xl p-3 border border-green-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-bold text-green-700">{office.timings}</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-bold text-slate-700">+91-{office.contact.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
 onClick={handleCall}
 className="bg-[#FACF2D] text-black py-3 px-4 rounded-xl text-sm font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 tap-shrink"
 aria-label={`Call taxi office at ${office.contact.phone}`}>
                  <Phone className="w-4 h-4" />
                  Call Now
                </button>

                <button
 onClick={handleWhatsApp}
 className="bg-green-500 text-white py-3 px-4 rounded-xl text-sm font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 tap-shrink"
 aria-label={`WhatsApp taxi office in ${cityName}`}>
                  <BsWhatsapp className="w-4 h-4" />
                  WhatsApp
                </button>
              </div>

              <button
 onClick={handleGetDirections}
 className="w-full bg-slate-900 text-white py-3 px-4 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 tap-shrink"
 aria-label={`Get directions to taxi office in ${cityName}`}>
                <Navigation className="w-4 h-4" />
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Shine effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
        </div>
      </article>
    </>
  );
};

const OfficeLocations = ({ originCity, destinationCity, offices }) => {
  if (!offices || (!offices.origin && !offices.destination)) {
    return null;
  }

  const benefits = [
    { icon: "🤝", text: "Personal taxi booking assistance" },
    { icon: "💰", text: "Transparent cab fare discussion" },
    { icon: "🚗", text: "Vehicle inspection available" },
    { icon: "🗺️", text: "Custom outstation tour planning" },
    { icon: "🚨", text: "24/7 emergency taxi support" },
    { icon: "📍", text: "Local area taxi expertise" }
  ];

  const generateOfficeListStructuredData = () => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `Taxi Service Offices - ${originCity} to ${destinationCity}`,
    "description": `Visit our taxi booking offices for professional cab service between ${originCity} and ${destinationCity}`,
    "numberOfItems": [offices.origin, offices.destination].filter(Boolean).length,
    "itemListElement": [
      offices.origin && {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Service",
          "name": `Taxi Service in ${originCity}`,
          "areaServed": { "@type": "Place", "name": originCity },
          "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" }
        }
      },
      offices.destination && {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Service",
          "name": `Taxi Service in ${destinationCity}`,
          "areaServed": { "@type": "Place", "name": destinationCity },
          "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" }
        }
      }
    ].filter(Boolean)
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOfficeListStructuredData()) }}
      />
      <section className="space-y-8" aria-labelledby="office-locations-heading">
        {/* Header */}
        <div
 className="text-center reveal-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FACF2D]/20 to-yellow-100 px-4 py-2 rounded-full mb-4">
            <Building2 className="w-4 h-4 text-[#D4A017]" />
            <span className="text-sm font-semibold text-[#D4A017]">OUR OFFICES</span>
          </div>
          <h2 id="office-locations-heading" className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Visit Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A017] to-[#FACF2D]">Booking Offices</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Get personalized assistance for your {originCity} to {destinationCity} trip at our local offices
          </p>
        </div>

        {/* Office Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offices.origin && (
            <OfficeCard
              office={offices.origin}
              cityName={originCity}
              isOrigin={true}
              index={0}
            />
          )}
          {offices.destination && (
            <OfficeCard
              office={offices.destination}
              cityName={destinationCity}
              isOrigin={false}
              index={1}
            />
          )}
        </div>

        {/* Benefits Section */}
        <div className="reveal-up">
          <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
            </div>

            <div className="relative p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#FACF2D] flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Why Visit Our Offices?</h3>
                  <p className="text-white/60 text-sm">Get personalized taxi booking assistance</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {benefits.map((benefit, index) => (
                  <div
 key={index}
 className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/20 transition-all reveal-up">
                    <span className="text-2xl">{benefit.icon}</span>
                    <span className="text-white text-sm font-medium">{benefit.text}</span>
                    <CheckCircle className="w-4 h-4 text-[#FACF2D] ml-auto flex-shrink-0" />
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-white/50 text-sm text-center">
                  💡 <span className="font-medium text-[#FACF2D]">Pro Tip:</span> Visit our offices for exclusive deals and personalized travel recommendations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OfficeLocations;
