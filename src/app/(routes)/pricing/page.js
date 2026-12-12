import React from 'react';
import Link from '@/components/ui/CanonicalLink';
// Centralized icon imports for better bundle optimization
import { Car, Users, Truck, Bus, Shield, Clock, MapPin, Phone, CheckCircle, Star } from '@/components/ui/icons';
import FareCalculator from '@/components/calculator/FareCalculator';
import { COMPANY_INFO } from '@/lib/seo/constants';
import { generatePricingTableSchema, generateSpeakableSchema } from '@/lib/seo/aeo-generators';
import { getArticleSchema, getHowToSchema } from '@/lib/seo/speakable-helpers';
import { tightenTitle } from '@/lib/seo/serp-ctr';
import { PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, fareFor, groupDigits } from '@/utilis/pricing';
import { GROUP_VEHICLE_RATES, rateFor, rateFrom } from '@/utilis/groupVehicleRates';
import { busFleet } from '@/utilis/busFleet';
import { getDistanceRoute } from '@/utilis/distanceData';
import PageHeroImage from '@/components/content/PageHeroImage';

export const revalidate = 3600;


// Every figure below is the engine's: PER_KM and the daily minimum from pricing.js, the
// group-vehicle bands from groupVehicleRates.js, the bus fleet's own published bands from
// busFleet.js, and the route fares from fareFor() on the distance records. The driver's
// night allowance is at actual (the published terms), so it is not a column. Week 61.
const MIN_KM = String(OUTSTATION_MIN_KM);
const band = (cls, seats) => { const [lo, hi] = rateFor(cls, seats).range; return lo === hi ? String(lo) : `${lo}-${hi}`; };
const busBand = (b) => b.ratePerKm.replace(/₹|\/km/g, '').replace(/\s+/g, '');
const deluxeSeats = Object.keys(GROUP_VEHICLE_RATES.deluxe.seats).map(Number);
const TEMPO_LO = Math.min(...deluxeSeats.map((n) => rateFor('deluxe', n).range[0]));
const TEMPO_HI = Math.max(...deluxeSeats.map((n) => rateFor('deluxe', n).range[1]));
const BUS_LO = Math.min(...busFleet.map((b) => Number(b.ratePerKm.match(/\d+/g)[0])));
const BUS_HI = Math.max(...busFleet.map((b) => Number(b.ratePerKm.match(/\d+/g)[1])));
const TEMPO_RANGE = `₹${TEMPO_LO}-${TEMPO_HI}/km`;
const BUS_RANGE = `₹${BUS_LO}-${BUS_HI}/km`;

export const metadata = {
  title: tightenTitle(`Taxi Rates 2026 — Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Transparent`),
  description: `Triveni Cabs™ pricing: Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Tempo ${TEMPO_RANGE}, Bus ${BUS_RANGE}. No hidden charges; the rate covers the driver, fuel and GST, tolls at actual.`,
  keywords: 'taxi rates India, cab fare calculator, taxi price per km, sedan rental rates, SUV hire price, tempo traveller rates, bus rental cost, outstation taxi fare, airport taxi rates, transparent taxi pricing',
  openGraph: {
    title: `Taxi Rates & Pricing — Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km | Triveni Cabs™`,
    description: `Transparent taxi pricing. Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Tempo ${TEMPO_RANGE}. No hidden charges. Get instant fare estimates.`,
    url: 'https://www.trivenicabs.in/pricing',
  },
  alternates: {
    canonical: '/pricing',
  }
,
  twitter: {
    card: 'summary_large_image',
    title: `Taxi Rates & Pricing — Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km | Triveni Cabs™`,
    description: `Transparent taxi pricing. Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Tempo ${TEMPO_RANGE}. No hidden charges. Get instant fare estimates.`,
    creator: '@trivenicabs',
    site: '@trivenicabs',
  },
};


