import { PER_KM, OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { cancellationAnswer } from '@/lib/seo/cancellation-policy';

export const rentalPackageData = [
  {
    slug: "half-day-cab-rental",
    // h1 lead taken from this page's own title. The h1 used to be
    // templated as "<duration> Cab Rental Package" — "30 days Cab Rental
    // Package" for this one — a phrase nobody searches, while the title
    // and slug already carried the real one.
    headingLead: "Half Day Cab Rental",
    headingTail: "4 Hours, 40 km",
    title: "Half Day Cab Rental | 4 Hours 40 km Package",
    duration: "4 hours",
    km: "40 km included",
    hours: 4,
    kmIncluded: 40,
    fares: { sedan: "\u20B91,500", suv: "\u20B92,200", innova: "\u20B92,800" },
    extraKm: { sedan: `${rupees(PER_KM.sedan)}/km`, suv: "\u20B915/km", innova: "\u20B918/km" },
    extraHour: { sedan: "\u20B9200/hr", suv: "\u20B9300/hr", innova: "\u20B9350/hr" },
    bestFor: [
      "Shopping trips to malls and markets",
      "Doctor and hospital visits",
      "Quick business meetings",
      "Airport transfers with stops",
      "Local errands and bank visits",
      "School or coaching pickup"
    ],
    cities: ["Delhi", "Agra", "Jaipur", "Noida", "Gurgaon", "Ghaziabad", "Faridabad", "Lucknow"],
    inclusions: ["AC vehicle", "Experienced driver", "Fuel charges", "40 km distance", "4 hours duration"],
    exclusions: ["Toll charges (if applicable)", "Parking charges", "Extra km/hour charges", "Night charges (after 10 PM)"],
    description: "Need a cab for a few hours? Our half-day cab rental package gives you a dedicated AC vehicle with driver for 4 hours and 40 km at a flat rate. Perfect for quick errands, shopping trips, doctor visits, or business meetings within the city.\n\nNo surge pricing, no waiting for rides, no shared cabs. Your driver waits while you shop, visit the doctor, or attend meetings. The vehicle is exclusively yours for the entire 4-hour duration.\n\nAvailable across all major cities including Delhi NCR, Agra, Jaipur, and Lucknow. Book a sedan for solo or couple trips, SUV for families, or Innova for maximum comfort. All vehicles are AC and well-maintained with professional drivers.",
    speakableLead: "A half-day cab rental gives you a dedicated AC car and driver for 4 hours and 40 km at a flat rate \u2014 \u20B91,500 for a Sedan, \u20B92,200 for an SUV, and \u20B92,800 for an Innova Crysta. The driver waits at every stop with no surge pricing, making it ideal for shopping, doctor visits, and short meetings. Book in under 2 minutes on 7668570551.",
    relatedLinks: [
      { href: "/full-day-cab-rental", label: "Full Day Cab Rental (8hr/80km)", desc: "Better value for a full day out" },
      { href: "/local-taxi", label: "Local Taxi by the Hour", desc: "Hourly packages in 50+ cities" },
      { href: "/outstation-cabs", label: "Outstation Cab Service", desc: "Intercity trips from \u20B911/km" },
      { href: "/airport-city-tour-combo", label: "Airport + City Tour Combo", desc: "12hr / 120km arrival day package" }
    ],
    faqs: [
      { question: "What is the half-day cab rental fare?", answer: "Half-day (4 hours/40 km) cab rental starts at \u20B91,500 for sedan, \u20B92,200 for SUV, and \u20B92,800 for Innova Crysta. Extra km at \u20B912-18/km and extra hour at \u20B9200-350/hr." },
      { question: "What happens if I exceed 4 hours or 40 km?", answer: "Extra hours are charged at \u20B9200-350 per hour depending on vehicle. Extra km at \u20B912-18 per km. Billing is based on whichever limit is exceeded first." },
      { question: "Can I use half-day rental for airport pickup?", answer: "Yes! Half-day rental is perfect for airport pickup with stops. If you need only airport transfer without stops, our one-way airport cab is more economical." },
      { question: "Is driver tip included in the fare?", answer: "Driver tip is not included in the fare but is appreciated. The fare covers vehicle, driver, and fuel charges for the 4-hour/40 km package." },
      { question: "Can I book half-day rental for tomorrow?", answer: "Yes! Book anytime for next-day or same-day rental. Same-day bookings depend on vehicle availability. We recommend booking at least a few hours in advance." },
      { question: "What vehicles are available for half-day rental?", answer: "Sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), and Premium (Innova Crysta, Fortuner). All vehicles are AC with clean interiors." },
      { question: "Is fuel included in the half-day package?", answer: "Yes, fuel is included for the 40 km limit. Extra km fuel is covered in the per-km charges. No hidden fuel surcharges." },
      { question: "Can I extend the half-day package to full day?", answer: "Yes! You can extend on the spot. The difference between half-day and full-day rate will be adjusted. Or book our full-day package directly for better value." },
      { question: "Is a half-day rental cheaper than booking multiple Ola/Uber rides?", answer: "For a multi-stop half day, yes. App cabs charge per ride plus surge and you re-book at every stop. A 4hr/40km half-day rental at \u20B91,500 keeps one car and driver waiting throughout \u2014 usually cheaper than 3-4 separate app rides for a shopping or hospital morning." },
      { question: "How do I pay for a half-day cab rental?", answer: "Pay the driver at the end of the trip by cash or UPI (Google Pay/PhonePe/Paytm). No advance is needed for most local half-day bookings. GST invoices are available for corporate clients." },
      { question: "Which cities is half-day cab rental available in?", answer: "Half-day rental is available in Delhi, Agra, Jaipur, Noida, Gurgaon, Ghaziabad, Faridabad, and Lucknow, with more North India cities on request. Call 7668570551 to confirm your city." },
      { question: "Can I get the same driver and car for the whole 4 hours?", answer: "Yes. The vehicle and a single verified driver are exclusively yours for the entire 4-hour package. The driver waits at every stop \u2014 there is no re-assignment and no extra waiting charge within the package." }
    ]
  },
  {
    slug: "full-day-cab-rental",
    headingLead: "Full Day Cab Rental",
    headingTail: "8 Hours, 80 km",
    title: "Full Day Cab Rental | 8 Hours 80 km Package",
    duration: "8 hours",
    km: "80 km included",
    hours: 8,
    kmIncluded: 80,
    fares: { sedan: "\u20B92,500", suv: "\u20B93,500", innova: "\u20B94,500" },
    extraKm: { sedan: `${rupees(PER_KM.sedan)}/km`, suv: "\u20B915/km", innova: "\u20B918/km" },
    extraHour: { sedan: "\u20B9200/hr", suv: "\u20B9300/hr", innova: "\u20B9350/hr" },
    bestFor: [
      "Full day city sightseeing",
      "Business meetings across the city",
      "Wedding function transport",
      "Shopping marathon day",
      "Multiple hospital or office visits",
      "Corporate guest pickup and drop"
    ],
    cities: ["Delhi", "Agra", "Jaipur", "Noida", "Gurgaon", "Ghaziabad", "Faridabad", "Lucknow", "Chandigarh", "Dehradun"],
    inclusions: ["AC vehicle", "Experienced driver", "Fuel charges", "80 km distance", "8 hours duration", "Multiple stops allowed"],
    exclusions: ["Toll charges (if applicable)", "Parking charges", "Extra km/hour charges", "Night charges (after 10 PM)"],
    description: "Our full-day cab rental gives you a dedicated vehicle and driver for 8 hours and 80 km. This is our most popular rental package, perfect for city sightseeing, business travel, wedding functions, or any day when you need reliable transport at your disposal.\n\nWith 8 hours and 80 km, you have ample time and distance for a full day of activities. The driver waits at each stop and takes you wherever you need to go within the city. No app-based surge pricing, no ride cancellations, and no sharing your cab.\n\nIdeal for tourists exploring Delhi, Agra, or Jaipur in a single day. Also perfect for locals who need a reliable car for wedding preparations, business meetings, or family outings.",
    speakableLead: "A full-day cab rental gives you a dedicated AC car and driver for 8 hours and 80 km at a flat rate \u2014 \u20B92,500 for a Sedan, \u20B93,500 for an SUV, and \u20B94,500 for an Innova Crysta. The driver waits at every stop with no surge pricing, making it ideal for full-day city sightseeing, business travel, and wedding functions. Book in under 2 minutes on 7668570551.",
    relatedLinks: [
      { href: "/half-day-cab-rental", label: "Half Day Cab Rental (4hr/40km)", desc: "From \u20B91,500 for shorter trips" },
      { href: "/local-taxi", label: "Local Taxi by the Hour", desc: "Flexible hourly packages, 50+ cities" },
      { href: "/outstation-cabs", label: "Outstation Cab Service", desc: "Intercity trips from \u20B911/km" },
      { href: "/airport-city-tour-combo", label: "Airport + City Tour Combo", desc: "12hr / 120km arrival day package" }
    ],
    faqs: [
      { question: "What is the full-day cab rental fare?", answer: "Full-day (8 hours/80 km) rental starts at \u20B92,500 for sedan, \u20B93,500 for SUV, and \u20B94,500 for Innova Crysta. One of the best rates in the market for a dedicated car with driver." },
      { question: "Can I use full-day rental for sightseeing?", answer: "Yes! Full-day rental is perfect for city sightseeing. Cover all major attractions in Delhi, Agra, or Jaipur within 8 hours. Our drivers double as informal guides for popular tourist spots." },
      { question: "What if my day exceeds 8 hours?", answer: "Extra hours charged at \u20B9200/hr (sedan) to \u20B9350/hr (Innova). Extra km at \u20B912-18/km. We inform you before charges exceed, so no surprise billing." },
      { question: "Is full-day rental better than booking multiple rides?", answer: "Much better! With individual app-based rides, you pay surge pricing, wait for drivers, and deal with cancellations. Full-day rental gives you a fixed rate with zero waiting time and a dedicated driver." },
      { question: "Can I use full-day cab for outstation trips?", answer: "Full-day packages are for local/city use. For outstation trips, our outstation cab packages offer better value with higher km limits and driver accommodation included." },
      { question: "Do you provide full-day rental for corporate clients?", answer: "Yes! We offer corporate accounts with monthly billing, dedicated vehicles, and priority service. Special rates for regular corporate bookings. Call for corporate pricing." },
      { question: "Is the driver available for the entire 8 hours?", answer: "Yes, the driver and vehicle are exclusively yours for the full 8 hours. They wait at every stop. No minimum stop time, no extra waiting charges within the package." },
      { question: "Can I book full-day rental for multiple consecutive days?", answer: "Yes! For 2-3 day local rentals, we offer multi-day packages with better daily rates. For 7+ days, see our monthly rental options for the best value." },
      { question: "How many tourist spots can I cover in a full-day 8-hour rental?", answer: "Typically 5-7 major attractions in a city like Delhi, Agra, or Jaipur. For example in Delhi: India Gate, Red Fort, Qutub Minar, Humayun's Tomb, Lotus Temple and Akshardham. The driver suggests the most efficient routing to avoid traffic." },
      { question: "How do I pay for a full-day cab rental?", answer: "Pay the driver at the end of the day by cash or UPI (Google Pay/PhonePe/Paytm). No advance is needed for most local full-day bookings. GST invoices are available for corporate and tour bookings." },
      { question: "Which cities is full-day cab rental available in?", answer: "Full-day rental is available in Delhi, Agra, Jaipur, Noida, Gurgaon, Ghaziabad, Faridabad, Lucknow, Chandigarh, and Dehradun, with more North India cities on request. Call 7668570551 to confirm your city." },
      { question: "Can I get the same driver and car for the whole 8 hours?", answer: "Yes. The vehicle and a single verified, GPS-tracked driver are exclusively yours for the full 8-hour package. The driver waits at every stop, so there is no re-assignment and no extra waiting charge within the package limits." }
    ]
  },
  {
    slug: "monthly-car-rental",
    headingLead: "Monthly Car Rental",
    headingTail: "with Driver, 30 Days",
    title: "Monthly Car Rental with Driver | Long-Term Hire Packages",
    duration: "30 days",
    km: "2,500 km included",
    hours: 240,
    kmIncluded: 2500,
    fares: { sedan: "\u20B935,000/month", suv: "\u20B950,000/month", innova: "\u20B960,000/month" },
    extraKm: { sedan: "\u20B910/km", suv: "\u20B913/km", innova: "\u20B916/km" },
    extraHour: { sedan: "\u20B9150/hr", suv: "\u20B9200/hr", innova: "\u20B9250/hr" },
    bestFor: [
      "Corporate executive transport",
      "Film and TV shoot vehicles",
      "Project-based business travel",
      "Extended family visits to India",
      "Temporary car replacement",
      "Construction site commute"
    ],
    cities: ["Delhi NCR", "Agra", "Jaipur", "Lucknow", "Chandigarh", "Varanasi"],
    inclusions: ["AC vehicle", "Dedicated driver", "Fuel for 2500 km", "8 hrs/day usage", "Driver salary included", "Vehicle maintenance"],
    exclusions: ["Toll and parking", "Extra km/hour charges", "Outstation overnight charges", "Festival/holiday surcharge"],
    description: "Our monthly car rental with driver is the most economical option for anyone needing regular transportation for 30 days or more. Get a dedicated AC vehicle and professional driver at a fraction of daily rental costs.\n\nPerfect for corporate executives who need daily office commute, businesses requiring client transport, film shoots needing location vehicles, or NRIs visiting India for extended stays. With 2,500 km and 8 hours daily included, most users never exceed the limits.\n\nAll vehicles are well-maintained and come with experienced, professionally trained drivers. Monthly packages include driver salary, fuel, and basic vehicle maintenance. Just book and ride, no hidden costs.",
    faqs: [
      { question: "What is the monthly car rental rate?", answer: "Monthly car rental with driver starts at \u20B935,000/month for sedan, \u20B950,000/month for SUV, and \u20B960,000/month for Innova Crysta. Includes 2,500 km and 8 hours/day usage." },
      { question: "Is driver salary included in monthly rental?", answer: "Yes, driver salary is included in the package. You do not need to pay the driver separately. Only toll and parking charges are extra at actual." },
      { question: "Can I use the monthly rental for outstation trips?", answer: "The base package is for local use (8 hrs/day). For outstation trips, additional charges apply based on km and driver overnight allowance. We offer flexible plans that include outstation use." },
      { question: "What if I need the car for less than 30 days?", answer: "We offer weekly (7-day) and fortnightly (15-day) packages at slightly higher per-day rates. Monthly package offers the best value. Minimum rental period is 7 days." },
      { question: "Is the same driver assigned every day?", answer: "Yes, we assign a dedicated driver for monthly rentals. A backup driver is available for the primary driver's weekly off. This ensures consistency and familiarity with your schedule." },
      { question: "Do you offer monthly rental for companies?", answer: "Yes! Corporate monthly plans include GST billing, dedicated account manager, backup vehicle guarantee, and flexible payment terms. Many companies in Delhi NCR use our monthly service." },
      { question: "What is included in vehicle maintenance?", answer: "Regular servicing, cleaning, breakdown assistance, and tyre maintenance are included. Any damage due to road conditions is covered. Accident damage assessment is case-by-case." },
      { question: "Can I change the vehicle during the monthly period?", answer: "Vehicle upgrades/changes are possible with advance notice, subject to availability. Downgrading to a smaller vehicle is also possible with fare adjustment." }
    ]
  },
  {
    slug: "airport-city-tour-combo",
    headingLead: "Airport Pickup + City Tour",
    headingTail: "Combo Package",
    title: "Airport Pickup + City Tour Combo Package | Best Value",
    duration: "12 hours",
    km: "120 km included",
    hours: 12,
    kmIncluded: 120,
    fares: { sedan: "\u20B93,500", suv: "\u20B95,000", innova: "\u20B96,500" },
    extraKm: { sedan: `${rupees(PER_KM.sedan)}/km`, suv: "\u20B915/km", innova: "\u20B918/km" },
    extraHour: { sedan: "\u20B9200/hr", suv: "\u20B9300/hr", innova: "\u20B9350/hr" },
    bestFor: [
      "Tourists arriving at Delhi airport",
      "Business travelers with day meetings",
      "Layover sightseeing (6+ hours layover)",
      "NRI families arriving for visits",
      "Corporate guest pickup with city tour",
      "Conference delegates needing transport"
    ],
    cities: ["Delhi (IGI Airport)", "Agra", "Jaipur"],
    inclusions: ["Airport pickup with flight tracking", "Name board at arrival", "AC vehicle", "City sightseeing", "120 km and 12 hours", "Driver as informal guide"],
    exclusions: ["Monument entry tickets", "Toll and parking", "Food and beverages", "Extra km/hour charges"],
    description: "Our Airport + City Tour combo package is the best value for travelers arriving at Delhi IGI Airport who want to see the city on the same day. Get picked up at the airport with a name board, and immediately start your city tour in the same vehicle.\n\nWith 12 hours and 120 km, you can comfortably cover all major Delhi attractions including India Gate, Red Fort, Qutub Minar, Humayun's Tomb, Lotus Temple, and Akshardham. Or choose a focused tour of Old Delhi or South Delhi.\n\nNo need to book separate airport cab and city cab. One vehicle, one driver, one price. Our drivers know the best routes and timing for all major tourist spots, helping you maximize your day.",
    faqs: [
      { question: "What does the airport + city tour combo include?", answer: "Airport pickup with name board, flight tracking, AC vehicle for 12 hours/120 km, city sightseeing with driver as informal guide. Entry tickets and food not included." },
      { question: "What is the combo package fare?", answer: "Sedan \u20B93,500, SUV \u20B95,000, Innova \u20B96,500 for 12 hours/120 km. This is 30% cheaper than booking airport cab and city tour separately." },
      { question: "Can I use this combo for Agra airport + Taj Mahal tour?", answer: "Currently this combo is available for Delhi IGI Airport. For Agra, we offer separate airport pickup and Agra tour packages. Call for custom Agra combo pricing." },
      { question: "What if my flight is delayed?", answer: "We track your flight in real-time. The driver waits at no extra charge for flight delays up to 1 hour. Longer delays may adjust the total tour time slightly." },
      { question: "Can I be dropped at a hotel at the end of the tour?", answer: "Yes! The combo includes hotel drop-off. If your hotel is outside the 120 km limit, extra km charges apply at the standard rate." },
      { question: "How many tourist spots can I cover in 12 hours?", answer: "Typically 6-8 spots comfortably. Popular itinerary: India Gate, Red Fort, Jama Masjid, Chandni Chowk, Humayun Tomb, Qutub Minar, Lotus Temple. Driver suggests optimal routing." },
      { question: "Is this combo available for domestic terminal arrivals?", answer: "Yes! Available for both Terminal 1 (domestic) and Terminal 3 (international/domestic). Driver meets you at the designated pickup point with a name board." },
      { question: "Can I use the combo for airport departure too?", answer: "The standard combo covers arrival + city tour + hotel drop. For a combo that includes departure drop, ask for our round-trip airport combo package at additional charges." }
    ]
  },
  {
    slug: "multi-day-cab-hire",
    headingLead: "Multi-Day Cab Hire",
    headingTail: "2 to 7 Day Packages",
    title: "Multi-Day Cab Hire | 2-7 Day Outstation Packages",
    duration: "2-7 days",
    km: `${OUTSTATION_MIN_KM} km/day included`,
    hours: "Flexible",
    kmIncluded: OUTSTATION_MIN_KM,
    // A day of outstation hire is the daily minimum at the published per-km rate; extra km at the same rate.
    fares: { sedan: `${rupees(OUTSTATION_MIN_KM * PER_KM.sedan)}/day`, suv: `${rupees(OUTSTATION_MIN_KM * PER_KM.suv)}/day`, innova: `${rupees(OUTSTATION_MIN_KM * PER_KM.innova)}/day` },
    extraKm: { sedan: `${rupees(PER_KM.sedan)}/km`, suv: `${rupees(PER_KM.suv)}/km`, innova: `${rupees(PER_KM.innova)}/km` },
    extraHour: { sedan: "N/A", suv: "N/A", innova: "N/A" },
    bestFor: [
      "Multi-city road trips",
      "Rajasthan circuit tours",
      "Uttarakhand char dham yatra",
      "Wedding week transport",
      "Golden Triangle tour (Delhi-Agra-Jaipur)",
      "Corporate multi-day offsite transport"
    ],
    cities: ["Pan India availability"],
    inclusions: ["AC vehicle", "Experienced driver", "Fuel and GST", `${OUTSTATION_MIN_KM} km/day`, "Flexible itinerary"],
    exclusions: ["Tolls and parking", "State entry taxes", "Driver night allowance, per night the driver is away", "Monument entry tickets", "Passenger meals", "Personal expenses"],
    description: `Our multi-day cab hire is designed for travelers who need a dedicated vehicle for 2 to 7 days of outstation travel. Whether it is a Golden Triangle tour, Rajasthan road trip, Char Dham Yatra, or multi-city business trip, our per-day packages offer the best value.\n\nWith ${OUTSTATION_MIN_KM} km per day included (billed as minimum daily km), you have flexibility to plan your own itinerary. The driver stays with you throughout, handling all driving while you enjoy the journey. Driver accommodation and meals are included in the package.\n\nPopular multi-day routes include Delhi-Agra-Jaipur (3 days), Rajasthan circuit (5-7 days), Uttarakhand pilgrimage (4-5 days), and Himachal road trip (5-7 days). We handle all logistics so you can focus on the experience.`,
    faqs: [
      { question: "What is the multi-day cab hire rate?", answer: `Multi-day hire starts at ${rupees(OUTSTATION_MIN_KM * PER_KM.sedan)}/day for a sedan (${OUTSTATION_MIN_KM} km/day included), ${rupees(OUTSTATION_MIN_KM * PER_KM.suv)}/day for an SUV and ${rupees(OUTSTATION_MIN_KM * PER_KM.innova)}/day for an Innova Crysta. The rate covers the vehicle, fuel, the driver and GST; tolls, parking, state entry and the driver's night allowance are at actual and stated before you travel.` },
      { question: "Is there a minimum km per day?", answer: `Yes, minimum billing is ${OUTSTATION_MIN_KM} km per day. If you travel less on one day, the unused km do not carry over. This minimum covers driver opportunity cost and vehicle availability.` },
      { question: "What is included in the multi-day package?", answer: "Vehicle, fuel, the driver and GST. Tolls, parking, state entry and the driver's night allowance are at actual and stated before you travel; your own meals, accommodation and entry tickets are yours." },
      { question: "Can I customize my multi-day itinerary?", answer: "Absolutely! Tell us your cities and we plan the most efficient route. You can change plans during the trip too. Driver is flexible and goes wherever you want." },
      { question: "What vehicles are available for multi-day hire?", answer: "Sedan (Swift Dzire/Honda Amaze), SUV (Ertiga), Innova Crysta, and Tempo Traveller. For long multi-day trips, we recommend Innova Crysta for best comfort." },
      { question: "How do I pay for a multi-day trip?", answer: "Pay 20% advance at booking. Remaining amount payable at the end of the trip. We provide a detailed km log and billing at trip conclusion. UPI, cash, and bank transfer accepted." },
      { question: "Can the driver recommend places to stay?", answer: "Yes! Our drivers know budget and mid-range hotels along all popular routes. They can help with hotel negotiations too. However, hotel booking is the passenger's responsibility." },
      { question: "What is the cancellation policy for multi-day hire?", answer: cancellationAnswer('a multi-day hire') }
    ]
  }
];

export function getRentalBySlug(slug) {
  return rentalPackageData.find(r => r.slug === slug);
}

export function getAllRentalSlugs() {
  return rentalPackageData.map(r => r.slug);
}
