import Link from '@/components/ui/CanonicalLink';

export const trustResources = [
  ['/triveni-cabs-driver-verification', 'Driver verification'],
  ['/triveni-cabs-pricing-transparency', 'How fares and extra charges are explained'],
  ['/triveni-cabs-safety-features', 'Vehicle and journey safety features'],
  ['/why-triveni-cabs', 'How Triveni Cabs operates'],
  ['/triveni-cabs-vs-cabbazar', 'Triveni Cabs and CabBazar compared'],
  ['/triveni-cabs-vs-makemytrip-cabs', 'Triveni Cabs and MakeMyTrip Cabs compared'],
  ['/triveni-cabs-vs-savaari', 'Triveni Cabs and Savaari compared'],
  ['/triveni-cabs-vs-uber', 'Triveni Cabs and Uber compared'],
];
export const safetyResources = [
  ['/child-safety-seats-outstation-cab', 'Planning an outstation cab trip with a child seat'],
  ['/women-travelling-alone-by-chauffeur-cab', 'Planning a solo journey with a chauffeur'],
];
export const fleetResources = [
  ['/sedan-cab-on-rent', 'Sedan hire with a driver'],
  ['/vehicles/electric-car', 'Electric-car hire and charging considerations'],
];
export const resourcesByMonth = {
  april: [['/summer-hill-station-packages', 'Summer hill-station trip planning']],
  may: [['/summer-hill-station-packages', 'Summer hill-station trip planning']],
  june: [['/summer-hill-station-packages', 'Summer hill-station trip planning']],
  august: [['/raksha-bandhan-cab-service', 'Raksha Bandhan family transport planning']],
  september: [
    ['/kashmir-in-september', 'Kashmir travel in September'],
    ['/september-long-weekend-trips-2026', 'September 2026 long-weekend reference'],
  ],
  november: [['/winter-snow-trip-packages', 'Winter hill-trip planning'], ['/when-do-hill-stations-get-snow', 'Snowfall expectations and road-access checks']],
  december: [['/winter-snow-trip-packages', 'Winter hill-trip planning'], ['/when-do-hill-stations-get-snow', 'Snowfall expectations and road-access checks']],
  january: [['/winter-snow-trip-packages', 'Winter hill-trip planning'], ['/when-do-hill-stations-get-snow', 'Snowfall expectations and road-access checks']],
};

export default function ContextualResources({ title = 'More help planning your journey', links = [] }) {
  if (!links.length) return null;
  return <section className="border-y border-slate-200 bg-slate-50 px-4 py-9 sm:px-6" aria-label={title}>
    <div className="mx-auto max-w-5xl">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map(([href, label]) => <li key={href}><Link href={href} className="block rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-800 hover:border-amber-400 hover:text-amber-800">{label}</Link></li>)}
      </ul>
    </div>
  </section>;
}
