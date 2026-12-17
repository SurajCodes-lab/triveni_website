// Smart Linking Helper for Blogs
// DYNAMIC linking from actual sightseeingData.js

import { sightseeingTours, getToursByCity, getCitiesWithTours, getAllTours } from './sightseeingData';
import { deepFilterLinks } from '../lib/seo/route-exists';
import { groupDigits } from '@/utilis/pricing';

// Get all available cities dynamically
function getAllCities__raw() {
  const cities = getCitiesWithTours();
  return cities.map(city => ({
    slug: city,
    name: city.charAt(0).toUpperCase() + city.slice(1),
    url: `/sightseeing/${city}`,
  }));
}

// Get city info with all tours
function getCityInfo__raw(cityName) {
  if (!cityName) return null;

  const city = cityName.toLowerCase();
  const tours = getToursByCity(city);

  if (!tours || tours.length === 0) return null;

  return {
    name: city.charAt(0).toUpperCase() + city.slice(1),
    slug: city,
    sightseeingUrl: `/sightseeing/${city}`,
    cityUrl: `/${city}`,
    airportUrl: `/airport-service/${city}`,
    tours: tours.map(tour => ({
      slug: tour.slug,
      name: tour.name,
      price: tour.price?.sedan ? `₹${groupDigits(tour.price.sedan)}` : 'Contact for price',
      duration: tour.duration,
      url: `/sightseeing/${tour.slug}`,
    })),
  };
}

// Get tours for a city (limited)
function getCityTours__raw(cityName, limit = 4) {
  const cityInfo = getCityInfo(cityName);
  if (!cityInfo) return [];
  return cityInfo.tours.slice(0, limit);
}

// MAIN FUNCTION: Get all related links for a blog post
function getRelatedLinks__raw(blogPost) {
  const { city, slug, nearbyAttractions = [] } = blogPost;

  // If no city specified, return default links
  if (!city) {
    return {
      cityTours: '/sightseeing',
      cityPage: null,
      airportService: null,
      relatedTours: [],
      nearbyBlogs: [],
      quickLinks: getDefaultQuickLinks(),
      allCityLinks: getAllCityLinks(),
    };
  }

  const cityInfo = getCityInfo(city);

  if (!cityInfo) {
    // City not found in sightseeing data, return defaults
    return {
      cityTours: '/sightseeing',
      cityPage: null,
      airportService: null,
      relatedTours: [],
      nearbyBlogs: [],
      quickLinks: getDefaultQuickLinks(),
      allCityLinks: getAllCityLinks(),
    };
  }

  return {
    // Main city sightseeing page - MOST IMPORTANT
    cityTours: cityInfo.sightseeingUrl,

    // City landing page
    cityPage: cityInfo.cityUrl,

    // Airport service page
    airportService: cityInfo.airportUrl,

    // Related tours from this city (max 6 for good display)
    relatedTours: cityInfo.tours.slice(0, 6),

    // Nearby attractions for internal blog linking
    nearbyBlogs: nearbyAttractions.slice(0, 4),

    // Quick links - DYNAMIC based on city
    quickLinks: [
      {
        href: cityInfo.sightseeingUrl,
        text: `All ${cityInfo.name} Tours`,
        icon: "🗺️",
        highlight: true
      },
      {
        href: '/sightseeing',
        text: 'All Destinations',
        icon: "🌍"
      },
      {
        href: cityInfo.airportUrl,
        text: `${cityInfo.name} Airport Taxi`,
        icon: "✈️"
      },
      {
        href: '/contact',
        text: 'Contact Us',
        icon: "📞"
      },
    ],

    // All city links for footer/sidebar
    allCityLinks: getAllCityLinks(),

    // City name for display
    cityName: cityInfo.name,
  };
}

// Get default quick links when no city
function getDefaultQuickLinks() {
  return [
    { href: '/sightseeing', text: 'All Destinations', icon: "🌍" },
    { href: '/sightseeing/delhi', text: 'Delhi Tours', icon: "🏛️" },
    { href: '/sightseeing/jaipur', text: 'Jaipur Tours', icon: "🏰" },
    { href: '/sightseeing/agra', text: 'Agra Tours', icon: "🕌" },
    { href: '/contact', text: 'Contact Us', icon: "📞" },
  ];
}

// Get all city links for navigation
function getAllCityLinks() {
  const cities = getCitiesWithTours();
  const popularCities = ['delhi', 'jaipur', 'agra', 'manali', 'shimla', 'rishikesh', 'amritsar', 'udaipur'];

  return popularCities
    .filter(city => cities.includes(city))
    .map(city => ({
      slug: city,
      name: city.charAt(0).toUpperCase() + city.slice(1),
      url: `/sightseeing/${city}`,
    }));
}

// Attraction types for layout selection
export const attractionTypes = {
  fort: { layout: "FortPalaceLayout", color: "amber", icon: "🏰", label: "Fort & Palace" },
  palace: { layout: "FortPalaceLayout", color: "amber", icon: "👑", label: "Royal Palace" },
  haveli: { layout: "FortPalaceLayout", color: "amber", icon: "🏠", label: "Haveli" },
  temple: { layout: "TempleLayout", color: "orange", icon: "🛕", label: "Temple" },
  mosque: { layout: "TempleLayout", color: "emerald", icon: "🕌", label: "Mosque" },
  gurudwara: { layout: "TempleLayout", color: "orange", icon: "🙏", label: "Gurudwara" },
  church: { layout: "TempleLayout", color: "blue", icon: "⛪", label: "Church" },
  dargah: { layout: "TempleLayout", color: "green", icon: "🕌", label: "Dargah" },
  monument: { layout: "MonumentLayout", color: "blue", icon: "🏛️", label: "Monument" },
  unesco: { layout: "MonumentLayout", color: "blue", icon: "🌍", label: "UNESCO Site" },
  historical: { layout: "MonumentLayout", color: "slate", icon: "📜", label: "Historical" },
  memorial: { layout: "MonumentLayout", color: "gray", icon: "🪦", label: "Memorial" },
  museum: { layout: "MonumentLayout", color: "indigo", icon: "🏛️", label: "Museum" },
  nature: { layout: "NatureLayout", color: "green", icon: "🏔️", label: "Nature" },
  "hill-station": { layout: "NatureLayout", color: "green", icon: "⛰️", label: "Hill Station" },
  lake: { layout: "NatureLayout", color: "cyan", icon: "🌊", label: "Lake" },
  waterfall: { layout: "NatureLayout", color: "blue", icon: "💧", label: "Waterfall" },
  wildlife: { layout: "NatureLayout", color: "green", icon: "🐅", label: "Wildlife" },
  "national-park": { layout: "NatureLayout", color: "green", icon: "🌲", label: "National Park" },
  garden: { layout: "NatureLayout", color: "lime", icon: "🌳", label: "Garden" },
  beach: { layout: "NatureLayout", color: "sky", icon: "🏖️", label: "Beach" },
  city: { layout: "CityGuideLayout", color: "purple", icon: "🌆", label: "City Guide" },
  market: { layout: "CityGuideLayout", color: "pink", icon: "🛍️", label: "Market" },
  shopping: { layout: "CityGuideLayout", color: "pink", icon: "🛒", label: "Shopping" },
  urban: { layout: "CityGuideLayout", color: "purple", icon: "🏙️", label: "Urban" },
  adventure: { layout: "AdventureLayout", color: "red", icon: "🎿", label: "Adventure" },
  trek: { layout: "AdventureLayout", color: "orange", icon: "🥾", label: "Trek" },
  rafting: { layout: "AdventureLayout", color: "blue", icon: "🚣", label: "Rafting" },
  camping: { layout: "AdventureLayout", color: "green", icon: "⛺", label: "Camping" },
  sports: { layout: "AdventureLayout", color: "red", icon: "🏂", label: "Sports" },
};

