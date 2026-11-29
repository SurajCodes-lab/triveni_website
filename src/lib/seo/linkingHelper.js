/**
 * linkingHelper — structured internal linking for AEO/GEO topical authority.
 *
 * Why it exists: internal-link graph quality is one of the strongest topical-
 * authority signals AI engines use. Hand-rolled `<Link>`s scattered across
 * client components produce inconsistent siloing. This module centralises the
 * decisions: which money pages to surface for a given city, which adjacent
 * routes to recommend, which silo hubs to cross-link from a guide.
 *
 * Consumed by `src/components/seo/RelatedLinks.jsx`.
 *
 * All functions are pure and synchronous — safe inside server components.
 */

import { cityRoutesData, basicCityRoutes } from '@/utilis/cityRoutesData';
import { deepFilterLinks } from './route-exists';

// ------------------------------------------------------------------
// City-level money pages — high commercial-intent destinations
// surfaced as the primary "Related pages" panel on city hubs.
// Priority drives ordering; higher = more important.
// ------------------------------------------------------------------
const MONEY_PAGES_BY_CITY = {
  delhi: [
    { href: '/delhi', anchor: 'Delhi taxi service', priority: 10 },
    { href: '/delhi-to-agra', anchor: 'Delhi to Agra one-way cab', priority: 9 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 9 },
    { href: '/delhi-to-jaipur', anchor: 'Delhi to Jaipur one-way cab', priority: 9 },
    { href: '/round-trip/delhi-to-vrindavan', anchor: 'Delhi to Vrindavan round trip cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-badrinath', anchor: 'Delhi to Badrinath one-way cab', priority: 8 },
    { href: '/round-trip/delhi-to-leh', anchor: 'Delhi to Leh round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-gulmarg', anchor: 'Delhi to Gulmarg one-way cab', priority: 8 },
    { href: '/agra-day-trip-from-delhi', anchor: 'Delhi to Agra day trip', priority: 8 },
    { href: '/one-way-cab/delhi-to-alwar', anchor: 'Delhi to Alwar one-way cab', priority: 7 },
    { href: '/delhi-to-chandigarh', anchor: 'Delhi to Chandigarh one-way cab', priority: 7 },
    { href: '/one-way-cab/delhi-to-haridwar', anchor: 'Delhi to Haridwar one-way cab', priority: 7 },
    { href: '/ayodhya-ram-mandir-tour-from-delhi', anchor: 'Ayodhya tour from Delhi', priority: 7 },
  ],
  agra: [
    { href: '/agra', anchor: 'Agra taxi service', priority: 10 },
    { href: '/agra-travel-guide', anchor: 'Agra travel guide', priority: 9 },
    { href: '/agra-in-1-day-itinerary', anchor: '1-day Agra itinerary', priority: 8 },
    { href: '/agra-in-2-days-itinerary', anchor: '2-day Agra itinerary', priority: 8 },
    { href: '/agra-food-tour', anchor: 'Agra food tour', priority: 7 },
    { href: '/agra-shopping-guide', anchor: 'Agra shopping guide', priority: 7 },
    { href: '/agra-beyond-taj-mahal', anchor: 'Agra beyond the Taj', priority: 7 },
    { href: '/one-way-cab/agra-to-jaipur', anchor: 'Agra to Jaipur one-way cab', priority: 7 },
  ],
  jaipur: [
    { href: '/jaipur', anchor: 'Jaipur taxi service', priority: 10 },
    { href: '/airport-service/jaipur', anchor: 'Jaipur airport taxi', priority: 9 },
    { href: '/one-way-cab/jaipur-to-udaipur', anchor: 'Jaipur to Udaipur one-way cab', priority: 8 },
    { href: '/one-way-cab/jaipur-to-jodhpur', anchor: 'Jaipur to Jodhpur one-way cab', priority: 8 },
    { href: '/one-way-cab/jaipur-to-delhi', anchor: 'Jaipur to Delhi one-way cab', priority: 7 },
    { href: '/one-way-cab/jaipur-to-agra', anchor: 'Jaipur to Agra one-way cab', priority: 7 },
  ],
  amritsar: [
    { href: '/amritsar', anchor: 'Amritsar taxi service', priority: 10 },
    { href: '/amritsar-in-2-days-itinerary', anchor: '2-day Amritsar itinerary', priority: 9 },
    { href: '/amritsar-food-tour', anchor: 'Amritsar food tour', priority: 8 },
    { href: '/amritsar-travel-guide', anchor: 'Amritsar travel guide', priority: 8 },
    { href: '/amritsar-shopping-guide', anchor: 'Amritsar shopping guide', priority: 7 },
    { href: '/amritsar-beyond-golden-temple', anchor: 'Beyond the Golden Temple', priority: 7 },
    { href: '/amritsar-airport-to-city-taxi', anchor: 'Amritsar airport taxi', priority: 7 },
    { href: '/round-trip/amritsar-to-dharamshala', anchor: 'Amritsar to Dharamshala round trip cab', priority: 7 },
  ],
  chandigarh: [
    { href: '/chandigarh', anchor: 'Chandigarh taxi service', priority: 10 },
    { href: '/airport-service/chandigarh', anchor: 'Chandigarh airport taxi', priority: 9 },
    { href: '/chandigarh-to-manali', anchor: 'Chandigarh to Manali cab', priority: 8 },
    { href: '/one-way-cab/chandigarh-to-shimla', anchor: 'Chandigarh to Shimla cab', priority: 8 },
    { href: '/round-trip/kasol-to-chandigarh', anchor: 'Chandigarh to Kasol round trip cab', priority: 7 },
    { href: '/one-way-cab/chandigarh-to-dharamshala', anchor: 'Chandigarh to Dharamshala cab', priority: 7 },
    { href: '/chandigarh-to-delhi', anchor: 'Chandigarh to Delhi cab', priority: 7 },
  ],
  haridwar: [
    { href: '/haridwar', anchor: 'Haridwar taxi service', priority: 10 },
    { href: '/chardham-yatra', anchor: 'Char Dham Yatra from Haridwar', priority: 9 },
    { href: '/one-way-cab/haridwar-to-rishikesh', anchor: 'Haridwar to Rishikesh cab', priority: 8 },
    { href: '/round-trip/haridwar-to-rishikesh', anchor: 'Haridwar to Rishikesh round trip cab', priority: 8 },
    { href: '/one-way-cab/haridwar-to-mussoorie', anchor: 'Haridwar to Mussoorie cab', priority: 7 },
    { href: '/one-way-cab/haridwar-to-delhi', anchor: 'Haridwar to Delhi cab', priority: 7 },
  ],
  rishikesh: [
    { href: '/rishikesh', anchor: 'Rishikesh taxi service', priority: 10 },
    { href: '/round-trip/haridwar-to-rishikesh', anchor: 'Rishikesh to Haridwar round trip cab', priority: 8 },
    { href: '/rishikesh-to-delhi', anchor: 'Rishikesh to Delhi cab', priority: 8 },
    { href: '/chardham-yatra', anchor: 'Char Dham Yatra', priority: 8 },
    { href: '/round-trip/rishikesh-to-dehradun', anchor: 'Rishikesh to Dehradun round trip cab', priority: 7 },
    { href: '/one-way-cab/rishikesh-to-dehradun', anchor: 'Rishikesh to Dehradun cab', priority: 7 },
  ],
  ayodhya: [
    { href: '/ayodhya', anchor: 'Ayodhya taxi service', priority: 10 },
    { href: '/ayodhya-1-day-package', anchor: 'Ayodhya 1-day package', priority: 9 },
    { href: '/ayodhya-ram-mandir-tour-from-delhi', anchor: 'Ayodhya tour from Delhi', priority: 9 },
    { href: '/ayodhya-ram-mandir-tour-from-lucknow', anchor: 'Ayodhya tour from Lucknow', priority: 8 },
    { href: '/ayodhya-ram-mandir-tour-from-agra', anchor: 'Ayodhya tour from Agra', priority: 8 },
  ],
  lucknow: [
    { href: '/lucknow', anchor: 'Lucknow taxi service', priority: 10 },
    { href: '/airport-service/lucknow', anchor: 'Lucknow airport taxi', priority: 9 },
    { href: '/ayodhya-ram-mandir-tour-from-lucknow', anchor: 'Ayodhya tour from Lucknow', priority: 8 },
  ],
  varanasi: [
    { href: '/varanasi', anchor: 'Varanasi taxi service', priority: 10 },
    { href: '/varanasi-travel-guide', anchor: 'Varanasi travel guide', priority: 9 },
    { href: '/one-way-cab/varanasi-to-ayodhya', anchor: 'Varanasi to Ayodhya cab', priority: 8 },
    { href: '/round-trip/varanasi-to-prayagraj', anchor: 'Varanasi to Prayagraj round trip cab', priority: 8 },
    { href: '/one-way-cab/varanasi-to-prayagraj', anchor: 'Varanasi to Prayagraj cab', priority: 7 },
    { href: '/one-way-cab/varanasi-to-bodhgaya', anchor: 'Varanasi to Bodhgaya cab', priority: 7 },
  ],
  udaipur: [
    { href: '/udaipur', anchor: 'Udaipur taxi service', priority: 10 },
    { href: '/udaipur-travel-guide', anchor: 'Udaipur travel guide', priority: 9 },
    { href: '/one-way-cab/udaipur-to-jaipur', anchor: 'Udaipur to Jaipur cab', priority: 8 },
    { href: '/one-way-cab/udaipur-to-jodhpur', anchor: 'Udaipur to Jodhpur cab', priority: 8 },
    { href: '/one-way-cab/udaipur-to-mount-abu', anchor: 'Udaipur to Mount Abu cab', priority: 7 },
  ],
  jodhpur: [
    { href: '/jodhpur', anchor: 'Jodhpur taxi service', priority: 10 },
    { href: '/jodhpur-travel-guide', anchor: 'Jodhpur travel guide', priority: 9 },
    { href: '/one-way-cab/jodhpur-to-jaisalmer', anchor: 'Jodhpur to Jaisalmer cab', priority: 8 },
    { href: '/one-way-cab/jodhpur-to-udaipur', anchor: 'Jodhpur to Udaipur cab', priority: 8 },
    { href: '/one-way-cab/jodhpur-to-mount-abu', anchor: 'Jodhpur to Mount Abu cab', priority: 7 },
  ],
  shimla: [
    { href: '/shimla', anchor: 'Shimla taxi service', priority: 10 },
    { href: '/shimla-travel-guide', anchor: 'Shimla travel guide', priority: 9 },
    { href: '/round-trip/shimla-to-manali', anchor: 'Shimla to Manali round trip cab', priority: 8 },
    { href: '/one-way-cab/shimla-to-chandigarh', anchor: 'Shimla to Chandigarh cab', priority: 8 },
    { href: '/one-way-cab/shimla-to-delhi', anchor: 'Shimla to Delhi cab', priority: 7 },
  ],
  manali: [
    { href: '/manali', anchor: 'Manali taxi service', priority: 10 },
    { href: '/manali-travel-guide', anchor: 'Manali travel guide', priority: 9 },
    { href: '/round-trip/shimla-to-manali', anchor: 'Manali to Shimla round trip cab', priority: 8 },
    { href: '/manali-to-delhi', anchor: 'Manali to Delhi cab', priority: 8 },
    { href: '/round-trip/kasol-to-manali', anchor: 'Manali to Kasol round trip cab', priority: 7 },
    { href: '/round-trip/dharamshala-to-manali', anchor: 'Manali to Dharamshala round trip cab', priority: 7 },
  ],
  dehradun: [
    { href: '/dehradun', anchor: 'Dehradun taxi service', priority: 10 },
    { href: '/airport-service/dehradun', anchor: 'Dehradun airport taxi', priority: 9 },
    { href: '/round-trip/dehradun-to-mussoorie', anchor: 'Dehradun to Mussoorie round trip cab', priority: 8 },
    { href: '/one-way-cab/dehradun-to-rishikesh', anchor: 'Dehradun to Rishikesh cab', priority: 8 },
    { href: '/round-trip/dehradun-to-nainital', anchor: 'Dehradun to Nainital round trip cab', priority: 7 },
    { href: '/dehradun-travel-guide', anchor: 'Dehradun travel guide', priority: 7 },
  ],

  // ------------------------------------------------------------------
  // Cities that previously fell through to the synthesized fallback in
  // getMoneyPageLinks(). The fallback guesses `/<city>-travel-guide` and
  // `/one-way-cab/delhi-to-<city>`, neither of which exists for most of
  // these — every href below is checked against the real route data.
  // ------------------------------------------------------------------
  jaisalmer: [
    { href: '/jaisalmer', anchor: 'Jaisalmer taxi service', priority: 10 },
    { href: '/jaisalmer-travel-guide', anchor: 'Jaisalmer travel guide', priority: 9 },
    { href: '/one-way-cab/jaisalmer-to-jodhpur', anchor: 'Jaisalmer to Jodhpur cab', priority: 8 },
    { href: '/one-way-cab/jaisalmer-to-jaipur', anchor: 'Jaisalmer to Jaipur cab', priority: 8 },
    { href: '/round-trip/jaipur-to-jaisalmer', anchor: 'Jaipur to Jaisalmer round trip cab', priority: 7 },
  ],
  bikaner: [
    { href: '/bikaner', anchor: 'Bikaner taxi service', priority: 10 },
    { href: '/airport-service/bikaner', anchor: 'Bikaner airport taxi', priority: 9 },
    { href: '/round-trip/delhi-to-bikaner', anchor: 'Delhi to Bikaner round trip cab', priority: 8 },
    { href: '/one-way-cab/jaipur-to-bikaner', anchor: 'Jaipur to Bikaner cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-bikaner', anchor: 'Delhi to Bikaner one-way cab', priority: 7 },
  ],
  ajmer: [
    { href: '/ajmer', anchor: 'Ajmer taxi service', priority: 10 },
    { href: '/ajmer-travel-guide', anchor: 'Ajmer travel guide', priority: 9 },
    { href: '/one-way-cab/ajmer-to-jaipur', anchor: 'Ajmer to Jaipur cab', priority: 8 },
    { href: '/round-trip/jaipur-to-ajmer', anchor: 'Jaipur to Ajmer round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-ajmer', anchor: 'Delhi to Ajmer one-way cab', priority: 7 },
  ],
  pushkar: [
    { href: '/pushkar', anchor: 'Pushkar taxi service', priority: 10 },
    { href: '/pushkar-travel-guide', anchor: 'Pushkar travel guide', priority: 9 },
    { href: '/one-way-cab/jaipur-to-pushkar', anchor: 'Jaipur to Pushkar cab', priority: 8 },
    { href: '/round-trip/jaipur-to-pushkar', anchor: 'Jaipur to Pushkar round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-pushkar', anchor: 'Delhi to Pushkar one-way cab', priority: 7 },
  ],
  'mount-abu': [
    { href: '/mount-abu', anchor: 'Mount Abu taxi service', priority: 10 },
    { href: '/mount-abu-travel-guide', anchor: 'Mount Abu travel guide', priority: 9 },
    { href: '/round-trip/jaipur-to-mount-abu', anchor: 'Jaipur to Mount Abu round trip cab', priority: 8 },
    { href: '/one-way-cab/udaipur-to-mount-abu', anchor: 'Udaipur to Mount Abu cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-mount-abu', anchor: 'Delhi to Mount Abu one-way cab', priority: 7 },
  ],
  ranthambore: [
    { href: '/ranthambore', anchor: 'Ranthambore taxi service', priority: 10 },
    { href: '/one-way-cab/jaipur-to-ranthambore', anchor: 'Jaipur to Ranthambore cab', priority: 9 },
    { href: '/round-trip/jaipur-to-ranthambore', anchor: 'Jaipur to Ranthambore round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-ranthambore', anchor: 'Delhi to Ranthambore one-way cab', priority: 7 },
  ],
  bharatpur: [
    { href: '/bharatpur', anchor: 'Bharatpur taxi service', priority: 10 },
    { href: '/one-way-cab/delhi-to-bharatpur', anchor: 'Delhi to Bharatpur one-way cab', priority: 9 },
    { href: '/round-trip/delhi-to-bharatpur', anchor: 'Delhi to Bharatpur round trip cab', priority: 8 },
    { href: '/one-way-cab/agra-to-jaipur', anchor: 'Agra to Jaipur one-way cab', priority: 7 },
  ],
  mathura: [
    { href: '/mathura', anchor: 'Mathura taxi service', priority: 10 },
    { href: '/mathura-vrindavan-travel-guide', anchor: 'Mathura & Vrindavan travel guide', priority: 9 },
    { href: '/one-way-cab/delhi-to-mathura', anchor: 'Delhi to Mathura one-way cab', priority: 8 },
    { href: '/delhi-to-mathura', anchor: 'Delhi to Mathura round trip cab', priority: 8 },
    { href: '/one-way-cab/mathura-to-delhi', anchor: 'Mathura to Delhi cab', priority: 7 },
  ],
  vrindavan: [
    { href: '/vrindavan', anchor: 'Vrindavan taxi service', priority: 10 },
    { href: '/round-trip/delhi-to-vrindavan', anchor: 'Delhi to Vrindavan round trip cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-vrindavan', anchor: 'Delhi to Vrindavan one-way cab', priority: 8 },
    { href: '/mathura-vrindavan-travel-guide', anchor: 'Mathura & Vrindavan travel guide', priority: 8 },
    { href: '/one-way-cab/vrindavan-to-delhi', anchor: 'Vrindavan to Delhi cab', priority: 7 },
  ],
  gwalior: [
    { href: '/gwalior', anchor: 'Gwalior taxi service', priority: 10 },
    { href: '/airport-service/gwalior', anchor: 'Gwalior airport taxi', priority: 9 },
    { href: '/one-way-cab/delhi-to-gwalior', anchor: 'Delhi to Gwalior one-way cab', priority: 8 },
    { href: '/round-trip/delhi-to-gwalior', anchor: 'Delhi to Gwalior round trip cab', priority: 8 },
    { href: '/one-way-cab/agra-to-jaipur', anchor: 'Agra to Jaipur one-way cab', priority: 6 },
  ],
  prayagraj: [
    { href: '/prayagraj', anchor: 'Prayagraj taxi service', priority: 10 },
    { href: '/airport-service/prayagraj', anchor: 'Prayagraj airport taxi', priority: 9 },
    { href: '/round-trip/varanasi-to-prayagraj', anchor: 'Varanasi to Prayagraj round trip cab', priority: 8 },
    { href: '/one-way-cab/prayagraj-to-lucknow', anchor: 'Prayagraj to Lucknow cab', priority: 8 },
    { href: '/one-way-cab/lucknow-to-prayagraj', anchor: 'Lucknow to Prayagraj cab', priority: 7 },
  ],
  bodhgaya: [
    { href: '/bodhgaya', anchor: 'Bodhgaya taxi service', priority: 10 },
    { href: '/one-way-cab/varanasi-to-bodhgaya', anchor: 'Varanasi to Bodhgaya cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-bodhgaya', anchor: 'Delhi to Bodhgaya one-way cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-gaya', anchor: 'Delhi to Gaya one-way cab', priority: 7 },
  ],
  nainital: [
    { href: '/nainital', anchor: 'Nainital taxi service', priority: 10 },
    { href: '/nainital-travel-guide', anchor: 'Nainital travel guide', priority: 9 },
    { href: '/one-way-cab/delhi-to-nainital', anchor: 'Delhi to Nainital one-way cab', priority: 8 },
    { href: '/round-trip/dehradun-to-nainital', anchor: 'Dehradun to Nainital round trip cab', priority: 8 },
    { href: '/one-way-cab/nainital-to-delhi', anchor: 'Nainital to Delhi cab', priority: 7 },
  ],
  mussoorie: [
    { href: '/mussoorie', anchor: 'Mussoorie taxi service', priority: 10 },
    { href: '/mussoorie-travel-guide', anchor: 'Mussoorie travel guide', priority: 9 },
    { href: '/round-trip/dehradun-to-mussoorie', anchor: 'Dehradun to Mussoorie round trip cab', priority: 8 },
    { href: '/round-trip/mussoorie-to-rishikesh', anchor: 'Mussoorie to Rishikesh round trip cab', priority: 8 },
    { href: '/one-way-cab/mussoorie-to-rishikesh', anchor: 'Mussoorie to Rishikesh cab', priority: 7 },
    { href: '/one-way-cab/delhi-to-mussoorie', anchor: 'Delhi to Mussoorie one-way cab', priority: 7 },
  ],
  'jim-corbett': [
    { href: '/jim-corbett', anchor: 'Jim Corbett taxi service', priority: 10 },
    { href: '/one-way-cab/delhi-to-corbett', anchor: 'Delhi to Jim Corbett one-way cab', priority: 9 },
    { href: '/round-trip/delhi-to-corbett', anchor: 'Delhi to Jim Corbett round trip cab', priority: 8 },
    { href: '/one-way-cab/jim-corbett-to-delhi', anchor: 'Jim Corbett to Delhi cab', priority: 7 },
  ],
  dharamshala: [
    { href: '/dharamshala', anchor: 'Dharamshala taxi service', priority: 10 },
    { href: '/dharamshala-travel-guide', anchor: 'Dharamshala travel guide', priority: 9 },
    { href: '/round-trip/dharamshala-to-manali', anchor: 'Dharamshala to Manali round trip cab', priority: 8 },
    { href: '/one-way-cab/amritsar-to-dharamshala', anchor: 'Amritsar to Dharamshala cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-dharamshala', anchor: 'Delhi to Dharamshala one-way cab', priority: 7 },
  ],
  mcleodganj: [
    { href: '/mcleodganj', anchor: 'McLeodganj taxi service', priority: 10 },
    { href: '/dharamshala-travel-guide', anchor: 'Dharamshala & McLeodganj guide', priority: 9 },
    { href: '/one-way-cab/delhi-to-mcleodganj', anchor: 'Delhi to McLeodganj one-way cab', priority: 8 },
    { href: '/round-trip/chandigarh-to-mcleodganj', anchor: 'Chandigarh to McLeodganj round trip cab', priority: 8 },
    { href: '/one-way-cab/chandigarh-to-mcleodganj', anchor: 'Chandigarh to McLeodganj cab', priority: 7 },
  ],
  dalhousie: [
    { href: '/dalhousie', anchor: 'Dalhousie taxi service', priority: 10 },
    { href: '/dalhousie-travel-guide', anchor: 'Dalhousie travel guide', priority: 9 },
    { href: '/round-trip/delhi-to-dalhousie', anchor: 'Delhi to Dalhousie round trip cab', priority: 8 },
    { href: '/one-way-cab/chandigarh-to-dalhousie', anchor: 'Chandigarh to Dalhousie cab', priority: 8 },
    { href: '/one-way-cab/dalhousie-to-delhi', anchor: 'Dalhousie to Delhi cab', priority: 7 },
  ],
  kasol: [
    { href: '/kasol', anchor: 'Kasol taxi service', priority: 10 },
    { href: '/round-trip/kasol-to-manali', anchor: 'Kasol to Manali round trip cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-kasol', anchor: 'Delhi to Kasol one-way cab', priority: 8 },
    { href: '/one-way-cab/chandigarh-to-kasol', anchor: 'Chandigarh to Kasol cab', priority: 8 },
    { href: '/round-trip/kasol-to-chandigarh', anchor: 'Kasol to Chandigarh round trip cab', priority: 7 },
  ],
  kasauli: [
    { href: '/kasauli', anchor: 'Kasauli taxi service', priority: 10 },
    { href: '/chandigarh-to-kasauli', anchor: 'Chandigarh to Kasauli cab', priority: 9 },
    { href: '/round-trip/delhi-to-kasauli', anchor: 'Delhi to Kasauli round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-kasauli', anchor: 'Delhi to Kasauli one-way cab', priority: 7 },
  ],
  srinagar: [
    { href: '/srinagar', anchor: 'Srinagar taxi service', priority: 10 },
    { href: '/kashmir-travel-guide', anchor: 'Kashmir travel guide', priority: 9 },
    { href: '/airport-service/srinagar', anchor: 'Srinagar airport taxi', priority: 9 },
    { href: '/one-way-cab/srinagar-to-gulmarg', anchor: 'Srinagar to Gulmarg cab', priority: 8 },
    { href: '/one-way-cab/srinagar-to-pahalgam', anchor: 'Srinagar to Pahalgam cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-sonamarg', anchor: 'Delhi to Sonamarg one-way cab', priority: 7 },
  ],
  gulmarg: [
    { href: '/gulmarg', anchor: 'Gulmarg taxi service', priority: 10 },
    { href: '/one-way-cab/srinagar-to-gulmarg', anchor: 'Srinagar to Gulmarg cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-gulmarg', anchor: 'Delhi to Gulmarg one-way cab', priority: 8 },
    { href: '/kashmir-travel-guide', anchor: 'Kashmir travel guide', priority: 8 },
    { href: '/airport-service/srinagar', anchor: 'Srinagar airport taxi', priority: 7 },
  ],
  pahalgam: [
    { href: '/pahalgam', anchor: 'Pahalgam taxi service', priority: 10 },
    { href: '/one-way-cab/srinagar-to-pahalgam', anchor: 'Srinagar to Pahalgam cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-pahalgam', anchor: 'Delhi to Pahalgam one-way cab', priority: 8 },
    { href: '/kashmir-travel-guide', anchor: 'Kashmir travel guide', priority: 8 },
    { href: '/airport-service/srinagar', anchor: 'Srinagar airport taxi', priority: 7 },
  ],
  'leh-ladakh': [
    { href: '/leh-ladakh', anchor: 'Leh Ladakh taxi service', priority: 10 },
    { href: '/round-trip/delhi-to-leh', anchor: 'Delhi to Leh round trip cab', priority: 9 },
    { href: '/one-way-cab/delhi-to-leh', anchor: 'Delhi to Leh one-way cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-manali', anchor: 'Delhi to Manali one-way cab', priority: 7 },
    { href: '/manali-travel-guide', anchor: 'Manali travel guide', priority: 6 },
  ],
  meerut: [
    { href: '/meerut', anchor: 'Meerut taxi service', priority: 10 },
    { href: '/one-way-cab/delhi-to-meerut', anchor: 'Delhi to Meerut one-way cab', priority: 9 },
    { href: '/round-trip/delhi-to-meerut', anchor: 'Delhi to Meerut round trip cab', priority: 8 },
    { href: '/one-way-cab/delhi-to-haridwar', anchor: 'Delhi to Haridwar one-way cab', priority: 7 },
  ],
  ghaziabad: [
    { href: '/ghaziabad', anchor: 'Ghaziabad taxi service', priority: 10 },
    { href: '/one-way-cab/delhi-to-ghaziabad', anchor: 'Delhi to Ghaziabad one-way cab', priority: 9 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 8 },
    { href: '/delhi-to-agra', anchor: 'Delhi to Agra one-way cab', priority: 7 },
  ],
  noida: [
    { href: '/noida', anchor: 'Noida taxi service', priority: 10 },
    { href: '/one-way-cab/noida-to-agra', anchor: 'Noida to Agra one-way cab', priority: 9 },
    { href: '/airport-service/jewar', anchor: 'Jewar airport taxi', priority: 8 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 8 },
    { href: '/delhi-to-agra', anchor: 'Delhi to Agra one-way cab', priority: 7 },
  ],
  'greater-noida': [
    { href: '/greater-noida', anchor: 'Greater Noida taxi service', priority: 10 },
    { href: '/airport-service/jewar', anchor: 'Jewar airport taxi', priority: 9 },
    { href: '/one-way-cab/noida-to-agra', anchor: 'Noida to Agra one-way cab', priority: 8 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 7 },
  ],
  gurgaon: [
    { href: '/gurgaon', anchor: 'Gurgaon taxi service', priority: 10 },
    { href: '/one-way-cab/gurgaon-to-jaipur', anchor: 'Gurgaon to Jaipur one-way cab', priority: 9 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 8 },
    { href: '/delhi-to-agra', anchor: 'Delhi to Agra one-way cab', priority: 7 },
  ],
  faridabad: [
    { href: '/faridabad', anchor: 'Faridabad taxi service', priority: 10 },
    { href: '/one-way-cab/delhi-to-faridabad', anchor: 'Delhi to Faridabad one-way cab', priority: 9 },
    { href: '/airport-service/delhi', anchor: 'Delhi IGI airport taxi', priority: 8 },
    { href: '/delhi-to-agra', anchor: 'Delhi to Agra one-way cab', priority: 7 },
  ],
  ahmedabad: [
    { href: '/ahmedabad', anchor: 'Ahmedabad taxi service', priority: 10 },
    { href: '/one-way-cab', anchor: 'One-way cab routes', priority: 7 },
    { href: '/round-trip-cab', anchor: 'Round-trip cab service', priority: 7 },
    { href: '/tempo-traveller', anchor: 'Tempo Traveller hire', priority: 6 },
  ],
};

