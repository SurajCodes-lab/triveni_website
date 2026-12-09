// Airport Service City Data
// Complete information for all city-specific airport services

export const airportCityData = {
  delhi: {
    name: "Delhi",
    airport: "Indira Gandhi International Airport (IGI)",
    airportCode: "DEL",
    description: "Premium airport taxi service in Delhi with 24/7 availability. Book reliable cab from Delhi Airport to anywhere in NCR - Noida, Gurgaon, Faridabad, Ghaziabad. IGI Airport Terminal 1, 2, 3 pickup and drop service.",
    keywords: "delhi airport taxi, IGI airport cab, delhi airport to city taxi, delhi airport pickup, delhi airport drop, indira gandhi airport taxi, terminal 3 taxi delhi, delhi airport transfer, airport cab delhi, delhi airport taxi booking, cheap airport taxi delhi, delhi airport cab service, 24x7 airport taxi delhi, delhi to airport cab, new delhi airport taxi, IGI terminal taxi, delhi airport shuttle, delhi ncr airport taxi, best airport taxi delhi, delhi airport taxi service near me, pre book delhi airport taxi, delhi airport cab fare, delhi airport to noida taxi, delhi airport to gurgaon cab, delhi airport taxi contact number, reliable airport taxi delhi, delhi airport pickup service, terminal 1 taxi delhi, terminal 2 taxi delhi, delhi airport outstation cab, delhi airport to agra taxi, delhi airport private taxi",
    routes: ["Delhi to Agra", "Delhi to Jaipur", "Delhi to Chandigarh", "Delhi to Shimla", "Delhi to Haridwar", "Delhi to Rishikesh"],
    distance: "25 km from city center",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Connaught Place", distance: "20 km", time: "45 mins" },
      { name: "Noida", distance: "30 km", time: "1 hour" },
      { name: "Gurgaon", distance: "25 km", time: "50 mins" },
      { name: "Agra", distance: "230 km", time: "3-4 hours" }
    ],
    nearbyAttractions: [
      "India Gate",
      "Red Fort",
      "Qutub Minar",
      "Lotus Temple",
      "Akshardham Temple"
    ]
  },
  jaipur: {
    name: "Jaipur",
    airport: "Jaipur International Airport",
    airportCode: "JAI",
    description: "Reliable airport cab service in Jaipur (Sanganer Airport). 24/7 taxi booking from Jaipur Airport to Pink City, tourist destinations, hotels and beyond. Pre-book for guaranteed pickup.",
    keywords: "jaipur airport taxi, sanganer airport cab, jaipur airport to city taxi, jaipur airport pickup, jaipur airport drop, jaipur airport transfer, airport taxi jaipur, jaipur airport cab booking, cheap airport taxi jaipur, jaipur airport cab service, jaipur to airport taxi, 24x7 airport cab jaipur, jaipur airport shuttle, jaipur international airport taxi, pink city airport taxi, best jaipur airport taxi, jaipur airport taxi service near me, pre book jaipur airport taxi, jaipur airport cab fare, jaipur airport to city palace taxi, jaipur airport to hawa mahal cab, reliable airport taxi jaipur, jaipur airport pickup and drop, sanganer airport cab service, jaipur airport outstation taxi, jaipur airport to delhi cab, jaipur airport to agra taxi, jaipur airport private cab",
    routes: ["Jaipur to Delhi", "Jaipur to Agra", "Jaipur to Udaipur", "Jaipur to Jodhpur", "Jaipur to Pushkar"],
    distance: "13 km from city center",
    terminals: "2 Terminals (T1 International, T2 Domestic)",
    popularDestinations: [
      { name: "City Palace", distance: "15 km", time: "30 mins" },
      { name: "Hawa Mahal", distance: "14 km", time: "25 mins" },
      { name: "Amer Fort", distance: "24 km", time: "45 mins" },
      { name: "Delhi", distance: "280 km", time: "5 hours" }
    ],
    nearbyAttractions: [
      "Hawa Mahal",
      "City Palace",
      "Amer Fort",
      "Jantar Mantar",
      "Jal Mahal"
    ]
  },
  chandigarh: {
    name: "Chandigarh",
    airport: "Chandigarh International Airport",
    airportCode: "IXC",
    description: "24/7 airport taxi service in Chandigarh. Book cab from Chandigarh Airport (Mohali Airport) to city, Panchkula, Zirakpur, Shimla, Manali. Professional drivers and clean vehicles.",
    keywords: "chandigarh airport taxi, mohali airport cab, chandigarh airport pickup, chandigarh airport drop, chandigarh airport transfer, airport taxi chandigarh, chandigarh airport cab booking, chandigarh to shimla airport taxi, chandigarh international airport taxi, chandigarh airport shuttle, IXC airport taxi, mohali to chandigarh airport, panchkula airport taxi, best chandigarh airport taxi, chandigarh airport taxi service near me, pre book chandigarh airport cab, chandigarh airport cab fare, chandigarh airport to shimla taxi, chandigarh airport to manali cab, reliable airport taxi chandigarh, chandigarh airport to zirakpur taxi, chandigarh airport outstation cab, mohali airport taxi booking, chandigarh airport private taxi, chandigarh airport to delhi cab",
    routes: ["Chandigarh to Shimla", "Chandigarh to Manali", "Chandigarh to Delhi", "Chandigarh to Amritsar"],
    distance: "11 km from city center",
    terminals: "1 Integrated Terminal (Domestic + International)",
    popularDestinations: [
      { name: "Sector 17", distance: "12 km", time: "25 mins" },
      { name: "Rock Garden", distance: "13 km", time: "30 mins" },
      { name: "Shimla", distance: "115 km", time: "3-4 hours" },
      { name: "Manali", distance: "310 km", time: "8 hours" }
    ],
    nearbyAttractions: [
      "Rock Garden",
      "Sukhna Lake",
      "Rose Garden",
      "Capitol Complex",
      "Sector 17 Market"
    ]
  },
  agra: {
    name: "Agra",
    airport: "Kheria Airport",
    airportCode: "AGR",
    description: "Airport taxi service in Agra. Cab booking from Agra Airport to Taj Mahal, city hotels, Delhi, Jaipur. Limited flight connectivity but we provide seamless airport transfers.",
    keywords: "agra airport taxi, kheria airport cab, agra airport pickup, agra to delhi airport taxi, agra airport transfer, taj mahal to airport taxi, agra airport cab booking, agra to jaipur airport, agra to delhi airport cab, agra airport shuttle, best agra airport taxi, agra airport taxi service near me, pre book agra airport cab, agra airport cab fare, agra taj mahal airport taxi, reliable airport taxi agra, agra airport to taj mahal taxi, agra airport outstation cab, agra airport private taxi, agra to delhi airport drop service",
    routes: ["Agra to Delhi", "Agra to Jaipur", "Agra to Gwalior", "Agra to Mathura"],
    distance: "13 km from city center",
    terminals: "1 Civil Terminal (Domestic)",
    popularDestinations: [
      { name: "Taj Mahal", distance: "15 km", time: "30 mins" },
      { name: "Agra Fort", distance: "12 km", time: "25 mins" },
      { name: "Delhi", distance: "230 km", time: "3-4 hours" },
      { name: "Jaipur", distance: "240 km", time: "4 hours" }
    ],
    nearbyAttractions: [
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Mehtab Bagh",
      "Itmad-ud-Daulah"
    ]
  },
  shimla: {
    name: "Shimla",
    airport: "Jubbarhatti Airport",
    airportCode: "SLV",
    description: "Shimla airport taxi service from Jubbarhatti Airport. Cab booking to Shimla city, Mall Road, Kufri, Chandigarh Airport. Limited flights but we ensure comfortable hill station transfers.",
    keywords: "shimla airport taxi, jubbarhatti airport cab, shimla airport pickup, shimla to chandigarh airport taxi, shimla to delhi airport, shimla airport transfer, shimla airport cab booking, shimla to airport cab, shimla airport shuttle, best shimla airport taxi, shimla airport taxi service near me, pre book shimla airport cab, shimla airport cab fare, jubbarhatti to shimla taxi, reliable airport taxi shimla, shimla airport to mall road taxi, shimla airport to kufri cab, shimla airport outstation taxi, shimla airport private cab, shimla to chandigarh airport drop",
    routes: ["Shimla to Chandigarh Airport", "Shimla to Delhi Airport", "Shimla to Manali", "Shimla to Dharamshala"],
    distance: "23 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Mall Road", distance: "25 km", time: "1 hour" },
      { name: "Kufri", distance: "36 km", time: "1.5 hours" },
      { name: "Chandigarh Airport", distance: "115 km", time: "3-4 hours" },
      { name: "Delhi", distance: "350 km", time: "8 hours" }
    ],
    nearbyAttractions: [
      "Mall Road",
      "Jakhu Temple",
      "Kufri",
      "The Ridge",
      "Christ Church"
    ]
  },
  manali: {
    name: "Manali",
    airport: "Bhuntar Airport (Kullu)",
    airportCode: "KUU",
    description: "Manali airport transfer from Bhuntar Airport (Kullu Airport). Taxi service from airport to Manali, Old Manali, Solang Valley. Scenic 50km journey with professional drivers.",
    keywords: "manali airport taxi, bhuntar airport cab, kullu airport to manali taxi, manali airport pickup, bhuntar to manali taxi, kullu manali airport cab, manali airport transfer, manali to chandigarh airport, manali to delhi airport, best manali airport taxi, manali airport taxi service near me, pre book manali airport cab, kullu airport cab fare, bhuntar to manali cab booking, reliable airport taxi manali, kullu airport to old manali taxi, manali airport to solang valley cab, manali airport outstation taxi, manali airport private cab, kullu bhuntar airport shuttle",
    routes: ["Manali to Chandigarh Airport", "Manali to Delhi Airport", "Manali to Shimla", "Manali to Dharamshala"],
    distance: "50 km from Kullu Airport",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Manali Mall Road", distance: "50 km", time: "2 hours" },
      { name: "Solang Valley", distance: "65 km", time: "2.5 hours" },
      { name: "Chandigarh Airport", distance: "310 km", time: "8 hours" },
      { name: "Delhi", distance: "540 km", time: "14 hours" }
    ],
    nearbyAttractions: [
      "Solang Valley",
      "Rohtang Pass",
      "Hadimba Temple",
      "Vashisht Hot Springs",
      "Old Manali"
    ]
  },
  amritsar: {
    name: "Amritsar",
    airport: "Sri Guru Ram Dass Jee International Airport",
    airportCode: "ATQ",
    description: "Amritsar airport taxi service available 24/7. Cab from airport to Golden Temple, city, Wagah Border, hotels. Pre-book for seamless airport transfers in the holy city.",
    keywords: "amritsar airport taxi, sri guru ram dass airport cab, amritsar airport pickup, amritsar airport drop, amritsar airport transfer, golden temple to airport taxi, amritsar airport cab booking, cheap airport taxi amritsar, amritsar international airport taxi, wagah border airport taxi, best amritsar airport taxi, amritsar airport taxi service near me, pre book amritsar airport cab, amritsar airport cab fare, amritsar airport to golden temple taxi, reliable airport taxi amritsar, amritsar airport to wagah border cab, amritsar airport outstation taxi, amritsar airport private cab, amritsar to chandigarh airport taxi, ATQ airport taxi service",
    routes: ["Amritsar to Chandigarh", "Amritsar to Delhi", "Amritsar to Dharamshala", "Amritsar to Pathankot"],
    distance: "11 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Golden Temple", distance: "13 km", time: "25 mins" },
      { name: "Wagah Border", distance: "35 km", time: "50 mins" },
      { name: "Chandigarh", distance: "240 km", time: "5 hours" },
      { name: "Delhi", distance: "460 km", time: "8 hours" }
    ],
    nearbyAttractions: [
      "Golden Temple",
      "Wagah Border",
      "Jallianwala Bagh",
      "Partition Museum",
      "Gobindgarh Fort"
    ]
  },
  dehradun: {
    name: "Dehradun",
    airport: "Jolly Grant Airport",
    airportCode: "DED",
    description: "Dehradun airport taxi from Jolly Grant Airport. Cab booking to Dehradun city, Mussoorie, Haridwar, Rishikesh. Gateway to Uttarakhand with reliable airport transfer service.",
    keywords: "dehradun airport taxi, jolly grant airport cab, dehradun airport pickup, dehradun airport drop, dehradun to haridwar airport taxi, dehradun to rishikesh airport, jolly grant to dehradun taxi, dehradun airport cab booking, cheap airport taxi dehradun, best dehradun airport taxi, dehradun airport taxi service near me, pre book dehradun airport cab, jolly grant airport cab fare, dehradun airport to mussoorie taxi, reliable airport taxi dehradun, jolly grant to rishikesh cab, dehradun airport outstation taxi, dehradun airport private cab, DED airport taxi service, dehradun airport to haridwar drop",
    routes: ["Dehradun to Haridwar", "Dehradun to Rishikesh", "Dehradun to Mussoorie", "Dehradun to Delhi"],
    distance: "25 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Dehradun City", distance: "25 km", time: "45 mins" },
      { name: "Mussoorie", distance: "60 km", time: "2 hours" },
      { name: "Haridwar", distance: "55 km", time: "1.5 hours" },
      { name: "Rishikesh", distance: "45 km", time: "1 hour" }
    ],
    nearbyAttractions: [
      "Robbers Cave",
      "Sahastradhara",
      "Tapkeshwar Temple",
      "Forest Research Institute",
      "Mussoorie"
    ]
  },
  haridwar: {
    name: "Haridwar",
    airport: "Via Jolly Grant Airport (Dehradun)",
    airportCode: "DED",
    description: "Haridwar airport transfer via Jolly Grant Airport (Dehradun). Direct cab from airport to Haridwar ghats, hotels, Rishikesh. Sacred city airport taxi service with experienced drivers.",
    keywords: "haridwar airport taxi, haridwar to jolly grant airport, haridwar to dehradun airport taxi, haridwar airport transfer, airport to har ki pauri taxi, haridwar airport cab booking, dehradun airport to haridwar, jolly grant to haridwar taxi, best haridwar airport taxi, haridwar airport taxi service near me, pre book haridwar airport cab, haridwar airport cab fare, jolly grant to har ki pauri taxi, reliable airport taxi haridwar, haridwar airport to rishikesh cab, haridwar airport outstation taxi, haridwar airport private cab, haridwar to delhi airport taxi, holy city airport taxi haridwar",
    routes: ["Haridwar to Delhi Airport", "Haridwar to Rishikesh", "Haridwar to Dehradun", "Haridwar to Mussoorie"],
    distance: "35 km from Jolly Grant Airport",
    terminals: "Via Dehradun Airport",
    popularDestinations: [
      { name: "Har Ki Pauri", distance: "38 km", time: "1 hour" },
      { name: "Rishikesh", distance: "25 km", time: "45 mins" },
      { name: "Dehradun", distance: "60 km", time: "2 hours" },
      { name: "Delhi", distance: "250 km", time: "5 hours" }
    ],
    nearbyAttractions: [
      "Har Ki Pauri",
      "Mansa Devi Temple",
      "Chandi Devi Temple",
      "Maya Devi Temple",
      "Bharat Mata Mandir"
    ]
  },
  rishikesh: {
    name: "Rishikesh",
    airport: "Via Jolly Grant Airport (Dehradun)",
    airportCode: "DED",
    description: "Rishikesh airport taxi via Jolly Grant Airport. Cab from Dehradun Airport to Rishikesh, Lakshman Jhula, Ram Jhula, ashrams. Yoga capital airport transfer with comfortable rides.",
    keywords: "rishikesh airport taxi, rishikesh to jolly grant airport, rishikesh to dehradun airport, rishikesh airport transfer, jolly grant to rishikesh taxi, lakshman jhula airport taxi, rishikesh airport cab booking, dehradun airport to rishikesh, best rishikesh airport taxi, rishikesh airport taxi service near me, pre book rishikesh airport cab, rishikesh airport cab fare, jolly grant to lakshman jhula taxi, reliable airport taxi rishikesh, rishikesh airport to ram jhula cab, rishikesh airport outstation taxi, rishikesh airport private cab, yoga capital airport taxi, rishikesh to delhi airport drop",
    routes: ["Rishikesh to Delhi Airport", "Rishikesh to Haridwar", "Rishikesh to Dehradun", "Rishikesh to Badrinath"],
    distance: "21 km from Jolly Grant Airport",
    terminals: "Via Dehradun Airport",
    popularDestinations: [
      { name: "Lakshman Jhula", distance: "25 km", time: "45 mins" },
      { name: "Ram Jhula", distance: "23 km", time: "40 mins" },
      { name: "Haridwar", distance: "25 km", time: "45 mins" },
      { name: "Delhi", distance: "240 km", time: "5 hours" }
    ],
    nearbyAttractions: [
      "Lakshman Jhula",
      "Ram Jhula",
      "Triveni Ghat",
      "Beatles Ashram",
      "Neelkanth Mahadev"
    ]
  },
  udaipur: {
    name: "Udaipur",
    airport: "Maharana Pratap Airport",
    airportCode: "UDR",
    description: "Udaipur airport taxi service from Maharana Pratap Airport. Cab booking to Lake Pichola, City Palace, hotels. City of Lakes airport transfer with premium service.",
    keywords: "udaipur airport taxi, maharana pratap airport cab, udaipur airport pickup, udaipur airport drop, udaipur airport transfer, lake pichola airport taxi, udaipur airport cab booking, udaipur to jaipur airport, udaipur airport shuttle, best udaipur airport taxi, udaipur airport taxi service near me, pre book udaipur airport cab, udaipur airport cab fare, udaipur airport to city palace taxi, reliable airport taxi udaipur, udaipur airport to lake pichola cab, udaipur airport outstation taxi, udaipur airport private cab, city of lakes airport taxi, UDR airport taxi service",
    routes: ["Udaipur to Jaipur", "Udaipur to Jodhpur", "Udaipur to Mount Abu", "Udaipur to Ahmedabad"],
    distance: "22 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Lake Pichola", distance: "24 km", time: "40 mins" },
      { name: "City Palace", distance: "23 km", time: "40 mins" },
      { name: "Jaipur", distance: "395 km", time: "6-7 hours" },
      { name: "Jodhpur", distance: "265 km", time: "5 hours" }
    ],
    nearbyAttractions: [
      "Lake Pichola",
      "City Palace",
      "Jag Mandir",
      "Saheliyon Ki Bari",
      "Fateh Sagar Lake"
    ]
  },
  ayodhya: {
    name: "Ayodhya",
    airport: "Via Lucknow Airport (Chaudhary Charan Singh Airport)",
    airportCode: "LKO",
    description: "Ayodhya airport transfer via Lucknow Airport. Cab from Lucknow to Ayodhya Ram Mandir, temples, ghats. Sacred city taxi service with knowledgeable drivers.",
    keywords: "ayodhya airport taxi, ayodhya to lucknow airport, lucknow to ayodhya taxi, ayodhya airport transfer, ram mandir airport taxi, ayodhya airport cab booking, lucknow airport to ayodhya cab, ayodhya to delhi airport, best ayodhya airport taxi, ayodhya airport taxi service near me, pre book ayodhya airport cab, ayodhya airport cab fare, lucknow to ram mandir taxi, reliable airport taxi ayodhya, ayodhya airport to ram janmabhoomi cab, ayodhya airport outstation taxi, ayodhya airport private cab, sacred city airport taxi, LKO to ayodhya taxi service",
    routes: ["Ayodhya to Lucknow Airport", "Ayodhya to Delhi Airport", "Ayodhya to Varanasi", "Ayodhya to Prayagraj"],
    distance: "140 km from Lucknow Airport",
    terminals: "Via Lucknow Airport",
    popularDestinations: [
      { name: "Ram Mandir", distance: "145 km", time: "3 hours" },
      { name: "Lucknow", distance: "140 km", time: "3 hours" },
      { name: "Varanasi", distance: "210 km", time: "4 hours" },
      { name: "Delhi", distance: "635 km", time: "12 hours" }
    ],
    nearbyAttractions: [
      "Ram Mandir",
      "Hanuman Garhi",
      "Kanak Bhawan",
      "Saryu River Ghat",
      "Ram Ki Paidi"
    ]
  },
  // Ahmedabad completes the fifteen cities in the client SEO proposal. It was
  // the only one with vehicle landing pages but no airport page, which read as
  // an oversight rather than a decision.
  ahmedabad: {
    name: "Ahmedabad",
    airport: "Sardar Vallabhbhai Patel International Airport",
    airportCode: "AMD",
    description: "Ahmedabad airport taxi service from Sardar Vallabhbhai Patel International Airport. Cab booking to Sabarmati Ashram, Gandhinagar, city hotels and the Statue of Unity. Fixed fares, flight tracking and 60 minutes free waiting.",
    keywords: "ahmedabad airport taxi, ahmedabad airport cab, AMD airport taxi, ahmedabad airport pickup, ahmedabad airport drop, ahmedabad airport transfer, sardar vallabhbhai patel airport taxi, ahmedabad airport cab booking, ahmedabad airport to gandhinagar taxi, ahmedabad airport to statue of unity cab, ahmedabad airport shuttle, best ahmedabad airport taxi, ahmedabad airport taxi service near me, pre book ahmedabad airport cab, ahmedabad airport cab fare, ahmedabad airport to sabarmati ashram taxi, reliable airport taxi ahmedabad, ahmedabad airport outstation taxi, ahmedabad airport private cab, ahmedabad airport to udaipur taxi, ahmedabad airport to mount abu cab, ahmedabad airport terminal 1 taxi, ahmedabad airport terminal 2 taxi",
    routes: ["Ahmedabad to Udaipur", "Ahmedabad to Mount Abu", "Ahmedabad to Statue of Unity", "Ahmedabad to Jaipur"],
    distance: "9 km from city center",
    terminals: "2 Terminals (T1 Domestic, T2 International)",
    popularDestinations: [
      { name: "Sabarmati Ashram", distance: "12 km", time: "25 mins" },
      { name: "Gandhinagar", distance: "25 km", time: "40 mins" },
      { name: "Statue of Unity", distance: "200 km", time: "3-4 hours" },
      { name: "Udaipur", distance: "260 km", time: "4-5 hours" }
    ],
    nearbyAttractions: [
      "Sabarmati Ashram",
      "Adalaj Stepwell",
      "Sidi Saiyyed Mosque",
      "Kankaria Lake",
      "Sabarmati Riverfront"
    ]
  },
  jodhpur: {
    name: "Jodhpur",
    airport: "Jodhpur Airport",
    airportCode: "JDH",
    description: "Jodhpur airport taxi service from Jodhpur Airport. Cab booking to Mehrangarh Fort, Umaid Bhawan Palace, city hotels. Blue City airport transfer with reliable service.",
    keywords: "jodhpur airport taxi, jodhpur airport cab, jodhpur airport pickup, jodhpur airport drop, jodhpur airport transfer, mehrangarh fort airport taxi, jodhpur airport cab booking, jodhpur to jaisalmer airport taxi, jodhpur airport shuttle, best jodhpur airport taxi, jodhpur airport taxi service near me, pre book jodhpur airport cab, jodhpur airport cab fare, jodhpur airport to umaid bhawan taxi, reliable airport taxi jodhpur, jodhpur airport to mehrangarh fort cab, jodhpur airport outstation taxi, jodhpur airport private cab, blue city airport taxi, JDH airport taxi service, jodhpur airport to jaipur cab, jodhpur airport to udaipur taxi",
    routes: ["Jodhpur to Jaisalmer", "Jodhpur to Jaipur", "Jodhpur to Udaipur", "Jodhpur to Mount Abu"],
    distance: "5 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Mehrangarh Fort", distance: "8 km", time: "20 mins" },
      { name: "Umaid Bhawan Palace", distance: "6 km", time: "15 mins" },
      { name: "Jaisalmer", distance: "285 km", time: "5 hours" },
      { name: "Jaipur", distance: "335 km", time: "5-6 hours" }
    ],
    nearbyAttractions: [
      "Mehrangarh Fort",
      "Umaid Bhawan Palace",
      "Jaswant Thada",
      "Clock Tower Market",
      "Mandore Gardens"
    ]
  },
  jewar: {
    name: "Jewar",
    airport: "Noida International Airport (NIA)",
    airportCode: "NIA",
    description: "Premium taxi service from Noida International Airport (Jewar Airport). 24/7 cab booking from Jewar Airport to Noida, Greater Noida, Delhi, Agra, Mathura. India's newest greenfield international airport with seamless airport transfers.",
    keywords: "jewar airport taxi, noida international airport cab, jewar airport pickup, jewar airport drop, NIA airport taxi, jewar airport to noida taxi, jewar airport to delhi cab, jewar airport transfer, jewar airport cab booking, noida airport taxi service, jewar airport to agra taxi, jewar airport to greater noida cab, jewar airport to mathura taxi, cheap airport taxi jewar, best jewar airport taxi, jewar airport taxi service near me, pre book jewar airport cab, jewar airport cab fare, reliable airport taxi jewar, jewar airport private cab, jewar airport to ghaziabad taxi, gautam buddha nagar airport taxi, jewar airport outstation cab, NIA terminal taxi, jewar international airport cab service, noida airport pickup service, jewar airport 24x7 taxi",
    routes: ["Jewar to Delhi", "Jewar to Agra", "Jewar to Noida", "Jewar to Mathura", "Jewar to Greater Noida", "Jewar to Aligarh"],
    distance: "72 km from Delhi, 130 km from Agra",
    terminals: "1 Terminal (International & Domestic)",
    popularDestinations: [
      { name: "Noida Sector 18", distance: "35 km", time: "40 mins" },
      { name: "Greater Noida (Pari Chowk)", distance: "25 km", time: "30 mins" },
      { name: "Delhi Connaught Place", distance: "72 km", time: "1.5 hours" },
      { name: "Agra (Taj Mahal)", distance: "130 km", time: "2 hours" },
      { name: "Mathura", distance: "90 km", time: "1.5 hours" },
      { name: "Ghaziabad", distance: "55 km", time: "1 hour" }
    ],
    nearbyAttractions: [
      "Buddh International Circuit",
      "Surajpur Wetland",
      "Worlds of Wonder",
      "ISKCON Noida",
      "Okhla Bird Sanctuary",
      "Taj Mahal (Agra)"
    ]
  },
  hindon: {
    name: "Hindon (Ghaziabad)",
    airport: "Hindon Airport Civil Terminal",
    airportCode: "HDO",
    description: "Taxi service from Hindon Airport (Ghaziabad), Delhi NCR's third commercial airport. 24/7 cab booking from Hindon civil terminal to Ghaziabad, Noida, Delhi, Meerut, Greater Noida and outstation destinations. Flight-tracked pickup for all RCS-UDAN domestic flights.",
    keywords: "hindon airport taxi, hindon airport cab, ghaziabad airport taxi, HDO airport taxi, hindon civil terminal cab, hindon airport pickup, hindon airport drop, hindon airport to delhi taxi, hindon airport to noida cab, hindon airport to ghaziabad taxi, hindon airport to meerut taxi, hindon airport transfer, hindon airport cab booking, hindon airport taxi service near me, pre book hindon airport cab, hindon airport cab fare, hindon domestic terminal taxi, hindon airport outstation cab, hindon airport to gurgaon cab, hindon airport to haridwar taxi, ghaziabad hindon terminal taxi, hindon airport 24x7 taxi, reliable airport taxi hindon",
    routes: ["Hindon to Delhi", "Hindon to Noida", "Hindon to Meerut", "Hindon to Greater Noida", "Hindon to Haridwar", "Hindon to Agra"],
    distance: "8 km from Ghaziabad city, 30 km from Central Delhi",
    terminals: "1 Civil Terminal (Domestic)",
    popularDestinations: [
      { name: "Ghaziabad City", distance: "8 km", time: "20 mins" },
      { name: "Noida Sector 18", distance: "25 km", time: "45 mins" },
      { name: "Delhi Connaught Place", distance: "30 km", time: "1 hour" },
      { name: "Meerut", distance: "55 km", time: "1.5 hours" },
      { name: "Gurgaon", distance: "50 km", time: "1.5 hours" }
    ],
    nearbyAttractions: [
      "Akshardham Temple",
      "Red Fort",
      "ISKCON Noida",
      "Swarn Jayanti Park",
      "Drizzling Land Water Park"
    ]
  },
  srinagar: {
    name: "Srinagar",
    airport: "Sheikh ul-Alam International Airport",
    airportCode: "SXR",
    description: "Srinagar airport taxi service from Sheikh ul-Alam Airport. Cab booking to Dal Lake, houseboats, Gulmarg, Pahalgam, Sonmarg. Kashmir valley airport transfer with experienced drivers.",
    keywords: "srinagar airport taxi, srinagar airport cab, sheikh ul alam airport taxi, srinagar airport pickup, srinagar airport drop, srinagar airport transfer, dal lake airport taxi, srinagar airport cab booking, srinagar to gulmarg airport taxi, srinagar airport shuttle, best srinagar airport taxi, srinagar airport taxi service near me, pre book srinagar airport cab, srinagar airport cab fare, srinagar airport to dal lake taxi, reliable airport taxi srinagar, srinagar airport to gulmarg cab, srinagar airport to pahalgam taxi, kashmir airport taxi, SXR airport taxi service, srinagar airport to sonmarg cab, srinagar airport houseboat transfer",
    routes: ["Srinagar to Gulmarg", "Srinagar to Pahalgam", "Srinagar to Sonmarg", "Srinagar to Leh"],
    distance: "14 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Dal Lake", distance: "17 km", time: "35 mins" },
      { name: "Mughal Gardens", distance: "20 km", time: "40 mins" },
      { name: "Gulmarg", distance: "65 km", time: "2 hours" },
      { name: "Pahalgam", distance: "110 km", time: "3 hours" }
    ],
    nearbyAttractions: [
      "Dal Lake",
      "Mughal Gardens",
      "Shankaracharya Temple",
      "Hazratbal Shrine",
      "Nigeen Lake"
    ]
  },
  lucknow: {
    name: "Lucknow",
    airport: "Chaudhary Charan Singh International Airport",
    airportCode: "LKO",
    description: "Lucknow airport taxi service from Chaudhary Charan Singh International Airport (Amausi Airport). 24/7 cab booking to Hazratganj, Gomti Nagar, Bara Imambara, hotels, Ayodhya and Kanpur. City of Nawabs airport transfer with courteous drivers.",
    keywords: "lucknow airport taxi, chaudhary charan singh airport cab, amausi airport taxi, lucknow airport pickup, lucknow airport drop, lucknow airport transfer, lucknow airport cab booking, lucknow airport to hazratganj taxi, lucknow airport to gomti nagar cab, cheap airport taxi lucknow, best lucknow airport taxi, lucknow airport taxi service near me, pre book lucknow airport cab, lucknow airport cab fare, lucknow airport to bara imambara taxi, reliable airport taxi lucknow, lucknow airport to ayodhya cab, lucknow airport to kanpur taxi, lucknow airport outstation cab, lucknow airport private taxi, LKO airport taxi service, lucknow international airport cab, city of nawabs airport taxi, lucknow airport 24x7 taxi",
    routes: ["Lucknow to Ayodhya", "Lucknow to Kanpur", "Lucknow to Varanasi", "Lucknow to Prayagraj", "Lucknow to Agra"],
    distance: "14 km from city center",
    terminals: "2 Terminals (T1 Domestic, T2 International)",
    popularDestinations: [
      { name: "Hazratganj", distance: "16 km", time: "35 mins" },
      { name: "Gomti Nagar", distance: "20 km", time: "40 mins" },
      { name: "Bara Imambara", distance: "18 km", time: "40 mins" },
      { name: "Ayodhya", distance: "140 km", time: "3 hours" },
      { name: "Kanpur", distance: "85 km", time: "2 hours" }
    ],
    nearbyAttractions: [
      "Bara Imambara",
      "Chota Imambara",
      "Rumi Darwaza",
      "British Residency",
      "Ambedkar Memorial Park"
    ]
  },
  varanasi: {
    name: "Varanasi",
    airport: "Lal Bahadur Shastri International Airport",
    airportCode: "VNS",
    description: "Varanasi airport taxi service from Lal Bahadur Shastri International Airport (Babatpur Airport). 24/7 cab from airport to Dashashwamedh Ghat, Kashi Vishwanath Temple, Sarnath, hotels and Prayagraj. Spiritual city airport transfer with experienced drivers.",
    keywords: "varanasi airport taxi, lal bahadur shastri airport cab, babatpur airport taxi, varanasi airport pickup, varanasi airport drop, varanasi airport transfer, varanasi airport cab booking, varanasi airport to ghat taxi, varanasi airport to kashi vishwanath cab, cheap airport taxi varanasi, best varanasi airport taxi, varanasi airport taxi service near me, pre book varanasi airport cab, varanasi airport cab fare, varanasi airport to dashashwamedh ghat taxi, reliable airport taxi varanasi, varanasi airport to sarnath cab, varanasi airport to prayagraj taxi, varanasi airport outstation cab, varanasi airport private taxi, VNS airport taxi service, banaras airport taxi, kashi airport taxi, varanasi airport 24x7 taxi",
    routes: ["Varanasi to Sarnath", "Varanasi to Prayagraj", "Varanasi to Ayodhya", "Varanasi to Bodh Gaya", "Varanasi to Lucknow"],
    distance: "26 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Dashashwamedh Ghat", distance: "28 km", time: "1 hour" },
      { name: "Kashi Vishwanath Temple", distance: "28 km", time: "1 hour" },
      { name: "Sarnath", distance: "30 km", time: "1 hour" },
      { name: "Prayagraj", distance: "125 km", time: "3 hours" },
      { name: "Bodh Gaya", distance: "260 km", time: "5-6 hours" }
    ],
    nearbyAttractions: [
      "Kashi Vishwanath Temple",
      "Dashashwamedh Ghat",
      "Sarnath",
      "Assi Ghat",
      "Manikarnika Ghat"
    ]
  },
  gwalior: {
    name: "Gwalior",
    airport: "Rajmata Vijaya Raje Scindia Air Terminal",
    airportCode: "GWL",
    description: "Gwalior airport taxi service from Rajmata Vijaya Raje Scindia Air Terminal (Maharajpura Airport). Cab booking to Gwalior Fort, Jai Vilas Palace, city hotels, Agra and Jhansi. Reliable airport transfer with professional drivers.",
    keywords: "gwalior airport taxi, rajmata vijaya raje scindia airport cab, maharajpura airport taxi, gwalior airport pickup, gwalior airport drop, gwalior airport transfer, gwalior airport cab booking, gwalior airport to fort taxi, gwalior airport to jai vilas palace cab, cheap airport taxi gwalior, best gwalior airport taxi, gwalior airport taxi service near me, pre book gwalior airport cab, gwalior airport cab fare, gwalior airport to city taxi, reliable airport taxi gwalior, gwalior airport to agra cab, gwalior airport to jhansi taxi, gwalior airport outstation cab, gwalior airport private taxi, GWL airport taxi service, gwalior airport to orchha taxi",
    routes: ["Gwalior to Agra", "Gwalior to Jhansi", "Gwalior to Orchha", "Gwalior to Datia", "Gwalior to Shivpuri"],
    distance: "10 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Gwalior Fort", distance: "12 km", time: "30 mins" },
      { name: "Jai Vilas Palace", distance: "11 km", time: "25 mins" },
      { name: "Agra", distance: "120 km", time: "2-3 hours" },
      { name: "Jhansi", distance: "100 km", time: "2 hours" },
      { name: "Orchha", distance: "120 km", time: "2.5 hours" }
    ],
    nearbyAttractions: [
      "Gwalior Fort",
      "Jai Vilas Palace",
      "Sas Bahu Temple",
      "Tansen Tomb",
      "Teli Ka Mandir"
    ]
  },
  bikaner: {
    name: "Bikaner",
    airport: "Nal Airport",
    airportCode: "BKB",
    description: "Bikaner airport taxi service from Nal Airport. Cab booking to Junagarh Fort, Karni Mata Temple, city hotels, Jaisalmer and Jodhpur. Camel country airport transfer with reliable desert drivers.",
    keywords: "bikaner airport taxi, nal airport cab, bikaner airport pickup, bikaner airport drop, bikaner airport transfer, bikaner airport cab booking, bikaner airport to junagarh fort taxi, bikaner airport to city cab, cheap airport taxi bikaner, best bikaner airport taxi, bikaner airport taxi service near me, pre book bikaner airport cab, bikaner airport cab fare, nal airport to bikaner taxi, reliable airport taxi bikaner, bikaner airport to karni mata temple cab, bikaner airport to jaisalmer taxi, bikaner airport to jodhpur cab, bikaner airport outstation taxi, bikaner airport private cab, BKB airport taxi service, deshnok temple airport taxi",
    routes: ["Bikaner to Jaisalmer", "Bikaner to Jodhpur", "Bikaner to Jaipur", "Bikaner to Deshnok", "Bikaner to Mandawa"],
    distance: "16 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Junagarh Fort", distance: "18 km", time: "35 mins" },
      { name: "Karni Mata Temple", distance: "45 km", time: "1 hour" },
      { name: "Jaisalmer", distance: "330 km", time: "5-6 hours" },
      { name: "Jodhpur", distance: "250 km", time: "4-5 hours" },
      { name: "Jaipur", distance: "335 km", time: "6 hours" }
    ],
    nearbyAttractions: [
      "Junagarh Fort",
      "Karni Mata Temple",
      "Lalgarh Palace",
      "Rampuria Havelis",
      "National Research Centre on Camel"
    ]
  },
  jaisalmer: {
    name: "Jaisalmer",
    airport: "Jaisalmer Airport",
    airportCode: "JSA",
    description: "Jaisalmer airport taxi service from Jaisalmer Airport. Cab booking to Sonar Quila (Golden Fort), Sam Sand Dunes, hotels, desert camps and Jodhpur. Golden City airport transfer with experienced desert drivers.",
    keywords: "jaisalmer airport taxi, jaisalmer airport cab, jaisalmer airport pickup, jaisalmer airport drop, jaisalmer airport transfer, jaisalmer airport cab booking, jaisalmer airport to golden fort taxi, jaisalmer airport to sam sand dunes cab, cheap airport taxi jaisalmer, best jaisalmer airport taxi, jaisalmer airport taxi service near me, pre book jaisalmer airport cab, jaisalmer airport cab fare, jaisalmer airport to sonar quila taxi, reliable airport taxi jaisalmer, jaisalmer airport to desert camp cab, jaisalmer airport to jodhpur taxi, jaisalmer airport outstation cab, jaisalmer airport private taxi, JSA airport taxi service, golden city airport taxi, jaisalmer airport to bikaner cab",
    routes: ["Jaisalmer to Jodhpur", "Jaisalmer to Bikaner", "Jaisalmer to Sam Sand Dunes", "Jaisalmer to Jaipur"],
    distance: "5 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Jaisalmer Fort (Sonar Quila)", distance: "7 km", time: "20 mins" },
      { name: "Sam Sand Dunes", distance: "45 km", time: "1 hour" },
      { name: "Patwon Ki Haveli", distance: "6 km", time: "15 mins" },
      { name: "Jodhpur", distance: "285 km", time: "5 hours" },
      { name: "Bikaner", distance: "330 km", time: "5-6 hours" }
    ],
    nearbyAttractions: [
      "Jaisalmer Fort",
      "Sam Sand Dunes",
      "Patwon Ki Haveli",
      "Gadisar Lake",
      "Kuldhara Village"
    ]
  },
  prayagraj: {
    name: "Prayagraj",
    airport: "Prayagraj Airport (Bamrauli)",
    airportCode: "IXD",
    description: "Prayagraj airport taxi service from Prayagraj Airport (Bamrauli Airport). Cab booking to Triveni Sangam, Allahabad Fort, hotels, Varanasi and Ayodhya. Kumbh city airport transfer with reliable drivers.",
    keywords: "prayagraj airport taxi, bamrauli airport cab, allahabad airport taxi, prayagraj airport pickup, prayagraj airport drop, prayagraj airport transfer, prayagraj airport cab booking, prayagraj airport to sangam taxi, prayagraj airport to city cab, cheap airport taxi prayagraj, best prayagraj airport taxi, prayagraj airport taxi service near me, pre book prayagraj airport cab, prayagraj airport cab fare, prayagraj airport to triveni sangam taxi, reliable airport taxi prayagraj, prayagraj airport to varanasi cab, prayagraj airport to ayodhya taxi, prayagraj airport outstation cab, prayagraj airport private taxi, IXD airport taxi service, allahabad airport cab service, kumbh city airport taxi",
    routes: ["Prayagraj to Varanasi", "Prayagraj to Ayodhya", "Prayagraj to Lucknow", "Prayagraj to Chitrakoot", "Prayagraj to Kanpur"],
    distance: "12 km from city center",
    terminals: "1 Terminal",
    popularDestinations: [
      { name: "Triveni Sangam", distance: "20 km", time: "45 mins" },
      { name: "Allahabad Fort", distance: "18 km", time: "40 mins" },
      { name: "Anand Bhavan", distance: "16 km", time: "35 mins" },
      { name: "Varanasi", distance: "125 km", time: "3 hours" },
      { name: "Ayodhya", distance: "170 km", time: "3.5 hours" }
    ],
    nearbyAttractions: [
      "Triveni Sangam",
      "Allahabad Fort",
      "Anand Bhavan",
      "Khusro Bagh",
      "All Saints Cathedral"
    ]
  },
  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "noida": {
    name: "Noida",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Noida: flight-tracked pickups and drops between IGI Airport and every Noida sector, through the DND or Kalindi Kunj. Noida International Airport at Jewar is served on the same basis for flights that use it. Fixed quote, terminal meeting point and free waiting confirmed before travel.",
    keywords: "noida airport taxi, noida to delhi airport cab, igi airport to noida taxi, noida airport transfer, delhi airport to noida sector 62 cab, noida to jewar airport taxi, airport cab noida sector 18, noida airport pickup, noida airport drop, terminal 3 to noida taxi",
    routes: ["Noida to Agra", "Noida to Jaipur", "Noida to Haridwar", "Noida to Chandigarh", "Noida to Dehradun"],
    distance: "35–40 km from Noida (IGI Terminal 3); Jewar 55 km",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Noida Sector 18", distance: "35–40 km", time: "60–80 min" },
      { name: "Indirapuram", distance: "38 km", time: "65–85 min" },
      { name: "Greater Noida", distance: "55 km", time: "80–100 min" },
      { name: "Greater Noida West", distance: "57 km", time: "90–110 min" },
    ],
    nearbyAttractions: [
      "DLF Mall of India",
      "Worlds of Wonder",
      "Okhla Bird Sanctuary",
      "Akshardham Temple",
      "ISKCON Noida",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "greater-noida": {
    name: "Greater Noida",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Greater Noida: IGI Airport to Pari Chowk, Knowledge Park, Alpha, Beta, Gamma and the Expo Mart with flight tracking, and the shorter run to Noida International Airport at Jewar on the Yamuna Expressway. Fixed quote and meeting point confirmed before travel.",
    keywords: "greater noida airport taxi, greater noida to delhi airport cab, igi to greater noida taxi, jewar airport to greater noida taxi, pari chowk airport cab, knowledge park airport taxi, expo mart airport transfer, greater noida airport pickup, greater noida airport drop",
    routes: ["Greater Noida to Agra", "Greater Noida to Jaipur", "Greater Noida to Haridwar", "Greater Noida to Mathura", "Greater Noida to Dehradun"],
    distance: "55 km from Greater Noida (IGI Terminal 3); Jewar 40 km",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Greater Noida (Pari Chowk)", distance: "55 km", time: "80–100 min" },
      { name: "Greater Noida West", distance: "57 km", time: "90–110 min" },
      { name: "Crossings Republik", distance: "47 km", time: "75–95 min" },
      { name: "Noida Sector 18", distance: "35–40 km", time: "60–80 min" },
    ],
    nearbyAttractions: [
      "India Expo Mart",
      "Pari Chowk",
      "Jaypee Greens Golf Course",
      "Akshardham Temple",
      "Okhla Bird Sanctuary",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "ghaziabad": {
    name: "Ghaziabad",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Ghaziabad: IGI Airport to Raj Nagar, Indirapuram, Vaishali, Vasundhara, Crossings Republik and Raj Nagar Extension with flight tracking, from our own base at Mohan Nagar. Hindon civil terminal, eight kilometres from the city, is served on the same basis.",
    keywords: "ghaziabad airport taxi, ghaziabad to delhi airport cab, igi airport to ghaziabad taxi, hindon airport taxi ghaziabad, raj nagar airport cab, ghaziabad airport transfer, ghaziabad airport pickup, ghaziabad airport drop, terminal 3 to ghaziabad taxi",
    routes: ["Ghaziabad to Haridwar", "Ghaziabad to Agra", "Ghaziabad to Jaipur", "Ghaziabad to Dehradun", "Ghaziabad to Rishikesh"],
    distance: "45–50 km from Ghaziabad (IGI Terminal 3); Hindon civil terminal 8 km",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Vaishali", distance: "32 km", time: "55–75 min" },
      { name: "Indirapuram", distance: "38 km", time: "65–85 min" },
      { name: "Ghaziabad (Raj Nagar)", distance: "45–50 km", time: "75–95 min" },
      { name: "Crossings Republik", distance: "47 km", time: "75–95 min" },
      { name: "Raj Nagar Extension", distance: "52 km", time: "85–105 min" },
    ],
    nearbyAttractions: [
      "Akshardham Temple",
      "Swarn Jayanti Park",
      "Drizzling Land Water Park",
      "Red Fort",
      "ISKCON Noida",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "faridabad": {
    name: "Faridabad",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Faridabad: IGI Airport to NIT, Sector 15, Old Faridabad, Ballabhgarh and the Surajkund side with flight tracking, a fixed quote and the terminal meeting point confirmed before travel. Nizamuddin and New Delhi station drops on the same basis.",
    keywords: "faridabad airport taxi, faridabad to delhi airport cab, igi airport to faridabad taxi, faridabad airport transfer, ballabhgarh airport cab, faridabad airport pickup, faridabad airport drop, terminal 3 to faridabad taxi, faridabad to igi cab",
    routes: ["Faridabad to Agra", "Faridabad to Mathura", "Faridabad to Jaipur", "Faridabad to Haridwar", "Faridabad to Rishikesh"],
    distance: "35 km from Faridabad (IGI Terminal 3)",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "South Delhi", distance: "15 km", time: "30–45 min" },
      { name: "Faridabad (NIT and Sector 15)", distance: "35 km", time: "60–80 min" },
    ],
    nearbyAttractions: [
      "Surajkund",
      "Badkhal Lake",
      "Lotus Temple",
      "Qutub Minar",
      "Humayun’s Tomb",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "gurgaon": {
    name: "Gurgaon",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Gurgaon: IGI Airport to Cyber City, DLF Phases 1 to 5, Golf Course Road, Sohna Road, Udyog Vihar and Manesar with flight tracking. The closest NCR city to the airport, so the quote is a short fixed one and the meeting point is confirmed before travel.",
    keywords: "gurgaon airport taxi, gurgaon to delhi airport cab, igi airport to gurgaon taxi, cyber city airport cab, gurugram airport transfer, gurgaon airport pickup, gurgaon airport drop, terminal 3 to gurgaon taxi, dlf phase airport taxi, manesar airport cab",
    routes: ["Gurgaon to Jaipur", "Gurgaon to Agra", "Gurgaon to Chandigarh", "Gurgaon to Haridwar", "Gurgaon to Dehradun"],
    distance: "15 km from Gurgaon (IGI Terminal 3)",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Dwarka", distance: "12 km", time: "20–30 min" },
      { name: "Gurgaon (Cyber City)", distance: "15 km", time: "30–45 min" },
      { name: "Janakpuri", distance: "15 km", time: "30–40 min" },
      { name: "South Delhi", distance: "15 km", time: "30–45 min" },
    ],
    nearbyAttractions: [
      "Cyber Hub",
      "Kingdom of Dreams",
      "Sultanpur Bird Sanctuary",
      "Qutub Minar",
      "Lotus Temple",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "meerut": {
    name: "Meerut",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Meerut: IGI Airport to Meerut Cantt, Shastri Nagar, Modipuram and Partapur over the Delhi-Meerut Expressway with flight tracking, a fixed quote and the terminal meeting point confirmed before travel. Hindon civil terminal is served on the same basis.",
    keywords: "meerut airport taxi, meerut to delhi airport cab, igi airport to meerut taxi, meerut airport transfer, meerut airport pickup, meerut airport drop, terminal 3 to meerut taxi, hindon airport to meerut cab, modipuram airport taxi",
    routes: ["Meerut to Haridwar", "Meerut to Dehradun", "Meerut to Rishikesh", "Meerut to Nainital", "Meerut to Agra"],
    distance: "95 km from Meerut (IGI Terminal 3)",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Muradnagar", distance: "58 km", time: "95–115 min" },
      { name: "Modinagar", distance: "72 km", time: "110–135 min" },
      { name: "Hapur", distance: "88 km", time: "2h–2h 30m" },
      { name: "Meerut", distance: "95 km", time: "2h–2h 30m" },
    ],
    nearbyAttractions: [
      "Augharnath Temple",
      "Shahid Smarak",
      "Suraj Kund Park",
      "Hastinapur",
      "St. John’s Church",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "indirapuram": {
    name: "Indirapuram",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Indirapuram: IGI Airport to Ahinsa Khand, Niti Khand, Shakti Khand, Vaibhav Khand and Gyan Khand with society-gate pickup, flight tracking and a fixed quote, from our base at Mohan Nagar a quarter of an hour away.",
    keywords: "indirapuram airport taxi, indirapuram to delhi airport cab, igi airport to indirapuram taxi, ahinsa khand airport cab, indirapuram airport transfer, indirapuram airport pickup, indirapuram airport drop, terminal 3 to indirapuram taxi",
    routes: ["Ghaziabad to Haridwar", "Ghaziabad to Agra", "Ghaziabad to Dehradun", "Ghaziabad to Rishikesh", "Ghaziabad to Mathura"],
    distance: "38 km from Indirapuram (IGI Terminal 3)",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Vaishali", distance: "32 km", time: "55–75 min" },
      { name: "Vasundhara", distance: "35 km", time: "60–80 min" },
      { name: "Sahibabad", distance: "35 km", time: "60–80 min" },
      { name: "Indirapuram", distance: "38 km", time: "65–85 min" },
    ],
    nearbyAttractions: [
      "Shipra Mall",
      "Swarn Jayanti Park",
      "Akshardham Temple",
      "ISKCON Noida",
      "Drizzling Land Water Park",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "vaishali": {
    name: "Vaishali",
    airport: "Indira Gandhi International Airport (IGI), Delhi",
    airportCode: "DEL",
    description: "Airport taxi for Vaishali and Kaushambi: IGI Airport to the Vaishali sectors, the Link Road and the Kaushambi side with flight tracking, society-gate pickup and a fixed quote. The Blue Line terminus is the landmark and Anand Vihar is minutes away for train connections.",
    keywords: "vaishali airport taxi, vaishali ghaziabad to delhi airport cab, igi airport to vaishali taxi, kaushambi airport cab, vaishali airport transfer, vaishali airport pickup, vaishali airport drop, terminal 3 to vaishali taxi",
    routes: ["Ghaziabad to Haridwar", "Ghaziabad to Agra", "Ghaziabad to Dehradun", "Ghaziabad to Rishikesh", "Ghaziabad to Mathura"],
    distance: "32 km from Vaishali (IGI Terminal 3)",
    terminals: "3 Terminals (T1, T2, T3)",
    popularDestinations: [
      { name: "Anand Vihar", distance: "27 km", time: "55–75 min" },
      { name: "Vaishali", distance: "32 km", time: "55–75 min" },
      { name: "Vasundhara", distance: "35 km", time: "60–80 min" },
      { name: "Indirapuram", distance: "38 km", time: "65–85 min" },
    ],
    nearbyAttractions: [
      "Akshardham Temple",
      "Swarn Jayanti Park",
      "Red Fort",
      "Shipra Mall",
      "ISKCON Noida",
    ]
  },

  // Week 61, phase 1. Distances and times are the site's own records (ncrLocalityData
  // connectivity; airportRouteWave2 for Gaggal). A row without a time has none on record.
  "dharamshala": {
    name: "Dharamshala",
    airport: "Gaggal Airport (Kangra Airport), Dharamshala",
    airportCode: "DHM",
    description: "Airport taxi for Dharamshala: Gaggal Airport to lower Dharamshala, McLeodganj, Dharamkot, Bhagsu and Palampur with flight tracking, and a fixed quote confirmed before travel. Flights into Gaggal are weather-sensitive, so the same car is available from Amritsar or Chandigarh airport when a flight is cancelled.",
    keywords: "dharamshala airport taxi, gaggal airport taxi, kangra airport cab, gaggal to mcleodganj taxi, dharamshala airport transfer, dharamshala airport pickup, dharamshala airport drop, DHM airport taxi, gaggal airport to dharamkot cab",
    routes: ["Dharamshala to Delhi", "Dharamshala to Chandigarh", "Dharamshala to Amritsar", "Dharamshala to Manali", "Dharamshala to Shimla"],
    distance: "13 km from lower Dharamshala",
    terminals: "1 Terminal (Domestic)",
    popularDestinations: [
      { name: "Dharamshala (Kotwali Bazaar)", distance: "13 km" },
    ],
    nearbyAttractions: [
      "McLeodganj",
      "Dalai Lama Temple (Tsuglagkhang)",
      "Bhagsunag Waterfall",
      "HPCA Stadium",
      "Namgyal Monastery",
    ]
  },

};

// Helper function to get city data
export const getCityData = (citySlug) => {
  return airportCityData[citySlug] || null;
};

// Helper function to get all city slugs
export const getAllCitySlugs = () => {
  return Object.keys(airportCityData);
};

// Helper function to get all cities
export const getAllCities = () => {
  return Object.values(airportCityData);
};