// Get attraction type info
function getAttractionTypeInfo__raw(type) {
  return attractionTypes[type?.toLowerCase()] || attractionTypes.monument;
}

// Build breadcrumb for blog
function buildBlogBreadcrumb__raw(blogPost) {
  const { city, title, slug } = blogPost;

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
  ];

  if (city) {
    const cityName = city.charAt(0).toUpperCase() + city.slice(1);
    breadcrumbs.push({
      name: cityName,
      url: `/sightseeing/${city}`
    });
  }

  breadcrumbs.push({
    name: title?.length > 40 ? title.slice(0, 40) + '...' : title,
    url: `/blog/${slug}`,
    current: true
  });

  return breadcrumbs;
}

// Get SEO internal links for content injection
function getSEOLinks__raw(city) {
  const cityInfo = getCityInfo(city);
  const links = [];

  if (cityInfo) {
    // Main city tour link
    links.push({
      text: `${cityInfo.name} sightseeing tours`,
      url: cityInfo.sightseeingUrl,
      priority: 1,
    });

    // Top 3 tours from city
    cityInfo.tours.slice(0, 3).forEach((tour, index) => {
      links.push({
        text: tour.name,
        url: tour.url,
        priority: 2,
      });
    });

    // Airport service
    links.push({
      text: `${cityInfo.name} airport taxi service`,
      url: cityInfo.airportUrl,
      priority: 3,
    });

    // Wedding car link
    links.push({
      text: `${cityInfo.name} wedding car rental`,
      url: `/wedding/${cityInfo.slug}`,
      priority: 4,
    });

    // Corporate transport link
    links.push({
      text: `corporate cab service in ${cityInfo.name}`,
      url: `/corporate-transportation-service/${cityInfo.slug}`,
      priority: 4,
    });

    // City hub page link
    links.push({
      text: `${cityInfo.name} taxi service`,
      url: cityInfo.cityUrl,
      priority: 2,
    });
  }

  // Always include key service pages
  links.push(
    { text: 'outstation cab booking', url: '/routes', priority: 5 },
    { text: 'tempo traveller rental', url: '/tempo-traveller', priority: 5 },
    { text: 'tour packages India', url: '/services', priority: 5 }
  );

  return links;
}

// Search for related tours by keyword
function searchRelatedTours__raw(keyword, limit = 4) {
  const allTours = getAllTours();
  const searchTerm = keyword.toLowerCase();

  return allTours
    .filter(tour =>
      tour.name.toLowerCase().includes(searchTerm) ||
      tour.slug.toLowerCase().includes(searchTerm) ||
      tour.shortDescription?.toLowerCase().includes(searchTerm)
    )
    .slice(0, limit)
    .map(tour => ({
      slug: tour.slug,
      name: tour.name,
      price: tour.price?.sedan ? `₹${groupDigits(tour.price.sedan)}` : 'Contact',
      url: `/sightseeing/${tour.slug}`,
    }));
}

// ==================== NEW FUNCTIONS FOR ENHANCED INTERNAL LINKING ====================

/**
 * Get related routes from a city
 * Expanded 2026-04-08: limit 6 → 12, reverse-route exclusion added (don't suggest
 * Agra→Delhi on Delhi→Agra page — that's a U-turn, not a related route).
 * @param {string} origin - Origin city name
 * @param {string} destination - Current destination (to exclude + reverse-exclude)
 * @param {number} limit - Max routes to return
 */
function getRelatedRoutes__raw(origin, destination = '', limit = 12) {
  // Null check to prevent toLowerCase errors
  if (!origin) return [];

  const popularDestinations = {
    delhi: ['agra', 'jaipur', 'chandigarh', 'haridwar', 'rishikesh', 'shimla', 'manali', 'amritsar', 'dehradun', 'mathura', 'nainital', 'mussoorie', 'jim-corbett', 'kasauli', 'dharamshala'],
    jaipur: ['delhi', 'agra', 'udaipur', 'jodhpur', 'ajmer', 'pushkar', 'bikaner', 'mount-abu', 'ranthambore', 'jaisalmer', 'chittorgarh', 'bharatpur', 'alwar', 'kota'],
    agra: ['delhi', 'jaipur', 'mathura', 'vrindavan', 'fatehpur-sikri', 'bharatpur', 'gwalior', 'lucknow', 'varanasi', 'khajuraho', 'ayodhya', 'haridwar', 'rishikesh'],
    chandigarh: ['delhi', 'shimla', 'manali', 'amritsar', 'dharamshala', 'kasauli', 'patiala', 'ludhiana', 'pathankot', 'mcleodganj', 'dalhousie', 'kullu', 'haridwar', 'rishikesh'],
    shimla: ['delhi', 'chandigarh', 'manali', 'kullu', 'kasauli', 'dharamshala', 'dalhousie', 'kufri', 'chail', 'narkanda', 'tattapani', 'fagu', 'mashobra'],
    manali: ['delhi', 'chandigarh', 'shimla', 'leh', 'kullu', 'dharamshala', 'kasol', 'rohtang', 'solang', 'sissu', 'spiti', 'mcleodganj', 'dalhousie'],
    amritsar: ['delhi', 'chandigarh', 'dharamshala', 'mcleodganj', 'pathankot', 'wagah', 'jalandhar', 'ludhiana', 'dalhousie', 'kasauli', 'shimla', 'manali'],
    haridwar: ['delhi', 'rishikesh', 'dehradun', 'mussoorie', 'nainital', 'auli', 'badrinath', 'kedarnath', 'gangotri', 'yamunotri', 'chopta', 'joshimath'],
    rishikesh: ['delhi', 'haridwar', 'dehradun', 'mussoorie', 'nainital', 'auli', 'badrinath', 'kedarnath', 'gangotri', 'yamunotri', 'chopta', 'joshimath'],
    dehradun: ['delhi', 'haridwar', 'rishikesh', 'mussoorie', 'nainital', 'auli', 'chandigarh', 'shimla', 'gangotri', 'yamunotri', 'chakrata', 'dhanaulti'],
    udaipur: ['jaipur', 'jodhpur', 'mount-abu', 'ajmer', 'chittorgarh', 'nathdwara', 'kumbhalgarh', 'ranakpur', 'ahmedabad', 'mumbai', 'pushkar', 'bikaner'],
    varanasi: ['delhi', 'agra', 'lucknow', 'allahabad', 'bodhgaya', 'ayodhya', 'sarnath', 'khajuraho', 'patna', 'kolkata', 'gaya', 'prayagraj'],
    lucknow: ['delhi', 'agra', 'varanasi', 'allahabad', 'ayodhya', 'kanpur', 'jaipur', 'mathura', 'khajuraho', 'gorakhpur', 'prayagraj', 'sitapur'],
    ahmedabad: ['udaipur', 'mumbai', 'rajkot', 'jamnagar', 'somnath', 'dwarka', 'kutch', 'vadodara', 'surat', 'mount-abu', 'gandhinagar', 'bhavnagar'],
    noida: ['agra', 'jaipur', 'haridwar', 'rishikesh', 'shimla', 'manali', 'chandigarh', 'mathura', 'varanasi', 'lucknow', 'nainital', 'mussoorie'],
    ghaziabad: ['agra', 'jaipur', 'haridwar', 'rishikesh', 'shimla', 'manali', 'chandigarh', 'mathura', 'varanasi', 'lucknow', 'nainital', 'mussoorie'],
  };

  const originKey = origin.toLowerCase().replace(/\s+/g, '-');
  const destKey = (destination || '').toLowerCase().replace(/\s+/g, '-');
  const destinations = popularDestinations[originKey] || [];

  return destinations
    // Exclude the current destination (was already done)
    .filter(dest => dest !== destKey)
    // NEW: Exclude the reverse route — if user is on Delhi→Agra, don't suggest "Agra to Delhi"
    // because clicking that would just be a U-turn, not a related route discovery.
    // The reverse is: origin becomes dest, so exclude any candidate whose slug equals originKey
    // ONLY when we have a destKey context (i.e., we're on a route page, not a city hub).
    .filter(dest => !destKey || dest !== originKey)
    .slice(0, limit)
    .map(dest => {
      const destName = dest.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      const originName = origin.charAt(0).toUpperCase() + origin.slice(1);
      return {
        origin: originName,
        destination: destName,
        url: `/${originKey}-to-${dest}`,
        slug: `${originKey}-to-${dest}`,
      };
    });
}

