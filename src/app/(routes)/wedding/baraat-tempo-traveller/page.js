import Link from '@/components/ui/CanonicalLink';
import Image from 'next/image';
import { getWeddingSpecialService } from '@/utilis/weddingCarModels';
import DataTable from '@/components/seo/DataTable';
import DirectAnswer from '@/components/content/DirectAnswer';
import { deriveBaraatTempoAnswer } from '@/utilis/directAnswers';
import { getWeddingPages } from '@/utilis/linkingHelper';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import {
  Phone, ChevronRight, CheckCircle2, ArrowRight, Shield, Clock,
  Car, Heart, Star, Sparkles, Music, Crown, Users, Zap, PartyPopper
} from '@/components/ui/icons';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

export const revalidate = 3600;

const service = getWeddingSpecialService('baraat-tempo-traveller');

export const metadata = {
  title: tightenTitle(service?.metaTitle || 'Baraat Tempo Traveller | Triveni Cabs™'),
  description: tightenDescription(service?.metaDescription || 'Book baraat tempo traveller with DJ for your wedding.'),
  alternates: { canonical: 'https://www.trivenicabs.in/wedding/baraat-tempo-traveller' },
  openGraph: {
    title: 'Baraat Tempo Traveller with DJ | Triveni Cabs™',
    description: 'Book baraat tempo traveller with DJ and music system. 12 to 26 seater AC tempo for wedding baraat.',
    type: 'website', locale: 'en_IN', siteName: 'Triveni Cabs™',
    images: [{ url: '/images/tempo/17_seater.jpg', width: 1200, height: 630, alt: 'Baraat Tempo Traveller with DJ' }]
  },
  keywords: service?.keywords || '',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },

  twitter: {
    card: 'summary_large_image',
    title: "Baraat Tempo Traveller with DJ | Triveni Cabs™",
    description: "Book baraat tempo traveller with DJ and music system. 12 to 26 seater AC tempo for wedding baraat.",
    creator: '@trivenicabs',
    site: '@trivenicabs',
    images: ["/images/tempo/17_seater.jpg"],
  },
};

