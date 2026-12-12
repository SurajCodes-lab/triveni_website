import { PER_KM } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { busFleet } from './busFleet';

// Rates, from 12 December 2026 (client: "align everything to the rate card").
// Cars read pricing.js, tempos the group card, buses the lower bound of the bus
// card's band; until then this file typed its own figures (sedan 12 against the
// card's 11, 12-seater tempo 20 against 25, 20-seater 26 against 32, buses two
// rupees above the card). The Fortuner and XUV700 have no card figure and keep
// theirs; so do the "local" per-km figures and the per-day driver allowance in
// calculatePrice(), which are reported for the client rather than changed.
const busRateFrom = (seats) => {
  const row = busFleet.find((b) => parseInt(b.seaterType, 10) === seats);
  const m = row && /₹\s*(\d+)/.exec(row.ratePerKm);
  if (!m) throw new Error(`no bus card row for ${seats} seats`);
  return Number(m[1]);
};

// ============================================================================
// CHARDHAM YATRA DATA - Master Data File for 35 Dynamic Pages
// ============================================================================
// Covers: Sedan, SUV (Innova/Fortuner), Ertiga, Bus + Individual Dhams + Packages
// URL Pattern: /chardham-yatra/[slug]
// ============================================================================

// ---------------------------------------------------------------------------
// 1. VEHICLE CONFIGURATIONS
// ---------------------------------------------------------------------------
const vehicles = {
  sedan: {
    name: 'Swift Dzire',
    type: 'sedan',
    category: 'Sedan',
    seats: 4,
    luggage: '2 Large + 1 Small',
    perKm: PER_KM.sedan,
    localPerKm: 14,
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    ac: true,
    image: '/images/car/swift_dzire.jpg',
    sideImage: '/images/car/swift_dzire.jpg',
    interiorImage: '/images/car/swift_dzire.jpg',
    backImage: '/images/car/swift_dzire.jpg',
    features: ['AC', 'Music System', 'USB Charging', 'Fuel Efficient', 'Comfortable Seats', 'Power Windows'],
    bestFor: 'Couple or Solo Pilgrim',
    tagline: 'Budget-Friendly Pilgrimage',
    description: 'The Swift Dzire offers the most economical way to complete your Char Dham Yatra. With excellent fuel efficiency (22-28 km/l) and comfortable seating for up to 4 passengers, it is the top choice for couples and solo pilgrims seeking a budget-friendly spiritual journey.',
  },
  ertiga: {
    name: 'Maruti Ertiga',
    type: 'ertiga',
    category: 'MPV',
    seats: 6,
    luggage: '2 Large + 2 Small',
    perKm: PER_KM.ertiga,
    localPerKm: 17,
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    ac: true,
    image: '/images/car/ertiga.jpg',
    sideImage: '/images/car/ertiga.jpg',
    interiorImage: '/images/car/ertiga.jpg',
    backImage: '/images/car/ertiga.jpg',
    features: ['AC', 'Music System', 'USB Charging', 'Compact Size', 'Fuel Efficient', 'Power Steering', '3-Row Seating'],
    bestFor: 'Small Family (4-6 Members)',
    tagline: 'Perfect Family Yatra Companion',
    description: 'The Maruti Ertiga is the ideal choice for families of 4-6 members planning Char Dham Yatra. Its compact yet spacious 3-row seating, excellent fuel efficiency, and smooth ride make it the most popular family vehicle for Uttarakhand mountain roads.',
  },
  innova: {
    name: 'Toyota Innova Crysta',
    type: 'innova',
    category: 'Premium SUV',
    seats: 7,
    luggage: '3 Large + 2 Small',
    perKm: PER_KM.innova,
    localPerKm: 20,
    fuelType: 'Diesel',
    transmission: 'Manual/Automatic',
    ac: true,
    image: '/images/car/innova_crysta.jpg',
    sideImage: '/images/car/innova_crysta.jpg',
    interiorImage: '/images/car/innova_crysta.jpg',
    backImage: '/images/car/innova_crysta.jpg',
    features: ['AC', 'Music System', 'USB Charging', 'Spacious Boot', 'Reclining Seats', 'Power Windows', 'Hill Assist'],
    bestFor: 'Family of 5-7 Members',
    tagline: 'India\'s Most Trusted Yatra Vehicle',
    description: 'The Toyota Innova Crysta is India\'s undisputed king of pilgrimage travel. Its powerful diesel engine conquers Himalayan roads effortlessly, while the spacious cabin with reclining seats ensures your family arrives at each Dham refreshed and comfortable.',
  },
  fortuner: {
    name: 'Toyota Fortuner',
    type: 'fortuner',
    category: 'Premium SUV',
    seats: 7,
    luggage: '4 Large + 2 Small',
    perKm: 25,
    localPerKm: 28,
    fuelType: 'Diesel',
    transmission: 'Manual/Automatic',
    ac: true,
    image: '/images/car/premium_suv.jpg',
    sideImage: '/images/car/premium_suv.jpg',
    interiorImage: '/images/car/premium_suv.jpg',
    backImage: '/images/car/premium_suv.jpg',
    features: ['AC', '4x4 Available', 'Leather Seats', 'Cruise Control', 'Power Boot', 'Sunroof', 'ADAS Safety', 'Hill Descent Control'],
    bestFor: 'VIP / Premium Travellers',
    tagline: 'Luxury Pilgrimage Experience',
    description: 'The Toyota Fortuner elevates your Char Dham Yatra to a premium experience. With 4x4 capability for treacherous mountain roads, leather seats, sunroof, and advanced safety features, it is the vehicle of choice for those who seek comfort without compromise on their spiritual journey.',
  },
  suv: {
    name: 'SUV (Innova/Fortuner/XUV700)',
    type: 'suv',
    category: 'SUV',
    seats: 7,
    luggage: '3-4 Large + 2 Small',
    perKm: PER_KM.innova,
    localPerKm: 20,
    fuelType: 'Diesel',
    transmission: 'Manual/Automatic',
    ac: true,
    image: '/images/car/premium_suv.jpg',
    sideImage: '/images/car/premium_suv.jpg',
    interiorImage: '/images/car/premium_suv.jpg',
    backImage: '/images/car/premium_suv.jpg',
    features: ['AC', 'Hill Assist', 'Spacious Boot', 'Reclining Seats', 'USB Charging', 'Music System', 'Power Windows'],
    bestFor: 'Family & Group Travel',
    tagline: 'Conquer Mountains in Comfort',
    description: 'Our SUV fleet — including Innova Crysta, Fortuner, and XUV700 — offers the perfect combination of power, space, and comfort for Char Dham Yatra. These vehicles are specifically chosen for their ability to handle Himalayan terrain while keeping passengers comfortable.',
  },
  bus22: {
    name: '22-Seater Mini Bus',
    type: 'bus',
    category: 'Mini Bus',
    seats: 22,
    luggage: '22+ Bags',
    perKm: busRateFrom(22),
    localPerKm: 35,
    fuelType: 'Diesel',
    transmission: 'Manual',
    ac: true,
    image: '/images/bus/22_SEATER_BUS.jpg',
    sideImage: '/images/bus/25_SEATER_BUS.jpg',
    interiorImage: '/images/bus/22_SEATER_BUS.jpg',
    backImage: '/images/bus/27_SEATER_BUS.jpg',
    features: ['AC', 'Pushback Seats', 'Music System', 'PA System', 'Curtains', 'Luggage Hold', 'First Aid Kit'],
    bestFor: 'Medium Groups (15-22 People)',
    tagline: 'Group Pilgrimage Made Easy',
    description: 'Our 22-Seater Mini Bus is the most popular choice for group Char Dham Yatra. Perfect for extended families, community groups, and office pilgrimages, it offers comfortable pushback seats, AC, and ample luggage space for long mountain journeys.',
  },
  bus35: {
    name: '35-Seater Luxury Coach',
    type: 'bus',
    category: 'Luxury Coach',
    seats: 35,
    luggage: '35+ Bags',
    perKm: busRateFrom(35),
    localPerKm: 40,
    fuelType: 'Diesel',
    transmission: 'Manual',
    ac: true,
    image: '/images/bus/35_SEATER_BUS.jpg',
    sideImage: '/images/bus/41_SEATER_BUS.jpg',
    interiorImage: '/images/bus/35_SEATER_BUS.jpg',
    backImage: '/images/bus/45_SEATER_BUS.jpg',
    features: ['AC', 'Luxury Recliners', 'Music System', 'PA System', 'Curtains', 'Under-floor Luggage', 'First Aid Kit', 'Wi-Fi Optional'],
    bestFor: 'Large Groups (25-35 People)',
    tagline: 'Premium Group Pilgrimage',
    description: 'The 35-Seater Luxury Coach offers premium group pilgrimage travel with comfortable recliner seats, powerful AC, and massive under-floor luggage hold. Ideal for large families, temple trusts, corporate groups, and community yatras.',
  },
  bus45: {
    name: '45-Seater Volvo Coach',
    type: 'bus',
    category: 'Volvo Coach',
    seats: 45,
    luggage: '45+ Bags',
    perKm: busRateFrom(45),
    localPerKm: 50,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    ac: true,
    image: '/images/bus/45_SEATER_BUS.jpg',
    sideImage: '/images/bus/49_SEATER_BUS.jpg',
    interiorImage: '/images/bus/45_SEATER_BUS.jpg',
    backImage: '/images/bus/56_SEATER_BUS.jpg',
    features: ['AC', 'Volvo Recliner Seats', 'LED TV', 'PA System', 'Washroom', 'Wi-Fi', 'Charging Points', 'Curtains', 'Reading Lights'],
    bestFor: 'Large Groups (35-45 People)',
    tagline: 'Volvo Luxury Group Yatra',
    description: 'The 45-Seater Volvo Coach is the ultimate luxury for large group Char Dham Yatra. Featuring Volvo recliner seats, onboard washroom, Wi-Fi, LED entertainment, and climate control — it turns the long Himalayan journey into a comfortable experience.',
  },
};

// All bus options for comparison
const allBusOptions = [
  { name: '22-Seater Mini Bus', seats: 22, perKm: busRateFrom(22), minCharge: '₹6,000/day', image: '/images/bus/22_SEATER_BUS.jpg' },
  { name: '25-Seater Mini Bus', seats: 25, perKm: busRateFrom(25), minCharge: '₹6,500/day', image: '/images/bus/25_SEATER_BUS.jpg' },
  { name: '27-Seater Coach', seats: 27, perKm: busRateFrom(27), minCharge: '₹6,800/day', image: '/images/bus/27_SEATER_BUS.jpg' },
  { name: '35-Seater Luxury', seats: 35, perKm: busRateFrom(35), minCharge: '₹7,500/day', image: '/images/bus/35_SEATER_BUS.jpg' },
  { name: '41-Seater Coach', seats: 41, perKm: busRateFrom(41), minCharge: '₹8,000/day', image: '/images/bus/41_SEATER_BUS.jpg' },
  { name: '45-Seater Volvo', seats: 45, perKm: busRateFrom(45), minCharge: '₹9,000/day', image: '/images/bus/45_SEATER_BUS.jpg' },
  { name: '49-Seater Volvo', seats: 49, perKm: busRateFrom(49), minCharge: '₹9,500/day', image: '/images/bus/49_SEATER_BUS.jpg' },
  { name: '56-Seater Luxury', seats: 56, perKm: busRateFrom(56), minCharge: '₹10,000/day', image: '/images/bus/56_SEATER_BUS.jpg' },
];

// All car options for comparison
const allCarOptions = [
  { name: 'Swift Dzire (Sedan)', seats: 4, perKm: PER_KM.sedan, type: 'sedan', image: '/images/car/swift_dzire.jpg' },
  { name: 'Maruti Ertiga', seats: 6, perKm: PER_KM.ertiga, type: 'ertiga', image: '/images/car/ertiga.jpg' },
  { name: 'Innova Crysta', seats: 7, perKm: PER_KM.innova, type: 'innova', image: '/images/car/innova_crysta.jpg' },
  { name: 'Toyota Fortuner', seats: 7, perKm: 25, type: 'fortuner', image: '/images/car/premium_suv.jpg' },
  { name: 'Mahindra XUV700', seats: 7, perKm: 22, type: 'suv', image: '/images/car/premium_suv.jpg' },
];

// Tempo options for cross-linking
const tempoOptions = [
  { name: '12-Seater Tempo', seats: 12, perKm: rateFrom('deluxe', 12), image: '/images/tempo/12_seater.jpg' },
  { name: '16-Seater Tempo', seats: 16, perKm: rateFrom('deluxe', 16), image: '/images/tempo/16_seater.jpg' },
  { name: '17-Seater Tempo', seats: 17, perKm: rateFrom('deluxe', 17), image: '/images/tempo/17_seater.jpg' },
  { name: '20-Seater Tempo', seats: 20, perKm: rateFrom('deluxe', 20), image: '/images/tempo/20_seater.jpg' },
  { name: '26-Seater Maharaja', seats: 26, perKm: rateFrom('deluxe', 26), image: '/images/tempo/26_seater.jpg' },
];