const vehiclePricing = [
  {
    category: 'Sedans',
    icon: Car,
    color: 'amber',
    vehicles: [
      { name: 'Swift Dzire', seats: '4', pricePerKm: String(PER_KM.sedan), minKm: MIN_KM, localRate: `₹${groupDigits(LOCAL_PACKAGE.base.sedan)} (4 hr / ${LOCAL_PACKAGE.includedKm} km)` },
      { name: 'Toyota Etios', seats: '4', pricePerKm: String(PER_KM.sedan), minKm: MIN_KM },
      { name: 'Honda Amaze', seats: '4', pricePerKm: String(PER_KM.sedan), minKm: MIN_KM },
    ]
  },
  {
    category: 'SUVs',
    icon: Car,
    color: 'blue',
    vehicles: [
      { name: 'Maruti Ertiga', seats: '6', pricePerKm: String(PER_KM.ertiga), minKm: MIN_KM, localRate: `₹${groupDigits(LOCAL_PACKAGE.base.ertiga)} (4 hr / ${LOCAL_PACKAGE.includedKm} km)` },
      { name: 'Innova Crysta', seats: '7', pricePerKm: String(PER_KM.innova), minKm: MIN_KM, localRate: `₹${groupDigits(LOCAL_PACKAGE.base.innova)} (4 hr / ${LOCAL_PACKAGE.includedKm} km)`, popular: true },
    ]
  },
  {
    category: 'Tempo Travellers',
    icon: Truck,
    color: 'green',
    vehicles: [12, 16, 17, 20, 26].map((n) => ({
      name: `${n}-Seater Tempo Traveller`,
      seats: String(n),
      pricePerKm: band('deluxe', n),
      minKm: MIN_KM,
      ...(n === 12 ? { localRate: `₹${groupDigits(LOCAL_PACKAGE.base.tempo)} (4 hr / ${LOCAL_PACKAGE.includedKm} km)` } : {}),
      ...(n === 17 ? { popular: true } : {}),
    }))
  },
  {
    category: 'Buses',
    icon: Bus,
    color: 'purple',
    vehicles: busFleet.slice(0, 5).map((b, i) => ({
      name: b.name, seats: b.seaterType.replace(/\D/g, ''), pricePerKm: busBand(b), minKm: MIN_KM, minCharge: b.minimumCharge, ...(i === 2 ? { popular: true } : {}),
    }))
  },
  {
    category: 'Luxury Volvo Coaches',
    icon: Bus,
    color: 'indigo',
    vehicles: busFleet.slice(5).map((b, i) => ({
      name: b.name, seats: b.seaterType.replace(/\D/g, ''), pricePerKm: busBand(b), minKm: MIN_KM, minCharge: b.minimumCharge, ...(i === 0 ? { popular: true } : {}),
    }))
  }
];

// Popular routes: the distance records' kilometres, priced by the engine (one-way, sedan and SUV).
const POPULAR_PAIRS = [['Delhi', 'Agra'], ['Delhi', 'Jaipur'], ['Delhi', 'Manali'], ['Delhi', 'Shimla'], ['Delhi', 'Haridwar'], ['Delhi', 'Chandigarh'], ['Chandigarh', 'Manali'], ['Chandigarh', 'Shimla']];
const popularRoutes = POPULAR_PAIRS.map(([from, to]) => {
  const r = getDistanceRoute(`${from.toLowerCase()}-to-${to.toLowerCase()}`);
  const km = r?.distance?.km;
  if (!km) return null;
  return { from, to, distance: `${km} km`, sedanPrice: groupDigits(fareFor(km, 'sedan').amount), suvPrice: groupDigits(fareFor(km, 'suv').amount) };
}).filter(Boolean);

// What's included/excluded
const inclusions = [
  'AC Vehicle',
  'Experienced Driver',
  'Fuel Charges',
  'GST',
];

const exclusions = [
  'Toll Charges (as per actuals)',
  'Parking Charges',
  'Entry Fees to Monuments',
  'Personal Expenses',
  'State entry taxes (as per actuals)',
  'Driver night allowance, per night the driver is away (as per actuals)',
  'Extra hours on a local package, at the published extra-hour rate',
];

