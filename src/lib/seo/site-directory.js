import knownRoutes from '@/generated/known-routes.json';
import { bookingCanonicalRedirects } from './booking-canonical-redirects.mjs';
import { isNoindexPath } from './noindex-families.mjs';

const redirects = new Set(bookingCanonicalRedirects.map(r => r.source));
import { pageFact } from './page-facts';

export const directoryPaths = [...new Set(knownRoutes)].filter(p =>
  p.startsWith('/') && !p.startsWith('/_') && !p.startsWith('/api/') &&
  !/\.[a-z0-9]+$/i.test(p) && !redirects.has(p) && !isNoindexPath(p)
).sort();

const families = {
  'distance': ['Distance guides', 'Road distances, driving times and route-specific cab fares.'],
  'toll-cost': ['Toll guides', 'Published toll-plaza breakdowns and road-trip costs.'],
  'one-way-cab': ['One-way cabs', 'One-way booking routes with vehicle fares and pickup information.'],
  'round-trip': ['Round trips', 'Return journeys, billing distances and vehicle choices.'],
  'airport-service': ['Airport services', 'Airport hubs and terminal-specific meeting points and fares.'],
  'blog': ['Travel articles', 'Destination, monument and trip-planning articles.'],
  'sightseeing': ['Sightseeing', 'City tours, schedules, attractions and vehicle options.'],
  'best-time-to-visit': ['Best time to visit', 'Seasons, weather and destination planning.'],
  'how-to-reach': ['How to reach', 'Comparisons of road, rail and flight connections.'],
  'corporate-transportation-service': ['Corporate transport', 'City, industry and use-case transport services.'],
  'event-transportation-service': ['Event transport', 'Event, venue and group-vehicle transport options.'],
  'tempo-traveller': ['Tempo Traveller', 'Group transport by city, corridor and vehicle capacity.'],
  'force-urbania': ['Force Urbania', 'Urbania city, corridor and seating options.'],
  'maharaja-tempo-traveller': ['Maharaja Tempo Traveller', 'Premium group-vehicle city and corridor services.'],
  'wedding': ['Wedding transport', 'Wedding cars, guest transport and decoration packages.'],

  // Week 56. Every prefix below previously fell through to the placeholder
  // description in directoryFamily() — "Published service and destination
  // pages; consult each page for its terms" — which was reaching 27 of the 44
  // families in the assistant-facing directory. An assistant reading that
  // learns nothing it can cite. Each description states what the pages cover
  // and which figures they carry, written from what the pages render.
  'bus-routes': ['Bus routes', 'Intercity bus corridors with operator types, journey times, fares and the attractions at the destination; each page also covers private bus and coach charter for the same route.'],
  'bus-stand-taxi': ['Bus stand taxis', 'Taxi pickup at named bus terminals, with the boarding point, waiting area and fixed fares to destinations from that terminal.'],
  'bus-vs-cab': ['Bus versus cab', 'Side-by-side comparison of bus and cab for one corridor: per-person cost, total journey time, comfort and when each is the better choice.'],
  'cab-service': ['City cab services', 'City-level cab hire hubs covering local and outstation use, vehicle options and per-kilometre rates for that city.'],
  'chardham-yatra': ['Char Dham yatra', 'Pilgrimage circuits in Uttarakhand — Char Dham, Do Dham and single-shrine trips — with day-by-day itineraries, duration, vehicle and seating options, and the seasonal opening calendar that governs them.'],
  'dzire-hire': ['Dzire hire', 'Sedan hire on named corridors. Four passengers, two bags, Rs 11 per kilometre.'],
  'ertiga-hire': ['Ertiga hire', 'Seven-seater hire on named corridors. Rs 15 per kilometre.'],
  'fortuner-hire': ['Fortuner hire', 'Premium SUV hire on named corridors, for executive and wedding use.'],
  'innova-crysta-hire': ['Innova Crysta hire', 'Premium seven-seater MPV hire on named corridors, the usual choice for long outstation trips with luggage.'],
  'innova-hire': ['Innova hire', 'Seven-seater MPV hire on named corridors. Rs 18 per kilometre.'],
  'local-taxi': ['Local taxis', 'Within-city taxi hire by the hour or the day, with package rates, included kilometres and the point at which outstation rates apply instead.'],
  'outstation-cabs': ['Outstation cabs', 'City departure hubs for intercity travel, listing the routes served from that city with one-way and round-trip fares.'],
  'packages': ['Trip packages', 'Multi-night trips with a cab included, priced per trip, with the nights, itinerary and inclusions stated.'],
  'railway-station-taxi': ['Station taxis', 'Taxi pickup at named railway stations, with the prepaid and pickup points, platform-side arrangements and fixed fares to destinations from that station.'],
  'religious-tours': ['Religious tours', 'Temple and pilgrimage circuits with itineraries, darshan timings and the vehicle and seating suited to each group size.'],
  'road-trip': ['Road trip circuits', 'Multi-day driving circuits with the route, nightly stops, total distance and the vehicle recommended for the terrain.'],
  'taxi-fare': ['Taxi fares', 'Per-city fare reference: per-kilometre rates by vehicle class, popular route fares, surcharges and what the quoted fare includes.'],
  'tour-package': ['Tour packages', 'Named multi-city tours with their circuit, duration and vehicle, for example Amritsar with Dharamshala and Dalhousie.'],
  'tourist-attractions': ['Tourist attractions', 'What to see in a city, with opening hours, closed days, entry charges and how long each place takes.'],
  'tours-with-guide': ['Tours with a guide', 'Guided sightseeing with a licensed tourist guide and a vehicle, listing the monuments covered, duration, guide languages available and the guide fee separately from the vehicle.'],
  'train-taxi': ['Train connection taxis', 'Taxi pickup timed to specific named trains, with the arrival platform and onward fares.'],
  'travel-by-car': ['Driving guides', 'Route guides for driving a corridor: the highway, stage-by-stage road conditions, fuel and food stops, total distance and drive time.'],
  'travel-options': ['Travel options compared', 'Every way to travel one corridor — car, bus, train and flight — compared on cost, total door-to-door time and convenience.'],
  'traveller-12-seater': ['12-seater Traveller', 'Twelve-seat Tempo Traveller hire on named corridors. Rs 23 per kilometre.'],
  'trip-cost': ['Trip cost breakdowns', 'What a corridor costs in total: vehicle fare, tolls, driver allowance and parking, itemised, with the per-head figure for a full vehicle.'],
  'vehicles': ['Fleet', 'Individual vehicle types with seating, luggage capacity, features and the per-kilometre rate for each.'],
  'where-to-go': ['Where to go by month', 'Month-by-month destination recommendations for North India, with the weather and the reason each destination suits that month.'],
};
export function directoryFamily(p) {
  if (/^[^/]*-airport-to-/.test(p.slice(1))) return ['Airport transfers','Airport-to-destination distances, fixed fares and pickup details.'];
  const prefix=p.split('/')[1];
  return families[prefix] || (p.split('/').length>2
    ? [prefix.replace(/-/g,' '), 'Published service and destination pages; consult each page for its terms.']
    : ['City services and guides','City hubs, booking corridors and individually authored travel guides.']);
}
export function pathLabel(p) {
  return p.slice(1).replace(/\//g,' · ').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
}
export function cityDirectory(city) {
  const slug=String(city).toLowerCase().replace(/\s+/g,'-');
  const escaped=slug.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const boundary=new RegExp(`(?:^|/|-)${escaped}(?:$|/|-)`);
  const groups=new Map();
  for(const p of directoryPaths.filter(p=>p!==`/${slug}` && boundary.test(p))) {
    const [name]=directoryFamily(p);
    if(!groups.has(name)) groups.set(name,[]);
    groups.get(name).push({href:p,label:pathLabel(p)});
  }
  return [...groups].map(([name,links])=>({name,links}));
}
export function machineDirectory() {
  const groups=new Map();
  for(const p of directoryPaths) {
    const [name,description]=directoryFamily(p);
    if(!groups.has(name)) groups.set(name,{description,paths:[]});
    groups.get(name).paths.push(p);
  }
  // Week 49 (Workstream G): one fact per commercial page beside its address,
  // from the same records the page renders (page-facts.js); pages without a
  // fact in their record list the address alone.
  return [...groups].map(([name,{description,paths}])=>`## ${name} (${paths.length})\n${description}\n${paths.map(p=>{const f=pageFact(p);return `https://www.trivenicabs.in${p}${f?` — ${f}`:''}`;}).join('\n')}`).join('\n\n');
}