// ------------------------------------------------------------------
// Silo hubs — one per service category. Used by getSiloHubLinks().
// ------------------------------------------------------------------
const SILO_HUBS = {
  'one-way': { href: '/one-way-cab', anchor: 'One-way cab routes' },
  'round-trip': { href: '/round-trip-cab', anchor: 'Round-trip cab' },
  airport: { href: '/airport-service', anchor: 'Airport transfers' },
  tempo: { href: '/tempo-traveller', anchor: 'Tempo Traveller hire' },
  bus: { href: '/bus-routes', anchor: 'Bus charter routes' },
  wedding: { href: '/wedding', anchor: 'Wedding car rental' },
  corporate: { href: '/corporate-transportation-service', anchor: 'Corporate transport' },
  event: { href: '/event-transportation-service', anchor: 'Event transportation' },
  sightseeing: { href: '/sightseeing', anchor: 'Sightseeing tours' },
  chardham: { href: '/chardham-yatra', anchor: 'Char Dham Yatra' },
  'tours-with-guide': { href: '/tours-with-guide', anchor: 'Tours with guide' },
  // Added after measuring in-content inbound links per page across the estate,
  // with the header, footer and nav stripped out. These four families were the
  // least reachable on the site: tour packages at 2.1 links per page, the
  // vehicle pages at 2.5, trip cost at 2.9 and religious tours at 4.7, against
  // 103 for airport service and 67 for outstation. The vehicle pages matter
  // most of the four — they are where the GMB products now send people, so they
  // were about to receive external traffic while being nearly unreachable from
  // the site itself.
  vehicles: { href: '/vehicles', anchor: 'Our vehicles and seating' },
  'tour-package': { href: '/tour-package', anchor: 'Multi-day tour packages' },
  'religious-tours': { href: '/religious-tours', anchor: 'Pilgrimage tours' },
  'trip-cost': { href: '/trip-cost', anchor: 'What a trip actually costs' },
};

