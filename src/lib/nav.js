// src/lib/nav.js
//
// The navigation model. Phase 3 of the redesign.
//
// One place that says what the site sells and where each thing lives, read by
// the desktop mega-menu, the mobile drawer and (for the hub links) the footer.
// Before this, the header held two hand-written lists - four dropdown groups
// for desktop and seventeen flat links for mobile - that had drifted apart.
//
// Every href here was checked against src/generated/known-routes.json on
// 2 Dec 2026: all 43 hub pages exist. Nothing is synthesised. If a hub is ever
// retired, remove it here and both menus follow.
//
// Icon names are lucide-react names re-exported by @/components/ui/icons.
// Blurbs are one short line each - what the person gets, not a slogan - and
// they are the same words the service pages open with, so the menu is not
// promising something the page then phrases differently.

export const NAV_GROUPS = [
  {
    key: 'cabs',
    label: 'Cabs',
    intro: 'Chauffeur-driven cars for one trip or a whole tour. Fares per kilometre, published.',
    viewAll: { label: 'All routes and fares', href: '/routes' },
    items: [
      { label: 'Outstation cabs', href: '/outstation-cabs', icon: 'Route', blurb: 'City to city, one way or round trip, 300 km a day minimum' },
      { label: 'One-way cabs', href: '/one-way-cab', icon: 'ArrowRight', blurb: 'Pay for one direction only on 180 corridors' },
      { label: 'Round-trip cabs', href: '/round-trip-cab', icon: 'RefreshCw', blurb: 'Same car and driver out and back' },
      { label: 'Airport transfers', href: '/airport-service', icon: 'Plane', blurb: 'Flight tracked, meet at arrivals, fixed fare' },
      { label: 'Local taxi', href: '/local-taxi', icon: 'MapPin', blurb: 'Half-day and full-day packages in the city' },
      { label: 'Railway station taxi', href: '/railway-station-taxi', icon: 'Train', blurb: 'Pickup at the platform exit, onward anywhere' },
      { label: 'Monthly car rental', href: '/monthly-car-rental', icon: 'CalendarDays', blurb: 'A car and driver on a monthly contract' },
      { label: 'Fare calculator', href: '/fare-calculator', icon: 'Calculator', blurb: 'Work out any journey before you call' },
    ],
  },
  {
    key: 'group',
    label: 'Group travel',
    intro: 'Nine to fifty-six seats, with a driver who knows the road. Billed both ways because the vehicle returns empty.',
    viewAll: { label: 'Compare every vehicle', href: '/vehicles' },
    items: [
      { label: 'Tempo Traveller', href: '/tempo-traveller', icon: 'Users', blurb: '9 to 26 seats, from ₹25 per km' },
      { label: 'Force Urbania', href: '/force-urbania', icon: 'Sparkles', blurb: 'The newer, quieter van, 9 to 17 seats' },
      { label: 'Maharaja Tempo', href: '/maharaja-tempo-traveller', icon: 'Crown', blurb: 'Recliner seats for long days on the road' },
      { label: 'Buses and coaches', href: '/bus-routes', icon: 'Bus', blurb: '22 to 56 seats for weddings, offices and yatras' },
      { label: 'Corporate transport', href: '/corporate-transportation-service', icon: 'Briefcase', blurb: 'Employee shuttles, events, visiting teams' },
      { label: 'Event transport', href: '/event-transportation-service', icon: 'PartyPopper', blurb: 'Guests moved on a timetable, not a guess' },
    ],
  },
  {
    key: 'tours',
    label: 'Tours and yatra',
    intro: 'Set itineraries with the vehicle, driver and timings already worked out.',
    viewAll: { label: 'All sightseeing tours', href: '/sightseeing' },
    items: [
      { label: 'Sightseeing tours', href: '/sightseeing', icon: 'Compass', blurb: 'City days and day trips from 169 pages of routes' },
      { label: 'Tour packages', href: '/tour-package', icon: 'Map', blurb: 'Multi-day circuits: Golden Triangle, Himachal, Rajasthan' },
      { label: 'Char Dham Yatra', href: '/chardham-yatra', icon: 'Mountain', blurb: 'Kedarnath, Badrinath, Gangotri, Yamunotri by road' },
      { label: 'Religious tours', href: '/religious-tours', icon: 'Landmark', blurb: 'Vaishno Devi, Ayodhya, Varanasi, Amritsar' },
      { label: 'Pilgrimage cabs', href: '/pilgrimage-cabs', icon: 'Flag', blurb: 'Point-to-point for a darshan, no package' },
      { label: 'Tours with a guide', href: '/tours-with-guide', icon: 'UserCheck', blurb: 'A licensed guide rides with you' },
      { label: 'Road trips', href: '/road-trip', icon: 'Milestone', blurb: 'Circuits planned around the drive itself' },
    ],
  },
  {
    key: 'occasions',
    label: 'Weddings and business',
    intro: 'The two bookings where the vehicle is part of the occasion.',
    viewAll: null,
    items: [
      { label: 'Wedding cars', href: '/wedding', icon: 'Heart', blurb: 'BMW, Audi, Mercedes and baraat vehicles, decorated' },
      { label: 'Wedding cars near you', href: '/wedding-car-rental-near-me', icon: 'MapPin', blurb: 'By city, with the local fleet' },
      { label: 'Corporate transport', href: '/corporate-transportation-service', icon: 'Briefcase', blurb: 'Contracts, shuttles and visitor cars' },
      { label: 'Rent a car with driver', href: '/rent-a-car', icon: 'KeyRound', blurb: 'By the day, with a chauffeur' },
    ],
  },
];

// The links that are not a service: content and company.
export const NAV_LINKS = [
  { label: 'Destinations', href: '/routes' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const CONTACT = {
  phoneDisplay: '+91 76685 70551',
  phoneHref: 'tel:+917668570551',
  whatsappHref: 'https://wa.me/917668570551',
};

/** Flat list of every item, deduplicated by href - for the drawer's search and the footer. */
export function allNavItems() {
  const seen = new Set();
  const out = [];
  for (const g of NAV_GROUPS) {
    for (const it of g.items) {
      if (seen.has(it.href)) continue;
      seen.add(it.href);
      out.push({ ...it, group: g.label });
    }
  }
  return out;
}