/**
 * Get related tours for a city (excluding current tour)
 * @param {string} city - City name
 * @param {string} currentSlug - Current tour slug to exclude
 * @param {number} limit - Max tours to return
 */
function getRelatedToursByCity__raw(city, currentSlug = '', limit = 4) {
  const cityInfo = getCityInfo(city);
  if (!cityInfo) return [];

  // Week 54: attach the tour's real hero image.
  //
  // RelatedTours renders its photo as `{tour.image && <Image …/>}`, and the
  // hardcoded cityInfo.tours entries carry name, slug, duration and price but
  // no `image` - so the condition never fired and the related-tours grid
  // rendered as four lines of plain text on every page that shows it. The
  // nearby-destinations list twenty lines below this one does carry image
  // paths, which is why that grid has always had pictures and this one has not.
  //
  // The path is resolved from sightseeingData by slug rather than copied into
  // the list, so there is one source for a tour's imagery and a new tour does
  // not need its picture registered in two places. `heroImage` first because
  // that is the image the tour's own page leads with; images[0] is the
  // fallback for the entries that have the array but not the field.
  // Week 62: rotate the same-city tour window by the current tour's position so every
  // tour in a multi-tour city (Delhi has 21, Agra 12, Jaipur 10) is linked by its
  // siblings. The old .slice(0, limit) returned the first few tours to every page in
  // the city, so only those few ever received sibling inbound.
  const __all = cityInfo.tours;
  const __i = __all.findIndex((t) => t.slug === currentSlug);
  const __ordered = __i >= 0 ? [...__all.slice(__i + 1), ...__all.slice(0, __i)] : __all;
  return __ordered
    .filter(tour => tour.slug !== currentSlug)
    .slice(0, limit)
    .map((tour) => {
      if (tour.image) return tour;
      const full = sightseeingTours?.[tour.slug]
        || (typeof getAllTours === 'function'
          ? getAllTours().find((t) => t && t.slug === tour.slug)
          : null);
      const image = full?.heroImage || (Array.isArray(full?.images) ? full.images[0] : null);
      return image ? { ...tour, image } : tour;
    });
}

/**
 * Get nearby destinations for geographic internal linking
 * @param {string} city - Current city
 * @param {number} limit - Max destinations
 */