// ---------------------------------------------------------------------------
// 2. ORIGIN CONFIGURATIONS
// ---------------------------------------------------------------------------
const origins = {
  delhi: {
    name: 'Delhi',
    distances: {
      chardham: { km: 1600, totalKm: 3200, days: '11N/12D' },
      kedarnath: { km: 460, totalKm: 920, days: '5N/6D' },
      badrinath: { km: 530, totalKm: 1060, days: '5N/6D' },
      doDham: { km: 530, totalKm: 1400, days: '7N/8D' },
    },
    heroImage: '/images/chardham/chardham-yatra-delhi-hero.webp',
    galleryImages: [
      '/images/sightseeing/Haridwar/Ganga_Aarti.jpg',
      '/images/sightseeing/Rishikesh/Laxman_Jhula.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
    ],
    description: 'Starting from Delhi, the national capital, your Char Dham Yatra passes through the scenic corridors of Uttarakhand via Haridwar and Rishikesh before ascending into the Himalayan heights.',
    highlights: ['Haridwar Ganga Aarti', 'Rishikesh Laxman Jhula', 'Devprayag Sangam', 'Himalayan Valleys'],
  },
  haridwar: {
    name: 'Haridwar',
    distances: {
      chardham: { km: 1350, totalKm: 2700, days: '9N/10D' },
      kedarnath: { km: 250, totalKm: 500, days: '3N/4D' },
      badrinath: { km: 320, totalKm: 640, days: '3N/4D' },
      doDham: { km: 320, totalKm: 1100, days: '5N/6D' },
    },
    heroImage: '/images/chardham/chardham-haridwar-hero.webp',
    galleryImages: [
      '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg',
      '/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg',
      '/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
    ],
    description: 'Haridwar, the Gateway to Gods, is the most popular starting point for Char Dham Yatra. Begin your sacred journey from the banks of the holy Ganga with minimal travel time to all four Dhams.',
    highlights: ['Har Ki Pauri Aarti', 'Mansa Devi Temple', 'Shortest Route to Kedarnath', 'Gateway to Uttarakhand'],
  },
  dehradun: {
    name: 'Dehradun',
    distances: {
      chardham: { km: 1400, totalKm: 2800, days: '10N/11D' },
      kedarnath: { km: 270, totalKm: 540, days: '4N/5D' },
      badrinath: { km: 340, totalKm: 680, days: '4N/5D' },
      doDham: { km: 340, totalKm: 1200, days: '6N/7D' },
    },
    heroImage: '/images/chardham/chardham-dehradun-hero.webp',
    galleryImages: [
      '/images/sightseeing/Rishikesh/River_Rafting.jpg',
      '/images/sightseeing/Rishikesh/Triveni_Ghat.jpg',
      '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
    ],
    description: 'Dehradun, the capital of Uttarakhand, offers an excellent starting point for Char Dham Yatra. With the Jolly Grant Airport and well-connected railways, pilgrims from across India can begin their sacred journey from this picturesque valley city.',
    highlights: ['Jolly Grant Airport Access', 'Mussoorie Nearby', 'Valley Views', 'Well-Connected Transport Hub'],
  },
  rishikesh: {
    name: 'Rishikesh',
    distances: {
      chardham: { km: 1300, totalKm: 2600, days: '9N/10D' },
      kedarnath: { km: 228, totalKm: 456, days: '3N/4D' },
      badrinath: { km: 298, totalKm: 596, days: '3N/4D' },
      doDham: { km: 298, totalKm: 1050, days: '5N/6D' },
    },
    heroImage: '/images/chardham/chardham-rishikesh-hero.webp',
    galleryImages: [
      '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
      '/images/sightseeing/Rishikesh/Ram_Jhula.jpg',
      '/images/sightseeing/Rishikesh/Beatles_Ashram.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
    ],
    description: 'Rishikesh, the Yoga Capital of the World, is the spiritual launchpad for Char Dham Yatra. Situated at the confluence of the Ganga, this holy city offers the shortest route to the sacred four Dhams of Uttarakhand.',
    highlights: ['Yoga Capital of World', 'Laxman Jhula & Ram Jhula', 'Shortest to All Dhams', 'Spiritual Atmosphere'],
  },

  // Week 61, phase 2: ten more origins. The circuit figures are the gateway record
  // (Haridwar; Rishikesh for Amritsar) plus the recorded approach both ways.
  agra: {
    name: 'Agra',
    distances: {
      chardham: { km: 1630, totalKm: 3260, days: '11N/12D' },
      kedarnath: { km: 530, totalKm: 1060, days: '5N/6D' },
      badrinath: { km: 600, totalKm: 1200, days: '5N/6D' },
      doDham: { km: 600, totalKm: 1660, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Ganga_Aarti.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Rishikesh/Laxman_Jhula.jpg',
    ],
    description: 'Pilgrims from Agra reach the circuit by the Yamuna Expressway and Delhi\'s eastern bypass, so the car never enters the capital. The first day ends at Haridwar with the evening aarti at Har Ki Pauri, and the climb into Garhwal begins the next morning.',
    highlights: ['Har Ki Pauri aarti on the first evening', 'The Yamuna and Eastern Peripheral expressways', 'Devprayag Sangam', 'Kedarnath and Badrinath darshan'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 280, time: '5-6 hrs', via: 'the Yamuna Expressway, the Eastern Peripheral Expressway and NH334', start: 'Haridwar' },
  },
  amritsar: {
    name: 'Amritsar',
    distances: {
      chardham: { km: 1680, totalKm: 3360, days: '11N/12D' },
      kedarnath: { km: 608, totalKm: 1216, days: '5N/6D' },
      badrinath: { km: 678, totalKm: 1356, days: '5N/6D' },
      doDham: { km: 678, totalKm: 1810, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Rishikesh/Triveni_Ghat.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
    ],
    description: 'From Amritsar the yatra begins at Rishikesh rather than Haridwar: the road runs down NH44 to Ambala, across Saharanpur to the Dehradun side and down to the Ganga. From there the circuit follows the Alaknanda and Bhagirathi valleys as it does from any gateway.',
    highlights: ['Triveni Ghat aarti at Rishikesh', 'Ambala and Saharanpur by highway', 'Devprayag Sangam', 'The four dhams in one circuit'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 380, time: '7-8 hrs', via: 'NH44 to Ambala, then Saharanpur and the Dehradun road', start: 'Rishikesh' },
  },
  chandigarh: {
    name: 'Chandigarh',
    distances: {
      chardham: { km: 1540, totalKm: 3080, days: '11N/12D' },
      kedarnath: { km: 440, totalKm: 880, days: '5N/6D' },
      badrinath: { km: 510, totalKm: 1020, days: '5N/6D' },
      doDham: { km: 510, totalKm: 1480, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg',
      '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
    ],
    description: 'Chandigarh is the closest large city to the circuit after the Uttarakhand gateways themselves, and the drive to Haridwar is a morning\'s work on NH7 through Saharanpur and Roorkee. Most groups reach Har Ki Pauri in time for the aarti and start the climb the next day.',
    highlights: ['A half-day approach to Haridwar', 'NH7 through Saharanpur and Roorkee', 'Har Ki Pauri aarti', 'Kedarnath and Badrinath darshan'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 190, time: '3-4 hrs', via: 'NH7 through Saharanpur and Roorkee', start: 'Haridwar' },
  },
  faridabad: {
    name: 'Faridabad',
    distances: {
      chardham: { km: 1590, totalKm: 3180, days: '11N/12D' },
      kedarnath: { km: 490, totalKm: 980, days: '5N/6D' },
      badrinath: { km: 560, totalKm: 1120, days: '5N/6D' },
      doDham: { km: 560, totalKm: 1580, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Rishikesh/Ram_Jhula.jpg',
    ],
    description: 'Faridabad groups join the Eastern Peripheral Expressway without crossing Delhi and reach Haridwar on NH334. The car collects from the sector or society gate, which matters for a party travelling with elderly pilgrims and luggage for ten days.',
    highlights: ['Pickup from the sector gate', 'The Eastern Peripheral Expressway, no Delhi crossing', 'Har Ki Pauri aarti', 'The Alaknanda valley to Badrinath'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 240, time: '5 hrs', via: 'the Eastern Peripheral Expressway and NH334', start: 'Haridwar' },
  },
  ghaziabad: {
    name: 'Ghaziabad',
    distances: {
      chardham: { km: 1570, totalKm: 3140, days: '11N/12D' },
      kedarnath: { km: 470, totalKm: 940, days: '5N/6D' },
      badrinath: { km: 540, totalKm: 1080, days: '5N/6D' },
      doDham: { km: 540, totalKm: 1540, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Ganga_Aarti.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Rishikesh/Laxman_Jhula.jpg',
    ],
    description: 'Ghaziabad is where Triveni\'s own vehicles are based, so a Char Dham car from here starts from the company\'s yard at Mohan Nagar rather than being positioned from elsewhere. The approach is the Delhi-Meerut Expressway and NH334 straight to Haridwar.',
    highlights: ['The car starts from our Mohan Nagar base', 'Delhi-Meerut Expressway and NH334', 'Har Ki Pauri aarti', 'Kedarnath and Badrinath darshan'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 220, time: '4-5 hrs', via: 'the Delhi-Meerut Expressway and NH334', start: 'Haridwar' },
  },
  gurgaon: {
    name: 'Gurgaon',
    distances: {
      chardham: { km: 1590, totalKm: 3180, days: '11N/12D' },
      kedarnath: { km: 490, totalKm: 980, days: '5N/6D' },
      badrinath: { km: 560, totalKm: 1120, days: '5N/6D' },
      doDham: { km: 560, totalKm: 1580, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
      '/images/sightseeing/Rishikesh/Triveni_Ghat.jpg',
    ],
    description: 'From Gurgaon the car crosses Delhi on the ring roads to the Delhi-Meerut Expressway, then runs up NH334 to Haridwar. An early start clears the city before the morning build-up and puts the group at Har Ki Pauri for the evening aarti.',
    highlights: ['An early start to clear Delhi', 'Delhi-Meerut Expressway and NH334', 'Har Ki Pauri aarti', 'The four dhams with one driver'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 240, time: '5 hrs', via: 'the Delhi ring roads to the Delhi-Meerut Expressway and NH334', start: 'Haridwar' },
  },
  jaipur: {
    name: 'Jaipur',
    distances: {
      chardham: { km: 1780, totalKm: 3560, days: '11N/12D' },
      kedarnath: { km: 680, totalKm: 1360, days: '5N/6D' },
      badrinath: { km: 750, totalKm: 1500, days: '5N/6D' },
      doDham: { km: 750, totalKm: 1960, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Rishikesh/River_Rafting.jpg',
    ],
    description: 'Jaipur pilgrims have a full day\'s drive before the circuit begins: NH48 to Delhi, then the Meerut expressway and NH334 to Haridwar. The itinerary keeps a night at Haridwar before the hills, which is the right way to begin after a day on the highway.',
    highlights: ['NH48 to Delhi, then NH334', 'A night at Haridwar before the climb', 'Devprayag Sangam', 'Kedarnath and Badrinath darshan'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 430, time: '7-8 hrs', via: 'NH48 to Delhi, then the Delhi-Meerut Expressway and NH334', start: 'Haridwar' },
  },
  lucknow: {
    name: 'Lucknow',
    distances: {
      chardham: { km: 1970, totalKm: 3940, days: '13N/14D' },
      kedarnath: { km: 870, totalKm: 1740, days: '7N/8D' },
      badrinath: { km: 940, totalKm: 1880, days: '7N/8D' },
      doDham: { km: 940, totalKm: 2340, days: '9N/10D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Ganga_Aarti.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
    ],
    description: 'Lucknow is the longest approach on this list: NH30 and NH9 through Bareilly, Moradabad and Najibabad to Haridwar is a full day from a very early start. The itinerary gives the approach its own day each way so the hill days are not shortened.',
    highlights: ['Bareilly, Moradabad and Najibabad by highway', 'A full day each way for the approach', 'Har Ki Pauri aarti', 'The four dhams in one circuit'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 620, time: '11-14 hrs', via: 'NH30 and NH9 through Bareilly, Moradabad and Najibabad', start: 'Haridwar' },
  },
  meerut: {
    name: 'Meerut',
    distances: {
      chardham: { km: 1500, totalKm: 3000, days: '11N/12D' },
      kedarnath: { km: 400, totalKm: 800, days: '5N/6D' },
      badrinath: { km: 470, totalKm: 940, days: '5N/6D' },
      doDham: { km: 470, totalKm: 1400, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg',
      '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Rishikesh/Ram_Jhula.jpg',
    ],
    description: 'Meerut is the nearest of the plains cities to Haridwar, a short run up NH334 through Muzaffarnagar and Roorkee. Groups from here usually leave after breakfast and still have the afternoon at Har Ki Pauri.',
    highlights: ['The shortest plains approach', 'NH334 through Muzaffarnagar and Roorkee', 'Har Ki Pauri aarti', 'Kedarnath and Badrinath darshan'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 150, time: '2-3 hrs', via: 'NH334 through Muzaffarnagar and Roorkee', start: 'Haridwar' },
  },
  noida: {
    name: 'Noida',
    distances: {
      chardham: { km: 1575, totalKm: 3150, days: '11N/12D' },
      kedarnath: { km: 475, totalKm: 950, days: '5N/6D' },
      badrinath: { km: 545, totalKm: 1090, days: '5N/6D' },
      doDham: { km: 545, totalKm: 1550, days: '7N/8D' },
    },
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    galleryImages: [
      '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg',
      '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
      '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
      '/images/sightseeing/Rishikesh/Beatles_Ashram.jpg',
    ],
    description: 'Noida joins the Delhi-Meerut Expressway at its eastern end and runs up NH334 to Haridwar without crossing central Delhi. Pickup is from the sector or society gate, with the luggage for a ten-day circuit loaded at the door.',
    highlights: ['Pickup from the sector gate', 'Delhi-Meerut Expressway and NH334', 'Har Ki Pauri aarti', 'The Alaknanda valley to Badrinath'],
    // Week 61: the recorded road from this city to the circuit's start; the itinerary adapter reads it.
    approach: { km: 225, time: '4h 30m', via: 'the Delhi-Meerut Expressway and NH334', start: 'Haridwar' },
  },
};

// ---------------------------------------------------------------------------
// 3. DESTINATION CONFIGURATIONS (Itineraries & Details)
// ---------------------------------------------------------------------------
const destinations = {
  chardham: {
    name: 'Char Dham Yatra',
    fullName: 'Char Dham Yatra (Yamunotri, Gangotri, Kedarnath, Badrinath)',
    type: 'Char',
    dhams: ['Yamunotri', 'Gangotri', 'Kedarnath', 'Badrinath'],
    heroImage: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    significance: 'The Char Dham Yatra is the most sacred Hindu pilgrimage circuit in India, encompassing four divine temples nestled in the Garhwal Himalayas of Uttarakhand. Established by Adi Shankaracharya in the 8th century, this circuit is believed to wash away all sins and grant moksha (liberation from the cycle of birth and death).',
    bestSeason: 'May to June & September to October',
    altitude: '3,133m to 3,293m',
  },
  kedarnath: {
    name: 'Kedarnath',
    fullName: 'Kedarnath Yatra (Ek Dham)',
    type: 'Ek',
    dhams: ['Kedarnath'],
    heroImage: '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
    significance: 'Kedarnath Temple, dedicated to Lord Shiva, stands at 3,583 meters in the Garhwal Himalayas. One of the twelve Jyotirlingas, it is the most revered among the Char Dhams. The temple requires a 16 km trek from Gaurikund (or helicopter ride), making the vehicle journey to the base camp crucial for comfort.',
    bestSeason: 'May to June & September to November',
    altitude: '3,583m (Temple) / 1,982m (Gaurikund Base)',
  },
  badrinath: {
    name: 'Badrinath',
    fullName: 'Badrinath Yatra (Ek Dham)',
    type: 'Ek',
    dhams: ['Badrinath'],
    heroImage: '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
    significance: 'Badrinath Temple, dedicated to Lord Vishnu, sits at 3,133 meters between the Nar and Narayana mountain ranges. As one of the 108 Divya Desams, it is the most accessible of the Char Dhams — the road goes directly to the temple. The natural hot spring Tapt Kund at the temple entrance is a sacred highlight.',
    bestSeason: 'May to June & September to November',
    altitude: '3,133m',
  },
  doDham: {
    name: 'Do Dham Yatra',
    fullName: 'Do Dham Yatra (Kedarnath + Badrinath)',
    type: 'Do',
    dhams: ['Kedarnath', 'Badrinath'],
    heroImage: '/images/chardham/kedarnath-hero.webp',
    significance: 'The Do Dham Yatra covers the two most popular and sacred Dhams — Kedarnath (Lord Shiva) and Badrinath (Lord Vishnu). This shorter pilgrimage is ideal for those with limited time who wish to experience the most powerful spiritual destinations in the Himalayas.',
    bestSeason: 'May to June & September to November',
    altitude: '3,133m to 3,583m',
  },
  gangotri: {
    name: 'Gangotri',
    fullName: 'Gangotri Yatra',
    type: 'Ek',
    dhams: ['Gangotri'],
    heroImage: '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
    significance: 'Gangotri Temple, at 3,100 meters, marks the origin of the sacred River Ganga. Dedicated to Goddess Ganga, this 18th-century white granite temple sits near the Bhagirathi River. The actual source of the Ganga — Gaumukh glacier — lies 18 km further, accessible only by trek.',
    bestSeason: 'May to June & September to October',
    altitude: '3,100m',
  },
  yamunotri: {
    name: 'Yamunotri',
    fullName: 'Yamunotri Yatra',
    type: 'Ek',
    dhams: ['Yamunotri'],
    heroImage: '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
    significance: 'Yamunotri Temple, at 3,293 meters, is the source of the River Yamuna and the traditional starting point of the Char Dham Yatra. The temple, dedicated to Goddess Yamuna, is surrounded by hot water springs including Surya Kund. A 5 km trek from Janki Chatti is required to reach the temple.',
    bestSeason: 'May to June & September to October',
    altitude: '3,293m',
  },
};

// ---------------------------------------------------------------------------
// 4. ITINERARY TEMPLATES
// ---------------------------------------------------------------------------
function getItinerary(origin, destination) {
  const itineraries = {
    'delhi-chardham': [
      { day: 'Day 1', title: `${origin} to Haridwar`, desc: `Depart from ${origin} early morning. Drive through scenic NH-58 to Haridwar (230 km, 5-6 hrs). Evening Ganga Aarti at Har Ki Pauri. Overnight stay in Haridwar.` },
      { day: 'Day 2', title: 'Haridwar to Barkot (via Mussoorie)', desc: 'Drive to Barkot (210 km, 7-8 hrs) via Dehradun and Mussoorie. Beautiful valley views throughout. Barkot is the base for Yamunotri. Overnight at Barkot.' },
      { day: 'Day 3', title: 'Barkot to Yamunotri to Barkot', desc: 'Drive to Janki Chatti (40 km, 2 hrs). Trek 5 km to Yamunotri Temple (or pony/palki). Visit Surya Kund hot spring, cook rice in holy water. Return trek and drive to Barkot. Overnight at Barkot.' },
      { day: 'Day 4', title: 'Barkot to Uttarkashi', desc: 'Drive to Uttarkashi (100 km, 4-5 hrs). Visit Vishwanath Temple and Shakti Temple. Uttarkashi is the base for Gangotri. Explore the town. Overnight at Uttarkashi.' },
      { day: 'Day 5', title: 'Uttarkashi to Gangotri to Uttarkashi', desc: 'Early morning drive to Gangotri (100 km, 3-4 hrs). Darshan at Gangotri Temple. Holy dip in Bhagirathi River. Visit Submerged Shivling (visible in winters). Return to Uttarkashi. Overnight stay.' },
      { day: 'Day 6', title: 'Uttarkashi to Guptkashi', desc: 'Drive to Guptkashi (220 km, 8-9 hrs) via Tehri Dam and Srinagar. Scenic Himalayan drive. Guptkashi is the base camp for Kedarnath. Overnight at Guptkashi.' },
      { day: 'Day 7', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag (30 km, 1 hr). Local transport to Gaurikund. Trek 16 km to Kedarnath Temple (or helicopter). Evening darshan at the ancient Jyotirlinga. Overnight at Kedarnath.' },
      { day: 'Day 8', title: 'Kedarnath to Guptkashi', desc: 'Early morning darshan at Kedarnath Temple. Trek down 16 km to Gaurikund (5-6 hrs). Drive back to Guptkashi. Rest and relax. Overnight at Guptkashi.' },
      { day: 'Day 9', title: 'Guptkashi to Badrinath', desc: 'Drive to Badrinath (200 km, 7-8 hrs) via Joshimath. Stop at Chopta for views of Tungnath peak. Cross Joshimath, the winter seat of Badrinath. Evening darshan at Badrinath Temple. Overnight at Badrinath.' },
      { day: 'Day 10', title: 'Badrinath to Rudraprayag', desc: 'Morning darshan at Badrinath Temple. Visit Mana Village (last Indian village), Vyas Gufa, Bhim Pul. Drive to Rudraprayag (160 km, 5-6 hrs). Overnight at Rudraprayag.' },
      { day: 'Day 11', title: 'Rudraprayag to Haridwar/Rishikesh', desc: 'Drive to Haridwar/Rishikesh (165 km, 5-6 hrs). Stop at Devprayag — the Sangam of Alaknanda and Bhagirathi forming River Ganga. Evening at leisure. Overnight stay.' },
      { day: 'Day 12', title: `Haridwar to ${origin}`, desc: `After breakfast, depart for ${origin} (230 km, 5-6 hrs). Arrive by evening with memories of a lifetime. Char Dham Yatra complete.` },
    ],
    'delhi-kedarnath': [
      { day: 'Day 1', title: `${origin} to Haridwar/Rishikesh`, desc: `Depart from ${origin} early morning. Drive to Haridwar (230 km, 5-6 hrs). Visit Har Ki Pauri for Ganga Aarti. Overnight at Haridwar.` },
      { day: 'Day 2', title: 'Haridwar to Guptkashi', desc: 'Drive to Guptkashi (210 km, 7-8 hrs) via Rishikesh, Devprayag, and Rudraprayag. Beautiful Himalayan views. Visit Ardh Narishwar Temple. Overnight at Guptkashi.' },
      { day: 'Day 3', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag (30 km). Local jeep to Gaurikund. Trek 16 km to Kedarnath Temple (or helicopter). Evening darshan of Jyotirlinga. Overnight at Kedarnath.' },
      { day: 'Day 4', title: 'Kedarnath to Guptkashi', desc: 'Early morning darshan. Trek down to Gaurikund (5-6 hrs). Drive back to Guptkashi. Rest and evening prayers. Overnight at Guptkashi.' },
      { day: 'Day 5', title: 'Guptkashi to Rishikesh', desc: 'Drive to Rishikesh (190 km, 6-7 hrs). Visit Laxman Jhula, Ram Jhula, and local temples. Evening at Triveni Ghat. Overnight at Rishikesh.' },
      { day: 'Day 6', title: `Rishikesh to ${origin}`, desc: `After breakfast, depart for ${origin} (230 km, 5-6 hrs). Arrive by evening with blessings of Baba Kedarnath.` },
    ],
    'delhi-badrinath': [
      { day: 'Day 1', title: `${origin} to Rishikesh/Haridwar`, desc: `Depart from ${origin} early morning. Drive to Rishikesh (230 km, 5-6 hrs). Evening aarti at Triveni Ghat. Overnight at Rishikesh.` },
      { day: 'Day 2', title: 'Rishikesh to Joshimath', desc: 'Drive to Joshimath (260 km, 8-9 hrs) via Devprayag, Rudraprayag, and Karnaprayag. Cross 5 prayags. Visit Shankaracharya Math at Joshimath. Overnight at Joshimath.' },
      { day: 'Day 3', title: 'Joshimath to Badrinath', desc: 'Drive to Badrinath (45 km, 1.5 hrs). Darshan at Badrinath Temple. Visit Tapt Kund hot spring. Evening Aarti. Overnight at Badrinath.' },
      { day: 'Day 4', title: 'Badrinath Sightseeing', desc: 'Morning darshan. Visit Mana Village (last village before Tibet), Vyas Gufa, Bhim Pul, Saraswati River origin. Drive to Rudraprayag (160 km, 5-6 hrs). Overnight.' },
      { day: 'Day 5', title: 'Rudraprayag to Haridwar', desc: 'Drive to Haridwar (165 km, 5-6 hrs). Stop at Devprayag Sangam. Evening Ganga Aarti at Har Ki Pauri. Overnight at Haridwar.' },
      { day: 'Day 6', title: `Haridwar to ${origin}`, desc: `After breakfast, depart for ${origin} (230 km, 5-6 hrs). Arrive by evening. Badrinath Yatra complete.` },
    ],
    'delhi-doDham': [
      { day: 'Day 1', title: `${origin} to Haridwar`, desc: `Depart from ${origin} early morning. Drive to Haridwar (230 km, 5-6 hrs). Evening Ganga Aarti at Har Ki Pauri. Overnight at Haridwar.` },
      { day: 'Day 2', title: 'Haridwar to Guptkashi', desc: 'Drive to Guptkashi (210 km, 7-8 hrs) via Rishikesh and Devprayag. Scenic mountain drive. Overnight at Guptkashi.' },
      { day: 'Day 3', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag. Local transport to Gaurikund. Trek 16 km to Kedarnath Temple. Evening darshan of Jyotirlinga. Overnight at Kedarnath.' },
      { day: 'Day 4', title: 'Kedarnath to Guptkashi', desc: 'Morning darshan. Trek down to Gaurikund. Drive back to Guptkashi. Rest and evening prayers. Overnight.' },
      { day: 'Day 5', title: 'Guptkashi to Badrinath', desc: 'Drive to Badrinath (200 km, 7-8 hrs) via Joshimath. Visit Chopta viewpoint. Arrival at Badrinath. Evening darshan. Overnight at Badrinath.' },
      { day: 'Day 6', title: 'Badrinath to Rudraprayag', desc: 'Morning darshan. Visit Mana Village, Vyas Gufa, Bhim Pul. Drive to Rudraprayag (160 km, 5-6 hrs). Overnight.' },
      { day: 'Day 7', title: 'Rudraprayag to Haridwar', desc: 'Drive to Haridwar (165 km, 5-6 hrs) via Devprayag. Evening at leisure. Overnight at Haridwar.' },
      { day: 'Day 8', title: `Haridwar to ${origin}`, desc: `After breakfast, depart for ${origin}. Do Dham Yatra (Kedarnath + Badrinath) complete.` },
    ],
    'haridwar-chardham': [
      { day: 'Day 1', title: 'Haridwar to Barkot', desc: 'Depart from Haridwar early morning. Drive to Barkot (200 km, 6-7 hrs) via Dehradun and Mussoorie. Scenic valley views. Barkot is the base for Yamunotri. Overnight at Barkot.' },
      { day: 'Day 2', title: 'Barkot to Yamunotri to Barkot', desc: 'Drive to Janki Chatti (40 km). Trek 5 km to Yamunotri Temple. Visit Surya Kund. Return trek. Drive to Barkot. Overnight.' },
      { day: 'Day 3', title: 'Barkot to Uttarkashi', desc: 'Drive to Uttarkashi (100 km, 4-5 hrs). Visit Vishwanath Temple and Shakti Temple. Overnight at Uttarkashi.' },
      { day: 'Day 4', title: 'Uttarkashi to Gangotri to Uttarkashi', desc: 'Drive to Gangotri (100 km). Darshan at Gangotri Temple. Holy dip in Bhagirathi River. Return to Uttarkashi. Overnight.' },
      { day: 'Day 5', title: 'Uttarkashi to Guptkashi', desc: 'Drive to Guptkashi (220 km, 8-9 hrs) via Tehri. Guptkashi is Kedarnath base. Overnight.' },
      { day: 'Day 6', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag. Trek 16 km to Kedarnath Temple. Evening darshan. Overnight at Kedarnath.' },
      { day: 'Day 7', title: 'Kedarnath to Guptkashi', desc: 'Morning darshan. Trek down. Drive to Guptkashi. Overnight.' },
      { day: 'Day 8', title: 'Guptkashi to Badrinath', desc: 'Drive to Badrinath (200 km) via Joshimath. Evening darshan at Badrinath Temple. Overnight.' },
      { day: 'Day 9', title: 'Badrinath to Rishikesh', desc: 'Morning darshan. Visit Mana Village. Drive to Rishikesh (300 km, 9-10 hrs). Overnight.' },
      { day: 'Day 10', title: 'Rishikesh to Haridwar', desc: 'Visit Laxman Jhula, Ram Jhula. Drive to Haridwar (25 km). Char Dham Yatra complete.' },
    ],
    'haridwar-kedarnath': [
      { day: 'Day 1', title: 'Haridwar to Guptkashi', desc: 'Depart from Haridwar early morning. Drive to Guptkashi (210 km, 7-8 hrs) via Rishikesh and Devprayag. Overnight at Guptkashi.' },
      { day: 'Day 2', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag. Trek 16 km to Kedarnath Temple. Evening darshan. Overnight at Kedarnath.' },
      { day: 'Day 3', title: 'Kedarnath to Guptkashi', desc: 'Morning darshan. Trek down. Drive to Guptkashi. Rest. Overnight.' },
      { day: 'Day 4', title: 'Guptkashi to Haridwar', desc: 'Drive to Haridwar (210 km, 7-8 hrs). Evening Ganga Aarti. Kedarnath Yatra complete.' },
    ],
    'haridwar-doDham': [
      { day: 'Day 1', title: 'Haridwar to Guptkashi', desc: 'Depart early morning. Drive to Guptkashi (210 km). Overnight at Guptkashi.' },
      { day: 'Day 2', title: 'Guptkashi to Kedarnath', desc: 'Drive to Sonprayag. Trek 16 km to Kedarnath. Evening darshan. Overnight.' },
      { day: 'Day 3', title: 'Kedarnath to Guptkashi', desc: 'Morning darshan. Trek down. Overnight at Guptkashi.' },
      { day: 'Day 4', title: 'Guptkashi to Badrinath', desc: 'Drive to Badrinath (200 km) via Joshimath. Evening darshan. Overnight.' },
      { day: 'Day 5', title: 'Badrinath Sightseeing + Drive to Rudraprayag', desc: 'Morning darshan. Visit Mana Village. Drive to Rudraprayag (160 km). Overnight.' },
      { day: 'Day 6', title: 'Rudraprayag to Haridwar', desc: 'Drive to Haridwar (165 km). Do Dham Yatra complete.' },
    ],
  };

  // Map origin-destination to itinerary key
  const key = `${origin.toLowerCase()}-${destination}`;
  if (itineraries[key]) return itineraries[key];

  // Fallback: adapt Delhi itinerary for other origins
  const delhiKey = `delhi-${destination}`;
  if (itineraries[delhiKey]) {
    const adapted = [...itineraries[delhiKey]];
    const originRec = origins[origin.toLowerCase()];
    const originName = originRec?.name || origin;
    adapted[0] = { ...adapted[0], title: `${originName} to ${adapted[0].title.split(' to ')[1] || 'Haridwar'}`, desc: adapted[0].desc.replace(/Delhi/g, originName) };
    const last = adapted[adapted.length - 1];
    adapted[adapted.length - 1] = { ...last, title: last.title.replace(/Delhi/g, originName), desc: last.desc.replace(/Delhi/g, originName) };
    // Week 61: the Delhi template states Delhi's approach (230 km, 5-6 hrs, NH-58).
    // An origin that records its own approach has it printed instead, and an
    // origin whose circuit starts at Rishikesh begins there.
    const a = originRec?.approach;
    if (a) {
      const leg = `(${a.km} km, ${a.time})`;
      let first = adapted[0].desc.replace(/\(230 km, 5-6 hrs\)/g, leg).replace(/through scenic NH-58 /, `${a.via} `);
      let firstTitle = adapted[0].title;
      if (a.start === 'Rishikesh') {
        first = first.replace(/to Haridwar\b/g, 'to Rishikesh').replace(/Evening Ganga Aarti at Har Ki Pauri\. Overnight stay in Haridwar\./, 'Evening Ganga aarti at Triveni Ghat. Overnight stay in Rishikesh.').replace(/Visit Har Ki Pauri for Ganga Aarti\. Overnight at Haridwar\./, 'Evening aarti at Triveni Ghat. Overnight at Rishikesh.');
        firstTitle = firstTitle.replace(/Haridwar(\/Rishikesh)?$/, 'Rishikesh');
      }
      adapted[0] = { ...adapted[0], title: firstTitle, desc: first };
      const l = adapted[adapted.length - 1];
      adapted[adapted.length - 1] = { ...l, desc: l.desc.replace(/\(230 km, 5-6 hrs\)/g, leg) };
    }
    return adapted;
  }

  // Fallback for Haridwar-based
  const hwKey = `haridwar-${destination}`;
  if (itineraries[hwKey]) {
    const adapted = [...itineraries[hwKey]];
    adapted[0] = { ...adapted[0], desc: adapted[0].desc.replace(/Haridwar/g, origins[origin.toLowerCase()]?.name || origin) };
    return adapted;
  }

  return itineraries['delhi-chardham'];
}

// ---------------------------------------------------------------------------
// 5. FAQ GENERATORS (Unique per vehicle type & route)
// ---------------------------------------------------------------------------
function generateFAQs(vehicle, origin, destination, price) {
  const originName = origins[origin]?.name || origin;
  const destName = destinations[destination]?.fullName || destination;
  const veh = vehicles[vehicle] || vehicles.innova;

  const baseFAQs = [
    {
      question: `What is the cost of ${destName} by ${veh.name} from ${originName}?`,
      answer: `The estimated cost of ${destName} by ${veh.name} from ${originName} starts at approximately ${price}. This includes vehicle rental, fuel, driver charges, and all toll taxes. GST (5%) is additional. Exact fare depends on the number of days and actual kilometers traveled.`,
    },
    {
      question: `Is ${veh.name} suitable for Char Dham mountain roads?`,
      answer: `Yes, the ${veh.name} is ${vehicle === 'sedan' ? 'suitable for Char Dham roads. While not a 4x4, the sedan handles most paved mountain roads well. Our experienced drivers know the routes intimately.' : vehicle === 'ertiga' ? 'well-suited for mountain roads. The Ertiga has a strong engine and good ground clearance for hill driving. Its compact size is an advantage on narrow mountain roads.' : vehicle === 'fortuner' ? 'one of the best vehicles for Himalayan roads. With 4x4 capability, high ground clearance, and powerful diesel engine, the Fortuner can handle even the roughest mountain terrain with ease.' : vehicle === 'bus' || vehicle === 'bus22' || vehicle === 'bus35' || vehicle === 'bus45' ? 'operated by experienced drivers who specialize in mountain routes. The bus is maintained to the highest safety standards for Himalayan conditions. However, note that buses can only reach certain points — narrow mountain stretches require local transport.' : 'ideal for Char Dham roads. The powerful diesel engine handles steep climbs effortlessly, while the spacious cabin keeps passengers comfortable during long mountain drives.'}`,
    },
    {
      question: `How many passengers can travel in the ${veh.name} for Char Dham Yatra?`,
      answer: `The ${veh.name} can comfortably accommodate ${veh.seats} passengers with luggage space for ${veh.luggage}. For Char Dham Yatra, we recommend ${veh.seats <= 4 ? '2-3 passengers for maximum comfort as the journey involves 10+ days' : veh.seats <= 7 ? `${veh.seats - 1}-${veh.seats} passengers for a comfortable long journey` : `up to ${veh.seats} passengers, making it ideal for group pilgrimages`}.`,
    },
    {
      question: `What is included in the ${veh.name} Char Dham package?`,
      answer: `Our ${veh.name} Char Dham package includes: the vehicle with AC, an experienced hill-route driver, fuel for the entire journey, all toll taxes, and driver allowance. You only need to arrange accommodation, meals, and parking charges. We can also arrange hotel bookings at discounted rates.`,
    },
    {
      question: `Can we customize the ${destName} itinerary?`,
      answer: 'Absolutely! Our Char Dham Yatra itineraries are fully customizable. You can add or remove stops, extend days at particular Dhams, include nearby attractions like Auli, Chopta, or Valley of Flowers, or modify the route as per your preferences. Call us at 7668570551 to discuss your custom itinerary.',
    },
  ];

  // Vehicle-specific FAQs
  const vehicleFAQs = {
    sedan: [
      { question: 'Is a sedan powerful enough for Himalayan roads?', answer: 'Yes, our Swift Dzire sedans are well-maintained and driven by experienced hill drivers. The modern Dzire has sufficient power (89 BHP) for mountain roads. The key advantage is exceptional fuel efficiency (22-28 km/l), making it the most economical choice for Char Dham Yatra.' },
      { question: 'Can a sedan carry enough luggage for a 10-day Char Dham trip?', answer: 'The Swift Dzire has a 378L boot that can accommodate 2 large suitcases and 1 small bag. For a couple or solo traveler on a 10-day trip, this is more than sufficient. We recommend soft bags for flexibility. Roof carriers can be arranged for extra luggage.' },
    ],
    ertiga: [
      { question: 'Why is Ertiga popular for Char Dham family trips?', answer: `The Ertiga is the most popular family vehicle for Char Dham Yatra because: (1) 3-row seating for 6 members, (2) excellent fuel efficiency keeping costs low, (3) compact size ideal for narrow mountain roads, (4) smooth ride on both highways and hill roads, and (5) affordability at just ₹${PER_KM.ertiga}/km outstation.` },
      { question: 'Is the Ertiga comfortable for elderly passengers on long mountain drives?', answer: 'Yes, the Ertiga offers good comfort for elderly passengers. The seats have decent cushioning, AC works efficiently, and the ride quality is smooth. We can arrange vehicles with extra cushion sets. Our drivers make regular comfort stops. For enhanced comfort, consider upgrading to Innova Crysta.' },
    ],
    innova: [
      { question: 'Why is Innova Crysta the most recommended car for Char Dham?', answer: 'The Innova Crysta has earned its reputation as India\'s best pilgrimage vehicle because: (1) Powerful 2.7L diesel engine handles all mountain gradients, (2) Spacious cabin with 7 reclining seats, (3) Large boot for 10+ days of luggage, (4) Proven reliability on Himalayan roads, (5) Best-in-class ride comfort, and (6) Excellent ground clearance.' },
      { question: 'What is the difference between Innova and Innova Crysta for Char Dham?', answer: 'All our Innova fleet is the Crysta model, which is the current-generation Toyota Innova. The Crysta offers better suspension, more powerful engine, and significantly improved comfort over the older Innova models. Every vehicle is regularly serviced and specifically prepared for mountain trips.' },
    ],
    fortuner: [
      { question: 'Is the Fortuner worth the extra cost for Char Dham Yatra?', answer: 'If comfort and safety are your priority, absolutely. The Fortuner offers: 4x4 capability for unpaved mountain stretches, leather seats, cruise control for highway sections, hill descent control, advanced safety features, and a commanding driving position. For VIP travelers and those who want the best experience, the Fortuner is unmatched.' },
      { question: 'Does the Fortuner have 4x4 for mountain roads?', answer: 'Yes, our Fortuner fleet includes 4x4 variants specifically for mountain routes. The 4WD system with low-range gearing provides exceptional traction on steep, unpaved, and wet mountain roads. This makes the Fortuner the safest choice for Char Dham Yatra, especially during monsoon season.' },
    ],
    suv: [
      { question: 'Which SUV is best for Char Dham Yatra?', answer: 'For most families, the Innova Crysta is the best SUV for Char Dham Yatra due to its proven reliability and comfort. For VIP/premium travel, the Fortuner with 4x4 is recommended. The XUV700 offers the best tech features. We help you choose based on your group size, budget, and comfort preferences.' },
      { question: 'Can I choose between different SUV models?', answer: `Yes, you can choose your preferred SUV model. Our fleet includes: Innova Crysta (₹${PER_KM.innova}/km), Mahindra XUV700 (₹22/km), Toyota Fortuner (₹25/km). Each has its strengths — call 7668570551 to discuss which suits your Char Dham journey best.` },
    ],
    bus: [
      { question: 'Can a bus reach all four Char Dhams?', answer: 'Buses can reach the base points of all four Dhams. However, the last stretches to some Dhams (like Gaurikund for Kedarnath) require smaller vehicles or local transport. Our team arranges seamless transfers at these points, so your group experience is uninterrupted.' },
      { question: 'What is the minimum group size for a Char Dham bus booking?', answer: 'We recommend a minimum of 15 passengers for a 22-seater bus to make it cost-effective. However, you can book any bus size regardless of the number of passengers. The per-person cost reduces significantly as the group size increases, making it the most economical option for large groups.' },
    ],
    bus22: [
      { question: 'Is a 22-seater mini bus suitable for mountain roads?', answer: 'Yes, our 22-seater mini buses are specifically designed for mountain terrain. Their compact size allows them to navigate narrow hill roads comfortably. The powerful diesel engine handles steep gradients, and the experienced drivers specialize in Himalayan routes.' },
      { question: 'How much luggage can a 22-seater carry for Char Dham?', answer: 'The 22-seater mini bus has a dedicated luggage compartment that can carry bags for all passengers comfortably. For a 10-day Char Dham Yatra, each passenger can bring 1 large suitcase and 1 handbag. Additional roof carrier space is available if needed.' },
    ],
    bus35: [
      { question: 'Can a 35-seater coach handle Char Dham mountain roads?', answer: 'The 35-seater luxury coach can handle most Char Dham route roads. However, for certain narrow stretches, our team arranges smaller vehicle transfers. The coach is ideal for the highway portions and wider mountain roads, providing maximum comfort for the majority of the journey.' },
    ],
    bus45: [
      { question: 'Is a 45-seater Volvo available for Char Dham Yatra?', answer: 'Yes, our 45-seater Volvo coaches are available for Char Dham group tours. The Volvo coach handles highway and wider mountain roads excellently. For narrow mountain stretches, we arrange smaller vehicle transfers. The onboard washroom and recliner seats make long mountain drives comfortable.' },
    ],
  };

  const extraFAQs = vehicleFAQs[vehicle] || vehicleFAQs.innova;

  return [
    ...baseFAQs,
    ...extraFAQs,
    {
      question: 'Is night driving allowed on Char Dham routes?',
      answer: 'No, the BRO (Border Roads Organisation) and state authorities do not allow night driving on most Char Dham mountain roads for safety reasons. All our itineraries are planned for daytime driving only. This is why adequate number of days is important for a comfortable Char Dham Yatra.',
    },
    {
      question: 'What documents do I need for Char Dham Yatra 2026?',
      answer: 'For Char Dham Yatra 2026, you need: (1) Valid Government ID (Aadhaar/Voter ID/Passport), (2) Char Dham Yatra registration (biometric at Haridwar/Rishikesh), (3) Medical fitness certificate for senior citizens (above 75 years), (4) 2 passport-size photos. We assist with the registration process at no extra cost.',
    },
  ];
}

// ---------------------------------------------------------------------------
// 6. WHY CHOOSE GENERATORS
// ---------------------------------------------------------------------------
function generateWhyChoose(vehicleType) {
  const common = [
    { title: 'Experienced Hill Drivers', desc: 'Our drivers have 10+ years of experience on Char Dham mountain roads. They know every turn, every halt point, and every safe stop along the route.' },
    { title: '24/7 On-Trip Support', desc: 'Dedicated trip coordinator available round the clock during your yatra. Any issue — mechanical, medical, or logistical — we handle it immediately.' },
    { title: 'Flexible Itinerary', desc: 'Your Char Dham Yatra, your way. Add extra days, skip a stop, explore side attractions — our packages are fully customizable to your spiritual journey.' },
    { title: 'Transparent Pricing', desc: 'No hidden charges, no surprise costs. Fuel, tolls, and driver charges are included. You only pay for accommodation, meals, and parking.' },
  ];

  const vehicleSpecific = {
    sedan: [
      { title: 'Most Economical Option', desc: `At just ₹${PER_KM.sedan}/km, the Swift Dzire is the most budget-friendly way to complete Char Dham Yatra. Save on travel to spend more on darshan and accommodation.` },
      { title: 'Fuel Efficiency Champion', desc: '22-28 km/l mileage means fewer fuel stops and lower cost. On a 3000+ km Char Dham circuit, the savings are significant compared to larger vehicles.' },
    ],
    ertiga: [
      { title: 'Perfect Family Size', desc: 'The 3-row, 6-seater layout is ideal for a typical Indian family — parents, children, and grandparents can travel together comfortably.' },
      { title: 'Narrow Road Advantage', desc: 'The Ertiga\'s compact dimensions give it an advantage on narrow mountain roads that larger SUVs struggle with. Easier parking at crowded Dham locations too.' },
    ],
    innova: [
      { title: 'India\'s #1 Pilgrimage Vehicle', desc: 'The Innova Crysta has completed more Char Dham Yatras than any other vehicle in India. Its legendary reliability on mountain roads is unmatched.' },
      { title: 'Maximum Comfort for Long Journeys', desc: 'Reclining captain seats, powerful AC, and smooth suspension make 8-10 hour mountain drives bearable. Your family arrives refreshed at each Dham.' },
    ],
    fortuner: [
      { title: '4x4 Mountain Capability', desc: 'The Fortuner\'s 4WD system provides unmatched traction on wet, unpaved, and steep mountain roads. The safest vehicle choice for Char Dham Yatra, especially during rains.' },
      { title: 'Premium Luxury Experience', desc: 'Leather seats, sunroof, cruise control, and advanced safety features make the Fortuner a VIP experience. Your pilgrimage deserves the best vehicle.' },
    ],
    suv: [
      { title: 'Multiple SUV Options', desc: `Choose from Innova Crysta (₹${PER_KM.innova}/km), XUV700 (₹22/km), or Fortuner (₹25/km). Each SUV offers different strengths — we help you pick the perfect one for your group.` },
      { title: 'Built for Mountains', desc: 'Our SUV fleet is specifically maintained for mountain conditions — extra ground clearance, powerful engines, hill-start assist, and all-terrain capability.' },
    ],
    bus: [
      { title: 'Lowest Per-Person Cost', desc: `Bus travel is the most economical option for Char Dham group yatra. A 45-seater bus at ₹${busRateFrom(45)}/km divided by 40 passengers = just ₹${(busRateFrom(45) / 40).toFixed(1)}/km per person!` },
      { title: 'Group Bonding Experience', desc: 'Travel together, pray together. A bus yatra creates a community experience where bhajans, kirtans, and shared meals make the pilgrimage more memorable.' },
    ],
    bus22: [
      { title: 'Compact Group Size', desc: 'The 22-seater is perfect for extended families and small community groups. Big enough for comfort, small enough for mountain roads.' },
    ],
    bus35: [
      { title: 'Large Group Comfort', desc: 'The 35-seater luxury coach balances group size with comfort. Recliner seats and powerful AC keep everyone comfortable on long Himalayan drives.' },
    ],
    bus45: [
      { title: 'Volvo Luxury for Groups', desc: 'The 45-seater Volvo coach offers premium group travel with recliner seats, onboard washroom, LED entertainment, and Wi-Fi. Long journeys become comfortable.' },
    ],
  };

  return [...common, ...(vehicleSpecific[vehicleType] || vehicleSpecific.innova)];
}

// ---------------------------------------------------------------------------
// 7. PRICE CALCULATOR
// ---------------------------------------------------------------------------
function calculatePrice(origin, destination, vehicleType) {
  const originData = origins[origin];
  const distData = originData?.distances[destination];
  if (!distData) return '₹0';
  const veh = vehicles[vehicleType];
  if (!veh) return '₹0';
  const totalKm = distData.totalKm;
  const perKm = veh.perKm;
  const basePrice = totalKm * perKm;
  // Add driver allowance (~₹500/day for cars, ₹800-1200/day for buses)
  const days = parseInt(distData.days) || 10;
  const driverAllowance = vehicleType.startsWith('bus') ? 1000 * days : 500 * days;
  const total = basePrice + driverAllowance;
  return `₹${total.toLocaleString('en-IN')}`;
}

function calculatePriceNum(origin, destination, vehicleType) {
  const originData = origins[origin];
  const distData = originData?.distances[destination];
  if (!distData) return 0;
  const veh = vehicles[vehicleType];
  if (!veh) return 0;
  const totalKm = distData.totalKm;
  const perKm = veh.perKm;
  const basePrice = totalKm * perKm;
  const days = parseInt(distData.days) || 10;
  const driverAllowance = vehicleType.startsWith('bus') ? 1000 * days : 500 * days;
  return basePrice + driverAllowance;
}

// ---------------------------------------------------------------------------
// 8. MULTI-VEHICLE PRICING (for route/dham pages)
// ---------------------------------------------------------------------------
function getAllVehiclePrices(origin, destination) {
  const vehTypes = ['sedan', 'ertiga', 'innova', 'fortuner'];
  return vehTypes.map(v => ({
    ...vehicles[v],
    estimatedPrice: calculatePrice(origin, destination, v),
    priceNum: calculatePriceNum(origin, destination, v),
  }));
}

function getAllBusPrices(origin, destination) {
  const busTypes = ['bus22', 'bus35', 'bus45'];
  return busTypes.map(v => ({
    ...vehicles[v],
    estimatedPrice: calculatePrice(origin, destination, v),
    priceNum: calculatePriceNum(origin, destination, v),
  }));
}

// ---------------------------------------------------------------------------
// 9. IMAGE MAPS (DIVERSE - different images for different pages)
// ---------------------------------------------------------------------------
const imageBank = {
  temples: {
    chardham: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    kedarnath: '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg',
    badrinath: '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg',
    gangotri: '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg',
    yamunotri: '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg',
  },
  haridwar: {
    hero: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg',
    harKiPauri: '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg',
    gangaAarti: '/images/sightseeing/Haridwar/Ganga_Aarti.jpg',
    mansaDevi: '/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg',
    chandiDevi: '/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg',
  },
  rishikesh: {
    hero: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
    laxmanJhula: '/images/sightseeing/Rishikesh/Laxman_Jhula.jpg',
    ramJhula: '/images/sightseeing/Rishikesh/Ram_Jhula.jpg',
    rafting: '/images/sightseeing/Rishikesh/River_Rafting.jpg',
    triveniGhat: '/images/sightseeing/Rishikesh/Triveni_Ghat.jpg',
    beatlesAshram: '/images/sightseeing/Rishikesh/Beatles_Ashram.jpg',
  },
  prayagraj: {
    hero: '/images/sightseeing/Prayagraj/Prayagraj_hero_section.jpg',
    sangam: '/images/sightseeing/Prayagraj/Triveni_Sangam.jpg',
    fort: '/images/sightseeing/Prayagraj/Allahabad_Fort.jpg',
    anandBhawan: '/images/sightseeing/Prayagraj/Anand_Bhawan.jpg',
    khusroBagh: '/images/sightseeing/Prayagraj/Khusro_Bagh.jpg',
  },
  vaishnoDevi: {
    hero: '/images/sightseeing/Vaishno_Devi/Vaishno_Devi_hero_section.jpg',
    temple: '/images/sightseeing/Vaishno_Devi/Vaishno_Devi_Temple.jpg',
    ardhkuwari: '/images/sightseeing/Vaishno_Devi/Ardhkuwari_Cave.avif',
    bhairavnath: '/images/sightseeing/Vaishno_Devi/Bhairavnath_Temple.jpg',
  },
  chardhamHeroes: {
    delhi: '/images/chardham/chardham-yatra-delhi-hero.webp',
    haridwar: '/images/chardham/chardham-haridwar-hero.webp',
    dehradun: '/images/chardham/chardham-dehradun-hero.webp',
    rishikesh: '/images/chardham/chardham-rishikesh-hero.webp',
    kedarnath: '/images/chardham/kedarnath-hero.webp',
    haridwarKedarnath: '/images/chardham/haridwar-kedarnath-hero.webp',
  },
  vehicles: {
    sedan: '/images/car/swift_dzire.jpg',
    sedanSide: '/images/car/swift_dzire.jpg',
    sedanInterior: '/images/car/swift_dzire.jpg',
    sedanBack: '/images/car/swift_dzire.jpg',
    suv: '/images/car/premium_suv.jpg',
    suv2: '/images/car/innova_crysta.jpg',
    suvSide: '/images/car/premium_suv.jpg',
    suvInterior: '/images/car/premium_suv.jpg',
    suvBack: '/images/car/premium_suv.jpg',
    premiumSuv: '/images/car/premium_suv.jpg',
    luxuryCar: '/images/wedding/luxury_car.jpg',
    vintageCar: '/images/wedding/vintage_car.jpg',
    luxury: '/images/car/innova_crysta.jpg',
    luxuryInterior: '/images/car/innova_crysta.jpg',
    luxuryBus: '/images/bus/45_SEATER_BUS.jpg',
    luxuryBus2: '/images/bus/45_SEATER_BUS.jpg',
    bus: '/images/bus/35_SEATER_BUS.jpg',
  },
  buses: {
    bus22: '/images/bus/22_SEATER_BUS.jpg',
    bus25: '/images/bus/25_SEATER_BUS.jpg',
    bus27: '/images/bus/27_SEATER_BUS.jpg',
    bus35: '/images/bus/35_SEATER_BUS.jpg',
    bus41: '/images/bus/41_SEATER_BUS.jpg',
    bus45: '/images/bus/45_SEATER_BUS.jpg',
    bus49: '/images/bus/49_SEATER_BUS.jpg',
    bus56: '/images/bus/56_SEATER_BUS.jpg',
    busHero: '/images/bus/45_SEATER_BUS.jpg',
  },
  tempos: {
    t12: '/images/tempo/12_seater.jpg',
    t16: '/images/tempo/16_seater.jpg',
    t17: '/images/tempo/17_seater.jpg',
    t20: '/images/tempo/20_seater.jpg',
    t26: '/images/tempo/26_seater.jpg',
  },
  packages: {
    chardham: '/images/packages/chardham.webp',
  },
};

// ---------------------------------------------------------------------------
// 10. ROUTE GENERATOR FUNCTION
// ---------------------------------------------------------------------------
function generateRoute({ slug, pageType, vehicleType, origin, destination, title, seoTitle, seoDesc, seoKeywords }) {
  const veh = vehicles[vehicleType] || vehicles.innova;
  const orig = origins[origin] || null;
  const dest = destinations[destination] || destinations.chardham;
  const distData = orig?.distances[destination];

  // Dynamic image selection based on page type and vehicle
  let heroImage, vehicleImage, gallery;

  if (pageType === 'vehicleHub') {
    heroImage = imageBank.temples.chardham;
    vehicleImage = veh.image;
    gallery = [
      veh.sideImage, veh.interiorImage, veh.backImage,
      imageBank.temples.kedarnath, imageBank.temples.badrinath,
      imageBank.haridwar.gangaAarti,
    ];
  } else if (pageType === 'route') {
    heroImage = orig?.heroImage || imageBank.chardhamHeroes.delhi;
    vehicleImage = veh.image;
    gallery = orig?.galleryImages || [
      imageBank.temples.kedarnath, imageBank.temples.badrinath,
      imageBank.haridwar.harKiPauri, imageBank.rishikesh.laxmanJhula,
    ];
  } else if (pageType === 'dham') {
    heroImage = dest.heroImage;
    vehicleImage = imageBank.vehicles.suv;
    gallery = [
      imageBank.haridwar.hero, imageBank.rishikesh.hero,
      imageBank.prayagraj.sangam, imageBank.vaishnoDevi.temple,
    ];
  } else if (pageType === 'package') {
    heroImage = imageBank.packages.chardham;
    vehicleImage = veh.image;
    gallery = [
      imageBank.temples.chardham, imageBank.temples.kedarnath,
      imageBank.haridwar.gangaAarti, imageBank.rishikesh.rafting,
      veh.sideImage, veh.interiorImage,
    ];
  }

  // Calculate price
  const price = orig ? calculatePrice(origin, destination, vehicleType) : 'Custom Quote';
  const priceNum = orig ? calculatePriceNum(origin, destination, vehicleType) : 0;

  // All vehicle prices for comparison
  const allCarPrices = orig ? getAllVehiclePrices(origin, destination) : [];
  const allBusPricesList = orig ? getAllBusPrices(origin, destination) : [];

  return {
    slug,
    title,
    pageType, // 'vehicleHub' | 'route' | 'dham' | 'package'
    vehicleType,
    vehicle: veh,
    origin: orig?.name || null,
    originKey: origin || null,
    destination: dest.name,
    destinationKey: destination,
    destinationData: dest,
    duration: distData?.days || 'Custom',
    distance: distData ? `${distData.totalKm} km (round trip)` : 'Varies',
    distanceKm: distData?.totalKm || 0,
    estimatedPrice: price,
    priceNum,
    allCarPrices,
    allBusPrices: allBusPricesList,
    allBusOptions,
    allCarOptions,
    tempoOptions,
    itinerary: orig ? getItinerary(orig.name, destination) : [],
    whyChoose: generateWhyChoose(vehicleType),
    features: veh.features,
    faqs: generateFAQs(vehicleType, origin, destination, price),
    images: {
      hero: heroImage,
      vehicle: vehicleImage,
      gallery,
    },
    seo: {
      title: seoTitle,
      description: seoDesc,
      keywords: seoKeywords || [],
    },
    originData: orig,
    relatedRoutes: [], // will be populated below
  };
}

// ---------------------------------------------------------------------------
// 11. ALL 35 ROUTES
// ---------------------------------------------------------------------------

// ===== A. VEHICLE HUB PAGES (7) =====
const vehicleHubPages = [
  generateRoute({
    slug: 'by-car',
    pageType: 'vehicleHub',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Car — Sedan, SUV, Innova, Fortuner',
    seoTitle: `Char Dham Yatra by Car 2026 | Sedan, SUV, Innova from ${calculatePrice('delhi', 'chardham', 'sedan')}`,
    seoDesc: `Book Char Dham Yatra by car — Swift Dzire, Ertiga, Innova Crysta, Fortuner. Starting ₹${PER_KM.sedan}/km. AC car with driver. 24/7 support. Call 7668570551.`,
    seoKeywords: ['chardham yatra by car', 'char dham by car', 'car rental for chardham', 'chardham yatra car booking', 'chardham by private car'],
  }),
  generateRoute({
    slug: 'by-innova-crysta',
    pageType: 'vehicleHub',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Innova Crysta — Premium Comfort',
    seoTitle: `Char Dham Yatra by Innova Crysta 2026 | ₹${PER_KM.innova}/km | Book Now`,
    seoDesc: 'Book Innova Crysta for Char Dham Yatra 2026. 7-seater, AC, experienced driver. India\'s #1 pilgrimage vehicle. From ₹57,600. Call 7668570551.',
    seoKeywords: ['chardham yatra by innova', 'innova crysta chardham', 'innova for chardham yatra', 'chardham innova booking', 'innova crysta hire chardham'],
  }),
  generateRoute({
    slug: 'by-fortuner',
    pageType: 'vehicleHub',
    vehicleType: 'fortuner',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Fortuner — 4x4 Luxury Pilgrimage',
    seoTitle: 'Char Dham Yatra by Fortuner 2026 | 4x4 Luxury SUV | ₹25/km',
    seoDesc: 'Premium Char Dham Yatra by Toyota Fortuner with 4x4. Leather seats, sunroof, hill descent control. VIP pilgrimage experience. Call 7668570551.',
    seoKeywords: ['chardham yatra by fortuner', 'fortuner for chardham', 'luxury car chardham yatra', 'chardham by 4x4', 'fortuner hire chardham'],
  }),
  generateRoute({
    slug: 'by-suv',
    pageType: 'vehicleHub',
    vehicleType: 'suv',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by SUV — Innova, Fortuner, XUV700',
    seoTitle: 'Char Dham Yatra by SUV 2026 | Innova, Fortuner, XUV700 | Book Now',
    seoDesc: `Book SUV for Char Dham Yatra — Innova Crysta ₹${PER_KM.innova}/km, XUV700 ₹25/km, Fortuner ₹25/km. 7-seater, AC, experienced driver. Call 7668570551.`,
    seoKeywords: ['chardham yatra by suv', 'suv for chardham', 'chardham by suv', 'best suv for char dham', 'suv rental chardham yatra'],
  }),
  generateRoute({
    slug: 'by-ertiga',
    pageType: 'vehicleHub',
    vehicleType: 'ertiga',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Ertiga — Best Family Vehicle',
    seoTitle: `Char Dham Yatra by Ertiga 2026 | 6-Seater Family MPV | ₹${PER_KM.ertiga}/km`,
    seoDesc: 'Book Maruti Ertiga for Char Dham Yatra. 6-seater, AC, fuel-efficient. Perfect for family of 4-6. From ₹48,000. Call 7668570551.',
    seoKeywords: ['chardham yatra by ertiga', 'ertiga for chardham', 'ertiga chardham package', 'family car chardham yatra', 'ertiga hire chardham'],
  }),
  generateRoute({
    slug: 'by-sedan',
    pageType: 'vehicleHub',
    vehicleType: 'sedan',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Sedan — Most Affordable Option',
    seoTitle: `Char Dham Yatra by Sedan 2026 | Swift Dzire ₹${PER_KM.sedan}/km | Budget Yatra`,
    seoDesc: `Cheapest Char Dham Yatra by sedan car. Swift Dzire at ₹${PER_KM.sedan}/km. AC, experienced driver. Perfect for couple/solo. From ${calculatePrice('delhi', 'chardham', 'sedan')}. Call 7668570551.`,
    seoKeywords: ['chardham yatra by sedan', 'sedan for chardham', 'cheap car chardham yatra', 'budget chardham by car', 'dzire chardham yatra'],
  }),
  generateRoute({
    slug: 'by-bus',
    pageType: 'vehicleHub',
    vehicleType: 'bus35',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Char Dham Yatra by Bus — Group Pilgrimage Travel',
    seoTitle: 'Char Dham Yatra by Bus 2026 | 22 to 56-Seater | Group Booking',
    seoDesc: `Book AC bus for Char Dham Yatra group tour. 22-56 seater buses from ₹${busRateFrom(22)}/km. Perfect for temples trusts, families, corporate groups. Call 7668570551.`,
    seoKeywords: ['chardham yatra by bus', 'bus for chardham', 'chardham bus booking', 'group chardham yatra', 'bus hire chardham'],
  }),
];

// ===== B. DELHI ROUTE PAGES (7) =====
const delhiRoutePages = [
  generateRoute({
    slug: 'delhi-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Delhi to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Delhi to Char Dham Yatra by Car 2026 | 12 Days | From ${calculatePrice('delhi', 'chardham', 'sedan')}`,
    seoDesc: `Book car from Delhi to Char Dham Yatra. Sedan ₹${PER_KM.sedan}/km, Ertiga ₹${PER_KM.ertiga}/km, Innova ₹${PER_KM.innova}/km, Fortuner ₹25/km. 12-day package with driver. Call 7668570551.`,
    seoKeywords: ['delhi to chardham by car', 'delhi to chardham yatra car', 'car from delhi to chardham', 'delhi chardham car package'],
  }),
  generateRoute({
    slug: 'delhi-to-chardham-yatra-by-innova',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Delhi to Char Dham Yatra by Innova Crysta',
    seoTitle: 'Delhi to Char Dham by Innova Crysta 2026 | 12 Days | ₹57,600',
    seoDesc: `Book Innova Crysta from Delhi for Char Dham Yatra. 7-seater, AC, 12-day package. ₹${PER_KM.innova}/km with experienced driver. Call 7668570551.`,
    seoKeywords: ['delhi to chardham by innova', 'innova delhi to chardham', 'delhi chardham innova package', 'innova crysta chardham from delhi'],
  }),
  generateRoute({
    slug: 'delhi-to-chardham-yatra-by-ertiga',
    pageType: 'route',
    vehicleType: 'ertiga',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Delhi to Char Dham Yatra by Ertiga — Family Package',
    seoTitle: 'Delhi to Char Dham by Ertiga 2026 | Family MPV | ₹48,000',
    seoDesc: `Book Ertiga from Delhi for Char Dham Yatra. 6-seater family MPV at ₹${PER_KM.ertiga}/km. 12-day itinerary with experienced driver. Call 7668570551.`,
    seoKeywords: ['delhi to chardham by ertiga', 'ertiga delhi to chardham', 'delhi chardham family car', 'ertiga chardham package delhi'],
  }),
  generateRoute({
    slug: 'delhi-to-chardham-yatra-by-bus',
    pageType: 'route',
    vehicleType: 'bus35',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Delhi to Char Dham Yatra by Bus — Group Tour',
    seoTitle: 'Delhi to Char Dham by Bus 2026 | 22-56 Seater | Group Booking',
    seoDesc: `Book AC bus from Delhi for Char Dham Yatra group tour. 22-56 seater from ₹${busRateFrom(22)}/km. 12-day itinerary for temple trusts & families. Call 7668570551.`,
    seoKeywords: ['delhi to chardham by bus', 'bus delhi to chardham', 'chardham bus tour from delhi', 'delhi chardham bus package'],
  }),
  generateRoute({
    slug: 'delhi-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'kedarnath',
    title: 'Delhi to Kedarnath by Car — Sedan, SUV, Innova',
    seoTitle: 'Delhi to Kedarnath by Car 2026 | 6 Days | From ₹11,040',
    seoDesc: `Book car from Delhi to Kedarnath. 6-day package. Sedan ₹${PER_KM.sedan}/km, Innova ₹${PER_KM.innova}/km, Fortuner ₹25/km. Experienced mountain driver. Call 7668570551.`,
    seoKeywords: ['delhi to kedarnath by car', 'car delhi to kedarnath', 'delhi kedarnath car package', 'kedarnath by car from delhi'],
  }),
  generateRoute({
    slug: 'delhi-to-do-dham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'doDham',
    title: 'Delhi to Do Dham Yatra by Car — Kedarnath + Badrinath',
    seoTitle: 'Delhi to Do Dham by Car 2026 | Kedarnath Badrinath | 8 Days',
    seoDesc: 'Book car from Delhi for Do Dham Yatra (Kedarnath + Badrinath). 8-day package from ₹16,800. Sedan, Innova, Fortuner available. Call 7668570551.',
    seoKeywords: ['delhi to do dham by car', 'do dham yatra by car from delhi', 'delhi kedarnath badrinath by car', 'do dham car package delhi'],
  }),
  generateRoute({
    slug: 'delhi-to-badrinath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'delhi',
    destination: 'badrinath',
    title: 'Delhi to Badrinath by Car — Sedan, SUV, Innova',
    seoTitle: 'Delhi to Badrinath by Car 2026 | 6 Days | From ₹12,720',
    seoDesc: `Book car from Delhi to Badrinath. 6-day package. Sedan ₹${PER_KM.sedan}/km, Innova ₹${PER_KM.innova}/km, Fortuner ₹25/km. Experienced driver. Call 7668570551.`,
    seoKeywords: ['delhi to badrinath by car', 'car delhi to badrinath', 'delhi badrinath car package', 'badrinath by car from delhi'],
  }),
];

// ===== C. HARIDWAR ROUTE PAGES (5) =====
const haridwarRoutePages = [
  generateRoute({
    slug: 'haridwar-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'chardham',
    title: 'Haridwar to Char Dham Yatra by Car — All Options',
    seoTitle: 'Haridwar to Char Dham by Car 2026 | 10 Days | From ₹32,400',
    seoDesc: `Book car from Haridwar for Char Dham Yatra. Shortest route! Sedan ₹${PER_KM.sedan}/km, Innova ₹${PER_KM.innova}/km. 10-day package with driver. Call 7668570551.`,
    seoKeywords: ['haridwar to chardham by car', 'car from haridwar to chardham', 'haridwar chardham car package', 'chardham from haridwar by car'],
  }),
  generateRoute({
    slug: 'haridwar-to-chardham-yatra-by-innova',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'chardham',
    title: 'Haridwar to Char Dham Yatra by Innova Crysta',
    seoTitle: 'Haridwar to Char Dham by Innova 2026 | 10 Days | ₹48,600',
    seoDesc: `Book Innova Crysta from Haridwar for Char Dham Yatra. 7-seater, AC. Shortest route, 10-day package. ₹${PER_KM.innova}/km. Call 7668570551.`,
    seoKeywords: ['haridwar to chardham by innova', 'innova haridwar to chardham', 'haridwar chardham innova', 'innova crysta chardham from haridwar'],
  }),
  generateRoute({
    slug: 'haridwar-to-chardham-yatra-by-bus',
    pageType: 'route',
    vehicleType: 'bus35',
    origin: 'haridwar',
    destination: 'chardham',
    title: 'Haridwar to Char Dham Yatra by Bus — Group Tour',
    seoTitle: 'Haridwar to Char Dham by Bus 2026 | Group Booking | 22-56 Seater',
    seoDesc: `Book AC bus from Haridwar for Char Dham group yatra. 22-56 seater from ₹${busRateFrom(22)}/km. 10-day pilgrimage for groups. Call 7668570551.`,
    seoKeywords: ['haridwar to chardham by bus', 'bus haridwar to chardham', 'chardham bus tour from haridwar', 'haridwar chardham bus package'],
  }),
  generateRoute({
    slug: 'haridwar-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'kedarnath',
    title: 'Haridwar to Kedarnath by Car — Shortest Route',
    seoTitle: 'Haridwar to Kedarnath by Car 2026 | 4 Days | From ₹6,000',
    seoDesc: 'Book car from Haridwar to Kedarnath. Shortest route! 4-day package. Sedan, Ertiga, Innova available. Experienced driver. Call 7668570551.',
    seoKeywords: ['haridwar to kedarnath by car', 'car haridwar to kedarnath', 'haridwar kedarnath car', 'kedarnath from haridwar by car'],
  }),
  generateRoute({
    slug: 'haridwar-to-do-dham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'doDham',
    title: 'Haridwar to Do Dham by Car — Kedarnath + Badrinath',
    seoTitle: 'Haridwar to Do Dham by Car 2026 | 6 Days | Kedarnath Badrinath',
    seoDesc: 'Book car from Haridwar for Do Dham Yatra (Kedarnath + Badrinath). 6-day package from ₹13,200. Sedan, Innova, Fortuner. Call 7668570551.',
    seoKeywords: ['haridwar to do dham by car', 'do dham from haridwar by car', 'haridwar kedarnath badrinath car', 'do dham car package haridwar'],
  }),
];

// ===== D. DEHRADUN ROUTE PAGES (4) =====
const dehradunRoutePages = [
  generateRoute({
    slug: 'dehradun-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'dehradun',
    destination: 'chardham',
    title: 'Dehradun to Char Dham Yatra by Car — Airport Pickup',
    seoTitle: 'Dehradun to Char Dham by Car 2026 | 11 Days | Airport Pickup',
    seoDesc: 'Book car from Dehradun (Jolly Grant Airport) for Char Dham Yatra. 11-day package. Sedan, Innova, Fortuner. Free airport pickup. Call 7668570551.',
    seoKeywords: ['dehradun to chardham by car', 'car from dehradun to chardham', 'dehradun chardham car package', 'jolly grant airport chardham car'],
  }),
  generateRoute({
    slug: 'dehradun-to-chardham-yatra-by-innova',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'dehradun',
    destination: 'chardham',
    title: 'Dehradun to Char Dham Yatra by Innova Crysta',
    seoTitle: 'Dehradun to Char Dham by Innova 2026 | 11 Days | ₹50,400',
    seoDesc: `Book Innova Crysta from Dehradun for Char Dham Yatra. 7-seater, AC. 11-day package with airport pickup. ₹${PER_KM.innova}/km. Call 7668570551.`,
    seoKeywords: ['dehradun to chardham by innova', 'innova dehradun to chardham', 'dehradun chardham innova package', 'innova crysta chardham dehradun'],
  }),
  generateRoute({
    slug: 'dehradun-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'dehradun',
    destination: 'kedarnath',
    title: 'Dehradun to Kedarnath by Car — Quick Pilgrimage',
    seoTitle: 'Dehradun to Kedarnath by Car 2026 | 5 Days | From ₹6,480',
    seoDesc: 'Book car from Dehradun to Kedarnath. 5-day package. Sedan, Ertiga, Innova, Fortuner available. Airport pickup included. Call 7668570551.',
    seoKeywords: ['dehradun to kedarnath by car', 'car dehradun to kedarnath', 'dehradun kedarnath car package', 'kedarnath from dehradun by car'],
  }),
  generateRoute({
    slug: 'dehradun-to-do-dham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'dehradun',
    destination: 'doDham',
    title: 'Dehradun to Do Dham by Car — Kedarnath + Badrinath',
    seoTitle: 'Dehradun to Do Dham by Car 2026 | 7 Days | Kedarnath Badrinath',
    seoDesc: 'Book car from Dehradun for Do Dham Yatra (Kedarnath + Badrinath). 7-day package. Sedan, Innova, Fortuner. Airport pickup. Call 7668570551.',
    seoKeywords: ['dehradun to do dham by car', 'do dham from dehradun', 'dehradun kedarnath badrinath car', 'do dham car package dehradun'],
  }),
];

// ===== E. RISHIKESH ROUTE PAGES (4) =====
const rishikeshRoutePages = [
  generateRoute({
    slug: 'rishikesh-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'rishikesh',
    destination: 'chardham',
    title: 'Rishikesh to Char Dham Yatra by Car — Spiritual Start',
    seoTitle: 'Rishikesh to Char Dham by Car 2026 | 10 Days | From ₹31,200',
    seoDesc: 'Book car from Rishikesh for Char Dham Yatra. Spiritual starting point! 10-day package. Sedan, Innova, Fortuner. Experienced driver. Call 7668570551.',
    seoKeywords: ['rishikesh to chardham by car', 'car from rishikesh to chardham', 'rishikesh chardham car package', 'chardham from rishikesh by car'],
  }),
  generateRoute({
    slug: 'rishikesh-to-chardham-yatra-by-innova',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'rishikesh',
    destination: 'chardham',
    title: 'Rishikesh to Char Dham Yatra by Innova Crysta',
    seoTitle: 'Rishikesh to Char Dham by Innova 2026 | 10 Days | ₹46,800',
    seoDesc: `Book Innova Crysta from Rishikesh for Char Dham Yatra. 7-seater, AC. 10-day spiritual journey. ₹${PER_KM.innova}/km with driver. Call 7668570551.`,
    seoKeywords: ['rishikesh to chardham by innova', 'innova rishikesh to chardham', 'rishikesh chardham innova', 'innova crysta chardham rishikesh'],
  }),
  generateRoute({
    slug: 'rishikesh-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'rishikesh',
    destination: 'kedarnath',
    title: 'Rishikesh to Kedarnath by Car — Shortest Route',
    seoTitle: 'Rishikesh to Kedarnath by Car 2026 | 4 Days | Shortest Route',
    seoDesc: 'Book car from Rishikesh to Kedarnath. Shortest route (228 km)! 4-day package. Sedan, Ertiga, Innova available. Call 7668570551.',
    seoKeywords: ['rishikesh to kedarnath by car', 'car rishikesh to kedarnath', 'rishikesh kedarnath car', 'kedarnath from rishikesh by car'],
  }),
  generateRoute({
    slug: 'rishikesh-to-do-dham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'rishikesh',
    destination: 'doDham',
    title: 'Rishikesh to Do Dham by Car — Kedarnath + Badrinath',
    seoTitle: 'Rishikesh to Do Dham by Car 2026 | 5 Days | Kedarnath Badrinath',
    seoDesc: 'Book car from Rishikesh for Do Dham Yatra (Kedarnath + Badrinath). 5-day package. Sedan, Innova, Fortuner. Shortest route. Call 7668570551.',
    seoKeywords: ['rishikesh to do dham by car', 'do dham from rishikesh', 'rishikesh kedarnath badrinath car', 'do dham car package rishikesh'],
  }),
];

// ===== F. INDIVIDUAL DHAM PAGES (4) =====
const dhamPages = [
  generateRoute({
    slug: 'kedarnath-yatra-by-car',
    pageType: 'dham',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'kedarnath',
    title: 'Kedarnath Yatra by Car — Complete Travel Guide 2026',
    seoTitle: 'Kedarnath Yatra by Car 2026 | Sedan, Innova, Bus | From ₹6,000',
    seoDesc: 'Plan Kedarnath Yatra by car — complete guide with vehicle options, pricing, route, itinerary. Sedan, Ertiga, Innova, Fortuner, Bus. Call 7668570551.',
    seoKeywords: ['kedarnath by car', 'kedarnath yatra car', 'car to kedarnath', 'kedarnath car rental', 'how to reach kedarnath by car'],
  }),
  generateRoute({
    slug: 'badrinath-yatra-by-car',
    pageType: 'dham',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'badrinath',
    title: 'Badrinath Yatra by Car — Complete Travel Guide 2026',
    seoTitle: 'Badrinath Yatra by Car 2026 | Sedan, Innova, Bus | Complete Guide',
    seoDesc: `Plan Badrinath Yatra by car. Vehicle options, pricing, route map. Sedan ₹${PER_KM.sedan}/km, Innova ₹${PER_KM.innova}/km, Fortuner ₹25/km. Call 7668570551 to book.`,
    seoKeywords: ['badrinath by car', 'badrinath yatra car', 'car to badrinath', 'badrinath car rental', 'how to reach badrinath by car'],
  }),
  generateRoute({
    slug: 'gangotri-yatra-by-car',
    pageType: 'dham',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'chardham', // using chardham distances as proxy
    title: 'Gangotri Yatra by Car — Complete Travel Guide 2026',
    seoTitle: 'Gangotri Yatra by Car 2026 | Route, Pricing, Vehicle Options',
    seoDesc: 'Plan Gangotri Yatra by car. Route from Haridwar/Delhi, vehicle options, pricing. Sedan, Innova, Fortuner available. Call 7668570551.',
    seoKeywords: ['gangotri by car', 'gangotri yatra car', 'car to gangotri', 'gangotri car rental', 'how to reach gangotri by car'],
  }),
  generateRoute({
    slug: 'yamunotri-yatra-by-car',
    pageType: 'dham',
    vehicleType: 'innova',
    origin: 'haridwar',
    destination: 'chardham', // using chardham distances as proxy
    title: 'Yamunotri Yatra by Car — Complete Travel Guide 2026',
    seoTitle: 'Yamunotri Yatra by Car 2026 | Route, Pricing, Vehicle Options',
    seoDesc: 'Plan Yamunotri Yatra by car. Route from Haridwar/Delhi, vehicle options, pricing. First Dham of Char Dham circuit. Call 7668570551.',
    seoKeywords: ['yamunotri by car', 'yamunotri yatra car', 'car to yamunotri', 'yamunotri car rental', 'how to reach yamunotri by car'],
  }),
];

// Override dham page images & destination data for gangotri and yamunotri
dhamPages[2].destinationData = destinations.gangotri;
dhamPages[2].destination = 'Gangotri';
dhamPages[2].destinationKey = 'gangotri';
dhamPages[2].images.hero = imageBank.temples.gangotri;
dhamPages[2].images.gallery = [
  imageBank.rishikesh.hero, imageBank.haridwar.gangaAarti,
  imageBank.prayagraj.sangam, imageBank.vaishnoDevi.hero,
];

dhamPages[3].destinationData = destinations.yamunotri;
dhamPages[3].destination = 'Yamunotri';
dhamPages[3].destinationKey = 'yamunotri';
dhamPages[3].images.hero = imageBank.temples.yamunotri;
dhamPages[3].images.gallery = [
  imageBank.rishikesh.laxmanJhula, imageBank.haridwar.harKiPauri,
  imageBank.prayagraj.fort, imageBank.vaishnoDevi.temple,
];

// ===== G. SPECIAL PACKAGE PAGES (4) =====
const packagePages = [
  generateRoute({
    slug: 'luxury-suv-package',
    pageType: 'package',
    vehicleType: 'fortuner',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Luxury SUV Char Dham Yatra Package — Fortuner & Premium Cars',
    seoTitle: 'Luxury Char Dham Yatra Package 2026 | Fortuner, Premium SUV | VIP',
    seoDesc: 'Premium luxury Char Dham Yatra package by Fortuner/XUV700. 4x4 SUV, leather seats, VIP experience. 12-day all-inclusive. Call 7668570551.',
    seoKeywords: ['luxury chardham yatra', 'premium chardham package', 'fortuner chardham package', 'vip chardham yatra', 'luxury car chardham'],
  }),
  generateRoute({
    slug: 'budget-sedan-package',
    pageType: 'package',
    vehicleType: 'sedan',
    origin: 'delhi',
    destination: 'chardham',
    title: `Budget Char Dham Yatra Package — Sedan at ₹${PER_KM.sedan}/km`,
    seoTitle: `Budget Char Dham Yatra 2026 | Sedan ₹${PER_KM.sedan}/km | Cheapest Package`,
    seoDesc: `Most affordable Char Dham Yatra by sedan car. Just ₹${PER_KM.sedan}/km. Perfect for couples & solo. 12-day package from ${calculatePrice('delhi', 'chardham', 'sedan')}. Call 7668570551.`,
    seoKeywords: ['budget chardham yatra', 'cheap chardham package', 'affordable chardham by car', 'low cost chardham yatra', 'sedan chardham package'],
  }),
  generateRoute({
    slug: 'family-ertiga-package',
    pageType: 'package',
    vehicleType: 'ertiga',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Family Char Dham Yatra Package — Ertiga for 4-6 Members',
    seoTitle: `Family Char Dham Yatra Package 2026 | Ertiga 6-Seater | ₹${PER_KM.ertiga}/km`,
    seoDesc: 'Best family Char Dham Yatra package by Ertiga. 6-seater, AC. 12-day itinerary for family of 4-6. From ₹48,000. Call 7668570551.',
    seoKeywords: ['family chardham yatra', 'ertiga chardham package', 'family car chardham', 'chardham family package', 'ertiga yatra package'],
  }),
  generateRoute({
    slug: 'group-bus-package',
    pageType: 'package',
    vehicleType: 'bus45',
    origin: 'delhi',
    destination: 'chardham',
    title: 'Group Char Dham Yatra by Bus — 22 to 56 Seater',
    seoTitle: 'Group Char Dham Yatra by Bus 2026 | 22-56 Seater | Temple Trusts',
    seoDesc: 'Book group Char Dham Yatra by AC bus. 22-56 seater, lowest per-person cost. Ideal for temple trusts, community groups, weddings. Call 7668570551.',
    seoKeywords: ['group chardham yatra', 'chardham by bus group', 'bus chardham package', 'chardham group tour', 'temple trust chardham bus'],
  }),
];

// Update package page images for more variety
packagePages[0].images = {
  hero: imageBank.vehicles.premiumSuv,
  vehicle: imageBank.vehicles.premiumSuv,
  gallery: [
    imageBank.vehicles.luxuryCar, imageBank.vehicles.luxuryInterior,
    imageBank.temples.kedarnath, imageBank.temples.badrinath,
    imageBank.haridwar.gangaAarti, imageBank.rishikesh.rafting,
  ],
};
packagePages[1].images = {
  hero: imageBank.chardhamHeroes.delhi,
  vehicle: imageBank.vehicles.sedan,
  gallery: [
    imageBank.vehicles.sedanSide, imageBank.vehicles.sedanInterior,
    imageBank.temples.chardham, imageBank.temples.gangotri,
    imageBank.rishikesh.laxmanJhula, imageBank.prayagraj.sangam,
  ],
};
packagePages[2].images = {
  hero: imageBank.temples.chardham,
  vehicle: imageBank.vehicles.suv,
  gallery: [
    imageBank.vehicles.suvSide, imageBank.vehicles.suvInterior,
    imageBank.haridwar.harKiPauri, imageBank.temples.yamunotri,
    imageBank.vaishnoDevi.hero, imageBank.prayagraj.anandBhawan,
  ],
};
packagePages[3].images = {
  hero: imageBank.buses.busHero,
  vehicle: imageBank.buses.bus45,
  gallery: [
    imageBank.buses.bus22, imageBank.buses.bus35, imageBank.buses.bus56,
    imageBank.temples.kedarnath, imageBank.haridwar.hero,
    imageBank.rishikesh.hero,
  ],
};

// ===== F. WEEK 61 ORIGINS (20): ten more cities, Char Dham and Kedarnath by car =====
const week61OriginRoutePages = [
  generateRoute({
    slug: 'agra-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'agra',
    destination: 'chardham',
    title: 'Agra to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Agra to Char Dham Yatra by Car 2026 | ${origins.agra.distances.chardham.days} | From ${calculatePrice('agra', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Agra for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.agra.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['agra to chardham by car', 'car from agra to chardham', 'agra chardham car package', 'chardham from agra by car'],
  }),
  generateRoute({
    slug: 'agra-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'agra',
    destination: 'kedarnath',
    title: 'Agra to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Agra to Kedarnath by Car 2026 | ${origins.agra.distances.kedarnath.days} | From ${calculatePrice('agra', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Agra for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.agra.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['agra to kedarnath by car', 'car from agra to kedarnath', 'agra kedarnath car package', 'kedarnath from agra by car'],
  }),
  generateRoute({
    slug: 'amritsar-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'amritsar',
    destination: 'chardham',
    title: 'Amritsar to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Amritsar to Char Dham Yatra by Car 2026 | ${origins.amritsar.distances.chardham.days} | From ${calculatePrice('amritsar', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Amritsar for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.amritsar.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['amritsar to chardham by car', 'car from amritsar to chardham', 'amritsar chardham car package', 'chardham from amritsar by car'],
  }),
  generateRoute({
    slug: 'amritsar-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'amritsar',
    destination: 'kedarnath',
    title: 'Amritsar to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Amritsar to Kedarnath by Car 2026 | ${origins.amritsar.distances.kedarnath.days} | From ${calculatePrice('amritsar', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Amritsar for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.amritsar.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['amritsar to kedarnath by car', 'car from amritsar to kedarnath', 'amritsar kedarnath car package', 'kedarnath from amritsar by car'],
  }),
  generateRoute({
    slug: 'chandigarh-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'chandigarh',
    destination: 'chardham',
    title: 'Chandigarh to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Chandigarh to Char Dham Yatra by Car 2026 | ${origins.chandigarh.distances.chardham.days} | From ${calculatePrice('chandigarh', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Chandigarh for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.chandigarh.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['chandigarh to chardham by car', 'car from chandigarh to chardham', 'chandigarh chardham car package', 'chardham from chandigarh by car'],
  }),
  generateRoute({
    slug: 'chandigarh-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'chandigarh',
    destination: 'kedarnath',
    title: 'Chandigarh to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Chandigarh to Kedarnath by Car 2026 | ${origins.chandigarh.distances.kedarnath.days} | From ${calculatePrice('chandigarh', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Chandigarh for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.chandigarh.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['chandigarh to kedarnath by car', 'car from chandigarh to kedarnath', 'chandigarh kedarnath car package', 'kedarnath from chandigarh by car'],
  }),
  generateRoute({
    slug: 'faridabad-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'faridabad',
    destination: 'chardham',
    title: 'Faridabad to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Faridabad to Char Dham Yatra by Car 2026 | ${origins.faridabad.distances.chardham.days} | From ${calculatePrice('faridabad', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Faridabad for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.faridabad.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['faridabad to chardham by car', 'car from faridabad to chardham', 'faridabad chardham car package', 'chardham from faridabad by car'],
  }),
  generateRoute({
    slug: 'faridabad-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'faridabad',
    destination: 'kedarnath',
    title: 'Faridabad to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Faridabad to Kedarnath by Car 2026 | ${origins.faridabad.distances.kedarnath.days} | From ${calculatePrice('faridabad', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Faridabad for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.faridabad.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['faridabad to kedarnath by car', 'car from faridabad to kedarnath', 'faridabad kedarnath car package', 'kedarnath from faridabad by car'],
  }),
  generateRoute({
    slug: 'ghaziabad-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'ghaziabad',
    destination: 'chardham',
    title: 'Ghaziabad to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Ghaziabad to Char Dham Yatra by Car 2026 | ${origins.ghaziabad.distances.chardham.days} | From ${calculatePrice('ghaziabad', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Ghaziabad for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.ghaziabad.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['ghaziabad to chardham by car', 'car from ghaziabad to chardham', 'ghaziabad chardham car package', 'chardham from ghaziabad by car'],
  }),
  generateRoute({
    slug: 'ghaziabad-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'ghaziabad',
    destination: 'kedarnath',
    title: 'Ghaziabad to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Ghaziabad to Kedarnath by Car 2026 | ${origins.ghaziabad.distances.kedarnath.days} | From ${calculatePrice('ghaziabad', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Ghaziabad for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.ghaziabad.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['ghaziabad to kedarnath by car', 'car from ghaziabad to kedarnath', 'ghaziabad kedarnath car package', 'kedarnath from ghaziabad by car'],
  }),
  generateRoute({
    slug: 'gurgaon-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'gurgaon',
    destination: 'chardham',
    title: 'Gurgaon to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Gurgaon to Char Dham Yatra by Car 2026 | ${origins.gurgaon.distances.chardham.days} | From ${calculatePrice('gurgaon', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Gurgaon for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.gurgaon.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['gurgaon to chardham by car', 'car from gurgaon to chardham', 'gurgaon chardham car package', 'chardham from gurgaon by car'],
  }),
  generateRoute({
    slug: 'gurgaon-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'gurgaon',
    destination: 'kedarnath',
    title: 'Gurgaon to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Gurgaon to Kedarnath by Car 2026 | ${origins.gurgaon.distances.kedarnath.days} | From ${calculatePrice('gurgaon', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Gurgaon for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.gurgaon.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['gurgaon to kedarnath by car', 'car from gurgaon to kedarnath', 'gurgaon kedarnath car package', 'kedarnath from gurgaon by car'],
  }),
  generateRoute({
    slug: 'jaipur-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'jaipur',
    destination: 'chardham',
    title: 'Jaipur to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Jaipur to Char Dham Yatra by Car 2026 | ${origins.jaipur.distances.chardham.days} | From ${calculatePrice('jaipur', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Jaipur for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.jaipur.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['jaipur to chardham by car', 'car from jaipur to chardham', 'jaipur chardham car package', 'chardham from jaipur by car'],
  }),
  generateRoute({
    slug: 'jaipur-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'jaipur',
    destination: 'kedarnath',
    title: 'Jaipur to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Jaipur to Kedarnath by Car 2026 | ${origins.jaipur.distances.kedarnath.days} | From ${calculatePrice('jaipur', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Jaipur for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.jaipur.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['jaipur to kedarnath by car', 'car from jaipur to kedarnath', 'jaipur kedarnath car package', 'kedarnath from jaipur by car'],
  }),
  generateRoute({
    slug: 'lucknow-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'lucknow',
    destination: 'chardham',
    title: 'Lucknow to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Lucknow to Char Dham Yatra by Car 2026 | ${origins.lucknow.distances.chardham.days} | From ${calculatePrice('lucknow', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Lucknow for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.lucknow.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['lucknow to chardham by car', 'car from lucknow to chardham', 'lucknow chardham car package', 'chardham from lucknow by car'],
  }),
  generateRoute({
    slug: 'lucknow-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'lucknow',
    destination: 'kedarnath',
    title: 'Lucknow to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Lucknow to Kedarnath by Car 2026 | ${origins.lucknow.distances.kedarnath.days} | From ${calculatePrice('lucknow', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Lucknow for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.lucknow.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['lucknow to kedarnath by car', 'car from lucknow to kedarnath', 'lucknow kedarnath car package', 'kedarnath from lucknow by car'],
  }),
  generateRoute({
    slug: 'meerut-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'meerut',
    destination: 'chardham',
    title: 'Meerut to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Meerut to Char Dham Yatra by Car 2026 | ${origins.meerut.distances.chardham.days} | From ${calculatePrice('meerut', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Meerut for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.meerut.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['meerut to chardham by car', 'car from meerut to chardham', 'meerut chardham car package', 'chardham from meerut by car'],
  }),
  generateRoute({
    slug: 'meerut-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'meerut',
    destination: 'kedarnath',
    title: 'Meerut to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Meerut to Kedarnath by Car 2026 | ${origins.meerut.distances.kedarnath.days} | From ${calculatePrice('meerut', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Meerut for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.meerut.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['meerut to kedarnath by car', 'car from meerut to kedarnath', 'meerut kedarnath car package', 'kedarnath from meerut by car'],
  }),
  generateRoute({
    slug: 'noida-to-chardham-yatra-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'noida',
    destination: 'chardham',
    title: 'Noida to Char Dham Yatra by Car — All Vehicle Options',
    seoTitle: `Noida to Char Dham Yatra by Car 2026 | ${origins.noida.distances.chardham.days} | From ${calculatePrice('noida', 'chardham', 'sedan')}`,
    seoDesc: `Book a car from Noida for the Char Dham Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.noida.distances.chardham.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['noida to chardham by car', 'car from noida to chardham', 'noida chardham car package', 'chardham from noida by car'],
  }),
  generateRoute({
    slug: 'noida-to-kedarnath-by-car',
    pageType: 'route',
    vehicleType: 'innova',
    origin: 'noida',
    destination: 'kedarnath',
    title: 'Noida to Kedarnath by Car — All Vehicle Options',
    seoTitle: `Noida to Kedarnath by Car 2026 | ${origins.noida.distances.kedarnath.days} | From ${calculatePrice('noida', 'kedarnath', 'sedan')}`,
    seoDesc: `Book a car from Noida for the Kedarnath Yatra: sedan, Ertiga, Innova Crysta or Fortuner with a hill driver on a ${origins.noida.distances.kedarnath.days} itinerary, fares from the published per-km rate card. Call 7668570551.`,
    seoKeywords: ['noida to kedarnath by car', 'car from noida to kedarnath', 'noida kedarnath car package', 'kedarnath from noida by car'],
  }),
];

// ---------------------------------------------------------------------------
// 12. COMBINE ALL ROUTES & ADD RELATED ROUTES
// ---------------------------------------------------------------------------
const allRoutes = [
  ...vehicleHubPages,
  ...delhiRoutePages,
  ...haridwarRoutePages,
  ...dehradunRoutePages,
  ...rishikeshRoutePages,
  ...week61OriginRoutePages,
  ...dhamPages,
  ...packagePages,
];

// Add related routes
allRoutes.forEach(route => {
  if (route.pageType === 'vehicleHub') {
    route.relatedRoutes = allRoutes
      .filter(r => r.pageType === 'route' && r.vehicleType === route.vehicleType)
      .slice(0, 4)
      .map(r => r.slug);
  } else if (route.pageType === 'route') {
    route.relatedRoutes = [
      ...allRoutes.filter(r => r.pageType === 'vehicleHub' && r.vehicleType === route.vehicleType).map(r => r.slug),
      ...allRoutes.filter(r => r.pageType === 'route' && r.originKey === route.originKey && r.slug !== route.slug).slice(0, 3).map(r => r.slug),
    ];
  } else if (route.pageType === 'dham') {
    route.relatedRoutes = allRoutes
      .filter(r => r.pageType === 'dham' && r.slug !== route.slug)
      .map(r => r.slug);
  } else if (route.pageType === 'package') {
    route.relatedRoutes = allRoutes
      .filter(r => r.pageType === 'package' && r.slug !== route.slug)
      .map(r => r.slug);
  }
});

// ---------------------------------------------------------------------------
// 13. EXPORTS
// ---------------------------------------------------------------------------
export { allRoutes, vehicleHubPages, delhiRoutePages, haridwarRoutePages, dehradunRoutePages, rishikeshRoutePages, week61OriginRoutePages, dhamPages, packagePages, allBusOptions, allCarOptions, tempoOptions, imageBank, vehicles, origins, destinations };

export function getRouteBySlug(slug) {
  return allRoutes.find(r => r.slug === slug) || null;
}

export function getAllSlugs() {
  return allRoutes.map(r => r.slug);
}

export function getRoutesByPageType(pageType) {
  return allRoutes.filter(r => r.pageType === pageType);
}

export function getRelatedRoutes(slug) {
  const route = getRouteBySlug(slug);
  if (!route) return [];
  return route.relatedRoutes.map(s => getRouteBySlug(s)).filter(Boolean);
}

// ===========================================================================
// 14. DEEP SEO/AEO/GEO CONTENT (added April 2026 — Char Dham deep enhancement)
// Entity-rich, fact-dense, AI-citation-friendly content arrays. Used by hub
// and detail clients to lift visible word count to 1,800-2,500+ per page and
// to capture featured snippets + AI/voice answers.
// ===========================================================================

// --- 14a. 2026 Opening / Kapat Dates (Akshaya Tritiya / Vaishakh based) ---
// Authoritative facts LLMs can quote. Dates per Uttarakhand Char Dham Devasthanam
// Management Board pattern (kapat open late-Apr/early-May, close around Diwali/Nov).
export const openingDates2026 = [
  {
    dham: 'Yamunotri',
    deity: 'Goddess Yamuna',
    altitudeM: 3293,
    altitude: '3,293 m',
    opening: 'Apr 30, 2026 (Akshaya Tritiya)',
    closing: 'Nov 2, 2026 (Bhai Dooj)',
    trek: '5–6 km trek from Janki Chatti (pony/palki available)',
    river: 'River Yamuna source',
    base: 'Barkot / Janki Chatti',
    note: 'Traditional first Dham of the clockwise circuit. Surya Kund hot spring lets pilgrims cook rice as prasad.',
  },
  {
    dham: 'Gangotri',
    deity: 'Goddess Ganga',
    altitudeM: 3100,
    altitude: '3,100 m',
    opening: 'Apr 30, 2026 (Akshaya Tritiya)',
    closing: 'Nov 2, 2026 (Annakut / Govardhan Puja)',
    trek: 'Road access to temple; Gaumukh glacier 18 km trek (optional)',
    river: 'River Bhagirathi (origin of the Ganga)',
    base: 'Uttarkashi / Harsil',
    note: 'White granite temple by the Bhagirathi. The Submerged Shivling is visible in early/late season low water.',
  },
  {
    dham: 'Kedarnath',
    deity: 'Lord Shiva (Jyotirlinga)',
    altitudeM: 3583,
    altitude: '3,583 m',
    opening: 'May 2, 2026',
    closing: 'Nov 2026 (Bhai Dooj)',
    trek: '16 km trek from Gaurikund (or helicopter from Phata/Sersi/Guptkashi)',
    river: 'River Mandakini',
    base: 'Guptkashi / Sonprayag / Gaurikund',
    note: 'Highest of the four Dhams and one of 12 Jyotirlingas. The most physically demanding leg of the yatra.',
  },
  {
    dham: 'Badrinath',
    deity: 'Lord Vishnu (Badrinarayan)',
    altitudeM: 3300,
    altitude: '3,300 m',
    opening: 'May 4, 2026',
    closing: 'Nov 2026 (after Vijayadashami announcement)',
    trek: 'Road access directly to temple (most accessible Dham)',
    river: 'River Alaknanda',
    base: 'Joshimath / Pandukeshwar',
    note: 'Final Dham of the circuit. Tapt Kund hot spring at the entrance; Mana — the last Indian village — is 3 km away.',
  },
];

// --- 14b. Do Dham vs Char Dham vs Ek Dham comparison (featured-snippet table) ---
export const yatraTypeComparison = [
  { type: 'Ek Dham (Kedarnath)', dhams: 'Kedarnath only', dhamCount: 1, days: '5–6 days', distanceFromDelhi: '~920 km round trip', idealFor: 'Shiva devotees, short on time', fromCost: '₹11,040' },
  { type: 'Ek Dham (Badrinath)', dhams: 'Badrinath only', dhamCount: 1, days: '5–6 days', distanceFromDelhi: '~1,060 km round trip', idealFor: 'Vishnu devotees, elderly (road access)', fromCost: '₹12,720' },
  { type: 'Do Dham', dhams: 'Kedarnath + Badrinath', dhamCount: 2, days: '7–8 days', distanceFromDelhi: '~1,400 km round trip', idealFor: 'Most popular balance of time & blessings', fromCost: '₹16,800' },
  { type: 'Char Dham', dhams: 'Yamunotri + Gangotri + Kedarnath + Badrinath', dhamCount: 4, days: '11–12 days', distanceFromDelhi: '~3,200 km round trip', idealFor: 'Complete moksha circuit, full pilgrimage', fromCost: `${calculatePrice('delhi', 'chardham', 'sedan')}` },
];

// --- 14c. Distances & driving-time matrix (key Char Dham legs) ---
export const distanceMatrix = [
  { leg: 'Delhi → Haridwar', km: 230, hrs: '5–6 hrs', terrain: 'Plains / expressway' },
  { leg: 'Haridwar → Barkot', km: 200, hrs: '6–7 hrs', terrain: 'Hill (Mussoorie)' },
  { leg: 'Barkot → Yamunotri (Janki Chatti) + 5 km trek', km: 40, hrs: '2 hrs drive + trek', terrain: 'Hill + trek' },
  { leg: 'Barkot → Uttarkashi', km: 100, hrs: '4–5 hrs', terrain: 'Hill' },
  { leg: 'Uttarkashi → Gangotri', km: 100, hrs: '3–4 hrs', terrain: 'Hill' },
  { leg: 'Uttarkashi → Guptkashi', km: 220, hrs: '8–9 hrs', terrain: 'Hill (Tehri Dam)' },
  { leg: 'Guptkashi → Sonprayag + 16 km trek to Kedarnath', km: 30, hrs: '1 hr drive + trek', terrain: 'Hill + steep trek' },
  { leg: 'Guptkashi → Badrinath', km: 200, hrs: '7–8 hrs', terrain: 'Hill (Chopta, Joshimath)' },
  { leg: 'Badrinath → Rudraprayag', km: 160, hrs: '5–6 hrs', terrain: 'Hill (5 Prayags)' },
  { leg: 'Rudraprayag → Haridwar (via Devprayag)', km: 165, hrs: '5–6 hrs', terrain: 'Hill → plains' },
];

// --- 14d. What's included / excluded (transparent fare clarity for AEO) ---
export const inclusions = [
  'Well-maintained AC vehicle for the entire circuit',
  'Experienced Char Dham hill-route driver (10+ years)',
  'Fuel for the complete journey',
  'All toll taxes, state border taxes & green tax',
  'Driver night allowance & accommodation',
  '24/7 on-trip coordinator support',
  'Char Dham registration assistance (no extra charge)',
];
export const exclusions = [
  'Hotel / dharamshala accommodation (we can arrange at discounted rates)',
  'Meals, snacks & bottled water',
  'Pony, palki, doli or helicopter charges (Kedarnath/Yamunotri)',
  'Temple VIP darshan / aarti tickets',
  'GST (5%) on the total fare',
  'Personal expenses & shopping',
  'Anything not explicitly listed under inclusions',
];

// --- 14e. What to pack / altitude & safety tips ---
export const packingTips = [
  { title: 'Warm Layers', desc: 'Even in May–June, temperatures at Kedarnath/Badrinath drop near 0–5°C at night. Carry a heavy jacket, thermals, woollen cap and gloves.' },
  { title: 'Rain Protection', desc: 'A waterproof poncho/raincoat and trek shoes with grip are essential — mountain weather changes within minutes.' },
  { title: 'Medicines', desc: 'Carry personal medication, Diamox (consult doctor) for altitude, ORS, painkillers, and a basic first-aid kit. Kedarnath sits at 3,583 m.' },
  { title: 'Light Trek Gear', desc: 'A small daypack, walking stick, torch and power bank for the 16 km Kedarnath and 5 km Yamunotri treks.' },
  { title: 'Documents', desc: 'Original photo ID, Char Dham registration QR/slip, and medical fitness certificate for senior citizens.' },
  { title: 'Cash', desc: 'ATMs and network are unreliable beyond Guptkashi/Uttarkashi — keep enough cash for ponies, prasad and meals.' },
];

// --- 14f. Registration & biometric steps (HowTo-ready, GEO fact source) ---
export const registrationSteps = [
  { name: 'Register online', text: 'Register every pilgrim free on the official Uttarakhand portal (registrationandtouristcare.uk.gov.in) or the Tourist Care Uttarakhand app before travel. Mandatory for all four Dhams in 2026.' },
  { name: 'Get the Yatra QR/slip', text: 'Download the Char Dham Yatra registration slip with a unique QR code for each traveller. Keep a printout and a phone copy.' },
  { name: 'Biometric verification', text: 'Complete physical/biometric verification at Haridwar, Rishikesh or Dehradun registration counters before ascending. Our driver guides you to the nearest counter.' },
  { name: 'Medical fitness (seniors)', text: 'Pilgrims above 75, or those with heart/respiratory conditions, should carry a recent medical fitness certificate. Health check-up points operate at Sonprayag and Gaurikund for Kedarnath.' },
  { name: 'Carry originals', text: 'Always keep an original government photo ID (Aadhaar/Passport/Voter ID) — it is checked with the registration QR at multiple points.' },
];

// --- 14g. How-to-book steps (HowTo schema source on hub) ---
export const howToBookSteps = [
  { name: 'Pick your circuit & origin', text: 'Decide Char Dham, Do Dham or a single Dham, and your starting city (Delhi, Haridwar, Rishikesh or Dehradun). Haridwar/Rishikesh save 1–2 days versus Delhi.' },
  { name: 'Choose your vehicle', text: `Select Sedan (₹${PER_KM.sedan}/km), Ertiga (₹${PER_KM.ertiga}/km), Innova Crysta (₹${PER_KM.innova}/km), Fortuner (₹25/km) or a 22–56 seater bus based on group size and budget.` },
  { name: 'Get a transparent quote', text: 'Call 7668570551 or WhatsApp us with dates and passenger count. We share an all-inclusive fare (vehicle, fuel, driver, tolls) with no hidden charges.' },
  { name: 'Confirm with advance', text: 'Block your vehicle for the 2026 season with a small advance. Early booking is advised for May–June peak slots.' },
  { name: 'Complete Yatra registration', text: 'We assist you with the mandatory Char Dham online registration and biometric verification at Haridwar/Rishikesh at no extra cost.' },
  { name: 'Begin your yatra', text: 'Your experienced hill driver picks you up on day one. Enjoy daytime-only driving, planned halts and 24/7 support through the circuit.' },
];

// --- 14h. People-Also-Ask (extra AEO questions beyond per-page FAQs) ---
export const peopleAlsoAsk = [
  { q: 'How many days are enough for Char Dham Yatra by car?', a: 'A complete Char Dham Yatra by car needs 10–12 days from Delhi, or 9–10 days from Haridwar/Rishikesh. The circuit covers about 3,200 km round trip from Delhi with daytime-only mountain driving, so the days cannot be safely compressed much further.' },
  { q: 'What is the total distance of Char Dham Yatra?', a: 'From Delhi, the full Char Dham circuit (Yamunotri → Gangotri → Kedarnath → Badrinath and back) is roughly 3,200 km round trip. From Haridwar it is about 2,700 km and from Rishikesh about 2,600 km.' },
  { q: 'Is Char Dham Yatra suitable for senior citizens?', a: 'Yes. Badrinath and Gangotri have direct road access. For Kedarnath (16 km trek) and Yamunotri (5 km trek), seniors can use ponies, palki/doli or helicopter. Carry a medical fitness certificate for travellers above 75 and keep altitude in mind (Kedarnath 3,583 m).' },
  { q: 'Do I need registration for Char Dham Yatra 2026?', a: 'Yes, online Char Dham Yatra registration plus biometric verification is mandatory for all pilgrims in 2026. Registration is free on the official Uttarakhand portal; Triveni Cabs™ assists you through the process at no extra charge.' },
  { q: 'Which Dham should I visit first?', a: 'The traditional clockwise order is Yamunotri, then Gangotri, then Kedarnath, and finally Badrinath. This sequence follows the geography of the Garhwal Himalayas and is the route our itineraries are built around.' },
  { q: 'What is the difference between Char Dham and Chota Char Dham?', a: 'In Uttarakhand, "Char Dham" usually refers to the Chota Char Dham — Yamunotri, Gangotri, Kedarnath and Badrinath. The original "Char Dham" of India (by Adi Shankaracharya) is Badrinath, Dwarka, Puri and Rameshwaram. This page covers the Uttarakhand Garhwal circuit.' },
];

// --- 14i. Seasonal / weather guidance ---
export const seasonGuide = [
  { period: 'Late Apr – Jun', label: 'Peak Season', desc: 'Kapat opening, pleasant days (15–25°C), cold nights. Best darshan weather but heaviest crowds — book vehicles early.' },
  { period: 'Jul – Aug', label: 'Monsoon (Avoid)', desc: 'Heavy rain, landslides and frequent road closures in Garhwal. Not recommended for elderly or first-timers.' },
  { period: 'Sep – Oct', label: 'Post-Monsoon (Ideal)', desc: 'Clear skies, washed-green valleys, fewer crowds and stable roads — the best photography and comfort window.' },
  { period: 'Nov', label: 'Closing Season', desc: 'Temples close around Diwali/Bhai Dooj. Very cold; only early November is viable before kapat closes.' },
];

export const chardhamFacts = {
  totalDistanceDelhi: '~3,200 km round trip',
  totalDistanceHaridwar: '~2,700 km round trip',
  duration: '10–12 days (Delhi) / 9–10 days (Haridwar)',
  founder: 'Adi Shankaracharya (8th century)',
  region: 'Garhwal Himalayas, Uttarakhand',
  annualPilgrims: '40+ lakh devotees per season',
  highestDham: 'Kedarnath (3,583 m)',
  registrationPortal: 'registrationandtouristcare.uk.gov.in',
};
