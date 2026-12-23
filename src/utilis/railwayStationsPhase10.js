// Four railway station pages (new-pages list, phase 10, 23 December 2026):
// Faridabad, Ghaziabad Junction, Gurgaon and Meerut City, the NCR stations the
// thirty-three station pages did not cover. The records follow the shape of
// railwayStationData.js so the hub, the nearby-station strip and the sitemap
// pick them up unchanged, but the fares are not typed: each destination's
// sedan and SUV figure is the engine's for the distance the site records
// (the NCR locality record of the city, or the city's corridor row), through
// fareFor(). Station codes and platform counts are the public record
// (Indian Railways station lists and Wikipedia, checked 23 December 2026);
// Faridabad's platform count is not given because sources disagree on it.
// Where the site holds no waiting-point detail the record says so rather
// than inventing one.
import { fareFor } from './pricing';

const dest = (name, km, time) => ({ name, distance: `${km} km`, time, sedanFare: fareFor(km, 'sedan').amount, suvFare: fareFor(km, 'ertiga').amount });

export const RAILWAY_STATIONS_PHASE10 = {
  faridabad: {
    name: 'Faridabad Railway Station',
    city: 'Faridabad',
    stationCode: 'FDB',
    description: 'Faridabad station sits on the Delhi–Mathura line in Old Faridabad (Sector 20A), the stop for the industrial city south of Delhi; trains on the Agra and Mumbai lines call here, and the Violet Line metro is a short ride away. For a family arriving by train with luggage, or a group heading on to Mathura, Agra or the NCR, a car at the exit is the direct way out of the sector belt.',
    platforms: null,
    majorTrains: [],
    cabWaitingPoint: 'The main exit on the Old Faridabad side; the exact pickup point is confirmed on the booking with the train number.',
    nearbyLandmarks: ['Old Faridabad Metro (Violet Line)', 'Surajkund (10 km)', 'NIT Faridabad', 'Badkhal Lake'],
    destinations: [dest('IGI Airport', 35, '60-80 min'), dest('New Delhi Railway Station', 32, '55-75 min'), dest('Nizamuddin Station', 25, '45-60 min'), dest('Surajkund', 10, '20-25 min'), dest('Mathura', 120, '2-3 hrs'), dest('Agra', 200, '3-4 hrs')],
    faqs: [
      { question: 'Where does the driver wait at Faridabad station?', answer: 'At the main exit on the Old Faridabad side, with your name; the exact point and the driver\'s number are shared on the booking against your train number, and the car waits if the train runs late.' },
      { question: 'How much is a cab from Faridabad station to the airport?', answer: 'IGI Terminal 3 is about 35 km from Faridabad; the fare is the half-day package for a sedan with the distance beyond 40 km at the per-km rate, shown on this page and confirmed in writing before the pickup.' },
      { question: 'Can I go straight from Faridabad station to Agra or Mathura?', answer: 'Yes. Mathura is about 120 km and Agra about 200 km down the Mathura Road and the Yamuna Expressway; both are priced on this page from the site\'s recorded distances, and the driver waits at the station exit.' },
    ],
    tips: ['Faridabad station is in the old city; give dispatch the train number so the car is placed for the right platform exit.', 'For the sector belt and Greenfield, the Violet Line metro runs beside the station; for luggage and groups a car is simpler.', 'The Mathura Road is slow at the evening peak; an early train makes the Agra run easier.'],
  },
  'ghaziabad-junction': {
    name: 'Ghaziabad Junction Railway Station',
    city: 'Ghaziabad',
    stationCode: 'GZB',
    description: 'Ghaziabad Junction is the big junction east of Delhi where the lines from Kolkata, Lucknow, Dehradun and Moradabad meet before New Delhi; it has six platforms and handles a heavy flow of long-distance trains. Our registered office is at Mohan Nagar, a few kilometres away, so this is the station we reach fastest. Pickups go to the city, the Delhi NCR, Hindon airport and up the NH-58 to Haridwar.',
    platforms: 6,
    majorTrains: [],
    cabWaitingPoint: 'The Station Road exit; the exact pickup point is confirmed on the booking with the train number.',
    nearbyLandmarks: ['Mohan Nagar, our base (6 km)', 'Raj Nagar District Centre', 'Hindon Civil Terminal (8 km)', 'Ghaziabad RRTS station'],
    destinations: [dest('Hindon Civil Terminal', 8, '20 min'), dest('Anand Vihar ISBT', 15, '30-40 min'), dest('Kashmere Gate ISBT', 25, '45-60 min'), dest('New Delhi Railway Station', 30, '55-70 min'), dest('Haridwar', 180, '4-5 hrs'), dest('Agra', 210, '3-4 hrs'), dest('Jaipur', 290, '4-5 hrs')],
    faqs: [
      { question: 'Where does the driver wait at Ghaziabad Junction?', answer: 'At the Station Road exit, with your name; the exact point and the driver\'s number are shared on the booking against your train number. Our base at Mohan Nagar is minutes away, so a late train is never a problem.' },
      { question: 'How much is a cab from Ghaziabad Junction to Haridwar?', answer: 'Haridwar is about 180 km up NH-58; the sedan fare on this page is the engine\'s for that distance on the 300 km minimum, with tolls at actual, and the same car and driver can wait and bring you back.' },
      { question: 'Can I get a cab from Ghaziabad Junction to Hindon airport?', answer: 'Yes. Hindon Civil Terminal is about 8 km from the station; the run is priced on the half-day package for a sedan and takes about twenty minutes.' },
    ],
    tips: ['Ghaziabad Junction is our home station: Mohan Nagar is a few kilometres away and a car is at the exit quickly.', 'Long-distance trains from the east often run late into Ghaziabad; the booking tracks the train and the driver waits.', 'For Haridwar and Dehradun the NH-58 starts here, so an arriving train and an onward car save the drive through Delhi.'],
  },
  gurgaon: {
    name: 'Gurgaon Railway Station',
    city: 'Gurgaon',
    stationCode: 'GGN',
    description: 'Gurgaon station is on the Delhi–Rewari line in the old town, a small three-platform station a few kilometres from the Cyber City and the Golf Course Road offices that most arriving passengers are heading for. Trains to Jaipur, Ajmer and Rajasthan call here, and for a visitor with luggage the car to the office belt, the airport or an NH-48 destination is the simple way on.',
    platforms: 3,
    majorTrains: [],
    cabWaitingPoint: 'The main exit on the old town side; the exact pickup point is confirmed on the booking with the train number.',
    nearbyLandmarks: ['Cyber City (6 km)', 'HUDA City Centre Metro', 'Sector 29 Leisure Valley', 'IGI Airport (15 km)'],
    destinations: [dest('Cyber City', 6, '15-20 min'), dest('IGI Airport', 15, '30-45 min'), dest('Aerocity', 13, '25-35 min'), dest('New Delhi Railway Station', 30, '55-70 min'), dest('Jaipur', 240, '4-5 hrs'), dest('Agra', 230, '3-4 hrs')],
    faqs: [
      { question: 'Where does the driver wait at Gurgaon station?', answer: 'At the main exit on the old town side, with your name; the exact point and the driver\'s number are shared on the booking against your train number.' },
      { question: 'How far is Gurgaon station from Cyber City and the airport?', answer: 'Cyber City is about 6 km and IGI Terminal 3 about 15 km; both runs are priced on this page on the half-day package for a sedan, and a drop to the airport is the same figure.' },
      { question: 'Can I take a cab from Gurgaon station to Jaipur?', answer: 'Yes. Jaipur is about 240 km down NH-48; the fare on this page is the engine\'s for that distance on the 300 km minimum, and the car can wait at Jaipur and bring you back.' },
    ],
    tips: ['Gurgaon station is in the old town, not near the offices; a car saves the last-mile problem for a visitor with bags.', 'Give dispatch the train number; the Rajasthan trains are tracked and the driver waits.', 'For the NH-48 destinations the station sits on the right side of the city, so the drive out is quick.'],
  },
  'meerut-city': {
    name: 'Meerut City Railway Station',
    city: 'Meerut',
    stationCode: 'MTC',
    description: 'Meerut City is the main station of Meerut, six platforms on the Delhi–Saharanpur line, two kilometres from Begum Bridge and the cantonment. It serves the city and the NH-58 towns, and for a traveller arriving by train the car goes to the city, down the Delhi–Meerut Expressway to the NCR, or up NH-58 to Haridwar and Dehradun.',
    platforms: 6,
    majorTrains: [],
    cabWaitingPoint: 'The main exit on the City Station Road side; the exact pickup point is confirmed on the booking with the train number.',
    nearbyLandmarks: ['Begum Bridge (2 km)', 'Meerut Cantt', 'Abu Lane and Sadar Bazar', 'Modipuram, on the NH-58 side'],
    destinations: [dest('Mohan Nagar, Ghaziabad', 55, '60-80 min'), dest('Anand Vihar ISBT', 65, '80-100 min'), dest('IGI Airport', 95, '2-2.5 hrs'), dest('Haridwar', 150, '2.75-3.25 hrs'), dest('Dehradun', 190, '3.5-4 hrs'), dest('Jaipur', 370, '6-7 hrs')],
    faqs: [
      { question: 'Where does the driver wait at Meerut City station?', answer: 'At the main exit on the City Station Road side, with your name; the exact point and the driver\'s number are shared on the booking against your train number.' },
      { question: 'How much is a cab from Meerut City station to Haridwar?', answer: 'Haridwar is about 150 km up NH-58; the sedan fare on this page is the engine\'s for that distance on the 300 km minimum, with tolls at actual. Dehradun, about 190 km, is priced the same way.' },
      { question: 'Can I get a cab from Meerut City station to Delhi airport?', answer: 'Yes. IGI Terminal 3 is about 95 km by the Delhi–Meerut Expressway; the fare is the engine\'s for that distance on the half-day package with the kilometres beyond 40 added at the per-km rate.' },
    ],
    tips: ['Meerut City is the main station; Meerut Cantt is the other, on the same line, and the booking should name which.', 'Abu Lane and Sadar are narrow by day; the car boards on the main road outside the station.', 'The Delhi–Meerut Expressway makes the NCR runs quick; the NH-58 north is the road to Haridwar.'],
  },
};
export const RAILWAY_STATIONS_PHASE10_SLUGS = Object.keys(RAILWAY_STATIONS_PHASE10);
export const NEARBY_PHASE10 = {
  faridabad: ['nizamuddin', 'new-delhi', 'mathura', 'gurgaon'],
  'ghaziabad-junction': ['anand-vihar', 'new-delhi', 'old-delhi', 'meerut-city'],
  gurgaon: ['new-delhi', 'nizamuddin', 'faridabad', 'jaipur'],
  'meerut-city': ['ghaziabad-junction', 'anand-vihar', 'haridwar', 'moradabad'],
};
