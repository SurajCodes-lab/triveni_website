// Railway Station Taxi Service Data
// Complete information for all 27 railway station cab services

import { RAILWAY_STATIONS_PHASE10, NEARBY_PHASE10 } from './railwayStationsPhase10';

const recordedRailwayStations = {
  "agra-cantt": {
    name: "Agra Cantt Railway Station",
    city: "Agra",
    stationCode: "AGC",
    description: "Agra Cantt is the main railway station serving Agra, located just 6 km from the iconic Taj Mahal. It is one of the busiest stations in Uttar Pradesh, connecting Agra to Delhi, Mumbai, Kolkata, Chennai and all major cities. The station handles over 200 trains daily and serves millions of domestic and international tourists visiting the Taj Mahal each year.",
    seoContent: [
      "Looking for a reliable taxi from Agra Cantt Railway Station? Triveni Cabs™ provides 24/7 cab service with fixed fares, clean AC vehicles, and experienced local drivers who know every route in and around Agra. Whether you are arriving on the high-speed Gatimaan Express from Delhi or the overnight Rajdhani Express, our driver will be waiting at the Platform 1 exit with your name board before your train even arrives.",
      "Agra Cantt station (station code AGC) sits on the Delhi-Mumbai and Delhi-Chennai main rail lines, making it one of the most well-connected stations in North India. The station has 10 platforms, modern amenities including waiting rooms, food stalls, and a prepaid taxi counter. However, the prepaid counter rates are typically 30-40% higher than what you pay with Triveni Cabs™. Our transparent pricing with no surge fees means you always get the best deal for your ride from the station to the Taj Mahal, Agra Fort, or any destination in the city.",
      "Most tourists arriving at Agra Cantt head straight to the Taj Mahal, which is just 6 km away via MG Road. The drive takes only 15 minutes in normal traffic and our sedan fare is a flat ₹300. For groups or families with luggage, our SUV option at ₹500 offers more space and comfort. We also serve popular routes to Fatehpur Sikri (40 km), Mathura-Vrindavan (58 km), and even long-distance transfers to Delhi (230 km via the Yamuna Expressway) and Jaipur (240 km via NH-21).",
      "Agra Cantt station sees particularly heavy traffic during the tourist season from October to March, and during festivals like Taj Mahotsav. We recommend pre-booking your taxi, especially for early morning arrivals when you want to catch the sunrise at the Taj Mahal. Call us at 7668570551 or WhatsApp to book your Agra Cantt station taxi in advance and enjoy a hassle-free arrival in the city of the Taj."
    ],
    platforms: 10,
    majorTrains: ["Gatimaan Express", "Shatabdi Express", "Rajdhani Express", "Taj Express", "Punjab Mail", "Kerala Express"],
    cabWaitingPoint: "Main exit gate near Platform 1, prepaid taxi counter available outside the main entrance on the left side",
    nearbyLandmarks: ["Taj Mahal (6 km)", "Agra Fort (4 km)", "Sadar Bazaar (1 km)", "Jama Masjid (3 km)"],
    destinations: [
      { name: "Taj Mahal", distance: "6 km", sedanFare: 300, suvFare: 500, time: "15 min" },
      { name: "Agra Fort", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Fatehpur Sikri", distance: "40 km", sedanFare: 1200, suvFare: 1800, time: "50 min" },
      { name: "Mathura", distance: "58 km", sedanFare: 1500, suvFare: 2200, time: "1 hr 15 min" },
      { name: "Delhi", distance: "230 km", sedanFare: 3500, suvFare: 5000, time: "3-4 hrs" },
      { name: "Jaipur", distance: "240 km", sedanFare: 3800, suvFare: 5500, time: "4-5 hrs" },
      { name: "Vrindavan", distance: "70 km", sedanFare: 1700, suvFare: 2500, time: "1.5 hrs" },
      { name: "Bharatpur", distance: "55 km", sedanFare: 1400, suvFare: 2100, time: "1 hr" }
    ],
    faqs: [
      { question: "How much does a taxi from Agra Cantt station to Taj Mahal cost?", answer: "A sedan taxi from Agra Cantt to Taj Mahal costs approximately ₹300 and an SUV costs ₹500. The distance is only 6 km and takes about 15 minutes. Our fares are fixed with no surge pricing." },
      { question: "Is prepaid taxi available at Agra Cantt Railway Station?", answer: "Yes, there is a prepaid taxi counter outside the main exit. However, prepaid counters often charge higher rates. Booking with Triveni Cabs™ in advance ensures a better fare and the driver will be waiting for you at the platform exit." },
      { question: "Can I get a taxi from Agra Cantt station at night?", answer: "Absolutely! Triveni Cabs™ operates 24/7 at Agra Cantt station. Whether your train arrives at 2 AM or 4 AM, our driver will be waiting. Night service is available at the same fixed fare with no extra charges." },
      { question: "How do I find my Triveni Cabs™ driver at Agra Cantt station?", answer: "After booking, you will receive the driver name, phone number, and car details via WhatsApp. The driver waits at the main exit gate near Platform 1 with a name board. You can also call the driver directly for exact location." },
      { question: "Can I book a full day sightseeing taxi from Agra Cantt station?", answer: "Yes! We offer full-day Agra sightseeing packages starting from ₹1,800. This covers Taj Mahal, Agra Fort, Baby Taj (Itimad-ud-Daulah), Mehtab Bagh, and drop back to station. AC vehicle with experienced local driver included." },
      { question: "What vehicles are available for booking from Agra Cantt station?", answer: "We offer sedan (Swift Dzire, Honda Amaze) for couples and small groups, SUV (Innova, Ertiga) for families with luggage, Premium SUV (Innova Crysta) for business travelers, and Tempo Traveller (12-17 seater) for large groups. All vehicles are AC, well-maintained, and GPS tracked." },
      { question: "Can I book a return trip from Agra Cantt to Delhi Airport?", answer: "Yes, we offer one-way transfers from Agra Cantt to Delhi IGI Airport for ₹3,500 (sedan) and ₹5,000 (SUV). The drive takes 3-4 hours via Yamuna Expressway. We time your departure to ensure you reach 3 hours before your flight." },
      { question: "Is it better to take Gatimaan Express or Shatabdi Express to Agra?", answer: "The Gatimaan Express is the fastest train from Delhi to Agra, taking just 1 hour 40 minutes. The Shatabdi Express takes about 2 hours. Both arrive at Agra Cantt station. Whichever train you choose, our taxi will be waiting at the station exit." }
    ],
    tips: [
      "Agra Cantt station has two main exits - our drivers always wait at the Platform 1 side exit which is closer to the main road and has better vehicle access",
      "Avoid touts and unauthorized taxi drivers inside the station who may overcharge - pre-book your ride for fixed fares and a guaranteed clean AC vehicle",
      "If visiting Taj Mahal directly from the station, note that Taj Mahal is closed on Fridays and opens at sunrise on all other days",
      "Keep your train PNR handy so we can track your train arrival time and have the driver ready at the exit before you step out",
      "The best route from Agra Cantt to Taj Mahal is via MG Road - it avoids the congested old city areas and takes only 15 minutes"
    ]
  },

  "agra-fort": {
    name: "Agra Fort Railway Station",
    city: "Agra",
    stationCode: "AF",
    description: "Agra Fort Railway Station is the second major station in Agra, located right next to the historic Agra Fort. It primarily handles passenger and local trains, making it convenient for budget travelers. The station is closer to the old city area and many heritage hotels near Taj Mahal.",
    seoContent: [
      "Agra Fort Railway Station (code AF) is the lesser-known but strategically located station in the heart of old Agra. Situated barely 500 meters from the UNESCO World Heritage Agra Fort and just 3 km from the Taj Mahal, this station offers the closest railway access to Agra top tourist attractions. Triveni Cabs™ operates 24/7 taxi service from Agra Fort station with fixed fares and clean AC vehicles.",
      "While Agra Cantt handles most express trains, Agra Fort station serves several intercity and passenger trains connecting to Mathura, Tundla, Jhansi, and other nearby towns. Budget travelers and pilgrims visiting the Braj region often prefer this station due to its proximity to the old city, heritage hotels in the Tajganj area, and the famous Kinari Bazaar. The station has 5 platforms and a compact, easy-to-navigate layout.",
      "The biggest advantage of arriving at Agra Fort station is location. You can literally walk to Agra Fort in 5 minutes, and the Taj Mahal east gate is a short 3 km taxi ride away for just ₹200 in a sedan. The old city around the station is also home to the Jama Masjid, the famous Agra petha shops, and the leather goods market on Hing Ki Mandi road. Our drivers are locals who can guide you to the best spots.",
      "Pre-booking your taxi from Agra Fort station is especially important for late-night arrivals, as this station has limited public transport options after 10 PM. Call Triveni Cabs™ at 7668570551 or WhatsApp us to ensure your driver is waiting when you arrive. We also offer full-day Agra sightseeing packages, Mathura-Vrindavan day trips, and outstation transfers to Delhi and Jaipur from this station."
    ],
    platforms: 5,
    majorTrains: ["Agra Fort Intercity", "Passenger Trains to Mathura", "DEMU Services", "Jhansi Passenger", "Tundla Passenger", "Local Shuttle Services"],
    cabWaitingPoint: "Outside the main gate on Agra Fort Road, near the auto-rickshaw stand",
    nearbyLandmarks: ["Agra Fort (0.5 km)", "Jama Masjid (0.3 km)", "Taj Mahal (3 km)", "Kinari Bazaar (0.5 km)"],
    destinations: [
      { name: "Taj Mahal", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Agra Cantt Station", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Fatehpur Sikri", distance: "38 km", sedanFare: 1100, suvFare: 1700, time: "45 min" },
      { name: "Mathura", distance: "55 km", sedanFare: 1400, suvFare: 2100, time: "1 hr 10 min" },
      { name: "Delhi", distance: "228 km", sedanFare: 3500, suvFare: 5000, time: "3-4 hrs" },
      { name: "Sikandra", distance: "8 km", sedanFare: 400, suvFare: 600, time: "20 min" }
    ],
    faqs: [
      { question: "Is Agra Fort station close to Taj Mahal?", answer: "Yes, Agra Fort station is only 3 km from Taj Mahal, much closer than Agra Cantt station. A taxi ride takes just 10 minutes and costs ₹200 for a sedan." },
      { question: "Do trains from Delhi stop at Agra Fort station?", answer: "Some trains stop at Agra Fort station, but most express trains stop at Agra Cantt. Check your ticket carefully. If you arrive at Agra Fort station, we provide taxi service from here as well." },
      { question: "Is taxi service available at Agra Fort station late at night?", answer: "Yes, Triveni Cabs™ provides 24/7 service at Agra Fort station. Pre-book to ensure a driver is waiting for you, as this station has fewer public transport options at night." },
      { question: "Can I visit Agra Fort directly from this station?", answer: "Absolutely! Agra Fort is just 500 meters from the station. You can walk or take a quick ride. Our drivers can wait while you visit and then take you to other Agra sights." }
    ],
    tips: [
      "Agra Fort station is in the old city area with narrow roads - our drivers know the best routes to avoid congestion",
      "This station is walking distance from Agra Fort - perfect for starting your sightseeing right away",
      "Auto-rickshaws outside may not use meters - our pre-booked taxis offer transparent fixed pricing",
      "The station area has good street food options if you arrive hungry after your train journey"
    ]
  },

  "new-delhi": {
    name: "New Delhi Railway Station",
    city: "Delhi",
    stationCode: "NDLS",
    description: "New Delhi Railway Station is one of the busiest and most important railway stations in India, handling over 350 trains and half a million passengers daily. Located in the heart of Delhi near Connaught Place and Paharganj, it serves as a major hub for trains to virtually every corner of India. The station has been modernized with world-class facilities.",
    seoContent: [
      "Need a reliable taxi from New Delhi Railway Station? Triveni Cabs™ provides round-the-clock cab service at NDLS with guaranteed pickups, fixed fares, and air-conditioned vehicles. New Delhi station (station code NDLS) is the busiest railway station in North India, handling over 350 trains and 500,000 passengers every single day. Whether you are arriving on the Rajdhani Express from Mumbai, the Vande Bharat from Varanasi, or the Shatabdi from Jaipur, our professional driver will be ready at your preferred exit gate with a name board.",
      "Located between Connaught Place and Paharganj in the very heart of the capital, New Delhi Railway Station has 16 platforms and two main exits - Ajmeri Gate (Gate 1) and Paharganj (Gate 2). The station area can be overwhelming for first-time visitors with aggressive touts and unauthorized taxi operators. With Triveni Cabs™, you skip all the chaos. Your driver details including name, phone number, and vehicle number are shared via WhatsApp before your arrival, ensuring a smooth and safe pickup experience every time.",
      "From New Delhi station, we serve every popular route including IGI Airport transfers (₹800 sedan, 40-60 minutes), same-day Agra Taj Mahal tours (₹3,500 round trip), outstation drives to Jaipur, Haridwar, Chandigarh, and all NCR destinations. Our fleet includes sedans like Swift Dzire and Honda Amaze for couples, SUVs like Innova for families, and Tempo Travellers for large groups. All vehicles are GPS-tracked, regularly sanitized, and driven by verified professional drivers who know Delhi inside out.",
      "New Delhi station is connected to the Yellow Line metro at New Delhi Metro Station and the Airport Express Line, but for outstation trips, airport transfers, or travel with heavy luggage, a pre-booked taxi is the smartest choice. Call Triveni Cabs™ at 7668570551 or WhatsApp to book your New Delhi station taxi. We offer transparent pricing with no surge fees, no hidden charges, and free cancellation up to 2 hours before pickup. Over 50,000 satisfied travelers trust us annually at New Delhi station alone."
    ],
    platforms: 16,
    majorTrains: ["Rajdhani Express", "Shatabdi Express", "Duronto Express", "Gatimaan Express", "Vande Bharat Express", "August Kranti Rajdhani"],
    cabWaitingPoint: "Ajmeri Gate side exit (Gate 1) and Paharganj side exit (Gate 2) - prepaid taxi booths available at both exits",
    nearbyLandmarks: ["Connaught Place (1.5 km)", "India Gate (4 km)", "Paharganj Market (0.2 km)", "Jantar Mantar (2 km)"],
    destinations: [
      { name: "IGI Airport", distance: "18 km", sedanFare: 800, suvFare: 1200, time: "40-60 min" },
      { name: "Agra", distance: "230 km", sedanFare: 3500, suvFare: 5000, time: "3-4 hrs" },
      { name: "Jaipur", distance: "280 km", sedanFare: 4000, suvFare: 5800, time: "5-6 hrs" },
      { name: "Connaught Place", distance: "1.5 km", sedanFare: 200, suvFare: 300, time: "10 min" },
      { name: "Noida", distance: "22 km", sedanFare: 700, suvFare: 1100, time: "45 min" },
      { name: "Gurgaon", distance: "30 km", sedanFare: 900, suvFare: 1400, time: "50-70 min" },
      { name: "Haridwar", distance: "215 km", sedanFare: 3500, suvFare: 5000, time: "5 hrs" },
      { name: "Chandigarh", distance: "250 km", sedanFare: 3800, suvFare: 5500, time: "4-5 hrs" }
    ],
    faqs: [
      { question: "How do I get a taxi at New Delhi Railway Station?", answer: "Triveni Cabs™ provides pre-booked taxi service at New Delhi station. After booking, your driver waits at either Ajmeri Gate (Gate 1) or Paharganj side (Gate 2) based on your preference. You receive driver details via WhatsApp before arrival." },
      { question: "What is the taxi fare from New Delhi station to IGI Airport?", answer: "A sedan taxi from New Delhi Railway Station to IGI Airport costs ₹800 and an SUV costs ₹1,200. The distance is about 18 km and takes 40-60 minutes depending on traffic." },
      { question: "Is New Delhi station safe for late night arrivals?", answer: "The station area is busy 24/7 but can be crowded. We recommend pre-booking a taxi so your driver is ready when you arrive. Avoid engaging with touts inside the station premises." },
      { question: "Can I book a taxi from New Delhi station to Agra for same-day Taj Mahal visit?", answer: "Yes! Our same-day Agra tour from Delhi starts at ₹3,500 for a sedan. We pick you up from New Delhi station, drive to Agra (3-4 hrs), cover Taj Mahal and Agra Fort, and drop you back. Very popular with tourists." },
      { question: "Which exit should I use at New Delhi station?", answer: "For our taxi pickup, we recommend the Ajmeri Gate side (Gate 1) as it has better road access. If you are on Platforms 1-8, this exit is closest. For Platforms 9-16, the Paharganj side (Gate 2) is more convenient." },
      { question: "How early should I book a taxi from New Delhi station?", answer: "We recommend booking at least 2-3 hours in advance, or even the previous day for early morning arrivals. During peak seasons (October-March) and festivals, advance booking ensures guaranteed availability." },
      { question: "Can I book an outstation taxi from New Delhi station to Haridwar?", answer: "Yes! Delhi to Haridwar is 215 km and takes about 5 hours. A sedan costs ₹3,500 and an SUV costs ₹5,000. We also offer Haridwar-Rishikesh combined packages. Very popular for weekend pilgrimages." },
      { question: "What vehicles are available at New Delhi station?", answer: "We offer sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), Premium SUV (Innova Crysta), and Tempo Traveller (12-17 seater). All vehicles are AC, GPS-tracked, and driven by verified professional drivers." }
    ],
    tips: [
      "New Delhi station has two main exits - confirm with your driver which exit to use based on your platform number",
      "The station is very crowded - keep your luggage close and walk straight to the exit for your pre-booked taxi",
      "Paharganj area near Gate 2 is popular with budget travelers and has many hotels within walking distance",
      "Metro connectivity is excellent - but for luggage-heavy travel or outstation trips, a taxi is more comfortable",
      "For airport transfers, allow at least 90 minutes during peak hours as Delhi traffic can be unpredictable"
    ]
  },

  "old-delhi": {
    name: "Old Delhi Railway Station",
    city: "Delhi",
    stationCode: "DLI",
    description: "Old Delhi Railway Station, also known as Delhi Junction, is one of the oldest and most historic railway stations in India, built in 1864. Located in the heart of Old Delhi near Chandni Chowk and Red Fort, it handles over 200 trains daily. The station is the main terminus for trains to Eastern and Northern India.",
    seoContent: [
      "Looking for a taxi from Old Delhi Railway Station? Triveni Cabs™ provides 24/7 cab service at Delhi Junction (station code DLI) with fixed fares and AC vehicles. Old Delhi station, built in 1864 during the British era, is one of the oldest and most historic railway stations in India. Located right next to Chandni Chowk and the iconic Red Fort, this station handles trains primarily to Eastern India, Bihar, Bengal, and Northern routes to Punjab and Jammu.",
      "Old Delhi station can be challenging for first-time visitors due to the extremely congested streets of the old city area. Auto-rickshaw drivers outside the station are notorious for overcharging, especially tourists. With Triveni Cabs™, you get a pre-booked driver waiting at Gate 1 (Chandni Chowk Road exit) with your name board. No bargaining, no confusion, no overcharging - just a clean AC car ready to take you to your destination at a fixed price.",
      "From Old Delhi station, popular taxi routes include IGI Airport transfers (₹900 sedan, 50-70 minutes), transfers to New Delhi station (₹200, 15 minutes), rides to Connaught Place (₹250), and outstation trips to Agra for Taj Mahal visits. The station is also the arrival point for travelers wanting to explore the walled city heritage walk, Chandni Chowk food trail, Jama Masjid, and the famous Paranthe Wali Gali - all within walking distance.",
      "If arriving at Old Delhi station during the day, the surrounding area is a sensory feast with the sights, sounds, and smells of centuries-old bazaars. However, for night arrivals or when carrying heavy luggage, a pre-booked taxi is essential. Contact Triveni Cabs™ at 7668570551 or WhatsApp for guaranteed pickups at Old Delhi station. Our drivers navigate the narrow lanes of Shahjahanabad expertly and will get you to your hotel or next destination safely and efficiently."
    ],
    platforms: 16,
    majorTrains: ["Poorva Express", "Kalka Mail", "Lucknow Mail", "Grand Trunk Express", "Howrah Rajdhani", "Brahmaputra Mail"],
    cabWaitingPoint: "Main exit towards Chandni Chowk Road, outside Gate 1 near the parking area",
    nearbyLandmarks: ["Red Fort (0.5 km)", "Chandni Chowk (0.3 km)", "Jama Masjid (1 km)", "Karol Bagh (3 km)"],
    destinations: [
      { name: "IGI Airport", distance: "22 km", sedanFare: 900, suvFare: 1400, time: "50-70 min" },
      { name: "New Delhi Station", distance: "3 km", sedanFare: 200, suvFare: 350, time: "15 min" },
      { name: "Agra", distance: "230 km", sedanFare: 3500, suvFare: 5000, time: "3-4 hrs" },
      { name: "Connaught Place", distance: "3 km", sedanFare: 250, suvFare: 400, time: "15 min" },
      { name: "Red Fort", distance: "0.5 km", sedanFare: 150, suvFare: 250, time: "5 min" },
      { name: "Noida", distance: "25 km", sedanFare: 800, suvFare: 1200, time: "50 min" }
    ],
    faqs: [
      { question: "How far is Old Delhi station from Red Fort?", answer: "Old Delhi Railway Station is just 500 meters from Red Fort. You can walk or take a quick taxi ride for ₹150. The station is right in the heart of historic Old Delhi." },
      { question: "Is Old Delhi station the same as New Delhi station?", answer: "No, they are different stations about 3 km apart. Old Delhi station (code: DLI) is near Chandni Chowk and Red Fort. New Delhi station (code: NDLS) is near Connaught Place and Paharganj. Always check your ticket carefully." },
      { question: "Can I get a taxi from Old Delhi station to the airport?", answer: "Yes, we provide 24/7 taxi service from Old Delhi station to IGI Airport. A sedan costs ₹900 and takes about 50-70 minutes depending on traffic. Pre-booking is recommended." },
      { question: "Is the area around Old Delhi station safe?", answer: "The area is bustling and safe during daytime. For late night arrivals, we recommend pre-booking a taxi so your driver is waiting at the exit. Avoid walking alone in narrow lanes at night." },
      { question: "Can I explore Chandni Chowk from Old Delhi station?", answer: "Absolutely! Chandni Chowk is right outside the station. The famous food street Paranthe Wali Gali, spice market Khari Baoli, and Kinari Bazaar are all within walking distance. Our driver can wait while you explore." },
      { question: "How do I get from Old Delhi station to New Delhi station?", answer: "The two stations are just 3 km apart. A sedan taxi costs ₹200 and takes 15 minutes. You can also take the Yellow Line metro (2 stops). If you have heavy luggage, a taxi is more convenient." },
      { question: "Is Old Delhi station connected to metro?", answer: "Yes, Chandni Chowk Metro Station on the Yellow Line is about 500 meters from Old Delhi Railway Station. However, for outstation trips, airport transfers, or heavy luggage, our taxi service is far more practical." },
      { question: "What is the best time to arrive at Old Delhi station?", answer: "Morning arrivals (6-9 AM) let you experience the old city waking up and enjoy fresh street food. Avoid peak evening hours (5-8 PM) when roads around the station are extremely congested. Pre-book your taxi regardless of arrival time." }
    ],
    tips: [
      "Old Delhi station area has very congested roads - allow extra time for your taxi pickup especially during peak hours",
      "If arriving during day, the Chandni Chowk food walk is right outside the station - a must-try experience",
      "The station has multiple exits - our drivers wait at the main Chandni Chowk Road exit (Gate 1)",
      "Red Fort is walking distance from the station - you can start sightseeing immediately",
      "Khari Baoli, Asia largest spice market, is just 10 minutes walk from the station - a unique sensory experience"
    ]
  },

  "nizamuddin": {
    name: "Hazrat Nizamuddin Railway Station",
    city: "Delhi",
    stationCode: "NZM",
    description: "Hazrat Nizamuddin is the third major railway station in Delhi, named after the famous Sufi saint Nizamuddin Auliya. Located in South Delhi, it handles Rajdhani Express trains to Southern and Eastern India. The station is well-connected and less congested than New Delhi station, making it a preferred departure point for many travelers.",
    seoContent: [
      "Searching for a taxi from Hazrat Nizamuddin Railway Station? Triveni Cabs™ offers reliable 24/7 cab service at NZM station with fixed pricing and professional drivers. Hazrat Nizamuddin (station code NZM) is the third major railway station in Delhi, located in South Delhi on Mathura Road. Named after the revered 14th-century Sufi saint Nizamuddin Auliya, this station primarily handles Rajdhani Express trains bound for Southern and Eastern India including Chennai, Bangalore, Hyderabad, Thiruvananthapuram, and Kolkata.",
      "Compared to the overwhelming chaos of New Delhi station, Nizamuddin offers a much calmer arrival experience. The station has 7 platforms and is significantly less congested. Our drivers wait at the main exit on Mathura Road side, right opposite the station entrance. With pre-booking, you receive complete driver details via WhatsApp - name, phone number, vehicle number, and real-time location - ensuring you connect with your driver within minutes of stepping out.",
      "Nizamuddin station is strategically located near some of Delhi finest heritage sites. Humayun Tomb, a UNESCO World Heritage Site and the inspiration for the Taj Mahal, is just 2 km away. The mystical Nizamuddin Dargah and its famous Thursday evening qawwali sessions are a short walk from the station. We serve all major routes from NZM including IGI Airport (₹800, 45-60 minutes), Agra via Yamuna Expressway (₹3,500, 3-3.5 hours), and all Delhi NCR destinations.",
      "For travelers heading to Agra, Nizamuddin station offers the advantage of being closest to the Yamuna Expressway entry point, saving 20-30 minutes compared to New Delhi station. Our fleet includes sedans, SUVs, and tempo travellers for all group sizes. Call Triveni Cabs™ at 7668570551 or WhatsApp for instant booking. Zero surge pricing, transparent fares, and the peace of mind of a verified driver waiting at your platform exit."
    ],
    platforms: 7,
    majorTrains: ["AP Rajdhani Express", "Thiruvananthapuram Rajdhani", "Swarna Jayanti Express", "Karnataka Express", "Tamil Nadu Express", "Mangala Express"],
    cabWaitingPoint: "Main exit on Mathura Road side, near the prepaid taxi stand opposite the station entrance",
    nearbyLandmarks: ["Humayun Tomb (2 km)", "Nizamuddin Dargah (0.5 km)", "India Gate (5 km)", "Lodhi Garden (3 km)"],
    destinations: [
      { name: "IGI Airport", distance: "20 km", sedanFare: 800, suvFare: 1200, time: "45-60 min" },
      { name: "Agra", distance: "220 km", sedanFare: 3500, suvFare: 5000, time: "3-3.5 hrs" },
      { name: "India Gate", distance: "5 km", sedanFare: 300, suvFare: 500, time: "15 min" },
      { name: "New Delhi Station", distance: "7 km", sedanFare: 400, suvFare: 600, time: "20 min" },
      { name: "Noida", distance: "18 km", sedanFare: 600, suvFare: 1000, time: "35 min" },
      { name: "Gurgaon", distance: "25 km", sedanFare: 800, suvFare: 1200, time: "40-50 min" },
      { name: "Jaipur", distance: "270 km", sedanFare: 4000, suvFare: 5800, time: "5 hrs" }
    ],
    faqs: [
      { question: "Is Nizamuddin station close to the airport?", answer: "Hazrat Nizamuddin is about 20 km from IGI Airport. A taxi takes 45-60 minutes and costs ₹800 for a sedan. It is closer to the airport than Old Delhi station." },
      { question: "Why do some Rajdhani trains stop at Nizamuddin instead of New Delhi?", answer: "Many Rajdhani Express trains to South and East India originate from or terminate at Nizamuddin station to reduce congestion at New Delhi station. Always check your ticket for the correct station." },
      { question: "Can I visit Humayun Tomb from Nizamuddin station?", answer: "Yes! Humayun Tomb is only 2 km from Nizamuddin station. Our driver can take you there in 10 minutes for just ₹200. It is a UNESCO World Heritage Site and a precursor to the Taj Mahal." },
      { question: "Is there a metro connection at Nizamuddin station?", answer: "The nearest metro station is Hazrat Nizamuddin on the Pink Line. However, for heavy luggage or outstation travel, a pre-booked taxi is much more convenient." },
      { question: "Can I attend the Thursday qawwali at Nizamuddin Dargah?", answer: "Yes! The Nizamuddin Dargah hosts mesmerizing qawwali sessions every Thursday evening after Maghrib prayers. The Dargah is just 500 meters walk from the station. Our driver can drop you off and wait if needed." },
      { question: "Is Nizamuddin station better than New Delhi for Agra trips?", answer: "Yes, Nizamuddin is closer to the Yamuna Expressway entry point, saving 20-30 minutes on Agra trips. If your train arrives at NZM, you can reach Agra faster than from NDLS or DLI stations." },
      { question: "What vehicles does Triveni Cabs™ offer at Nizamuddin?", answer: "We offer sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), Premium SUV (Innova Crysta), and Tempo Traveller (12-17 seater). All are AC, GPS-tracked, and available 24/7 at Nizamuddin station." },
      { question: "How do I reach Lodhi Garden from Nizamuddin station?", answer: "Lodhi Garden, one of Delhi most beautiful parks with Mughal-era tombs, is just 3 km from Nizamuddin station. A taxi costs ₹250 and takes 10 minutes. Perfect for a morning walk after arriving on an overnight train." }
    ],
    tips: [
      "Nizamuddin station is less crowded than New Delhi station - a more comfortable experience for travelers",
      "The famous Nizamuddin Dargah is just a short walk from the station - visit for a peaceful spiritual experience",
      "Mathura Road outside the station can be congested during office hours (8-10 AM and 5-8 PM)",
      "For Agra trips, Nizamuddin is the closest Delhi station to the Yamuna Expressway entry point",
      "Humayun Tomb (2 km away) is a must-visit - the Mughal garden complex is especially beautiful at sunrise"
    ]
  },

  "anand-vihar": {
    name: "Anand Vihar Terminal",
    city: "Delhi",
    stationCode: "ANVT",
    description: "Anand Vihar Terminal is a modern railway terminus in East Delhi, opened in 2009. It primarily handles trains to Eastern UP, Bihar, and Northeast India. The station is well-planned with modern amenities and is integrated with the Anand Vihar ISBT (bus terminal) and metro station, making it a multi-modal transport hub.",
    platforms: 7,
    majorTrains: ["Garib Rath Express", "Anand Vihar - Patna Express", "Kashi Vishwanath Express", "Jan Sadharan Express", "Varanasi Express", "Lucknow Superfast"],
    cabWaitingPoint: "Main exit towards NH-24, near the taxi parking bay adjacent to ISBT Anand Vihar",
    nearbyLandmarks: ["ISBT Anand Vihar (0.2 km)", "Anand Vihar Metro Station (0.3 km)", "Kaushambi (2 km)", "Vaishali (4 km)"],
    destinations: [
      { name: "IGI Airport", distance: "28 km", sedanFare: 1000, suvFare: 1500, time: "60-80 min" },
      { name: "New Delhi Station", distance: "12 km", sedanFare: 500, suvFare: 800, time: "30-40 min" },
      { name: "Noida", distance: "8 km", sedanFare: 350, suvFare: 550, time: "20 min" },
      { name: "Ghaziabad", distance: "5 km", sedanFare: 250, suvFare: 400, time: "15 min" },
      { name: "Agra", distance: "215 km", sedanFare: 3500, suvFare: 5000, time: "3-3.5 hrs" },
      { name: "Greater Noida", distance: "20 km", sedanFare: 700, suvFare: 1100, time: "40 min" }
    ],
    faqs: [
      { question: "Is Anand Vihar Terminal connected to the metro?", answer: "Yes, Anand Vihar Terminal has a dedicated metro station on the Blue Line. However, if you have heavy luggage or need an outstation trip, our taxi service is more convenient. The driver waits right at the station exit." },
      { question: "How far is Anand Vihar from New Delhi station?", answer: "Anand Vihar Terminal is about 12 km from New Delhi Railway Station. A taxi takes 30-40 minutes and costs ₹500 for a sedan. The metro takes about 25 minutes on the Blue Line." },
      { question: "Which trains go from Anand Vihar Terminal?", answer: "Anand Vihar Terminal mostly handles trains to Eastern UP (Lucknow, Varanasi, Gorakhpur), Bihar (Patna), and some Northeast India trains. It is not as busy as New Delhi station." },
      { question: "Can I get a taxi to Noida from Anand Vihar?", answer: "Yes, Anand Vihar is very close to Noida - just 8 km. A sedan taxi costs ₹350 and takes about 20 minutes. We cover all Noida sectors and Greater Noida as well." }
    ],
    tips: [
      "Anand Vihar is a modern, well-maintained station with good facilities - a comfortable experience",
      "The station is integrated with ISBT bus terminal and metro - excellent connectivity options",
      "NH-24 traffic can be heavy during peak hours - plan your departure time accordingly",
      "For Agra trips, this station offers quick access to the Yamuna Expressway via Noida"
    ]
  },

  "jaipur": {
    name: "Jaipur Junction Railway Station",
    city: "Jaipur",
    stationCode: "JP",
    description: "Jaipur Junction is the main railway station of the Pink City, handling over 150 trains daily. Located centrally, it connects Jaipur to Delhi, Mumbai, Kolkata, Agra, and all major Indian cities. The station has been recently renovated with modern amenities and is the gateway for tourists exploring Rajasthan.",
    platforms: 7,
    majorTrains: ["Jaipur-Delhi Shatabdi", "Ajmer Shatabdi", "Jaipur-Mumbai Superfast", "Marudhar Express", "Chetak Express", "Jaipur-Agra Express"],
    cabWaitingPoint: "Main exit on Station Road side, near the prepaid taxi booth and auto stand",
    nearbyLandmarks: ["Hawa Mahal (3 km)", "City Palace (3.5 km)", "Albert Hall Museum (2 km)", "Nahargarh Fort (8 km)"],
    destinations: [
      { name: "Amber Fort", distance: "13 km", sedanFare: 500, suvFare: 800, time: "25 min" },
      { name: "Hawa Mahal", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Delhi", distance: "280 km", sedanFare: 4000, suvFare: 5800, time: "5-6 hrs" },
      { name: "Agra", distance: "240 km", sedanFare: 3800, suvFare: 5500, time: "4-5 hrs" },
      { name: "Jodhpur", distance: "340 km", sedanFare: 5000, suvFare: 7200, time: "5-6 hrs" },
      { name: "Udaipur", distance: "395 km", sedanFare: 5500, suvFare: 8000, time: "6-7 hrs" },
      { name: "Pushkar", distance: "145 km", sedanFare: 2500, suvFare: 3500, time: "2.5 hrs" },
      { name: "Ajmer", distance: "135 km", sedanFare: 2300, suvFare: 3300, time: "2 hrs" }
    ],
    faqs: [
      { question: "How much does a taxi from Jaipur station to Amber Fort cost?", answer: "A sedan taxi from Jaipur Junction to Amber Fort costs ₹500 and takes about 25 minutes. An SUV costs ₹800. We can also arrange full-day Jaipur sightseeing covering all major forts and palaces." },
      { question: "Can I book a Jaipur to Delhi taxi from the station?", answer: "Yes! We provide Jaipur to Delhi outstation taxi service. A sedan costs ₹4,000 and takes 5-6 hours via NH-48. The driver picks you up directly from the station exit." },
      { question: "Is there a prepaid taxi at Jaipur station?", answer: "Yes, there is a prepaid taxi counter at Jaipur Junction. However, pre-booking with Triveni Cabs™ guarantees a better fare, a waiting driver, and a clean AC vehicle." },
      { question: "What is the best time to visit Jaipur?", answer: "October to March is the best time to visit Jaipur with pleasant weather. If arriving by train, we can arrange a full sightseeing package including Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, and Nahargarh Fort." },
      { question: "Can I book a Rajasthan tour from Jaipur station?", answer: "Absolutely! We offer multi-day Rajasthan tours starting from Jaipur covering Jodhpur, Udaipur, Pushkar, and Jaisalmer. Contact us for customized itinerary and pricing." }
    ],
    tips: [
      "Jaipur Junction has two exits - the main exit on Station Road is where our drivers wait",
      "For sightseeing, start early to avoid afternoon heat, especially from April to September",
      "The Pink City area with Hawa Mahal and City Palace is just 3 km from the station",
      "Bargaining with auto-rickshaws at the station can be stressful - pre-book your taxi for a hassle-free experience"
    ]
  },

  "chandigarh": {
    name: "Chandigarh Railway Station",
    city: "Chandigarh",
    stationCode: "CDG",
    description: "Chandigarh Railway Station serves the beautiful planned city of Chandigarh, the joint capital of Punjab and Haryana. The station handles trains to Delhi, Mumbai, Amritsar, Shimla, and other major cities. It is the starting point for tourists heading to the hill stations of Himachal Pradesh including Shimla and Manali.",
    platforms: 6,
    majorTrains: ["Shatabdi Express", "Jan Shatabdi", "Chandigarh Express", "Himalayan Queen", "Kalka Mail", "Paschim Express"],
    cabWaitingPoint: "Main exit on Railway Station Road (Sector 17 side), near the parking area",
    nearbyLandmarks: ["Rock Garden (4 km)", "Sukhna Lake (5 km)", "Sector 17 Market (2 km)", "Rose Garden (3 km)"],
    destinations: [
      { name: "Shimla", distance: "115 km", sedanFare: 2500, suvFare: 3800, time: "3-4 hrs" },
      { name: "Manali", distance: "310 km", sedanFare: 5500, suvFare: 8000, time: "7-8 hrs" },
      { name: "Delhi", distance: "250 km", sedanFare: 3800, suvFare: 5500, time: "4-5 hrs" },
      { name: "Amritsar", distance: "230 km", sedanFare: 3500, suvFare: 5200, time: "4 hrs" },
      { name: "Kasauli", distance: "60 km", sedanFare: 1500, suvFare: 2200, time: "1.5 hrs" },
      { name: "Panchkula", distance: "10 km", sedanFare: 350, suvFare: 550, time: "20 min" },
      { name: "Dharamshala", distance: "260 km", sedanFare: 4500, suvFare: 6500, time: "5-6 hrs" }
    ],
    faqs: [
      { question: "How much is a taxi from Chandigarh station to Shimla?", answer: "A sedan taxi from Chandigarh station to Shimla costs ₹2,500 and takes 3-4 hours through beautiful mountain roads. An SUV costs ₹3,800 and is recommended for families." },
      { question: "Can I get a taxi to Manali from Chandigarh station?", answer: "Yes! We provide Chandigarh to Manali taxi service for ₹5,500 (sedan) or ₹8,000 (SUV). The journey takes 7-8 hours through scenic mountain terrain. Overnight travel is also possible." },
      { question: "Is taxi service available 24/7 at Chandigarh station?", answer: "Yes, Triveni Cabs™ operates around the clock at Chandigarh station. Many trains arrive late at night or early morning, and our drivers are always available." },
      { question: "How far is Chandigarh station from Rock Garden?", answer: "Rock Garden is about 4 km from Chandigarh Railway Station. A taxi takes 15 minutes and costs just ₹250. We also offer full-day Chandigarh sightseeing packages." }
    ],
    tips: [
      "Chandigarh station is centrally located in the well-planned city - easy access to all sectors",
      "If heading to Shimla, start early to enjoy the mountain drive in daylight",
      "The Sector 17 market is just 2 km from the station - great for shopping and dining",
      "For Manali trips, consider an overnight start to reach by morning and maximize your holiday"
    ]
  },

  "varanasi": {
    name: "Varanasi Junction Railway Station",
    city: "Varanasi",
    stationCode: "BSB",
    description: "Varanasi Junction (also called Varanasi Cantt) is the main railway station of the holy city of Varanasi, one of the oldest living cities in the world. It connects Varanasi to Delhi, Mumbai, Kolkata, and all major Indian cities. The station serves millions of pilgrims and tourists visiting the famous Kashi Vishwanath Temple and the ghats of the Ganges.",
    platforms: 9,
    majorTrains: ["Vande Bharat Express", "Shiv Ganga Express", "Mahaparinirvan Express", "Kashi Vishwanath Express", "Vibhuti Express", "Rajdhani Express"],
    cabWaitingPoint: "Main exit on GT Road side, outside the station entrance near the parking lot",
    nearbyLandmarks: ["Kashi Vishwanath Temple (4 km)", "Dashashwamedh Ghat (4.5 km)", "Sarnath (10 km)", "BHU (5 km)"],
    destinations: [
      { name: "Dashashwamedh Ghat", distance: "4.5 km", sedanFare: 300, suvFare: 500, time: "15 min" },
      { name: "Kashi Vishwanath Temple", distance: "4 km", sedanFare: 250, suvFare: 400, time: "15 min" },
      { name: "Sarnath", distance: "10 km", sedanFare: 500, suvFare: 800, time: "25 min" },
      { name: "Prayagraj", distance: "125 km", sedanFare: 2200, suvFare: 3200, time: "2.5 hrs" },
      { name: "Ayodhya", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "4 hrs" },
      { name: "Bodhgaya", distance: "260 km", sedanFare: 4200, suvFare: 6200, time: "5-6 hrs" },
      { name: "Lucknow", distance: "300 km", sedanFare: 4500, suvFare: 6500, time: "5-6 hrs" }
    ],
    faqs: [
      { question: "How do I get from Varanasi station to the ghats?", answer: "The famous Dashashwamedh Ghat is about 4.5 km from Varanasi Junction. A sedan taxi costs ₹300 and takes 15 minutes. The old city lanes near the ghats are narrow, so the driver will drop you at the nearest accessible point." },
      { question: "Can I visit Sarnath from Varanasi station?", answer: "Yes! Sarnath, where Buddha gave his first sermon, is only 10 km from Varanasi station. A taxi costs ₹500 and takes 25 minutes. We also offer combined Varanasi-Sarnath sightseeing packages." },
      { question: "Is Varanasi station different from Manduadih station?", answer: "Yes, Varanasi has multiple stations. Varanasi Junction (BSB) is the main station. Manduadih (MUV) is closer to the ghats. Check your ticket carefully and book taxi service for whichever station you arrive at." },
      { question: "Can I book a taxi from Varanasi to Ayodhya?", answer: "Yes, we provide Varanasi to Ayodhya taxi service. A sedan costs ₹3,200 and takes about 4 hours. Very popular for pilgrims visiting both holy cities." },
      { question: "What about the evening Ganga Aarti from the station?", answer: "The famous evening Ganga Aarti at Dashashwamedh Ghat starts around 6:30 PM. If your train arrives in the afternoon, we can drive you there in 15 minutes so you do not miss this spectacular ceremony." }
    ],
    tips: [
      "Varanasi old city lanes are very narrow - taxis can only go up to the main road near the ghats, then you walk",
      "Pre-book your taxi as auto-rickshaw drivers at the station often overcharge tourists significantly",
      "Morning boat ride on the Ganges is a must - ask our driver to arrange an early morning pickup",
      "Sarnath visit can be combined with your arrival or departure day to save time"
    ]
  },

  "lucknow": {
    name: "Lucknow Charbagh Railway Station",
    city: "Lucknow",
    stationCode: "LKO",
    description: "Lucknow Charbagh is the main railway station of Uttar Pradesh capital, known for its stunning colonial architecture inspired by Mughal and Rajput styles. The station building itself is a heritage monument. It connects Lucknow to all major Indian cities and serves as a gateway to the Awadhi culture, cuisine, and the emerging spiritual tourism circuit.",
    platforms: 9,
    majorTrains: ["Lucknow Mail", "Pushpak Express", "Shatabdi Express", "Gomti Express", "Lucknow Rajdhani", "Swarn Shatabdi"],
    cabWaitingPoint: "Main exit on Charbagh Circle side, near the prepaid taxi counter and auto stand",
    nearbyLandmarks: ["Bara Imambara (5 km)", "Hazratganj Market (4 km)", "Lucknow Zoo (3 km)", "Ambedkar Park (6 km)"],
    destinations: [
      { name: "Bara Imambara", distance: "5 km", sedanFare: 300, suvFare: 500, time: "15 min" },
      { name: "Hazratganj", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Ayodhya", distance: "135 km", sedanFare: 2300, suvFare: 3500, time: "3 hrs" },
      { name: "Varanasi", distance: "300 km", sedanFare: 4500, suvFare: 6500, time: "5-6 hrs" },
      { name: "Agra", distance: "335 km", sedanFare: 5000, suvFare: 7200, time: "6 hrs" },
      { name: "Delhi", distance: "500 km", sedanFare: 7000, suvFare: 10000, time: "7-8 hrs" },
      { name: "Kanpur", distance: "80 km", sedanFare: 1500, suvFare: 2300, time: "1.5 hrs" },
      { name: "Prayagraj", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "4 hrs" }
    ],
    faqs: [
      { question: "How much is a taxi from Lucknow Charbagh to Bara Imambara?", answer: "A sedan taxi from Charbagh station to Bara Imambara costs ₹300 and takes about 15 minutes. We also offer full Lucknow heritage sightseeing covering Bara Imambara, Chota Imambara, Rumi Darwaza, and British Residency." },
      { question: "Can I book a taxi from Lucknow to Ayodhya?", answer: "Yes! Lucknow to Ayodhya taxi costs ₹2,300 for a sedan and takes about 3 hours. Very popular for pilgrims visiting the Ram Temple. Same-day return trips are also available." },
      { question: "Is the station building really a heritage site?", answer: "Yes, Lucknow Charbagh station was built in 1923 and its architecture is inspired by Mughal and Rajput styles. The building features stunning arches, domes, and intricate decorations. It is worth admiring even from the outside." },
      { question: "Which is better - Lucknow Charbagh or Lucknow Junction?", answer: "Lucknow Charbagh (LKO) is the main station for most trains. Some trains also stop at Lucknow Junction (LJN) which is 3 km away. Check your ticket and we provide service at both stations." }
    ],
    tips: [
      "The Charbagh station building is a masterpiece of colonial architecture - take a moment to admire it",
      "Lucknow is famous for its Awadhi cuisine - try the kebabs at Tunday Kababi near Aminabad",
      "For Ayodhya trips, start early morning to spend a full day at the Ram Temple complex",
      "Hazratganj is Lucknow version of Connaught Place - great for shopping and dining, just 4 km from station"
    ]
  },

  "haridwar": {
    name: "Haridwar Junction Railway Station",
    city: "Haridwar",
    stationCode: "HW",
    description: "Haridwar Junction is the gateway station for one of the holiest cities in Hinduism. Located on the banks of the sacred Ganges, Haridwar attracts millions of pilgrims and tourists annually. The station is the starting point for the Char Dham Yatra (Badrinath, Kedarnath, Gangotri, Yamunotri) and serves as a base for visiting Rishikesh and other Uttarakhand destinations.",
    platforms: 8,
    majorTrains: ["Mussoorie Express", "Haridwar Mail", "Doon Express", "Jan Shatabdi", "Yoga Express", "Hemkunt Express"],
    cabWaitingPoint: "Main exit on Railway Road, near the taxi stand opposite to the station building",
    nearbyLandmarks: ["Har Ki Pauri (2 km)", "Mansa Devi Temple (3 km)", "Chandi Devi Temple (4 km)", "Shantikunj (5 km)"],
    destinations: [
      { name: "Har Ki Pauri", distance: "2 km", sedanFare: 150, suvFare: 250, time: "8 min" },
      { name: "Rishikesh", distance: "25 km", sedanFare: 600, suvFare: 1000, time: "40 min" },
      { name: "Dehradun", distance: "55 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Mussoorie", distance: "90 km", sedanFare: 2000, suvFare: 3000, time: "3 hrs" },
      { name: "Delhi", distance: "215 km", sedanFare: 3500, suvFare: 5000, time: "5 hrs" },
      { name: "Badrinath", distance: "320 km", sedanFare: 6000, suvFare: 8500, time: "10-11 hrs" },
      { name: "Kedarnath Base", distance: "245 km", sedanFare: 5000, suvFare: 7000, time: "8-9 hrs" }
    ],
    faqs: [
      { question: "How do I get from Haridwar station to Har Ki Pauri?", answer: "Har Ki Pauri, the most sacred ghat, is just 2 km from Haridwar station. A taxi costs ₹150 and takes 8 minutes. Many visitors prefer to walk as the path goes through the vibrant market area." },
      { question: "Can I book a taxi from Haridwar to Rishikesh?", answer: "Yes, Haridwar to Rishikesh is a very popular route. A sedan costs ₹600 and takes about 40 minutes. We can also drop you at specific ashrams, yoga centers, or the famous Laxman Jhula area." },
      { question: "Do you provide Char Dham Yatra taxi service from Haridwar?", answer: "Yes! We offer complete Char Dham Yatra packages from Haridwar covering Badrinath, Kedarnath, Gangotri, and Yamunotri. Both sedan and SUV options available. The full yatra typically takes 10-12 days." },
      { question: "What is the best time to arrive in Haridwar?", answer: "If you want to attend the evening Ganga Aarti at Har Ki Pauri, arrive by 5 PM (winter) or 6 PM (summer). The aarti is a must-see spiritual experience. We will have your taxi ready at the station." },
      { question: "Can I get a taxi to Mussoorie from Haridwar?", answer: "Yes, Haridwar to Mussoorie costs ₹2,000 for a sedan and takes about 3 hours through beautiful mountain roads. Mussoorie is a popular hill station detour for pilgrims visiting Haridwar." }
    ],
    tips: [
      "Arrive before evening to witness the spectacular Ganga Aarti at Har Ki Pauri - a lifetime experience",
      "During Kumbh Mela and Kanwar Yatra seasons, roads are extremely crowded - book taxis well in advance",
      "For Char Dham Yatra, SUV vehicles are strongly recommended for mountain terrain",
      "Haridwar is a vegetarian and dry (no alcohol) city - plan accordingly"
    ]
  },

  "dehradun": {
    name: "Dehradun Railway Station",
    city: "Dehradun",
    stationCode: "DDN",
    description: "Dehradun Railway Station is the capital city station of Uttarakhand, nestled in the Doon Valley between the Himalayas and Shivalik ranges. It is the northern terminus for many trains from Delhi and serves as the gateway to Mussoorie (Queen of Hills), Rishikesh, and the Char Dham pilgrimage circuit. The city is known for its pleasant climate and prestigious institutions.",
    platforms: 5,
    majorTrains: ["Nanda Devi Express", "Dehradun Shatabdi", "Mussoorie Express", "Janata Express", "Doon Express", "Dehradun-Varanasi Express"],
    cabWaitingPoint: "Main exit on Haridwar Road, near the taxi and auto stand in front of the station",
    nearbyLandmarks: ["Robber Cave (8 km)", "Tapkeshwar Temple (6 km)", "Forest Research Institute (5 km)", "Paltan Bazaar (1 km)"],
    destinations: [
      { name: "Mussoorie", distance: "35 km", sedanFare: 1000, suvFare: 1500, time: "1.5 hrs" },
      { name: "Rishikesh", distance: "45 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Haridwar", distance: "55 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Delhi", distance: "255 km", sedanFare: 4000, suvFare: 5800, time: "5-6 hrs" },
      { name: "Sahastradhara", distance: "14 km", sedanFare: 500, suvFare: 800, time: "30 min" },
      { name: "Jolly Grant Airport", distance: "30 km", sedanFare: 800, suvFare: 1200, time: "45 min" }
    ],
    faqs: [
      { question: "How much is a taxi from Dehradun station to Mussoorie?", answer: "A sedan taxi from Dehradun station to Mussoorie costs ₹1,000 and takes about 1.5 hours through beautiful winding mountain roads. An SUV costs ₹1,500 and is recommended for families with luggage." },
      { question: "Can I go to Rishikesh from Dehradun station?", answer: "Yes, Rishikesh is 45 km from Dehradun station. A sedan costs ₹1,200 and takes about 1.5 hours. We can drop you at Ram Jhula, Laxman Jhula, or any specific ashram." },
      { question: "Is Dehradun station the closest to Mussoorie?", answer: "Yes, Dehradun is the nearest railway station to Mussoorie. The hill station does not have its own railway station. From Dehradun, it is a scenic 35 km drive up the mountains." },
      { question: "Do you offer Char Dham package from Dehradun?", answer: "Yes, we offer complete Char Dham Yatra packages starting from Dehradun covering Yamunotri, Gangotri, Kedarnath, and Badrinath. SUV vehicles are used for the mountain terrain. Contact us for detailed itinerary." }
    ],
    tips: [
      "Dehradun has pleasant weather year-round but winters can be cold - carry warm clothes if heading to Mussoorie",
      "For Mussoorie trips, start before noon to enjoy the mountain views in clear weather",
      "The Paltan Bazaar area near the station is great for shopping for woolen clothes and local items",
      "If heading to Rishikesh or Haridwar, the road goes through beautiful Rajaji National Park area"
    ]
  },

  "amritsar": {
    name: "Amritsar Junction Railway Station",
    city: "Amritsar",
    stationCode: "ASR",
    description: "Amritsar Junction is the main railway station of the holy city of Amritsar, home to the iconic Golden Temple (Sri Harmandir Sahib). The station is one of the most important in North India, handling trains from Delhi, Mumbai, Kolkata, and international connections to the Wagah Border. It serves millions of pilgrims and tourists who visit the Golden Temple annually.",
    platforms: 6,
    majorTrains: ["Shatabdi Express", "Shan-e-Punjab Express", "Golden Temple Mail", "Paschim Express", "Amritsar-Howrah Mail", "Amritsar Superfast"],
    cabWaitingPoint: "Main exit towards Queens Road, near the prepaid taxi booth outside the station building",
    nearbyLandmarks: ["Golden Temple (2 km)", "Jallianwala Bagh (2.5 km)", "Wagah Border (28 km)", "Durgiana Temple (2 km)"],
    destinations: [
      { name: "Golden Temple", distance: "2 km", sedanFare: 150, suvFare: 250, time: "10 min" },
      { name: "Wagah Border", distance: "28 km", sedanFare: 800, suvFare: 1200, time: "45 min" },
      { name: "Jallianwala Bagh", distance: "2.5 km", sedanFare: 150, suvFare: 250, time: "10 min" },
      { name: "Delhi", distance: "450 km", sedanFare: 6500, suvFare: 9500, time: "7-8 hrs" },
      { name: "Chandigarh", distance: "230 km", sedanFare: 3500, suvFare: 5200, time: "4 hrs" },
      { name: "Dharamshala", distance: "200 km", sedanFare: 3500, suvFare: 5000, time: "4-5 hrs" }
    ],
    faqs: [
      { question: "How far is the Golden Temple from Amritsar station?", answer: "The Golden Temple is just 2 km from Amritsar Junction. A taxi costs ₹150 and takes 10 minutes. Many visitors prefer to walk through the vibrant streets of the old city." },
      { question: "Can I visit Wagah Border ceremony from the station?", answer: "Yes! The Wagah Border retreat ceremony happens every evening before sunset. It is 28 km from Amritsar station and our taxi costs ₹800. Leave by 2-3 PM to get good seats for the ceremony." },
      { question: "Is there taxi service to the airport from Amritsar station?", answer: "Yes, Sri Guru Ram Dass Jee International Airport is about 11 km from the station. A sedan taxi costs ₹400 and takes 20-25 minutes." },
      { question: "Can I do a same-day Golden Temple visit from the station?", answer: "Absolutely! Many travelers arrive in the morning, visit the Golden Temple, Jallianwala Bagh, and old city markets, then take an evening train back. Our taxi can wait and cover all these spots." }
    ],
    tips: [
      "Golden Temple is open 24/7 and the early morning experience (4-6 AM) is most spiritual and serene",
      "For Wagah Border ceremony, reach by 3 PM in summer and 2 PM in winter for good seating",
      "Try the famous Amritsari kulcha and lassi near the station area - a culinary must",
      "Head covering is required at the Golden Temple - scarves are available free at the entrance"
    ]
  },

  "jodhpur": {
    name: "Jodhpur Junction Railway Station",
    city: "Jodhpur",
    stationCode: "JU",
    description: "Jodhpur Junction serves the Blue City of Rajasthan, a major tourism destination known for its imposing Mehrangarh Fort, vibrant blue-painted old city, and rich Rajputana heritage. The station connects Jodhpur to Delhi, Mumbai, Jaipur, and other Rajasthani cities. It is the gateway to the Thar Desert and western Rajasthan attractions.",
    platforms: 6,
    majorTrains: ["Mandore Express", "Suryanagari Express", "Jodhpur-Delhi Express", "Ranakpur Express", "Barmer Express", "Jaisalmer Express"],
    cabWaitingPoint: "Main exit on Station Road, near the auto-rickshaw stand and hotel area",
    nearbyLandmarks: ["Mehrangarh Fort (4 km)", "Clock Tower (2 km)", "Umaid Bhawan Palace (5 km)", "Mandore Gardens (8 km)"],
    destinations: [
      { name: "Mehrangarh Fort", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Jaisalmer", distance: "285 km", sedanFare: 4500, suvFare: 6500, time: "5 hrs" },
      { name: "Udaipur", distance: "260 km", sedanFare: 4000, suvFare: 5800, time: "4-5 hrs" },
      { name: "Jaipur", distance: "340 km", sedanFare: 5000, suvFare: 7200, time: "5-6 hrs" },
      { name: "Mount Abu", distance: "270 km", sedanFare: 4200, suvFare: 6000, time: "5 hrs" },
      { name: "Delhi", distance: "600 km", sedanFare: 8500, suvFare: 12000, time: "9-10 hrs" },
      { name: "Osian", distance: "65 km", sedanFare: 1500, suvFare: 2200, time: "1.5 hrs" }
    ],
    faqs: [
      { question: "How much is a taxi from Jodhpur station to Mehrangarh Fort?", answer: "A sedan taxi from Jodhpur Junction to Mehrangarh Fort costs ₹250 and takes about 12 minutes. The fort sits on a 125-meter high hill and offers stunning views of the Blue City below." },
      { question: "Can I book a taxi to Jaisalmer from Jodhpur?", answer: "Yes! Jodhpur to Jaisalmer costs ₹4,500 for a sedan and takes about 5 hours through the Thar Desert landscape. It is the most popular route for tourists exploring Rajasthan." },
      { question: "Is there a desert safari available from Jodhpur?", answer: "While desert safaris are more popular in Jaisalmer, we can arrange visits to Osian (65 km) for desert experiences including camel rides. Taxi to Osian costs ₹1,500." },
      { question: "What is the best way to explore the Blue City from the station?", answer: "We recommend a full-day Jodhpur sightseeing package covering Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Clock Tower market, and the Blue City walking area. Starting fare is ₹1,500 for 8 hours." }
    ],
    tips: [
      "Mehrangarh Fort is best visited in the morning for photography and to avoid afternoon desert heat",
      "The Clock Tower market area is 2 km from station - great for shopping spices, textiles, and handicrafts",
      "For Jaisalmer trips, start early morning to arrive with daylight for exploring the golden fort",
      "Jodhpur has extreme temperatures - carry water and sun protection from March to October"
    ]
  },

  "udaipur": {
    name: "Udaipur City Railway Station",
    city: "Udaipur",
    stationCode: "UDZ",
    description: "Udaipur City Railway Station serves the romantic Lake City of Rajasthan, known as the Venice of the East. Udaipur is famous for its stunning lakes, magnificent palaces, and rich Mewari culture. The station connects this tourism hotspot to Delhi, Mumbai, Jaipur, and Ahmedabad. It is one of the most popular destinations for honeymooners and luxury travelers in India.",
    platforms: 4,
    majorTrains: ["Chetak Express", "Mewar Express", "Udaipur-Delhi Superfast", "Ahmedabad Express", "Ananya Express", "Udaipur-Jaipur Express"],
    cabWaitingPoint: "Main exit on Station Road (Udaipur side), near the auto stand and parking area",
    nearbyLandmarks: ["City Palace (4 km)", "Lake Pichola (4.5 km)", "Fateh Sagar Lake (5 km)", "Jagdish Temple (4 km)"],
    destinations: [
      { name: "City Palace", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Lake Pichola", distance: "4.5 km", sedanFare: 300, suvFare: 450, time: "15 min" },
      { name: "Chittorgarh", distance: "115 km", sedanFare: 2200, suvFare: 3200, time: "2 hrs" },
      { name: "Mount Abu", distance: "165 km", sedanFare: 2800, suvFare: 4200, time: "3 hrs" },
      { name: "Jodhpur", distance: "260 km", sedanFare: 4000, suvFare: 5800, time: "4-5 hrs" },
      { name: "Jaipur", distance: "395 km", sedanFare: 5500, suvFare: 8000, time: "6-7 hrs" },
      { name: "Ahmedabad", distance: "260 km", sedanFare: 4000, suvFare: 5800, time: "4-5 hrs" },
      { name: "Kumbhalgarh", distance: "85 km", sedanFare: 1800, suvFare: 2700, time: "2 hrs" }
    ],
    faqs: [
      { question: "How far is City Palace from Udaipur station?", answer: "City Palace is about 4 km from Udaipur City station. A sedan taxi costs ₹250 and takes 12 minutes. The palace complex overlooks Lake Pichola and is Udaipur top attraction." },
      { question: "Can I book a taxi for Udaipur sightseeing from the station?", answer: "Yes! We offer full-day Udaipur sightseeing packages starting from ₹1,500. Covers City Palace, Lake Pichola boat ride, Jagdish Temple, Fateh Sagar, Saheliyon ki Bari, and Monsoon Palace." },
      { question: "Is there a taxi to Mount Abu from Udaipur?", answer: "Yes, Udaipur to Mount Abu costs ₹2,800 for a sedan and takes about 3 hours. Mount Abu is the only hill station in Rajasthan and makes a great day trip or overnight excursion from Udaipur." },
      { question: "Can I visit Kumbhalgarh from Udaipur?", answer: "Yes! Kumbhalgarh Fort (with its 36 km long wall, second only to the Great Wall of China) is 85 km from Udaipur. A taxi costs ₹1,800 and takes 2 hours. Often combined with Ranakpur Jain temples." }
    ],
    tips: [
      "Udaipur is best enjoyed slowly - consider a 2-3 day stay to soak in the lake city atmosphere",
      "Evening boat ride on Lake Pichola with the City Palace lit up is magical - book in advance",
      "For the best sunset views, visit Monsoon Palace (Sajjangarh) - our driver knows the perfect timing",
      "The station area has less tourist infrastructure - pre-book your taxi for a smooth arrival"
    ]
  },

  "ayodhya": {
    name: "Ayodhya Junction Railway Station",
    city: "Ayodhya",
    stationCode: "AY",
    description: "Ayodhya Junction serves the ancient holy city of Ayodhya, the birthplace of Lord Ram. With the grand Ram Mandir now open, Ayodhya has become one of the most visited pilgrimage destinations in India. The station has been significantly upgraded to handle the massive influx of devotees. Ayodhya is located on the banks of the sacred Saryu River.",
    platforms: 5,
    majorTrains: ["Ayodhya Express", "Faizabad Express", "Lucknow-Ayodhya Intercity", "Saket Express", "Gorakhdham Express", "Varanasi-Ayodhya Express"],
    cabWaitingPoint: "Main exit on Civil Lines Road, near the new taxi stand built for Ram Mandir visitors",
    nearbyLandmarks: ["Ram Mandir (3 km)", "Hanuman Garhi (2.5 km)", "Saryu Ghat (2 km)", "Kanak Bhawan (3 km)"],
    destinations: [
      { name: "Ram Mandir", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Hanuman Garhi", distance: "2.5 km", sedanFare: 150, suvFare: 300, time: "8 min" },
      { name: "Lucknow", distance: "135 km", sedanFare: 2300, suvFare: 3500, time: "3 hrs" },
      { name: "Varanasi", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "4 hrs" },
      { name: "Prayagraj", distance: "170 km", sedanFare: 2800, suvFare: 4200, time: "3.5 hrs" },
      { name: "Gorakhpur", distance: "130 km", sedanFare: 2200, suvFare: 3300, time: "3 hrs" }
    ],
    faqs: [
      { question: "How do I get from Ayodhya station to Ram Mandir?", answer: "Ram Mandir is about 3 km from Ayodhya Junction. A sedan taxi costs ₹200 and takes 10 minutes. During peak pilgrimage seasons, roads may be crowded, so allow extra time." },
      { question: "Is Ayodhya station the same as Faizabad station?", answer: "Ayodhya Junction (AY) and Ayodhya Cantt are the stations in Ayodhya. The nearby Faizabad Junction is in the twin city and some trains stop there. Check your ticket and we provide service at all three stations." },
      { question: "Can I do a same-day Ayodhya visit from Lucknow?", answer: "Yes! Lucknow to Ayodhya is 135 km (3 hours). Many devotees take a morning taxi, visit Ram Mandir, Hanuman Garhi, Saryu Ghat, and return by evening. Round trip in a sedan costs approximately ₹4,000." },
      { question: "What are the Ram Mandir darshan timings?", answer: "Ram Mandir is open for darshan from early morning to late evening. Timings can vary. We recommend arriving early (by 7-8 AM) to avoid long queues, especially on weekends and festivals." },
      { question: "Can I combine Ayodhya with Varanasi trip?", answer: "Absolutely! Ayodhya to Varanasi is 200 km (4 hours). Many pilgrims combine both holy cities. We offer multi-day packages covering Ayodhya, Varanasi, and Prayagraj - the spiritual triangle of UP." }
    ],
    tips: [
      "Visit Ram Mandir early morning for shorter queues and a more peaceful darshan experience",
      "Ayodhya is a vegetarian city - all restaurants serve only vegetarian food",
      "The evening aarti at Saryu Ghat is beautiful and peaceful - do not miss it",
      "During major festivals like Ram Navami, book your taxi well in advance as the city gets extremely crowded"
    ]
  },

  "mathura": {
    name: "Mathura Junction Railway Station",
    city: "Mathura",
    stationCode: "MTJ",
    description: "Mathura Junction is a major railway junction in Uttar Pradesh, serving the holy city of Mathura - the birthplace of Lord Krishna. It is one of the busiest junctions in North India with trains from Delhi, Mumbai, Chennai, and all directions passing through. Mathura is the heart of the Braj region and gateway to Vrindavan, the land of Krishna leelas.",
    platforms: 10,
    majorTrains: ["Taj Express", "Golden Temple Mail", "Paschim Express", "Kerala Express", "Rajdhani Express", "Mathura-Delhi MEMU"],
    cabWaitingPoint: "Main exit on Junction Road, near the auto stand and Mathura city bus stop",
    nearbyLandmarks: ["Krishna Janmabhoomi (3 km)", "Dwarkadhish Temple (3.5 km)", "Vrindavan (12 km)", "Govardhan (22 km)"],
    destinations: [
      { name: "Krishna Janmabhoomi", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Vrindavan", distance: "12 km", sedanFare: 500, suvFare: 800, time: "25 min" },
      { name: "Govardhan", distance: "22 km", sedanFare: 700, suvFare: 1100, time: "40 min" },
      { name: "Agra", distance: "58 km", sedanFare: 1500, suvFare: 2200, time: "1 hr 15 min" },
      { name: "Delhi", distance: "180 km", sedanFare: 3000, suvFare: 4500, time: "3 hrs" },
      { name: "Bharatpur", distance: "40 km", sedanFare: 1000, suvFare: 1500, time: "45 min" },
      { name: "Barsana", distance: "50 km", sedanFare: 1300, suvFare: 2000, time: "1 hr" }
    ],
    faqs: [
      { question: "How far is Vrindavan from Mathura station?", answer: "Vrindavan is 12 km from Mathura Junction. A sedan taxi costs ₹500 and takes 25 minutes. Vrindavan is the land of Krishna leelas with hundreds of temples including ISKCON, Banke Bihari, and Prem Mandir." },
      { question: "Can I visit Mathura and Vrindavan in one day from the station?", answer: "Yes! We offer a full-day Mathura-Vrindavan darshan package covering Krishna Janmabhoomi, Dwarkadhish Temple, ISKCON Vrindavan, Banke Bihari Temple, Prem Mandir, and Govardhan. Starting from ₹1,500 for 8 hours." },
      { question: "Is Mathura station a junction - do I need to change trains?", answer: "Mathura is a major junction where Delhi-Mumbai and Delhi-Chennai lines cross. You may need to change trains here. Our taxi service is available for transit passengers who need to wait or switch stations." },
      { question: "Can I go to Agra from Mathura station?", answer: "Absolutely! Mathura to Agra is just 58 km and takes about 1 hour 15 minutes. A sedan costs ₹1,500. Many visitors combine Mathura-Vrindavan with Agra-Taj Mahal for a 2-day trip." }
    ],
    tips: [
      "Mathura is a vegetarian city - all restaurants serve only vegetarian food",
      "During Holi, Janmashtami, and other festivals, roads get extremely congested - plan accordingly",
      "Vrindavan Prem Mandir light show in the evening is spectacular - visit around 7 PM",
      "For Braj Parikrama (84 Kos), we offer multi-day taxi packages covering all major temples"
    ]
  },

  "rishikesh": {
    name: "Rishikesh Railway Station",
    city: "Rishikesh",
    stationCode: "RKSH",
    description: "Rishikesh Railway Station serves the Yoga Capital of the World, located at the foothills of the Himalayas on the banks of the sacred Ganges. While a smaller station with limited direct trains, it is the gateway for adventure seekers (river rafting, bungee jumping), yoga practitioners, and pilgrims heading to the Char Dham destinations. Most travelers arrive via Haridwar.",
    platforms: 2,
    majorTrains: ["Rishikesh-Delhi Express", "Jan Shatabdi (limited stops)", "Yoga Express", "DEMU Services", "Haridwar-Rishikesh Shuttle", "Special Pilgrimage Trains"],
    cabWaitingPoint: "Outside the station on Dehradun Road, near the small parking area",
    nearbyLandmarks: ["Laxman Jhula (5 km)", "Ram Jhula (3 km)", "Triveni Ghat (2 km)", "Beatles Ashram (4 km)"],
    destinations: [
      { name: "Laxman Jhula", distance: "5 km", sedanFare: 300, suvFare: 500, time: "15 min" },
      { name: "Ram Jhula", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Haridwar", distance: "25 km", sedanFare: 600, suvFare: 1000, time: "40 min" },
      { name: "Dehradun", distance: "45 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Mussoorie", distance: "75 km", sedanFare: 1800, suvFare: 2700, time: "2.5 hrs" },
      { name: "Delhi", distance: "240 km", sedanFare: 3800, suvFare: 5500, time: "5-6 hrs" },
      { name: "Badrinath", distance: "300 km", sedanFare: 5500, suvFare: 8000, time: "10 hrs" }
    ],
    faqs: [
      { question: "How do I get from Rishikesh station to Laxman Jhula?", answer: "Laxman Jhula is 5 km from Rishikesh station. A sedan taxi costs ₹300 and takes 15 minutes. This is the most popular tourist area with cafes, ashrams, and adventure activities." },
      { question: "Is Rishikesh station better than Haridwar for reaching Rishikesh?", answer: "Rishikesh station has fewer direct trains. Most travelers arrive at Haridwar (25 km away) which has many more train options, then take a taxi to Rishikesh. We provide service from both stations." },
      { question: "Can I book river rafting pickup from the station?", answer: "While we do not operate rafting, we can drive you to the rafting starting points at Shivpuri (16 km) or Marine Drive (25 km). The rafting operators provide their own transport back to Rishikesh." },
      { question: "Is Rishikesh the starting point for Char Dham?", answer: "Haridwar and Rishikesh are both used as starting points for Char Dham Yatra. From Rishikesh, you head north to Devprayag, then to Badrinath, Kedarnath, Gangotri, and Yamunotri. We offer complete packages." }
    ],
    tips: [
      "Most trains stop at Haridwar, not Rishikesh - check your ticket and we cover both stations",
      "Rishikesh is a vegetarian and dry city - no meat or alcohol is available",
      "For adventure activities, the September-November season is best for rafting and camping",
      "Evening Ganga Aarti at Triveni Ghat and Parmarth Niketan are beautiful - attend both if time permits"
    ]
  },

  "kathgodam": {
    name: "Kathgodam Railway Station",
    city: "Kathgodam",
    stationCode: "KGM",
    description: "Kathgodam is the nearest railway station to the popular hill stations of Nainital, Bhimtal, and the Kumaon region of Uttarakhand. It is the terminus station where the plains meet the mountains, serving as the gateway to the Lake District of India. The station handles heavy tourist traffic, especially during summer months and holidays.",
    platforms: 3,
    majorTrains: ["Ranikhet Express", "Kathgodam Express", "Sampark Kranti Express", "Uttar Sampark Kranti", "Kathgodam-Delhi AC Express", "Naini Express"],
    cabWaitingPoint: "Main station exit on Nainital Road, near the taxi union stand and parking lot",
    nearbyLandmarks: ["Nainital (35 km)", "Bhimtal (22 km)", "Haldwani Town (3 km)", "Naukuchiatal (28 km)"],
    destinations: [
      { name: "Nainital", distance: "35 km", sedanFare: 1000, suvFare: 1500, time: "1.5 hrs" },
      { name: "Bhimtal", distance: "22 km", sedanFare: 700, suvFare: 1100, time: "45 min" },
      { name: "Naukuchiatal", distance: "28 km", sedanFare: 800, suvFare: 1200, time: "1 hr" },
      { name: "Mukteshwar", distance: "55 km", sedanFare: 1500, suvFare: 2200, time: "2 hrs" },
      { name: "Ranikhet", distance: "85 km", sedanFare: 2000, suvFare: 3000, time: "3 hrs" },
      { name: "Almora", distance: "90 km", sedanFare: 2200, suvFare: 3200, time: "3 hrs" },
      { name: "Jim Corbett Park", distance: "65 km", sedanFare: 1500, suvFare: 2200, time: "2 hrs" }
    ],
    faqs: [
      { question: "How far is Nainital from Kathgodam station?", answer: "Nainital is 35 km from Kathgodam station. A sedan taxi costs ₹1,000 and takes about 1.5 hours uphill through scenic mountain roads. This is the only way to reach Nainital as there is no railway to the lake town." },
      { question: "Is Kathgodam the nearest station to Nainital?", answer: "Yes, Kathgodam is the closest railway terminus to Nainital, Bhimtal, and the entire Kumaon lake district. All trains from Delhi and other cities terminate here." },
      { question: "Can I get a taxi at night at Kathgodam station?", answer: "Yes, Triveni Cabs™ operates 24/7 at Kathgodam. Many trains from Delhi arrive late at night. Pre-booking is strongly recommended for night arrivals as public transport is very limited." },
      { question: "Is it safe to drive to Nainital at night?", answer: "The Kathgodam-Nainital road is a well-maintained hill road but has sharp curves. Night driving is possible with experienced drivers, which all our drivers are. We use headlights and drive cautiously on the mountain roads." },
      { question: "Can I visit Jim Corbett Park from Kathgodam?", answer: "Yes! Jim Corbett National Park is about 65 km from Kathgodam. A taxi costs ₹1,500. However, you need permits for the park which should be booked separately in advance." }
    ],
    tips: [
      "Book your Kathgodam taxi in advance, especially during summer (May-June) and festive seasons when demand is very high",
      "The mountain road to Nainital has many curves - if prone to motion sickness, carry medication",
      "Haldwani town (3 km) has all amenities if you need anything before heading to the hills",
      "For the best Nainital experience, travel during weekdays to avoid weekend tourist crowds"
    ]
  },

  "kalka": {
    name: "Kalka Railway Station",
    city: "Kalka",
    stationCode: "KLK",
    description: "Kalka Railway Station is famous as the starting point of the UNESCO World Heritage Kalka-Shimla toy train. Located at the foothills of the Himalayas in Haryana, Kalka is where the plains railway meets the mountain railway. The station handles both broad gauge trains from Delhi and the narrow gauge heritage toy train to Shimla, making it a unique dual-gauge station.",
    platforms: 5,
    majorTrains: ["Himalayan Queen", "Kalka Shatabdi", "Kalka Mail", "Chandigarh-Kalka EMU", "Howrah-Kalka Mail", "Kalka-Shimla Toy Train (Heritage)"],
    cabWaitingPoint: "Main exit on Kalka-Shimla Road, near the toy train booking office and parking area",
    nearbyLandmarks: ["Pinjore Gardens (5 km)", "Kalka Devi Temple (1 km)", "Chandigarh (30 km)", "Shimla (90 km)"],
    destinations: [
      { name: "Shimla", distance: "90 km", sedanFare: 2200, suvFare: 3500, time: "3-4 hrs" },
      { name: "Chandigarh", distance: "30 km", sedanFare: 700, suvFare: 1100, time: "40 min" },
      { name: "Panchkula", distance: "25 km", sedanFare: 600, suvFare: 1000, time: "35 min" },
      { name: "Kasauli", distance: "35 km", sedanFare: 1000, suvFare: 1500, time: "1 hr" },
      { name: "Solan", distance: "45 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Delhi", distance: "280 km", sedanFare: 4200, suvFare: 6000, time: "5 hrs" }
    ],
    faqs: [
      { question: "Should I take the toy train or taxi from Kalka to Shimla?", answer: "The Kalka-Shimla toy train is a UNESCO Heritage experience (5-7 hours) but very slow. A taxi takes just 3-4 hours and costs ₹2,200 for a sedan. For time-saving, take a taxi. For the experience, try the toy train one way." },
      { question: "Why do people come to Kalka station?", answer: "Kalka is a transfer point. Travelers take fast trains from Delhi to Kalka, then either switch to the toy train or take a taxi to Shimla. It is the gateway where plains meet mountains." },
      { question: "How far is Kalka from Chandigarh?", answer: "Kalka is 30 km from Chandigarh, about 40 minutes by taxi (₹700 sedan). Some travelers prefer to come to Chandigarh by Shatabdi Express and then take a taxi directly to Shimla." },
      { question: "Is the Kalka-Shimla road safe for driving?", answer: "Yes, the Kalka-Shimla highway (NH-5) is well-maintained and our experienced drivers handle the mountain roads daily. The road offers beautiful views of the Himalayan foothills." }
    ],
    tips: [
      "If taking the toy train, book tickets well in advance - the heritage coaches fill up fast",
      "For a balanced experience, take the toy train to Shimla and a taxi back (or vice versa)",
      "Pinjore Gardens (5 km) is worth a quick stop if you have time before heading to Shimla",
      "The road to Shimla has many scenic viewpoints - tell your driver to stop for photographs"
    ]
  },

  "prayagraj": {
    name: "Prayagraj Junction Railway Station",
    city: "Prayagraj",
    stationCode: "PRYJ",
    description: "Prayagraj Junction (formerly Allahabad Junction) serves the holy city at the confluence of three sacred rivers - Ganga, Yamuna, and the mythical Saraswati. Known as Triveni Sangam, Prayagraj is one of the most important pilgrimage cities in Hinduism and hosts the Kumbh Mela, the largest gathering of humans on earth. The station is a major junction in North India.",
    platforms: 10,
    majorTrains: ["Prayagraj Express", "Duronto Express", "Rajdhani Express", "Sangam Express", "Triveni Express", "Chambal Express"],
    cabWaitingPoint: "Main exit on MG Marg (Civil Lines side), near the prepaid taxi booth and auto stand",
    nearbyLandmarks: ["Triveni Sangam (7 km)", "Anand Bhawan (3 km)", "Allahabad Fort (6 km)", "Chandrashekhar Azad Park (2 km)"],
    destinations: [
      { name: "Triveni Sangam", distance: "7 km", sedanFare: 400, suvFare: 600, time: "20 min" },
      { name: "Anand Bhawan", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Varanasi", distance: "125 km", sedanFare: 2200, suvFare: 3200, time: "2.5 hrs" },
      { name: "Ayodhya", distance: "170 km", sedanFare: 2800, suvFare: 4200, time: "3.5 hrs" },
      { name: "Lucknow", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "4 hrs" },
      { name: "Chitrakoot", distance: "130 km", sedanFare: 2300, suvFare: 3500, time: "3 hrs" }
    ],
    faqs: [
      { question: "How do I reach Triveni Sangam from Prayagraj station?", answer: "Triveni Sangam is 7 km from Prayagraj Junction. A sedan taxi costs ₹400 and takes 20 minutes. At the Sangam, you can take a boat ride to the actual confluence point where the three rivers meet." },
      { question: "Is Prayagraj the same as Allahabad?", answer: "Yes, Allahabad was officially renamed to Prayagraj in 2018. The railway station code changed from ALD to PRYJ. It is the same city with the same Triveni Sangam and historical significance." },
      { question: "Can I visit both Prayagraj and Varanasi in one trip?", answer: "Absolutely! Prayagraj to Varanasi is 125 km (2.5 hours). Many pilgrims visit both cities. We offer combined packages covering Triveni Sangam in Prayagraj and the Ghats of Varanasi." },
      { question: "When is the Kumbh Mela in Prayagraj?", answer: "The Maha Kumbh Mela happens every 12 years, and Ardh Kumbh every 6 years. During Kumbh, the city sees millions of visitors. Book your taxi well in advance during this period as demand is extremely high." }
    ],
    tips: [
      "Take an early morning boat ride at Triveni Sangam for the most spiritual and peaceful experience",
      "Anand Bhawan (Nehru family home) is a must-visit for history enthusiasts, just 3 km from station",
      "During Magh Mela (January-February), roads near Sangam get very crowded - allow extra travel time",
      "The city has excellent street food - try the famous Prayagraj ki chaat near Civil Lines"
    ]
  },

  "ajmer": {
    name: "Ajmer Junction Railway Station",
    city: "Ajmer",
    stationCode: "AII",
    description: "Ajmer Junction serves the sacred city of Ajmer, home to the world-famous Ajmer Sharif Dargah of Sufi saint Khwaja Moinuddin Chishti. Visited by people of all faiths, Ajmer attracts millions of pilgrims annually. The station also serves as the gateway to Pushkar, the holy town with the only Brahma Temple in the world, located just 14 km away.",
    platforms: 5,
    majorTrains: ["Ajmer Shatabdi", "Ajmer-Delhi Superfast", "Aravali Express", "Ajmer-Ahmedabad Express", "Pushkar Express", "Ajmer-Jaipur Intercity"],
    cabWaitingPoint: "Main exit on Station Road, near the auto stand and Dargah Bazaar direction",
    nearbyLandmarks: ["Ajmer Sharif Dargah (2 km)", "Ana Sagar Lake (3 km)", "Pushkar (14 km)", "Taragarh Fort (5 km)"],
    destinations: [
      { name: "Ajmer Sharif Dargah", distance: "2 km", sedanFare: 150, suvFare: 250, time: "8 min" },
      { name: "Pushkar", distance: "14 km", sedanFare: 500, suvFare: 800, time: "25 min" },
      { name: "Jaipur", distance: "135 km", sedanFare: 2300, suvFare: 3300, time: "2 hrs" },
      { name: "Udaipur", distance: "260 km", sedanFare: 4000, suvFare: 5800, time: "5 hrs" },
      { name: "Jodhpur", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "3.5 hrs" },
      { name: "Delhi", distance: "400 km", sedanFare: 5800, suvFare: 8500, time: "6-7 hrs" }
    ],
    faqs: [
      { question: "How far is Ajmer Sharif Dargah from the station?", answer: "Ajmer Sharif Dargah is just 2 km from Ajmer Junction. A taxi costs ₹150 and takes 8 minutes. The road goes through the famous Dargah Bazaar where you can buy offerings (chaddar, flowers)." },
      { question: "Can I visit Pushkar from Ajmer station?", answer: "Yes! Pushkar is only 14 km from Ajmer (25 minutes). A sedan taxi costs ₹500. Pushkar has the only Brahma Temple in the world and the sacred Pushkar Lake. Many visitors combine Ajmer Dargah with Pushkar in a day trip." },
      { question: "Is Ajmer only for Muslim pilgrims?", answer: "No, Ajmer Sharif Dargah is visited by people of all faiths. It symbolizes communal harmony. The city also has Hindu temples, Jain temples, and the nearby Pushkar is a major Hindu pilgrimage site." },
      { question: "What is the best time to visit Ajmer?", answer: "October to March is ideal. The annual Urs festival (Dargah anniversary) draws the largest crowds - dates vary each year based on the Islamic calendar. Book early during Urs." }
    ],
    tips: [
      "Ajmer Dargah area has narrow lanes - the taxi will drop you at Dargah Bazaar entrance, then walk 5 minutes",
      "Remove shoes before entering the Dargah complex - shoe keeping services available outside",
      "Pushkar is a holy vegetarian town - no meat or alcohol is sold",
      "The Pushkar Camel Fair (November) is a unique cultural experience - plan your visit accordingly"
    ]
  },

  "jammu": {
    name: "Jammu Tawi Railway Station",
    city: "Jammu",
    stationCode: "JAT",
    description: "Jammu Tawi Railway Station is the main railway station for Jammu city and serves as the gateway to the Kashmir Valley and the holy Vaishno Devi shrine. It is the northernmost major railway station on the Indian broad-gauge network. The station handles millions of pilgrims heading to Vaishno Devi at Katra and tourists traveling to Srinagar and other Kashmir destinations.",
    platforms: 6,
    majorTrains: ["Rajdhani Express", "Jammu Mail", "Shri Shakti Express", "Andaman Express", "Jammu Tawi Express", "Vande Bharat Express"],
    cabWaitingPoint: "Main exit on Railway Station Road, near the taxi union stand and Vaishno Devi pilgrims rest area",
    nearbyLandmarks: ["Raghunath Temple (3 km)", "Bahu Fort (5 km)", "Vaishno Devi (Katra) (50 km)", "Amar Mahal Museum (4 km)"],
    destinations: [
      { name: "Katra (Vaishno Devi)", distance: "50 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Patnitop", distance: "110 km", sedanFare: 2500, suvFare: 3800, time: "3 hrs" },
      { name: "Srinagar", distance: "270 km", sedanFare: 5000, suvFare: 7500, time: "7-8 hrs" },
      { name: "Raghunath Temple", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Amritsar", distance: "220 km", sedanFare: 3500, suvFare: 5200, time: "4 hrs" },
      { name: "Delhi", distance: "580 km", sedanFare: 8000, suvFare: 11500, time: "9-10 hrs" }
    ],
    faqs: [
      { question: "How do I get from Jammu station to Vaishno Devi?", answer: "Vaishno Devi base at Katra is 50 km from Jammu Tawi station. A sedan taxi costs ₹1,200 and takes 1.5 hours. The actual trek to the shrine starts from Katra. Pre-booking is recommended, especially during festival seasons." },
      { question: "Can I go to Srinagar from Jammu station?", answer: "Yes, Srinagar is 270 km from Jammu (7-8 hours). The route goes through the scenic Jammu-Srinagar Highway via Banihal Tunnel. A sedan costs ₹5,000. Check highway status before travel as it may be closed due to weather." },
      { question: "Is there train service to Srinagar?", answer: "As of now, the railway line reaches up to Banihal/Katra from Jammu. The Jammu-Srinagar railway is under construction. For Srinagar, a taxi from Jammu Tawi station is the best option." },
      { question: "What is the best time to visit Vaishno Devi from Jammu?", answer: "Vaishno Devi is open year-round. March to October has pleasant weather. Navratri festivals (March-April and September-October) see the highest crowds. Winters can be cold but less crowded." }
    ],
    tips: [
      "For Vaishno Devi, register for your yatra permit at the Katra check post - carry ID proof",
      "Jammu-Srinagar Highway may be closed due to landslides or weather - check status before booking",
      "Summer months are extremely hot in Jammu (up to 45 degrees C) - carry water and stay hydrated",
      "Many pilgrims combine Vaishno Devi with a trip to Amritsar Golden Temple (220 km)"
    ]
  },

  "pathankot": {
    name: "Pathankot Junction Railway Station",
    city: "Pathankot",
    stationCode: "PTK",
    description: "Pathankot Junction is a strategic railway station in Punjab, serving as the gateway to Himachal Pradesh hill stations including Dharamshala (Dalai Lama residence), Dalhousie, Chamba, and the Kangra Valley. The station also connects to Jammu and the Kashmir region. It is a busy junction where the plains meet the mountains of the western Himalayas.",
    platforms: 5,
    majorTrains: ["Jammu Mail", "Pathankot Express", "Kangra Valley Heritage Train", "Chakki Bank Shuttle", "Delhi-Pathankot Express", "Pathankot-Jogindernagar Express"],
    cabWaitingPoint: "Main exit on Railway Road, near the auto stand and bus stop for Dharamshala buses",
    nearbyLandmarks: ["Nurpur Fort (25 km)", "Ranjit Sagar Dam (30 km)", "Dharamshala (90 km)", "Dalhousie (80 km)"],
    destinations: [
      { name: "Dharamshala", distance: "90 km", sedanFare: 2000, suvFare: 3000, time: "2.5 hrs" },
      { name: "McLeodganj", distance: "95 km", sedanFare: 2200, suvFare: 3200, time: "3 hrs" },
      { name: "Dalhousie", distance: "80 km", sedanFare: 1800, suvFare: 2800, time: "2.5 hrs" },
      { name: "Chamba", distance: "120 km", sedanFare: 2500, suvFare: 3800, time: "3.5 hrs" },
      { name: "Amritsar", distance: "105 km", sedanFare: 2000, suvFare: 3000, time: "2 hrs" },
      { name: "Jammu", distance: "100 km", sedanFare: 1800, suvFare: 2800, time: "2 hrs" }
    ],
    faqs: [
      { question: "How far is Dharamshala from Pathankot station?", answer: "Dharamshala is 90 km from Pathankot Junction, taking about 2.5 hours by taxi. A sedan costs ₹2,000. McLeodganj (Dalai Lama residence) is 5 km further up the hill from Dharamshala." },
      { question: "Is Pathankot the nearest station to Dharamshala?", answer: "Pathankot is the main broad-gauge station for Dharamshala. There is also a narrow-gauge Kangra Valley railway, but it is very slow. A taxi from Pathankot is the fastest and most comfortable option." },
      { question: "Can I go to Dalhousie from Pathankot?", answer: "Yes! Dalhousie is 80 km from Pathankot (2.5 hours). A sedan costs ₹1,800. Dalhousie is a charming colonial hill station with beautiful views of the Dhauladhar range." },
      { question: "Is there a heritage train from Pathankot?", answer: "Yes, the Kangra Valley Heritage Railway runs from Pathankot to Jogindernagar through 163 km of scenic mountain terrain. But for practical travel to Dharamshala or Dalhousie, a taxi is much faster." }
    ],
    tips: [
      "Pathankot has two stations - Pathankot Junction (PTK) and Pathankot Cantt (PKTC). Check your ticket carefully",
      "For Dharamshala, start early to enjoy the mountain drive and arrive with daylight",
      "The Kangra Valley Heritage train ride is a tourist experience worth doing at least one way",
      "Pathankot can be very hot in summer (May-June) while Dharamshala and Dalhousie are pleasant"
    ]
  },

  "gwalior": {
    name: "Gwalior Junction Railway Station",
    city: "Gwalior",
    stationCode: "GWL",
    description: "Gwalior Junction serves the historic city of Gwalior in Madhya Pradesh, known for its magnificent hilltop Gwalior Fort, one of the largest forts in India. The city is also the birthplace of legendary singer Tansen and has a rich musical heritage. The station is a major junction on the Delhi-Mumbai and Delhi-Chennai rail corridors, connecting Central India to North India.",
    platforms: 6,
    majorTrains: ["Shatabdi Express", "Gatimaan Express", "Bhopal Express", "Tamil Nadu Express", "Punjab Mail", "Karnataka Express"],
    cabWaitingPoint: "Main exit on MLB Road, near the prepaid auto stand and city bus stop",
    nearbyLandmarks: ["Gwalior Fort (4 km)", "Jai Vilas Palace (3 km)", "Tansen Tomb (5 km)", "Sun Temple (4 km)"],
    destinations: [
      { name: "Gwalior Fort", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Jai Vilas Palace", distance: "3 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Agra", distance: "120 km", sedanFare: 2200, suvFare: 3200, time: "2 hrs" },
      { name: "Orchha", distance: "120 km", sedanFare: 2200, suvFare: 3200, time: "2.5 hrs" },
      { name: "Jhansi", distance: "100 km", sedanFare: 1800, suvFare: 2800, time: "2 hrs" },
      { name: "Delhi", distance: "325 km", sedanFare: 4800, suvFare: 7000, time: "5-6 hrs" }
    ],
    faqs: [
      { question: "How far is Gwalior Fort from the station?", answer: "Gwalior Fort is just 4 km from the station. A sedan taxi costs ₹250 and takes 12 minutes. The fort sits on a hilltop and the drive up through the carved Jain rock sculptures is spectacular." },
      { question: "Can I visit Agra from Gwalior station?", answer: "Yes, Agra is 120 km from Gwalior (2 hours). A sedan costs ₹2,200. Many travelers combine Gwalior Fort visit with Agra-Taj Mahal for a 2-day trip." },
      { question: "Is Gwalior worth visiting?", answer: "Absolutely! Gwalior Fort is one of India best-kept secrets - a massive 3 km long hilltop fort with stunning architecture. Combined with Jai Vilas Palace (with the world largest chandelier) and Tansen cultural heritage, it is a fantastic destination." },
      { question: "Can I visit Orchha from Gwalior?", answer: "Yes! Orchha is 120 km from Gwalior (2.5 hours). A sedan costs ₹2,200. Orchha is a hidden gem with stunning medieval temples and palaces along the Betwa River." }
    ],
    tips: [
      "Gwalior Fort is best visited in the morning - the sound and light show in the evening is also worth attending",
      "Jai Vilas Palace museum has the world largest pair of chandeliers - a must-see",
      "The Tansen Music Festival (December) is a major cultural event if you visit during that time",
      "Gwalior summers are extremely hot (45+ degrees C) - plan visits for October to March"
    ]
  },

  "ambala": {
    name: "Ambala Cantt Junction Railway Station",
    city: "Ambala",
    stationCode: "UMB",
    description: "Ambala Cantt Junction is one of the busiest railway junctions in North India, located at the crossroads of routes from Delhi to Chandigarh, Shimla, Amritsar, and Jammu. The station serves as a critical transit point where trains split to go north to the hills or northwest to Punjab. It is in Haryana and serves both Ambala city and the cantonment area.",
    platforms: 7,
    majorTrains: ["Shatabdi Express", "Kalka Mail", "Himalayan Queen", "Shan-e-Punjab", "Jan Shatabdi", "Paschim Express"],
    cabWaitingPoint: "Main exit on Ambala-Chandigarh Road, near the taxi and auto stand outside Gate 1",
    nearbyLandmarks: ["Chandigarh (50 km)", "Kurukshetra (40 km)", "Shimla (160 km)", "Pinjore Gardens (35 km)"],
    destinations: [
      { name: "Chandigarh", distance: "50 km", sedanFare: 1200, suvFare: 1800, time: "1 hr" },
      { name: "Shimla", distance: "160 km", sedanFare: 3000, suvFare: 4500, time: "4-5 hrs" },
      { name: "Kurukshetra", distance: "40 km", sedanFare: 1000, suvFare: 1500, time: "45 min" },
      { name: "Delhi", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "3.5 hrs" },
      { name: "Amritsar", distance: "280 km", sedanFare: 4200, suvFare: 6000, time: "4.5 hrs" },
      { name: "Kasauli", distance: "70 km", sedanFare: 1500, suvFare: 2300, time: "2 hrs" }
    ],
    faqs: [
      { question: "Why is Ambala Cantt such an important junction?", answer: "Ambala Cantt is where the Delhi-Amritsar and Delhi-Shimla rail routes split. Almost every train going to Punjab, Himachal, or Jammu passes through Ambala. It is a major transit point in North India." },
      { question: "Can I get a taxi to Shimla from Ambala?", answer: "Yes, Shimla is 160 km from Ambala (4-5 hours). A sedan costs ₹3,000. This is a good option if you could not get a ticket to Kalka and want to reach Shimla by road." },
      { question: "How far is Chandigarh from Ambala station?", answer: "Chandigarh is 50 km from Ambala Cantt station. A sedan taxi costs ₹1,200 and takes about 1 hour. Many travelers who cannot get Chandigarh train tickets travel to Ambala and take a taxi." },
      { question: "Is Ambala only a transit point or worth visiting?", answer: "While primarily a transit junction, Ambala has a military heritage and the nearby Kurukshetra (40 km) - the site of the Mahabharata war - is a significant pilgrimage and historical destination." }
    ],
    tips: [
      "Many trains stop briefly at Ambala - if changing trains, factor in waiting time for your connecting train",
      "Ambala is known for its scientific instruments market if you have time between connections",
      "For Shimla trips, starting from Ambala by road saves the hassle of changing to the toy train at Kalka",
      "Keep warm clothes handy if heading to hill stations - temperature drops significantly in the mountains"
    ]
  },

  "kanpur": {
    name: "Kanpur Central Railway Station",
    city: "Kanpur",
    stationCode: "CNB",
    description: "Kanpur Central is one of the busiest railway stations in India, serving Kanpur - the industrial capital of Uttar Pradesh and one of the largest cities in North India. The station is a major junction on the Delhi-Howrah rail route and handles over 300 trains daily. Kanpur is known for its leather industry, IIT Kanpur, and the historic Bithoor pilgrimage site.",
    platforms: 10,
    majorTrains: ["Rajdhani Express", "Shatabdi Express", "Poorva Express", "Kalka Mail", "Lucknow Mail", "Kanpur-Delhi Intercity"],
    cabWaitingPoint: "Main exit on GT Road side (Platform 1 exit), near the prepaid auto stand",
    nearbyLandmarks: ["Kanpur Zoo (5 km)", "Phool Bagh (3 km)", "JK Temple (6 km)", "Bithoor (25 km)"],
    destinations: [
      { name: "Lucknow", distance: "80 km", sedanFare: 1500, suvFare: 2300, time: "1.5 hrs" },
      { name: "Agra", distance: "290 km", sedanFare: 4500, suvFare: 6500, time: "5 hrs" },
      { name: "Delhi", distance: "440 km", sedanFare: 6500, suvFare: 9500, time: "7 hrs" },
      { name: "Bithoor", distance: "25 km", sedanFare: 700, suvFare: 1100, time: "40 min" },
      { name: "Varanasi", distance: "330 km", sedanFare: 5000, suvFare: 7200, time: "5.5 hrs" },
      { name: "Prayagraj", distance: "200 km", sedanFare: 3200, suvFare: 4800, time: "3.5 hrs" }
    ],
    faqs: [
      { question: "How busy is Kanpur Central station?", answer: "Kanpur Central is one of the top 10 busiest stations in India, handling over 300 trains and 500,000+ passengers daily. Pre-booking your taxi is essential to avoid the chaos outside the station." },
      { question: "Can I get a taxi from Kanpur to Lucknow?", answer: "Yes! Lucknow is just 80 km from Kanpur (1.5 hours). A sedan costs ₹1,500. The Lucknow-Kanpur Expressway makes this a smooth and fast drive." },
      { question: "Is there a prepaid taxi at Kanpur Central?", answer: "There is an auto-rickshaw prepaid counter but no reliable taxi prepaid booth. Pre-booking with Triveni Cabs™ ensures a driver is waiting at the station exit with AC vehicle." },
      { question: "What is worth visiting in Kanpur?", answer: "Bithoor (25 km) is a pilgrimage site associated with the Ramayana. JK Temple and Allen Forest Zoo are popular. For leather goods shopping, Kanpur is famous across India." }
    ],
    tips: [
      "Kanpur station is very crowded - keep belongings secure and head straight to your pre-booked taxi",
      "GT Road outside the station can be heavily congested - allow extra time during peak hours",
      "For Lucknow trips, the expressway is fast and smooth - takes just 1.5 hours",
      "Kanpur has extreme weather - very hot summers (45+ degrees C) and cold winters - plan accordingly"
    ]
  },

  "katra": {
    name: "Shri Mata Vaishno Devi Katra Railway Station",
    city: "Katra",
    stationCode: "SVDK",
    description: "Shri Mata Vaishno Devi Katra (station code SVDK) is the base station for the holy Vaishno Devi shrine in Jammu & Kashmir, and the northernmost passenger terminus on the Indian broad-gauge network in this region. Opened in 2014, the station brought the railway right to the foothills of the Trikuta Mountains, just 1.5 km from the Katra base camp where the 13 km trek to the Bhawan begins. It handles millions of pilgrims annually, including dedicated trains like the Vande Bharat and Shri Shakti Express from across India.",
    platforms: 3,
    majorTrains: ["Vande Bharat Express", "Shri Shakti Express", "Sarvodaya Express", "Katra-Kalka Express", "Bandra Terminus-Katra Express", "Uttar Sampark Kranti Express"],
    cabWaitingPoint: "Main exit on Katra-Jammu Road, near the taxi union stand and the SMVDSB pilgrim assistance counter outside the terminal",
    nearbyLandmarks: ["Vaishno Devi Base Camp (1.5 km)", "Banganga Temple (2 km)", "Ardhkuwari (6 km trek)", "Bhairon Temple (15 km trek)"],
    destinations: [
      { name: "Vaishno Devi Base Camp", distance: "1.5 km", sedanFare: 150, suvFare: 250, time: "10 min" },
      { name: "Jammu Tawi Station", distance: "48 km", sedanFare: 1200, suvFare: 1800, time: "1.5 hrs" },
      { name: "Jammu Airport", distance: "50 km", sedanFare: 1300, suvFare: 1900, time: "1.5 hrs" },
      { name: "Patnitop", distance: "75 km", sedanFare: 2000, suvFare: 3000, time: "2.5 hrs" },
      { name: "Shiv Khori", distance: "75 km", sedanFare: 2000, suvFare: 3000, time: "2.5 hrs" },
      { name: "Srinagar", distance: "230 km", sedanFare: 4800, suvFare: 7000, time: "6-7 hrs" },
      { name: "Amritsar", distance: "260 km", sedanFare: 4000, suvFare: 5800, time: "5 hrs" }
    ],
    faqs: [
      { question: "How far is the Vaishno Devi base camp from Katra station?", answer: "The Vaishno Devi base camp (Katra town) is only 1.5 km from SVDK station. A taxi costs ₹150 and takes 10 minutes. From the base camp, the 13 km trek to the Bhawan begins. Battery cars, ponies, palki, and helicopter services are also available from the base camp." },
      { question: "Do I need to go to Jammu first or can I reach Katra directly by train?", answer: "Katra has its own railway station (SVDK), so you can travel directly without stopping at Jammu Tawi. Trains like the Vande Bharat and Shri Shakti Express terminate at Katra. If your train only goes up to Jammu, we provide a 48 km taxi transfer to Katra for ₹1,200." },
      { question: "Is taxi service available at Katra station at night?", answer: "Yes, Triveni Cabs™ operates 24/7 at Katra station. Many pilgrim trains arrive late at night or early morning. Pre-book your taxi so the driver is waiting at the exit to take you to your hotel or directly to the yatra registration counter." },
      { question: "Can I get a taxi from Katra to Patnitop or Srinagar?", answer: "Yes, after darshan many pilgrims continue to Patnitop (75 km, ₹2,000) or onward to Srinagar (230 km, ₹4,800). The Jammu-Srinagar highway passes near Katra. Check highway and weather status before booking the Srinagar route." },
      { question: "Where do I register for the Vaishno Devi yatra?", answer: "Yatra registration (RFID card) is done at the Katra base camp counters near the bus stand, about 1.5 km from the station. Carry valid photo ID. Our driver drops you right at the registration area so you can start your trek without delay." }
    ],
    tips: [
      "Collect your free RFID yatra slip at the Katra base camp before starting the trek - it is mandatory",
      "Cloakrooms are available at the base camp to store luggage while you complete the darshan",
      "The new Tarakote Marg route is less steep and good for senior pilgrims; the old Banganga route is shorter",
      "Helicopter tickets from Katra to Sanjichhat should be booked online well in advance during Navratri",
      "Katra is a vegetarian and alcohol-free town - plan your meals accordingly"
    ]
  },

  "bikaner": {
    name: "Bikaner Junction Railway Station",
    city: "Bikaner",
    stationCode: "BKN",
    description: "Bikaner Junction (station code BKN) is the main railway station of Bikaner, the desert city in northern Rajasthan famous for its sandstone Junagarh Fort, the unique Karni Mata (Rat) Temple, and its world-renowned bhujia and namkeen. The station connects Bikaner to Delhi, Jaipur, Jodhpur, and Howrah, and serves as a key gateway to the Thar Desert and the camel country of western Rajasthan.",
    platforms: 5,
    majorTrains: ["Bikaner-Delhi Superfast", "Ranakpur Express", "Bikaner-Howrah Express", "Bikaner Intercity", "Bikaner-Dadar Express", "Suratgarh Passenger"],
    cabWaitingPoint: "Main exit on Station Road, near the prepaid auto stand opposite the station building",
    nearbyLandmarks: ["Junagarh Fort (3 km)", "Lalgarh Palace (4 km)", "Karni Mata Temple (32 km)", "National Research Centre on Camel (10 km)"],
    destinations: [
      { name: "Junagarh Fort", distance: "3 km", sedanFare: 200, suvFare: 350, time: "12 min" },
      { name: "Karni Mata Temple (Deshnok)", distance: "32 km", sedanFare: 900, suvFare: 1400, time: "45 min" },
      { name: "Camel Research Centre", distance: "10 km", sedanFare: 400, suvFare: 650, time: "25 min" },
      { name: "Jodhpur", distance: "250 km", sedanFare: 4000, suvFare: 5800, time: "4.5 hrs" },
      { name: "Jaipur", distance: "335 km", sedanFare: 5000, suvFare: 7200, time: "6 hrs" },
      { name: "Jaisalmer", distance: "330 km", sedanFare: 5000, suvFare: 7200, time: "5.5 hrs" },
      { name: "Delhi", distance: "450 km", sedanFare: 6500, suvFare: 9500, time: "7-8 hrs" }
    ],
    faqs: [
      { question: "How much is a taxi from Bikaner station to Junagarh Fort?", answer: "A sedan taxi from Bikaner Junction to Junagarh Fort costs ₹200 and takes about 12 minutes. Junagarh Fort is one of the few major forts in Rajasthan not built on a hilltop, with stunning courtyards and palaces. We also offer full-day Bikaner sightseeing." },
      { question: "Can I visit the Karni Mata Rat Temple from Bikaner station?", answer: "Yes! The famous Karni Mata Temple at Deshnok, home to thousands of holy rats (kabas), is 32 km from Bikaner Junction. A sedan taxi costs ₹900 and takes about 45 minutes. It is one of the most unusual temples in India and a must-visit." },
      { question: "Is there a taxi to Jaisalmer from Bikaner?", answer: "Yes, Bikaner to Jaisalmer is 330 km (about 5.5 hours) across the Thar Desert. A sedan costs ₹5,000. This is a popular route for tourists doing the desert circuit of Rajasthan. Start early to arrive in Jaisalmer with daylight." },
      { question: "What is Bikaner famous for?", answer: "Bikaner is famous for Junagarh Fort, the Karni Mata Temple, its camels and the camel research centre, the grand Lalgarh Palace, and above all its bhujia and namkeen snacks. Many visitors buy authentic Bikaneri bhujia near the station before departing." }
    ],
    tips: [
      "Junagarh Fort opens at 10 AM - the morning light is perfect for photography of the sandstone facades",
      "At Karni Mata Temple, spotting a white rat is considered highly auspicious - remove shoes before entering",
      "Bikaner gets extremely hot from April to June - carry water and visit outdoor sites early morning",
      "Buy authentic Bikaneri bhujia and rasgulla from the old city shops near the station before you leave"
    ]
  },

  "jaisalmer": {
    name: "Jaisalmer Railway Station",
    city: "Jaisalmer",
    stationCode: "JSM",
    description: "Jaisalmer (station code JSM) is the railway station of the Golden City, the westernmost major town of Rajasthan rising out of the Thar Desert. Famous for its living sandstone Jaisalmer Fort (Sonar Quila), ornate havelis, and the Sam Sand Dunes, Jaisalmer is a top destination for desert safaris and camel rides. The station connects this remote desert outpost to Jodhpur, Jaipur, and Delhi.",
    platforms: 3,
    majorTrains: ["Jaisalmer-Delhi Express", "Ranikhet Express", "Jaisalmer-Jaipur Express", "Howrah-Jaisalmer Express", "Jaisalmer Intercity", "Jodhpur-Jaisalmer Passenger"],
    cabWaitingPoint: "Main exit on Station Road, near the taxi stand opposite the station building",
    nearbyLandmarks: ["Jaisalmer Fort (2 km)", "Patwon Ki Haveli (3 km)", "Gadisar Lake (2.5 km)", "Sam Sand Dunes (42 km)"],
    destinations: [
      { name: "Jaisalmer Fort", distance: "2 km", sedanFare: 200, suvFare: 350, time: "10 min" },
      { name: "Sam Sand Dunes", distance: "42 km", sedanFare: 1200, suvFare: 1800, time: "1 hr" },
      { name: "Kuldhara Abandoned Village", distance: "20 km", sedanFare: 700, suvFare: 1100, time: "30 min" },
      { name: "Tanot Mata Temple", distance: "120 km", sedanFare: 2800, suvFare: 4000, time: "2.5 hrs" },
      { name: "Jodhpur", distance: "285 km", sedanFare: 4500, suvFare: 6500, time: "5 hrs" },
      { name: "Bikaner", distance: "330 km", sedanFare: 5000, suvFare: 7200, time: "5.5 hrs" },
      { name: "Jaipur", distance: "560 km", sedanFare: 8000, suvFare: 11500, time: "9-10 hrs" }
    ],
    faqs: [
      { question: "How do I get from Jaisalmer station to the Sam Sand Dunes?", answer: "The Sam Sand Dunes, the heart of the desert safari experience, are 42 km from Jaisalmer station. A sedan taxi costs ₹1,200 and takes about 1 hour. We can also arrange a sunset desert safari package with camel rides and a drop to your desert camp." },
      { question: "How far is Jaisalmer Fort from the railway station?", answer: "Jaisalmer Fort (Sonar Quila) is just 2 km from the station. A taxi costs ₹200 and takes 10 minutes. It is one of the very few living forts in the world, with shops, havelis, and homes still inside the golden sandstone walls." },
      { question: "Can I visit the haunted Kuldhara village from Jaisalmer?", answer: "Yes! Kuldhara, the mysterious abandoned village, is 20 km from Jaisalmer station. A taxi costs ₹700 and takes about 30 minutes. It is often combined with a Sam Sand Dunes sunset trip in a half-day or full-day package." },
      { question: "Is there a taxi to Jodhpur from Jaisalmer station?", answer: "Yes, Jaisalmer to Jodhpur is 285 km (about 5 hours) through the desert. A sedan costs ₹4,500. This is the most common route for tourists continuing the Rajasthan circuit. We recommend an early start to reach Jodhpur comfortably." }
    ],
    tips: [
      "Book a sunset camel safari at Sam Sand Dunes - the golden-hour desert views are unforgettable",
      "Jaisalmer Fort is a living fort - stay or dine inside for a unique heritage experience",
      "Carry cash as some desert camps and remote spots have limited card or UPI connectivity",
      "Summers (April-June) are scorching in the desert - October to March is the ideal time to visit"
    ]
  },

  "jhansi": {
    name: "Jhansi Junction Railway Station",
    city: "Jhansi",
    stationCode: "VGLJ",
    description: "Virangana Lakshmibai Jhansi Junction (station code VGLJ, formerly JHS) is a major railway junction in Bundelkhand, Uttar Pradesh, on the Delhi-Chennai and Delhi-Mumbai grand trunk routes. Named after the legendary queen Rani Lakshmibai of Jhansi, the station is the gateway to the medieval town of Orchha and the UNESCO World Heritage temples of Khajuraho. It handles premium trains including the Shatabdi and Gatimaan Express.",
    platforms: 8,
    majorTrains: ["Bhopal Shatabdi", "Gatimaan Express", "Tamil Nadu Express", "Karnataka Express", "Jhelum Express", "Punjab Mail"],
    cabWaitingPoint: "Main exit on Station Road, near the prepaid auto stand and the city bus stop",
    nearbyLandmarks: ["Jhansi Fort (4 km)", "Rani Mahal (5 km)", "Orchha (16 km)", "Khajuraho (175 km)"],
    destinations: [
      { name: "Jhansi Fort", distance: "4 km", sedanFare: 250, suvFare: 400, time: "12 min" },
      { name: "Orchha", distance: "16 km", sedanFare: 600, suvFare: 900, time: "30 min" },
      { name: "Khajuraho", distance: "175 km", sedanFare: 3500, suvFare: 5000, time: "4 hrs" },
      { name: "Gwalior", distance: "100 km", sedanFare: 1800, suvFare: 2800, time: "2 hrs" },
      { name: "Datia", distance: "30 km", sedanFare: 800, suvFare: 1200, time: "45 min" },
      { name: "Agra", distance: "215 km", sedanFare: 3500, suvFare: 5000, time: "3.5 hrs" },
      { name: "Chitrakoot", distance: "210 km", sedanFare: 3500, suvFare: 5000, time: "4 hrs" }
    ],
    faqs: [
      { question: "How far is Orchha from Jhansi station?", answer: "Orchha is just 16 km from Jhansi Junction. A sedan taxi costs ₹600 and takes about 30 minutes. Orchha is a hidden gem on the Betwa River with stunning medieval palaces, the Ram Raja Temple, and royal cenotaphs (chhatris). Many tourists base themselves in Jhansi and day-trip to Orchha." },
      { question: "Can I reach Khajuraho from Jhansi station by taxi?", answer: "Yes, Khajuraho is 175 km from Jhansi (about 4 hours). A sedan costs ₹3,500. Jhansi is the nearest major railhead with premium train connectivity to the famous UNESCO World Heritage Khajuraho temples known for their intricate sculptures." },
      { question: "Is Jhansi station the same as the old JHS code?", answer: "Yes. Jhansi Junction was renamed Virangana Lakshmibai Jhansi Junction and the code updated to VGLJ, though many travelers and older tickets still show JHS. It is the same major Bundelkhand junction. We provide taxi service regardless of which code your ticket shows." },
      { question: "Can I do a same-day Orchha trip from Jhansi station?", answer: "Absolutely! Many travelers arriving at Jhansi take a taxi to Orchha (30 min), spend half a day exploring the Jehangir Mahal, Ram Raja Temple, and the riverside cenotaphs, and return to catch an evening train. A half-day Orchha taxi package is very popular." }
    ],
    tips: [
      "Combine Jhansi Fort with a half-day trip to Orchha - the two make a perfect history-filled day",
      "The Orchha riverside cenotaphs (chhatris) glow beautifully at sunset - time your visit for golden hour",
      "For Khajuraho, start early morning to spend the full afternoon at the Western and Eastern temple groups",
      "Jhansi can be very hot in summer (April-June) - carry water and sun protection for fort visits"
    ]
  },

  "moradabad": {
    name: "Moradabad Junction Railway Station",
    city: "Moradabad",
    stationCode: "MB",
    description: "Moradabad Junction (station code MB) is a major railway junction in western Uttar Pradesh on the Delhi-Lucknow main line, serving the city famously known as Pital Nagri (Brass City) for its world-renowned brassware and metal handicraft exports. The station is a key transit point for trains heading toward the Kumaon hills, Nainital, and the Jim Corbett region, as well as Delhi, Lucknow, and Bareilly.",
    platforms: 7,
    majorTrains: ["Nanda Devi Express", "Ranikhet Express", "Kumaon Express", "Moradabad-Delhi Intercity", "Bagh Express", "Sampark Kranti Express"],
    cabWaitingPoint: "Main exit on Station Road (Civil Lines side), near the prepaid auto stand outside the main building",
    nearbyLandmarks: ["Sai Temple (3 km)", "Jama Masjid (2 km)", "Prince Road Brass Market (2.5 km)", "Gandhi Nagar (4 km)"],
    destinations: [
      { name: "Brass Market (Peetal Mandi)", distance: "2.5 km", sedanFare: 200, suvFare: 350, time: "12 min" },
      { name: "Rampur", distance: "30 km", sedanFare: 800, suvFare: 1200, time: "45 min" },
      { name: "Kathgodam", distance: "130 km", sedanFare: 2500, suvFare: 3800, time: "3 hrs" },
      { name: "Nainital", distance: "150 km", sedanFare: 3000, suvFare: 4500, time: "3.5 hrs" },
      { name: "Jim Corbett Park", distance: "90 km", sedanFare: 2000, suvFare: 3000, time: "2.5 hrs" },
      { name: "Bareilly", distance: "90 km", sedanFare: 1800, suvFare: 2800, time: "2 hrs" },
      { name: "Delhi", distance: "165 km", sedanFare: 3000, suvFare: 4500, time: "3.5 hrs" }
    ],
    faqs: [
      { question: "Why is Moradabad called the Brass City?", answer: "Moradabad is known as Pital Nagri (Brass City) for its centuries-old brass and metal handicraft industry, exported worldwide. The Peetal Mandi (brass market) on Prince Road is 2.5 km from the station and a taxi costs ₹200. Visitors love buying decorative brassware here." },
      { question: "Can I get a taxi from Moradabad station to Nainital?", answer: "Yes! Moradabad to Nainital is 150 km (about 3.5 hours). A sedan costs ₹3,000. Moradabad is a convenient road gateway to the Kumaon hills. We recommend an early start to enjoy the mountain drive in daylight." },
      { question: "Is there a taxi to Jim Corbett National Park from Moradabad?", answer: "Yes, Jim Corbett National Park (Ramnagar) is about 90 km from Moradabad station, roughly 2.5 hours. A sedan costs ₹2,000. Remember to book your park safari permits separately in advance." },
      { question: "Is taxi service available at Moradabad station at night?", answer: "Yes, Triveni Cabs™ operates 24/7 at Moradabad Junction. Many overnight trains pass through here. Pre-book to ensure a driver with a clean AC vehicle is waiting at the station exit when you arrive." }
    ],
    tips: [
      "Visit the Peetal Mandi brass market to buy authentic Moradabadi brassware and handicrafts",
      "Moradabad is a major road gateway to Kumaon - good base for Nainital and Jim Corbett trips",
      "Delhi-Lucknow highway traffic can be heavy - allow extra time during peak hours",
      "Pre-book your taxi as auto-rickshaws outside the busy junction often overcharge"
    ]
  },

  "bareilly": {
    name: "Bareilly Junction Railway Station",
    city: "Bareilly",
    stationCode: "BE",
    description: "Bareilly Junction (station code BE) is the main railway station of Bareilly, a historic city in the Rohilkhand region of western Uttar Pradesh, immortalized in the folk song 'Jhumka Gira Re Bareilly Ke Bazaar Mein'. The city is known for its Nath temples (the four ancient Shiva shrines), the Dargah Aala Hazrat, and its surma and zari-zardozi crafts. The junction connects Bareilly to Delhi, Lucknow, and the Kumaon foothills.",
    platforms: 6,
    majorTrains: ["Nanda Devi Express", "Ranikhet Express", "Bareilly-Delhi Intercity", "Kumaon Express", "Bagh Express", "Triveni Express"],
    cabWaitingPoint: "Main exit on Station Road (Junction side), near the prepaid auto stand and city bus stop",
    nearbyLandmarks: ["Alakhnath Temple (4 km)", "Dargah Aala Hazrat (3 km)", "Trivati Nath Temple (5 km)", "Bareilly Bazaar (2 km)"],
    destinations: [
      { name: "Alakhnath Temple", distance: "4 km", sedanFare: 250, suvFare: 400, time: "15 min" },
      { name: "Dargah Aala Hazrat", distance: "3 km", sedanFare: 200, suvFare: 350, time: "12 min" },
      { name: "Nainital", distance: "140 km", sedanFare: 2800, suvFare: 4200, time: "3.5 hrs" },
      { name: "Kathgodam", distance: "120 km", sedanFare: 2500, suvFare: 3800, time: "3 hrs" },
      { name: "Moradabad", distance: "90 km", sedanFare: 1800, suvFare: 2800, time: "2 hrs" },
      { name: "Lucknow", distance: "250 km", sedanFare: 4000, suvFare: 5800, time: "4.5 hrs" },
      { name: "Delhi", distance: "250 km", sedanFare: 4000, suvFare: 5800, time: "5 hrs" }
    ],
    faqs: [
      { question: "What are the famous Nath temples in Bareilly?", answer: "Bareilly is known as the city of the Nath temples - four ancient Shiva shrines: Alakhnath, Madhinath, Trivatinath, and Dhopeshwarnath, believed to protect the city in four directions. The Alakhnath Temple, 4 km from the station, is the most visited. A taxi costs ₹250." },
      { question: "Can I get a taxi from Bareilly station to Nainital?", answer: "Yes! Bareilly to Nainital is 140 km (about 3.5 hours). A sedan costs ₹2,800. Bareilly is a convenient railhead for the Kumaon hills. Start in the morning to enjoy the scenic uphill drive and arrive in Nainital with daylight." },
      { question: "Is there taxi service at Bareilly Junction at night?", answer: "Yes, Triveni Cabs™ operates 24/7 at Bareilly Junction. Several overnight trains stop here. Pre-book your taxi so the driver is waiting at the station exit with a clean AC vehicle, especially important for late arrivals." },
      { question: "What is Bareilly famous for?", answer: "Bareilly is famous for the folk song 'Jhumka Gira Re Bareilly Ke Bazaar Mein', its four Nath Shiva temples, the Dargah Aala Hazrat (a major center of the Barelvi movement), and its surma and zari-zardozi embroidery crafts sold in the local bazaars." }
    ],
    tips: [
      "Visit the four ancient Nath Shiva temples that guard the city in all four directions",
      "Bareilly is a good rail gateway to the Kumaon hills - Nainital and Kathgodam are a few hours away",
      "Pick up the famous Bareilly surma and zari-zardozi embroidery from the local bazaars",
      "Pre-book your taxi as the junction is busy and auto-rickshaws often overcharge new arrivals"
    ]
  }
};

// Helper function to get all station slugs
// New-pages list, phase 10 (23 December 2026): the four NCR stations, their
// fares computed from the recorded distances, merged after the recorded set.
export const railwayStations = { ...recordedRailwayStations, ...RAILWAY_STATIONS_PHASE10 };

export const getAllStationSlugs = () => Object.keys(railwayStations);

// Helper function to get station data by slug
export const getStationBySlug = (slug) => railwayStations[slug] || null;

// Helper function to get nearby stations for cross-linking
export const getNearbyStations = (currentSlug) => {
  const regionMap = {
    "agra-cantt": ["agra-fort", "mathura", "gwalior", "new-delhi"],
    "agra-fort": ["agra-cantt", "mathura", "gwalior", "new-delhi"],
    "new-delhi": ["old-delhi", "nizamuddin", "anand-vihar", "agra-cantt"],
    "old-delhi": ["new-delhi", "nizamuddin", "anand-vihar", "ambala"],
    "nizamuddin": ["new-delhi", "old-delhi", "anand-vihar", "agra-cantt"],
    "anand-vihar": ["new-delhi", "old-delhi", "nizamuddin", "lucknow"],
    "jaipur": ["ajmer", "jodhpur", "udaipur", "agra-cantt"],
    "chandigarh": ["ambala", "kalka", "pathankot", "new-delhi"],
    "varanasi": ["prayagraj", "ayodhya", "lucknow", "gwalior"],
    "lucknow": ["kanpur", "ayodhya", "varanasi", "prayagraj"],
    "haridwar": ["rishikesh", "dehradun", "ambala", "new-delhi"],
    "dehradun": ["haridwar", "rishikesh", "ambala", "kathgodam"],
    "amritsar": ["pathankot", "jammu", "chandigarh", "ambala"],
    "jodhpur": ["jaisalmer", "bikaner", "jaipur", "udaipur"],
    "udaipur": ["jodhpur", "ajmer", "jaipur", "agra-cantt"],
    "ayodhya": ["lucknow", "varanasi", "prayagraj", "kanpur"],
    "mathura": ["agra-cantt", "agra-fort", "new-delhi", "jaipur"],
    "rishikesh": ["haridwar", "dehradun", "kathgodam", "new-delhi"],
    "kathgodam": ["dehradun", "rishikesh", "haridwar", "new-delhi"],
    "kalka": ["chandigarh", "ambala", "pathankot", "new-delhi"],
    "prayagraj": ["varanasi", "lucknow", "ayodhya", "kanpur"],
    "ajmer": ["jaipur", "jodhpur", "udaipur", "new-delhi"],
    "jammu": ["katra", "pathankot", "amritsar", "chandigarh"],
    "pathankot": ["amritsar", "jammu", "chandigarh", "kalka"],
    "gwalior": ["agra-cantt", "jhansi", "jaipur", "kanpur"],
    "ambala": ["chandigarh", "kalka", "new-delhi", "amritsar"],
    "kanpur": ["lucknow", "prayagraj", "agra-cantt", "varanasi"],
    "katra": ["jammu", "pathankot", "amritsar", "chandigarh"],
    "bikaner": ["jodhpur", "jaisalmer", "jaipur", "ajmer"],
    "jaisalmer": ["jodhpur", "bikaner", "jaipur", "ajmer"],
    "jhansi": ["gwalior", "agra-cantt", "kanpur", "prayagraj"],
    "moradabad": ["bareilly", "kathgodam", "new-delhi", "lucknow"],
    "bareilly": ["moradabad", "kathgodam", "lucknow", "new-delhi"],
    ...NEARBY_PHASE10,
  };

  return (regionMap[currentSlug] || [])
    .filter(slug => railwayStations[slug])
    .map(slug => ({
      slug,
      name: railwayStations[slug].name,
      city: railwayStations[slug].city,
      stationCode: railwayStations[slug].stationCode
    }));
};