/**
 * Money-page links for a city. Falls back to silo hubs + city-topical guides
 * when the city is not in the hand-curated MONEY_PAGES_BY_CITY map.
 */
function getMoneyPageLinks__raw(city, limit = 5) {
  if (!city) return [];
  const key = String(city).toLowerCase().replace(/\s+/g, '-');
  const list = MONEY_PAGES_BY_CITY[key];
  if (list) {
    return [...list].sort((a, b) => b.priority - a.priority).slice(0, limit);
  }
  // Fallback for un-mapped cities: synthesize from convention.
  return [
    { href: `/${key}`, anchor: `${capitalize(city)} taxi service` },
    { href: `/${key}-travel-guide`, anchor: `${capitalize(city)} travel guide` },
    { href: `/one-way-cab/delhi-to-${key}`, anchor: `Delhi to ${capitalize(city)} one-way` },
  ].slice(0, limit);
}

/**
 * Adjacent routes for a one-way slug like 'delhi-to-agra'.
 * Returns "other destinations from Delhi" and "other origins to Agra".
 */
function getRelatedRoutes__raw(slug, limit = 6) {
  if (!slug || typeof slug !== 'string') return [];
  const m = slug.match(/^(.+?)-to-(.+)$/);
  if (!m) return [];
  const [, from, to] = m;
  const fromPascal = pascalize(from);
  const toPascal = pascalize(to);

  const allRoutes = { ...cityRoutesData, ...basicCityRoutes };
  const out = [];

  // Other destinations from the same origin city
  const sameOriginRoutes = allRoutes[fromPascal] || [];
  for (const r of sameOriginRoutes) {
    if (slugify(r.destination) === to) continue;
    out.push({
      href: `/one-way-cab/${from}-to-${slugify(r.destination)}`,
      anchor: `${capitalize(from)} to ${r.destination} one-way`,
    });
    if (out.length >= Math.ceil(limit / 2)) break;
  }

  // Other origins to the same destination
  const before = out.length;
  for (const [originCity, routes] of Object.entries(allRoutes)) {
    if (slugify(originCity) === from) continue;
    const hit = routes.find((r) => slugify(r.destination) === to);
    if (hit) {
      out.push({
        href: `/one-way-cab/${slugify(originCity)}-to-${to}`,
        anchor: `${originCity} to ${toPascal} one-way`,
      });
      if (out.length - before >= Math.floor(limit / 2)) break;
    }
  }

  return out.slice(0, limit);
}

