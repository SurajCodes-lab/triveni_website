import { cancellationAnswer } from '@/lib/seo/cancellation-policy';
import { PER_KM, OUTSTATION_MIN_KM, groupDigits } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';
export const specialTransportData = [
  {
    slug: "school-trip-bus-rental",
    title: "School Trip Bus Rental Service | Safe Student Transport",
    serviceType: "School Transportation",
    tagline: "Safe, Monitored Transport for School Excursions",
    vehicles: [
      { name: "20-Seater Mini Bus", capacity: "20 students + 2 teachers", rate: "\u20B930/km" },
      { name: "35-Seater Bus", capacity: "35 students + 3 teachers", rate: "\u20B940/km" },
      { name: "45-Seater Volvo", capacity: "45 students + 5 teachers", rate: "\u20B950/km" }
    ],
    features: [
      "Trained and verified drivers with child safety experience",
      "First-aid kit and emergency supplies on board",
      "GPS tracking shared with school administration",
      "Dedicated teacher seating at front",
      "Luggage compartment for school supplies",
      "PA system for announcements"
    ],
    pricing: { miniBus: "\u20B930/km", bus35: "\u20B940/km", volvo: "\u20B950/km", minimumKm: `${OUTSTATION_MIN_KM} km/day` },
    safetyMeasures: [
      "Background-verified drivers with police clearance",
      "Speed governor set at 60 km/h for school trips",
      "CCTV cameras (optional add-on)",
      "Emergency SOS button connected to control room",
      "Vehicle fitness certificate verified before each trip",
      "Fire extinguisher and emergency exit markings"
    ],
    whoIsItFor: [
      "Primary and secondary school excursions",
      "Annual picnic and field trips",
      "Inter-school sports event transport",
      "Science exhibition and competition travel",
      "Educational museum and factory visits",
      "Annual day and cultural event transport"
    ],
    description: "Triveni Cabs™ provides safe and reliable bus rental services for school trips and excursions. We understand that transporting children requires the highest safety standards, which is why every school trip vehicle comes with verified drivers, GPS tracking, speed governors, and first-aid kits.\n\nOur school trip buses are available in 20-seater, 35-seater, and 45-seater configurations to match your group size. Each vehicle is inspected before departure, and drivers undergo special training for student transport.\n\nSchool administrators receive real-time GPS tracking links to monitor the bus throughout the journey. Our 24/7 helpline ensures immediate response to any concern. We have successfully served hundreds of schools across Delhi NCR, Agra, and Jaipur.",
    faqs: [
      { question: "What is the cost of school trip bus rental?", answer: `School trip bus rental: 20-seater mini bus at ₹30/km, 35-seater bus at ₹40/km, 45-seater Volvo at ₹50/km. Minimum ${OUTSTATION_MIN_KM} km/day billing. Toll and parking extra.` },
      { question: "Are your drivers background verified?", answer: "Yes! All school trip drivers undergo police verification, background checks, and special training for student transport. We share driver verification documents with the school." },
      { question: "Do you provide GPS tracking for school buses?", answer: "Yes, real-time GPS tracking link is shared with school administration and can be forwarded to parents. Track the bus location throughout the trip." },
      { question: "Is AC available in school trip buses?", answer: "Yes, AC and non-AC options available in all bus sizes. AC buses have a small premium. For summer trips, we strongly recommend AC vehicles." },
      { question: "Can we customize the school trip itinerary?", answer: "Absolutely! Share your itinerary and we plan the most efficient route. Our drivers follow the school's schedule strictly. Multiple stop pickups possible." },
      { question: "What safety equipment is on the bus?", answer: "First-aid kit, fire extinguisher, emergency exit, speed governor (60 km/h), GPS tracker, and seatbelts. CCTV can be added on request." },
      { question: "How do we book a school trip bus?", answer: "Call 7668570551 or WhatsApp with trip date, number of students, pickup point, and destination. We provide a quote within 30 minutes. Advance booking recommended." },
      { question: "Do you offer annual contracts for schools?", answer: "Yes! Schools booking 5+ trips annually get special rates and priority vehicle assignment. We serve several schools in Delhi NCR on annual contracts." }
    ]
  },
  {
    slug: "college-excursion-bus-hire",
    title: "College Excursion Bus Hire | Student Group Transport",
    serviceType: "College Transportation",
    tagline: "Affordable Group Transport for College Trips and Events",
    vehicles: [
      { name: "Tempo Traveller 12-Seater", capacity: "12 students", rate: `₹${rateFrom('deluxe', 12)}/km` },
      { name: "Tempo Traveller 17-Seater", capacity: "17 students", rate: `₹${rateFrom('deluxe', 17)}/km` },
      { name: "35-Seater Bus", capacity: "35 students", rate: "\u20B938/km" },
      { name: "45-Seater Volvo", capacity: "45 students", rate: "\u20B948/km" }
    ],
    features: [
      "Budget-friendly per-head pricing when split among group",
      "Music system and charging points",
      "Flexible multi-day trip options",
      "Night travel available with experienced drivers",
      "Large luggage compartment for camping gear",
      "Multiple pickup point coordination"
    ],
    pricing: { tempo12: `₹${rateFrom('deluxe', 12)}/km`, tempo17: `₹${rateFrom('deluxe', 17)}/km`, bus35: "\u20B938/km", volvo: "\u20B948/km", minimumKm: `${OUTSTATION_MIN_KM} km/day` },
    safetyMeasures: [
      "Verified drivers with valid commercial license",
      "GPS tracking enabled vehicles",
      "24/7 emergency helpline",
      "Vehicle insurance and fitness certificate",
      "Speed monitoring and safe driving protocols",
      "Emergency contact shared with college faculty"
    ],
    whoIsItFor: [
      "College annual trips and excursions",
      "Department study tours",
      "Cultural festival participation",
      "Sports team travel",
      "Industrial visit and factory tours",
      "Farewell trip and graduation celebrations"
    ],
    description: "Planning a college excursion or group trip? Triveni Cabs™ offers affordable bus and Tempo Traveller hire for college students. Our group transport solutions are designed to be budget-friendly when the cost is split among classmates.\n\nFrom Tempo Travellers for small groups of 12-17 to full-size 45-seater Volvo buses for entire batches, we have the right vehicle for every college trip. Multi-day packages for Goa, Rajasthan, Himachal, or Uttarakhand trips include driver accommodation and all charges.\n\nWe understand college budgets and offer the most competitive rates in the market. Our music system-equipped Tempo Travellers are the top choice for college friend groups hitting the road for an adventure.",
    faqs: [
      { question: "What is the cheapest option for a college group trip?", answer: `12-seater Tempo Traveller at ₹${rateFrom('deluxe', 12)}/km is the most affordable group rate. For a Delhi-Rishikesh round trip (500 km), total cost is ₹${groupDigits(500 * rateFrom('deluxe', 12))} split among 12 = ₹${groupDigits(Math.round(500 * rateFrom('deluxe', 12) / 12))} per person.` },
      { question: "Do you offer student discounts?", answer: "Our rates are already competitive for student groups. For large bookings (3+ vehicles or annual college contracts), additional discounts are available." },
      { question: "Can we travel overnight for long-distance trips?", answer: "Yes! Night travel is available with experienced drivers. For trips over 12 hours, we provide driver relay (two drivers) at additional charges for safe non-stop travel." },
      { question: "Is music system available in the vehicle?", answer: "Yes, Tempo Travellers and buses come with music systems. Bluetooth/AUX connectivity available. Charging points for phones provided in most vehicles." },
      { question: "How do we split the cost among group members?", answer: "We provide one bill to the group organizer. You can split the total among members. For example, a 3-day Manali trip in 17-seater costs approximately \u20B92,000-3,000 per person." },
      { question: "Can we customize pickup from multiple college hostels?", answer: "Yes! We can coordinate pickup from multiple points within a city. Additional pickup locations may add to the km, but we optimize the route for minimum cost." },
      { question: "What is the cancellation policy for group bookings?", answer: cancellationAnswer('a group booking') },
      { question: "Do you provide vehicles for college fests and events?", answer: "Yes! We provide shuttle services for college fests, guest pickup from airports/stations, and event transport logistics. Annual fest contracts available with special rates." }
    ]
  },
  {
    slug: "hospital-visit-cab-service",
    title: "Hospital Visit Cab Service | Medical Transport",
    serviceType: "Medical Transportation",
    tagline: "Reliable, Clean, and Punctual Cabs for Hospital Visits",
    vehicles: [
      { name: "Sedan (Swift Dzire)", capacity: "4 passengers", rate: `₹${PER_KM.sedan}/km` },
      { name: "SUV (Ertiga)", capacity: "6 passengers", rate: "\u20B915/km" },
      { name: "Innova Crysta", capacity: "6 passengers (spacious)", rate: "\u20B918/km" }
    ],
    features: [
      "Punctual pickup (driver arrives 10 minutes early)",
      "Sanitized vehicle with clean interiors",
      "Patient-friendly smooth driving",
      "Wheelchair assistance at pickup and drop",
      "AC maintained at comfortable temperature",
      "Driver trained in basic first-aid awareness"
    ],
    pricing: { sedan: `₹${PER_KM.sedan}/km`, suv: "\u20B915/km", innova: "\u20B918/km", minimumFare: "\u20B9500", waitingCharge: "\u20B9100/hr after first 30 min" },
    safetyMeasures: [
      "Sanitized vehicles after every ride",
      "First-aid kit in vehicle",
      "Smooth and careful driving protocol",
      "Direct hospital entrance drop-off",
      "Emergency helpline for medical situations",
      "Drivers trained in patient handling awareness"
    ],
    whoIsItFor: [
      "Regular dialysis or chemotherapy patients",
      "Post-surgery follow-up visits",
      "Pregnant women hospital visits",
      "Senior citizen doctor appointments",
      "Patients with mobility challenges",
      "Out-of-town patients visiting city hospitals"
    ],
    description: "Getting to the hospital should not be stressful. Triveni Cabs™ provides dedicated hospital visit cab service with an emphasis on punctuality, cleanliness, and gentle driving. Whether you need regular transport for dialysis, chemotherapy, or follow-up visits, we ensure comfortable and timely travel.\n\nOur hospital visit cabs are maintained to the highest hygiene standards with sanitized interiors. Drivers are trained to drive smoothly, avoiding sudden brakes and bumps that can be uncomfortable for patients. They arrive 10 minutes early and assist with wheelchair handling if needed.\n\nAvailable on a per-trip, half-day, or monthly basis for patients needing regular hospital visits. We serve all major hospitals in Delhi, Agra, Jaipur, and other cities. Special rates for recurring bookings.",
    faqs: [
      { question: "How much does hospital visit cab service cost?", answer: `Hospital visit cab starts at ₹500 minimum fare. Per km: sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.ertiga}/km, Innova ₹${PER_KM.innova}/km. Half-day package for hospital visit: ₹1,500 (4 hrs/40 km).` },
      { question: "Can I book a regular cab for weekly hospital visits?", answer: "Yes! We offer weekly and monthly packages for regular hospital visits (dialysis, chemotherapy, physiotherapy). Fixed timing, same driver, and discounted rates for recurring bookings." },
      { question: "Will the driver wait during the hospital visit?", answer: "Yes, the driver waits during your visit. First 30 minutes free waiting. After that, \u20B9100/hour waiting charge. For longer visits, our half-day package is more economical." },
      { question: "Are your vehicles sanitized for hospital trips?", answer: "Yes, vehicles are sanitized after every ride. We use hospital-grade disinfectant sprays. AC filters are regularly cleaned. We prioritize hygiene for medical transport." },
      { question: "Can you accommodate a wheelchair?", answer: "Sedan can carry a foldable wheelchair in the trunk. SUV and Innova can accommodate standard wheelchairs. Driver assists with loading/unloading. For motorized wheelchairs, Innova is recommended." },
      { question: "Is this service available for emergency hospital trips?", answer: "We provide scheduled hospital transport, not emergency ambulance service. For emergencies, call 108 (ambulance). For urgent but non-emergency hospital visits, we can often arrange a cab within 30-45 minutes." },
      { question: "Do you serve hospitals in Delhi and NCR?", answer: "Yes! We serve all major hospitals including AIIMS, Safdarjung, Fortis, Max, Apollo, Medanta, and hospitals across Delhi, Noida, Gurgaon, Agra, and Jaipur." },
      { question: "Can I book for outstation hospital visits?", answer: "Yes! For patients traveling to Delhi/other cities for treatment, we offer outstation packages. Delhi-Agra for AIIMS treatment, Jaipur-Delhi for specialty hospitals, etc." }
    ]
  },
  {
    slug: "senior-citizen-travel-service",
    title: "Senior Citizen Travel Service | Elderly-Friendly Cabs",
    serviceType: "Senior Citizen Transport",
    tagline: "Patient, Respectful, and Comfortable Travel for Elders",
    vehicles: [
      { name: "Sedan (Swift Dzire)", capacity: "3-4 passengers", rate: `₹${PER_KM.sedan}/km` },
      { name: "SUV (Ertiga)", capacity: "5-6 passengers", rate: "\u20B915/km" },
      { name: "Innova Crysta (Recommended)", capacity: "5-6 passengers", rate: "\u20B918/km" }
    ],
    features: [
      "Patient and respectful drivers trained for senior care",
      "Smooth, gentle driving avoiding sudden stops",
      "Door-to-door assistance (car to destination entrance)",
      "Comfortable AC temperature management",
      "Frequent rest stops on long journeys",
      "Easy communication (Hindi/English speaking drivers)"
    ],
    pricing: { sedan: `₹${PER_KM.sedan}/km`, suv: "\u20B915/km", innova: "\u20B918/km", halfDay: "\u20B91,500", fullDay: "\u20B92,500" },
    safetyMeasures: [
      "Drivers trained in elder-care awareness",
      "Smooth driving protocol (no sudden brakes)",
      "Clean and sanitized vehicles",
      "First-aid kit on board",
      "Emergency helpline card provided to passenger",
      "Family member updated on trip status via WhatsApp"
    ],
    whoIsItFor: [
      "Senior citizens traveling alone",
      "Elderly parents visiting children in other cities",
      "Temple and pilgrimage visits for seniors",
      "Senior citizen group outings",
      "Hospital and doctor visit transport",
      "Airport pickup for elderly travelers"
    ],
    description: "Triveni Cabs™ understands that senior citizens deserve extra care and patience during travel. Our senior citizen travel service is designed with the unique needs of elderly passengers in mind, from smooth driving to door-to-door assistance.\n\nOur drivers are specifically selected for their patience, respectfulness, and awareness of elder care. They assist with luggage, help with getting in and out of the vehicle, and drive gently to avoid discomfort. For long-distance trips, they plan frequent rest stops.\n\nWhether your elderly parents need a ride to the temple, hospital, airport, or a family function in another city, Triveni Cabs™ provides the reliable and caring transport they deserve. Family members receive WhatsApp trip updates for peace of mind.",
    faqs: [
      { question: "What makes your service senior-citizen friendly?", answer: "Patient drivers trained in elder care, smooth gentle driving, door-to-door assistance, comfortable AC temperature, frequent rest stops, and family WhatsApp updates. Innova recommended for easy entry/exit." },
      { question: "Can a senior citizen travel alone in your cab?", answer: "Yes! Many senior citizens travel alone with our service. The driver assists with everything from luggage to navigation at the destination. Family members receive trip updates via WhatsApp." },
      { question: "What vehicle is best for senior citizens?", answer: "Innova Crysta is our top recommendation. Its higher seating position makes entry/exit easier, sliding door option in some models, and spacious interior for comfort." },
      { question: "Do you offer regular pickup for senior citizens?", answer: "Yes! Weekly and monthly packages for regular temple visits, hospital appointments, or evening outings. Same driver assigned for familiarity and trust." },
      { question: "Is the driver patient with slow-moving elderly passengers?", answer: "Absolutely. Our senior citizen drivers are selected for patience and empathy. They help with walking support, wait without rushing, and ensure comfort at every step." },
      { question: "Can you help with wheelchair for elderly passengers?", answer: "Yes, drivers assist with foldable wheelchairs. For permanent wheelchair users, SUV or Innova provides adequate space. Driver loads and unloads the wheelchair." },
      { question: "Do you provide senior citizen group outings?", answer: "Yes! We arrange senior citizen group outings in Tempo Travellers or buses. Perfect for mandir trips, picnics, or social group excursions. Special group rates available." },
      { question: "Is this service available for outstation trips?", answer: "Yes! Popular senior citizen outstation trips include temple tours (Haridwar, Varanasi, Mathura), hill stations, and family visits. Multi-day packages with frequent rest stops." }
    ]
  },
  {
    slug: "women-safety-cab-service",
    title: "Women Safety Cab Service | Secure Travel for Women",
    serviceType: "Women Safety Transport",
    tagline: "Verified Drivers, GPS Tracked, SOS Enabled Cabs for Women",
    vehicles: [
      { name: "Sedan (Swift Dzire)", capacity: "4 passengers", rate: `₹${PER_KM.sedan}/km` },
      { name: "SUV (Ertiga)", capacity: "6 passengers", rate: "\u20B915/km" },
      { name: "Innova Crysta", capacity: "6 passengers", rate: "\u20B918/km" }
    ],
    features: [
      "Background-verified and police-cleared drivers",
      "Real-time GPS tracking shared with emergency contact",
      "SOS panic button connected to control room",
      "Trip details shared with family via WhatsApp",
      "24/7 women helpline number",
      "Night ride safety protocol with route monitoring"
    ],
    pricing: { sedan: `₹${PER_KM.sedan}/km`, suv: "\u20B915/km", innova: "\u20B918/km", nightSurcharge: "No extra night charges for women safety cabs" },
    safetyMeasures: [
      "Drivers verified with Aadhaar, license, and police clearance",
      "Live GPS tracking accessible to passenger and family",
      "Dedicated women safety helpline (separate from general helpline)",
      "Automatic alerts if route deviates",
      "Driver photo and details shared before trip",
      "Post-trip feedback mandatory for quality control"
    ],
    whoIsItFor: [
      "Women traveling alone for work or personal trips",
      "Late-night office returns",
      "Women corporate employees",
      "Solo women tourists",
      "College-going women students",
      "Women traveling to hospitals or airports"
    ],
    description: "Triveni Cabs™ is committed to providing safe travel for women. Our women safety cab service goes beyond basic transportation with multiple safety layers including verified drivers, live GPS tracking, SOS panic buttons, and dedicated helplines.\n\nEvery driver on our women safety roster undergoes rigorous background verification including police clearance, Aadhaar verification, and driving history check. Before the trip, the driver's photo, name, and vehicle details are shared with the passenger and her emergency contact.\n\nWhether you need a late-night cab from office, early morning airport pickup, or outstation travel alone, our women safety cabs ensure you travel with confidence. No extra night charges, no compromise on safety.",
    faqs: [
      { question: "How do you ensure driver safety for women passengers?", answer: "Every driver undergoes police verification, Aadhaar check, and background screening. Driver details (photo, name, vehicle number) are shared with passenger and emergency contact before trip start." },
      { question: "Is GPS tracking available for women safety cabs?", answer: "Yes! Live GPS tracking link is shared with passenger and her designated emergency contact. Our control room monitors the route for any deviations." },
      { question: "Is there a night surcharge for women safety cabs?", answer: "No! We do not charge extra for night rides on women safety cabs. Our commitment to women safety means affordable safe travel at all hours." },
      { question: "What if I feel unsafe during the ride?", answer: "Press the SOS button (shared via link) or call our dedicated women safety helpline. Our control room immediately contacts local police and your emergency contact. We take every alert seriously." },
      { question: "Can I request a female driver?", answer: "We are working on building a female driver roster. Currently not available. However, all our male drivers on the women safety roster are thoroughly verified and trained in professional conduct." },
      { question: "Is this service available for outstation trips?", answer: "Yes! Women safety protocols apply on all trips, local or outstation. For outstation trips, trip tracking and regular check-ins continue throughout the journey." },
      { question: "How do I book a women safety cab?", answer: "Call 7668570551 or WhatsApp mentioning you need a women safety cab. We assign a verified driver and share all details before pickup." },
      { question: "Do you provide corporate women cab service?", answer: "Yes! We offer corporate contracts for women employees including late-night drops, early morning pickups, and dedicated vehicles. Many IT companies in Delhi NCR use our service." }
    ]
  },
  {
    slug: "pet-friendly-cab-service",
    title: "Pet-Friendly Cab Service | Travel with Your Pets",
    serviceType: "Pet-Friendly Transport",
    tagline: "Comfortable Rides for You and Your Furry Friends",
    vehicles: [
      { name: "Sedan (with pet cover)", capacity: "4 passengers + 1 pet", rate: "\u20B915/km" },
      { name: "SUV (recommended for pets)", capacity: "5 passengers + 1-2 pets", rate: "\u20B918/km" },
      { name: "Innova (best for large pets)", capacity: "5 passengers + large pet", rate: "\u20B922/km" }
    ],
    features: [
      "Pet-friendly drivers who love animals",
      "Seat covers and floor mats for easy cleaning",
      "AC temperature adjusted for pet comfort",
      "Stops for pet walks on long trips",
      "Boot space for pet carriers and supplies",
      "Clean-up kit available in vehicle"
    ],
    pricing: { sedan: "\u20B915/km", suv: "\u20B918/km", innova: "\u20B922/km", petSurcharge: "\u20B9200 flat pet accommodation charge" },
    safetyMeasures: [
      "Pet-safe vehicle interiors (no sharp edges)",
      "Protective seat covers for pet comfort",
      "Drivers trained in basic pet travel awareness",
      "Regular pet walk stops every 2-3 hours on long trips",
      "AC maintained for pet-appropriate temperature",
      "Emergency vet contacts available in each city"
    ],
    whoIsItFor: [
      "Pet parents relocating to a new city",
      "Vet clinic visits with pets",
      "Airport transfers with pets",
      "Pet parents going on vacation with their pets",
      "Dog park or grooming salon trips",
      "Pet adoption pickup"
    ],
    description: "Finding a cab that accepts pets can be frustrating. Triveni Cabs™ offers dedicated pet-friendly cab service where your furry, feathered, or scaled companion is welcome. Our pet-friendly vehicles come with protective seat covers, and our drivers are animal lovers who ensure your pet travels comfortably.\n\nWhether you need a quick ride to the vet, an airport transfer with your dog, or a long-distance move with your cat, our pet-friendly cabs accommodate pets of all sizes. SUV and Innova are recommended for larger dogs, while sedans work well for cats and small dogs in carriers.\n\nA flat pet accommodation charge of Rs 200 covers the extra cleaning required after the trip. No hidden charges, no judgmental drivers, just comfortable travel for the whole family, including the four-legged members.",
    faqs: [
      { question: "Do your cabs really allow pets?", answer: "Yes! Our pet-friendly cabs are specifically designated for passengers traveling with pets. Dogs, cats, birds, and other domesticated pets are welcome. A \u20B9200 pet accommodation charge applies." },
      { question: "What is the extra charge for traveling with a pet?", answer: "A flat \u20B9200 pet accommodation charge covers extra cleaning. No other hidden charges. Per km rates: sedan \u20B915/km, SUV \u20B918/km, Innova \u20B922/km." },
      { question: "Do I need a pet carrier?", answer: "Pet carriers are recommended but not mandatory. Small pets in carriers can sit on the seat. Large dogs can sit on the protected back seat or in the boot area of an SUV." },
      { question: "Can I take my dog on a long-distance cab trip?", answer: "Yes! For long-distance trips, we plan pet walk stops every 2-3 hours. Carry water, food, and a leash. SUV is recommended for long trips with dogs for space and comfort." },
      { question: "Are drivers comfortable with pets?", answer: "Our pet-friendly cab drivers are selected because they are comfortable with and enjoy animals. They will not refuse or mistreat your pet." },
      { question: "Can I book a pet-friendly cab for airport transfer?", answer: "Yes! We transport pets to and from airports regularly. Please check airline pet policies and carry required documentation. We drop you at the departure terminal with your pet." },
      { question: "Is the car cleaned after a pet ride?", answer: "Yes, vehicles are thoroughly cleaned after every pet ride. The \u20B9200 pet charge covers this cleaning. Seat covers are replaced and interiors vacuumed." },
      { question: "Can I book for pet relocation to another city?", answer: "Yes! We provide long-distance pet transport. Delhi to Jaipur, Agra, or even further. The pet must be accompanied by the owner or a caretaker. Unaccompanied pet transport not available." }
    ]
  },
  {
    slug: "wheelchair-accessible-cab",
    title: "Wheelchair Accessible Cab Service | Mobility-Friendly Transport",
    serviceType: "Accessible Transportation",
    tagline: "Dignified and Comfortable Travel for Wheelchair Users",
    vehicles: [
      { name: "SUV (Ertiga/Innova)", capacity: "Passenger + foldable wheelchair", rate: "\u20B915/km" },
      { name: "Innova Crysta (Recommended)", capacity: "Passenger + standard wheelchair", rate: "\u20B918/km" },
      { name: "Tempo Traveller (Modified)", capacity: "Wheelchair ramp equipped", rate: "\u20B925/km" }
    ],
    features: [
      "Drivers trained in wheelchair handling and patient care",
      "Spacious vehicles for wheelchair accommodation",
      "Door-to-door assistance (home to destination entrance)",
      "Ramp-equipped vehicles available on request",
      "Extra time allotted for boarding and deboarding",
      "Companion seating alongside wheelchair user"
    ],
    pricing: { suv: "\u20B915/km", innova: "\u20B918/km", tempoModified: "\u20B925/km", minimumFare: "\u20B9600", assistanceCharge: "Free of charge" },
    safetyMeasures: [
      "Drivers trained in wheelchair loading/unloading",
      "Secure wheelchair placement during travel",
      "Smooth driving to prevent wheelchair shifting",
      "First-aid kit and emergency support",
      "Direct hospital/venue entrance drop-off",
      "Emergency helpline for accessibility needs"
    ],
    whoIsItFor: [
      "Wheelchair-bound individuals for daily commute",
      "Hospital and rehabilitation center visits",
      "Temple and tourist attraction visits",
      "Airport transfers for wheelchair users",
      "Wedding and family function attendance",
      "Specially-abled travelers on pilgrimage"
    ],
    description: "Everyone deserves comfortable and dignified travel. Triveni Cabs™ wheelchair accessible cab service is designed for passengers who use wheelchairs or have mobility challenges. Our drivers are trained to assist with wheelchair loading, secure placement, and smooth driving.\n\nWe offer spacious SUVs and Innova Crystas that accommodate foldable and standard wheelchairs. For permanent wheelchair users, our modified Tempo Travellers with ramps provide the most convenient boarding experience.\n\nThe driver assists from your doorstep to the destination entrance, not just the vehicle. Whether you are going to the hospital, airport, temple, or a family celebration, we ensure you travel with comfort and dignity. No extra charge for wheelchair assistance.",
    faqs: [
      { question: "Do your cabs accommodate wheelchairs?", answer: "Yes! SUV and Innova accommodate foldable wheelchairs in the boot. Innova Crysta fits standard wheelchairs. Modified Tempo Travellers have ramps for wheelchair boarding without folding." },
      { question: "Is there extra charge for wheelchair assistance?", answer: "No! Wheelchair loading/unloading assistance by the driver is free of charge. Our per-km rates cover all assistance. We believe accessible travel should not cost extra." },
      { question: "Do drivers know how to handle wheelchairs?", answer: "Yes, all drivers on our accessible cab roster are trained in wheelchair handling, loading into vehicle, securing during travel, and assisting at the destination." },
      { question: "Can you accommodate electric/motorized wheelchairs?", answer: "Innova Crysta can accommodate most foldable electric wheelchairs. Non-foldable motorized wheelchairs require our modified Tempo Traveller with ramp access." },
      { question: "Is this service available for outstation trips?", answer: "Yes! Wheelchair accessible cabs available for outstation travel. We plan rest stops with accessible facilities and ensure smooth driving throughout." },
      { question: "Can I book regular daily transport for a wheelchair user?", answer: "Yes, we offer daily, weekly, and monthly packages for regular wheelchair transport needs. Same driver assigned for comfort and familiarity." },
      { question: "Do you drop at the hospital entrance directly?", answer: "Yes! Our drivers go beyond normal drop points. They navigate to the closest accessible entrance and assist until the passenger is safely inside." },
      { question: "How do I book a wheelchair accessible cab?", answer: "Call 7668570551 or WhatsApp mentioning you need a wheelchair accessible cab. Specify wheelchair type (foldable/electric/standard) so we assign the right vehicle." }
    ]
  }
];

export function getSpecialTransportBySlug(slug) {
  return specialTransportData.find(s => s.slug === slug);
}

export function getAllSpecialTransportSlugs() {
  return specialTransportData.map(s => s.slug);
}
