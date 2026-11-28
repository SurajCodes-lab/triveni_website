// src/utilis/week56RootAnswers.js
//
// Week 56: the short answer for the individually written root pages.
//
// WHY THIS FILE EXISTS
// --------------------
// The phase 5 rendered census found 102 canonical pages with no identifiable
// answer passage. Six are policies and hubs, which do not need one. The other
// 96 are individually authored pages — the food tours, shopping guides,
// "beyond the landmark" guides, same-day tour pages, comparison pages, vehicle
// rate pages and seasonal pages — each with its own template, so no shared
// factory could give them one. Every record here is written from the facts
// that page already states: its own prices, distances, durations, dishes,
// markets and sights. Nothing is added that the page does not say.
//
// SHAPE
// -----
// heading  — the question as a visitor types it.
// lead     — forty to sixty words that answer it outright.
// facts    — label/value pairs, two to four, rendered as a <dl>.
//
// The records are keyed by the route slug and rendered by RootPageAnswer,
// which returns nothing for a slug without a record, so a page that cannot
// say something specific gets no block rather than a generic one.

export const rootPageAnswers = {
  'agra-beyond-taj-mahal': {
    heading: 'What is there to see in Agra beyond the Taj Mahal?',
    lead: 'Five landmarks rival the Taj for history: Agra Fort, Fatehpur Sikri, Itimad-ud-Daulah (the Baby Taj), Mehtab Bagh across the river and Akbar\'s tomb at Sikandra. With a car and driver the same visit can extend to Mathura or Bharatpur, both close enough to Agra for a day trip.',
    facts: [
      { label: 'Must-visit', value: 'Agra Fort, Fatehpur Sikri, Baby Taj, Mehtab Bagh, Sikandra' },
      { label: 'Day trips', value: 'Mathura, Bharatpur' },
      { label: 'Guide covers', value: 'Hidden gems, day trips, FAQs' },
    ],
  },
  'agra-day-trip-from-delhi': {
    heading: 'How much does an Agra day trip from Delhi cost?',
    lead: 'Budget about ₹4,500 for a private AC sedan from Delhi and back on the Yamuna Expressway, 233 km each way in 3 to 3.5 hours, plus Taj Mahal entry of ₹50 for Indians or ₹1,100 for foreign visitors, Agra Fort entry of ₹50 or ₹650, around ₹735 in return tolls, and your meals.',
    facts: [
      { label: 'Cab, sedan return', value: '₹4,500' },
      { label: 'Distance', value: '233 km, 3 to 3.5 hours each way' },
      { label: 'Taj Mahal entry', value: '₹50 Indian / ₹1,100 foreign' },
      { label: 'Agra Fort entry', value: '₹50 / ₹650' },
    ],
  },
  'agra-food-tour': {
    heading: 'What does an Agra food tour cover?',
    lead: 'An Agra food tour by car runs a curated circuit through the city\'s Mughal-era food heritage: Agra petha in its many varieties, dalmoth, bedai with jalebi at breakfast and Mughlai kebabs, moving between the street stalls of Sadar Bazaar, the sweet shops of Noori Gate, the kebab counters near Jama Masjid and Chaat Gali.',
    facts: [
      { label: 'Signature foods', value: 'Petha, dalmoth, bedai-jalebi, Mughlai kebabs' },
      { label: 'Where', value: 'Sadar Bazaar, Noori Gate, Jama Masjid lanes, Chaat Gali' },
      { label: 'Format', value: 'Driver-led circuit by private car' },
    ],
  },
  'agra-shopping-guide': {
    heading: 'What should you buy in Agra, and where?',
    lead: 'Agra\'s signature buys are marble inlay in the Pietra Dura tradition, leather goods and Zardozi embroidery, spread across Sadar Bazaar, Kinari Bazaar and Subhash Bazaar. The guide covers price ranges for each craft, how to bargain, and how to combine a shopping stop with the day\'s sightseeing by car.',
    facts: [
      { label: 'What to buy', value: 'Marble inlay (Pietra Dura), leather, Zardozi' },
      { label: 'Markets', value: 'Sadar, Kinari, Subhash Bazaar' },
      { label: 'Also covered', value: 'Price ranges and bargaining tips' },
    ],
  },
  'amritsar-beyond-golden-temple': {
    heading: 'What can you see in Amritsar apart from the Golden Temple?',
    lead: 'Beyond the Golden Temple, Amritsar has Gobindgarh Fort, the Maharaja Ranjit Singh Museum, Pul Kanjri on the old Lahore road, the recreated Punjabi village at Sadda Pind and the Durgiana Temple. The guide lists these hidden gems most visitors miss and answers the common planning questions.',
    facts: [
      { label: 'Sights', value: 'Gobindgarh Fort, Ranjit Singh Museum, Pul Kanjri, Sadda Pind, Durgiana Temple' },
      { label: 'Guide covers', value: 'Hidden gems and FAQs' },
    ],
  },
  'amritsar-food-tour': {
    heading: 'What does an Amritsar food tour include?',
    lead: 'The Amritsar food tour by car starts with langar at the Golden Temple and then works through the city\'s legendary eateries, Kesar Da Dhaba (since 1916) and Bharawan Da Dhaba (since 1912) among them, for Amritsari kulcha, giant glasses of lassi, chole bhature, hot jalebi and crisp fish fry.',
    facts: [
      { label: 'Signature foods', value: 'Amritsari kulcha, lassi, chole bhature, fish fry' },
      { label: 'Landmark eateries', value: 'Kesar Da Dhaba (1916), Bharawan Da Dhaba (1912)' },
      { label: 'Starts at', value: 'Golden Temple langar' },
    ],
  },
  'amritsar-shopping-guide': {
    heading: 'What should you buy in Amritsar?',
    lead: 'Amritsar\'s best buys are Phulkari embroidered dupattas, handcrafted juttis, Amritsari papad, wholesale dry fruits and Pashmina shawls, found in Hall Bazaar, Katra Jaimal Singh and Guru Bazaar. Our drivers take you to genuine shops and take no commission from any of them.',
    facts: [
      { label: 'What to buy', value: 'Phulkari, juttis, papad, dry fruits, Pashmina' },
      { label: 'Markets', value: 'Hall Bazaar, Katra Jaimal Singh, Guru Bazaar' },
      { label: 'Shop policy', value: 'No commission from any shop' },
    ],
  },
  'ayodhya-ram-mandir-tour-from-agra': {
    heading: 'How much is an Ayodhya Ram Mandir tour from Agra?',
    lead: 'Agra to Ayodhya is about 400 km on the Agra-Lucknow Expressway, a 7 to 8 hour drive. The 2 to 3 day tour costs ₹7,000 by sedan or ₹10,000 by SUV, with vehicle, driver, fuel, tolls and expressway charges included and hotels booked separately. It covers Ram Mandir darshan, Hanuman Garhi and the Saryu ghats.',
    facts: [
      { label: 'Distance', value: '400 km, 7 to 8 hours' },
      { label: 'Sedan', value: '₹7,000' },
      { label: 'SUV', value: '₹10,000' },
      { label: 'Included', value: 'Vehicle, driver, fuel, tolls, expressway' },
    ],
  },
  'ayodhya-ram-mandir-tour-from-delhi': {
    heading: 'How much is an Ayodhya Ram Mandir tour from Delhi?',
    lead: 'Delhi to Ayodhya is about 530 km, a 9 to 10 hour drive. The 2 to 3 day tour costs ₹8,500 by AC sedan or ₹12,000 by SUV, with vehicle, driver, fuel and tolls included and hotel accommodation charged separately. The itinerary covers Ram Mandir darshan, Hanuman Garhi and the Saryu ghats.',
    facts: [
      { label: 'Distance', value: '530 km, 9 to 10 hours' },
      { label: 'Sedan', value: '₹8,500' },
      { label: 'SUV', value: '₹12,000' },
      { label: 'Hotels', value: 'Charged separately' },
    ],
  },
  'ayodhya-ram-mandir-tour-from-lucknow': {
    heading: 'How much is a same-day Ayodhya tour from Lucknow?',
    lead: 'Lucknow is the closest start for Ayodhya: 135 km and 2.5 to 3 hours each way. A same-day return costs ₹3,500 by sedan or ₹5,000 by SUV; leave in the morning, reach for darshan by noon and be back by evening, or stay overnight. Vehicles are AC and GPS-tracked.',
    facts: [
      { label: 'Distance', value: '135 km, 2.5 to 3 hours' },
      { label: 'Sedan, same day', value: '₹3,500' },
      { label: 'SUV, same day', value: '₹5,000' },
      { label: 'Plan', value: 'Morning departure, darshan by noon, home by evening' },
    ],
  },
  'char-dham-yatra-by-tempo-traveller': {
    heading: 'What does a Char Dham yatra by tempo traveller cost?',
    lead: 'Group packages run 9 to 17-seater tempo travellers and Force Urbanias from Haridwar and Dehradun with fuel, driver allowance and AC included. A sample 9-day circuit of about 1,700 km comes to roughly ₹66,000 in a 12-seater Urbania, ₹84,000 in a 12-seater Maharaja and ₹90,000 in a 17-seater, billed at a 300 km per day minimum.',
    facts: [
      { label: 'Circuit', value: 'About 1,700 km over 9 days' },
      { label: '12-seater Urbania', value: 'About ₹66,000' },
      { label: '17-seater tempo', value: 'About ₹90,000' },
      { label: 'Extra at actual', value: 'Toll, parking, ₹300/night driver allowance, stays, Kedarnath helicopter or trek' },
    ],
  },
  'char-dham-yatra-taxi-fare-from-haridwar': {
    heading: 'What is the Char Dham yatra taxi fare from Haridwar?',
    lead: 'From Haridwar the full Yamunotri, Gangotri, Kedarnath and Badrinath circuit is about 1,600 to 1,800 km over 9 days. Sample package fares are around ₹45,000 in an Ertiga, ₹54,000 in an Innova Crysta and ₹81,000 in a 12-seater Urbania, with fuel, driver and AC included and a 300 km per day minimum.',
    facts: [
      { label: 'Circuit', value: '1,600 to 1,800 km over 9 days' },
      { label: 'Ertiga', value: 'About ₹45,000' },
      { label: 'Innova Crysta', value: 'About ₹54,000' },
      { label: 'Extra at actual', value: 'Toll, parking, ₹300/night driver allowance, stays, Kedarnath helicopter or trek' },
    ],
  },
  'corporate-cab-vs-aggregators': {
    heading: 'Should a company use a dedicated corporate cab service or Ola and Uber?',
    lead: 'The comparison comes down to predictability. A dedicated corporate transport partner gives contracted fixed rates instead of surge pricing, the same vetted drivers rather than whoever accepts the ride, and GST invoicing with monthly reporting. The page sets the two side by side feature by feature and with a real cost comparison.',
    facts: [
      { label: 'Pricing', value: 'Fixed contracted rates vs surge' },
      { label: 'Drivers', value: 'Dedicated, vetted vs random' },
      { label: 'Billing', value: 'GST invoice and MIS vs per-ride receipts' },
    ],
  },
  'delhi-beyond-red-fort': {
    heading: 'What are Delhi\'s hidden gems beyond the Red Fort?',
    lead: 'Delhi\'s quieter sights include the stepwell at Agrasen Ki Baoli, Hauz Khas and its medieval ruins, Mehrauli Archaeological Park, the ramparts of Tughlaqabad Fort, the murals of the Lodhi Art District and the restored gardens of Sunder Nursery. The guide lists the gems most visitors miss and answers common questions.',
    facts: [
      { label: 'Sights', value: 'Agrasen Ki Baoli, Hauz Khas, Mehrauli Archaeological Park, Tughlaqabad Fort' },
      { label: 'Also', value: 'Lodhi Art District, Sunder Nursery' },
    ],
  },
  'delhi-food-tour': {
    heading: 'What does a Delhi food tour cover?',
    lead: 'Delhi\'s street food tour runs through Chandni Chowk, Asia\'s oldest market street, with stops at Paranthe Wali Gali, Karim\'s for Mughlai food, the butter chicken the capital made famous and the chaat counters the city argues over. The guide lists signature dishes, a tour itinerary, the best restaurants and the markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Chole bhature, parathas, butter chicken, Mughlai, chaat' },
      { label: 'Where', value: 'Chandni Chowk, Paranthe Wali Gali, Karim\'s' },
      { label: 'Sections', value: 'Itinerary, restaurants, food markets' },
    ],
  },
  'delhi-shopping-guide': {
    heading: 'Where should you shop in Delhi?',
    lead: 'Delhi has a market for every budget: Chandni Chowk\'s Mughal-era bazaars for wedding shopping and spices, Khan Market\'s designer boutiques, Dilli Haat for crafts from across India, Sarojini Nagar for street fashion and Janpath for souvenirs, with electronics markets alongside. The guide covers what to buy where and how to bargain.',
    facts: [
      { label: 'Markets', value: 'Chandni Chowk, Khan Market, Dilli Haat, Sarojini Nagar, Janpath' },
      { label: 'Best for', value: 'Wedding shopping, spices, designer, street fashion, electronics' },
    ],
  },
  'golden-triangle-english-speaking-driver': {
    heading: 'What does a Golden Triangle tour with an English-speaking driver cost?',
    lead: 'The Delhi, Agra and Jaipur circuit runs as 3, 4 or 5-day private tours with an English-speaking chauffeur, from $135 for three days to $325 for five, covering the Taj Mahal, Amber Fort, India Gate and the other headline sights. The page lists what each package includes and answers the questions international visitors ask.',
    facts: [
      { label: 'Options', value: '3, 4 or 5 days' },
      { label: 'From', value: '$135 (3 days) to $325 (5 days)' },
      { label: 'Car', value: 'Private, with English-speaking driver' },
    ],
  },
  'haridwar-food-tour': {
    heading: 'What is there to eat in Haridwar?',
    lead: 'Haridwar is entirely vegetarian, and its food tour moves between ghat-side eateries for kachori sabzi, aloo puri and chole bhature, sweet shops for rabri and lassi, and temple prasad. The guide lists the famous dishes, a street food itinerary, the best restaurants and the food markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Kachori sabzi, aloo puri, chole bhature, rabri, lassi' },
      { label: 'Diet', value: 'Pure vegetarian city' },
      { label: 'Sections', value: 'Itinerary, restaurants, markets' },
    ],
  },
  'india-road-trip-guide-for-tourists': {
    heading: 'What do international tourists need to know before an India road trip?',
    lead: 'This handbook covers the practical questions in order: visas, currency, safety, cultural etiquette, weather and the best routes, and whether to self-drive or hire a driver. For most visitors a car with an English-speaking driver, from $45 a day, is the simpler and safer way to cover long distances.',
    facts: [
      { label: 'Topics', value: 'Visa, currency, safety, etiquette, routes, weather' },
      { label: 'Driver hire', value: 'English-speaking driver from $45/day' },
      { label: 'Choice covered', value: 'Self-drive vs hiring a driver' },
    ],
  },
  'jaipur-beyond-hawa-mahal': {
    heading: 'What are Jaipur\'s hidden gems beyond Hawa Mahal?',
    lead: 'Away from the main palaces, Jaipur has the stepwell of Panna Meena Ka Kund, the Galtaji monkey temple, Chand Baori, the ruins of Bhangarh Fort and the palace at Samode. The guide lists these gems most visitors miss and answers common questions about planning them by car.',
    facts: [
      { label: 'Sights', value: 'Panna Meena Ka Kund, Galtaji, Chand Baori, Bhangarh Fort, Samode Palace' },
      { label: 'Guide covers', value: 'Hidden gems and FAQs' },
    ],
  },
  'jaipur-food-tour': {
    heading: 'What does a Jaipur food tour cover?',
    lead: 'Jaipur\'s food tour is a Rajasthani circuit: dal baati churma, pyaaz kachori, laal maas, ghewar and thick lassi, eaten where locals eat them. The guide lists the city\'s famous dishes, a street food itinerary by car, the best restaurants and the food markets worth a stop.',
    facts: [
      { label: 'Signature foods', value: 'Dal baati churma, pyaaz kachori, laal maas, ghewar' },
      { label: 'Sections', value: 'Itinerary, restaurants, food markets' },
    ],
  },
  'jaipur-shopping-guide': {
    heading: 'What should you buy in Jaipur, and where?',
    lead: 'Jaipur\'s bazaars are known for Kundan jewellery and gemstones, block-printed textiles, Blue Pottery and Bandhani. The main markets are Johari Bazaar, Bapu Bazaar and Tripolia Bazaar, and the guide gives prices, bargaining tips and a plan that fits shopping around the day\'s sightseeing.',
    facts: [
      { label: 'What to buy', value: 'Kundan, gemstones, block print, Blue Pottery, Bandhani' },
      { label: 'Markets', value: 'Johari, Bapu, Tripolia Bazaar' },
    ],
  },
  'jaisalmer-shopping-guide': {
    heading: 'What should you buy in Jaisalmer?',
    lead: 'Jaisalmer\'s crafts are desert crafts: mirror-work embroidery, leather mojaris, patchwork textiles, silver jewellery, Rajasthani paintings and camel-leather goods. The guide covers what to buy, the best shopping areas in the Golden City, how to bargain and how to fit shopping around sightseeing.',
    facts: [
      { label: 'What to buy', value: 'Mirror work, mojaris, patchwork, silver, camel leather' },
      { label: 'Sections', value: 'Shopping areas, bargaining tips, shopping plus sightseeing' },
    ],
  },
  'jodhpur-beyond-mehrangarh': {
    heading: 'What is there to see in Jodhpur beyond Mehrangarh Fort?',
    lead: 'Beyond the fort, Jodhpur has the cenotaphs and gardens at Mandore, the walking trails of Rao Jodha Desert Rock Park, the restored Toorji Ka Jhalra stepwell in the old city and the Bishnoi village safari outside town. The guide lists the hidden gems most visitors miss and answers common questions.',
    facts: [
      { label: 'Sights', value: 'Mandore Gardens, Rao Jodha Desert Rock Park, Toorji Ka Jhalra, Bishnoi Village Safari' },
      { label: 'Guide covers', value: 'Hidden gems and FAQs' },
    ],
  },
  'jodhpur-food-tour': {
    heading: 'What does a Jodhpur food tour cover?',
    lead: 'Jodhpur\'s food life revolves around the Clock Tower area, where generations of vendors sell mirchi vada, mawa kachori, pyaaz kachori, gulab jamun and makhaniya lassi. The guide lists the Blue City\'s famous dishes, a street food itinerary by car, the best restaurants and the markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Mirchi vada, mawa kachori, makhaniya lassi, gulab jamun' },
      { label: 'Hub', value: 'Clock Tower area' },
      { label: 'Sections', value: 'Itinerary, restaurants, markets' },
    ],
  },
  'jodhpur-shopping-guide': {
    heading: 'What should you buy in Jodhpur?',
    lead: 'Jodhpur is known for Bandhani textiles, antique furniture, spices from its legendary spice market, mojaris and lacquer bangles, sold around Sardar Market, the Clock Tower bazaar and Tripolia Bazaar. The guide covers what to buy, the best shopping areas, bargaining tips and how to combine shopping with sightseeing.',
    facts: [
      { label: 'What to buy', value: 'Bandhani, antiques, spices, mojaris, lacquer bangles' },
      { label: 'Markets', value: 'Sardar Market, Clock Tower, Tripolia Bazaar' },
    ],
  },
  'kanwar-yatra-cab-haridwar': {
    heading: 'How much is a Kanwar Yatra cab to Haridwar?',
    lead: 'AC cabs for Kanwariyas run one-way from Delhi, Noida and Ghaziabad to Haridwar from ₹4,000, with sedan, SUV and tempo traveller options, midnight departures, GPS-tracked and verified vehicles and group discounts. The page lists rates from each NCR city, the safety features and how the transport works during the yatra.',
    facts: [
      { label: 'From', value: '₹4,000 one-way' },
      { label: 'Departures', value: 'Delhi, Noida, Ghaziabad, including midnight' },
      { label: 'Vehicles', value: 'AC sedan, SUV, tempo traveller' },
    ],
  },
  'lucknow-beyond-bara-imambara': {
    heading: 'What is there to see in Lucknow beyond Bara Imambara?',
    lead: 'Lucknow\'s less-visited sights include La Martiniere College, Ambedkar Park, Dilkusha Kothi, Constantia, the Kukrail forest reserve and Janeshwar Mishra Park. The guide lists these hidden gems most visitors miss and answers common questions about planning a day around them by car.',
    facts: [
      { label: 'Heritage', value: 'La Martiniere, Ambedkar Park, Dilkusha Kothi, Constantia' },
      { label: 'Green spaces', value: 'Kukrail Reserve, Janeshwar Mishra Park' },
    ],
  },
  'lucknow-food-tour': {
    heading: 'What does a Lucknow food tour cover?',
    lead: 'Lucknow is the kebab capital of India and the home of Awadhi cuisine: Tunday kebab, galawati kebab, Lucknowi biryani, basket chaat and, in winter, makkhan malai. The guide lists the famous dishes, a street food itinerary by car, the best restaurants and the food markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Tunday kebab, galawati, biryani, basket chaat, makkhan malai' },
      { label: 'Cuisine', value: 'Awadhi' },
      { label: 'Sections', value: 'Itinerary, restaurants, markets' },
    ],
  },
  'lucknow-shopping-guide': {
    heading: 'What should you buy in Lucknow?',
    lead: 'Lucknow\'s crafts are Chikankari embroidery, Zardozi gold work, natural ittar perfumes, Nawabi jewellery and Lucknowi kurtas, sold in Aminabad, Hazratganj and Chowk. The guide covers what to buy, the best shopping areas, bargaining tips, price ranges and how to combine shopping with sightseeing.',
    facts: [
      { label: 'What to buy', value: 'Chikankari, Zardozi, ittar, kurtas' },
      { label: 'Markets', value: 'Aminabad, Hazratganj, Chowk' },
    ],
  },
  'manali-beyond-solang-valley': {
    heading: 'What is there to do in Manali beyond Solang Valley?',
    lead: 'Beyond Solang, Manali has the walk to Jogini Falls, the castle and galleries at Naggar, the Great Himalayan National Park, the Hampta Pass trailhead, the hamlet of Sethan and the hot springs at Vashisht. The guide lists these hidden gems most visitors miss and answers common questions.',
    facts: [
      { label: 'Sights', value: 'Jogini Falls, Naggar Castle, Great Himalayan National Park' },
      { label: 'Also', value: 'Hampta Pass, Sethan Village, Vashisht' },
    ],
  },
  'mathura-food-tour': {
    heading: 'What is there to eat in Mathura?',
    lead: 'Mathura is entirely vegetarian, and its food is tied to Krishna: the famous Mathura peda, creamy rabri, thick lassi, kachori sabzi and temple prasad. The food tour guide lists the famous dishes, a street food itinerary, the best restaurants and the markets to visit in Krishna\'s birthplace.',
    facts: [
      { label: 'Signature foods', value: 'Peda, rabri, lassi, kachori sabzi, temple prasad' },
      { label: 'Diet', value: 'Pure vegetarian city' },
      { label: 'Sections', value: 'Itinerary, restaurants, markets' },
    ],
  },
  'moonlight-taj-mahal-tour': {
    heading: 'How does a moonlight Taj Mahal visit work?',
    lead: 'The Archaeological Survey of India opens the Taj Mahal for night viewing on five nights a month around the full moon, between 8:30 PM and 12:30 AM, in batches limited to 400 visitors a night. Tickets start at ₹510 and must be booked in advance; the page gives the batch timings, the booking steps and a Mehtab Bagh add-on.',
    facts: [
      { label: 'Nights', value: '5 per month, around the full moon' },
      { label: 'Hours', value: '8:30 PM to 12:30 AM' },
      { label: 'Capacity', value: '400 visitors per night' },
      { label: 'Tickets', value: 'From ₹510, ASI-managed' },
    ],
  },
  'pilgrimage-cabs': {
    heading: 'Which pilgrimage routes do Triveni Cabs cover?',
    lead: 'Pilgrimage cabs run to Char Dham in the Himalayas, Vaishno Devi, Mathura-Vrindavan, Ayodhya, Amritsar and the other major darshan destinations, with a verified, respectful driver, an upfront fare and the route and mountain roads planned for you. Each destination page carries its routes, fares and darshan itineraries.',
    facts: [
      { label: 'Destinations', value: 'Char Dham, Vaishno Devi, Mathura-Vrindavan, Ayodhya, Amritsar' },
      { label: 'Driver', value: 'Verified and respectful' },
      { label: 'Fare', value: 'Upfront, quoted before you travel' },
    ],
  },
  'prayagraj-sangam-tour': {
    heading: 'How much is a Prayagraj Sangam tour from Delhi?',
    lead: 'Delhi to Prayagraj is about 630 km. The 2 to 3 day outstation packages start at ₹10,500 by sedan, with GPS-tracked, verified vehicles, and cover the boat ride to the Triveni Sangam where the Ganga, Yamuna and Saraswati meet, the Hanuman Mandir and Anand Bhawan, with a suggested 3-day itinerary on the page.',
    facts: [
      { label: 'Distance', value: '630 km from Delhi' },
      { label: 'Sedan', value: 'From ₹10,500, 2 to 3 days' },
      { label: 'Covers', value: 'Sangam boat ride, Hanuman Mandir, Anand Bhawan' },
    ],
  },
  'private-driver-hire-india': {
    heading: 'How much does it cost to hire a car with an English-speaking driver in India?',
    lead: 'Multi-day packages with an English-speaking chauffeur start at $45 a day, all-inclusive of the vehicle, fuel, driver, tolls, parking and permits, with pricing shown in both US dollars and rupees. Popular circuits include the Golden Triangle and Rajasthan, and the page explains how booking works for international visitors.',
    facts: [
      { label: 'From', value: '$45 per day' },
      { label: 'Included', value: 'Vehicle, fuel, driver, tolls, parking, permits' },
      { label: 'Circuits', value: 'Golden Triangle, Rajasthan and more' },
    ],
  },
  'pushkar-food-tour': {
    heading: 'What is there to eat in Pushkar?',
    lead: 'Pushkar is entirely vegetarian, a holy lake town with the world\'s only Brahma temple, and its food is malpua, dal bati churma, poha, malai lassi and aloo tikki, eaten at lakeside chai stalls, backpacker cafes and as temple prasad. The guide lists the famous dishes, an itinerary, the best cafes and the markets.',
    facts: [
      { label: 'Signature foods', value: 'Malpua, dal bati churma, poha, malai lassi' },
      { label: 'Diet', value: 'Pure vegetarian town' },
      { label: 'Sections', value: 'Itinerary, cafes, markets' },
    ],
  },
  'rajasthan-desert-circuit-tour': {
    heading: 'What does the Rajasthan desert circuit by car cost?',
    lead: 'The Jaisalmer, Jodhpur and Bikaner circuit is a 5 to 6 day tour by car covering the golden fort, the blue city lanes, camel safaris and nights in the dunes. It costs ₹30,000 by sedan or ₹42,000 by SUV, and the page carries the day-by-day plan, the pricing and the questions travellers ask.',
    facts: [
      { label: 'Duration', value: '5 to 6 days' },
      { label: 'Sedan', value: '₹30,000' },
      { label: 'SUV', value: '₹42,000' },
      { label: 'Cities', value: 'Jaisalmer, Jodhpur, Bikaner' },
    ],
  },
  'religious-tours': {
    heading: 'What pilgrimage tours run from Delhi, and what do they cost?',
    lead: 'Pilgrimage packages from Delhi run with AC transport, experienced drivers and darshan assistance: the Char Dham Yatra from ₹45,000, Vaishno Devi from ₹8,000 and Haridwar from ₹4,000, alongside Kashi and other holy destinations. Custom pilgrimage packages are arranged on request with 24/7 support.',
    facts: [
      { label: 'Char Dham Yatra', value: 'From ₹45,000' },
      { label: 'Vaishno Devi', value: 'From ₹8,000' },
      { label: 'Haridwar', value: 'From ₹4,000' },
      { label: 'Included', value: 'AC transport, experienced drivers, darshan assistance' },
    ],
  },
  'rishikesh-beyond-rafting': {
    heading: 'What is there to do in Rishikesh beyond rafting?',
    lead: 'Beyond the rapids, Rishikesh has the Neer Garh and Patna waterfalls, the Beatles Ashram, the sunrise at Kunjapuri temple and the forests of Rajaji National Park. The guide lists these hidden gems most visitors miss and answers common questions about reaching them by car.',
    facts: [
      { label: 'Sights', value: 'Neer Garh Waterfall, Beatles Ashram, Kunjapuri sunrise' },
      { label: 'Also', value: 'Patna Waterfall, Rajaji Park' },
    ],
  },
  'same-day-agra-tour-from-delhi': {
    heading: 'How much is a same-day Agra tour from Delhi?',
    lead: 'A same-day Agra tour from Delhi by private AC car costs ₹4,500 by sedan or ₹6,500 by SUV, driving the Yamuna Expressway to cover the Taj Mahal, Agra Fort, the Baby Taj and Mehtab Bagh in one day. Monument tickets are extra: Taj Mahal entry is ₹50 for Indians and ₹1,100 for foreign visitors.',
    facts: [
      { label: 'Sedan', value: '₹4,500' },
      { label: 'SUV', value: '₹6,500' },
      { label: 'Covers', value: 'Taj Mahal, Agra Fort, Baby Taj, Mehtab Bagh' },
      { label: 'Taj entry', value: '₹50 Indian / ₹1,100 foreign' },
    ],
  },
  'same-day-taj-mahal-tour': {
    heading: 'What does a same-day Taj Mahal tour cost?',
    lead: 'A same-day Taj Mahal tour by private car costs ₹4,500 from Delhi and ₹5,500 from Jaipur by sedan, timed for the sunrise golden hour. The Taj opens 30 minutes before sunrise, closes 30 minutes before sunset and is shut every Friday; the page covers entry details, photography spots, pricing by city and what is included.',
    facts: [
      { label: 'From Delhi', value: '₹4,500 sedan' },
      { label: 'From Jaipur', value: '₹5,500 sedan' },
      { label: 'Taj timings', value: '30 min before sunrise to 30 min before sunset' },
      { label: 'Closed', value: 'Fridays' },
    ],
  },
  'sedan-vs-suv': {
    heading: 'Should you rent a sedan or an SUV?',
    lead: 'A sedan at ₹11 per km is the economical choice for a small group with light luggage and the more fuel-efficient car on a highway run; an SUV at ₹15 per km carries more people and luggage and is the better choice for hills and rough roads. The guide compares capacity, comfort, pricing, fuel efficiency and best use cases.',
    facts: [
      { label: 'Sedan', value: '₹11/km' },
      { label: 'SUV', value: '₹15/km' },
      { label: 'Compared on', value: 'Capacity, comfort, pricing, fuel efficiency, use cases' },
    ],
  },
  'shimla-beyond-mall-road': {
    heading: 'What is there to see in Shimla beyond Mall Road?',
    lead: 'Beyond Mall Road, Shimla\'s day trips are Mashobra and Naldehra, the hot springs at Tattapani, Chail, Fagu and Narkanda, with the Wildflower Hall estate and the Jakhu ropeway closer to town. The guide lists these hidden gems most visitors miss and answers common questions about planning them by car.',
    facts: [
      { label: 'Day trips', value: 'Mashobra, Naldehra, Tattapani, Chail, Fagu, Narkanda' },
      { label: 'Near town', value: 'Jakhu Ropeway, Wildflower Hall' },
    ],
  },
  'shimla-shopping-guide': {
    heading: 'What should you buy in Shimla?',
    lead: 'The best things to buy in Shimla are Kullu shawls and woollens at ₹500 to ₹5,000, handcrafted wooden toys at ₹50 to ₹500, Himachali caps from ₹150, and local apple products, jams and dry fruits. Lakkar Bazaar is the place for wood crafts, with Mall Road and Lower Bazaar for the rest.',
    facts: [
      { label: 'Kullu shawls', value: '₹500 to ₹5,000' },
      { label: 'Wooden toys', value: '₹50 to ₹500' },
      { label: 'Himachali caps', value: 'From ₹150' },
      { label: 'Markets', value: 'Lakkar Bazaar, Mall Road, Lower Bazaar' },
    ],
  },
  'sunrise-taj-mahal-tour-from-delhi': {
    heading: 'How does a sunrise Taj Mahal tour from Delhi work?',
    lead: 'The car leaves Delhi at 2 to 3 AM so you are at the gate for sunrise, when the marble turns from pink to gold to white. A private AC sedan is ₹4,500 and an SUV ₹6,500; Taj entry is ₹50 for Indians and ₹1,100 for foreign visitors. The page carries the 2026 seasonal sunrise chart and a photography sequence.',
    facts: [
      { label: 'Departure', value: '2 to 3 AM from Delhi' },
      { label: 'Sedan', value: '₹4,500' },
      { label: 'SUV', value: '₹6,500' },
      { label: 'Taj entry', value: '₹50 Indian / ₹1,100 foreign' },
    ],
  },
  'taj-mahal-private-tour-from-delhi': {
    heading: 'What does a private Taj Mahal tour from Delhi cost for international visitors?',
    lead: 'A private Taj Mahal tour from Delhi with an AC car and an English-speaking driver starts at $42 for a sedan, with a sunrise option. Foreign visitors pay ₹1,100 for Taj Mahal entry, and the page covers entry timing, the best photography spots, practical information and the questions tourists ask most.',
    facts: [
      { label: 'From', value: '$42 (sedan)' },
      { label: 'Driver', value: 'English-speaking' },
      { label: 'Taj entry, foreign visitors', value: '₹1,100' },
      { label: 'Option', value: 'Sunrise visit' },
    ],
  },
  'taj-mahal-tour-from-delhi': {
    heading: 'How much is a Taj Mahal tour from Delhi by car?',
    lead: 'A private car from Delhi to the Taj Mahal takes 3 to 3.5 hours on the six-lane Yamuna Expressway and costs ₹4,500 by sedan or ₹6,500 by SUV, all-inclusive. The page offers three itinerary options, a route map, the vehicle choices and answers to the questions most visitors ask before booking.',
    facts: [
      { label: 'Drive', value: '3 to 3.5 hours via Yamuna Expressway' },
      { label: 'Sedan', value: '₹4,500' },
      { label: 'SUV', value: '₹6,500' },
      { label: 'Itineraries', value: '3 options' },
    ],
  },
  'tourist-spots': {
    heading: 'Which tourist spots are covered, and how do you get between them?',
    lead: 'The tourist spots guide covers the forts, palaces, lakes and heritage sites of Jaipur, Udaipur and Jodhpur, from Amber Fort and Hawa Mahal to Lake Pichola and Mehrangarh Fort, with AC cabs between them from ₹11 per km. Each city\'s section lists its sights and the ride options to reach them.',
    facts: [
      { label: 'Cities', value: 'Jaipur, Udaipur, Jodhpur' },
      { label: 'Highlights', value: 'Amber Fort, Hawa Mahal, Lake Pichola, Mehrangarh Fort' },
      { label: 'Cab', value: 'AC from ₹11/km' },
    ],
  },
  'udaipur-beyond-city-palace': {
    heading: 'What is there to see in Udaipur beyond the City Palace?',
    lead: 'Beyond the City Palace, Udaipur has Badi Lake, the crafts village at Shilpgram and the Monsoon Palace on its ridge, with day trips to Haldighati, Kumbhalgarh, Nathdwara and Chittorgarh. The guide lists these hidden gems most visitors miss and answers common questions about planning them by car.',
    facts: [
      { label: 'In and around town', value: 'Badi Lake, Shilpgram, Monsoon Palace' },
      { label: 'Day trips', value: 'Haldighati, Kumbhalgarh, Nathdwara, Chittorgarh' },
    ],
  },
  'udaipur-food-tour': {
    heading: 'What does an Udaipur food tour cover?',
    lead: 'Udaipur\'s Mewari cuisine comes from the royal kitchens: dal baati churma, gatte ki sabzi, kachori and kulfi, with pani puri on the street and lakeside dining in the evening. The guide lists the city\'s famous dishes, a street food itinerary by car, the best restaurants and the food markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Dal baati, gatte ki sabzi, kachori, kulfi' },
      { label: 'Cuisine', value: 'Mewari' },
      { label: 'Sections', value: 'Itinerary, restaurants, lakeside dining, markets' },
    ],
  },
  'udaipur-shopping-guide': {
    heading: 'What should you buy in Udaipur?',
    lead: 'Udaipur\'s crafts are miniature paintings, Pichwai art, silver jewellery, Rajasthani puppets, marble work and Bandhani, sold around Hathi Pol, Bada Bazaar and Shilpgram. The guide covers what to buy, the best shopping areas, price ranges, bargaining tips and how to combine shopping with sightseeing.',
    facts: [
      { label: 'What to buy', value: 'Miniature paintings, Pichwai, silver, puppets, Bandhani' },
      { label: 'Markets', value: 'Hathi Pol, Bada Bazaar, Shilpgram' },
    ],
  },
  'uttarakhand-spiritual-circuit-tour': {
    heading: 'What does the Uttarakhand spiritual circuit by car cost?',
    lead: 'The 7 to 8 day circuit runs Haridwar, Rishikesh, Devprayag, Chopta and Badrinath, from the Ganga aarti to the world\'s highest Shiva temple and the Badrinath shrine, with experienced mountain drivers. It costs from ₹38,000 by sedan or ₹55,000 by SUV, and the page carries the day-by-day plan and answers to common questions.',
    facts: [
      { label: 'Duration', value: '7 to 8 days' },
      { label: 'Sedan', value: 'From ₹38,000' },
      { label: 'SUV', value: 'From ₹55,000' },
      { label: 'Route', value: 'Haridwar, Rishikesh, Devprayag, Chopta, Badrinath' },
    ],
  },
  'varanasi-beyond-the-ghats': {
    heading: 'What is there to see in Varanasi beyond the ghats?',
    lead: 'Beyond the ghats, Varanasi has the Buddhist site of Sarnath, Ramnagar Fort, Chunar Fort, the Banaras Hindu University campus, Kabir Math and the silk-weaving villages. The guide lists these hidden gems most visitors miss and answers common questions about reaching them by car.',
    facts: [
      { label: 'Sights', value: 'Sarnath, Ramnagar Fort, Chunar Fort, BHU' },
      { label: 'Also', value: 'Kabir Math, silk weaving villages' },
    ],
  },
  'varanasi-food-tour': {
    heading: 'What does a Varanasi food tour cover?',
    lead: 'Banaras eats early and well: kachori sabzi at dawn, tamatar chaat, Banarasi paan, thandai and, in winter, the froth of malaiyo. The food tour guide lists the holy city\'s famous dishes, a street food itinerary through the lanes, the best restaurants and the food markets to visit.',
    facts: [
      { label: 'Signature foods', value: 'Kachori sabzi, tamatar chaat, Banarasi paan, thandai, malaiyo' },
      { label: 'Sections', value: 'Itinerary, restaurants, markets' },
    ],
  },
  'varanasi-shopping-guide': {
    heading: 'What should you buy in Varanasi?',
    lead: 'Varanasi\'s buys are Banarasi silk sarees, brassware, wooden toys, Rudraksha beads and gulabi minakari enamel work, found in Vishwanath Gali, Thatheri Bazaar and Chowk. The guide covers what to buy, the best shopping areas, price ranges, bargaining tips and how to fit shopping around the ghats.',
    facts: [
      { label: 'What to buy', value: 'Banarasi silk, brassware, wooden toys, Rudraksha, gulabi minakari' },
      { label: 'Markets', value: 'Vishwanath Gali, Thatheri Bazaar, Chowk' },
    ],
  },

  // The twelve month pages. Generated from monthlyCalendarData rather than
  // written beside it, so each answer names the destinations that page
  // actually recommends at the fare it actually quotes.
  'where-to-go/january': {
    heading: 'Where should I go from Delhi in January?',
    lead: 'Manali, Shimla and Gulmarg are the destinations worth the drive from Delhi in January. Manali in particular: snow-covered paradise with fresh snowfall across Solang and Rohtang. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in January', value: 'Manali, Shimla and Gulmarg' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Manali weather', value: '-5°C to 5°C' },
      { label: 'The month in short', value: 'Start the New Year with Snow & Warmth' },
    ],
  },
  'where-to-go/february': {
    heading: 'Where should I go from Delhi in February?',
    lead: 'Agra, Udaipur and Shimla are the destinations worth the drive from Delhi in February. Agra in particular: valentine’s special — Taj Mahal, the ultimate monument of love. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in February', value: 'Agra, Udaipur and Shimla' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Agra weather', value: '9°C to 25°C' },
      { label: 'The month in short', value: 'Romance, Festivals & the Last of the Snow' },
    ],
  },
  'where-to-go/march': {
    heading: 'Where should I go from Delhi in March?',
    lead: 'Mathura & Vrindavan, Rishikesh and Dharamshala are the destinations worth the drive from Delhi in March. Mathura & Vrindavan in particular: lathmar Holi — the most iconic Holi celebration in India. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in March', value: 'Mathura & Vrindavan, Rishikesh and Dharamshala' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Mathura & Vrindavan weather', value: '14°C to 30°C' },
      { label: 'The month in short', value: 'Spring Colours, Holi Festivities & Blossoming Trails' },
    ],
  },
  'where-to-go/april': {
    heading: 'Where should I go from Delhi in April?',
    lead: 'Mussoorie, Nainital and Dharamshala are the destinations worth the drive from Delhi in April. Mussoorie in particular: queen of Hills at its most pleasant before monsoon. A return cab from Delhi starts at ₹3,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in April', value: 'Mussoorie, Nainital and Dharamshala' },
      { label: 'Cab from Delhi', value: 'from ₹3,999 return' },
      { label: 'Mussoorie weather', value: '10°C to 22°C' },
      { label: 'The month in short', value: 'Escape the Heat — Hill Stations Awaken' },
    ],
  },
  'where-to-go/may': {
    heading: 'Where should I go from Delhi in May?',
    lead: 'Manali, Shimla and Mussoorie are the destinations worth the drive from Delhi in May. Manali in particular: every North Indian’s summer escape — Rohtang Pass opens for the season. A return cab from Delhi starts at ₹3,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in May', value: 'Manali, Shimla and Mussoorie' },
      { label: 'Cab from Delhi', value: 'from ₹3,999 return' },
      { label: 'Manali weather', value: '5°C to 20°C' },
      { label: 'The month in short', value: 'Summer Rush — Hill Stations at Their Busiest' },
    ],
  },
  'where-to-go/june': {
    heading: 'Where should I go from Delhi in June?',
    lead: 'Ladakh, Spiti Valley and Manali are the destinations worth the drive from Delhi in June. Ladakh in particular: season opens — crystal-clear skies, open passes, and magical landscapes. A return cab from Delhi starts at ₹3,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in June', value: 'Ladakh, Spiti Valley and Manali' },
      { label: 'Cab from Delhi', value: 'from ₹3,999 return' },
      { label: 'Ladakh weather', value: '5°C to 20°C' },
      { label: 'The month in short', value: 'Chase the Mountains Before the Monsoon' },
    ],
  },
  'where-to-go/july': {
    heading: 'Where should I go from Delhi in July?',
    lead: 'Ladakh, Spiti Valley and Valley of Flowers are the destinations worth the drive from Delhi in July. Ladakh in particular: rain shadow region stays dry while rest of India is drenched. A return cab from Delhi starts at ₹3,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in July', value: 'Ladakh, Spiti Valley and Valley of Flowers' },
      { label: 'Cab from Delhi', value: 'from ₹3,999 return' },
      { label: 'Ladakh weather', value: '8°C to 25°C' },
      { label: 'The month in short', value: 'Monsoon Magic — Green Landscapes & Offbeat Adventures' },
    ],
  },
  'where-to-go/august': {
    heading: 'Where should I go from Delhi in August?',
    lead: 'Ladakh, Valley of Flowers and Spiti Valley are the destinations worth the drive from Delhi in August. Ladakh in particular: peak season continues — longest daylight hours and warmest temperatures. A return cab from Delhi starts at ₹3,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in August', value: 'Ladakh, Valley of Flowers and Spiti Valley' },
      { label: 'Cab from Delhi', value: 'from ₹3,999 return' },
      { label: 'Ladakh weather', value: '10°C to 27°C' },
      { label: 'The month in short', value: 'Green India, Monsoon Retreats & Independence Day Escapes' },
    ],
  },
  'where-to-go/september': {
    heading: 'Where should I go from Delhi in September?',
    lead: 'Spiti Valley, Ladakh and Rishikesh are the destinations worth the drive from Delhi in September. Spiti Valley in particular: last window before winter closes the roads — crystal clear skies. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in September', value: 'Spiti Valley, Ladakh and Rishikesh' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Spiti Valley weather', value: '0°C to 16°C' },
      { label: 'The month in short', value: 'Post-Monsoon Freshness — Crystal Clear Skies Return' },
    ],
  },
  'where-to-go/october': {
    heading: 'Where should I go from Delhi in October?',
    lead: 'Jaipur, Udaipur and Varanasi are the destinations worth the drive from Delhi in October. Jaipur in particular: ideal weather for the Pink City — Dussehra adds festive magic. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in October', value: 'Jaipur, Udaipur and Varanasi' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Jaipur weather', value: '18°C to 32°C' },
      { label: 'The month in short', value: 'Festival Season — Perfect Weather Returns Everywhere' },
    ],
  },
  'where-to-go/november': {
    heading: 'Where should I go from Delhi in November?',
    lead: 'Jaisalmer, Varanasi and Jaipur are the destinations worth the drive from Delhi in November. Jaisalmer in particular: the Golden City at its most golden — perfect desert weather begins. A return cab from Delhi starts at ₹1,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in November', value: 'Jaisalmer, Varanasi and Jaipur' },
      { label: 'Cab from Delhi', value: 'from ₹1,999 return' },
      { label: 'Jaisalmer weather', value: '12°C to 28°C' },
      { label: 'The month in short', value: 'Golden Autumn, Diwali Glow & Winter Whispers' },
    ],
  },
  'where-to-go/december': {
    heading: 'Where should I go from Delhi in December?',
    lead: 'Jaisalmer, Shimla and Manali are the destinations worth the drive from Delhi in December. Jaisalmer in particular: desert winter is magical — starry skies, bonfire nights, Sam Dunes camps. A return cab from Delhi starts at ₹2,999, and the list below gives the weather, the crowd level and the fare for each.',
    facts: [
      { label: 'Best in December', value: 'Jaisalmer, Shimla and Manali' },
      { label: 'Cab from Delhi', value: 'from ₹2,999 return' },
      { label: 'Jaisalmer weather', value: '5°C to 24°C' },
      { label: 'The month in short', value: 'Winter Getaways, Christmas Cheer & New Year Countdowns' },
    ],
  },
};

export function getRootPageAnswer(slug) {
  return rootPageAnswers[slug] || null;
}