export default function PricingPage() {
  const colorClasses = {
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', icon: 'bg-amber-100' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', icon: 'bg-blue-100' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', icon: 'bg-green-100' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', icon: 'bg-purple-100' },
    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', icon: 'bg-indigo-100' },
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section - Ultra-Premium v2 dark */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-14 sm:py-20 md:py-24">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FACF2D] via-amber-400 to-orange-400" />
        <div className="absolute -top-24 right-[10%] w-80 h-80 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-[5%] w-72 h-72 bg-[#FACF2D]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-sm sm:text-base">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[#FACF2D]" />
              <span className="font-medium text-white/80">100% Transparent Pricing</span>
            </div>
            <h1 className="speakable-headline font-display-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Taxi Rates &amp; <span className="text-gold-foil">Pricing</span>
            </h1>
            <PageHeroImage slug="pricing" />
            <p className="speakable-lead text-base sm:text-xl md:text-2xl text-white/70 mb-6 sm:mb-8 px-4">
              Sedan from <span className="font-bold text-white">₹{PER_KM.sedan}/km</span> • SUV from <span className="font-bold text-white">₹{PER_KM.ertiga}/km</span> • No Hidden Charges
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href={`tel:+91${COMPANY_INFO.phone.display.replace(/\s/g, '')}`}
                className="w-full sm:w-auto lg:w-auto inline-flex items-center justify-center gap-2 bg-[#FACF2D] text-black font-semibold px-6 py-3 sm:py-3.5 lg:px-5 lg:py-2 lg:text-[13px] rounded-xl hover:bg-amber-300 transition-colors touch-manipulation active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 lg:w-4 lg:h-4" />
                Call for Best Rates
              </a>
              <div className="flex items-center gap-1 text-white/90 text-sm sm:text-base">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#FACF2D] text-[#FACF2D]" />
                <span className="font-semibold">4.9</span>
                <span className="text-white/60">• 10,000+ Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fare Calculator */}
      <FareCalculator />

      {/* Vehicle Pricing Tables - Mobile Optimized */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-display-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Complete Price List
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Transparent per-kilometer rates for all vehicle types. Prices applicable for outstation trips.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {vehiclePricing.map((category) => {
              const colors = colorClasses[category.color];
              const IconComponent = category.icon;

              return (
                <div key={category.category} className={`${colors.bg} rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border ${colors.border}`}>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colors.icon} rounded-xl flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.text}`} />
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{category.category}</h3>
                  </div>

                  {/* Mobile Card View */}
                  <div className="block md:hidden space-y-3">
                    {category.vehicles.map((vehicle, index) => (
                      <div key={index} className={`bg-white rounded-lg p-4 shadow-sm ${vehicle.popular ? 'ring-2 ring-amber-400' : ''}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-semibold text-gray-900">{vehicle.name}</span>
                            {vehicle.popular && (
                              <span className="ml-2 text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Popular</span>
                            )}
                          </div>
                          <span className={`font-bold text-lg ${colors.text}`}>₹{groupDigits(vehicle.pricePerKm)}/km</span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {vehicle.seats} seats
                          </span>
                          <span>Min: {vehicle.minKm} km/day</span>
                        </div>
                        {vehicle.localRate && (
                          <div className="mt-2 text-xs text-gray-500">Local: {vehicle.localRate}</div>
                        )}
                        {vehicle.minCharge && (
                          <div className="mt-2 text-xs text-gray-500">Min: {vehicle.minCharge}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-gray-600 border-b border-gray-200">
                          <th className="pb-3 font-medium">Vehicle</th>
                          <th className="pb-3 font-medium text-center">Seats</th>
                          <th className="pb-3 font-medium text-center">Rate/km</th>
                          <th className="pb-3 font-medium text-center">Min km/day</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.vehicles.map((vehicle, index) => (
                          <tr key={index} className="border-b border-gray-100 last:border-0">
                            <td className="py-4 font-medium text-gray-900">
                              {vehicle.name}
                              {vehicle.popular && (
                                <span className="ml-2 text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Popular</span>
                              )}
                            </td>
                            <td className="py-4 text-center">
                              <span className="inline-flex items-center gap-1 text-gray-600">
                                <Users className="w-4 h-4" />
                                {vehicle.seats}
                              </span>
                            </td>
                            <td className="py-4 text-center">
                              <span className={`font-bold text-lg ${colors.text}`}>₹{groupDigits(vehicle.pricePerKm)}</span>
                            </td>
                            <td className="py-4 text-center text-gray-600">{vehicle.minKm} km</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Routes - Mobile Optimized */}
      <section className="py-8 sm:py-12 md:py-16 bg-[#FFF6DC]">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-display-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Popular Route Prices
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">One-way fares for popular routes (inclusive of all charges except toll)</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {popularRoutes.map((route, index) => (
              <div key={index} className="bg-white rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex items-center gap-2 text-gray-900 font-semibold mb-2 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="truncate">{route.from}</span>
                  <span className="text-gray-400">→</span>
                  <span className="truncate">{route.to}</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mb-3">{route.distance}</div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-xs text-gray-500">Sedan</div>
                    <div className="font-bold text-amber-600">₹{groupDigits(route.sedanPrice)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">SUV</div>
                    <div className="font-bold text-blue-600">₹{groupDigits(route.suvPrice)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions & Exclusions - Mobile Optimized */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-display-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              What&apos;s Included & Excluded
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-8 max-w-4xl mx-auto">
            {/* Inclusions */}
            <div className="bg-green-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-green-200">
              <h3 className="text-lg sm:text-xl font-bold text-green-800 mb-3 sm:mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                Included in Fare
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {inclusions.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 sm:gap-3 text-gray-700 text-sm sm:text-base">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Exclusions */}
            <div className="bg-red-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-red-200">
              <h3 className="text-lg sm:text-xl font-bold text-red-800 mb-3 sm:mb-4 flex items-center gap-2">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-red-500 flex items-center justify-center text-red-500 font-bold text-xs sm:text-sm">!</span>
                Not Included
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {exclusions.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 sm:gap-3 text-gray-700 text-sm sm:text-base">
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-xs flex-shrink-0">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Mobile Optimized */}
      <section className="py-10 sm:py-12 md:py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display-serif text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
            Need a <span className="text-gold-foil">Custom Quote?</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            For multi-day trips, corporate bookings, or routes not listed above, contact us for the best rates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={`tel:+91${COMPANY_INFO.phone.display.replace(/\s/g, '')}`}
              className="w-full sm:w-auto lg:w-auto inline-flex items-center justify-center gap-2 bg-[#FACF2D] hover:bg-amber-300 text-black font-semibold px-6 sm:px-8 py-3.5 sm:py-4 lg:px-5 lg:py-2 lg:text-[13px] rounded-xl transition-colors touch-manipulation active:scale-[0.98]"
            >
              <Phone className="w-5 h-5 lg:w-4 lg:h-4" />
              Call: {COMPANY_INFO.phone.display}
            </a>
            <a
              href={`https://wa.me/91${COMPANY_INFO.phone.display.replace(/\s/g, '')}?text=Hi! I need a custom quote for my trip.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto lg:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 lg:px-5 lg:py-2 lg:text-[13px] rounded-xl transition-colors touch-manipulation active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-10 sm:py-16 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto prose prose-gray prose-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Taxi Rates & Car Rental Pricing in India — Transparent Fares with No Hidden Charges
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Triveni Cabs™ offers the most competitive and transparent taxi pricing across India. Our sedan cab
            rates start at just <strong>₹{PER_KM.sedan} per kilometre</strong> for popular models like Swift Dzire, Toyota Etios, and Honda Amaze —
            ideal for couples, solo travellers, and small families. Need more space? Our SUV rentals including
            Maruti Ertiga (from <strong>₹{PER_KM.ertiga}/km</strong>) and Toyota Innova (from <strong>₹{PER_KM.innova}/km</strong>) are perfect for family road trips and
            outstation travel across North India.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For group travel, our <Link href="/tempo-traveller" className="text-blue-600 hover:underline">tempo traveller fleet</Link> ranges
            from 12-seater to 26-seater at <strong>₹{rateFrom('deluxe', 12)}–{rateFor('deluxe', 26).range[1]}/km</strong>, with the luxury Maharaja models from ₹{rateFrom('maharaja', 9)}/km, making them the most affordable option for
            pilgrimages, corporate outings, and family reunions. Large groups can book our{' '}
            <Link href="/bus-routes" className="text-blue-600 hover:underline">AC buses (22–56 seater)</Link> starting
            at <strong>₹{BUS_LO}/km</strong> for events, weddings, and tour operators.
          </p>
          <p className="text-gray-700 leading-relaxed">
            All our prices include driver allowance, fuel charges, and base fare. Toll and state taxes are
            additional. Use our <strong>Fare Calculator</strong> above to get instant estimates for popular routes
            like Delhi to Agra, Delhi to Manali, Delhi to Jaipur, and 50+ more. For custom quotes,{' '}
            <a href="https://wa.me/917668570551?text=Hi%20Triveni%20Cabs%2C%20I%20would%20like%20a%20quote%20for%20a%20trip." target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">WhatsApp us</a> or
            call <a href="tel:+917668570551" className="text-blue-600 hover:underline">7668570551</a> for instant booking.
          </p>
        </div>
      </section>

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.trivenicabs.in"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Pricing",
                "item": "https://www.trivenicabs.in/pricing"
              }
            ]
          })
        }}
      />
      {/* Article schema (E-E-A-T) for the pricing guide */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getArticleSchema({
            slug: 'pricing',
            headline: 'Triveni Cabs™ Taxi Rates 2026 — Transparent Per-KM Pricing',
            description: `Sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Tempo ${TEMPO_RANGE}, Bus ${BUS_RANGE}. Fares from the published rate card with no hidden charges; tolls at actual.`,
            image: '/images/citypage_hero_section_image.jpg',
            speakableSelectors: ['.speakable-headline', '.speakable-lead']
          }))
        }}
      />
      {/* HowTo: how Triveni Cabs™ pricing works */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getHowToSchema({
            name: 'How Triveni Cabs Pricing Works',
            description: 'How to calculate and confirm an all-inclusive cab fare with Triveni Cabs™.',
            totalTime: 'PT5M',
            estimatedCost: { currency: 'INR', value: 2999 },
            steps: [
              { name: 'Pick your vehicle', text: `Choose a sedan (₹${PER_KM.sedan}/km), SUV (₹${PER_KM.ertiga}/km), tempo traveller (${TEMPO_RANGE}) or bus (${BUS_RANGE}) based on group size.` },
              { name: 'Multiply by distance', text: `Per-km rate × trip distance, with a minimum of ${OUTSTATION_MIN_KM} km a day for outstation trips.` },
              { name: 'Add what is at actual', text: 'The rate covers the vehicle, fuel, AC, the driver and GST; tolls, parking, state entry and the driver night allowance are at actual and stated before you travel.' },
              { name: 'Confirm your fixed quote', text: 'Call 7668570551 or WhatsApp for a fixed all-inclusive quote. Toll and parking are billed as actuals; there is no surge pricing.' }
            ]
          }))
        }}
      />
      {/* Schema Markup - Pricing Table for Featured Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PriceSpecification",
            "name": "Triveni Cabs Taxi Rates",
            "priceCurrency": "INR",
            "price": String(PER_KM.sedan),
            "unitText": "per kilometer",
            "description": `Sedan taxi rates starting from ₹${PER_KM.sedan} per kilometer. SUV from ₹${PER_KM.ertiga}/km, Tempo Traveller from ₹${TEMPO_LO}/km.`,
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "minValue": OUTSTATION_MIN_KM,
              "unitCode": "KM"
            }
          })
        }}
      />
      {/* Enhanced pricing table schema for table snippet capture */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generatePricingTableSchema())
        }}
      />
      {/* Speakable schema for voice search on pricing page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateSpeakableSchema({
            url: '/pricing',
            name: 'Taxi Rates & Pricing',
            speakableSections: ['.direct-answer', '.key-info', 'h1', 'h2']
          }))
        }}
      />
          </main>
  );
}