function getNearbyDestinations__raw(city, limit = 6) {
  // Null check to prevent toLowerCase errors
  if (!city) return [];

  const nearbyMap = {
    delhi: [
      { name: 'Agra', slug: 'agra', distance: 230, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Jaipur', slug: 'jaipur', distance: 280, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Chandigarh', slug: 'chandigarh', distance: 250, image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
      { name: 'Haridwar', slug: 'haridwar', distance: 210, image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
      { name: 'Rishikesh', slug: 'rishikesh', distance: 230, image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
      { name: 'Mathura', slug: 'mathura', distance: 160, image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp' },
      { name: 'Shimla', slug: 'shimla', distance: 350, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
      { name: 'Manali', slug: 'manali', distance: 530, image: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
    ],
    jaipur: [
      { name: 'Delhi', slug: 'delhi', distance: 280, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Agra', slug: 'agra', distance: 240, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Udaipur', slug: 'udaipur', distance: 400, image: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg' },
      { name: 'Jodhpur', slug: 'jodhpur', distance: 340, image: '/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg' },
      { name: 'Ajmer', slug: 'ajmer', distance: 135, image: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg' },
      { name: 'Jaisalmer', slug: 'jaisalmer', distance: 560, image: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg' },
    ],
    agra: [
      { name: 'Delhi', slug: 'delhi', distance: 230, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Jaipur', slug: 'jaipur', distance: 240, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Mathura', slug: 'mathura', distance: 58, image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp' },
      { name: 'Fatehpur Sikri', slug: 'fatehpur-sikri', distance: 40, image: '/images/sightseeing/Fatehpur_Sikri/Fatehpur_Sikri_hero_section.jpg' },
      { name: 'Bharatpur', slug: 'bharatpur', distance: 55, image: '/images/sightseeing/Bharatpur/Keoladeo_National_Park _Bharatpur_hero_Section.jpg' },
      { name: 'Lucknow', slug: 'lucknow', distance: 330, image: '/images/sightseeing/Lucknow/Lucknow_hero_section.jpg' },
    ],
    chandigarh: [
      { name: 'Delhi', slug: 'delhi', distance: 250, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Shimla', slug: 'shimla', distance: 115, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
      { name: 'Manali', slug: 'manali', distance: 310, image: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
      { name: 'Amritsar', slug: 'amritsar', distance: 230, image: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg' },
      { name: 'Dharamshala', slug: 'dharamshala', distance: 240, image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg' },
      { name: 'Kufri', slug: 'kufri', distance: 130, image: '/images/sightseeing/Kufri/kufri_hero_section.jpg' },
    ],
    shimla: [
      { name: 'Chandigarh', slug: 'chandigarh', distance: 115, image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
      { name: 'Manali', slug: 'manali', distance: 250, image: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 350, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Kufri', slug: 'kufri', distance: 15, image: '/images/sightseeing/Kufri/kufri_hero_section.jpg' },
      { name: 'Dharamshala', slug: 'dharamshala', distance: 235, image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg' },
      { name: 'Dalhousie', slug: 'dalhousie', distance: 350, image: '/images/sightseeing/Dalhousie/dalhousie_hero_section.jpg' },
    ],
    manali: [
      { name: 'Shimla', slug: 'shimla', distance: 250, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
      { name: 'Chandigarh', slug: 'chandigarh', distance: 310, image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 530, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Kasol', slug: 'kasol', distance: 80, image: '/images/sightseeing/Kasol/Kasol_hero_section.jpg' },
      { name: 'Dharamshala', slug: 'dharamshala', distance: 200, image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg' },
      { name: 'Amritsar', slug: 'amritsar', distance: 430, image: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg' },
    ],
    amritsar: [
      { name: 'Chandigarh', slug: 'chandigarh', distance: 230, image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 450, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Dharamshala', slug: 'dharamshala', distance: 200, image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg' },
      { name: 'Shimla', slug: 'shimla', distance: 460, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
      { name: 'Manali', slug: 'manali', distance: 430, image: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
      { name: 'Jaipur', slug: 'jaipur', distance: 680, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
    ],
    haridwar: [
      { name: 'Rishikesh', slug: 'rishikesh', distance: 25, image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
      { name: 'Dehradun', slug: 'dehradun', distance: 55, image: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 210, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Mussoorie', slug: 'mussoorie', distance: 80, image: '/images/sightseeing/Mussoorie/Mussorrie_hero_section.jpg' },
      { name: 'Nainital', slug: 'nainital', distance: 230, image: '/images/sightseeing/Nainital/Nainital_hero_section.jpg' },
      { name: 'Shimla', slug: 'shimla', distance: 240, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
    ],
    rishikesh: [
      { name: 'Haridwar', slug: 'haridwar', distance: 25, image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
      { name: 'Dehradun', slug: 'dehradun', distance: 45, image: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 230, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Mussoorie', slug: 'mussoorie', distance: 70, image: '/images/sightseeing/Mussoorie/Mussorrie_hero_section.jpg' },
      { name: 'Nainital', slug: 'nainital', distance: 230, image: '/images/sightseeing/Nainital/Nainital_hero_section.jpg' },
      { name: 'Manali', slug: 'manali', distance: 530, image: '/images/sightseeing/Manali/Manali_hero_section.jpg' },
    ],
    dehradun: [
      { name: 'Mussoorie', slug: 'mussoorie', distance: 35, image: '/images/sightseeing/Mussoorie/Mussorrie_hero_section.jpg' },
      { name: 'Rishikesh', slug: 'rishikesh', distance: 45, image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
      { name: 'Haridwar', slug: 'haridwar', distance: 55, image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 260, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Nainital', slug: 'nainital', distance: 280, image: '/images/sightseeing/Nainital/Nainital_hero_section.jpg' },
      { name: 'Chandigarh', slug: 'chandigarh', distance: 170, image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg' },
    ],
    udaipur: [
      { name: 'Jaipur', slug: 'jaipur', distance: 400, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Jodhpur', slug: 'jodhpur', distance: 250, image: '/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg' },
      { name: 'Kumbhalgarh', slug: 'kumbhalgarh', distance: 85, image: '/images/sightseeing/Kumbhalgarh/Kumbhalgarh_hero_section.jpg' },
      { name: 'Mount Abu', slug: 'mount-abu', distance: 165, image: '/images/sightseeing/Mount_Abu/mount_abu_hero_section.jpg' },
      { name: 'Chittorgarh', slug: 'chittorgarh', distance: 115, image: '/images/sightseeing/Chittorgarh/chittogarh_hero_section.jpg' },
      { name: 'Ahmedabad', slug: 'ahmedabad', distance: 260, image: '/images/sightseeing/Ahmedabad/Ahmedabad_hero_section.jpg' },
    ],
    varanasi: [
      { name: 'Prayagraj', slug: 'prayagraj', distance: 120, image: '/images/sightseeing/Prayagraj/Prayagraj_hero_section.jpg' },
      { name: 'Ayodhya', slug: 'ayodhya', distance: 210, image: '/images/sightseeing/Ayodhya/ayodha_hero_section.jpg' },
      { name: 'Lucknow', slug: 'lucknow', distance: 300, image: '/images/sightseeing/Lucknow/Lucknow_hero_section.jpg' },
      { name: 'Bodh Gaya', slug: 'bodh-gaya', distance: 250, image: '/images/sightseeing/Bodh_Gaya/Bhod_gaya_hero_section.jpg' },
      { name: 'Agra', slug: 'agra', distance: 605, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 810, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
    ],
    lucknow: [
      { name: 'Ayodhya', slug: 'ayodhya', distance: 135, image: '/images/sightseeing/Ayodhya/ayodha_hero_section.jpg' },
      { name: 'Agra', slug: 'agra', distance: 330, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Varanasi', slug: 'varanasi', distance: 300, image: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg' },
      { name: 'Prayagraj', slug: 'prayagraj', distance: 200, image: '/images/sightseeing/Prayagraj/Prayagraj_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 500, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Jaipur', slug: 'jaipur', distance: 570, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
    ],
    ahmedabad: [
      { name: 'Udaipur', slug: 'udaipur', distance: 260, image: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg' },
      { name: 'Jaipur', slug: 'jaipur', distance: 660, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Mount Abu', slug: 'mount-abu', distance: 220, image: '/images/sightseeing/Mount_Abu/mount_abu_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 940, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
      { name: 'Jodhpur', slug: 'jodhpur', distance: 310, image: '/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg' },
      { name: 'Jaisalmer', slug: 'jaisalmer', distance: 570, image: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg' },
    ],
    noida: [
      { name: 'Agra', slug: 'agra', distance: 200, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Mathura', slug: 'mathura', distance: 145, image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp' },
      { name: 'Jaipur', slug: 'jaipur', distance: 280, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Haridwar', slug: 'haridwar', distance: 210, image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
      { name: 'Rishikesh', slug: 'rishikesh', distance: 230, image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
      { name: 'Shimla', slug: 'shimla', distance: 350, image: '/images/sightseeing/Shimla/shimla_hero_section.jpg' },
    ],
    ghaziabad: [
      { name: 'Agra', slug: 'agra', distance: 210, image: '/images/sightseeing/Agra/Agra_Hero_section.jpg' },
      { name: 'Mathura', slug: 'mathura', distance: 150, image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp' },
      { name: 'Jaipur', slug: 'jaipur', distance: 270, image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg' },
      { name: 'Haridwar', slug: 'haridwar', distance: 200, image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg' },
      { name: 'Rishikesh', slug: 'rishikesh', distance: 220, image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg' },
      { name: 'Delhi', slug: 'delhi', distance: 30, image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg' },
    ],
  };

  const cityKey = city.toLowerCase().replace(/\s+/g, '-');
  const destinations = nearbyMap[cityKey] || [];

  return destinations.slice(0, limit).map(dest => ({
    ...dest,
    url: `/${dest.slug}`,
  }));
}

// Cities that ACTUALLY have pages for each service (prevents 404 links)
const AIRPORT_CITIES = ['agra', 'amritsar', 'ayodhya', 'chandigarh', 'dehradun', 'delhi', 'haridwar', 'jaipur', 'jodhpur', 'manali', 'rishikesh', 'shimla', 'srinagar', 'udaipur'];
const WEDDING_CITIES = ['agra', 'amritsar', 'ayodhya', 'chandigarh', 'dehradun', 'delhi', 'haridwar', 'jaipur', 'jodhpur', 'lucknow', 'manali', 'mathura', 'mussoorie', 'nainital', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];
const CORPORATE_CITIES = ['agra', 'chandigarh', 'dehradun', 'delhi', 'gurgaon', 'haridwar', 'jaipur', 'lucknow', 'noida'];
const EVENT_CITIES = ['agra', 'amritsar', 'chandigarh', 'dehradun', 'delhi', 'haridwar', 'jaipur', 'lucknow', 'manali', 'shimla', 'udaipur', 'varanasi'];
const SIGHTSEEING_CITIES = ['agra', 'ahmedabad', 'amritsar', 'ayodhya', 'bikaner', 'bodhgaya', 'chandigarh', 'chittorgarh', 'chopta', 'dalhousie', 'dehradun', 'delhi', 'dharamshala', 'haridwar', 'jaipur', 'jaisalmer', 'jammu', 'jim-corbett', 'jodhpur', 'kashmir', 'kasol', 'ladakh', 'lucknow', 'manali', 'mount-abu', 'mussoorie', 'nainital', 'prayagraj', 'pushkar', 'ranthambore', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];

/**
 * Get cross-service links for a city
 * Only returns links for pages that ACTUALLY exist (no 404s)
 * @param {string} city - City name
 */
function getServiceCrossLinks__raw(city) {
  // Null check to prevent toLowerCase errors
  if (!city) return [];

  const citySlug = city.toLowerCase().replace(/\s+/g, '-');
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  const services = [];

  // Only add services that have ACTUAL pages for this city
  if (AIRPORT_CITIES.includes(citySlug)) {
    services.push({
      name: 'Airport Transfer',
      icon: 'airport',
      url: `/airport-service/${citySlug}`,
      description: `Airport pickup & drop in ${cityName}`
    });
  }

  if (SIGHTSEEING_CITIES.includes(citySlug)) {
    services.push({
      name: 'Sightseeing Tours',
      icon: 'tour',
      url: `/sightseeing/${citySlug}`,
      description: `Explore ${cityName} tourist places`
    });
  }

  // One-way and round-trip are generic pages (always valid)
  services.push(
    {
      name: 'One-Way Cab',
      icon: 'route',
      url: `/one-way-cab`,
      description: `Save 50% — pay single direction only`
    },
    {
      name: 'Round Trip Cab',
      icon: 'route',
      url: `/round-trip-cab`,
      description: `Multi-day trips with same driver`
    }
  );

  if (CORPORATE_CITIES.includes(citySlug)) {
    services.push({
      name: 'Corporate Transport',
      icon: 'corporate',
      url: `/corporate-transportation-service/${citySlug}`,
      description: `Employee shuttle & office cabs`
    });
  }

  if (WEDDING_CITIES.includes(citySlug)) {
    services.push({
      name: 'Wedding Cars',
      icon: 'wedding',
      url: `/wedding/${citySlug}`,
      description: `Decorated cars for your special day`
    });
  }

  if (EVENT_CITIES.includes(citySlug)) {
    services.push({
      name: 'Event Transport',
      icon: 'event',
      url: `/event-transportation-service/city/${citySlug}`,
      description: `Group & event transportation`
    });
  }

  // Tempo traveller is a generic page (always valid)
  services.push({
    name: 'Tempo Traveller',
    icon: 'tempo',
    url: `/tempo-traveller`,
    description: `12-20 seater for group travel`
  });

  // Add Delhi-specific airport terminal links
  if (citySlug === 'delhi') {
    services.push(
      {
        name: 'IGI Terminal 1',
        icon: 'airport',
        url: `/airport-service/delhi/igi-terminal-1-domestic`,
        description: `Domestic terminal pickup & drop`
      },
      {
        name: 'IGI Terminal 2',
        icon: 'airport',
        url: `/airport-service/delhi/igi-terminal-2-domestic`,
        description: `Domestic terminal pickup & drop`
      },
      {
        name: 'IGI Terminal 3',
        icon: 'airport',
        url: `/airport-service/delhi/igi-terminal-3-international`,
        description: `International terminal pickup & drop`
      }
    );
  }

  return services;
}

/**
 * Get popular routes for footer/navigation
 * @param {number} limit - Max routes
 */
function getPopularRoutes__raw(limit = 10) {
  return [
    { origin: 'Delhi', destination: 'Agra', distance: 230, price: 3500, url: '/delhi-to-agra' },
    { origin: 'Delhi', destination: 'Jaipur', distance: 280, price: 4000, url: '/delhi-to-jaipur' },
    { origin: 'Jaipur', destination: 'Agra', distance: 240, price: 3800, url: '/jaipur-to-agra' },
    { origin: 'Delhi', destination: 'Chandigarh', distance: 250, price: 3800, url: '/delhi-to-chandigarh' },
    { origin: 'Delhi', destination: 'Haridwar', distance: 210, price: 3200, url: '/one-way-cab/delhi-to-haridwar' },
    { origin: 'Delhi', destination: 'Rishikesh', distance: 230, price: 3500, url: '/delhi-to-rishikesh' },
    { origin: 'Delhi', destination: 'Shimla', distance: 350, price: 5000, url: '/delhi-to-shimla' },
    { origin: 'Delhi', destination: 'Manali', distance: 530, price: 7500, url: '/one-way-cab/delhi-to-manali' },
    { origin: 'Chandigarh', destination: 'Shimla', distance: 115, price: 2500, url: '/chandigarh-to-shimla' },
    { origin: 'Chandigarh', destination: 'Manali', distance: 310, price: 5000, url: '/chandigarh-to-manali' },
    { origin: 'Delhi', destination: 'Amritsar', distance: 450, price: 6500, url: '/delhi-to-amritsar' },
    { origin: 'Agra', destination: 'Jaipur', distance: 240, price: 3800, url: '/one-way-cab/agra-to-jaipur' },
  ].slice(0, limit);
}

/**
 * Get popular cities for footer/navigation
 */
function getPopularCities__raw() {
  return [
    { name: 'Delhi', slug: 'delhi', url: '/delhi' },
    { name: 'Jaipur', slug: 'jaipur', url: '/jaipur' },
    { name: 'Agra', slug: 'agra', url: '/agra' },
    { name: 'Chandigarh', slug: 'chandigarh', url: '/chandigarh' },
    { name: 'Shimla', slug: 'shimla', url: '/shimla' },
    { name: 'Manali', slug: 'manali', url: '/manali' },
    { name: 'Amritsar', slug: 'amritsar', url: '/amritsar' },
    { name: 'Haridwar', slug: 'haridwar', url: '/haridwar' },
    { name: 'Rishikesh', slug: 'rishikesh', url: '/rishikesh' },
    { name: 'Dehradun', slug: 'dehradun', url: '/dehradun' },
    { name: 'Udaipur', slug: 'udaipur', url: '/udaipur' },
    { name: 'Jodhpur', slug: 'jodhpur', url: '/jodhpur' },
    { name: 'Varanasi', slug: 'varanasi', url: '/varanasi' },
    { name: 'Lucknow', slug: 'lucknow', url: '/lucknow' },
    { name: 'Ahmedabad', slug: 'ahmedabad', url: '/ahmedabad' },
    { name: 'Noida', slug: 'noida', url: '/noida' },
    { name: 'Ghaziabad', slug: 'ghaziabad', url: '/ghaziabad' },
  ];
}

/**
 * Get popular tours for footer/navigation
 * @param {number} limit - Max tours
 */
function getPopularTours__raw(limit = 8) {
  const allTours = getAllTours();

  // Week 54: this sorted by `reviews.totalReviews` descending, so the tours
  // that got internal links from across the site were chosen by an invented
  // number - 91 distinct fabricated counts, now removed from sightseeingData.js.
  //
  // Authoring order replaces it. It is a human decision by whoever maintains
  // the data file, stable across builds, and it does not claim to measure
  // popularity. If real booking volume becomes available, sort by that.
  return allTours
    .slice(0, limit)
    .map(tour => ({
      name: tour.name,
      slug: tour.slug,
      url: `/sightseeing/${tour.slug}`,
      price: tour.price?.sedan,
      duration: tour.duration,
      city: getCityFromTourSlug(tour.slug),
    }));
}

/**
 * Get city from tour slug (helper)
 */
function getCityFromTourSlug(slug) {
  const cities = getCitiesWithTours();
  for (const city of cities) {
    const tours = getToursByCity(city);
    if (tours.some(t => t.slug === slug)) {
      return city.charAt(0).toUpperCase() + city.slice(1);
    }
  }
  return '';
}

/**
 * Auto-link city names in content
 * @param {string} content - HTML content
 * @param {string[]} excludeCities - Cities to exclude from linking
 */
function autoLinkCities__raw(content, excludeCities = []) {
  const cities = getPopularCities();
  let linkedContent = content;

  cities.forEach(city => {
    if (excludeCities.includes(city.name.toLowerCase())) return;

    // Create regex to match city name (case insensitive, word boundary)
    const regex = new RegExp(`\\b(${city.name})\\b(?![^<]*>)`, 'gi');

    // Replace first occurrence with link
    let replaced = false;
    linkedContent = linkedContent.replace(regex, (match) => {
      if (replaced) return match;
      replaced = true;
      return `<a href="${city.url}" class="text-amber-600 hover:text-amber-700 font-medium">${match}</a>`;
    });
  });

  return linkedContent;
}

// ==================== CONTENT PAGE LINKING ====================

/**
 * Get related content/guide pages for a city
 * Used to show new content pages on existing city/sightseeing pages
 */
function getRelatedContent__raw(city) {
  if (!city) return getGeneralContent();

  const cityKey = city.toLowerCase().replace(/\s+/g, '-');

  const cityContent = {
    agra: [
      { title: 'Agra Day Trip from Delhi', url: '/agra-day-trip-from-delhi', description: 'Budget-friendly day trip guide to Agra from Delhi' },
      { title: 'Agra Food Tour', url: '/agra-food-tour', description: 'Best street food and restaurants in Agra' },
      { title: 'Agra Shopping Guide', url: '/agra-shopping-guide', description: 'Marble crafts, leather goods and local markets' },
      { title: 'Agra Travel Guide', url: '/agra-travel-guide', description: 'Complete travel guide for visiting Agra' },
      { title: 'Beyond the Taj Mahal', url: '/agra-beyond-taj-mahal', description: 'Discover Agra beyond its most famous monument' },
      { title: 'Same Day Agra Tour from Delhi', url: '/same-day-agra-tour-from-delhi', description: 'See the best of Agra in a single day' },
      { title: 'Taj Mahal Tour from Delhi', url: '/taj-mahal-tour-from-delhi', description: 'Guided Taj Mahal tour with private car' },
      { title: 'Private Taj Mahal Tour', url: '/taj-mahal-private-tour-from-delhi', description: 'Premium private tour with dedicated guide' },
      { title: 'Moonlight Taj Mahal Tour', url: '/moonlight-taj-mahal-tour', description: 'Experience the Taj under moonlight' },
      { title: 'Sunrise Taj Mahal Tour', url: '/sunrise-taj-mahal-tour-from-delhi', description: 'Watch sunrise at the Taj Mahal' },
      { title: 'Same Day Taj Mahal Tour', url: '/same-day-taj-mahal-tour', description: 'Quick same-day Taj Mahal visit' },
      { title: 'Delhi Airport to Agra Taxi', url: '/delhi-airport-to-agra-taxi', description: 'Direct airport transfer to Agra' },
    ],
    delhi: [
      { title: 'Weekend Getaways from Delhi', url: '/weekend-getaways-from-delhi-by-car', description: 'Top road trips and escapes from Delhi' },
      { title: 'Golden Triangle with Driver', url: '/golden-triangle-english-speaking-driver', description: 'Delhi-Agra-Jaipur with English-speaking driver' },
      { title: 'Delhi Airport to Agra Taxi', url: '/delhi-airport-to-agra-taxi', description: 'Airport transfer to Agra from Delhi' },
      { title: 'Taj Mahal Tour from Delhi', url: '/taj-mahal-tour-from-delhi', description: 'Day trip to Taj Mahal from Delhi' },
      { title: 'Private Taj Mahal Tour', url: '/taj-mahal-private-tour-from-delhi', description: 'Premium private Taj Mahal tour' },
      { title: 'Sunrise Taj Mahal Tour', url: '/sunrise-taj-mahal-tour-from-delhi', description: 'Early morning Taj Mahal experience' },
      { title: 'Same Day Agra Tour', url: '/same-day-agra-tour-from-delhi', description: 'Agra sightseeing in a day from Delhi' },
      { title: 'Agra Day Trip from Delhi', url: '/agra-day-trip-from-delhi', description: 'Budget day trip guide to Agra' },
      { title: '10-Day North India Road Trip', url: '/10-day-north-india-road-trip', description: 'Epic road trip covering North India' },
      { title: 'Kashmir Road Trip', url: '/kashmir-road-trip-from-delhi', description: 'Scenic drive from Delhi to Kashmir' },
      { title: 'Spiti Valley Road Trip', url: '/spiti-valley-road-trip-from-delhi', description: 'High-altitude adventure to Spiti Valley' },
      { title: 'Ayodhya Tour from Delhi', url: '/ayodhya-ram-mandir-tour-from-delhi', description: 'Visit Ram Mandir from Delhi' },
    ],
    jaipur: [
      { title: 'Weekend Getaways from Jaipur', url: '/weekend-getaways-from-jaipur-by-car', description: 'Best road trips from the Pink City' },
      { title: '5-Day Rajasthan Road Trip', url: '/5-day-rajasthan-road-trip-jaipur-udaipur-jodhpur', description: 'Jaipur-Udaipur-Jodhpur circuit' },
      { title: 'Rajasthan Desert Circuit', url: '/rajasthan-desert-circuit-tour', description: 'Explore the Thar Desert by car' },
      { title: 'Golden Triangle Tour', url: '/golden-triangle-english-speaking-driver', description: 'Delhi-Agra-Jaipur classic route' },
      { title: '10-Day North India Road Trip', url: '/10-day-north-india-road-trip', description: 'Epic road trip covering Rajasthan & more' },
    ],
    chandigarh: [
      { title: 'Weekend Getaways from Chandigarh', url: '/weekend-getaways-from-chandigarh-by-car', description: 'Hill stations and escapes from Chandigarh' },
      { title: '7-Day Himachal Tour', url: '/7-day-himachal-tour-by-car', description: 'Complete Himachal Pradesh road trip' },
    ],
    shimla: [
      { title: '7-Day Himachal Tour', url: '/7-day-himachal-tour-by-car', description: 'Shimla-Manali road trip itinerary' },
      { title: 'Weekend Getaways from Chandigarh', url: '/weekend-getaways-from-chandigarh-by-car', description: 'Quick escapes including Shimla' },
    ],
    manali: [
      { title: '7-Day Himachal Tour', url: '/7-day-himachal-tour-by-car', description: 'Complete Himachal road trip via Manali' },
      { title: 'Spiti Valley Road Trip', url: '/spiti-valley-road-trip-from-delhi', description: 'Manali to Spiti high-altitude adventure' },
      { title: 'Weekend Getaways from Chandigarh', url: '/weekend-getaways-from-chandigarh-by-car', description: 'Chandigarh to Manali weekend trip' },
    ],
    udaipur: [
      { title: '5-Day Rajasthan Road Trip', url: '/5-day-rajasthan-road-trip-jaipur-udaipur-jodhpur', description: 'Udaipur in the Rajasthan circuit' },
      { title: '10-Day North India Road Trip', url: '/10-day-north-india-road-trip', description: 'Visit Udaipur on a grand road trip' },
      { title: 'Rajasthan Desert Circuit', url: '/rajasthan-desert-circuit-tour', description: 'Desert tour including Udaipur' },
    ],
    jodhpur: [
      { title: '5-Day Rajasthan Road Trip', url: '/5-day-rajasthan-road-trip-jaipur-udaipur-jodhpur', description: 'Jodhpur in the Rajasthan circuit' },
      { title: '10-Day North India Road Trip', url: '/10-day-north-india-road-trip', description: 'Visit the Blue City on a grand road trip' },
      { title: 'Rajasthan Desert Circuit', url: '/rajasthan-desert-circuit-tour', description: 'Desert tour including Jodhpur' },
    ],
    haridwar: [
      { title: 'Kanwar Yatra Cab Service', url: '/kanwar-yatra-cab-haridwar', description: 'Reliable transport for Kanwar Yatra' },
      { title: 'Uttarakhand Spiritual Circuit', url: '/uttarakhand-spiritual-circuit-tour', description: 'Char Dham and spiritual destinations' },
    ],
    rishikesh: [
      { title: 'Uttarakhand Spiritual Circuit', url: '/uttarakhand-spiritual-circuit-tour', description: 'Spiritual tour through Uttarakhand' },
      { title: 'Kanwar Yatra Cab Service', url: '/kanwar-yatra-cab-haridwar', description: 'Transport for Kanwar Yatra pilgrimage' },
    ],
    lucknow: [
      { title: 'Ayodhya Tour from Lucknow', url: '/ayodhya-ram-mandir-tour-from-lucknow', description: 'Short trip to Ram Mandir from Lucknow' },
    ],
    varanasi: [
      { title: 'Prayagraj Sangam Tour', url: '/prayagraj-sangam-tour', description: 'Visit the sacred Triveni Sangam' },
      { title: 'Uttarakhand Spiritual Circuit', url: '/uttarakhand-spiritual-circuit-tour', description: 'Extended spiritual tour from Varanasi' },
    ],
    ayodhya: [
      { title: 'Ayodhya Tour from Delhi', url: '/ayodhya-ram-mandir-tour-from-delhi', description: 'Ram Mandir darshan from Delhi' },
      { title: 'Ayodhya Tour from Agra', url: '/ayodhya-ram-mandir-tour-from-agra', description: 'Ram Mandir darshan from Agra' },
      { title: 'Ayodhya Tour from Lucknow', url: '/ayodhya-ram-mandir-tour-from-lucknow', description: 'Nearest city tour to Ram Mandir' },
    ],
    dehradun: [
      { title: 'Uttarakhand Spiritual Circuit', url: '/uttarakhand-spiritual-circuit-tour', description: 'Char Dham and temples circuit' },
      { title: '7-Day Himachal Tour', url: '/7-day-himachal-tour-by-car', description: 'Himachal road trip from Dehradun' },
    ],
    amritsar: [
      { title: 'Weekend Getaways from Chandigarh', url: '/weekend-getaways-from-chandigarh-by-car', description: 'Amritsar as a weekend getaway' },
    ],
  };

  return cityContent[cityKey] || getGeneralContent();
}

/**
 * Get general content pages (not city-specific)
 */
function getGeneralContent__raw() {
  return [
    { title: 'India Road Trip Guide', url: '/india-road-trip-guide-for-tourists', description: 'Everything you need to know about road trips in India' },
    { title: 'Safe Travel in India', url: '/safe-travel-india-for-tourists', description: 'Safety tips and advice for tourists' },
    { title: 'Hire a Private Driver', url: '/private-driver-hire-india', description: 'Professional driver services across India' },
    { title: '10-Day North India Road Trip', url: '/10-day-north-india-road-trip', description: 'Epic multi-city road trip itinerary' },
    { title: 'Golden Triangle Tour', url: '/golden-triangle-english-speaking-driver', description: 'Delhi-Agra-Jaipur classic route' },
  ];
}

/**
 * Get cab service category pages
 */
function getServicePages__raw() {
  return [
    { title: 'One Way Cab', url: '/one-way-cab', description: 'Affordable one-way taxi between cities' },
    { title: 'Round Trip Cab', url: '/round-trip-cab', description: 'Book return journey cabs at best rates' },
    { title: 'Outstation Cabs', url: '/outstation-cabs', description: 'Intercity travel with professional drivers' },
    { title: 'Local Taxi', url: '/local-taxi', description: 'Hourly rental for local city travel' },
  ];
}

/**
 * Get wedding service pages
 */
function getWeddingPages__raw() {
  return [
    { title: 'Baraat Tempo Traveller', url: '/wedding/baraat-tempo-traveller', description: 'DJ-equipped vehicles for baraat procession' },
    { title: 'Car Decoration Packages', url: '/wedding/car-decoration-packages', description: 'Beautiful flower and ribbon car decorations' },
    { title: 'Wedding Car Collection', url: '/wedding/cars', description: 'Luxury cars for your special day' },
    { title: 'Doli Car Rental', url: '/wedding/doli-car-rental', description: 'Elegant bridal car service' },
  ];
}

/**
 * Get highest-value money page links for a city
 * Used to strengthen internal linking TO money pages from blogs/content
 * @param {string} city - City name
 * @param {number} limit - Max links to return
 * @returns {Array} Array of {text, url, type, priority} objects
 */
function getMoneyPageLinks__raw(city, limit = 8) {
  if (!city) return getDefaultMoneyPages();

  const citySlug = city.toLowerCase().replace(/\s+/g, '-');
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  const links = [
    // City hub page (highest priority — always exists)
    { text: `${cityName} Taxi Service`, url: `/${citySlug}`, type: 'city', priority: 1 },
  ];

  // Only add pages that ACTUALLY exist for this city
  if (AIRPORT_CITIES.includes(citySlug)) {
    links.push({ text: `${cityName} Airport Taxi`, url: `/airport-service/${citySlug}`, type: 'airport', priority: 2 });
  }
  if (SIGHTSEEING_CITIES.includes(citySlug)) {
    links.push({ text: `${cityName} Sightseeing Tours`, url: `/sightseeing/${citySlug}`, type: 'sightseeing', priority: 2 });
  }
  if (WEDDING_CITIES.includes(citySlug)) {
    links.push({ text: `${cityName} Wedding Car`, url: `/wedding/${citySlug}`, type: 'wedding', priority: 3 });
  }
  if (CORPORATE_CITIES.includes(citySlug)) {
    links.push({ text: `${cityName} Corporate Cab`, url: `/corporate-transportation-service/${citySlug}`, type: 'corporate', priority: 3 });
  }

  // Add popular route pages from this city
  const popularRoutes = getRelatedRoutes(cityName, '', 4);
  popularRoutes.forEach((route, i) => {
    links.push({
      text: `${route.origin} to ${route.destination} Cab`,
      url: route.url,
      type: 'route',
      priority: 3 + i
    });
  });

  return links
    .sort((a, b) => a.priority - b.priority)
    .slice(0, limit);
}

/**
 * Get Tours-With-Guide links for a given city, so blogs and city hubs auto-link
 * into the new section without manual <a> tags.
 *
 * @param {string} cityName - 'Agra' | 'Delhi' | 'Jaipur' | 'Golden Triangle'
 * @param {number} limit
 * @returns {Array<{text, url, vehicle, fare}>}
 */
function getToursWithGuideForCity__raw(cityName, limit = 6) {
  if (!cityName) return [];
  const cityKey = cityName.toLowerCase().replace(/[^a-z]/g, '');
  // Static map matching keys used in toursWithGuideData
  const cityKeyMap = {
    agra: 'agra',
    delhi: 'delhi',
    jaipur: 'jaipur',
    fatehpursikri: 'agra',
    goldentriangle: 'goldentriangle',
    delhitoagra: 'delhi',
    delhiagra: 'delhi',
  };
  const targetKey = cityKeyMap[cityKey] || cityKey;

  // Lazy import — module is heavy; only load when needed
  let toursModule;
  try {
    toursModule = require('@/utilis/toursWithGuideData');
  } catch {
    return [];
  }
  const all = toursModule.getToursByCity ? toursModule.getToursByCity(targetKey) : [];
  return all.slice(0, limit).map(t => ({
    text: t.headline,
    url: `/tours-with-guide/${t.slug}`,
    vehicle: t.vehicle,
    fare: t.bundledFare,
    duration: t.duration,
    image: t.heroImage,
  }));
}

function getDefaultMoneyPages() {
  return [
    { text: 'Delhi Taxi Service', url: '/delhi', type: 'city', priority: 1 },
    { text: 'Delhi to Agra Cab', url: '/delhi-to-agra', type: 'route', priority: 2 },
    { text: 'Delhi to Jaipur Cab', url: '/delhi-to-jaipur', type: 'route', priority: 2 },
    { text: 'Delhi Airport Taxi', url: '/airport-service/delhi', type: 'airport', priority: 3 },
    { text: 'Agra Sightseeing Tours', url: '/sightseeing/agra', type: 'sightseeing', priority: 3 },
    { text: 'Jaipur Taxi Service', url: '/jaipur', type: 'city', priority: 4 },
    { text: 'Agra Taxi Service', url: '/agra', type: 'city', priority: 4 },
    { text: 'Outstation Cabs', url: '/outstation-cabs', type: 'service', priority: 5 },
  ];
}

// Export default object
export default {
  getAllCities,
  getCityInfo,
  getCityTours,
  getRelatedLinks,
  attractionTypes,
  getAttractionTypeInfo,
  buildBlogBreadcrumb,
  getSEOLinks,
  searchRelatedTours,
  // New exports for enhanced internal linking
  getRelatedRoutes,
  getRelatedToursByCity,
  getNearbyDestinations,
  getServiceCrossLinks,
  getPopularRoutes,
  getPopularCities,
  getPopularTours,
  autoLinkCities,
  // Content page linking
  getRelatedContent,
  getGeneralContent,
  getServicePages,
  getWeddingPages,
  // Money page linking
  getMoneyPageLinks,
  // Tours-with-guide linking
  getToursWithGuideForCity,
};


// ---------------------------------------------------------------------------
// Week 47: every list this module returns is filtered against the build
// manifest (src/generated/known-routes.json) so no internal link points at a
// page that was never built. See src/lib/seo/route-exists.js for why.
// ---------------------------------------------------------------------------
export const getAllCities = (...a) => deepFilterLinks(getAllCities__raw(...a));
export const getCityInfo = (...a) => deepFilterLinks(getCityInfo__raw(...a));
export const getCityTours = (...a) => deepFilterLinks(getCityTours__raw(...a));
export const getRelatedLinks = (...a) => deepFilterLinks(getRelatedLinks__raw(...a));
export const getAttractionTypeInfo = (...a) => deepFilterLinks(getAttractionTypeInfo__raw(...a));
export const buildBlogBreadcrumb = (...a) => deepFilterLinks(buildBlogBreadcrumb__raw(...a));
export const getSEOLinks = (...a) => deepFilterLinks(getSEOLinks__raw(...a));
export const searchRelatedTours = (...a) => deepFilterLinks(searchRelatedTours__raw(...a));
export const getRelatedRoutes = (...a) => deepFilterLinks(getRelatedRoutes__raw(...a));
export const getRelatedToursByCity = (...a) => deepFilterLinks(getRelatedToursByCity__raw(...a));
export const getNearbyDestinations = (...a) => deepFilterLinks(getNearbyDestinations__raw(...a));
export const getServiceCrossLinks = (...a) => deepFilterLinks(getServiceCrossLinks__raw(...a));
export const getPopularRoutes = (...a) => deepFilterLinks(getPopularRoutes__raw(...a));
export const getPopularCities = (...a) => deepFilterLinks(getPopularCities__raw(...a));
export const getPopularTours = (...a) => deepFilterLinks(getPopularTours__raw(...a));
export const autoLinkCities = (...a) => deepFilterLinks(autoLinkCities__raw(...a));
export const getRelatedContent = (...a) => deepFilterLinks(getRelatedContent__raw(...a));
export const getGeneralContent = (...a) => deepFilterLinks(getGeneralContent__raw(...a));
export const getServicePages = (...a) => deepFilterLinks(getServicePages__raw(...a));
export const getWeddingPages = (...a) => deepFilterLinks(getWeddingPages__raw(...a));
export const getMoneyPageLinks = (...a) => deepFilterLinks(getMoneyPageLinks__raw(...a));
export const getToursWithGuideForCity = (...a) => deepFilterLinks(getToursWithGuideForCity__raw(...a));
