import { groupDigits, fareFor, PER_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { taxiFareFaqs } from './taxiFareFaqs';
// src/utilis/taxiFareData.js - Complete data for 18 city taxi fare pages
// Base Rates: Sedan ₹11/km, SUV ₹15/km, Tempo ₹24/km | Minimum Fare: ₹300

function generateFaqs(city, baseFare, comparisonWithOla) {
  if (!comparisonWithOla) {
    return [
      { question: `What is the taxi fare per km in ${city}?`, answer: `Taxi fare in ${city} starts at ₹${groupDigits(baseFare.sedan)}/km for an AC Sedan, ₹${groupDigits(baseFare.suv)}/km for SUV (Innova/Ertiga), and ₹${groupDigits(baseFare.tempo)}/km for Tempo Traveller, with no surge pricing.` },
      { question: `Are there any hidden charges in ${city} taxi fare?`, answer: `No hidden charges with Triveni Cabs™. Our fare includes driver allowance, fuel, and AC. Only toll charges and state tax (if applicable) are extra at actual. We don't charge booking fees, convenience fees, or peak-hour surcharges.` },
      { question: `What types of cabs are available in ${city}?`, answer: `We offer three vehicle categories in ${city}: Sedan (Swift Dzire/Etios) at ₹${groupDigits(baseFare.sedan)}/km, SUV (Innova/Ertiga) at ₹${groupDigits(baseFare.suv)}/km, and Tempo Traveller (12-20 seater) at ₹${groupDigits(baseFare.tempo)}/km. All vehicles are AC, GPS-tracked, and well-maintained.` },
      { question: `How do I book a taxi in ${city}?`, answer: `Call Triveni Cabs™ at 7668570551 or WhatsApp us. Book directly for a flat per-km rate with no surge pricing.` },
    ];
  }
  return [
    { question: `What is the taxi fare per km in ${city}?`, answer: `Taxi fare in ${city} starts at ₹${groupDigits(baseFare.sedan)}/km for an AC Sedan, ₹${groupDigits(baseFare.suv)}/km for SUV (Innova/Ertiga), and ₹${groupDigits(baseFare.tempo)}/km for Tempo Traveller. Triveni Cabs™ offers the most affordable rates with no surge pricing, unlike Ola/Uber that charge ${comparisonWithOla.ola}.` },
    { question: `How much does a cab cost for a full day in ${city}?`, answer: `A full-day cab (8 hrs/80 km) in ${city} costs approximately ₹2,000-2,500 for Sedan, ₹2,800-3,500 for SUV. Extra km is charged at ₹${groupDigits(baseFare.sedan)}/km (Sedan) or ₹${groupDigits(baseFare.suv)}/km (SUV). Toll and parking extra at actual.` },
    { question: `Is Triveni Cabs™ cheaper than Ola/Uber in ${city}?`, answer: `Yes, Triveni Cabs™ is significantly cheaper. We charge ₹${groupDigits(baseFare.sedan)}/km for Sedan vs Ola/Uber's ${comparisonWithOla.ola}. That's a savings of up to ${comparisonWithOla.savings} on every ride. Plus, we have no surge pricing during peak hours or rain.` },
    { question: `Are there any hidden charges in ${city} taxi fare?`, answer: `No hidden charges with Triveni Cabs™. Our fare includes driver allowance, fuel, and AC. Only toll charges and state tax (if applicable) are extra at actual. We don't charge booking fees, convenience fees, or peak-hour surcharges.` },
    { question: `What types of cabs are available in ${city}?`, answer: `We offer three vehicle categories in ${city}: Sedan (Swift Dzire/Etios) at ₹${groupDigits(baseFare.sedan)}/km, SUV (Innova/Ertiga) at ₹${groupDigits(baseFare.suv)}/km, and Tempo Traveller (12-20 seater) at ₹${groupDigits(baseFare.tempo)}/km. All vehicles are AC, GPS-tracked, and well-maintained.` },
    { question: `How do I book the cheapest taxi in ${city}?`, answer: `Call Triveni Cabs™ at 7668570551 or WhatsApp us for the cheapest taxi in ${city}. Book directly to avoid app commissions. We offer flat rates with no surge pricing, making us ${comparisonWithOla.savings} cheaper than ride-hailing apps on average.` },
  ];
}

// Week 61 (9 Dec 2026): the fifteen phase-1 cities carry no typed figure.
//   RATE_CARD     the per-km rates read from pricing.js rather than retyped.
//   MINIMUM_FARE  the minimum this family has always published (every earlier
//                 record types it as 300); one constant so it cannot drift.
//   SURCHARGES    the surcharge policy every earlier record carries verbatim.
//   pointToPoint  a journey under the local threshold is priced on this page's
//                 own terms (the sedan rate with the minimum); anything longer
//                 goes through the fare engine, which applies the 300 km
//                 outstation minimum. No competitor comparison is written for
//                 these cities; the template hides that block when it is absent.
const RATE_CARD = { sedan: PER_KM.sedan, suv: PER_KM.suv, tempo: PER_KM.tempo };
const MINIMUM_FARE = 300;
const SURCHARGES = { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" };
const pointToPoint = (km) => (km < LOCAL_PACKAGE.thresholdKm ? Math.max(MINIMUM_FARE, km * PER_KM.sedan) : fareFor(km, 'sedan').amount);

function createCity({ slug, city, baseFare, minimumFare, surcharges, popularFares, comparisonWithOla, relatedCities }) {
  return {
    slug,
    city,
    baseFare,
    minimumFare,
    surcharges,
    popularFares,
    comparisonWithOla,
    relatedCities: relatedCities || [],
    faqs: generateFaqs(city, baseFare, comparisonWithOla),
  };
}

export const taxiFareCities = {
  "delhi": createCity({
    slug: "delhi", city: "Delhi",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Connaught Place", to: "IGI Airport", distance: 18, fare: 450 },
      { from: "Delhi Station", to: "Noida Sector 62", distance: 28, fare: 550 },
      { from: "Karol Bagh", to: "Gurgaon Cyber City", distance: 32, fare: 600 },
      { from: "Dwarka", to: "India Gate", distance: 25, fare: 500 },
      { from: "Rohini", to: "Saket Mall", distance: 22, fare: 480 },
      { from: "Lajpat Nagar", to: "Chandni Chowk", distance: 12, fare: 350 },
      { from: "Nehru Place", to: "Pitampura", distance: 28, fare: 550 },
      { from: "Vasant Kunj", to: "Red Fort", distance: 24, fare: 500 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["noida", "gurgaon", "agra", "jaipur"],
  }),

  "agra": createCity({
    slug: "agra", city: "Agra",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Taj Mahal", to: "Agra Fort", distance: 4, fare: 300 },
      { from: "Agra Cantt Station", to: "Taj Mahal", distance: 6, fare: 300 },
      { from: "Agra City", to: "Fatehpur Sikri", distance: 40, fare: 500 },
      { from: "Taj Mahal", to: "Mehtab Bagh", distance: 3, fare: 300 },
      { from: "Agra", to: "Mathura", distance: 58, fare: 650 },
      { from: "Idgah Bus Stand", to: "Sikandra", distance: 10, fare: 350 },
      { from: "Dayalbagh", to: "Taj Mahal", distance: 8, fare: 300 },
      { from: "Agra Cantt", to: "Etmad-ud-Daulah", distance: 5, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["delhi", "jaipur", "lucknow", "varanasi"],
  }),

  "jaipur": createCity({
    slug: "jaipur", city: "Jaipur",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Jaipur Station", to: "Amber Fort", distance: 14, fare: 350 },
      { from: "Hawa Mahal", to: "City Palace", distance: 1, fare: 300 },
      { from: "Jaipur Airport", to: "MI Road", distance: 12, fare: 350 },
      { from: "Sindhi Camp", to: "Nahargarh Fort", distance: 15, fare: 380 },
      { from: "Mansarovar", to: "Johari Bazaar", distance: 10, fare: 320 },
      { from: "Jaipur", to: "Ajmer", distance: 135, fare: 1500 },
      { from: "Vaishali Nagar", to: "Jal Mahal", distance: 8, fare: 300 },
      { from: "Tonk Road", to: "Albert Hall Museum", distance: 6, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹15-19/km", triveni: "₹11/km", savings: "35%" },
    relatedCities: ["delhi", "agra", "udaipur", "jodhpur"],
  }),

  "chandigarh": createCity({
    slug: "chandigarh", city: "Chandigarh",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Sector 17", to: "Rock Garden", distance: 4, fare: 300 },
      { from: "Chandigarh Station", to: "Sukhna Lake", distance: 8, fare: 300 },
      { from: "ISBT 43", to: "Elante Mall", distance: 5, fare: 300 },
      { from: "Chandigarh Airport", to: "Sector 35", distance: 12, fare: 350 },
      { from: "Mohali", to: "Panchkula", distance: 18, fare: 400 },
      { from: "Sector 22", to: "Rose Garden", distance: 3, fare: 300 },
      { from: "Chandigarh", to: "Pinjore Gardens", distance: 22, fare: 450 },
      { from: "IT Park", to: "Sector 9", distance: 7, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹14-17/km", triveni: "₹11/km", savings: "28%" },
    relatedCities: ["delhi", "shimla", "manali", "amritsar"],
  }),

  "lucknow": createCity({
    slug: "lucknow", city: "Lucknow",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Hazratganj", to: "Bara Imambara", distance: 5, fare: 300 },
      { from: "Lucknow Station", to: "Gomti Nagar", distance: 10, fare: 320 },
      { from: "Amausi Airport", to: "Hazratganj", distance: 16, fare: 380 },
      { from: "Aminabad", to: "Ambedkar Park", distance: 8, fare: 300 },
      { from: "Charbagh", to: "Lucknow Zoo", distance: 6, fare: 300 },
      { from: "Gomti Nagar", to: "Rumi Darwaza", distance: 12, fare: 350 },
      { from: "Indira Nagar", to: "British Residency", distance: 9, fare: 310 },
      { from: "Alambagh", to: "Dilkusha Garden", distance: 14, fare: 360 },
    ],
    comparisonWithOla: { ola: "₹13-17/km", triveni: "₹11/km", savings: "25%" },
    relatedCities: ["varanasi", "agra", "delhi", "amritsar"],
  }),

  "varanasi": createCity({
    slug: "varanasi", city: "Varanasi",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Varanasi Cantt", to: "Dashashwamedh Ghat", distance: 6, fare: 300 },
      { from: "Varanasi Airport", to: "Assi Ghat", distance: 28, fare: 550 },
      { from: "Sarnath", to: "Kashi Vishwanath", distance: 12, fare: 350 },
      { from: "BHU", to: "Manikarnika Ghat", distance: 5, fare: 300 },
      { from: "Varanasi Junction", to: "Sarnath", distance: 10, fare: 320 },
      { from: "Lanka", to: "Ramnagar Fort", distance: 14, fare: 360 },
      { from: "Sigra", to: "Tulsi Manas Mandir", distance: 4, fare: 300 },
      { from: "Godowlia", to: "Sankat Mochan Temple", distance: 3, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["lucknow", "agra", "delhi", "haridwar"],
  }),

  "amritsar": createCity({
    slug: "amritsar", city: "Amritsar",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Golden Temple", to: "Wagah Border", distance: 32, fare: 600 },
      { from: "Amritsar Station", to: "Golden Temple", distance: 3, fare: 300 },
      { from: "Amritsar Airport", to: "City Center", distance: 12, fare: 350 },
      { from: "Hall Bazaar", to: "Jallianwala Bagh", distance: 1, fare: 300 },
      { from: "Amritsar", to: "Durgiana Temple", distance: 4, fare: 300 },
      { from: "Raja Sansi", to: "Partition Museum", distance: 14, fare: 360 },
      { from: "Amritsar", to: "Pul Kanjri", distance: 25, fare: 500 },
      { from: "Bus Stand", to: "Maharaja Ranjit Singh Museum", distance: 5, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["chandigarh", "delhi", "shimla", "manali"],
  }),

  "haridwar": createCity({
    slug: "haridwar", city: "Haridwar",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Har Ki Pauri", to: "Mansa Devi Temple", distance: 3, fare: 300 },
      { from: "Haridwar Station", to: "Chandi Devi Temple", distance: 6, fare: 300 },
      { from: "Haridwar", to: "Rishikesh", distance: 25, fare: 400 },
      { from: "Haridwar", to: "Rajaji National Park", distance: 10, fare: 320 },
      { from: "Har Ki Pauri", to: "Shantikunj Ashram", distance: 5, fare: 300 },
      { from: "Haridwar Bus Stand", to: "Daksha Mahadev Temple", distance: 4, fare: 300 },
      { from: "Haridwar", to: "Neelkanth Mahadev", distance: 32, fare: 600 },
      { from: "Haridwar", to: "Lakshman Jhula", distance: 28, fare: 550 },
    ],
    comparisonWithOla: { ola: "₹14-17/km", triveni: "₹11/km", savings: "28%" },
    relatedCities: ["rishikesh", "dehradun", "delhi", "mussoorie"],
  }),

  "dehradun": createCity({
    slug: "dehradun", city: "Dehradun",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Dehradun Station", to: "Robbers Cave", distance: 9, fare: 310 },
      { from: "Clock Tower", to: "Sahastradhara", distance: 14, fare: 360 },
      { from: "Dehradun", to: "Mussoorie", distance: 35, fare: 500 },
      { from: "ISBT Dehradun", to: "Forest Research Institute", distance: 6, fare: 300 },
      { from: "Jolly Grant Airport", to: "Dehradun City", distance: 30, fare: 500 },
      { from: "Rajpur Road", to: "Tapkeshwar Temple", distance: 7, fare: 300 },
      { from: "Dehradun", to: "Haridwar", distance: 52, fare: 600 },
      { from: "Dehradun", to: "Rishikesh", distance: 45, fare: 550 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["haridwar", "rishikesh", "mussoorie", "delhi"],
  }),

  "shimla": createCity({
    slug: "shimla", city: "Shimla",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Mall Road", to: "Kufri", distance: 16, fare: 380 },
      { from: "Shimla Station", to: "The Ridge", distance: 2, fare: 300 },
      { from: "Shimla", to: "Narkanda", distance: 65, fare: 720 },
      { from: "Lakkar Bazaar", to: "Jakhoo Temple", distance: 3, fare: 300 },
      { from: "ISBT Shimla", to: "Christ Church", distance: 4, fare: 300 },
      { from: "Shimla", to: "Chail", distance: 45, fare: 550 },
      { from: "Shimla", to: "Mashobra", distance: 12, fare: 350 },
      { from: "Shimla", to: "Naldehra Golf Course", distance: 22, fare: 450 },
    ],
    comparisonWithOla: { ola: "₹16-22/km", triveni: "₹11/km", savings: "40%" },
    relatedCities: ["manali", "chandigarh", "delhi", "dehradun"],
  }),

  "manali": createCity({
    slug: "manali", city: "Manali",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Mall Road Manali", to: "Solang Valley", distance: 14, fare: 360 },
      { from: "Manali", to: "Rohtang Pass", distance: 51, fare: 600 },
      { from: "Old Manali", to: "Hadimba Temple", distance: 3, fare: 300 },
      { from: "Manali Bus Stand", to: "Vashisht Temple", distance: 4, fare: 300 },
      { from: "Manali", to: "Atal Tunnel", distance: 25, fare: 480 },
      { from: "Manali", to: "Kullu", distance: 40, fare: 500 },
      { from: "Manali", to: "Naggar Castle", distance: 22, fare: 450 },
      { from: "Manali", to: "Manikaran", distance: 80, fare: 900 },
    ],
    comparisonWithOla: { ola: "₹18-25/km", triveni: "₹11/km", savings: "45%" },
    relatedCities: ["shimla", "chandigarh", "delhi", "rishikesh"],
  }),

  "udaipur": createCity({
    slug: "udaipur", city: "Udaipur",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "City Palace", to: "Lake Pichola", distance: 1, fare: 300 },
      { from: "Udaipur Station", to: "Fateh Sagar Lake", distance: 5, fare: 300 },
      { from: "Udaipur Airport", to: "City Center", distance: 22, fare: 450 },
      { from: "Udaipur", to: "Kumbhalgarh Fort", distance: 85, fare: 950 },
      { from: "Haldighati", to: "Udaipur", distance: 40, fare: 500 },
      { from: "Udaipur", to: "Ranakpur Jain Temple", distance: 95, fare: 1050 },
      { from: "Saheliyon Ki Bari", to: "Jagdish Temple", distance: 3, fare: 300 },
      { from: "Udaipur", to: "Nathdwara", distance: 48, fare: 550 },
    ],
    comparisonWithOla: { ola: "₹15-20/km", triveni: "₹11/km", savings: "35%" },
    relatedCities: ["jaipur", "jodhpur", "delhi", "agra"],
  }),

  "jodhpur": createCity({
    slug: "jodhpur", city: "Jodhpur",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Mehrangarh Fort", to: "Jaswant Thada", distance: 1, fare: 300 },
      { from: "Jodhpur Station", to: "Clock Tower", distance: 3, fare: 300 },
      { from: "Jodhpur Airport", to: "City Center", distance: 5, fare: 300 },
      { from: "Jodhpur", to: "Osian Temple", distance: 65, fare: 720 },
      { from: "Umaid Bhawan Palace", to: "Mandore Garden", distance: 10, fare: 320 },
      { from: "Jodhpur", to: "Jaisalmer", distance: 285, fare: 3150 },
      { from: "Sardar Market", to: "Rao Jodha Park", distance: 2, fare: 300 },
      { from: "Jodhpur", to: "Mount Abu", distance: 265, fare: 2920 },
    ],
    comparisonWithOla: { ola: "₹15-19/km", triveni: "₹11/km", savings: "33%" },
    relatedCities: ["jaipur", "udaipur", "delhi", "agra"],
  }),

  "rishikesh": createCity({
    slug: "rishikesh", city: "Rishikesh",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Ram Jhula", to: "Laxman Jhula", distance: 3, fare: 300 },
      { from: "Rishikesh Station", to: "Triveni Ghat", distance: 2, fare: 300 },
      { from: "Rishikesh", to: "Haridwar", distance: 25, fare: 400 },
      { from: "Rishikesh", to: "Neelkanth Mahadev", distance: 32, fare: 600 },
      { from: "Tapovan", to: "Beatles Ashram", distance: 5, fare: 300 },
      { from: "Rishikesh", to: "Shivpuri (Rafting)", distance: 16, fare: 380 },
      { from: "Rishikesh", to: "Dehradun", distance: 45, fare: 550 },
      { from: "Rishikesh Bus Stand", to: "Parmarth Niketan", distance: 4, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹15-20/km", triveni: "₹11/km", savings: "35%" },
    relatedCities: ["haridwar", "dehradun", "mussoorie", "delhi"],
  }),

  "nainital": createCity({
    slug: "nainital", city: "Nainital",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Naini Lake", to: "Snow View Point", distance: 3, fare: 300 },
      { from: "Tallital", to: "Naina Devi Temple", distance: 2, fare: 300 },
      { from: "Nainital", to: "Bhimtal", distance: 22, fare: 450 },
      { from: "Mall Road", to: "Tiffin Top", distance: 4, fare: 300 },
      { from: "Nainital", to: "Mukteshwar", distance: 52, fare: 600 },
      { from: "Nainital", to: "Ranikhet", distance: 60, fare: 680 },
      { from: "Nainital Bus Stand", to: "Eco Cave Gardens", distance: 2, fare: 300 },
      { from: "Nainital", to: "Corbett National Park", distance: 65, fare: 720 },
    ],
    comparisonWithOla: { ola: "₹16-22/km", triveni: "₹11/km", savings: "40%" },
    relatedCities: ["delhi", "mussoorie", "rishikesh", "dehradun"],
  }),

  "mussoorie": createCity({
    slug: "mussoorie", city: "Mussoorie",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Mall Road", to: "Kempty Falls", distance: 15, fare: 370 },
      { from: "Library Point", to: "Lal Tibba", distance: 6, fare: 300 },
      { from: "Mussoorie", to: "Dehradun", distance: 35, fare: 500 },
      { from: "Picture Palace", to: "Gun Hill", distance: 2, fare: 300 },
      { from: "Mussoorie", to: "Dhanaulti", distance: 30, fare: 480 },
      { from: "Mussoorie", to: "Haridwar", distance: 82, fare: 910 },
      { from: "Cloud End", to: "Camel Back Road", distance: 5, fare: 300 },
      { from: "Mussoorie Bus Stand", to: "Company Garden", distance: 3, fare: 300 },
    ],
    comparisonWithOla: { ola: "₹18-24/km", triveni: "₹11/km", savings: "45%" },
    relatedCities: ["dehradun", "haridwar", "rishikesh", "delhi"],
  }),

  "noida": createCity({
    slug: "noida", city: "Noida",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Sector 18", to: "IGI Airport", distance: 38, fare: 650 },
      { from: "Sector 62", to: "Connaught Place", distance: 25, fare: 500 },
      { from: "Noida Expressway", to: "DLF Mall of India", distance: 8, fare: 300 },
      { from: "Sector 15", to: "Greater Noida", distance: 25, fare: 500 },
      { from: "Noida City Centre", to: "Worlds of Wonder", distance: 3, fare: 300 },
      { from: "Sector 137", to: "Botanical Garden", distance: 12, fare: 350 },
      { from: "Sector 50", to: "Gurgaon Cyber Hub", distance: 45, fare: 700 },
      { from: "Noida", to: "Agra", distance: 200, fare: 2200 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["ghaziabad", "delhi", "gurgaon", "agra"],
  }),

  "gurgaon": createCity({
    slug: "gurgaon", city: "Gurgaon",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Cyber City", to: "IGI Airport", distance: 18, fare: 400 },
      { from: "MG Road", to: "Connaught Place", distance: 30, fare: 580 },
      { from: "Sohna Road", to: "Ambience Mall", distance: 10, fare: 320 },
      { from: "Golf Course Road", to: "Sector 29", distance: 5, fare: 300 },
      { from: "DLF Phase 3", to: "Huda City Centre", distance: 4, fare: 300 },
      { from: "Gurgaon", to: "Jaipur", distance: 250, fare: 2750 },
      { from: "Sector 56", to: "Kingdom of Dreams", distance: 8, fare: 300 },
      { from: "Manesar", to: "Cyber Hub", distance: 15, fare: 370 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["delhi", "noida", "ghaziabad", "jaipur"],
  }),

  "ghaziabad": createCity({
    slug: "ghaziabad", city: "Ghaziabad",
    baseFare: { sedan: 11, suv: 15, tempo: 24 },
    minimumFare: 300,
    surcharges: { night: "25% after 11 PM", holiday: "10%", airport: "₹100 pickup fee" },
    popularFares: [
      { from: "Indirapuram (Shipra Mall)", to: "IGI Airport T3", distance: 36, fare: 650 },
      { from: "Mohan Nagar, Sahibabad", to: "New Delhi Railway Station", distance: 20, fare: 450 },
      { from: "Vaishali Metro", to: "Connaught Place", distance: 18, fare: 420 },
      { from: "Kaushambi", to: "Anand Vihar Terminal", distance: 4, fare: 300 },
      { from: "Raj Nagar Extension", to: "Noida Sector 62", distance: 22, fare: 480 },
      { from: "Vasundhara", to: "Hindon Domestic Airport", distance: 9, fare: 320 },
      { from: "Crossings Republik", to: "Greater Noida Pari Chowk", distance: 26, fare: 520 },
      { from: "Ghaziabad", to: "Haridwar (via Delhi-Meerut Expy)", distance: 195, fare: 2450 },
    ],
    comparisonWithOla: { ola: "₹14-18/km", triveni: "₹11/km", savings: "30%" },
    relatedCities: ["noida", "delhi", "gurgaon", "haridwar"],
  }),
  // Week 61, phase 1. Distances: cityRoutesData Ajmer. Fares are not typed (see pointToPoint).
  "ajmer": createCity({
    slug: "ajmer", city: "Ajmer",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Ajmer", to: "Pushkar", distance: 15, fare: pointToPoint(15) },
      { from: "Ajmer", to: "Kishangarh", distance: 27, fare: pointToPoint(27) },
      { from: "Ajmer", to: "Bhilwara", distance: 130, fare: pointToPoint(130) },
      { from: "Ajmer", to: "Jaipur", distance: 135, fare: pointToPoint(135) },
      { from: "Ajmer", to: "Jodhpur", distance: 210, fare: pointToPoint(210) },
      { from: "Ajmer", to: "Udaipur", distance: 265, fare: pointToPoint(265) },
      { from: "Ajmer", to: "Agra", distance: 375, fare: pointToPoint(375) },
      { from: "Ajmer", to: "Delhi", distance: 405, fare: pointToPoint(405) },
    ],
    relatedCities: ["jaipur", "pushkar", "udaipur", "jodhpur"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Ayodhya and outstationCityData ayodhya. Fares are not typed (see pointToPoint).
  "ayodhya": createCity({
    slug: "ayodhya", city: "Ayodhya",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Ayodhya", to: "Lucknow", distance: 135, fare: pointToPoint(135) },
      { from: "Ayodhya", to: "Gorakhpur", distance: 140, fare: pointToPoint(140) },
      { from: "Ayodhya", to: "Prayagraj", distance: 165, fare: pointToPoint(165) },
      { from: "Ayodhya", to: "Naimisharanya", distance: 175, fare: pointToPoint(175) },
      { from: "Ayodhya", to: "Varanasi", distance: 200, fare: pointToPoint(200) },
      { from: "Ayodhya", to: "Kanpur", distance: 220, fare: pointToPoint(220) },
      { from: "Ayodhya", to: "Agra", distance: 555, fare: pointToPoint(555) },
      { from: "Ayodhya", to: "Delhi", distance: 690, fare: pointToPoint(690) },
    ],
    relatedCities: ["lucknow", "varanasi", "mathura", "delhi"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Bikaner and the Karni Mata and Mandawa route records. Fares are not typed (see pointToPoint).
  "bikaner": createCity({
    slug: "bikaner", city: "Bikaner",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Bikaner", to: "Deshnok (Karni Mata)", distance: 30, fare: pointToPoint(30) },
      { from: "Bikaner", to: "Mandawa", distance: 190, fare: pointToPoint(190) },
      { from: "Bikaner", to: "Jodhpur", distance: 250, fare: pointToPoint(250) },
      { from: "Bikaner", to: "Jaipur", distance: 330, fare: pointToPoint(330) },
      { from: "Bikaner", to: "Jaisalmer", distance: 330, fare: pointToPoint(330) },
      { from: "Bikaner", to: "Delhi", distance: 445, fare: pointToPoint(445) },
    ],
    relatedCities: ["jaipur", "jodhpur", "jaisalmer", "delhi"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Dharamshala and the McLeodganj and Dalhousie route records. Fares are not typed (see pointToPoint).
  "dharamshala": createCity({
    slug: "dharamshala", city: "Dharamshala",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Dharamshala", to: "McLeodganj", distance: 9, fare: pointToPoint(9) },
      { from: "Dharamshala", to: "Dalhousie", distance: 120, fare: pointToPoint(120) },
      { from: "Dharamshala", to: "Amritsar", distance: 200, fare: pointToPoint(200) },
      { from: "Dharamshala", to: "Manali", distance: 235, fare: pointToPoint(235) },
      { from: "Dharamshala", to: "Chandigarh", distance: 240, fare: pointToPoint(240) },
      { from: "Dharamshala", to: "Shimla", distance: 310, fare: pointToPoint(310) },
      { from: "Dharamshala", to: "Delhi", distance: 475, fare: pointToPoint(475) },
    ],
    relatedCities: ["chandigarh", "amritsar", "manali", "shimla"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData faridabad connectivity and the Faridabad corridor records. Fares are not typed (see pointToPoint).
  "faridabad": createCity({
    slug: "faridabad", city: "Faridabad",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Faridabad", to: "Surajkund", distance: 10, fare: pointToPoint(10) },
      { from: "Faridabad", to: "Nizamuddin Railway Station", distance: 25, fare: pointToPoint(25) },
      { from: "Faridabad", to: "Connaught Place, Delhi", distance: 30, fare: pointToPoint(30) },
      { from: "Faridabad", to: "New Delhi Railway Station", distance: 32, fare: pointToPoint(32) },
      { from: "Faridabad", to: "IGI Airport Terminal 3", distance: 35, fare: pointToPoint(35) },
      { from: "Faridabad", to: "Mathura", distance: 110, fare: pointToPoint(110) },
      { from: "Faridabad", to: "Agra", distance: 180, fare: pointToPoint(180) },
      { from: "Faridabad", to: "Jaipur", distance: 255, fare: pointToPoint(255) },
    ],
    relatedCities: ["delhi", "gurgaon", "noida", "ghaziabad"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData greater-noida connectivity and cityRoutesData Greater Noida. Fares are not typed (see pointToPoint).
  "greater-noida": createCity({
    slug: "greater-noida", city: "Greater Noida",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Greater Noida", to: "India Expo Mart", distance: 3, fare: pointToPoint(3) },
      { from: "Greater Noida", to: "Noida Sector 18", distance: 22, fare: pointToPoint(22) },
      { from: "Greater Noida", to: "Anand Vihar ISBT", distance: 35, fare: pointToPoint(35) },
      { from: "Greater Noida", to: "Noida International Airport, Jewar", distance: 40, fare: pointToPoint(40) },
      { from: "Greater Noida", to: "New Delhi Railway Station", distance: 45, fare: pointToPoint(45) },
      { from: "Greater Noida", to: "IGI Airport Terminal 3", distance: 55, fare: pointToPoint(55) },
      { from: "Greater Noida", to: "Agra", distance: 170, fare: pointToPoint(170) },
      { from: "Greater Noida", to: "Jaipur", distance: 230, fare: pointToPoint(230) },
    ],
    relatedCities: ["noida", "ghaziabad", "delhi", "gurgaon"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Gwalior and outstationCityData gwalior. Fares are not typed (see pointToPoint).
  "gwalior": createCity({
    slug: "gwalior", city: "Gwalior",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Gwalior", to: "Datia", distance: 75, fare: pointToPoint(75) },
      { from: "Gwalior", to: "Jhansi", distance: 100, fare: pointToPoint(100) },
      { from: "Gwalior", to: "Shivpuri", distance: 115, fare: pointToPoint(115) },
      { from: "Gwalior", to: "Agra", distance: 120, fare: pointToPoint(120) },
      { from: "Gwalior", to: "Orchha", distance: 120, fare: pointToPoint(120) },
      { from: "Gwalior", to: "Mathura", distance: 175, fare: pointToPoint(175) },
      { from: "Gwalior", to: "Khajuraho", distance: 280, fare: pointToPoint(280) },
      { from: "Gwalior", to: "Delhi", distance: 355, fare: pointToPoint(355) },
    ],
    relatedCities: ["agra", "mathura", "delhi", "jaipur"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData indirapuram connectivity and outstationCityData indirapuram. Fares are not typed (see pointToPoint).
  "indirapuram": createCity({
    slug: "indirapuram", city: "Indirapuram",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Indirapuram", to: "Vaishali Metro Station", distance: 4, fare: pointToPoint(4) },
      { from: "Indirapuram", to: "Anand Vihar ISBT", distance: 8, fare: pointToPoint(8) },
      { from: "Indirapuram", to: "Noida Sector 18", distance: 12, fare: pointToPoint(12) },
      { from: "Indirapuram", to: "Ghaziabad (Raj Nagar)", distance: 15, fare: pointToPoint(15) },
      { from: "Indirapuram", to: "New Delhi Railway Station", distance: 25, fare: pointToPoint(25) },
      { from: "Indirapuram", to: "IGI Airport Terminal 3", distance: 38, fare: pointToPoint(38) },
      { from: "Indirapuram", to: "Mathura", distance: 175, fare: pointToPoint(175) },
      { from: "Indirapuram", to: "Haridwar", distance: 200, fare: pointToPoint(200) },
    ],
    relatedCities: ["ghaziabad", "vaishali", "sahibabad", "noida"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Jaisalmer and outstationCityData jaisalmer. Fares are not typed (see pointToPoint).
  "jaisalmer": createCity({
    slug: "jaisalmer", city: "Jaisalmer",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Jaisalmer", to: "Sam Sand Dunes", distance: 42, fare: pointToPoint(42) },
      { from: "Jaisalmer", to: "Khuri", distance: 50, fare: pointToPoint(50) },
      { from: "Jaisalmer", to: "Jodhpur", distance: 285, fare: pointToPoint(285) },
      { from: "Jaisalmer", to: "Bikaner", distance: 330, fare: pointToPoint(330) },
      { from: "Jaisalmer", to: "Mount Abu", distance: 470, fare: pointToPoint(470) },
      { from: "Jaisalmer", to: "Udaipur", distance: 490, fare: pointToPoint(490) },
      { from: "Jaisalmer", to: "Ajmer", distance: 490, fare: pointToPoint(490) },
      { from: "Jaisalmer", to: "Jaipur", distance: 600, fare: pointToPoint(600) },
    ],
    relatedCities: ["jodhpur", "bikaner", "udaipur", "jaipur"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Mathura and outstationCityData mathura. Fares are not typed (see pointToPoint).
  "mathura": createCity({
    slug: "mathura", city: "Mathura",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Mathura", to: "Vrindavan", distance: 15, fare: pointToPoint(15) },
      { from: "Mathura", to: "Gokul", distance: 15, fare: pointToPoint(15) },
      { from: "Mathura", to: "Govardhan", distance: 25, fare: pointToPoint(25) },
      { from: "Mathura", to: "Bharatpur", distance: 40, fare: pointToPoint(40) },
      { from: "Mathura", to: "Agra", distance: 55, fare: pointToPoint(55) },
      { from: "Mathura", to: "Noida", distance: 145, fare: pointToPoint(145) },
      { from: "Mathura", to: "Gwalior", distance: 175, fare: pointToPoint(175) },
      { from: "Mathura", to: "Delhi", distance: 180, fare: pointToPoint(180) },
    ],
    relatedCities: ["agra", "delhi", "noida", "ayodhya"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData meerut connectivity and cityRoutesData Meerut. Fares are not typed (see pointToPoint).
  "meerut": createCity({
    slug: "meerut", city: "Meerut",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Meerut", to: "Meerut City Railway Station", distance: 2, fare: pointToPoint(2) },
      { from: "Meerut", to: "Mohan Nagar, Ghaziabad", distance: 55, fare: pointToPoint(55) },
      { from: "Meerut", to: "Anand Vihar ISBT", distance: 65, fare: pointToPoint(65) },
      { from: "Meerut", to: "Delhi", distance: 70, fare: pointToPoint(70) },
      { from: "Meerut", to: "IGI Airport Terminal 3", distance: 95, fare: pointToPoint(95) },
      { from: "Meerut", to: "Haridwar", distance: 150, fare: pointToPoint(150) },
      { from: "Meerut", to: "Dehradun", distance: 190, fare: pointToPoint(190) },
      { from: "Meerut", to: "Agra", distance: 290, fare: pointToPoint(290) },
    ],
    relatedCities: ["ghaziabad", "delhi", "haridwar", "dehradun"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Mount Abu and the Guru Shikhar and Abu Road route records. Fares are not typed (see pointToPoint).
  "mount-abu": createCity({
    slug: "mount-abu", city: "Mount Abu",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Mount Abu", to: "Guru Shikhar", distance: 15, fare: pointToPoint(15) },
      { from: "Mount Abu", to: "Abu Road Railway Station", distance: 28, fare: pointToPoint(28) },
      { from: "Mount Abu", to: "Udaipur", distance: 165, fare: pointToPoint(165) },
      { from: "Mount Abu", to: "Ahmedabad", distance: 220, fare: pointToPoint(220) },
      { from: "Mount Abu", to: "Jodhpur", distance: 270, fare: pointToPoint(270) },
      { from: "Mount Abu", to: "Jaipur", distance: 485, fare: pointToPoint(485) },
      { from: "Mount Abu", to: "Delhi", distance: 740, fare: pointToPoint(740) },
    ],
    relatedCities: ["udaipur", "jodhpur", "jaipur", "ajmer"],
  }),

  // Week 61, phase 1. Distances: cityRoutesData Pushkar. Fares are not typed (see pointToPoint).
  "pushkar": createCity({
    slug: "pushkar", city: "Pushkar",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Pushkar", to: "Ajmer", distance: 15, fare: pointToPoint(15) },
      { from: "Pushkar", to: "Kishangarh", distance: 40, fare: pointToPoint(40) },
      { from: "Pushkar", to: "Jaipur", distance: 150, fare: pointToPoint(150) },
      { from: "Pushkar", to: "Jodhpur", distance: 200, fare: pointToPoint(200) },
      { from: "Pushkar", to: "Udaipur", distance: 280, fare: pointToPoint(280) },
      { from: "Pushkar", to: "Agra", distance: 380, fare: pointToPoint(380) },
      { from: "Pushkar", to: "Delhi", distance: 410, fare: pointToPoint(410) },
    ],
    relatedCities: ["ajmer", "jaipur", "jodhpur", "udaipur"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData sahibabad connectivity and outstationCityData sahibabad. Fares are not typed (see pointToPoint).
  "sahibabad": createCity({
    slug: "sahibabad", city: "Sahibabad",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Sahibabad", to: "Mohan Nagar Metro", distance: 3, fare: pointToPoint(3) },
      { from: "Sahibabad", to: "Anand Vihar ISBT", distance: 6, fare: pointToPoint(6) },
      { from: "Sahibabad", to: "Noida Sector 18", distance: 16, fare: pointToPoint(16) },
      { from: "Sahibabad", to: "New Delhi Railway Station", distance: 22, fare: pointToPoint(22) },
      { from: "Sahibabad", to: "IGI Airport Terminal 3", distance: 35, fare: pointToPoint(35) },
      { from: "Sahibabad", to: "Meerut", distance: 60, fare: pointToPoint(60) },
      { from: "Sahibabad", to: "Haridwar", distance: 198, fare: pointToPoint(198) },
      { from: "Sahibabad", to: "Agra", distance: 218, fare: pointToPoint(218) },
    ],
    relatedCities: ["ghaziabad", "indirapuram", "vaishali", "delhi"],
  }),

  // Week 61, phase 1. Distances: ncrLocalityData vaishali connectivity and outstationCityData vaishali. Fares are not typed (see pointToPoint).
  "vaishali": createCity({
    slug: "vaishali", city: "Vaishali",
    baseFare: RATE_CARD,
    minimumFare: MINIMUM_FARE,
    surcharges: SURCHARGES,
    popularFares: [
      { from: "Vaishali", to: "Anand Vihar ISBT", distance: 5, fare: pointToPoint(5) },
      { from: "Vaishali", to: "Noida Sector 18", distance: 14, fare: pointToPoint(14) },
      { from: "Vaishali", to: "Ghaziabad (Raj Nagar)", distance: 16, fare: pointToPoint(16) },
      { from: "Vaishali", to: "Connaught Place, Delhi", distance: 18, fare: pointToPoint(18) },
      { from: "Vaishali", to: "New Delhi Railway Station", distance: 20, fare: pointToPoint(20) },
      { from: "Vaishali", to: "IGI Airport Terminal 3", distance: 32, fare: pointToPoint(32) },
      { from: "Vaishali", to: "Haridwar", distance: 205, fare: pointToPoint(205) },
      { from: "Vaishali", to: "Agra", distance: 210, fare: pointToPoint(210) },
    ],
    relatedCities: ["ghaziabad", "indirapuram", "sahibabad", "delhi"],
  }),

};

// Helper functions for taxi fare pages
export function getTaxiFareCity(slug) {
  const city = taxiFareCities[slug];
  if (!city) return null;

  // Week 54: the questions are generated from this city's own fare table rather
  // than read from the stored `faqs` array.
  //
  // Measured with the city name neutralised, the eighteen stored FAQ sets are
  // 95.3% identical to each other, and compared block by block on the built
  // pages the FAQ section is 1,613 characters and 100% identical between Agra
  // and Amritsar — the largest block on the page and the biggest single
  // contributor to this family's 81.4% overlap, the worst on the site.
  //
  // Meanwhile each city carries eight real named journeys with a distance and a
  // fare — "Taj Mahal to Agra Fort, 4 km, ₹300" — and none of it reached the
  // questions. See taxiFareFaqs.js. Generated: 62.7% overlap.
  //
  // The stored array is kept as the fallback, so a city whose table is too thin
  // to ask anything real of still has questions rather than none.
  const derived = taxiFareFaqs(city);
  return derived.length >= 5 ? { ...city, faqs: derived } : city;
}

/** The stored questions, for comparison. Not rendered anywhere. */
export function getStoredTaxiFareFaqs(slug) {
  return taxiFareCities[slug]?.faqs || [];
}

export function getAllTaxiFareSlugs() {
  return Object.keys(taxiFareCities);
}

export function getRelatedTaxiFareCities(slug) {
  const city = taxiFareCities[slug];
  if (!city) return [];
  return city.relatedCities
    .map(rs => taxiFareCities[rs])
    .filter(Boolean)
    .slice(0, 4);
}