/**
 * Silo hub links — used on category pages to cross-link sibling categories.
 * `exclude` is the slug of the current silo (so you don't link to yourself).
 */
function getSiloHubLinks__raw(exclude = null, limit = 6, seed = '') {
  // Taking the first `limit` entries after filtering out one key meant the hubs
  // below position seven could never appear: with 11 hubs and a limit of 6, the
  // event, sightseeing, Char Dham and tours-with-guide hubs were unreachable
  // from every caller, and adding more to the end would have been dead weight.
  //
  // The window now starts at an offset derived from the calling page's own silo,
  // so every hub is reachable and the links spread across families instead of
  // concentrating on the same six. Derived rather than random: a static build
  // must produce the same markup every time it runs.
  const entries = Object.entries(SILO_HUBS).filter(([k]) => k !== exclude);
  if (entries.length <= limit) return entries.map(([, v]) => v);
  // Seeded on the PAGE, not the silo. Seeding on `exclude` was the first
  // attempt and achieved nothing: only two values are ever passed — 'bus'
  // and 'tempo' — so it picked a different fixed six and left seven hubs,
  // including every one added for the starved families, still unreachable.
  const rotor = String(seed || exclude || '');
  let h = 0;
  for (let i = 0; i < rotor.length; i += 1) h = (h * 31 + rotor.charCodeAt(i)) % 9973;
  const start = h % entries.length;
  const out = [];
  for (let i = 0; i < limit; i += 1) {
    out.push(entries[(start + i) % entries.length][1]);
  }
  return out;
}

