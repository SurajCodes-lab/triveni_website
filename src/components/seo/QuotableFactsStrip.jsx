// Week 63 (GEO): a "quotable facts" strip of standalone, extractable brand
// facts an answer engine (AI Overviews, ChatGPT, Perplexity) can lift and cite
// verbatim. Every figure is passed in from recorded data — the per-km rate
// card in pricing.js, the fleet table in busFleet.js, the founding year in the
// SEO constants, and counts computed from the city and route datasets. Nothing
// is typed here.
//
// Server component on purpose: the city hub already ships a large client bundle
// (CityServiceClient), and this block carries no interactivity. Rendering it
// server-side puts the facts in the static HTML with zero added hydration —
// which is both the GEO win (the text is in the crawled document) and the
// perf-safe choice, matching the hub's other fact blocks (CityFaresTable,
// CityPickupPoints, CityPageDirectory are all server components).
//
// Each stat is kept a short, self-contained claim — a value, a label and a
// one-line detail — because a standalone claim is what an engine can quote
// without the surrounding page. data-stat-value and the <cite> source line are
// the extraction hooks.
import { TrendingUp, Users, Star, Clock, MapPin, Shield, Award, Phone } from '@/components/ui/icons';

const iconMap = {
  rating: Star,
  users: Users,
  trips: TrendingUp,
  time: Clock,
  location: MapPin,
  safety: Shield,
  award: Award,
  support: Phone,
  default: TrendingUp,
};

export default function QuotableFactsStrip({
  stats = [],
  title = 'Triveni Cabs™ at a Glance',
  source = 'Source: Triveni Cabs™ published rate card & fleet records',
  note,
}) {
  if (!Array.isArray(stats) || stats.length === 0) return null;

  return (
    <section
      className="key-stats quotable-facts py-12 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl mb-8"
      aria-label="Triveni Cabs company facts"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{title}</h2>
          <p className="text-white/60 text-sm">{source}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || iconMap.default;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center border border-white/10"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-[#FACF2D]/20 rounded-full flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-[#FACF2D]" />
                  </div>
                </div>

                {/* Primary quotable content */}
                <div
                  className="text-2xl md:text-3xl font-bold text-white mb-1"
                  data-stat-value={stat.value}
                >
                  {stat.value}
                </div>

                <div className="text-white/80 font-medium text-sm mb-1">{stat.label}</div>

                {stat.detail && <div className="text-white/50 text-xs">{stat.detail}</div>}
              </div>
            );
          })}
        </div>

        {note && (
          <div className="mt-8 text-center" data-citation-source="true">
            <p className="text-white/40 text-xs max-w-2xl mx-auto">
              <cite>{note}</cite>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
