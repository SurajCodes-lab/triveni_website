// src/utilis/sameDayTourData.js - All 18 same-day tour data entries

// New pages, phase 2 (December 2026): the 25 competitor-list tours live in
// sameDayToursPhase2.js and are merged below, so every helper here sees them.
import { sameDayToursPhase2 } from './sameDayToursPhase2';

const sameDayToursBase = {
  "same-day-agra-tour-from-jaipur": {
    slug: "same-day-agra-tour-from-jaipur",
    heroImage: "/images/sightseeing/Agra/Agra_Hero_section.jpg",
    title: "Same Day Agra Tour from Jaipur",
    h1: "Same Day Agra Tour from Jaipur",
    origin: "Jaipur",
    destination: "Agra",
    distance: "240 km one way",
    totalDuration: "14-16 hours",
    driveTime: "4-5 hours one way",
    route: "NH21 via Bharatpur",
    departureTime: "4:00-5:00 AM",
    returnTime: "8:00-10:00 PM",
    fares: { sedan: "5,500", suv: "7,500", tempo: "14,000" },
    itinerary: [
      { time: "4:00 AM", activity: "Pickup from Jaipur hotel", duration: "15 min", icon: "car" },
      { time: "4:15 AM", activity: "Drive to Agra via NH21 through Bharatpur", duration: "4.5 hours", icon: "route" },
      { time: "8:45 AM", activity: "Visit Taj Mahal", duration: "2 hours", icon: "camera" },
      { time: "11:00 AM", activity: "Visit Agra Fort", duration: "1.5 hours", icon: "landmark" },
      { time: "12:30 PM", activity: "Lunch at local restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Visit Baby Taj (Itimad-ud-Daulah)", duration: "45 min", icon: "camera" },
      { time: "2:30 PM", activity: "Mehtab Bagh for Taj Mahal sunset view", duration: "30 min", icon: "camera" },
      { time: "3:30 PM", activity: "Return drive to Jaipur", duration: "4.5 hours", icon: "car" },
      { time: "8:00 PM", activity: "Drop at Jaipur hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Taj Mahal", desc: "UNESCO World Heritage Site and one of the Seven Wonders. Built by Shah Jahan in memory of Mumtaz Mahal.", img: "/images/sightseeing/Agra/Taj_mahal.jpg" },
      { name: "Agra Fort", desc: "Massive red sandstone fort with stunning Mughal architecture. Houses Diwan-i-Am, Diwan-i-Khas, and Sheesh Mahal.", img: "/images/sightseeing/Agra/agra_fort.jpg" },
      { name: "Itimad-ud-Daulah (Baby Taj)", desc: "Exquisite marble tomb with intricate inlay work that inspired the design of the Taj Mahal.", img: "/images/sightseeing/Agra/Baby_Taj.jpg" },
      { name: "Mehtab Bagh", desc: "Beautiful garden across the Yamuna offering the best panoramic views of the Taj Mahal.", img: "/images/sightseeing/Agra/Mehtab_Bagh.jpg" }
    ],
    inclusions: ["AC cab round trip Jaipur-Agra-Jaipur", "Toll charges (NH21)", "Parking at all monuments", "Driver allowance", "Fuel charges"],
    exclusions: ["Monument entry tickets", "Meals and refreshments", "Tour guide charges", "Personal expenses", "Camera charges at monuments"],
    bestTime: "October to March",
    tips: ["Taj Mahal is closed on Fridays", "Carry valid ID (Aadhaar/Passport) for tickets", "Start early to beat the heat and traffic", "Pre-book Taj Mahal tickets online to skip queues", "Wear comfortable walking shoes"],
    closedDay: "Friday (Taj Mahal)",
    description: `Experience the grandeur of the Taj Mahal with our same day Agra tour from Jaipur, one of the most popular day trips connecting Rajasthan's Pink City to the Mughal capital. Covering 240 km via NH21 through the historic Bharatpur region, this full-day excursion lets you explore Agra's finest Mughal monuments without an overnight stay. Triveni Cabs™ has been operating this Jaipur to Agra route since 2015, and with a 4.9 Google rating and over 5,000 happy tourists served, we are the most trusted cab service for this journey.

The drive from Jaipur to Agra via NH21 takes you through some of Rajasthan's most scenic countryside. After departing from your Jaipur hotel at around 4:00-5:00 AM, you pass through Dausa (60 km from Jaipur), continue through the Bharatpur district -- home to the famous Keoladeo bird sanctuary -- and cross into Uttar Pradesh before entering Agra via the Fatehabad Road. The entire 240 km route is well-maintained with multiple rest stops, fuel stations, and highway dhabas along the way. Our experienced drivers know every turn of this road and ensure a smooth, comfortable journey.

Your first stop in Agra is the world-famous Taj Mahal, best visited in the early morning light when the white marble glows with a golden hue. We recommend entering from the East Gate (Shilpgram side) to avoid the longer queues at the West Gate. Spend about 2 hours exploring this UNESCO World Heritage Site, one of the Seven Wonders of the World, built by Emperor Shah Jahan between 1632 and 1653 in memory of his beloved wife Mumtaz Mahal. The intricate pietra dura inlay work, the perfectly symmetrical gardens, and the reflecting pool make this a photographer's paradise.

After the Taj Mahal, the tour proceeds to Agra Fort, a massive red sandstone fortification just 2.5 km away on the banks of the Yamuna River. This UNESCO heritage site houses stunning palaces including Diwan-i-Am, Diwan-i-Khas, Sheesh Mahal, and the poignant Musamman Burj from where Shah Jahan, imprisoned by his son Aurangzeb, spent his final years gazing at the Taj Mahal. The fort offers panoramic views of the Taj across the river and is an essential part of any Agra sightseeing tour.

Following lunch at a well-reviewed local restaurant -- we recommend trying Agra's famous Mughlai cuisine, petha sweets, and bedai breakfast -- you visit Itimad-ud-Daulah, popularly known as the Baby Taj. This exquisite marble tomb, built by Empress Nur Jahan for her father, features some of the finest pietra dura inlay work in India and is often credited as the inspiration for the Taj Mahal. The tomb sits in a beautiful char-bagh garden on the opposite bank of the Yamuna and is far less crowded than the Taj, making it perfect for photography.

Your final stop is Mehtab Bagh, the Moonlight Garden located directly across the Yamuna from the Taj Mahal. This garden offers the most iconic and photographed view of the Taj, especially beautiful during the late afternoon golden hour. The entry fee is modest, and the 25-acre garden complex provides a serene setting to capture stunning photos of the Taj reflected in the river.

Triveni Cabs™ provides well-maintained, sanitized AC vehicles for this journey -- choose from a Swift Dzire sedan at Rs 5,500, an Innova or Ertiga SUV at Rs 7,500, or a Tempo Traveller for larger groups at Rs 14,000. All fares include Jaipur to Agra round-trip fuel, NH21 toll charges, parking at all monuments, and driver allowance. Our drivers are not just chauffeurs -- they are local Agra residents who can share insider tips about the best viewpoints, photo spots, and local eateries. Whether you are traveling solo, as a couple, or with a family from Jaipur, this Agra day trip is the most affordable and hassle-free way to see the Taj Mahal.

For those interested in extending the trip, we also offer add-on visits to Fatehpur Sikri (40 km from Agra) and Mathura-Vrindavan (58 km). Triveni Cabs™ also operates regular cab services from Agra to Delhi, Agra to Lucknow, and airport transfers from Delhi IGI Airport, making us your complete travel partner for North India tourism.`,
    faqs: [
      { question: "How much does a same day Agra tour from Jaipur cost?", answer: "A same day Agra tour from Jaipur costs Rs 5,500 for an AC sedan (Swift Dzire), Rs 7,500 for an SUV (Innova/Ertiga), and Rs 14,000 for a Tempo Traveller. All toll and parking charges are included." },
      { question: "How long is the drive from Jaipur to Agra?", answer: "The drive from Jaipur to Agra takes approximately 4 to 5 hours via NH21 through Bharatpur. The total one-way distance is about 240 km." },
      { question: "What is the best time to start a Jaipur to Agra day trip?", answer: "We recommend departing at 4:00-5:00 AM from Jaipur. This ensures you reach Agra by 8:30-9:00 AM and have ample time for sightseeing before the return drive." },
      { question: "Is it possible to do Agra in one day from Jaipur?", answer: "Yes, absolutely. The 240 km drive takes about 4-5 hours each way. Starting early at 4 AM gives you 6-7 hours in Agra to comfortably visit all major monuments." },
      { question: "Which route is taken from Jaipur to Agra?", answer: "We take NH21 via Bharatpur, which is the most direct and well-maintained route. The road passes through Dausa and Bharatpur before reaching Agra." },
      { question: "Can I customize the Agra itinerary?", answer: "Yes, you can customize the tour. You can add Fatehpur Sikri (extra 40 km), skip certain monuments, or spend more time at specific sites. Just let us know your preferences when booking." }
    ]
  },

  "same-day-agra-tour-from-lucknow": {
    slug: "same-day-agra-tour-from-lucknow",
    heroImage: "/images/sightseeing/Agra/Agra_Hero_section.jpg",
    title: "Same Day Agra Tour from Lucknow",
    h1: "Same Day Agra Tour from Lucknow",
    origin: "Lucknow",
    destination: "Agra",
    distance: "330 km one way",
    totalDuration: "16-18 hours",
    driveTime: "5-6 hours one way",
    route: "Agra-Lucknow Expressway",
    departureTime: "3:00-4:00 AM",
    returnTime: "9:00-11:00 PM",
    fares: { sedan: "7,500", suv: "9,500", tempo: "18,000" },
    itinerary: [
      { time: "3:00 AM", activity: "Pickup from Lucknow hotel/location", duration: "15 min", icon: "car" },
      { time: "3:15 AM", activity: "Drive to Agra via Agra-Lucknow Expressway", duration: "5.5 hours", icon: "route" },
      { time: "8:45 AM", activity: "Visit Taj Mahal", duration: "2 hours", icon: "camera" },
      { time: "11:00 AM", activity: "Visit Agra Fort", duration: "1.5 hours", icon: "landmark" },
      { time: "12:30 PM", activity: "Lunch at local restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Visit Baby Taj (Itimad-ud-Daulah)", duration: "45 min", icon: "camera" },
      { time: "2:30 PM", activity: "Mehtab Bagh for Taj view", duration: "30 min", icon: "camera" },
      { time: "3:30 PM", activity: "Return drive to Lucknow", duration: "5.5 hours", icon: "car" },
      { time: "9:00 PM", activity: "Drop at Lucknow hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Taj Mahal", desc: "The iconic white marble mausoleum, a UNESCO World Heritage Site and symbol of eternal love.", img: "/images/sightseeing/Agra/Taj_mahal.jpg" },
      { name: "Agra Fort", desc: "Imposing red sandstone fort with exquisite Mughal-era palaces, audience halls, and gardens.", img: "/images/sightseeing/Agra/agra_fort.jpg" },
      { name: "Itimad-ud-Daulah (Baby Taj)", desc: "Delicate marble tomb often called the jewel box, a precursor to the Taj Mahal.", img: "/images/sightseeing/Agra/Baby_Taj.jpg" },
      { name: "Mehtab Bagh", desc: "Moonlight Garden across the Yamuna River with stunning Taj Mahal views ideal for photography.", img: "/images/sightseeing/Agra/Mehtab_Bagh.jpg" }
    ],
    inclusions: ["AC cab round trip Lucknow-Agra-Lucknow", "Expressway toll charges", "Parking at all monuments", "Driver allowance", "Fuel charges"],
    exclusions: ["Monument entry tickets", "Meals and refreshments", "Tour guide charges", "Personal expenses", "Camera charges"],
    bestTime: "October to March",
    tips: ["Taj Mahal closed on Fridays", "Start very early due to longer distance", "Carry snacks for the drive", "Book online tickets for Taj Mahal in advance", "Carry valid photo ID"],
    closedDay: "Friday (Taj Mahal)",
    description: `Plan a memorable same day Agra tour from Lucknow with Triveni Cabs™, the most trusted name for Lucknow to Agra cab services. Thanks to the Agra-Lucknow Expressway -- a 302 km, 6-lane controlled-access highway -- the 330 km journey from Lucknow to Agra is now faster and smoother than ever, making a day trip to the Taj Mahal entirely feasible even from UP's capital city. With over 3,500 Lucknow-Agra trips completed and a 4.9 Google rating, Triveni Cabs™ is the go-to choice for this route.

The journey begins with an early morning pickup at 3:00-4:00 AM from your Lucknow hotel, railway station, or any location in the city including Hazratganj, Gomti Nagar, Alambagh, and Amausi airport area. You enter the Agra-Lucknow Expressway from the Lucknow access point near Mohan Road and travel west on one of India's finest highways. The expressway, inaugurated in 2017, features six lanes, regular rest areas with clean washrooms, fuel stations every 50 km, and 24/7 highway patrol. The speed limit is 100 km/h for cars, and our drivers maintain a safe, steady pace to get you to Agra by 8:30-9:00 AM.

Your Agra sightseeing begins with the iconic Taj Mahal, where we drop you at the East Gate (Shilpgram) for the shortest queue. The early morning light between 8:00-10:00 AM is the best time to photograph the Taj, when the white Makrana marble takes on a warm golden glow. Spend about 2 hours exploring the main mausoleum, the mosque, the guest house, and the symmetrical Mughal gardens. Indian nationals pay Rs 50 for entry (Rs 200 for the main mausoleum), while foreign tourists pay Rs 1,100 -- we recommend booking tickets online at the ASI website to save time at the counter.

From the Taj Mahal, it is a short 2.5 km drive to Agra Fort, the imposing red sandstone citadel on the Yamuna's banks. This UNESCO World Heritage Site served as the main residence of the Mughal emperors until 1638. Inside, you will find architectural marvels including the Diwan-i-Am (Hall of Public Audience), Diwan-i-Khas (Hall of Private Audience), the mirror-work Sheesh Mahal, and the Musamman Burj -- the octagonal tower where Emperor Shah Jahan spent his final years under house arrest, gazing at his beloved Taj Mahal across the river.

After a satisfying lunch at a recommended Agra restaurant -- we suggest trying the famous Mughlai cuisine at Pinch of Spice or the legendary petha sweets from Panchhi Petha on MG Road -- you proceed to Itimad-ud-Daulah, often called the Baby Taj or Jewel Box of Mughal architecture. Built by Empress Nur Jahan between 1622 and 1628 for her father Mirza Ghiyas Beg, this marble tomb features the first use of pietra dura inlay on the Indian subcontinent, predating the Taj Mahal by a decade. The tomb is significantly less crowded than the Taj, making it perfect for detailed photography.

Your final sightseeing stop is Mehtab Bagh, the Moonlight Garden directly across the Yamuna from the Taj Mahal. At just Rs 30 for Indian nationals, this 25-acre garden offers arguably the most famous view of the Taj, with the monument perfectly reflected in the river on calm days. This is the spot where most iconic Taj Mahal photographs are taken, and the late afternoon light creates a particularly magical atmosphere.

Our fleet for the Lucknow to Agra day trip includes sanitized, well-maintained AC sedans (Swift Dzire at Rs 7,500), SUVs (Innova or Ertiga at Rs 9,500), and Tempo Travellers for groups (at Rs 18,000). All prices include expressway toll, parking at all four monuments, fuel charges, and driver allowance. There are no hidden charges -- the price you see is the price you pay. Our drivers carry clean drinking water and a first-aid kit, and the vehicles are GPS-tracked for your safety.

Triveni Cabs™ also offers one-way cabs from Lucknow to Agra, airport transfers from Lucknow Chaudhary Charan Singh Airport, and multi-day tour packages covering the Golden Triangle (Delhi-Agra-Jaipur). For travelers based in nearby cities, we also operate same-day Agra tours from Delhi, Noida, and Jaipur, making us North India's most comprehensive Agra sightseeing service.`,
    faqs: [
      { question: "How far is Agra from Lucknow by road?", answer: "Agra is approximately 330 km from Lucknow via the Agra-Lucknow Expressway. The drive takes about 5 to 6 hours depending on traffic conditions." },
      { question: "Is a same day Agra tour from Lucknow feasible?", answer: "Yes, with the Agra-Lucknow Expressway, a same day trip is very feasible. Starting at 3-4 AM gives you 5-6 hours of sightseeing time in Agra." },
      { question: "What is the cost of Lucknow to Agra day trip?", answer: "The cost is Rs 7,500 for an AC sedan, Rs 9,500 for an SUV, and Rs 18,000 for a Tempo Traveller. All toll and parking charges are included." },
      { question: "Which expressway connects Lucknow to Agra?", answer: "The Agra-Lucknow Expressway (302 km, 6-lane) is the fastest route. It significantly reduces travel time compared to the old highway." },
      { question: "What time should we start from Lucknow?", answer: "We recommend starting at 3:00-4:00 AM to reach Agra by 8:30-9:00 AM and have enough time for all sightseeing before the return journey." },
      { question: "Can we visit Fatehpur Sikri too?", answer: "Yes, Fatehpur Sikri can be added for an additional Rs 800. It is 40 km from Agra and adds about 2 hours to the tour." }
    ]
  },

  "same-day-agra-tour-from-noida": {
    slug: "same-day-agra-tour-from-noida",
    heroImage: "/images/sightseeing/Agra/Agra_Hero_section.jpg",
    title: "Same Day Agra Tour from Noida",
    h1: "Same Day Agra Tour from Noida",
    origin: "Noida",
    destination: "Agra",
    distance: "200 km one way",
    totalDuration: "13-15 hours",
    driveTime: "3-3.5 hours one way",
    route: "Yamuna Expressway",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:00-9:00 PM",
    fares: { sedan: "4,500", suv: "6,500", tempo: "12,000" },
    itinerary: [
      { time: "5:00 AM", activity: "Pickup from Noida location", duration: "15 min", icon: "car" },
      { time: "5:15 AM", activity: "Drive to Agra via Yamuna Expressway", duration: "3 hours", icon: "route" },
      { time: "8:15 AM", activity: "Visit Taj Mahal", duration: "2 hours", icon: "camera" },
      { time: "10:30 AM", activity: "Visit Agra Fort", duration: "1.5 hours", icon: "landmark" },
      { time: "12:00 PM", activity: "Lunch at local restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:00 PM", activity: "Visit Baby Taj (Itimad-ud-Daulah)", duration: "45 min", icon: "camera" },
      { time: "2:00 PM", activity: "Mehtab Bagh for Taj views", duration: "30 min", icon: "camera" },
      { time: "3:00 PM", activity: "Return drive to Noida", duration: "3 hours", icon: "car" },
      { time: "6:00 PM", activity: "Drop at Noida location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Taj Mahal", desc: "Marvel at the world-famous white marble monument, best visited in the early morning golden light.", img: "/images/sightseeing/Agra/Taj_mahal.jpg" },
      { name: "Agra Fort", desc: "Explore this UNESCO heritage fort featuring stunning Mughal palaces and the iconic Diwan-i-Khas.", img: "/images/sightseeing/Agra/agra_fort.jpg" },
      { name: "Itimad-ud-Daulah (Baby Taj)", desc: "An ornate marble tomb with delicate pietra dura inlay, often called the draft of the Taj.", img: "/images/sightseeing/Agra/Baby_Taj.jpg" },
      { name: "Mehtab Bagh", desc: "A serene garden offering the most photographed view of the Taj Mahal from across the Yamuna.", img: "/images/sightseeing/Agra/Mehtab_Bagh.jpg" }
    ],
    inclusions: ["AC cab round trip Noida-Agra-Noida", "Yamuna Expressway toll", "Parking at monuments", "Driver allowance", "Fuel charges"],
    exclusions: ["Monument entry tickets", "Meals and refreshments", "Guide charges", "Personal expenses", "Camera charges"],
    bestTime: "October to March",
    tips: ["Taj Mahal closed on Fridays", "Noida is closest to Yamuna Expressway entry", "Carry valid ID for monument tickets", "Pre-book Taj tickets online", "Carry water and sunscreen"],
    closedDay: "Friday (Taj Mahal)",
    description: `Book a same day Agra tour from Noida and enjoy the closest, fastest access to the Yamuna Expressway -- the 165 km, 6-lane controlled-access highway that connects Greater Noida directly to Agra. Noida residents benefit from a shorter travel time of just 3 to 3.5 hours to reach the Taj Mahal, making this one of the most convenient and affordable day trips from the NCR region. Triveni Cabs™ has been operating Noida to Agra tours since 2016, with a 4.9 Google rating and thousands of satisfied NCR customers.

The biggest advantage of starting from Noida is the proximity to the Yamuna Expressway's Greater Noida entry point near Pari Chowk. While travelers from central Delhi or Gurgaon must first navigate city traffic to reach the expressway, Noida residents are just 10-15 minutes away from Sector 149's expressway access. After pickup from your home, office, or any Noida sector -- including Noida Extension, Greater Noida West, and Knowledge Park -- our driver enters the expressway and maintains a steady 100 km/h, reaching Agra in under 3 hours. The expressway has toll plazas at km 39, km 80, and km 121, rest areas with clean washrooms, and round-the-clock CCTV surveillance.

Your first stop is the Taj Mahal, where we recommend arriving by 8:00-8:30 AM for the best experience. The early morning light transforms the white Makrana marble into shades of gold and pink, perfect for photography. We drop you at the East Gate (Shilpgram side) which has shorter queues than the South Gate. Spend about 2 hours exploring the main mausoleum, the flanking mosque and guest house (mehman-khana), and the immaculately maintained char-bagh garden with its reflecting channels. Pro tip: sit on the Diana Bench for the most popular photo angle that Princess Diana made famous in 1992.

From the Taj Mahal, a quick 5-minute drive brings you to Agra Fort, an imposing red sandstone citadel sprawling across 94 acres on the banks of the Yamuna. This UNESCO World Heritage Site was the main residence of Mughal emperors from Akbar to Aurangzeb. Inside, explore the ornate Diwan-i-Am, the private Diwan-i-Khas with its famous Peacock Throne platform, the shimmering Sheesh Mahal (Mirror Palace), and the heartbreaking Musamman Burj where Shah Jahan spent his final imprisoned years gazing at the distant Taj Mahal. The fort also offers excellent views of the Taj from multiple vantage points.

Lunch is at one of Agra's well-reviewed restaurants -- our driver will recommend the best options based on your preference. For authentic Mughlai food, Pinch of Spice and Dasaprakash are excellent choices. For street food enthusiasts, the area around Sadar Bazaar offers famous chaat, bedai-jalebi, and Agra's signature petha sweets. Do not leave Agra without trying petha from Panchhi or Bhagat Halwai -- these milk-based confections are unique to Agra and make perfect souvenirs.

After lunch, visit Itimad-ud-Daulah (Baby Taj), a delicate marble masterpiece on the eastern bank of the Yamuna. Often called the "jewel box of Mughal architecture," this tomb predates the Taj Mahal and features the first extensive use of pietra dura (stone inlay) in India. The tomb is far less crowded than the Taj, giving you ample time for close-up photography of the intricate lattice screens and inlay work. Your final stop, Mehtab Bagh, offers the most iconic view of the Taj Mahal across the Yamuna -- the postcard-perfect shot that every visitor dreams of capturing.

Triveni Cabs™ offers the best Noida to Agra day trip fares in the NCR: Rs 4,500 for an AC sedan (Swift Dzire), Rs 6,500 for an SUV (Innova/Ertiga), and Rs 12,000 for a Tempo Traveller. All prices include Yamuna Expressway toll, parking at all four monuments, fuel, and driver allowance with zero hidden charges. Our vehicles are GPS-tracked, regularly serviced, and sanitized before each trip.

For Noida and Greater Noida residents looking for more North India travel options, Triveni Cabs™ also operates same-day Agra tours from Delhi, one-way cabs from Noida to Agra, airport transfers from Delhi IGI Airport, and multi-day Golden Triangle packages. Whether you are a family from Sector 62, a couple from Noida Extension, or a corporate group from Knowledge Park, we make your Agra day trip seamless and memorable.`,
    faqs: [
      { question: "How far is Agra from Noida?", answer: "Agra is approximately 200 km from Noida via the Yamuna Expressway. The drive takes about 3 to 3.5 hours." },
      { question: "Why is Noida better for an Agra trip than Delhi?", answer: "Noida is closer to the Yamuna Expressway entry point, saving 30-45 minutes compared to starting from central Delhi. You also avoid Delhi traffic." },
      { question: "What is the cost of Noida to Agra day trip?", answer: "An AC sedan costs Rs 4,500, SUV Rs 6,500, and Tempo Traveller Rs 12,000 for the round trip. All tolls and parking included." },
      { question: "Can you pick up from any Noida sector?", answer: "Yes, we pick up from all Noida sectors, Greater Noida, and Noida Extension. The pickup point is confirmed at the time of booking." },
      { question: "What is the best day to visit Taj Mahal from Noida?", answer: "Any day except Friday when the Taj Mahal is closed. Weekdays are less crowded. Saturday and Sunday mornings have more tourists." },
      { question: "Is Yamuna Expressway safe for early morning travel?", answer: "Yes, the Yamuna Expressway has 24/7 highway patrol, CCTV cameras, emergency phones, and well-lit toll plazas. It is very safe." }
    ]
  },

  "same-day-jaipur-tour-from-delhi": {
    slug: "same-day-jaipur-tour-from-delhi",
    heroImage: "/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg",
    title: "Same Day Jaipur Tour from Delhi",
    h1: "Same Day Jaipur Tour from Delhi",
    origin: "Delhi",
    destination: "Jaipur",
    distance: "280 km one way",
    totalDuration: "16-18 hours",
    driveTime: "4.5-5.5 hours one way",
    route: "NH48 (Delhi-Jaipur Expressway)",
    departureTime: "4:00-5:00 AM",
    returnTime: "9:00-11:00 PM",
    fares: { sedan: "6,000", suv: "8,000", tempo: "15,000" },
    itinerary: [
      { time: "4:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "4:15 AM", activity: "Drive to Jaipur via NH48", duration: "5 hours", icon: "route" },
      { time: "9:15 AM", activity: "Visit Amber Fort", duration: "2 hours", icon: "landmark" },
      { time: "11:30 AM", activity: "Photo stop at Jal Mahal", duration: "20 min", icon: "camera" },
      { time: "12:00 PM", activity: "Visit Hawa Mahal and City Palace", duration: "1.5 hours", icon: "landmark" },
      { time: "1:30 PM", activity: "Lunch at a Rajasthani restaurant", duration: "1 hour", icon: "coffee" },
      { time: "2:30 PM", activity: "Visit Jantar Mantar observatory", duration: "45 min", icon: "camera" },
      { time: "3:30 PM", activity: "Nahargarh Fort viewpoint (optional)", duration: "45 min", icon: "camera" },
      { time: "4:30 PM", activity: "Return drive to Delhi", duration: "5 hours", icon: "car" },
      { time: "9:30 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Amber Fort", desc: "Magnificent hilltop fort with stunning architecture, mirror palace, and panoramic views of Maota Lake.", img: "/images/sightseeing/Jaipur/amber_fort.jpg" },
      { name: "Jal Mahal", desc: "Iconic water palace sitting in the middle of Man Sagar Lake, beautiful for photographs.", img: "/images/sightseeing/Jaipur/Jal_Mahal.jpg" },
      { name: "Hawa Mahal", desc: "The Palace of Winds with its iconic 953-window pink sandstone facade, a Jaipur landmark.", img: "/images/sightseeing/Jaipur/Hawa_Mahal.jpg" },
      { name: "City Palace", desc: "Royal residence blending Rajasthani and Mughal architecture with museums and courtyards.", img: "/images/sightseeing/Jaipur/city_palace.jpg" },
      { name: "Jantar Mantar", desc: "UNESCO World Heritage astronomical observatory with the world's largest stone sundial.", img: "/images/sightseeing/Jaipur/jantar_mantar.jpg" }
    ],
    inclusions: ["AC cab round trip Delhi-Jaipur-Delhi", "Highway toll charges", "Parking at all monuments", "Driver allowance", "Fuel charges"],
    exclusions: ["Monument entry tickets", "Meals and refreshments", "Tour guide charges", "Elephant ride at Amber Fort", "Personal expenses"],
    bestTime: "October to March",
    tips: ["Amber Fort opens at 8 AM, reach early", "Carry sunscreen and hat in summer", "Jaipur is the Pink City -- explore the bazaars if time permits", "Book elephant ride at Amber Fort separately", "Carry cash for local shopping"],
    closedDay: "Holi day (some monuments)",
    description: `Explore the Pink City in a day with our same day Jaipur tour from Delhi, one of the most popular heritage day trips in North India. The 280 km drive via NH48 (Delhi-Jaipur Expressway) takes you from the national capital to the heart of Rajasthan, where centuries of Rajput royal heritage, grand forts, and vibrant bazaars await you. Triveni Cabs™ has operated this Delhi to Jaipur route for over 8 years, with thousands of satisfied customers and a 4.9-star Google rating that speaks to our commitment to quality.

The journey begins with an early morning pickup at 4:00-5:00 AM from any Delhi location -- hotels in Paharganj, Karol Bagh, Connaught Place, South Delhi, or directly from Delhi IGI Airport. The Delhi-Jaipur highway (NH48) is one of India's best-maintained national highways, featuring a smooth 6-lane road for most of the stretch. You pass through Manesar (35 km), Dharuhera (55 km), Neemrana (120 km -- home to the famous Neemrana Fort), Behror, and Shahpura before entering the Pink City. Our drivers make one strategic stop around Behror for fresh chai and breakfast at one of the highway's popular dhabas, where hot kachoris and samosas are a morning tradition.

Your Jaipur sightseeing begins with Amber Fort (also spelled Amer Fort), the most magnificent of Jaipur's hilltop fortifications. Located 11 km from the city center, this 16th-century fort built by Raja Man Singh I is a stunning blend of Hindu and Mughal architecture. Inside, you will find the breathtaking Sheesh Mahal (Hall of Mirrors), the ornate Ganesh Pol gateway, the Sukh Niwas with its ingenious air-conditioning system using water channels, and panoramic views of Maota Lake below. An optional elephant ride up the fort's cobblestone path is available (booked separately) though many visitors now prefer walking or taking a jeep ride.

From Amber Fort, a brief photo stop at Jal Mahal (Water Palace) en route to the city center captures one of Jaipur's most iconic images -- the five-storied palace sitting serenely in the middle of Man Sagar Lake, with the Aravalli hills as a backdrop. While visitors cannot enter the palace itself, the lakeside promenade and the surrounding Nahargarh hills make for spectacular photographs, especially when the palace is reflected in the still water.

In Jaipur's old city, you visit the legendary Hawa Mahal (Palace of Winds), whose stunning pink sandstone facade features 953 small windows (jharokhas) designed to allow royal women to observe street life without being seen. Just steps away is the City Palace, still partly occupied by the Jaipur royal family. The palace complex houses a museum with an extraordinary collection of royal garments, armory, paintings, and manuscripts. Adjacent to the City Palace stands Jantar Mantar, a UNESCO World Heritage astronomical observatory built by Maharaja Sawai Jai Singh II in 1734, featuring the world's largest stone sundial (Samrat Yantra) and 18 other astronomical instruments of remarkable precision.

Lunch is an experience in itself -- Jaipur's Rajasthani cuisine is legendary. We recommend trying the famous Dal Baati Churma, Laal Maas (spicy red meat curry), Ghevar (layered sweet), and Pyaaz Kachori at local favorites like LMB (Laxmi Mishthan Bhandar) on Johari Bazaar or the rooftop restaurants around Hawa Mahal. If time permits, a quick walk through Johari Bazaar (famous for Jaipur's gemstones and jewelry) or Bapu Bazaar (textiles, handicrafts, and juttis) adds a shopping dimension to your cultural tour.

For those with extra time, an optional drive up to Nahargarh Fort offers the most spectacular panoramic views of Jaipur city, especially breathtaking at sunset. The fort, built in 1734 along the Aravalli ridge above the city, provides a bird's-eye view of the entire Pink City laid out below, including Jal Mahal, the walled old city, and the modern suburbs beyond.

Triveni Cabs™ offers competitive fares for the Delhi to Jaipur day trip: Rs 6,000 for a comfortable AC sedan (Swift Dzire), Rs 8,000 for a spacious SUV (Innova/Ertiga), and Rs 15,000 for a Tempo Traveller for larger groups. All prices include highway toll charges on NH48, parking at all monuments, fuel, and driver allowance. Our fleet is GPS-tracked, regularly maintained, and sanitized. We also operate same-day Agra tours from Delhi, Delhi airport taxi services, and multi-day Rajasthan tour packages, making Triveni Cabs™ your one-stop travel partner for North India exploration.`,
    faqs: [
      { question: "Can I visit Jaipur in one day from Delhi?", answer: "Yes. The 280 km drive takes 4.5-5.5 hours each way. Starting at 4-5 AM gives you 5-6 hours of sightseeing in Jaipur." },
      { question: "How much does a Delhi to Jaipur day trip cost?", answer: "An AC sedan costs Rs 6,000, SUV Rs 8,000, and Tempo Traveller Rs 15,000 for the round trip including tolls and parking." },
      { question: "Which places can I visit in Jaipur in one day?", answer: "You can visit Amber Fort, Jal Mahal (photo stop), Hawa Mahal, City Palace, and Jantar Mantar. With extra time, Nahargarh Fort viewpoint can be added." },
      { question: "Is the Delhi-Jaipur highway good?", answer: "Yes, NH48 is a well-maintained national highway. The Delhi-Jaipur Expressway section is excellent with smooth 6-lane roads." },
      { question: "What is the best time to visit Jaipur?", answer: "October to March offers pleasant weather (15-25 degrees C). Summers (April-June) can be extremely hot (40-45 degrees C)." },
      { question: "Can we do shopping in Jaipur during the day trip?", answer: "Time is limited but you can do quick shopping at Johari Bazaar or Bapu Bazaar near Hawa Mahal during your city sightseeing." }
    ]
  },

  "same-day-mathura-vrindavan-from-delhi": {
    slug: "same-day-mathura-vrindavan-from-delhi",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Mathura Vrindavan Tour from Delhi",
    h1: "Same Day Mathura Vrindavan Tour from Delhi",
    origin: "Delhi",
    destination: "Mathura & Vrindavan",
    distance: "180 km one way",
    totalDuration: "12-14 hours",
    driveTime: "3-3.5 hours one way",
    route: "Yamuna Expressway",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:00-9:00 PM",
    fares: { sedan: "4,000", suv: "5,500", tempo: "10,000" },
    itinerary: [
      { time: "5:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "5:15 AM", activity: "Drive to Mathura via Yamuna Expressway", duration: "3 hours", icon: "route" },
      { time: "8:15 AM", activity: "Visit Shri Krishna Janmabhoomi Temple", duration: "1.5 hours", icon: "landmark" },
      { time: "10:00 AM", activity: "Dwarkadhish Temple", duration: "45 min", icon: "landmark" },
      { time: "11:00 AM", activity: "Visit Vishram Ghat on the Yamuna", duration: "30 min", icon: "camera" },
      { time: "11:30 AM", activity: "Drive to Vrindavan (15 km)", duration: "30 min", icon: "car" },
      { time: "12:00 PM", activity: "Visit Banke Bihari Temple", duration: "1 hour", icon: "landmark" },
      { time: "1:00 PM", activity: "Lunch", duration: "45 min", icon: "coffee" },
      { time: "2:00 PM", activity: "ISKCON Temple Vrindavan", duration: "1 hour", icon: "landmark" },
      { time: "3:00 PM", activity: "Prem Mandir", duration: "45 min", icon: "camera" },
      { time: "4:00 PM", activity: "Return drive to Delhi", duration: "3 hours", icon: "car" },
      { time: "7:00 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Shri Krishna Janmabhoomi", desc: "The sacred birthplace of Lord Krishna, one of the holiest Hindu pilgrimage sites in India.", img: "/images/sightseeing/Mathura_Vrindavan/Krishna_Janmabhoomi.jpg" },
      { name: "Dwarkadhish Temple", desc: "Ornate temple dedicated to Lord Krishna with intricate carvings and vibrant festivities." },
      { name: "Banke Bihari Temple", desc: "Famous Vrindavan temple known for its enchanting deity and unique curtain darshan tradition.", img: "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg" },
      { name: "ISKCON Temple Vrindavan", desc: "Grand temple complex with beautiful architecture, spiritual programs, and vegetarian prasadam.", img: "/images/sightseeing/Mathura_Vrindavan/ISKCON_Vrindavan.jpg" },
      { name: "Prem Mandir", desc: "Stunning white marble temple illuminated at night, depicting scenes from Lord Krishna's life.", img: "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg" }
    ],
    inclusions: ["AC cab round trip Delhi-Mathura-Vrindavan-Delhi", "Yamuna Expressway toll", "Parking at all temples", "Driver allowance", "Fuel charges"],
    exclusions: ["Temple donations/offerings", "Meals and refreshments", "Guide charges", "Personal expenses", "Pooja items"],
    bestTime: "Year-round (festivals: Holi, Janmashtami are peak)",
    tips: ["Dress modestly for temple visits", "Remove shoes before entering temples", "Holi in Mathura-Vrindavan is world famous", "Janmashtami (August) draws huge crowds", "Carry small change for offerings"],
    closedDay: "None (temples open daily)",
    description: `Embark on a deeply spiritual journey with our same day Mathura Vrindavan tour from Delhi, the most popular pilgrimage day trip from the national capital. The birthplace of Lord Krishna, Mathura and its twin city Vrindavan together form one of the seven most sacred Hindu pilgrimage circuits (Sapta Puri), easily reachable via the Yamuna Expressway in just 3 hours from Delhi. Triveni Cabs™ has transported over 4,000 devotees and tourists on this sacred route, earning a 4.9 Google rating and countless blessings from satisfied pilgrims.

The journey starts with pickup at 5:00-6:00 AM from your Delhi hotel, railway station, or any location across Delhi NCR including Noida, Gurgaon, and Faridabad. We take the Yamuna Expressway from the Greater Noida entry point, covering the 180 km to Mathura in approximately 3 hours. The expressway is one of India's safest and best-maintained highways, with 6 lanes, regular rest areas, fuel stations, and 24/7 highway patrol. Our drivers make a brief stop around the Jewar toll plaza area for tea and light breakfast at one of the clean highway rest stops.

Your Mathura sightseeing begins at Shri Krishna Janmabhoomi, the exact prison cell where Lord Krishna was born over 5,000 years ago. This sacred complex, located in the heart of Mathura, is one of the holiest sites in Hinduism. Security is strict -- mobile phones, bags, and electronic devices must be deposited at the cloakroom outside. Inside, you will see the ancient prison cell (garbha griha), the main temple with beautiful Krishna idols, and the surrounding courtyard that hosts grand celebrations during Janmashtami. Expect to spend about 1.5 hours here, including queue time.

Next, visit the ornate Dwarkadhish Temple, one of Mathura's most beautiful temples. Built in 1814 by Seth Gokuldas Parikh, this temple is dedicated to Lord Krishna as the King of Dwarka. The temple's intricately carved balconies, pillared halls, and vibrant paintings depicting Krishna's life are architectural highlights. The daily aarti ceremonies here are particularly moving. From Dwarkadhish Temple, a short walk brings you to Vishram Ghat, the most sacred of Mathura's 25 ghats along the Yamuna River, where Lord Krishna is believed to have rested after slaying the tyrant King Kansa. The evening aarti here rivals that of Varanasi's ghats in its spiritual intensity.

After Mathura, you drive 15 km northeast to Vrindavan, the land of Lord Krishna's childhood pastimes. Your first stop is Banke Bihari Temple, the most famous and visited temple in Vrindavan. Built in 1864 by Swami Haridas, this temple is known for its unique "jhanki" darshan -- the curtain before the deity is periodically drawn and reopened rather than remaining open continuously, as it is believed that Krishna's beauty is so mesmerizing that one cannot look away. The temple lanes are narrow and can be crowded, so our driver parks at the designated parking area near the temple approach road.

Lunch in Vrindavan is a pure vegetarian affair -- the entire city is vegetarian and alcohol-free. We recommend the ISKCON Temple's prasadam hall for a delicious, hygienic meal, or one of the restaurants near Banke Bihari Temple serving excellent North Indian vegetarian cuisine. After lunch, visit the grand ISKCON Temple (Sri Krishna-Balaram Mandir), founded by A.C. Bhaktivedanta Swami Prabhupada in 1975. This temple complex features beautiful marble architecture, serene gardens, a museum showcasing Krishna consciousness philosophy, and a bakery offering delicious prasadam sweets.

Your final Vrindavan stop is the spectacular Prem Mandir (Temple of Love), inaugurated in 2012 after 12 years of construction. This magnificent white Italian marble temple, built by Jagadguru Kripalu Maharaj, depicts scenes from Lord Krishna's life through intricate carvings and life-size tableaux. If your schedule allows an evening visit, the Prem Mandir light show at dusk is truly magical -- the entire marble structure is illuminated in changing colors of pink, blue, green, and gold, creating an ethereal atmosphere.

Triveni Cabs™ offers the most affordable Mathura Vrindavan day trip from Delhi: Rs 4,000 for an AC sedan (Swift Dzire), Rs 5,500 for a spacious SUV (Innova/Ertiga), and Rs 10,000 for a Tempo Traveller for groups. All prices include Yamuna Expressway toll, parking at all temples, fuel, and driver allowance. Our drivers are not just chauffeurs -- they are familiar with every temple's parking spots, darshan timings, and the narrow lanes of Vrindavan's temple district. We also offer same-day Agra tours from Delhi, combined Agra-Mathura packages, and one-way cab services from Delhi to Mathura for your convenience.`,
    faqs: [
      { question: "How far is Mathura from Delhi?", answer: "Mathura is approximately 180 km from Delhi via the Yamuna Expressway. The drive takes about 3 to 3.5 hours." },
      { question: "Can I visit both Mathura and Vrindavan in one day?", answer: "Yes, both cities are just 15 km apart. Our itinerary covers the major temples in both cities comfortably in a single day." },
      { question: "What is the cost of Delhi to Mathura Vrindavan day trip?", answer: "An AC sedan costs Rs 4,000, SUV Rs 5,500, and Tempo Traveller Rs 10,000 for the round trip with all tolls and parking included." },
      { question: "What is the best time to visit Mathura Vrindavan?", answer: "Temples are open year-round. Holi (March) and Janmashtami (August) are the most festive times but also the most crowded." },
      { question: "Is Vrindavan included in the Mathura tour?", answer: "Yes, our standard itinerary covers both Mathura (Krishna Janmabhoomi, Dwarkadhish) and Vrindavan (Banke Bihari, ISKCON, Prem Mandir)." },
      { question: "Are there any dress code rules for temples?", answer: "Yes, dress modestly covering shoulders and knees. Remove shoes before entering temples. Some temples restrict mobile phones and cameras." }
    ]
  },

  "same-day-mathura-vrindavan-from-agra": {
    slug: "same-day-mathura-vrindavan-from-agra",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Mathura Vrindavan Tour from Agra",
    h1: "Same Day Mathura Vrindavan Tour from Agra",
    origin: "Agra",
    destination: "Mathura & Vrindavan",
    distance: "58 km one way",
    totalDuration: "8-10 hours",
    driveTime: "1-1.5 hours one way",
    route: "NH19 via National Highway",
    departureTime: "7:00-8:00 AM",
    returnTime: "5:00-6:00 PM",
    fares: { sedan: "2,500", suv: "3,500", tempo: "7,000" },
    itinerary: [
      { time: "7:00 AM", activity: "Pickup from Agra hotel", duration: "15 min", icon: "car" },
      { time: "7:15 AM", activity: "Drive to Mathura via NH19", duration: "1 hour", icon: "route" },
      { time: "8:30 AM", activity: "Visit Shri Krishna Janmabhoomi Temple", duration: "1.5 hours", icon: "landmark" },
      { time: "10:00 AM", activity: "Dwarkadhish Temple", duration: "45 min", icon: "landmark" },
      { time: "11:00 AM", activity: "Vishram Ghat", duration: "30 min", icon: "camera" },
      { time: "11:30 AM", activity: "Drive to Vrindavan", duration: "30 min", icon: "car" },
      { time: "12:00 PM", activity: "Banke Bihari Temple", duration: "1 hour", icon: "landmark" },
      { time: "1:00 PM", activity: "Lunch at Vrindavan", duration: "45 min", icon: "coffee" },
      { time: "2:00 PM", activity: "ISKCON Temple", duration: "1 hour", icon: "landmark" },
      { time: "3:00 PM", activity: "Prem Mandir", duration: "45 min", icon: "camera" },
      { time: "4:00 PM", activity: "Return drive to Agra", duration: "1 hour", icon: "car" },
      { time: "5:00 PM", activity: "Drop at Agra hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Shri Krishna Janmabhoomi", desc: "The sacred prison cell where Lord Krishna was born, surrounded by a grand temple complex.", img: "/images/sightseeing/Mathura_Vrindavan/Krishna_Janmabhoomi.jpg" },
      { name: "Dwarkadhish Temple", desc: "An intricately carved temple in the heart of Mathura with vibrant daily aarti ceremonies." },
      { name: "Banke Bihari Temple", desc: "Vrindavan's most visited temple known for its unique darshan where the curtain is periodically drawn.", img: "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg" },
      { name: "ISKCON Temple", desc: "A serene, grand temple with beautiful gardens, Krishna-Balarama deities, and peaceful ambiance.", img: "/images/sightseeing/Mathura_Vrindavan/ISKCON_Vrindavan.jpg" },
      { name: "Prem Mandir", desc: "A magnificent white marble temple that comes alive with colorful light shows in the evening.", img: "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg" }
    ],
    inclusions: ["AC cab round trip Agra-Mathura-Vrindavan-Agra", "Toll charges", "Parking at all temples", "Driver allowance", "Fuel charges"],
    exclusions: ["Temple donations", "Meals", "Guide charges", "Personal expenses", "Pooja items"],
    bestTime: "Year-round",
    tips: ["Mathura is just 58 km from Agra -- very convenient", "Visit Prem Mandir in the evening for the light show", "Combine with Agra sightseeing for a 2-day plan", "Carry modest clothing for temple visits", "Auto-rickshaws crowd temple lanes -- cab parking is available nearby"],
    closedDay: "None (temples open daily)",
    description: `Discover the holy twin cities of Mathura and Vrindavan on a convenient day trip from Agra, the most popular add-on excursion for travelers visiting the Taj Mahal. At just 58 km away via NH19, Mathura is the closest major pilgrimage destination from Agra, making this an ideal half-day or full-day tour that adds a deeply spiritual dimension to your Agra holiday. As an Agra-headquartered company, Triveni Cabs™ operates this route multiple times daily and knows every shortcut, parking spot, and temple timing along the way.

The drive from Agra to Mathura on NH19 (the old Grand Trunk Road section) takes about 1 to 1.5 hours. Departing from your Agra hotel at 7:00-8:00 AM, you head north through the Agra cantonment area, past the Agra-Mathura toll plaza, through the small town of Keetham (where the Sur Sarovar bird sanctuary is located), and into Mathura city. Our drivers navigate the busy Mathura city roads expertly, taking you directly to the parking area near Shri Krishna Janmabhoomi, the sacred birthplace of Lord Krishna.

Shri Krishna Janmabhoomi is the holiest site in Mathura. The prison cell (garbha griha) where Lord Krishna was born over 5,000 years ago is preserved within a grand temple complex. Security is very strict here -- all bags, mobile phones, cameras, and electronic devices must be deposited at the cloakroom facility outside the complex. Only your wallet and ID card are allowed inside. The darshan queue can take 30-60 minutes during peak times, so we recommend starting early. The temple complex also features multiple smaller shrines, a museum, and a garden area that depicts scenes from Krishna's birth story.

Your next Mathura stop is Dwarkadhish Temple, one of the city's most architecturally beautiful temples. Located near the Vishram Ghat, this 200-year-old temple dedicated to Lord Krishna as the King of Dwarka features intricately carved balconies, painted ceilings depicting Raas Leela and other Krishna pastimes, and a vibrant atmosphere during the daily aarti. Nearby, walk down to Vishram Ghat on the Yamuna River, the most sacred of Mathura's 25 ghats. According to legend, this is where Lord Krishna rested after defeating the demon king Kansa. The ghat is beautifully maintained, with steps leading down to the river, and the evening aarti here (around sunset) is a spectacular spiritual experience.

From Mathura, the 15 km drive to Vrindavan takes about 30 minutes through a road lined with temples and ashrams. Vrindavan is where Lord Krishna spent his childhood and youth, playing with the gopis and performing divine leelas. Your first stop is the legendary Banke Bihari Temple, Vrindavan's most visited shrine. The temple lanes are narrow and perpetually crowded, so our driver will park at the designated parking lot and guide you to the walking route. Inside, the unique "jhanki darshan" -- where the curtain before the deity is drawn and reopened every few seconds -- creates an atmosphere of intense devotion.

After a pure vegetarian lunch (the entire city of Vrindavan prohibits non-vegetarian food and alcohol), visit the grand ISKCON Temple (Sri Krishna-Balaram Mandir), known for its marble architecture, peaceful gardens, and international community of devotees. The temple's gift shop offers authentic prasadam sweets and Krishna-themed souvenirs. Your final stop is the magnificent Prem Mandir, a white Italian marble temple inaugurated in 2012. The temple's exterior is adorned with life-size carvings depicting Krishna's pastimes, and the interior houses beautifully decorated shrines. If your schedule allows a later return, the evening light show at Prem Mandir (starting at dusk) transforms the white marble into a cascade of rainbow colors.

This Agra to Mathura Vrindavan tour is one of our most affordable offerings: Rs 2,500 for an AC sedan, Rs 3,500 for an SUV, and Rs 7,000 for a Tempo Traveller. All prices include toll, parking at all temples, fuel, and driver allowance. For travelers looking to combine spiritual and historical experiences, Triveni Cabs™ also offers same-day Agra sightseeing tours, Fatehpur Sikri tours from Agra, and multi-day packages covering the Delhi-Agra-Mathura circuit. Book through our website or call us at 7668570551 for instant confirmation.`,
    faqs: [
      { question: "How far is Mathura from Agra?", answer: "Mathura is just 58 km from Agra, about 1 to 1.5 hours by road via NH19." },
      { question: "What is the cost of Agra to Mathura Vrindavan tour?", answer: "An AC sedan costs Rs 2,500, SUV Rs 3,500, and Tempo Traveller Rs 7,000 for the round trip." },
      { question: "Can I do Mathura Vrindavan as a half-day trip from Agra?", answer: "Yes, you can cover the main temples in 6-7 hours. Start at 7 AM and return by 2-3 PM." },
      { question: "Is this tour good for families with children?", answer: "Absolutely. Prem Mandir and ISKCON Temple are especially enjoyable for families. The light show at Prem Mandir is a visual treat." },
      { question: "Can I combine this with Agra sightseeing?", answer: "For a one-day combination, it would be tight. We recommend separate days for Agra sightseeing and Mathura-Vrindavan." },
      { question: "What food options are available?", answer: "Vrindavan has excellent vegetarian restaurants. ISKCON Temple serves delicious prasadam. Mathura is famous for its pedas (milk sweets)." }
    ]
  },

  "same-day-haridwar-from-delhi": {
    slug: "same-day-haridwar-from-delhi",
    heroImage: "/images/sightseeing/Haridwar/Haridwar_hero_section.jpg",
    title: "Same Day Haridwar Tour from Delhi",
    h1: "Same Day Haridwar Tour from Delhi",
    origin: "Delhi",
    destination: "Haridwar",
    distance: "230 km one way",
    totalDuration: "14-16 hours",
    driveTime: "4.5-5.5 hours one way",
    route: "NH334 via Meerut-Muzaffarnagar",
    departureTime: "4:00-5:00 AM",
    returnTime: "8:00-10:00 PM",
    fares: { sedan: "5,000", suv: "7,000", tempo: "13,000" },
    itinerary: [
      { time: "4:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "4:15 AM", activity: "Drive to Haridwar via NH334", duration: "5 hours", icon: "route" },
      { time: "9:15 AM", activity: "Visit Har Ki Pauri ghat", duration: "1.5 hours", icon: "landmark" },
      { time: "11:00 AM", activity: "Mansa Devi Temple (cable car)", duration: "1.5 hours", icon: "landmark" },
      { time: "12:30 PM", activity: "Lunch at local restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Chandi Devi Temple", duration: "1.5 hours", icon: "landmark" },
      { time: "3:00 PM", activity: "Maya Devi Temple and local exploration", duration: "1 hour", icon: "camera" },
      { time: "4:00 PM", activity: "Evening Ganga Aarti at Har Ki Pauri", duration: "1 hour", icon: "landmark" },
      { time: "5:00 PM", activity: "Return drive to Delhi", duration: "5 hours", icon: "car" },
      { time: "10:00 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Har Ki Pauri", desc: "The most sacred ghat in Haridwar where the evening Ganga Aarti is a mesmerizing spiritual experience.", img: "/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg" },
      { name: "Mansa Devi Temple", desc: "Hilltop temple accessible by cable car offering panoramic views of Haridwar and the Ganges.", img: "/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg" },
      { name: "Chandi Devi Temple", desc: "Ancient temple atop Neel Parvat hill, reachable by ropeway, dedicated to Goddess Chandi.", img: "/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg" },
      { name: "Maya Devi Temple", desc: "One of the Shakti Peeths, this ancient temple is among the holiest shrines in Haridwar." }
    ],
    inclusions: ["AC cab round trip Delhi-Haridwar-Delhi", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Temple donations", "Cable car/ropeway tickets", "Meals", "Guide charges", "Personal expenses"],
    bestTime: "Year-round (Kanwar Yatra in July-August is peak)",
    tips: ["Evening Ganga Aarti at Har Ki Pauri starts at sunset", "Carry minimal belongings to ghats", "Leather items not allowed near temples", "Haridwar is a holy vegetarian city", "Cable car tickets for Mansa Devi can have long queues"],
    closedDay: "None",
    description: `Experience the profound spiritual energy of Haridwar with our same day tour from Delhi, the most popular spiritual day trip from the national capital. Situated on the banks of the sacred River Ganges at the very point where it emerges from the Himalayan foothills onto the Indo-Gangetic plains, Haridwar is one of the seven holiest cities (Sapta Puri) in Hinduism and the ancient gateway to the Char Dham pilgrimage of Uttarakhand. Triveni Cabs™ has been serving this Delhi-Haridwar route for over 7 years, with a 4.9 Google rating and over 3,000 happy pilgrims who have made this sacred journey with us.

The 230 km drive from Delhi to Haridwar via NH334 takes you through some of western UP's most historically significant towns. Departing from your Delhi hotel at 4:00-5:00 AM -- we pick up from all areas including Paharganj, Karol Bagh, Connaught Place, South Delhi, Noida, and IGI Airport -- you cross the Delhi-Meerut Expressway (one of India's newest expressways, completed in 2024), pass through the industrial town of Meerut (75 km), continue through the sugarcane fields of Muzaffarnagar (130 km), and traverse Roorkee (170 km, home to one of Asia's oldest engineering colleges, IIT Roorkee) before reaching Haridwar. The highway is well-maintained with multiple toll plazas, fuel stations, and rest areas. Our drivers make one strategic stop near Muzaffarnagar for morning chai and parathas at a roadside dhaba.

Your first stop in Haridwar is the legendary Har Ki Pauri, the most sacred ghat in the city and one of the holiest bathing spots in all of India. "Har Ki Pauri" literally means "Footsteps of God," as it is believed that Lord Vishnu left his footprint here. The ghat is maintained by the Ganga Sabha, and the waters here are remarkably clean compared to downstream stretches of the Ganges. Many pilgrims take a holy dip (snaan) in the sacred waters -- if you wish to do so, our driver can help you find a changing room facility nearby. The ghat complex extends along the river with ghats for both bathing and the famous aarti ceremony.

Next, you ascend to Mansa Devi Temple, one of the most revered Shakti Peeths in North India. Located atop Bilwa Parvat (hill), the temple is accessible via a cable car (ropeway) operated by USDMA, with tickets costing approximately Rs 130 for a round trip. The cable car ride itself offers stunning aerial views of Haridwar's temples, the Ganges flowing through the city, and the surrounding hills. Mansa Devi is the "wish-fulfilling" goddess -- devotees tie sacred threads to the temple tree and return to untie them when their wishes are granted. After Mansa Devi, many visitors also take the ropeway to Chandi Devi Temple on Neel Parvat, another important Shakti Peeth perched on a hill across the city, offering equally spectacular views.

Between temple visits, explore the ancient Maya Devi Temple, one of the original Shakti Peeths believed to be where Goddess Sati's heart and navel fell. This temple, one of the oldest in Haridwar, is located in the heart of the bazaar area and is surrounded by shops selling pooja items, rudraksha beads, and religious souvenirs. The lanes around the temple are fascinating to walk through, offering a glimpse into Haridwar's vibrant spiritual marketplace.

Lunch in Haridwar is a strictly vegetarian affair -- the city prohibits all non-vegetarian food and alcohol. The best dining options are along the main bazaar and near Har Ki Pauri. We recommend Hoshiyar Puri for its famous chole bhature and aloo puri, or Mohan Ji Puri Wale for traditional thalis. Haridwar is also known for its delicious sweets -- try the malpua and rabri from shops near Moti Bazaar. The food here is fresh, affordable, and cooked with devotion.

The highlight of any Haridwar visit is the mesmerizing Ganga Aarti at Har Ki Pauri, held every evening at sunset (typically 6:00-7:00 PM depending on the season). Thousands of devotees gather as priests perform an elaborate fire ceremony with large brass lamps, accompanied by devotional chanting and the ringing of temple bells. The sight of floating diyas (oil lamps) on the Ganges, the fragrance of incense and camphor, and the collective spiritual energy of thousands of devotees creates a transcendent experience. Our tour is specifically timed so you arrive back at Har Ki Pauri by 4:30-5:00 PM to secure a good viewing spot before the aarti begins.

Triveni Cabs™ offers competitive pricing for the Delhi to Haridwar day trip: Rs 5,000 for an AC sedan (Swift Dzire), Rs 7,000 for an SUV (Innova/Ertiga), and Rs 13,000 for a Tempo Traveller. All prices include NH334 toll charges, parking, fuel, and driver allowance. For those wanting to cover more ground, we also offer a combined Haridwar-Rishikesh day trip from Delhi, as well as one-way cabs to Haridwar and multi-day Char Dham pilgrimage packages. Contact us at 7668570551 to book your spiritual journey today.`,
    faqs: [
      { question: "How far is Haridwar from Delhi?", answer: "Haridwar is approximately 230 km from Delhi. The drive takes about 4.5 to 5.5 hours via NH334 through Meerut." },
      { question: "What is the cost of Delhi to Haridwar day trip?", answer: "An AC sedan costs Rs 5,000, SUV Rs 7,000, and Tempo Traveller Rs 13,000 for the round trip with all tolls included." },
      { question: "Can I see the Ganga Aarti during a day trip?", answer: "Yes, our itinerary is planned so you can attend the evening Ganga Aarti at Har Ki Pauri (around sunset) before starting the return drive." },
      { question: "Is Haridwar vegetarian only?", answer: "Yes, Haridwar is a holy city and only vegetarian food is served. Alcohol is also prohibited within the city limits." },
      { question: "Can I take a holy dip in the Ganges?", answer: "Absolutely. Har Ki Pauri ghat has designated bathing areas. Carry a change of clothes and a small towel." },
      { question: "What time does the Ganga Aarti start?", answer: "The Ganga Aarti at Har Ki Pauri starts at sunset, typically 6:00-7:00 PM depending on the season." }
    ]
  },

  "same-day-haridwar-rishikesh-from-delhi": {
    slug: "same-day-haridwar-rishikesh-from-delhi",
    heroImage: "/images/sightseeing/Haridwar/Haridwar_hero_section.jpg",
    title: "Same Day Haridwar Rishikesh Tour from Delhi",
    h1: "Same Day Haridwar Rishikesh Tour from Delhi",
    origin: "Delhi",
    destination: "Haridwar & Rishikesh",
    distance: "250 km one way",
    totalDuration: "16-18 hours",
    driveTime: "5-6 hours one way",
    route: "NH334 via Meerut",
    departureTime: "3:00-4:00 AM",
    returnTime: "9:00-11:00 PM",
    fares: { sedan: "5,500", suv: "7,500", tempo: "14,000" },
    itinerary: [
      { time: "3:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "3:15 AM", activity: "Drive to Haridwar via NH334", duration: "5 hours", icon: "route" },
      { time: "8:15 AM", activity: "Har Ki Pauri ghat and holy dip", duration: "1 hour", icon: "landmark" },
      { time: "9:30 AM", activity: "Mansa Devi Temple (cable car)", duration: "1 hour", icon: "landmark" },
      { time: "10:30 AM", activity: "Drive to Rishikesh (25 km)", duration: "40 min", icon: "car" },
      { time: "11:15 AM", activity: "Lakshman Jhula and Ram Jhula", duration: "1.5 hours", icon: "camera" },
      { time: "12:45 PM", activity: "Lunch at Rishikesh cafe", duration: "45 min", icon: "coffee" },
      { time: "1:30 PM", activity: "Triveni Ghat and Beatles Ashram area", duration: "1 hour", icon: "camera" },
      { time: "2:30 PM", activity: "Parmarth Niketan Ashram", duration: "45 min", icon: "landmark" },
      { time: "3:30 PM", activity: "Return to Haridwar for Ganga Aarti", duration: "40 min", icon: "car" },
      { time: "4:30 PM", activity: "Evening Ganga Aarti at Har Ki Pauri", duration: "1 hour", icon: "landmark" },
      { time: "5:30 PM", activity: "Return drive to Delhi", duration: "5 hours", icon: "car" },
      { time: "10:30 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Har Ki Pauri, Haridwar", desc: "The holiest ghat in Haridwar with sacred Ganga waters and the magnificent evening aarti ceremony.", img: "/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg" },
      { name: "Mansa Devi Temple", desc: "Wish-fulfilling temple atop Bilwa Parvat, accessible by cable car with stunning aerial views.", img: "/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg" },
      { name: "Lakshman Jhula", desc: "Iconic iron suspension bridge over the Ganges in Rishikesh, a symbol of the city.", img: "/images/sightseeing/Rishikesh/Laxman_Jhula.jpg" },
      { name: "Ram Jhula", desc: "Another famous suspension bridge near ashrams and temples with Ganga views.", img: "/images/sightseeing/Rishikesh/Ram_Jhula.jpg" },
      { name: "Parmarth Niketan", desc: "One of the largest ashrams in Rishikesh on the Ganges bank, known for yoga and evening aarti." }
    ],
    inclusions: ["AC cab round trip Delhi-Haridwar-Rishikesh-Delhi", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Temple donations", "Cable car tickets", "Meals", "River rafting", "Guide charges", "Personal expenses"],
    bestTime: "Year-round (avoid heavy monsoon July-August for Rishikesh)",
    tips: ["Start very early to cover both cities", "Rishikesh has great cafes near Lakshman Jhula", "Carry modest clothing for temples", "River rafting needs separate booking (not included)", "Return via Haridwar for Ganga Aarti timing"],
    closedDay: "None",
    description: `Combine spirituality and adventure with our same day Haridwar Rishikesh tour from Delhi. This comprehensive day trip covers two of Uttarakhand's most iconic destinations -- the holy city of Haridwar and the yoga capital of the world, Rishikesh.

Starting from Delhi in the early morning, you first visit Haridwar's sacred ghats and hilltop temples. Then drive 25 km to Rishikesh to explore its famous suspension bridges, riverside ashrams, and vibrant cafe culture. Return to Haridwar in time for the unforgettable Ganga Aarti.

This is a long but incredibly rewarding day trip that gives you the best of both spiritual Haridwar and adventurous Rishikesh in a single day.`,
    faqs: [
      { question: "Can I visit both Haridwar and Rishikesh in one day from Delhi?", answer: "Yes, but it is a long day (16-18 hours). Starting at 3-4 AM is essential. Haridwar and Rishikesh are only 25 km apart." },
      { question: "What is the cost of Haridwar-Rishikesh day trip from Delhi?", answer: "An AC sedan costs Rs 5,500, SUV Rs 7,500, and Tempo Traveller Rs 14,000 for the round trip." },
      { question: "Is river rafting possible during this day trip?", answer: "Time is limited, but a short 9 km rafting session in Rishikesh can be arranged if you skip some sightseeing. Rafting costs extra." },
      { question: "What is the distance between Haridwar and Rishikesh?", answer: "Haridwar and Rishikesh are about 25 km apart, approximately 40 minutes by road." },
      { question: "Which should I visit first, Haridwar or Rishikesh?", answer: "Our itinerary starts with Haridwar morning temples, then Rishikesh midday, then returns to Haridwar for the evening Ganga Aarti." },
      { question: "What is the Beatles Ashram in Rishikesh?", answer: "The Maharishi Mahesh Yogi Ashram where The Beatles stayed in 1968. It is now open as a museum and heritage site." }
    ]
  },

  "same-day-shimla-from-chandigarh": {
    slug: "same-day-shimla-from-chandigarh",
    heroImage: "/images/sightseeing/Shimla/shimla_hero_section.jpg",
    title: "Same Day Shimla Tour from Chandigarh",
    h1: "Same Day Shimla Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Shimla",
    distance: "120 km one way",
    totalDuration: "12-14 hours",
    driveTime: "3-4 hours one way",
    route: "NH5 via Pinjore, Solan",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:00-9:00 PM",
    fares: { sedan: "3,500", suv: "5,000", tempo: "10,000" },
    itinerary: [
      { time: "5:00 AM", activity: "Pickup from Chandigarh hotel/location", duration: "15 min", icon: "car" },
      { time: "5:15 AM", activity: "Scenic drive to Shimla via NH5", duration: "3.5 hours", icon: "route" },
      { time: "8:45 AM", activity: "Visit The Ridge and Christ Church", duration: "1 hour", icon: "camera" },
      { time: "10:00 AM", activity: "Walk along Mall Road", duration: "1 hour", icon: "camera" },
      { time: "11:00 AM", activity: "Visit Jakhoo Temple", duration: "1 hour", icon: "landmark" },
      { time: "12:00 PM", activity: "Lunch at Mall Road restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:00 PM", activity: "Kufri excursion (optional)", duration: "2 hours", icon: "camera" },
      { time: "3:00 PM", activity: "Shopping at Lakkar Bazaar", duration: "45 min", icon: "camera" },
      { time: "4:00 PM", activity: "Return drive to Chandigarh", duration: "3.5 hours", icon: "car" },
      { time: "7:30 PM", activity: "Drop at Chandigarh hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "The Ridge", desc: "Shimla's iconic open space with panoramic Himalayan views and the historic Christ Church.", img: "/images/sightseeing/Shimla/the ridge shimla.jpg" },
      { name: "Mall Road", desc: "The vibrant heart of Shimla with colonial-era buildings, shops, restaurants, and cafes.", img: "/images/sightseeing/Shimla/Mall_Road.jpg" },
      { name: "Jakhoo Temple", desc: "Hilltop temple dedicated to Lord Hanuman with a 108-ft statue and stunning views.", img: "/images/sightseeing/Shimla/jakhoo_temple.jpg" },
      { name: "Kufri", desc: "A small hill station 16 km from Shimla known for horse riding, skiing, and nature walks.", img: "/images/sightseeing/Kufri/kufri_hero_section.jpg" },
      { name: "Lakkar Bazaar", desc: "Famous market for wooden crafts, toys, and souvenirs unique to Shimla." }
    ],
    inclusions: ["AC cab round trip Chandigarh-Shimla-Chandigarh", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Kufri horse riding charges", "Meals", "Shopping expenses", "Guide charges", "Personal expenses"],
    bestTime: "March to June (summer), December-January (snow)",
    tips: ["Hill roads have hairpin bends -- our drivers are experienced", "Carry a light jacket even in summer", "Kufri adds 2 hours to the trip", "Mall Road is pedestrian-only -- park at the lift", "Winter snowfall makes roads slippery"],
    closedDay: "None",
    description: `Escape to the Queen of Hills with our same day Shimla tour from Chandigarh. At just 120 km, Shimla is the perfect day trip from Chandigarh, offering cool mountain air, colonial charm, and breathtaking Himalayan views.

The drive itself is scenic, winding through pine forests and apple orchards via Pinjore and Solan. Once in Shimla, explore the iconic Ridge, walk along the bustling Mall Road, visit the Jakhoo Temple, and optionally drive to the adventure haven of Kufri.

Our experienced hill drivers navigate the winding mountain roads with ease, ensuring your safety and comfort throughout the journey. Shimla's pleasant climate makes this a perfect getaway in any season.`,
    faqs: [
      { question: "How far is Shimla from Chandigarh?", answer: "Shimla is approximately 120 km from Chandigarh. The drive takes 3 to 4 hours via NH5 through scenic hill roads." },
      { question: "What is the cost of Chandigarh to Shimla day trip?", answer: "An AC sedan costs Rs 3,500, SUV Rs 5,000, and Tempo Traveller Rs 10,000 for the round trip." },
      { question: "Is the Chandigarh-Shimla road safe?", answer: "Yes, NH5 is well-maintained. Our drivers are experienced with hill driving and know every curve of the route." },
      { question: "Can I visit Kufri during a day trip?", answer: "Yes, Kufri is 16 km from Shimla. It adds about 2 hours to the tour but is worth it for the views and activities." },
      { question: "What is the best season to visit Shimla?", answer: "March-June for pleasant weather, December-January for snowfall. Avoid monsoon (July-September) due to landslide risks." },
      { question: "Is there snowfall in Shimla?", answer: "Yes, Shimla gets snowfall typically in December and January. Snow-covered Shimla is magical but roads can be challenging." }
    ]
  },

  "same-day-amritsar-from-chandigarh": {
    slug: "same-day-amritsar-from-chandigarh",
    heroImage: "/images/sightseeing/Amritsar/Amristar_hero_section.jpg",
    title: "Same Day Amritsar Tour from Chandigarh",
    h1: "Same Day Amritsar Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Amritsar",
    distance: "230 km one way",
    totalDuration: "14-16 hours",
    driveTime: "4-4.5 hours one way",
    route: "NH44 (Grand Trunk Road)",
    departureTime: "4:00-5:00 AM",
    returnTime: "9:00-10:00 PM",
    fares: { sedan: "5,000", suv: "7,000", tempo: "13,000" },
    itinerary: [
      { time: "4:00 AM", activity: "Pickup from Chandigarh hotel/location", duration: "15 min", icon: "car" },
      { time: "4:15 AM", activity: "Drive to Amritsar via NH44", duration: "4 hours", icon: "route" },
      { time: "8:15 AM", activity: "Visit Golden Temple (Harmandir Sahib)", duration: "2.5 hours", icon: "landmark" },
      { time: "11:00 AM", activity: "Visit Jallianwala Bagh memorial", duration: "1 hour", icon: "landmark" },
      { time: "12:00 PM", activity: "Lunch -- Amritsari Kulcha and Lassi", duration: "1 hour", icon: "coffee" },
      { time: "1:00 PM", activity: "Explore old city and Partition Museum", duration: "1.5 hours", icon: "camera" },
      { time: "2:30 PM", activity: "Drive to Wagah Border (30 km)", duration: "45 min", icon: "car" },
      { time: "3:30 PM", activity: "Wagah Border ceremony (starts ~4:30 PM)", duration: "2 hours", icon: "landmark" },
      { time: "5:30 PM", activity: "Return drive to Chandigarh", duration: "4 hours", icon: "car" },
      { time: "9:30 PM", activity: "Drop at Chandigarh hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Golden Temple (Harmandir Sahib)", desc: "The holiest shrine in Sikhism, a stunning gold-covered temple set in the sacred Amrit Sarovar pool.", img: "/images/sightseeing/Amritsar/Golden_Temple.jpg" },
      { name: "Jallianwala Bagh", desc: "Historic memorial garden commemorating the 1919 massacre, a moving tribute to India's freedom struggle.", img: "/images/sightseeing/Amritsar/Jallianwala_Bagh.jpg" },
      { name: "Wagah Border", desc: "India-Pakistan border where the dramatic flag-lowering ceremony takes place every evening.", img: "/images/sightseeing/Amritsar/Wagah_Border.jpg" },
      { name: "Partition Museum", desc: "India's first museum documenting the 1947 Partition, housed in the historic Town Hall building.", img: "/images/sightseeing/Amritsar/Partition_Museum.jpg" }
    ],
    inclusions: ["AC cab round trip Chandigarh-Amritsar-Chandigarh", "Toll charges (NH44)", "Parking", "Wagah Border transfer", "Driver allowance", "Fuel"],
    exclusions: ["Meals", "Guide charges", "Personal expenses", "Camera charges at museums"],
    bestTime: "October to March",
    tips: ["Reach Wagah Border by 3:30 PM for good seats", "Golden Temple is open 24 hours", "Cover your head at the Golden Temple (free scarves available)", "Try Amritsari kulcha at Kesar Da Dhaba", "Leave footwear at designated counters"],
    closedDay: "None (Golden Temple open 24/7)",
    description: `Visit the Golden Temple and Wagah Border in a single day with our same day Amritsar tour from Chandigarh. The 230 km drive on the historic Grand Trunk Road (NH44) brings you to one of India's most spiritually powerful and historically significant cities.

The Golden Temple (Harmandir Sahib) is a sight that transcends religion -- its gold-plated dome reflected in the sacred pool is one of the most beautiful views in India. Combined with the solemn Jallianwala Bagh and the patriotic Wagah Border ceremony, this day trip is an emotional and inspiring experience.

Our itinerary is carefully timed so you can visit the Golden Temple in the morning calm, enjoy Amritsari cuisine for lunch, and reach Wagah Border in time for the flag-lowering ceremony.`,
    faqs: [
      { question: "How far is Amritsar from Chandigarh?", answer: "Amritsar is approximately 230 km from Chandigarh. The drive takes 4 to 4.5 hours via NH44." },
      { question: "What is the cost of Chandigarh to Amritsar day trip?", answer: "An AC sedan costs Rs 5,000, SUV Rs 7,000, and Tempo Traveller Rs 13,000 with tolls and parking included." },
      { question: "Can I see the Wagah Border ceremony during a day trip?", answer: "Yes, our itinerary includes the Wagah Border ceremony. We time the visit so you reach by 3:30 PM for good seating." },
      { question: "Is the Golden Temple free to visit?", answer: "Yes, the Golden Temple has no entry fee. It is open 24 hours. Free langar (community meal) is served to all visitors." },
      { question: "What should I wear to the Golden Temple?", answer: "Dress modestly and cover your head. Free head coverings are available at the entrance. Remove shoes at the designated area." },
      { question: "What time does the Wagah Border ceremony start?", answer: "The ceremony typically starts around 4:30-5:00 PM (varies by season). Arrive by 3:30 PM for seating." }
    ]
  },

  "same-day-fatehpur-sikri-from-agra": {
    slug: "same-day-fatehpur-sikri-from-agra",
    heroImage: "/images/sightseeing/Fatehpur_Sikri/Fatehpur_Sikri_hero_section.jpg",
    title: "Same Day Fatehpur Sikri Tour from Agra",
    h1: "Same Day Fatehpur Sikri Tour from Agra",
    origin: "Agra",
    destination: "Fatehpur Sikri",
    distance: "40 km one way",
    totalDuration: "5-6 hours",
    driveTime: "45 min-1 hour one way",
    route: "NH21 towards Jaipur",
    departureTime: "8:00-9:00 AM",
    returnTime: "2:00-3:00 PM",
    fares: { sedan: "1,800", suv: "2,500", tempo: "5,000" },
    itinerary: [
      { time: "8:00 AM", activity: "Pickup from Agra hotel", duration: "15 min", icon: "car" },
      { time: "8:15 AM", activity: "Drive to Fatehpur Sikri via NH21", duration: "45 min", icon: "route" },
      { time: "9:00 AM", activity: "Visit Buland Darwaza (world's tallest gate)", duration: "30 min", icon: "landmark" },
      { time: "9:30 AM", activity: "Jama Masjid and Salim Chishti Tomb", duration: "1 hour", icon: "landmark" },
      { time: "10:30 AM", activity: "Panch Mahal and Royal Palace Complex", duration: "1.5 hours", icon: "camera" },
      { time: "12:00 PM", activity: "Diwan-i-Khas and Diwan-i-Am", duration: "45 min", icon: "landmark" },
      { time: "12:45 PM", activity: "Lunch at local restaurant", duration: "45 min", icon: "coffee" },
      { time: "1:30 PM", activity: "Return drive to Agra", duration: "45 min", icon: "car" },
      { time: "2:15 PM", activity: "Drop at Agra hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Buland Darwaza", desc: "The Gate of Magnificence, standing 54 meters high -- the tallest gateway in the world.", img: "/images/sightseeing/Fatehpur_Sikri/Buland_Darwaza.jpg" },
      { name: "Tomb of Salim Chishti", desc: "Exquisite white marble tomb with intricate jali (lattice) screens inside the Jama Masjid courtyard.", img: "/images/sightseeing/Fatehpur_Sikri/Salim_Chishti_Tomb.jpg" },
      { name: "Panch Mahal", desc: "Five-storied palatial structure with 176 columns, each floor smaller than the one below.", img: "/images/sightseeing/Fatehpur_Sikri/Panch_Mahal.jpg" },
      { name: "Diwan-i-Khas", desc: "The Hall of Private Audience with a unique central pillar and four connecting walkways." }
    ],
    inclusions: ["AC cab round trip Agra-Fatehpur Sikri-Agra", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Monument entry tickets (Rs 50 Indian / Rs 610 Foreign)", "Guide charges", "Meals", "Personal expenses"],
    bestTime: "October to March",
    tips: ["Visit early morning to avoid heat and crowds", "Hire a local guide for the best experience (Rs 300-500)", "Buland Darwaza has steep steps -- wear comfortable shoes", "The ghost city story makes it fascinating", "Combine with Agra sightseeing for a full day"],
    closedDay: "None",
    description: `Explore the magnificent ghost city of Fatehpur Sikri, just 40 km from Agra. Built by Emperor Akbar in 1571 as his capital, this UNESCO World Heritage Site was mysteriously abandoned after just 14 years due to water scarcity.

This half-day trip from Agra takes you through one of the best-preserved examples of Mughal architecture. The Buland Darwaza (world's tallest gateway), the delicate tomb of Salim Chishti, and the unique Panch Mahal are architectural marvels that rival the Taj Mahal in craftsmanship.

As an Agra-based cab service, we make this trip multiple times daily. Our drivers know the best parking spots and can recommend excellent local guides who bring the history of this ghost city alive.`,
    faqs: [
      { question: "How far is Fatehpur Sikri from Agra?", answer: "Fatehpur Sikri is just 40 km from Agra, about 45 minutes to 1 hour by road on NH21 towards Jaipur." },
      { question: "What is the cost of Agra to Fatehpur Sikri cab?", answer: "An AC sedan costs Rs 1,800, SUV Rs 2,500, and Tempo Traveller Rs 5,000 for the round trip." },
      { question: "How much time is needed to see Fatehpur Sikri?", answer: "You need 3 to 4 hours to properly explore all the monuments. The entire trip takes 5-6 hours including travel." },
      { question: "Why was Fatehpur Sikri abandoned?", answer: "Built by Akbar in 1571, it was abandoned around 1585 primarily due to water shortage. Some historians also cite political reasons." },
      { question: "Can I combine Fatehpur Sikri with Agra sightseeing?", answer: "Yes, you can visit Fatehpur Sikri in the morning and Agra monuments in the afternoon, or vice versa." },
      { question: "Is a guide necessary at Fatehpur Sikri?", answer: "A guide is recommended as the history and architecture are complex. Local guides charge Rs 300-500 and add tremendous value." }
    ]
  },

  "same-day-gwalior-from-agra": {
    slug: "same-day-gwalior-from-agra",
    heroImage: "/images/citypage_hero_section_image.jpg",
    title: "Same Day Gwalior Tour from Agra",
    h1: "Same Day Gwalior Tour from Agra",
    origin: "Agra",
    destination: "Gwalior",
    distance: "120 km one way",
    totalDuration: "10-12 hours",
    driveTime: "2.5-3 hours one way",
    route: "NH44 via Dholpur",
    departureTime: "6:00-7:00 AM",
    returnTime: "5:00-7:00 PM",
    fares: { sedan: "3,500", suv: "5,000", tempo: "9,000" },
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from Agra hotel", duration: "15 min", icon: "car" },
      { time: "6:15 AM", activity: "Drive to Gwalior via NH44", duration: "3 hours", icon: "route" },
      { time: "9:15 AM", activity: "Visit Gwalior Fort", duration: "2 hours", icon: "landmark" },
      { time: "11:30 AM", activity: "Man Singh Palace and Gujari Mahal", duration: "1 hour", icon: "landmark" },
      { time: "12:30 PM", activity: "Lunch at Gwalior restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Jai Vilas Palace Museum", duration: "1.5 hours", icon: "camera" },
      { time: "3:00 PM", activity: "Tomb of Tansen", duration: "30 min", icon: "landmark" },
      { time: "3:30 PM", activity: "Return drive to Agra", duration: "3 hours", icon: "car" },
      { time: "6:30 PM", activity: "Drop at Agra hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Gwalior Fort", desc: "One of India's most impregnable forts, described as the pearl amongst fortresses in India." },
      { name: "Man Singh Palace", desc: "Stunning palace within the fort known for its colorful tile work and architectural grandeur." },
      { name: "Jai Vilas Palace", desc: "Opulent palace with a museum featuring the world's heaviest chandeliers and a silver toy train dining set." },
      { name: "Tomb of Tansen", desc: "Memorial of the legendary Mughal court musician, a pilgrimage site for classical music lovers." }
    ],
    inclusions: ["AC cab round trip Agra-Gwalior-Agra", "Toll charges", "Parking", "Driver allowance", "Fuel"],
    exclusions: ["Monument entry tickets", "Museum entry fees", "Meals", "Guide charges", "Personal expenses"],
    bestTime: "October to March",
    tips: ["Gwalior Fort light and sound show is in the evening (not covered in day trip)", "Jai Vilas Palace museum is closed on Mondays", "The fort has steep road access -- our drivers handle it", "Carry water as the fort exploration involves walking", "Tansen Music Festival is in November-December"],
    closedDay: "Jai Vilas Palace closed Mondays",
    description: `Discover the majestic city of Gwalior with our same day tour from Agra. Just 120 km away, Gwalior is a treasure trove of Indian history featuring one of the most formidable forts in the country, opulent palaces, and rich musical heritage.

Gwalior Fort, described by many as the pearl amongst the fortresses in India, dominates the city from atop a sandstone plateau. Inside the fort, the Man Singh Palace with its colorful ceramic tiles is a visual delight. The Jai Vilas Palace in the city below is equally impressive with its European-inspired architecture and museum.

This day trip is perfect for history enthusiasts visiting Agra who want to explore beyond the Mughal monuments. The drive through the Chambal region adds a touch of adventure to the journey.`,
    faqs: [
      { question: "How far is Gwalior from Agra?", answer: "Gwalior is approximately 120 km from Agra, about 2.5 to 3 hours by road via NH44." },
      { question: "What is the cost of Agra to Gwalior day trip?", answer: "An AC sedan costs Rs 3,500, SUV Rs 5,000, and Tempo Traveller Rs 9,000 for the round trip." },
      { question: "What is Gwalior famous for?", answer: "Gwalior is famous for its impregnable fort, the opulent Jai Vilas Palace, and being the birthplace of Tansen (legendary musician)." },
      { question: "Is Jai Vilas Palace open on all days?", answer: "The Jai Vilas Palace Museum is closed on Mondays. All other days it is open from 10 AM to 5 PM." },
      { question: "Can I visit both Agra and Gwalior in one day?", answer: "It is possible but very tight. We recommend separate days. If combining, start very early and prioritize key attractions." },
      { question: "Is the drive from Agra to Gwalior scenic?", answer: "Yes, the route passes through the Chambal region with views of ravines and countryside. The road is well-maintained." }
    ]
  },

  "same-day-bharatpur-from-agra": {
    slug: "same-day-bharatpur-from-agra",
    heroImage: "/images/sightseeing/Bharatpur/Keoladeo_National_Park _Bharatpur_hero_Section.jpg",
    title: "Same Day Bharatpur Tour from Agra",
    h1: "Same Day Bharatpur Bird Sanctuary Tour from Agra",
    origin: "Agra",
    destination: "Bharatpur",
    distance: "55 km one way",
    totalDuration: "7-9 hours",
    driveTime: "1-1.5 hours one way",
    route: "NH21 towards Jaipur",
    departureTime: "6:00-7:00 AM",
    returnTime: "2:00-4:00 PM",
    fares: { sedan: "2,000", suv: "3,000", tempo: "6,000" },
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from Agra hotel", duration: "15 min", icon: "car" },
      { time: "6:15 AM", activity: "Drive to Bharatpur via NH21", duration: "1 hour", icon: "route" },
      { time: "7:30 AM", activity: "Keoladeo National Park (bird sanctuary)", duration: "3 hours", icon: "camera" },
      { time: "10:30 AM", activity: "Lohagarh Fort", duration: "1 hour", icon: "landmark" },
      { time: "11:30 AM", activity: "Bharatpur Palace and Museum", duration: "45 min", icon: "landmark" },
      { time: "12:15 PM", activity: "Lunch", duration: "45 min", icon: "coffee" },
      { time: "1:00 PM", activity: "Return drive to Agra", duration: "1 hour", icon: "car" },
      { time: "2:00 PM", activity: "Drop at Agra hotel", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Keoladeo National Park", desc: "UNESCO World Heritage bird sanctuary hosting over 350 species, best visited at dawn for migratory birds.", img: "/images/sightseeing/Bharatpur/Bird_Sanctuary.jpg" },
      { name: "Lohagarh Fort", desc: "The Iron Fort of Bharatpur, one of the few forts in India that was never conquered by the British.", img: "/images/sightseeing/Bharatpur/Lohagarh_Fort.jpg" },
      { name: "Bharatpur Palace", desc: "Royal palace with a museum showcasing Jat dynasty artifacts and local history." }
    ],
    inclusions: ["AC cab round trip Agra-Bharatpur-Agra", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Park entry and cycle-rickshaw inside sanctuary", "Meals", "Guide/naturalist charges", "Binoculars rental", "Personal expenses"],
    bestTime: "October to February (migratory bird season)",
    tips: ["Visit early morning for best birdwatching", "Hire a cycle-rickshaw inside the park (Rs 100-150/hour)", "Carry binoculars for bird spotting", "October-February is migratory season for Siberian birds", "Wear earthy colors to avoid startling birds"],
    closedDay: "Park open daily (check seasonal timings)",
    description: `Experience world-class birdwatching at Bharatpur's Keoladeo National Park with our same day tour from Agra. This UNESCO World Heritage Site is just 55 km from Agra, making it a perfect half-day excursion for nature and wildlife enthusiasts.

Keoladeo National Park hosts over 350 species of birds, including rare migratory species from Siberia, Central Asia, and Europe during the winter months. The park's wetland ecosystem is a paradise for birdwatchers and photographers.

Beyond the bird sanctuary, Bharatpur's Lohagarh Fort (Iron Fort) is a testament to the Jat dynasty's military prowess -- it withstood multiple British sieges. Combine nature and history in this compact but enriching day trip from Agra.`,
    faqs: [
      { question: "How far is Bharatpur from Agra?", answer: "Bharatpur is just 55 km from Agra, about 1 to 1.5 hours by road on NH21." },
      { question: "What is the cost of Agra to Bharatpur day trip?", answer: "An AC sedan costs Rs 2,000, SUV Rs 3,000, and Tempo Traveller Rs 6,000 for the round trip." },
      { question: "When is the best time to visit Bharatpur bird sanctuary?", answer: "October to February is the best time when migratory birds from Siberia and Central Asia arrive at the sanctuary." },
      { question: "How much time is needed in the bird sanctuary?", answer: "2-3 hours is ideal for a good birdwatching experience. Photography enthusiasts may want 4-5 hours." },
      { question: "Are vehicles allowed inside the sanctuary?", answer: "No vehicles are allowed inside. You can walk, hire a cycle-rickshaw (Rs 100-150/hour), or take a battery-operated vehicle." },
      { question: "Can I combine Bharatpur with Fatehpur Sikri?", answer: "Yes, both are on the Agra-Jaipur highway. Fatehpur Sikri is at 40 km and Bharatpur at 55 km from Agra. Both can be covered in a full day." }
    ]
  },

  "same-day-mussoorie-from-dehradun": {
    slug: "same-day-mussoorie-from-dehradun",
    heroImage: "/images/sightseeing/Mussoorie/Mussorrie_hero_section.jpg",
    title: "Same Day Mussoorie Tour from Dehradun",
    h1: "Same Day Mussoorie Tour from Dehradun",
    origin: "Dehradun",
    destination: "Mussoorie",
    distance: "35 km one way",
    totalDuration: "8-10 hours",
    driveTime: "1-1.5 hours one way",
    route: "Mussoorie Road via Rajpur",
    departureTime: "7:00-8:00 AM",
    returnTime: "5:00-6:00 PM",
    fares: { sedan: "2,000", suv: "3,000", tempo: "6,000" },
    itinerary: [
      { time: "7:00 AM", activity: "Pickup from Dehradun hotel/station", duration: "15 min", icon: "car" },
      { time: "7:15 AM", activity: "Scenic drive to Mussoorie", duration: "1.5 hours", icon: "route" },
      { time: "8:45 AM", activity: "Kempty Falls", duration: "1 hour", icon: "camera" },
      { time: "10:00 AM", activity: "Gun Hill Point (cable car)", duration: "1 hour", icon: "camera" },
      { time: "11:00 AM", activity: "Walk along Mall Road and Camel's Back Road", duration: "1.5 hours", icon: "camera" },
      { time: "12:30 PM", activity: "Lunch at Mall Road", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Lal Tibba viewpoint", duration: "45 min", icon: "camera" },
      { time: "2:30 PM", activity: "Company Garden", duration: "45 min", icon: "camera" },
      { time: "3:30 PM", activity: "Return drive to Dehradun", duration: "1.5 hours", icon: "car" },
      { time: "5:00 PM", activity: "Drop at Dehradun hotel/station", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Kempty Falls", desc: "Mussoorie's most famous waterfall cascading from a height of 40 feet into a natural pool.", img: "/images/sightseeing/Mussoorie/Kempty_Falls.jpg" },
      { name: "Gun Hill Point", desc: "Second highest peak in Mussoorie accessible by cable car, with panoramic Himalayan and Doon Valley views.", img: "/images/sightseeing/Mussoorie/Gun_Hill.jpg" },
      { name: "Mall Road", desc: "The vibrant center of Mussoorie with shops, eateries, and beautiful views of the valley.", img: "/images/sightseeing/Mussoorie/Mall_road.jpg" },
      { name: "Lal Tibba", desc: "The highest point in Mussoorie offering stunning views of Kedarnath, Badrinath, and other Himalayan peaks.", img: "/images/sightseeing/Mussoorie/Lal_tibba.jpg" },
      { name: "Company Garden", desc: "Well-maintained botanical garden with colorful flower beds, a mini lake, and walking paths.", img: "/images/sightseeing/Mussoorie/company_garden.jpg" }
    ],
    inclusions: ["AC cab round trip Dehradun-Mussoorie-Dehradun", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Cable car tickets", "Waterfall entry", "Meals", "Personal expenses", "Adventure activities"],
    bestTime: "March to June, September to November",
    tips: ["The road has sharp hairpin bends -- our drivers are experts", "Carry a light jacket year-round", "Weekends are very crowded -- weekdays are better", "Mall Road is best explored on foot", "Try local Maggi and chai at hilltop stalls"],
    closedDay: "None",
    description: `The Queen of the Hills is just a short drive away from Dehradun. Our same day Mussoorie tour from Dehradun covers all the must-see attractions of this beloved hill station, from the thundering Kempty Falls to the panoramic views at Gun Hill and Lal Tibba.

At just 35 km, Mussoorie is the closest hill station to Dehradun, making it an ideal half-day or full-day excursion. The winding road up from Rajpur offers increasingly spectacular views of the Doon Valley below.

Our experienced hill drivers ensure a safe and comfortable journey on the mountain roads. Whether you want to stroll along the charming Mall Road, ride the cable car to Gun Hill, or simply breathe in the fresh mountain air, this day trip delivers a perfect hill station experience.`,
    faqs: [
      { question: "How far is Mussoorie from Dehradun?", answer: "Mussoorie is just 35 km from Dehradun, about 1 to 1.5 hours by road via the scenic Mussoorie-Rajpur route." },
      { question: "What is the cost of Dehradun to Mussoorie day trip?", answer: "An AC sedan costs Rs 2,000, SUV Rs 3,000, and Tempo Traveller Rs 6,000 for the round trip." },
      { question: "Is the Dehradun-Mussoorie road safe?", answer: "Yes, though it has hairpin bends. Our drivers are experienced hill road drivers who navigate this route daily." },
      { question: "Can I visit Mussoorie and come back the same day?", answer: "Absolutely. At just 35 km, it is one of the easiest same-day trips. You can comfortably spend 6-7 hours in Mussoorie." },
      { question: "What is the weather like in Mussoorie?", answer: "Mussoorie is pleasant year-round. Summer (March-June): 15-30 degrees C, Winter (Nov-Feb): 0-10 degrees C with occasional snow." },
      { question: "Is Kempty Falls worth visiting?", answer: "Yes, especially during and after monsoon when the water flow is at its peak. In summer, you can enjoy the natural pool at the base." }
    ]
  },

  "same-day-jim-corbett-from-delhi": {
    slug: "same-day-jim-corbett-from-delhi",
    heroImage: "/images/sightseeing/Jim_Corbett/Jim_corbett_hero_section.jpg",
    galleryImages: [{ src: "/images/sightseeing/Jim_Corbett/Corbett_Falls.jpg", caption: "Corbett Falls" }, { src: "/images/sightseeing/Jim_Corbett/Ramganga_River.jpg", caption: "Ramganga River" }, { src: "/images/sightseeing/Jim_Corbett/elephant_safari.jpg", caption: "Elephant safari" }],
    title: "Same Day Jim Corbett Tour from Delhi",
    h1: "Same Day Jim Corbett National Park Tour from Delhi",
    origin: "Delhi",
    destination: "Jim Corbett National Park",
    distance: "260 km one way",
    totalDuration: "16-18 hours",
    driveTime: "5.5-6.5 hours one way",
    route: "NH9 via Moradabad, Kashipur",
    departureTime: "3:00-4:00 AM",
    returnTime: "9:00-11:00 PM",
    fares: { sedan: "6,500", suv: "8,500", tempo: "16,000" },
    itinerary: [
      { time: "3:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "3:15 AM", activity: "Drive to Jim Corbett via NH9", duration: "6 hours", icon: "route" },
      { time: "9:15 AM", activity: "Jhirna Zone safari or Sitabani buffer zone", duration: "3 hours", icon: "camera" },
      { time: "12:30 PM", activity: "Lunch at Corbett resort/restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:30 PM", activity: "Corbett Museum (Kaladhungi)", duration: "1 hour", icon: "landmark" },
      { time: "2:30 PM", activity: "Garjia Devi Temple on river rocks", duration: "30 min", icon: "landmark" },
      { time: "3:30 PM", activity: "Return drive to Delhi", duration: "6 hours", icon: "car" },
      { time: "9:30 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Jim Corbett National Park", desc: "India's oldest national park, home to Royal Bengal Tigers, elephants, and over 600 bird species.", img: "/images/sightseeing/Jim_Corbett/Tiger_Safari_Corbett.jpg" },
      { name: "Jhirna Zone", desc: "Open year-round safari zone with excellent chances of spotting elephants, deer, and wild boar." },
      { name: "Corbett Museum", desc: "The bungalow of Jim Corbett in Kaladhungi, preserved as a museum with his belongings and writings." },
      { name: "Garjia Devi Temple", desc: "A sacred temple built on a large rock in the Kosi River, a popular pilgrimage and scenic spot." }
    ],
    inclusions: ["AC cab round trip Delhi-Corbett-Delhi", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Safari jeep charges and park entry fees", "Meals", "Guide/naturalist fees", "Camera charges in park", "Personal expenses"],
    bestTime: "November to June (park partially closed July-October)",
    tips: ["Book safari permits well in advance online", "Jhirna Zone is open year-round", "Bijrani and Dhikala need advance booking", "Carry binoculars for wildlife spotting", "Wear earth-tone clothing for safari"],
    closedDay: "Park core zones closed during monsoon (July-October)",
    description: `Experience India's oldest and most famous national park with our same day Jim Corbett tour from Delhi. Home to the majestic Royal Bengal Tiger, Jim Corbett National Park is a wildlife paradise spanning 520 sq km of dense forests, rivers, and grasslands.

The 260 km drive takes you from the bustle of Delhi into the serene forests of the Kumaon hills. Our day trip includes a safari in the Jhirna Zone (open year-round) or Sitabani buffer zone, a visit to the Corbett Museum, and the scenic Garjia Devi Temple.

While a day trip gives you a taste of Corbett, it is a long but rewarding journey. Our experienced drivers ensure a comfortable ride, and we time the safari to maximize your wildlife sighting opportunities.`,
    faqs: [
      { question: "Can I visit Jim Corbett in one day from Delhi?", answer: "Yes, but it is a long day (16-18 hours). The 260 km drive takes 5.5-6.5 hours each way. Starting at 3-4 AM is essential." },
      { question: "What is the cost of Delhi to Jim Corbett day trip?", answer: "An AC sedan costs Rs 6,500, SUV Rs 8,500, and Tempo Traveller Rs 16,000 for the round trip." },
      { question: "Will I see tigers on a day trip?", answer: "Tiger sightings depend on luck. The Jhirna and Sitabani zones offer chances to see elephants, deer, wild boar, and various birds. Tiger sighting is not guaranteed." },
      { question: "Do I need to book safari permits in advance?", answer: "Yes, safari permits for Jim Corbett must be booked online in advance through the Uttarakhand forest department website." },
      { question: "Which zone is best for a day trip?", answer: "Jhirna Zone is recommended as it is open year-round and does not require overnight stay. Sitabani buffer zone is another option." },
      { question: "When is Jim Corbett National Park open?", answer: "The park is partially open year-round. Jhirna Zone is always open. Other zones like Bijrani and Dhikala close during monsoon (July-October)." }
    ]
  },

  "same-day-ayodhya-from-lucknow": {
    slug: "same-day-ayodhya-from-lucknow",
    heroImage: "/images/sightseeing/Ayodhya/ayodha_hero_section.jpg",
    title: "Same Day Ayodhya Tour from Lucknow",
    h1: "Same Day Ayodhya Ram Mandir Tour from Lucknow",
    origin: "Lucknow",
    destination: "Ayodhya",
    distance: "135 km one way",
    totalDuration: "10-12 hours",
    driveTime: "2.5-3 hours one way",
    route: "Lucknow-Ayodhya Highway (NH330)",
    departureTime: "5:00-6:00 AM",
    returnTime: "5:00-7:00 PM",
    fares: { sedan: "3,500", suv: "5,000", tempo: "9,000" },
    itinerary: [
      { time: "5:00 AM", activity: "Pickup from Lucknow hotel/station", duration: "15 min", icon: "car" },
      { time: "5:15 AM", activity: "Drive to Ayodhya via NH330", duration: "3 hours", icon: "route" },
      { time: "8:15 AM", activity: "Visit Shri Ram Janmabhoomi Mandir", duration: "2 hours", icon: "landmark" },
      { time: "10:30 AM", activity: "Hanuman Garhi Temple", duration: "45 min", icon: "landmark" },
      { time: "11:15 AM", activity: "Kanak Bhawan Temple", duration: "30 min", icon: "landmark" },
      { time: "12:00 PM", activity: "Lunch", duration: "45 min", icon: "coffee" },
      { time: "12:45 PM", activity: "Saryu River Ghat and Ram Ki Paidi", duration: "45 min", icon: "camera" },
      { time: "1:30 PM", activity: "Nageshwarnath Temple", duration: "30 min", icon: "landmark" },
      { time: "2:30 PM", activity: "Return drive to Lucknow", duration: "3 hours", icon: "car" },
      { time: "5:30 PM", activity: "Drop at Lucknow hotel/station", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Shri Ram Janmabhoomi Mandir", desc: "The grand new temple at Lord Ram's birthplace, one of the most significant Hindu temples in the world.", img: "/images/sightseeing/Ayodhya/Ram_Mandir.jpg" },
      { name: "Hanuman Garhi", desc: "A 10th-century temple dedicated to Lord Hanuman, built like a fort atop a hill with 76 steps.", img: "/images/sightseeing/Ayodhya/Hanuman_Garhi.jpg" },
      { name: "Kanak Bhawan", desc: "Beautiful temple gifted to Sita by her mother-in-law, featuring ornate gold and silver decorations.", img: "/images/sightseeing/Ayodhya/Kanak_Bhawan.jpg" },
      { name: "Saryu River & Ram Ki Paidi", desc: "Sacred ghats along the Saryu River where pilgrims take holy dips, especially during festivals.", img: "/images/sightseeing/Ayodhya/Saryu_River_Ghat.jpg" }
    ],
    inclusions: ["AC cab round trip Lucknow-Ayodhya-Lucknow", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Temple donations", "Meals", "Guide charges", "Personal expenses", "Pooja items"],
    bestTime: "Year-round (Ram Navami and Diwali are peak festivals)",
    tips: ["Ram Mandir has strict security -- no bags, phones, or electronics allowed inside", "Deposit belongings at locker facility near the temple", "Wear modest clothing", "Visit early to avoid long queues", "Carry cash for prasad and offerings"],
    closedDay: "None (temples open daily)",
    description: `Visit the magnificent Shri Ram Janmabhoomi Mandir in Ayodhya with our same day tour from Lucknow. Just 135 km away, Ayodhya is the birthplace of Lord Ram and home to the grand new Ram Mandir that has become one of India's most visited pilgrimage sites.

The newly improved Lucknow-Ayodhya highway makes this a comfortable 3-hour drive. Our tour covers the Ram Mandir along with other important temples like Hanuman Garhi, Kanak Bhawan, and the sacred Saryu River ghats.

Whether you are on a spiritual pilgrimage or visiting as a tourist to see the architectural marvel of the new Ram Mandir, this day trip from Lucknow is the most convenient way to experience Ayodhya.`,
    faqs: [
      { question: "How far is Ayodhya from Lucknow?", answer: "Ayodhya is approximately 135 km from Lucknow, about 2.5 to 3 hours by road via the Lucknow-Ayodhya Highway (NH330)." },
      { question: "What is the cost of Lucknow to Ayodhya day trip?", answer: "An AC sedan costs Rs 3,500, SUV Rs 5,000, and Tempo Traveller Rs 9,000 for the round trip." },
      { question: "Can I carry my phone inside Ram Mandir?", answer: "No, mobile phones, bags, and electronic devices are not allowed inside the Ram Mandir complex. Locker facilities are available nearby." },
      { question: "What time does Ram Mandir open?", answer: "The Ram Mandir is open from early morning (around 7 AM) to evening. Darshan timings may vary during festivals." },
      { question: "Is there a dress code for Ram Mandir?", answer: "Dress modestly. Traditional Indian attire is preferred. Avoid shorts, sleeveless tops, and revealing clothing." },
      { question: "Can I visit Ayodhya during festivals?", answer: "Yes, but expect very large crowds during Ram Navami (March/April) and Diwali (October/November). Book well in advance." }
    ]
  },

  "same-day-kurukshetra-from-delhi": {
    slug: "same-day-kurukshetra-from-delhi",
    heroImage: "/images/citypage_hero_section_image.jpg",
    title: "Same Day Kurukshetra Tour from Delhi",
    h1: "Same Day Kurukshetra Tour from Delhi",
    origin: "Delhi",
    destination: "Kurukshetra",
    distance: "170 km one way",
    totalDuration: "12-14 hours",
    driveTime: "3-3.5 hours one way",
    route: "NH44 via Panipat, Karnal",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:00-8:00 PM",
    fares: { sedan: "4,000", suv: "5,500", tempo: "10,000" },
    itinerary: [
      { time: "5:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "5:15 AM", activity: "Drive to Kurukshetra via NH44", duration: "3 hours", icon: "route" },
      { time: "8:15 AM", activity: "Brahma Sarovar (sacred tank)", duration: "1 hour", icon: "landmark" },
      { time: "9:30 AM", activity: "Shri Krishna Museum", duration: "1 hour", icon: "camera" },
      { time: "10:30 AM", activity: "Jyotisar -- birthplace of Bhagavad Gita", duration: "1 hour", icon: "landmark" },
      { time: "11:30 AM", activity: "Bhadrakali Temple", duration: "45 min", icon: "landmark" },
      { time: "12:15 PM", activity: "Lunch", duration: "45 min", icon: "coffee" },
      { time: "1:00 PM", activity: "Sannihit Sarovar", duration: "30 min", icon: "camera" },
      { time: "1:30 PM", activity: "Panorama and Science Centre", duration: "1 hour", icon: "camera" },
      { time: "3:00 PM", activity: "Return drive to Delhi", duration: "3 hours", icon: "car" },
      { time: "6:00 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Brahma Sarovar", desc: "One of the most sacred tanks in India, believed to have been created by Lord Brahma himself." },
      { name: "Jyotisar", desc: "The exact spot where Lord Krishna delivered the Bhagavad Gita to Arjuna before the Mahabharata war." },
      { name: "Shri Krishna Museum", desc: "Museum showcasing Krishna's life through art, dioramas, and interactive displays." },
      { name: "Bhadrakali Temple", desc: "One of the 51 Shakti Peeths, an ancient and powerful temple dedicated to Goddess Kali." }
    ],
    inclusions: ["AC cab round trip Delhi-Kurukshetra-Delhi", "Toll charges (NH44)", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Museum entry tickets", "Temple donations", "Meals", "Guide charges", "Personal expenses"],
    bestTime: "October to March",
    tips: ["Kurukshetra has deep Mahabharata significance", "Solar eclipse fairs draw millions of pilgrims", "The Gita Jayanti celebrations in December are special", "Jyotisar has a light and sound show in the evening", "Carry water and comfortable shoes for walking"],
    closedDay: "Museums closed on Mondays",
    description: `Walk the sacred land of the Mahabharata with our same day Kurukshetra tour from Delhi. Just 170 km from Delhi, Kurukshetra is the legendary battlefield where the epic Mahabharata war was fought and where Lord Krishna delivered the Bhagavad Gita to Arjuna.

This day trip takes you through one of India's most historically and spiritually significant destinations. Visit the Brahma Sarovar, one of the holiest tanks in India; stand at Jyotisar, the exact spot of the Gita's recitation; and explore museums that bring the epic to life.

Kurukshetra is also home to ancient temples, including the powerful Bhadrakali Temple (one of the 51 Shakti Peeths). This is a must-visit for anyone interested in Indian mythology, history, and spirituality.`,
    faqs: [
      { question: "How far is Kurukshetra from Delhi?", answer: "Kurukshetra is approximately 170 km from Delhi, about 3 to 3.5 hours by road via NH44 through Panipat and Karnal." },
      { question: "What is the cost of Delhi to Kurukshetra day trip?", answer: "An AC sedan costs Rs 4,000, SUV Rs 5,500, and Tempo Traveller Rs 10,000 for the round trip." },
      { question: "What is Kurukshetra famous for?", answer: "Kurukshetra is the legendary battlefield of the Mahabharata and the place where Lord Krishna delivered the Bhagavad Gita." },
      { question: "Is Kurukshetra worth visiting?", answer: "Absolutely. For anyone interested in Indian mythology, history, and Hindu spirituality, Kurukshetra is a deeply meaningful destination." },
      { question: "What is Jyotisar?", answer: "Jyotisar is the exact spot where Lord Krishna is believed to have delivered the Bhagavad Gita to Arjuna. A sacred Banyan tree marks the spot." },
      { question: "Can I visit Panipat also during this trip?", answer: "Yes, Panipat is on the way (90 km from Delhi). We can stop at the Panipat War Memorials, adding about 1 hour to the trip." }
    ]
  },

  "same-day-neemrana-from-delhi": {
    slug: "same-day-neemrana-from-delhi",
    heroImage: "/images/sightseeing/Neemrana/Neemrana_hero_section.jpg",
    title: "Same Day Neemrana Tour from Delhi",
    h1: "Same Day Neemrana Fort Palace Tour from Delhi",
    origin: "Delhi",
    destination: "Neemrana",
    distance: "120 km one way",
    totalDuration: "8-10 hours",
    driveTime: "2-2.5 hours one way",
    route: "NH48 (Delhi-Jaipur Highway)",
    departureTime: "7:00-8:00 AM",
    returnTime: "5:00-6:00 PM",
    fares: { sedan: "3,000", suv: "4,500", tempo: "8,000" },
    itinerary: [
      { time: "7:00 AM", activity: "Pickup from Delhi hotel/location", duration: "15 min", icon: "car" },
      { time: "7:15 AM", activity: "Drive to Neemrana via NH48", duration: "2.5 hours", icon: "route" },
      { time: "9:45 AM", activity: "Neemrana Fort Palace tour and zip-lining", duration: "2.5 hours", icon: "landmark" },
      { time: "12:15 PM", activity: "Lunch at Neemrana Fort restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:15 PM", activity: "Neemrana Baori (stepwell)", duration: "30 min", icon: "camera" },
      { time: "2:00 PM", activity: "Kesroli Fort (optional, 25 km)", duration: "1 hour", icon: "landmark" },
      { time: "3:00 PM", activity: "Return drive to Delhi", duration: "2.5 hours", icon: "car" },
      { time: "5:30 PM", activity: "Drop at Delhi hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Neemrana Fort Palace", desc: "A 15th-century heritage fort converted into a luxury hotel, spread across 14 levels on a hill.", img: "/images/sightseeing/Neemrana/Neemrana_Fort_Palace.jpg" },
      { name: "Neemrana Zip-lining", desc: "One of India's longest zip-lines across the fort valley, offering thrilling aerial views.", img: "/images/sightseeing/Neemrana/Neemrana_Zip_Line.jpg" },
      { name: "Neemrana Baori", desc: "A beautiful nine-storied stepwell, one of the largest in Rajasthan, a hidden architectural gem.", img: "/images/sightseeing/Neemrana/Baori_Step_Well.jpg" },
      { name: "Kesroli Fort (Optional)", desc: "A 14th-century hilltop fort and heritage hotel just 25 km from Neemrana, with Aravalli views." }
    ],
    inclusions: ["AC cab round trip Delhi-Neemrana-Delhi", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Fort Palace entry fee", "Zip-lining charges", "Meals", "Personal expenses", "Kesroli Fort entry"],
    bestTime: "October to March",
    tips: ["Neemrana Fort is also a luxury heritage hotel", "Zip-lining costs Rs 1,500-2,500 per person", "The fort has multiple restaurants and a pool", "The Neemrana stepwell is free to visit", "Weekend brunch at the fort is popular"],
    closedDay: "None (fort open daily for visitors)",
    description: `Discover royal Rajasthani heritage just 120 km from Delhi with our same day Neemrana tour. The magnificent Neemrana Fort Palace, a 15th-century fort converted into a luxury heritage hotel, is one of the best weekend getaway destinations from Delhi.

Spread across 14 levels on a hill, the fort offers stunning views of the Aravalli landscape. Visitors can explore the fort's architecture, enjoy zip-lining across the valley, dine at rooftop restaurants, or simply soak in the royal ambiance.

Do not miss the Neemrana Baori, a spectacular nine-storied stepwell that is one of the hidden gems of Rajasthan. This short but enriching day trip gives you a taste of Rajasthan without the long drive to Jaipur.`,
    faqs: [
      { question: "How far is Neemrana from Delhi?", answer: "Neemrana is approximately 120 km from Delhi, about 2 to 2.5 hours by road via NH48 (Delhi-Jaipur Highway)." },
      { question: "What is the cost of Delhi to Neemrana day trip?", answer: "An AC sedan costs Rs 3,000, SUV Rs 4,500, and Tempo Traveller Rs 8,000 for the round trip." },
      { question: "Can non-guests visit Neemrana Fort Palace?", answer: "Yes, non-guests can visit the fort by paying an entry fee. Day visitors can also dine at the fort restaurants." },
      { question: "Is zip-lining available at Neemrana?", answer: "Yes, Neemrana offers one of India's longest zip-lines (Flying Fox). It costs Rs 1,500-2,500 per person and operates daily." },
      { question: "What is the Neemrana Baori?", answer: "It is a magnificent nine-storied stepwell (baori) near the fort. It is free to visit and a stunning example of ancient water architecture." },
      { question: "Is Neemrana good for a family trip?", answer: "Yes, Neemrana is excellent for families. The fort tour, zip-lining, and dining options appeal to all age groups." }
    ]
  },
  "same-day-kasauli-from-chandigarh": {
    slug: "same-day-kasauli-from-chandigarh",
    heroImage: "/images/sightseeing/Kasauli/Kasauli_Hero_Section.jpg",
    title: "Same Day Kasauli Tour from Chandigarh",
    h1: "Same Day Kasauli Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Kasauli",
    distance: "65 km one way",
    totalDuration: "8-10 hours",
    driveTime: "1.5-2 hours one way",
    route: "NH5 via Pinjore, Dharampur",
    departureTime: "7:00-8:00 AM",
    returnTime: "5:00-7:00 PM",
    fares: { sedan: "2,500", suv: "3,800", tempo: "7,500" },
    itinerary: [
      { time: "7:30 AM", activity: "Pickup from Chandigarh hotel/location", duration: "15 min", icon: "car" },
      { time: "7:45 AM", activity: "Drive towards Kasauli, stop at Pinjore Gardens", duration: "45 min", icon: "route" },
      { time: "8:30 AM", activity: "Stroll through the Mughal-era Pinjore Gardens", duration: "45 min", icon: "camera" },
      { time: "9:15 AM", activity: "Continue scenic climb to Kasauli", duration: "1 hour", icon: "route" },
      { time: "10:15 AM", activity: "Visit Christ Church and Upper Mall Road", duration: "1 hour", icon: "landmark" },
      { time: "11:15 AM", activity: "Walk the pine-scented Gilbert Trail", duration: "1 hour", icon: "camera" },
      { time: "12:15 PM", activity: "Lunch at a hilltop cafe on Mall Road", duration: "1 hour", icon: "coffee" },
      { time: "1:15 PM", activity: "Sunset Point and Monkey Point (Manki Point)", duration: "1.5 hours", icon: "camera" },
      { time: "2:45 PM", activity: "Quick stop at Kasauli Brewery viewpoint", duration: "30 min", icon: "landmark" },
      { time: "3:15 PM", activity: "Return drive to Chandigarh", duration: "1.5 hours", icon: "car" },
      { time: "5:00 PM", activity: "Drop at Chandigarh hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Mall Road", desc: "Kasauli's quiet, tree-lined promenade with colonial cottages, tiny cafes, and bakeries away from the crowds.", img: "/images/sightseeing/Kasauli/Kasauli_Mall_Road.jpg" },
      { name: "Christ Church", desc: "A charming neo-Gothic church built in 1853, with stained glass and a sundial set amid towering deodars.", img: "/images/sightseeing/Kasauli/Kasauli_Christ_Church.jpg" },
      { name: "Gilbert Trail", desc: "An easy 1.5 km nature walk through pine and oak forest, popular for birdwatching and valley views." },
      { name: "Sunset Point", desc: "A peaceful viewpoint offering sweeping views of the Sutlej plains glowing at dusk." },
      { name: "Monkey Point (Manki Point)", desc: "Kasauli's highest point with a Hanuman temple and 360-degree views; inside an Air Force area, ID required.", img: "/images/sightseeing/Kasauli/Kasauli_Monkey_Point.jpg" }
    ],
    inclusions: ["AC cab round trip Chandigarh-Kasauli-Chandigarh", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Pinjore Gardens entry", "Kasauli Brewery tour/tasting", "Meals", "Monkey Point entry formalities", "Personal expenses"],
    bestTime: "March to June, September to November",
    tips: ["Carry a valid photo ID -- Monkey Point falls inside an Air Force station", "Mobiles and cameras are not allowed at Monkey Point", "The town is best explored on foot at a relaxed pace", "Carry a light jacket as evenings get cool even in summer", "Combine with Pinjore Gardens which lies right on the route"],
    closedDay: "None",
    description: `Trade the city heat for cool pine forests on our same day Kasauli tour from Chandigarh. Just 65 km away, this sleepy little cantonment town is the easiest mountain escape from the city -- close enough for a relaxed half or full day, yet far enough to feel a world apart.

The drive climbs gently through Pinjore and Dharampur, and we time it so you can stretch your legs at the beautiful Mughal-era Pinjore Gardens on the way up. In Kasauli itself, there are no crowds and no rush: just the old Christ Church, a quiet Mall Road, the leafy Gilbert Trail, and big views from Sunset Point and Monkey Point.

Our drivers know these narrow hill lanes well and handle the climb with ease. Kasauli is ideal for travellers who want fresh air, gentle walks, and a slow afternoon rather than a packed sightseeing checklist.`,
    faqs: [
      { question: "How far is Kasauli from Chandigarh?", answer: "Kasauli is approximately 65 km from Chandigarh, about 1.5 to 2 hours by road via NH5 through Pinjore and Dharampur." },
      { question: "What is the cost of Chandigarh to Kasauli day trip?", answer: "An AC sedan costs Rs 2,500, SUV Rs 3,800, and Tempo Traveller Rs 7,500 for the round trip." },
      { question: "Is Kasauli good for a one day trip?", answer: "Yes. At just 65 km, Kasauli is one of the easiest day trips from Chandigarh. You can comfortably spend 4-5 hours exploring the town." },
      { question: "Do I need an ID for Monkey Point in Kasauli?", answer: "Yes. Monkey Point is inside an Air Force station, so a valid photo ID is required and cameras and mobile phones are not permitted." },
      { question: "Can I visit Pinjore Gardens on the way to Kasauli?", answer: "Yes, Pinjore Gardens lies right on the route about 22 km from Chandigarh and makes a perfect short stop on the way up." },
      { question: "What is the best time to visit Kasauli?", answer: "March to June for pleasant weather and September to November for clear post-monsoon views. Winters are cold but very scenic." }
    ]
  },

  "same-day-dharamshala-from-chandigarh": {
    slug: "same-day-dharamshala-from-chandigarh",
    heroImage: "/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg",
    title: "Same Day Dharamshala Tour from Chandigarh",
    h1: "Same Day Dharamshala & McLeodganj Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Dharamshala",
    distance: "245 km one way",
    totalDuration: "15-17 hours",
    driveTime: "5.5-6.5 hours one way",
    route: "NH5/NH205 via Ropar, Una, Kangra",
    departureTime: "4:00-4:30 AM",
    returnTime: "8:00-10:00 PM",
    fares: { sedan: "5,500", suv: "7,500", tempo: "14,000" },
    itinerary: [
      { time: "4:00 AM", activity: "Pre-dawn pickup from Chandigarh hotel/location", duration: "15 min", icon: "car" },
      { time: "4:15 AM", activity: "Long drive to Dharamshala via Una and Kangra", duration: "5.5 hours", icon: "route" },
      { time: "9:45 AM", activity: "Stop en route at Kangra Fort", duration: "1 hour", icon: "landmark" },
      { time: "11:00 AM", activity: "Drive up to McLeodganj", duration: "45 min", icon: "route" },
      { time: "11:45 AM", activity: "Dalai Lama Temple (Tsuglagkhang Complex)", duration: "1 hour", icon: "landmark" },
      { time: "12:45 PM", activity: "Lunch at a McLeodganj Tibetan cafe", duration: "45 min", icon: "coffee" },
      { time: "1:30 PM", activity: "Short trek to Bhagsunag Falls and temple", duration: "1.5 hours", icon: "camera" },
      { time: "3:00 PM", activity: "HPCA Stadium viewpoint and Kotwali Bazaar", duration: "1 hour", icon: "camera" },
      { time: "4:00 PM", activity: "Begin return drive to Chandigarh", duration: "6 hours", icon: "car" },
      { time: "10:00 PM", activity: "Drop at Chandigarh hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "McLeodganj", desc: "The 'Little Lhasa' of India, a lively Tibetan town with monasteries, prayer flags, cafes, and Himalayan views.", img: "/images/sightseeing/Dharamshala/McLeod_Ganj.jpg" },
      { name: "Dalai Lama Temple (Tsuglagkhang)", desc: "The spiritual heart of Tibetan Buddhism in exile, home to the main temple and the Tibet Museum.", img: "/images/sightseeing/Dharamshala/Dalai_Lama_Temple.jpg" },
      { name: "Bhagsunag Falls", desc: "A scenic waterfall reached by a short trek past the ancient Bhagsunag Temple and popular cafes.", img: "/images/sightseeing/Dharamshala/Bhagsunag_Waterfall.jpg" },
      { name: "HPCA Stadium", desc: "One of the world's most picturesque cricket stadiums, framed by snow-capped Dhauladhar peaks.", img: "/images/sightseeing/Dharamshala/HPCA_Stadium.jpg" },
      { name: "Kangra Fort", desc: "One of India's oldest and largest forts, perched above the Banganga river on the route to Dharamshala." }
    ],
    inclusions: ["AC cab round trip Chandigarh-Dharamshala-Chandigarh", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Kangra Fort entry", "Tibet Museum donation", "Meals", "Trek/guide charges", "Personal expenses"],
    bestTime: "March to June, September to November",
    tips: ["A very early 4:00 AM start is essential -- this is a long full-day trip", "Distances are deceptive in the hills; the last stretch is slow and winding", "Carry warm layers as Dharamshala is cooler than the plains", "Keep sightseeing focused -- pick 3-4 spots rather than rushing all of them", "For a relaxed pace, consider this as an overnight rather than a single day"],
    closedDay: "None (Dalai Lama Temple open daily)",
    description: `Reach the spiritual mountain town of Dharamshala and McLeodganj from Chandigarh in a single, well-planned day. At around 245 km, this is a long full-day journey, so we start before dawn to give you enough time on the hills before the return drive -- be honest with yourself, it's an early morning and a late night, but the reward is worth it.

The route winds through Ropar, Una and the Kangra valley, with a chance to stop at the historic Kangra Fort along the way. Up in McLeodganj you can sit quietly at the Dalai Lama Temple, trek to the pretty Bhagsunag Falls, take in the famous Dhauladhar-backed HPCA cricket stadium, and browse the Tibetan markets of Kotwali Bazaar.

Because of the distance, we keep the itinerary tight and our drivers handle the long mountain stretch with care. If you would rather not rush, this same trip also works beautifully as an overnight -- just let us know and we'll plan accordingly.`,
    faqs: [
      { question: "How far is Dharamshala from Chandigarh?", answer: "Dharamshala is approximately 245 km from Chandigarh. The drive takes around 5.5 to 6.5 hours one way via Una and Kangra." },
      { question: "Is a same day Dharamshala trip from Chandigarh possible?", answer: "Yes, but it is a long day. With an early 4:00 AM start you get roughly 4-5 hours in Dharamshala and McLeodganj before the return drive." },
      { question: "What is the cost of Chandigarh to Dharamshala day trip?", answer: "An AC sedan costs Rs 5,500, SUV Rs 7,500, and Tempo Traveller Rs 14,000 for the round trip with tolls and parking included." },
      { question: "Why does the Dharamshala trip start so early?", answer: "The 245 km hill drive takes over 6 hours each way. A 4:00 AM departure is essential so you have meaningful sightseeing time and return at a reasonable hour." },
      { question: "Should I do Dharamshala as a day trip or overnight?", answer: "A day trip is doable for the key sights, but an overnight is more relaxing and lets you enjoy McLeodganj, Bhagsunag and Triund at a comfortable pace." },
      { question: "What are the main attractions in McLeodganj?", answer: "The Dalai Lama Temple, Bhagsunag Falls, the HPCA cricket stadium, Kotwali Bazaar, and the surrounding Tibetan monasteries and cafes." }
    ]
  },

  "same-day-chail-from-chandigarh": {
    slug: "same-day-chail-from-chandigarh",
    heroImage: "/images/citypage_hero_section_image.jpg",
    title: "Same Day Chail Tour from Chandigarh",
    h1: "Same Day Chail Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Chail",
    distance: "110 km one way",
    totalDuration: "11-13 hours",
    driveTime: "3-3.5 hours one way",
    route: "NH5 via Solan, Kandaghat, Sadhupul",
    departureTime: "6:00-7:00 AM",
    returnTime: "6:00-8:00 PM",
    fares: { sedan: "3,800", suv: "5,200", tempo: "10,000" },
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from Chandigarh hotel/location", duration: "15 min", icon: "car" },
      { time: "6:15 AM", activity: "Drive towards Chail via Solan and Kandaghat", duration: "2.5 hours", icon: "route" },
      { time: "8:45 AM", activity: "Riverside stop at Sadhupul", duration: "45 min", icon: "camera" },
      { time: "9:30 AM", activity: "Continue to Chail through deodar forest", duration: "45 min", icon: "route" },
      { time: "10:15 AM", activity: "Visit Chail Palace grounds", duration: "1 hour", icon: "landmark" },
      { time: "11:15 AM", activity: "World's highest cricket ground (Army area)", duration: "45 min", icon: "camera" },
      { time: "12:00 PM", activity: "Lunch at Chail Palace or local restaurant", duration: "1 hour", icon: "coffee" },
      { time: "1:00 PM", activity: "Drive and short walk to Kali Ka Tibba temple", duration: "1.5 hours", icon: "landmark" },
      { time: "2:30 PM", activity: "Sanctuary viewpoint and forest walk", duration: "45 min", icon: "camera" },
      { time: "3:15 PM", activity: "Return drive to Chandigarh", duration: "3 hours", icon: "car" },
      { time: "6:15 PM", activity: "Drop at Chandigarh hotel/location", duration: "", icon: "check" }
    ],
    placesToVisit: [
      { name: "Chail Palace", desc: "The former summer retreat of the Maharaja of Patiala, a grand colonial-era palace set in pine and cedar forest." },
      { name: "World's Highest Cricket Ground", desc: "Built in 1893 at 2,444 m, this Army-maintained ground is the highest cricket and polo field in the world." },
      { name: "Kali Ka Tibba", desc: "A hilltop temple dedicated to Goddess Kali offering spectacular 360-degree Himalayan views." },
      { name: "Sadhupul", desc: "A pretty riverside spot between Kandaghat and Chail, famous for cafe tables set right in the shallow stream." },
      { name: "Kandaghat", desc: "A small junction town on the route, surrounded by orchards and pine slopes, perfect for a quick chai break." }
    ],
    inclusions: ["AC cab round trip Chandigarh-Chail-Chandigarh", "Toll charges", "Parking", "Driver allowance", "Fuel charges"],
    exclusions: ["Chail Palace entry/grounds fee", "Cricket ground entry permissions", "Meals", "Guide charges", "Personal expenses"],
    bestTime: "March to June, September to November",
    tips: ["Chail is far quieter than Shimla -- ideal for a peaceful day out", "The cricket ground sits inside an Army area; entry depends on permissions on the day", "Kali Ka Tibba involves a short uphill walk -- wear comfortable shoes", "Stop at Sadhupul for the popular in-the-river cafe seating", "Carry a light jacket as the forest stays cool even in summer"],
    closedDay: "None",
    description: `Discover the quiet, forested charm of Chail on our same day tour from Chandigarh. Just 110 km away and tucked into the hills near Shimla, Chail is the calmer alternative to its famous neighbour -- dense deodar woods, a royal palace, and the world's highest cricket ground, all without the crowds.

The drive climbs through Solan and Kandaghat, with a lovely riverside pause at Sadhupul where cafes set their tables right in the stream. In Chail you can wander the grounds of the Maharaja of Patiala's old summer palace, see the historic high-altitude cricket ground, and climb up to the Kali Ka Tibba temple for some of the best valley views in the region.

Our drivers are at home on these winding forest roads, so you can simply relax and soak in the pine-scented air. Chail is perfect for travellers wanting a slow, scenic day rather than a busy tourist circuit.`,
    faqs: [
      { question: "How far is Chail from Chandigarh?", answer: "Chail is approximately 110 km from Chandigarh, about 3 to 3.5 hours by road via Solan, Kandaghat and Sadhupul." },
      { question: "What is the cost of Chandigarh to Chail day trip?", answer: "An AC sedan costs Rs 3,800, SUV Rs 5,200, and Tempo Traveller Rs 10,000 for the round trip." },
      { question: "What is Chail famous for?", answer: "Chail is famous for the Chail Palace, the world's highest cricket and polo ground, the Kali Ka Tibba temple, and its peaceful deodar forests." },
      { question: "Can I visit the world's highest cricket ground in Chail?", answer: "Yes, the ground is maintained by the Army. Entry is usually allowed but depends on permissions on the day, so it is best to check on arrival." },
      { question: "Is Chail better than Shimla for a day trip?", answer: "Chail is much quieter and greener than Shimla, ideal if you want calm and nature. Shimla offers more shopping, cafes and bustle." },
      { question: "What is the best time to visit Chail?", answer: "March to June for pleasant weather and September to November for clear post-monsoon views. Winters are cold with occasional light snow." }
    ]
  },
};

export const sameDayTours = { ...sameDayToursBase, ...sameDayToursPhase2 };

// Helper function to get all tour slugs
export function getAllSameDayTourSlugs() {
  return Object.keys(sameDayTours);
}

// Helper function to get tour data by slug
export function getSameDayTourBySlug(slug) {
  return sameDayTours[slug] || null;
}

// Helper to get related tours (exclude current)
export function getRelatedTours(currentSlug, limit = 6) {
  // Week 62: prefer tours departing from the same origin city so inbound links spread
  // across every tour. The old .slice(0, limit) returned the first few tours to every
  // page, so only those few were ever cross-linked and the rest got none.
  const all = Object.values(sameDayTours).filter((t) => t.slug !== currentSlug);
  const originOf = (slug) => { const m = /-from-([a-z0-9-]+)$/.exec(slug || ''); return m ? m[1] : null; };
  const origin = originOf(currentSlug);
  const sameOrigin = origin ? all.filter((t) => originOf(t.slug) === origin) : [];
  const rest = all.filter((t) => !sameOrigin.includes(t));
  return [...sameOrigin, ...rest].slice(0, limit);
}