/**
 * Topical city adjacency — travel guide ↔ food tour ↔ shopping ↔ itinerary.
 * Filtered against an allowlist of cities we know publish that page type.
 */
const TOPICAL_CITIES = new Set(['agra', 'amritsar', 'jaipur', 'delhi', 'chandigarh', 'lucknow', 'varanasi', 'udaipur']);

function getCityTopicalLinks__raw(city, exclude = null) {
  if (!city) return [];
  const key = String(city).toLowerCase().replace(/\s+/g, '-');
  if (!TOPICAL_CITIES.has(key)) return [];
  const cap = capitalize(key);
  const all = [
    { kind: 'travel-guide', href: `/${key}-travel-guide`, anchor: `${cap} travel guide` },
    { kind: 'food-tour', href: `/${key}-food-tour`, anchor: `${cap} food tour` },
    { kind: 'shopping-guide', href: `/${key}-shopping-guide`, anchor: `${cap} shopping guide` },
    { kind: '1-day-itinerary', href: `/${key}-in-1-day-itinerary`, anchor: `1-day ${cap} itinerary` },
    { kind: '2-day-itinerary', href: `/${key}-in-2-days-itinerary`, anchor: `2-day ${cap} itinerary` },
  ];
  return all.filter((x) => x.kind !== exclude).map(({ href, anchor }) => ({ href, anchor }));
}

// ------------------------------------------------------------------
// utilities
// ------------------------------------------------------------------
function slugify(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, '-');
}
function capitalize(s) {
  if (!s) return '';
  return String(s).split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}
function pascalize(s) {
  // 'delhi' → 'Delhi', 'new-delhi' → 'New Delhi' (matches cityRoutesData keys)
  return String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}


// ---------------------------------------------------------------------------
// Week 47: every list this module returns is filtered against the build
// manifest (src/generated/known-routes.json) so no internal link points at a
// page that was never built. See src/lib/seo/route-exists.js for why.
// ---------------------------------------------------------------------------
export const getMoneyPageLinks = (...a) => deepFilterLinks(getMoneyPageLinks__raw(...a));
export const getRelatedRoutes = (...a) => deepFilterLinks(getRelatedRoutes__raw(...a));
export const getSiloHubLinks = (...a) => deepFilterLinks(getSiloHubLinks__raw(...a));
export const getCityTopicalLinks = (...a) => deepFilterLinks(getCityTopicalLinks__raw(...a));
