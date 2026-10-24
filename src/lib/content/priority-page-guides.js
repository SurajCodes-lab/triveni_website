// Individually written additions. Loaded by server pages, never the full client dataset.
// Sources support visitor facts; journey checklists are practical planning advice.
export const priorityPageGuides = {
  // ── Listing-only overrides (Week 54) ────────────────────────────────────
  //
  // These two entries carry a metaTitle and metaDescription and no on-page
  // block, because the on-page content is already written in attractionBlogs.js
  // and does not need replacing. Only the listing does.
  //
  // WHY: both pages printed the opening hours in the title tag —
  //   "Qutub Minar Delhi Timings & Tickets: 7 AM-5 PM, Entry ₹35"
  //   "Agra Fort Timings & Tickets: 6 AM-6 PM, Entry ₹40"
  // — and they are the two worst performers in a seventeen-page cluster that
  // carries 965,003 impressions at 0.27%. Measured across the cluster, a clock
  // time in the title appears on 0% of the better half and 40% of the worse
  // half. A searcher who reads "7 AM-5 PM" in the result has the answer and no
  // reason to click; serp-ctr.js states the rule in its own header — "Never
  // lead a title or description with the fact Google already displays."
  //
  // The times and fees stay on the page, in its structured data and in its
  // answer block, where they serve the reader who did click.
  //
  // Prices are deliberately NOT removed from other titles in the cluster: City
  // Palace prints two rupee figures and converts at 0.30%, above the better
  // half's threshold, so the evidence does not support a blanket rule. See
  // week54/monument-cluster-finding.md, including the detector bug that made
  // the price signal look far stronger than it is.
  '/blog/qutub-minar-delhi-complete-guide-2026': {
    metaTitle: 'Qutub Minar: Timings, Metro Access & Visit Guide',
    metaDescription: 'Plan a Qutub Minar visit: when to arrive, the nearest metro and the walk from it, what the Qutb complex actually contains beyond the minaret, and where a cab can wait.',
  },
  '/blog/agra-fort-complete-guide-2026': {
    metaTitle: 'Agra Fort: Timings, Taj Views & Visit Guide',
    metaDescription: 'Plan an Agra Fort visit: which gate you enter by, where the Taj Mahal views are from inside the fort, how long the walk takes, and how to pair it with a Taj Mahal trip.',
  },

  '/blog/akshardham-temple-delhi-guide-2026': {
    metaTitle: 'Akshardham Delhi: Timings & Visit Planning',
    metaDescription: 'Check Akshardham entry and darshan times, Monday closure, exhibition tickets, phone rules and practical return-pickup advice for your Delhi visit.',
    title: 'Plan entry, exhibitions and your return pickup',
    intro: 'Decide whether you want mandir darshan only or an afternoon with exhibitions and the water show before arranging your Delhi cab.',
    sections: [
      ['Entry time is different from darshan time', 'The official visitor page lists first entry at 10 am and last entry at 6:30 pm, Tuesday to Sunday. Mandir darshan continues until 8 pm, but that does not mean you can enter the complex at 8 pm. Monday is the weekly closure.'],
      ['Leave time before the exhibition counter closes', 'The exhibition ticket window is listed as 11 am to 6 pm. If exhibitions are the main reason for your visit, allow time for security before reaching the counter. The water show is after sunset; confirm its timing for your visit.'],
      ['Agree a meeting point before depositing your phone', 'Mobile phones and luggage are not allowed inside. Agree your return meeting point and pickup time with the driver before entering, and keep a written contact number. Allow time to collect deposited belongings before the return journey.'],
    ],
    sources: [['Official Akshardham visitor information', 'https://akshardham.com/visitor-info/']],
    links: [['Plan a Delhi sightseeing cab', '/sightseeing/delhi'], ['Compare Delhi cab services', '/delhi']],
  },
  '/blog/ayodhya-ram-mandir-complete-travel-guide-2026': {
    metaTitle: 'Ayodhya Ram Mandir: Darshan & Travel Guide',
    metaDescription: 'Plan your Ayodhya Ram Mandir visit, local stops and return journey. Keep darshan arrangements separate from cab booking and choose the right itinerary.',
    title: 'Build your Ayodhya day around darshan',
    intro: 'Keep transport arrangements separate from temple entry arrangements. A cab booking is for your journey; it is not a darshan or aarti confirmation.',
    sections: [
      ['Set the pickup from your confirmed visit arrangements', 'Check the temple’s current instructions before fixing a tight arrival or return time. Share the travel date, actual arrival station or airport, accommodation and any confirmed visit slot when requesting your cab. Do not rely on a road journey estimate as a guaranteed queue time.'],
      ['Choose the additional stops your group can manage', 'Hanuman Garhi, Kanak Bhawan and Ram Ki Paidi are separate visits. Select the stops that matter to your group and allow time for walking, rest and meals. If someone needs assistance, discuss that before choosing the vehicle and the day’s sequence.'],
      ['Make the return journey explicit', 'Say whether you need only an Ayodhya drop, a vehicle retained for local visits, or a return to Lucknow or another city. Provide the final departure time and luggage count so these are included in the proposed itinerary rather than added on the road.'],
    ],
    sources: [['Ayodhya district: visitor destinations', 'https://ayodhya.nic.in/gallery/tourist-places/']],
    links: [['Lucknow to Ayodhya cab', '/lucknow-to-ayodhya'], ['Ayodhya travel planning', '/ayodhya-travel-guide']],
  },
  '/blog/india-gate-delhi-complete-guide-2026': {
    metaTitle: 'India Gate: Timings, Access & Visit Guide',
    metaDescription: 'Plan an India Gate visit with access guidance, Kartavya Path, nearby sights and pickup advice. Check separate arrangements for the National War Memorial.',
    title: 'Arrange an India Gate stop that fits your Delhi day',
    intro: 'An India Gate stop, a walk along Kartavya Path and a visit to the National War Memorial are different parts of an outing. Specify which ones you want when planning transport.',
    sections: [
      ['Do not treat public-area access as unrestricted entry', 'Delhi Tourism lists India Gate as accessible throughout the day but notes that some areas are not accessible after dark. Check local directions on arrival, and check separate visitor arrangements if you also want to enter the National War Memorial.'],
      ['Agree the permitted pickup point', 'Ask the driver to identify a permitted drop and return meeting point for the day. Send the group the same location and allow walking time between the vehicle and the monument. Avoid planning a stop that depends on the car waiting directly beside the arch.'],
      ['Keep a city stop distinct from an airport transfer', 'If you want India Gate on the way to a flight or train, include sightseeing and waiting time in the enquiry. Give your departure deadline and luggage details; an airport drop with an added visit is a different itinerary from a direct transfer.'],
    ],
    sources: [['Delhi Tourism: India Gate visitor information', 'https://delhitourism.gov.in/dt/explore_the_city/india_gate.html']],
    links: [['Delhi sightseeing options', '/sightseeing/delhi'], ['Delhi airport transfer information', '/airport-service/delhi']],
  },
  '/blog/hawa-mahal-jaipur-complete-guide-2026': {
    metaTitle: 'Hawa Mahal: Tickets, Timings & Visit Guide',
    metaDescription: 'Plan a Hawa Mahal photo stop or an inside visit, with ticket information, walking considerations and onward Jaipur sightseeing ideas.',
    title: 'Choose a Hawa Mahal photo stop or an inside visit',
    intro: 'Tell your driver whether Hawa Mahal is a short exterior stop or a visit inside the palace. That choice changes how much of your Jaipur day to set aside.',
    sections: [
      ['Separate the facade from the ticketed visit', 'Rajasthan Tourism describes the full facade as visible from across the road. Seeing that exterior is not the same experience as entering the palace. For an inside visit, confirm the current ticket and entry arrangements rather than assuming a photo stop includes admission.'],
      ['Plan the old-city stops as one part of your day', 'If City Palace, Jantar Mantar and market time are also on your list, share the complete list before confirming your sightseeing itinerary. Agree where the vehicle will meet you again and leave time for walking between stops instead of arranging a separate pickup for every photograph.'],
      ['Mention walking and access needs before booking', 'Discuss the group’s walking tolerance and any assistance needs when deciding between an exterior stop and a longer visit. Ask for a suitable drop point and confirm actual access arrangements with the attraction; choosing a larger car does not by itself resolve access inside a monument.'],
    ],
    sources: [['Rajasthan Tourism: Jaipur attractions', 'https://www.tourism.rajasthan.gov.in/jaipur.html']],
    links: [['Jaipur sightseeing itinerary', '/sightseeing/jaipur'], ['City Palace visitor guide', '/blog/city-palace-jaipur-complete-guide-2026']],
  },
  '/blog/lotus-temple-delhi-complete-guide-2026': {
    metaTitle: 'Lotus Temple: Timings & Delhi Visit Guide',
    metaDescription: 'Plan a Lotus Temple visit with opening-day guidance, quiet visiting advice, transport options and time for your next Delhi sightseeing stop.',
    title: 'Plan a quiet Lotus Temple visit and your next stop',
    intro: 'Build the visit around time inside the House of Worship, rather than treating it only as a photograph on a packed Delhi sightseeing list.',
    sections: [
      ['Check the opening day before starting', 'Delhi Tourism lists Monday as the weekly closure. Confirm current visitor hours before departure, especially around holidays, rather than assuming the closing time is the same throughout the year. Leave time for entry arrangements as well as the visit itself.'],
      ['Allow for a quiet visit', 'Treat the prayer and meditation space as a quiet part of your day. Agree a meeting place with your group before entering, and keep your phone silent. For a family outing, include time for everyone to regroup before calling the driver for the next pickup.'],
      ['Choose onward stops before requesting a quote', 'If the Lotus Temple is one part of a Delhi day out, provide the other desired stops and your final drop point. Mention large bags or an onward train or flight, so vehicle space and the return deadline are considered together.'],
    ],
    sources: [['Delhi Tourism: Lotus Temple', 'https://delhitourism.gov.in/tourist_place/bahai_temple.html']],
    links: [['Arrange Delhi sightseeing transport', '/sightseeing/delhi'], ['Compare another Delhi temple visit', '/blog/akshardham-temple-delhi-guide-2026']],
  },
  '/blog/nahargarh-fort-jaipur-complete-guide-2026': {
    metaTitle: 'Nahargarh Fort: Timings & Jaipur Visit Guide',
    metaDescription: 'Plan Nahargarh Fort entry, sunset viewing and your return to Jaipur. Distinguish the fort from the biological park and check attraction-specific access.',
    title: 'Plan the Nahargarh visit and the journey back',
    intro: 'Decide whether your priority is the palace, the city view or a wider Jaipur fort itinerary. Arrange the return pickup as carefully as the outward journey.',
    sections: [
      ['Check admission separately from sunset', 'A sunset plan does not guarantee access to every palace, museum or restaurant at that hour. Confirm the current admission and last-entry arrangements for the part you want to visit before setting the departure time. Do not assume one ticket or timetable covers every attraction.'],
      ['Use the correct Nahargarh destination', 'Nahargarh Fort and Nahargarh Biological Park are separate attractions listed by Rajasthan Tourism. Tell the driver which one you mean. If you want both, request them as separate stops rather than treating a fort booking as a zoo visit.'],
      ['Include waiting and the return to Jaipur', 'State whether the vehicle should wait while you visit and where you want to return afterwards. For a plan including Amber or Jaigarh, give the complete sequence when requesting the quote and avoid leaving the final return arrangement until the end of the evening.'],
    ],
    sources: [['Rajasthan Tourism: Nahargarh Fort', 'https://www.tourism.rajasthan.gov.in/nahargarh-fort.html'], ['Rajasthan Tourism: Biological Park', 'https://www.tourism.rajasthan.gov.in/nahargarh-biological-park.html']],
    links: [['Plan a Jaipur sightseeing cab', '/sightseeing/jaipur'], ['Amber Fort visitor guide', '/blog/amber-fort-jaipur-complete-guide-2026']],
  },
  '/toll-cost/delhi-to-dehradun': {
    title: 'Check the actual Delhi–Dehradun route before budgeting tolls',
    intro: 'The figures in this guide are planning estimates for its listed plazas, not a live toll quote for every possible route between Delhi and Dehradun.',
    sections: [
      ['Match the road and plazas to your journey', 'Confirm the route being used for your pickup and Dehradun drop before adding the listed tolls. Do not combine plaza lists from different roads or assume a total for one itinerary also covers an onward Mussoorie trip.'],
      ['Check the notified vehicle category and return conditions', 'Use the official plaza schedule for the vehicle’s toll class and travel date. Do not choose a toll category from the cab’s marketing label alone. A return-trip concession, where offered, has its own conditions; simply doubling the estimate is a budget allowance, not a confirmed return tariff.'],
      ['Request the cab and toll breakdown together', 'Ask whether the quote is for a one-way Dehradun drop or a return booking, and whether tolls, parking and other applicable charges are included or payable at actuals. Keep the agreed route and inclusions with the booking confirmation.'],
    ],
    sources: [['NHAI toll-plaza information', 'https://tis.nhai.gov.in/']],
    links: [['Delhi to Dehradun cab booking', '/one-way-cab/delhi-to-dehradun'], ['Delhi to Dehradun distance guide', '/distance/delhi-to-dehradun']],
  },
  '/toll-cost/delhi-to-haridwar': {
    title: 'Separate Haridwar road tolls from your complete trip cost',
    intro: 'Use the plaza list as a planning reference, then confirm the actual route, vehicle class and current charges before travel.',
    sections: [
      ['Confirm where the Haridwar journey finishes', 'A Haridwar drop and a journey continuing to Rishikesh are different itineraries. Share the hotel or final destination when requesting the quote, and check the toll schedule for the road that will actually be used.'],
      ['Check return conditions rather than assuming a discount', 'The toll authority’s schedule separates single and return journeys where applicable. Eligibility depends on the plaza and its conditions. Keep enough budget for the return, but do not treat a doubled one-way estimate or a presumed FASTag discount as a guaranteed charge.'],
      ['Keep parking and local waiting separate', 'If your plan includes local stops or an evening visit before returning to Delhi, specify them in advance. Ask for the cab charge, toll treatment, parking and waiting terms separately so a transport estimate is not mistaken for the complete cost of the outing.'],
    ],
    sources: [['NHAI toll-plaza information', 'https://tis.nhai.gov.in/']],
    links: [['Delhi to Haridwar cab options', '/delhi-to-haridwar'], ['Delhi to Haridwar driving distance', '/distance/delhi-to-haridwar']],
  },
  '/delhi-to-agra': {
    title: 'Choose an Agra drop or an Agra sightseeing day',
    intro: 'A cab to an Agra hotel, a same-day visit and a return booking need different itineraries. Confirm which journey you want before comparing fares.',
    sections: [
      ['Describe the trip beyond Delhi to Agra', 'For a one-way drop, provide the Agra address and any planned stop. For a sightseeing day, list the monuments, expected waiting time and return to Delhi. Do not assume local sightseeing is included in the price of a direct intercity drop.'],
      ['Fit the pickup around your actual visit', 'If you already have an attraction entry slot, share it when setting the Delhi pickup time. Include the pickup locality or airport terminal and time for luggage collection. A road travel estimate does not include every queue or entry formality at the destination.'],
      ['Compare like-for-like vehicle quotes', 'Give the number of passengers and large bags before choosing sedan, Ertiga or Innova. Confirm the selected vehicle, trip type, toll treatment, parking and any waiting or extra-distance terms in the same quote.'],
    ],
    links: [['Check Delhi–Agra road distance', '/distance/delhi-to-agra'], ['Plan Delhi–Agra toll expenses', '/toll-cost/delhi-to-agra']],
  },
  '/chandigarh-to-kasauli': {
    title: 'Confirm the Kasauli hotel and return plan before booking',
    intro: 'Use the actual pickup and hotel location when requesting a Chandigarh–Kasauli cab, especially if your group is arriving by flight or train.',
    sections: [
      ['Name the pickup point precisely', 'Specify Chandigarh city, your station exit or the airport pickup, rather than only writing Chandigarh. Include arrival details and the time you expect to be ready with luggage so the quote matches the transfer you need.'],
      ['Share the hotel location before the journey', 'Send the property’s map pin and ask the hotel about vehicle access to its entrance. If a final walk or different meeting point is needed, agree this before departure, particularly for passengers with mobility needs or several suitcases.'],
      ['Distinguish a drop from a day visit', 'A hotel drop, a vehicle waiting during your visit and a return to Chandigarh are different requirements. List intended stops and the return day or time in your enquiry, and confirm waiting, parking and any additional travel before accepting the quote.'],
    ],
    links: [['Chandigarh–Kasauli distance guide', '/distance/chandigarh-to-kasauli'], ['Chandigarh airport pickup options', '/airport-service/chandigarh']],
  },
  '/chandigarh-to-amritsar': {
    title: 'Plan the Amritsar drop and any sightseeing separately',
    intro: 'Let the booking team know whether you want a direct Amritsar transfer or an itinerary with temple visits, local waiting and a return journey.',
    sections: [
      ['Use your accommodation as the drop reference', 'Share the hotel name and location, especially if it is in the old-city area. Ask the property where a vehicle can meet you with luggage and agree that point with the driver rather than assuming every hotel entrance is accessible.'],
      ['Declare extra stops before comparing prices', 'If Golden Temple or a Wagah–Attari visit is part of the trip, list it explicitly. A Chandigarh–Amritsar drop does not define the time, waiting or onward mileage for those visits; the full sequence needs to be included in the itinerary.'],
      ['Specify the return and luggage requirement', 'Give the return date, final pickup location, group size and bags. Compare the same vehicle and inclusions across quotes, including tolls, parking and any applicable waiting or overnight arrangements.'],
    ],
    links: [['Amritsar travel guide', '/amritsar-travel-guide'], ['Chandigarh–Amritsar road distance', '/distance/chandigarh-to-amritsar']],
  },
  '/one-way-cab/delhi-to-dehradun': {
    title: 'Make your Dehradun one-way quote match the final drop',
    intro: 'This page is for a Delhi-to-Dehradun one-way journey. Share the actual destination and any onward travel before selecting your vehicle.',
    sections: [
      ['Give the complete pickup and drop', 'Include the Delhi locality or airport terminal and the Dehradun hotel, residence or other destination. For an arrival pickup, provide the flight or train details and the time you expect to be ready with your bags.'],
      ['Declare an onward hill journey separately', 'If you are travelling onwards to Mussoorie or another destination, say so when requesting the fare. A Dehradun drop and an onward transfer are different journeys; do not assume the latter is included in the one-way fare shown here.'],
      ['Confirm the total before travelling', 'Check the chosen vehicle, luggage capacity, planned stops and the treatment of tolls and parking. Ask for any additional waiting or route changes to be explained in the written quote so the final booking matches your trip.'],
    ],
    links: [['Delhi–Dehradun toll planning', '/toll-cost/delhi-to-dehradun'], ['Delhi–Dehradun distance and journey guide', '/distance/delhi-to-dehradun']],
  },
  '/tempo-traveller/chandigarh': {
    title: 'Plan a Chandigarh group pickup before choosing seats',
    intro: 'Passenger count is only one part of choosing a tempo traveller. Share the bags, pickup points and complete itinerary before confirming a vehicle.',
    sections: [
      ['Choose one meeting point or list every pickup', 'For a group arriving across Chandigarh, Mohali or Panchkula, decide whether everyone can meet at one place. Otherwise list each pickup and the order, including any airport or station arrival, so collection time is included in the travel plan.'],
      ['Check luggage as well as passenger seats', 'Tell the booking team how many adults, children and large bags will travel. Ask for the actual vehicle configuration and luggage arrangement; a seat count alone does not guarantee room for the same number of suitcases.'],
      ['Quote the complete outstation itinerary', 'For a hill trip or multi-day outing, provide every overnight stop and the return location. Confirm minimum billable distance, extra kilometres, driver arrangements, tolls, parking and applicable permits for the selected vehicle rather than comparing headline per-kilometre rates alone.'],
    ],
    links: [['Compare 12-seater options', '/12-seater-tempo-traveller'], ['Compare 17-seater options', '/17-seater-tempo-traveller']],
  },
  '/tempo-traveller/lucknow': {
    title: 'Match a Lucknow tempo traveller to the group itinerary',
    intro: 'Tell us whether your group needs a local outing, an airport or station transfer, or an outstation journey with the vehicle retained for the return.',
    sections: [
      ['Specify the station or airport, not just Lucknow', 'Send the station name or airport arrival details and agree one group meeting point. Include luggage collection time and any additional hotel pickups so a transfer quote reflects the whole group’s departure.'],
      ['Describe Ayodhya or other day-trip requirements', 'For a pilgrimage or family day out, list the actual destination, intended local visits, waiting and return to Lucknow. A direct drop is a different booking from retaining the vehicle while the group visits temples or other attractions.'],
      ['Confirm usable seats and written inclusions', 'Share the passenger count, large bags and assistance needs, then confirm the allocated seating and luggage arrangement. Check the minimum distance or package duration, extra usage, driver terms, tolls and parking before accepting the quote.'],
    ],
    links: [['Lucknow to Ayodhya journey planning', '/distance/lucknow-to-ayodhya'], ['Compare tempo traveller seating', '/12-seater-vs-17-seater-tempo']],
  },
};
