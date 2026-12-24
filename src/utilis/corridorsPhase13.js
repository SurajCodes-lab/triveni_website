// Forty-eight root corridor pages (new-pages list, phase 13, 24 December 2026):
// the reverse legs of corridors the site served in one direction only, the
// list's fifty-three less the five that phase 11 had already built. Each row is
// a record for cityRoutesData.js, merged into whichever recorded dataset already
// carries its origin city, like the phase 11 and 12 rows.
//
// DISTANCES. Every row carries the forward page's recorded distance and drive
// time, so the two directions of a road agree; the basis column says 'reverse'
// throughout. Manali–Kasol (80) and Rishikesh–Mussoorie (75) differ from the
// distance dataset by five and three kilometres and stay as the forward pages
// state them.
//
// PRICES. Built by prices() from corridorsPhase11.js at module load: the car rows
// from fareFor(), the tempo rows from the group card both ways, the bus rows from
// the bus card both ways; nothing below is a typed figure.
import { toCorridorMap, slugify } from './corridorsPhase11';

// [origin city key, destination key, km, time, basis, description, tags, bestTimeToTravel?]
const ROWS = [
  ['Manali', 'Faridabad', 545, '10-11 hours', 'reverse', 'Faridabad, the industrial city of the NCR on the Mathura Road, Surajkund and the Aravalli edge of Delhi, from Manali down through Mandi, Chandigarh and Delhi.', ['NCR drop', 'Surajkund']],
  ['Manali', 'Ghaziabad', 540, '10-11 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Manali down through Mandi, Chandigarh and Delhi.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Manali', 'Gurgaon', 540, '10-11 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Manali down through Mandi, Chandigarh and Delhi.', ['NCR drop', 'Cyber City']],
  ['Manali', 'Kasol', 80, '2-3 hours', 'reverse', 'Kasol, the Parvati valley village of cafes and trailheads, with Manikaran\'s hot springs beside it, from Manali through Kullu and Bhuntar.', ['Parvati valley', 'Manikaran']],
  ['Manali', 'Noida', 550, '10-12 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Manali down through Mandi, Chandigarh and Delhi.', ['NCR drop', 'Sector 18']],
  ['Manali', 'Rishikesh', 410, '8-9 hours', 'reverse', 'Rishikesh, the yoga town on the Ganga, Laxman Jhula, the evening aarti and the rafting stretches, from Manali through Mandi, Chandigarh and Haridwar.', ['Yoga capital', 'River rafting']],
  ['Mathura', 'Faridabad', 155, '2-3 hours', 'reverse', 'Faridabad, the industrial city of the NCR on the Mathura Road, Surajkund and the Aravalli edge of Delhi, from Mathura up the Yamuna Expressway.', ['NCR drop', 'Surajkund']],
  ['Mathura', 'Ghaziabad', 170, '2-3 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Mathura up the Yamuna Expressway.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Mathura', 'Greater Noida', 130, '2 hours', 'reverse', 'Greater Noida, the planned city of Pari Chowk, the expressway sectors, the Buddh International Circuit and the Jewar airport site, from Mathura up the Yamuna Expressway.', ['NCR drop', 'Yamuna Expressway']],
  ['Mathura', 'Gurgaon', 175, '3-4 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Mathura up the Yamuna Expressway.', ['NCR drop', 'Cyber City']],
  ['Mathura', 'Meerut', 250, '4-5 hours', 'reverse', 'Meerut, the cantonment city of 1857, the Augarnath temple and the far end of the Delhi–Meerut Expressway, from Mathura through Aligarh, Bulandshahr and Hapur.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['McLeodganj', 'Chandigarh', 250, '5-6 hours', 'reverse', 'Chandigarh, the planned city of the Rock Garden, Sukhna Lake and the Rose Garden, and the gateway to Shimla, from McLeodganj through Kangra and Una.', ['Rock Garden', 'Sukhna Lake']],
  ['Mussoorie', 'Ghaziabad', 280, '6-7 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Mussoorie down through Dehradun, Roorkee and Meerut.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Mussoorie', 'Gurgaon', 290, '5-6 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Mussoorie down through Dehradun, Roorkee and Meerut.', ['NCR drop', 'Cyber City']],
  ['Mussoorie', 'Meerut', 225, '4-5 hours', 'reverse', 'Meerut, the cantonment city of 1857, the Augarnath temple and the far end of the Delhi–Meerut Expressway, from Mussoorie down through Dehradun, Roorkee and Muzaffarnagar.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Mussoorie', 'Noida', 280, '5-6 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Mussoorie down through Dehradun, Roorkee and Meerut.', ['NCR drop', 'Sector 18']],
  ['Nainital', 'Chandigarh', 270, '5-6 hours', 'reverse', 'Chandigarh, the planned city of the Rock Garden, Sukhna Lake and the Rose Garden, and the gateway to Shimla, from Nainital through Haldwani, Moradabad and Saharanpur.', ['Rock Garden', 'Sukhna Lake']],
  ['Nainital', 'Faridabad', 315, '6-7 hours', 'reverse', 'Faridabad, the industrial city of the NCR on the Mathura Road, Surajkund and the Aravalli edge of Delhi, from Nainital through Haldwani, Moradabad and Hapur on NH-9.', ['NCR drop', 'Surajkund']],
  ['Nainital', 'Ghaziabad', 300, '6-7 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Nainital through Haldwani, Moradabad and Hapur on NH-9.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Nainital', 'Gurgaon', 320, '6-7 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Nainital through Haldwani, Moradabad and Hapur on NH-9.', ['NCR drop', 'Cyber City']],
  ['Nainital', 'Jim Corbett', 120, '2-3 hours', 'reverse', 'Jim Corbett National Park, the tiger reserve of the Kumaon terai with its gates around Ramnagar, from Nainital down through Kaladhungi to Ramnagar.', ['Tiger reserve', 'Safari zones'], 'Mid November to mid June for the main zones'],
  ['Nainital', 'Meerut', 265, '5-6 hours', 'reverse', 'Meerut, the cantonment city of 1857, the Augarnath temple and the far end of the Delhi–Meerut Expressway, from Nainital through Haldwani, Moradabad and Hapur on NH-9.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Nainital', 'Noida', 310, '6-7 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Nainital through Haldwani, Moradabad and Hapur on NH-9.', ['NCR drop', 'Sector 18']],
  ['Rishikesh', 'Faridabad', 250, '5-6 hours', 'reverse', 'Faridabad, the industrial city of the NCR on the Mathura Road, Surajkund and the Aravalli edge of Delhi, from Rishikesh through Haridwar, Roorkee and Meerut.', ['NCR drop', 'Surajkund']],
  ['Rishikesh', 'Ghaziabad', 235, '4-5 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Rishikesh through Haridwar, Roorkee and Meerut.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Rishikesh', 'Greater Noida', 270, '5-6 hours', 'reverse', 'Greater Noida, the planned city of Pari Chowk, the expressway sectors, the Buddh International Circuit and the Jewar airport site, from Rishikesh through Haridwar, Roorkee and Meerut.', ['NCR drop', 'Yamuna Expressway']],
  ['Rishikesh', 'Gurgaon', 255, '5-6 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Rishikesh through Haridwar, Roorkee and Meerut.', ['NCR drop', 'Cyber City']],
  ['Rishikesh', 'Lucknow', 640, '11-14 hours', 'reverse', 'Lucknow, the city of the Nawabs, the Bara Imambara, the Residency and Hazratganj, from Rishikesh through Haridwar, Moradabad and Bareilly.', ['Bara Imambara', 'Awadhi cuisine']],
  ['Rishikesh', 'Meerut', 170, '3-4 hours', 'reverse', 'Meerut, the cantonment city of 1857, the Augarnath temple and the far end of the Delhi–Meerut Expressway, from Rishikesh through Haridwar, Roorkee and Muzaffarnagar.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Rishikesh', 'Mussoorie', 75, '2-3 hours', 'reverse', 'Mussoorie, the Queen of the Hills above Dehradun, the Mall Road, Kempty Falls and Lal Tibba, from Rishikesh through Dehradun.', ['Queen of the Hills', 'Kempty Falls']],
  ['Rishikesh', 'Noida', 245, '5-6 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Rishikesh through Haridwar, Roorkee and Meerut.', ['NCR drop', 'Sector 18']],
  ['Rishikesh', 'Varanasi', 880, '15-18 hours', 'reverse', 'Varanasi, the ghats of the Ganga, the Kashi Vishwanath temple and the evening aarti at Dashashwamedh, from Rishikesh through Moradabad, Bareilly and Lucknow.', ['Ganga aarti', 'Kashi Vishwanath']],
  ['Shimla', 'Faridabad', 365, '7-8 hours', 'reverse', 'Faridabad, the industrial city of the NCR on the Mathura Road, Surajkund and the Aravalli edge of Delhi, from Shimla down through Chandigarh, Ambala and Karnal.', ['NCR drop', 'Surajkund']],
  ['Shimla', 'Ghaziabad', 360, '7-8 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Shimla down through Chandigarh, Ambala and Karnal.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Shimla', 'Gurgaon', 360, '7-8 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Shimla down through Chandigarh, Ambala and Karnal.', ['NCR drop', 'Cyber City']],
  ['Shimla', 'Kasol', 250, '6-7 hours', 'reverse', 'Kasol, the Parvati valley village of cafes and trailheads, with Manikaran\'s hot springs beside it, from Shimla through Mandi and Bhuntar.', ['Parvati valley', 'Manikaran']],
  ['Shimla', 'Noida', 370, '7-8 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Shimla down through Chandigarh, Ambala and Karnal.', ['NCR drop', 'Sector 18']],
  ['Udaipur', 'Chandigarh', 680, '11-12 hours', 'reverse', 'Chandigarh, the planned city of the Rock Garden, Sukhna Lake and the Rose Garden, and the gateway to Shimla, from Udaipur up NH-48 through Jaipur and Delhi.', ['Rock Garden', 'Sukhna Lake']],
  ['Udaipur', 'Dehradun', 660, '11-12 hours', 'reverse', 'Dehradun, the Doon valley capital of Uttarakhand, Robber\'s Cave, Sahastradhara and the road up to Mussoorie, from Udaipur up NH-48 through Jaipur and Delhi.', ['Doon valley', 'Gateway to Mussoorie']],
  ['Udaipur', 'Gurgaon', 660, '10-11 hours', 'reverse', 'Gurgaon, the corporate city of Cyber City, the Golf Course Road and the airport side of the NCR, from Udaipur up NH-48 through Jaipur.', ['NCR drop', 'Cyber City']],
  ['Udaipur', 'Rishikesh', 640, '11-12 hours', 'reverse', 'Rishikesh, the yoga town on the Ganga, Laxman Jhula, the evening aarti and the rafting stretches, from Udaipur up NH-48 through Jaipur and Delhi.', ['Yoga capital', 'River rafting']],
  ['Udaipur', 'Shimla', 740, '12-13 hours', 'reverse', 'Shimla, the old summer capital, the Ridge, the Mall and the toy train line from Kalka, from Udaipur up NH-48 through Jaipur and Delhi.', ['The Ridge', 'Colonial hill station']],
  ['Varanasi', 'Mathura', 680, '12-15 hours', 'reverse', 'Mathura, the Krishna Janmabhoomi, Vishram Ghat and the Yamuna aarti, with Vrindavan beside it, from Varanasi on NH-19 through Prayagraj, Kanpur and Agra.', ['Krishna Janmabhoomi', 'Braj']],
  ['Varanasi', 'Noida', 800, '11-12 hours', 'reverse', 'Noida, the NCR\'s Uttar Pradesh side, Sector 18, the Film City and the expressway to Greater Noida, from Varanasi on the Purvanchal, Agra–Lucknow and Yamuna Expressways.', ['NCR drop', 'Sector 18']],
  ['Vrindavan', 'Agra', 65, '2-3 hours', 'reverse', 'Agra, the Taj Mahal, Agra Fort and the road to Fatehpur Sikri on the Yamuna, from Vrindavan down NH-19 through Mathura.', ['Taj Mahal', 'Mughal heritage'], 'October to March; sunrise at the Taj'],
  ['Vrindavan', 'Delhi', 185, '3-4 hours', 'reverse', 'Delhi, the capital, India Gate, the Red Fort, Humayun\'s Tomb and the Qutub Minar, with the airport at IGI, from Vrindavan up the Yamuna Expressway.', ['Capital', 'IGI Airport']],
  ['Vrindavan', 'Ghaziabad', 180, '3-4 hours', 'reverse', 'Ghaziabad, the NCR\'s eastern gateway across the Hindon, Indirapuram, Vaishali and the Delhi–Meerut Expressway, from Vrindavan up the Yamuna Expressway.', ['NCR drop', 'Delhi–Meerut Expressway']],
  ['Vrindavan', 'Greater Noida', 135, '2-3 hours', 'reverse', 'Greater Noida, the planned city of Pari Chowk, the expressway sectors, the Buddh International Circuit and the Jewar airport site, from Vrindavan up the Yamuna Expressway.', ['NCR drop', 'Yamuna Expressway']],
];

export const PHASE13_CORRIDORS = toCorridorMap(ROWS.map(([city, destination, km, time, basis, description, tags, bestTimeToTravel]) => [city, destination, km, time, basis, description, tags, undefined, undefined, bestTimeToTravel]));
export const PHASE13_CORRIDOR_SLUGS = ROWS.map(([city, destination]) => `${slugify(city)}-to-${slugify(destination)}`);