export default function BaraatTempoPage() {
  const data = getWeddingSpecialService('baraat-tempo-traveller');

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    // Week 53: Merchant listings treats a missing `image` as critical.
    "image": "https://www.trivenicabs.in/images/tempo/17_seater.jpg",
    "name": `${data.title} | Triveni Cabs`,
    "description": data.description,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "offers": { "@type": "AggregateOffer", "priceCurrency": "INR", "lowPrice": "5000", "highPrice": "18000", "offerCount": "4", "availability": "https://schema.org/InStock", "seller": { "@type": "Organization", "@id": "https://www.trivenicabs.in/#organization", "name": "Triveni Cabs" } },
    ...getRatingAndReviews('baraat-tempo-traveller', 'wedding')
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Wedding", "item": "https://www.trivenicabs.in/wedding" },
      { "@type": "ListItem", "position": 3, "name": "Baraat Tempo Traveller", "item": "https://www.trivenicabs.in/wedding/baraat-tempo-traveller" }
    ]
  };

  const tempoHighlights = [
    { icon: Music, label: 'DJ System', desc: 'High-power speakers & bass' },
    { icon: Zap, label: 'LED Lights', desc: 'Colourful party lighting' },
    { icon: Users, label: '12-26 Seats', desc: 'Multiple capacity options' },
    { icon: Crown, label: 'VIP Setup', desc: 'Groom throne & decoration' },
    { icon: Shield, label: 'Safe Travel', desc: 'Experienced drivers' },
    { icon: Clock, label: 'On Time', desc: 'Punctual arrival guaranteed' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="min-h-screen bg-slate-950">

        {/* === HERO: Real tempo photo, scrim on text side only (Ultra-Premium v2) === */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Photo background — the baraat tempo itself */}
          <div className="absolute inset-0">
            <Image
              src="/images/tempo/17_seater.jpg"
              alt="Decorated baraat tempo traveller with DJ for wedding procession"
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Text-side scrim only — photo stays visible on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/10" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/90 to-transparent" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-12 sm:py-20">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-10">
              <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/wedding" className="hover:text-orange-400 transition-colors">Wedding</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-orange-400 font-medium">Baraat Tempo Traveller</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div>
                <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 backdrop-blur-sm px-5 py-2.5 rounded-full mb-8">
                  <Music className="w-4 h-4 text-orange-400" />
                  <span className="text-orange-300 font-semibold text-sm tracking-widest uppercase">{data.tagline}</span>
                </div>

                <h1 className="font-display-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.98] mb-6">
                  Baraat{' '}
                  <span className="block text-gold-foil">Tempo Traveller</span>{' '}
                  <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-slate-300 mt-2">with DJ &amp; Lights</span>
                </h1>

                <p className="text-lg text-slate-300 mb-10 max-w-xl leading-relaxed">{data.subtitle}</p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="tel:+917668570551" className="sheen group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFE9A0] via-[#FACF2D] to-[#E8B923] text-black font-bold px-6 py-3.5 min-h-[48px] text-sm shadow-lg shadow-amber-500/30 hover:shadow-amber-400/45 transition-all duration-300 lg:w-auto lg:min-h-0 lg:px-5 lg:py-2 lg:text-[13px]">
                    <Phone className="w-4 h-4" /> Book Baraat Tempo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="https://wa.me/917668570551?text=I want to book a baraat tempo traveller with DJ" className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-xl text-white px-6 py-3.5 min-h-[48px] rounded-full font-semibold text-sm border border-white/10 hover:border-amber-400/40 hover:bg-white/10 transition-all lg:w-auto lg:min-h-0 lg:px-5 lg:py-2 lg:text-[13px]">
                    WhatsApp Us
                  </Link>
                </div>
              </div>

              {/* Right: Highlight stats grid — glass panels over the photo */}
              <div className="grid grid-cols-2 gap-4">
                {tempoHighlights.map((item, idx) => (
                  <div key={idx} className={`group relative overflow-hidden bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 ${
                    idx === 0 ? 'col-span-2' : ''
                  }`}>
                    <item.icon className={`w-8 h-8 mb-3 ${idx === 0 ? 'text-amber-300' : 'text-slate-300 group-hover:text-amber-300'} transition-colors`} />
                    <h2 className="text-white font-bold text-lg mb-1">{item.label}</h2>
                    <p className="text-slate-300 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Week 54: the short answer. The useful fact on this page — that the
            smallest tempo is the only one WITHOUT a DJ — was a cell in the
            table below. tone="dark" to match bg-slate-950. */}
        {(() => {
          const a = deriveBaraatTempoAnswer(data);
          return a ? (
            <DirectAnswer heading={a.heading} lead={a.lead} facts={a.facts} note={a.note} tone="dark" />
          ) : null;
        })()}

        {/* === SECTION: The Baraat Experience — warm light band === */}
        {Array.isArray(service.options) && service.options.length > 1 && (
          <div className="container mx-auto px-4 py-10">
            <DataTable
              title="Which baraat tempo traveller suits the procession, and what does it cost?"
              caption="Baraat tempo traveller options: seater, price range and what each includes"
              intro="Prices are per event for the baraat procession and include the decoration listed; the exact figure depends on the date, the distance and the hours. Fuel and the driver are included."
              columns={[
                { key: 'name', label: 'Option' },
                { key: 'price', label: 'Price range' },
                { key: 'includes', label: 'What it includes' },
              ]}
              rows={service.options.map((o) => ({
                name: o.car ? `${o.name} (${o.car})` : o.name,
                price: o.price,
                includes: (o.features || o.includes || []).join(', '),
              }))}
            />
          </div>
        )}

        <section className="relative py-16 md:py-24 px-4 bg-[#FFF6DC]">
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <span className="inline-block text-amber-700 text-sm font-bold tracking-widest uppercase mb-4">The Experience</span>
              <h2 className="font-display-serif text-4xl md:text-5xl font-bold text-[#3a1220] mb-6">
                Make Your Baraat
                <span className="text-gold-foil"> Unforgettable</span>
              </h2>
              <p className="text-lg text-[#6b3a4a] max-w-3xl mx-auto leading-relaxed">{data.description}</p>
            </div>

            {/* Features - horizontal scroll-like cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.features.map((feature, idx) => (
                <div key={idx} className="group relative overflow-hidden bg-white rounded-2xl p-5 border border-amber-500/20 shadow-sm hover:shadow-lg hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFE9A0] to-[#E8B923] rounded-xl flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-5 h-5 text-black" />
                  </div>
                  <span className="text-sm font-semibold text-[#3a1220] leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === SECTION: Tempo Options - Stadium Pricing Cards === */}
        <section className="relative py-14 sm:py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950" />
          {/* Diagonal accent bands */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
              <div>
                <span className="inline-block text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">Choose Your Tempo</span>
                <h2 className="text-4xl md:text-5xl font-black text-white">
                  Options & <span className="text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">Pricing</span>
                </h2>
              </div>
              <p className="text-slate-500 mt-4 md:mt-0 max-w-md">All tempos come with DJ system, LED lights, and experienced driver. Pricing may vary by city and season.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {data.options.map((option, idx) => (
                <div key={idx} className={`group relative overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                  idx === 0 ? 'md:col-span-2 bg-gradient-to-br from-orange-500/15 via-slate-900 to-amber-500/10 border-2 border-orange-500/30' :
                  'bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.08] hover:border-orange-500/20'
                }`}>
                  {/* Spotlight glow */}

                  <div className="relative z-10 p-8">
                    {idx === 0 && (
                      <div className="inline-flex items-center gap-2 bg-orange-500/20 px-4 py-1.5 rounded-full mb-4">
                        <Star className="w-4 h-4 text-orange-400" />
                        <span className="text-orange-300 text-xs font-bold tracking-wider uppercase">Most Popular</span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-2xl font-black text-white mb-1">{option.name}</h3>
                        <p className="text-slate-500 text-sm">Perfect for wedding baraat</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-black text-transparent bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text">{option.price}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {option.features.map((f, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/[0.05] text-slate-300 px-4 py-2 rounded-full border border-white/[0.08]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === SECTION: FAQ - Neon Ticket Style === */}
        <section className="relative py-14 sm:py-24 px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-orange-950/20 to-slate-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.06),transparent_50%)]" />

          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">Got Questions?</span>
              <h2 className="text-4xl md:text-5xl font-black text-white">
                Frequently Asked <span className="text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">Questions</span>
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 md:items-start">
              {data.faqs.map((faq, idx) => (
                <div key={idx} className="group relative overflow-hidden bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-amber-500/30 transition-all duration-300">
                  {/* Left accent bar */}
                  <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="p-8 pl-10">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500/20 to-amber-500/10 rounded-2xl flex items-center justify-center border border-orange-500/20">
                        <span className="text-orange-400 font-black text-lg">{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-300 transition-colors">{faq.question}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === SECTION: Explore More Wedding Services — warm light band === */}
        <section className="relative py-16 md:py-24 px-4 bg-[#FFF6DC]">
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display-serif text-3xl md:text-4xl font-bold text-[#3a1220] mb-3">Explore More <span className="text-gold-foil">Wedding Services</span></h2>
              <p className="text-[#6b3a4a]">Complete your wedding transportation with our premium fleet</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { href: '/wedding/cars/bmw-wedding-car', label: 'BMW Wedding Car', icon: Car },
                { href: '/wedding/cars/audi-wedding-car', label: 'Audi Wedding Car', icon: Car },
                { href: '/wedding/cars/mercedes-wedding-car', label: 'Mercedes Car', icon: Car },
                { href: '/wedding/cars/vintage-car', label: 'Vintage Car', icon: Crown },
                { href: '/wedding/car-decoration-packages', label: 'Car Decoration', icon: Sparkles },
                { href: '/wedding/doli-car-rental', label: 'Doli Car Rental', icon: Heart },
              ].map(link => (
                <Link key={link.href} href={link.href} className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white border border-amber-500/20 shadow-sm hover:border-amber-500/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <link.icon className="w-6 h-6 text-amber-600 group-hover:text-amber-700 transition-colors" />
                  <span className="text-sm font-semibold text-[#3a1220] transition-colors text-center">{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* === SECTION: Related Services Cards === */}
        <section className="relative py-14 sm:py-24 px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-orange-950/10 to-slate-950" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block text-orange-400 text-sm font-bold tracking-widest uppercase mb-4">Related Services</span>
              <h2 className="text-4xl md:text-5xl font-black text-white">Complete Your Wedding <span className="text-transparent bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text">Transportation</span></h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { href: '/wedding', title: 'Wedding Car Rental Hub', desc: 'Browse all luxury wedding cars, cities, and services in one place. BMW, Audi, Mercedes, vintage cars and more.', tag: 'Hub Page' },
                { href: '/outstation-cabs', title: 'Outstation Cabs from ₹11/km', desc: 'Guest transportation from other cities. Affordable outstation cab booking for wedding parties and families.', tag: 'Outstation' },
                { href: '/airport-service', title: 'Airport Pickup for Guests', desc: 'Arrange Delhi, Jaipur, and Chandigarh airport transfers for destination wedding guests arriving by flight.', tag: 'Airport' },
                { href: '/tempo-traveller', title: 'Tempo Traveller Rental', desc: '12 to 26 seater tempo travellers for group travel. Perfect for wedding guests, family trips, and pilgrimages.', tag: 'Group Travel' },
                { href: '/corporate-transportation-service', title: 'Corporate Event Transport', desc: 'Large-scale employee and guest transportation for corporate events, conferences, and business functions.', tag: 'Corporate' },
                { href: '/religious-tours', title: 'Religious Tour Packages', desc: 'Combine your wedding trip with visits to holy cities like Haridwar, Rishikesh, Varanasi, and Ayodhya.', tag: 'Tours' },
              ].map(item => (
                <Link key={item.href} href={item.href} className="group relative bg-white/[0.03] rounded-2xl p-7 border border-white/[0.06] hover:border-orange-500/20 hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1">
                  <span className="inline-block text-xs font-bold text-orange-400 tracking-wider uppercase mb-3">{item.tag}</span>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  <ArrowRight className="w-5 h-5 text-orange-400 mt-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>

            {/* Contextual in-content links */}
            <div className="mt-12 bg-white/[0.03] rounded-2xl p-8 border border-white/[0.06]">
              <h3 className="text-xl font-bold text-white mb-4">Planning Your Complete Wedding Transportation</h3>
              <p className="text-slate-400 leading-relaxed">
                Your baraat tempo is just one part of the wedding transportation puzzle. Pair it with a luxury <Link href="/wedding/cars/bmw-wedding-car" className="text-orange-400 font-semibold hover:underline">BMW wedding car</Link> or elegant <Link href="/wedding/cars/mercedes-wedding-car" className="text-orange-400 font-semibold hover:underline">Mercedes for the bride entry</Link>. Need professional <Link href="/wedding/car-decoration-packages" className="text-orange-400 font-semibold hover:underline">car decoration packages</Link> starting from ₹2,000? We have got you covered. For the emotional vidai ceremony, book our <Link href="/wedding/doli-car-rental" className="text-orange-400 font-semibold hover:underline">doli car service</Link>. Guests coming from out of town? Our <Link href="/outstation-cabs" className="text-orange-400 font-semibold hover:underline">outstation cab service</Link> covers popular routes like <Link href="/delhi" className="text-orange-400 font-semibold hover:underline">Delhi</Link> to <Link href="/jaipur" className="text-orange-400 font-semibold hover:underline">Jaipur</Link> and <Link href="/agra" className="text-orange-400 font-semibold hover:underline">Agra</Link> to <Link href="/chandigarh" className="text-orange-400 font-semibold hover:underline">Chandigarh</Link>. For guests flying in, book <Link href="/airport-service/delhi" className="text-orange-400 font-semibold hover:underline">Delhi airport taxi transfers</Link>. Read our <Link href="/reviews" className="text-orange-400 font-semibold hover:underline">verified customer reviews</Link> and learn about our <Link href="/safety" className="text-orange-400 font-semibold hover:underline">safety standards</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* === SECTION: Popular Links Footer Grid === */}
        <section className="relative py-10 sm:py-16 px-4">
          <div className="absolute inset-0 bg-slate-950" />
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase mb-5">Wedding Car by City</h3>
                <div className="space-y-2.5">
                  {[
                    { href: '/wedding/delhi', label: 'Wedding Car Rental Delhi' },
                    { href: '/wedding/jaipur', label: 'Wedding Car Rental Jaipur' },
                    { href: '/wedding/chandigarh', label: 'Wedding Car Chandigarh' },
                    { href: '/wedding/agra', label: 'Wedding Car Rental Agra' },
                    { href: '/wedding/udaipur', label: 'Wedding Car Udaipur' },
                    { href: '/wedding/lucknow', label: 'Wedding Car Lucknow' },
                    { href: '/wedding/shimla', label: 'Wedding Car Shimla' },
                    { href: '/wedding/jodhpur', label: 'Wedding Car Jodhpur' },
                  ].map(link => (
                    <Link key={link.href} href={link.href} className="block text-sm text-slate-600 hover:text-orange-400 transition-colors">{link.label}</Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase mb-5">Popular Routes</h3>
                <div className="space-y-2.5">
                  {[
                    { href: '/outstation-cabs', label: 'Outstation Cabs ₹11/km' },
                    { href: '/one-way-cab', label: 'One Way Cab Booking' },
                    { href: '/round-trip-cab', label: 'Round Trip Cab' },
                    { href: '/local-taxi', label: 'Local Taxi Service' },
                    { href: '/same-day-taj-mahal-tour', label: 'Same Day Taj Mahal Tour' },
                    { href: '/delhi-airport-to-agra-taxi', label: 'Delhi Airport to Agra Cab' },
                    { href: '/golden-triangle-english-speaking-driver', label: 'Golden Triangle Tour' },
                    { href: '/same-day-agra-tour-from-delhi', label: 'Same Day Agra Tour' },
                  ].map(link => (
                    <Link key={link.href} href={link.href} className="block text-sm text-slate-600 hover:text-orange-400 transition-colors">{link.label}</Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase mb-5">Popular Cities</h3>
                <div className="space-y-2.5">
                  {[
                    { href: '/delhi', label: 'Delhi Taxi Service' },
                    { href: '/jaipur', label: 'Jaipur Cab Service' },
                    { href: '/agra', label: 'Agra Taxi Service' },
                    { href: '/chandigarh', label: 'Chandigarh Cabs' },
                    { href: '/shimla', label: 'Shimla Cab Service' },
                    { href: '/manali', label: 'Manali Taxi Service' },
                    { href: '/haridwar', label: 'Haridwar Cab Service' },
                    { href: '/udaipur', label: 'Udaipur Cab Service' },
                  ].map(link => (
                    <Link key={link.href} href={link.href} className="block text-sm text-slate-600 hover:text-orange-400 transition-colors">{link.label}</Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase mb-5">More Services</h3>
                <div className="space-y-2.5">
                  {[
                    { href: '/airport-service', label: 'Airport Cab Service' },
                    { href: '/corporate-transportation-service', label: 'Corporate Transportation' },
                    { href: '/tempo-traveller', label: 'Tempo Traveller Rental' },
                    { href: '/religious-tours', label: 'Religious Tour Packages' },
                    { href: '/sightseeing', label: 'Sightseeing Tours' },
                    { href: '/pricing', label: 'View Pricing' },
                    { href: '/safety', label: 'Our Safety Standards' },
                    { href: '/reviews', label: 'Customer Reviews' },
                  ].map(link => (
                    <Link key={link.href} href={link.href} className="block text-sm text-slate-600 hover:text-orange-400 transition-colors">{link.label}</Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* === More Wedding Services (Dynamic) === */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">More Wedding Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getWeddingPages().filter(p => !p.url.includes('baraat-tempo-traveller')).map((item, index) => (
                <Link key={index} href={item.url} className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-pink-400 hover:shadow-lg transition-all">
                  <h3 className="text-gray-900 font-semibold group-hover:text-pink-600">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* === CTA: Grand Festive Banner (v2: dark + gold) === */}
        <section className="relative py-16 md:py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(250,207,45,0.14),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(251,146,60,0.10),transparent_50%)]" />

          {/* Decorative elements */}
          <div className="absolute top-10 left-10 opacity-10">
            <Music className="w-24 h-24 text-amber-300" />
          </div>
          <div className="absolute bottom-10 right-10 opacity-10 rotate-12">
            <PartyPopper className="w-20 h-20 text-amber-300" />
          </div>

          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full mb-8">
              <Music className="w-4 h-4 text-amber-300" />
              <span className="text-amber-200 font-bold text-sm tracking-wider uppercase">Limited Season Slots</span>
            </div>

            <h2 className="font-display-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Book Your <span className="text-gold-foil">Baraat Tempo</span> Today
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">Make your baraat procession unforgettable with our DJ tempo travellers. Dance, celebrate, and arrive in style.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="tel:+917668570551" className="sheen inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFE9A0] via-[#FACF2D] to-[#E8B923] text-black font-bold px-6 py-3.5 min-h-[48px] text-sm shadow-lg shadow-amber-500/30 hover:shadow-amber-400/45 transition-all lg:w-auto lg:min-h-0 lg:px-5 lg:py-2 lg:text-[13px]">
                <Phone className="w-4 h-4" /> Call +91 7668570551
              </Link>
              <Link href="https://wa.me/917668570551?text=I want to book a baraat tempo with DJ" className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 text-white px-6 py-3.5 min-h-[48px] rounded-full font-semibold text-sm hover:bg-white/10 transition-all lg:w-auto lg:min-h-0 lg:px-5 lg:py-2 lg:text-[13px]">
                WhatsApp Us
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
              <Link href="/safety" className="flex items-center gap-2 hover:text-white transition-colors"><Shield className="w-4 h-4" /> Verified Drivers</Link>
              <Link href="/pricing" className="flex items-center gap-2 hover:text-white transition-colors"><Star className="w-4 h-4" /> Transparent Pricing</Link>
              <Link href="/reviews" className="flex items-center gap-2 hover:text-white transition-colors"><Heart className="w-4 h-4" /> 4.9/5 Rating</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
