'use client';

import Link from '@/components/ui/CanonicalLink';
import Image from 'next/image';
import { Phone, Check, X, ArrowRight, Star, Users, Shield, ChevronRight, Car, Fuel } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { FAQSection } from '@/components/seo/FAQSection';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';

export default function ComparisonClient({ data, media, heroImage = null }) {
  const { vehicle1: v1, vehicle2: v2, comparisonPoints, faqs, verdict } = data;

  // Optional side-by-side photography. Shape: { v1: {src, alt, caption}, v2: {...} }
  // Pages that pass nothing render exactly as before.
  const media1 = media?.v1;
  const media2 = media?.v2;

  // Carry the two compared vehicles into the WhatsApp prefill for better lead context
  const waCompareMsg = encodeURIComponent(
    `Hi, I am comparing ${v1.name} vs ${v2.name}. Please help me choose the right one for my trip and share a quote.`
  );

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section - VS Style */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/30" />
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[400px] bg-amber-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[300px] bg-cyan-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full py-12 sm:py-20">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/vehicles" className="hover:text-amber-400 transition-colors">Vehicles</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-amber-400">{v1.name} vs {v2.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-amber-500/10 backdrop-blur-sm border border-amber-400/20 rounded-full px-4 py-2 mb-6">
            <Car className="w-4 h-4 text-amber-300" />
            <span className="text-amber-200 text-sm font-medium">{data.category}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {v1.name}{' '}
            <span className="inline-block mx-4 px-4 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-black rounded-xl text-2xl md:text-3xl font-black align-middle">VS</span>{' '}
            <span className="block mt-2 md:inline md:mt-0">{v2.name}</span>
          </h1>
          {/* The page's one photograph. The choice lives in
              utilis/pageHeroImages.js and arrives as a prop, so this client
              component does not pull the map into the browser bundle. */}
          {heroImage?.src && (
            <figure className="mx-auto my-6 max-w-5xl px-4">
              <img
                src={heroImage.src}
                alt={heroImage.alt || ''}
                fetchPriority="high"
                decoding="async"
                className="h-56 w-full rounded-2xl object-cover shadow-sm sm:h-72"
              />
            </figure>
          )}

          <p className="text-slate-400 text-lg mb-8 max-w-2xl leading-relaxed">
            {data.metaDescription}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a onClick={() => trackPhoneCall('comparison_page')} href="tel:+917668570551" className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-black px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-amber-500/20 hover:scale-105 transition-all">
              <Phone className="w-5 h-5" /> Call: 7668570551
            </a>
            <a onClick={() => trackWhatsAppClick('comparison_page')} href={`https://wa.me/917668570551?text=${waCompareMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl text-white px-8 py-4 rounded-2xl font-bold border border-amber-400/20 hover:bg-white/10 transition-all">
              <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Side-by-side photography — only rendered for pages that supply media */}
      {(media1 || media2) && (
        <section className="px-4 pt-2 pb-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { m: media1, v: v1, accent: 'amber' },
              { m: media2, v: v2, accent: 'cyan' },
            ].map(({ m, v, accent }) => (
              m ? (
                <figure key={v.name} className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
                  <div className="relative aspect-[16/10] w-full bg-slate-900">
                    <Image
                      src={m.src}
                      alt={m.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                    <span className={`absolute top-4 left-4 text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md ${
                      accent === 'amber'
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                        : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                    }`}>
                      {v.category}
                    </span>
                  </div>
                  <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                    <h2 className={`text-xl md:text-2xl font-bold ${accent === 'amber' ? 'text-amber-300' : 'text-cyan-300'}`}>
                      {v.name}
                    </h2>
                    {m.caption && <p className="text-slate-300 text-sm mt-1 leading-snug">{m.caption}</p>}
                  </figcaption>
                </figure>
              ) : null
            ))}
          </div>
        </section>
      )}

      {/* Quick Comparison Table */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-amber-500/10 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase border border-amber-500/20">
              Quick Comparison
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Side-by-Side <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text">Specs</span>
            </h2>
          </div>

          <div className="overflow-x-auto -mx-4 px-4">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden min-w-[480px]">
            <div className="grid grid-cols-3">
              {/* Header Row */}
              <div className="p-4 md:p-6 bg-white/5 border-b border-white/10">
                <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">Feature</span>
              </div>
              <div className="p-4 md:p-6 text-center border-b border-white/10 border-l border-white/5">
                <h3 className="font-bold text-amber-400 text-sm md:text-base">{v1.name}</h3>
                <span className="text-xs text-slate-500">{v1.category}</span>
              </div>
              <div className="p-4 md:p-6 text-center border-b border-white/10 border-l border-white/5">
                <h3 className="font-bold text-cyan-400 text-sm md:text-base">{v2.name}</h3>
                <span className="text-xs text-slate-500">{v2.category}</span>
              </div>

              {/* Data Rows */}
              {[
                { label: 'Seating', v1: v1.seating, v2: v2.seating },
                { label: 'Rate', v1: v1.ratePerKm, v2: v2.ratePerKm },
                { label: 'Boot Space', v1: v1.bootSpace, v2: v2.bootSpace },
                { label: 'AC Type', v1: v1.acType, v2: v2.acType },
                { label: 'Fuel', v1: v1.fuelType, v2: v2.fuelType },
                { label: 'Mileage', v1: v1.mileage, v2: v2.mileage },
                { label: 'Min. Charge', v1: v1.minimumCharge, v2: v2.minimumCharge },
              ].map((row, i) => (
                <div key={row.label} className="contents">
                  <div className={`p-4 md:p-5 text-slate-300 font-medium text-sm ${i % 2 === 0 ? 'bg-white/[0.02]' : ''} border-b border-white/5`}>
                    {row.label}
                  </div>
                  <div className={`p-4 md:p-5 text-center text-white/80 text-sm ${i % 2 === 0 ? 'bg-white/[0.02]' : ''} border-b border-white/5 border-l border-white/5`}>
                    {row.v1}
                  </div>
                  <div className={`p-4 md:p-5 text-center text-white/80 text-sm ${i % 2 === 0 ? 'bg-white/[0.02]' : ''} border-b border-white/5 border-l border-white/5`}>
                    {row.v2}
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Detailed Comparison Bars */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-amber-500/10 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase border border-amber-500/20">
              Detailed Analysis
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              How They <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text">Compare</span>
            </h2>
          </div>

          <div className="space-y-6">
            {comparisonPoints.map((point, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-amber-500/20 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold text-lg">{point.aspect}</h3>
                  <span className="text-slate-400 text-sm hidden md:block">{point.note}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* V1 Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-amber-400 text-sm font-medium">{v1.name.split(' ')[0]}</span>
                      <span className="text-amber-400 font-bold">{point.v1Score}/10</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-1000"
                        style={{ width: `${point.v1Score * 10}%` }}
                      />
                    </div>
                  </div>

                  {/* V2 Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-cyan-400 text-sm font-medium">{v2.name.split(' ')[0]}</span>
                      <span className="text-cyan-400 font-bold">{point.v2Score}/10</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: `${point.v2Score * 10}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mt-3 md:hidden">{point.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros and Cons Side by Side */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Pros & <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text">Cons</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vehicle 1 */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-amber-500/20">
              <h3 className="text-xl font-bold text-amber-400 mb-6">{v1.name}</h3>

              <div className="mb-6">
                <h4 className="text-green-400 font-semibold mb-3 text-sm uppercase tracking-wider">Advantages</h4>
                <ul className="space-y-2">
                  {v1.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-red-400 font-semibold mb-3 text-sm uppercase tracking-wider">Limitations</h4>
                <ul className="space-y-2">
                  {v1.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
                      <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Vehicle 2 */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-cyan-500/20">
              <h3 className="text-xl font-bold text-cyan-400 mb-6">{v2.name}</h3>

              <div className="mb-6">
                <h4 className="text-green-400 font-semibold mb-3 text-sm uppercase tracking-wider">Advantages</h4>
                <ul className="space-y-2">
                  {v2.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-red-400 font-semibold mb-3 text-sm uppercase tracking-wider">Limitations</h4>
                <ul className="space-y-2">
                  {v2.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
                      <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best For Section */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Best <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text">Use Cases</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 rounded-3xl p-6 md:p-8 border border-amber-500/20">
              <h3 className="text-lg font-bold text-amber-400 mb-4">Choose {v1.name} If:</h3>
              <div className="flex flex-wrap gap-2">
                {v1.bestFor.map((use, i) => (
                  <span key={i} className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-200 rounded-full text-sm">
                    {use}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-3xl p-6 md:p-8 border border-cyan-500/20">
              <h3 className="text-lg font-bold text-cyan-400 mb-4">Choose {v2.name} If:</h3>
              <div className="flex flex-wrap gap-2">
                {v2.bestFor.map((use, i) => (
                  <span key={i} className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 rounded-full text-sm">
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verdict Section */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-amber-500/10 via-white/5 to-cyan-500/10 rounded-3xl p-8 md:p-12 border border-white/10 text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-bold">Our Verdict</span>
            </div>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8">
              {verdict}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a onClick={() => trackPhoneCall('comparison_page')} href="tel:+917668570551" className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all">
                <Phone className="w-5 h-5" /> Get Expert Advice
              </a>
              <a onClick={() => trackWhatsAppClick('comparison_page')} href={`https://wa.me/917668570551?text=${waCompareMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-700 transition-all">
                <WhatsAppIcon className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {faqs && faqs.length > 0 && (
        <FAQSection
          faqs={faqs}
          title={`${v1.name} vs ${v2.name} — FAQs`}
          subtitle="Common questions about choosing between these vehicles"
          showSchema={true}
          variant="card"
          showContactCTA={true}
        />
      )}

      {/* CTA Section */}
      <section className="relative py-12 sm:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'50\' height=\'50\' viewBox=\'0 0 50 50\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' stroke=\'%23000\' stroke-width=\'0.5\'%3E%3Crect width=\'50\' height=\'50\'/%3E%3C/g%3E%3C/svg%3E")' }} />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-black/70 text-lg mb-8 max-w-xl mx-auto">
            Our travel experts recommend the perfect vehicle based on your route, group size, and budget. Call us for free advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a onClick={() => trackPhoneCall('comparison_page')} href="tel:+917668570551" className="inline-flex items-center gap-2 bg-black text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-900 transition-all">
              <Phone className="w-5 h-5" /> Call: 7668570551
            </a>
            <a onClick={() => trackWhatsAppClick('comparison_page')} href={`https://wa.me/917668570551?text=${waCompareMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/90 text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all">
              <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Related Comparisons */}
      <section className="py-12 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-bold text-white mb-6">Related Comparisons:</h3>
          <div className="flex flex-wrap gap-3">
            {(() => {
              // The full vehicle/service comparison family, cross-linked by a window
              // that rotates with the current page so every comparison is reached by its
              // neighbours instead of a fixed handful being linked from every page.
              const FAMILY = [
                { title: 'Sedan vs SUV', href: '/sedan-vs-suv' },
                { title: 'Sedan vs SUV for Hill Stations', href: '/sedan-vs-suv-for-hill-stations' },
                { title: 'Tempo vs Bus', href: '/tempo-vs-bus' },
                { title: 'Tempo Traveller vs Mini Bus', href: '/tempo-traveller-vs-mini-bus' },
                { title: 'Innova vs Ertiga', href: '/innova-vs-ertiga-for-outstation' },
                { title: 'Fortuner vs Innova Crysta', href: '/fortuner-vs-innova-crysta' },
                { title: '12 vs 17 Seater Tempo', href: '/12-seater-vs-17-seater-tempo' },
                { title: 'Bus vs Tempo for Wedding', href: '/bus-vs-tempo-for-wedding' },
                { title: 'One Way vs Round Trip', href: '/one-way-vs-round-trip-cab' },
                { title: 'Self Drive vs Chauffeur', href: '/self-drive-vs-chauffeur' },
                { title: 'Self Drive vs Driver Cab', href: '/self-drive-vs-driver-cab-delhi' },
                { title: 'Force Urbania vs Tempo Traveller', href: '/force-urbania-vs-tempo-traveller' },
                { title: 'Maharaja Tempo vs Urbania', href: '/maharaja-tempo-traveller-vs-urbania' },
                { title: 'Bus vs Cab', href: '/bus-vs-cab' },
                { title: 'Corporate Cab vs Aggregators', href: '/corporate-cab-vs-aggregators' },
              ];
              const idx = FAMILY.findIndex(l => l.href === `/${data.slug}`);
              const rotated = idx >= 0
                ? [...FAMILY.slice(idx + 1), ...FAMILY.slice(0, idx)]
                : FAMILY.filter(l => l.href !== `/${data.slug}`);
              return rotated.slice(0, 7);
            })().map((link, i) => (
              <Link key={i} href={link.href} className="text-sm text-amber-400/80 hover:text-amber-300 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-amber-500/30 transition-all">
                {link.title}
              </Link>
            ))}
            <Link href="/vehicles" className="text-sm text-amber-400/80 hover:text-amber-300 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-amber-500/30 transition-all">
              View All Vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Breadcrumb */}
      <nav className="py-4 px-4 bg-slate-900 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-slate-500 overflow-x-auto">
          <Link href="/" className="hover:text-amber-400 transition-colors flex-shrink-0">Home</Link>
          <ChevronRight className="w-3 h-3 flex-shrink-0" />
          <Link href="/vehicles" className="hover:text-amber-400 transition-colors flex-shrink-0">Vehicles</Link>
          <ChevronRight className="w-3 h-3 flex-shrink-0" />
          <span className="text-slate-300 truncate">{v1.name} vs {v2.name}</span>
        </div>
      </nav>
    </div>
  );
}
