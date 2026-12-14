// src/utilis/airportRouteWave3.js
//
// New pages, phase 2 (December 2026): 41 airport-to-destination routes and the
// 8 city-to-airport legs from the competitor page-type list. Built exactly as
// airportRouteWave2.js builds its set: only the researched facts are typed here
// (the distance and drive time, each with its source in a comment; the road;
// the prose), and the terminals, the fares and the related list are derived by
// the same helpers, so a fare on one of these pages is computed the way every
// other new airport page's was. Distances are the site's own corridor records
// where it holds one; where it does not, a figure on which independent sources
// agree, as the comment on each record says. Nothing here is a price.
//
// The eight legs carry `toAirport: true` and `origin`; AirportRoutePage and
// AirportOutstationClient read those and render the journey in the right
// direction (pickup in town, drop at the departure terminal).
import { publishedPoints, makeAr } from './airportRouteWave2';

export function buildAirportRoutesWave3(baseRoutes) {
  const POINTS = publishedPoints(baseRoutes);
  const ar = makeAr(baseRoutes, POINTS);
  return {
  "amritsar-airport-to-dalhousie-taxi": ar({
    slug: "amritsar-airport-to-dalhousie-taxi", hub: "amritsar-airport",
    airport: "Amritsar Sri Guru Ram Dass Jee International Airport", airportCode: "ATQ", airportCity: "Amritsar",
    destination: "Dalhousie", destinationState: "Himachal Pradesh",
    // cityRoutesData Amritsar
    km: 200, time: "4-5 hours", highway: "The Amritsar-Pathankot highway via Batala and Gurdaspur, then the hill road via Dunera and Banikhet",
    attractions: [
      "Khajjiar",
      "Dainkund Peak",
      "Panchpula",
      "Satdhara Falls",
      "St. John's Church",
      "Kalatop Wildlife Sanctuary"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Khajjiar and Chamba onward trips"
    ],
    description: [
      "Amritsar Airport to Dalhousie is 200 km and takes 4-5 hours. The car leaves the terminal on the Pathankot road through Batala and Gurdaspur, and the climb begins beyond Pathankot through Dunera and Banikhet. Your driver tracks the flight and waits at arrivals, so a late landing does not leave you negotiating a hill transfer at the kerb.",
      "The plains section to Pathankot is quick and flat. The hill section after it is a winding single carriageway shared with buses and army traffic, and it takes a much larger share of the time than its length suggests. A morning or early afternoon arrival at Amritsar keeps the climb in daylight, which is how we prefer to run it.",
      "Dalhousie's hotels are spread between Gandhi Chowk, Subhash Chowk and the Banikhet approach, and the lanes between them are narrow. Tell us the hotel when you book and the driver will plan the approach rather than circling the chowks with luggage."
    ],
    faqs: [
      {
        "question": "How long does the Amritsar Airport to Dalhousie taxi take?",
        "answer": "Allow 4-5 hours for the 200 km. The run to Pathankot is flat highway, and the hill road from Pathankot through Banikhet is what sets the arrival time, because it is slow, winding and shared with buses. In the monsoon and in winter fog the hill section takes longer again."
      },
      {
        "question": "Can the taxi continue from Dalhousie to Khajjiar or Chamba?",
        "answer": "Yes. Khajjiar and Chamba are both reached on the road beyond Dalhousie and are common additions to this transfer. Tell us when you book whether you want the drop in Dalhousie or an onward leg the same day, so the right vehicle and driver hours are planned."
      },
      {
        "question": "Is the road to Dalhousie open in winter?",
        "answer": "Generally yes. Dalhousie gets snow in December and January, and on heavy snow days the last stretch from Banikhet can close for a few hours while it is cleared. Our drivers know the road in winter and will tell you honestly if a departure should wait for the plough rather than attempt the climb."
      },
      {
        "question": "Which vehicle suits the Amritsar Airport to Dalhousie road?",
        "answer": "A sedan is fine for a couple with normal luggage. For a family with hill luggage or a group, an SUV or Tempo Traveller is more comfortable on the bends and handles the Banikhet gradient better. Every vehicle we send on this route is driven by someone who drives the hill regularly."
      }
    ],
    related: [
      "amritsar-airport-to-jalandhar-taxi",
      "amritsar-airport-to-pathankot-taxi"
    ],
  }),
  "amritsar-airport-to-jalandhar-taxi": ar({
    slug: "amritsar-airport-to-jalandhar-taxi", hub: "amritsar-airport",
    airport: "Amritsar Sri Guru Ram Dass Jee International Airport", airportCode: "ATQ", airportCity: "Amritsar",
    destination: "Jalandhar", destinationState: "Punjab",
    // outstationCityData amritsar-to-jalandhar
    km: 82, time: "1h 30m", highway: "The Grand Trunk Road (NH3) via Beas",
    attractions: [
      "Devi Talab Mandir",
      "Pushpa Gujral Science City",
      "Wonderland Theme Park",
      "Nikku Park",
      "Tulsi Mandir",
      "Imam Nasir Mausoleum"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Grand Trunk Road run",
      "Door drop anywhere in Jalandhar"
    ],
    description: [
      "Amritsar Airport to Jalandhar is 82 km on the Grand Trunk Road and takes 1h 30m. The airport sits on the Ajnala side of Amritsar, so the driver skirts the city and joins the highway near Beas rather than crossing the centre. Your flight is tracked and the driver meets you at arrivals.",
      "This is a straightforward divided-highway run with no hill or expressway complication. What slows it is Amritsar's own ring traffic at the start and the Jalandhar bypass at the end, both worse in the evening. An early morning or late evening landing is the fastest of all.",
      "Jalandhar is a spread-out city, with the cantonment, Model Town and the industrial estates some way apart. Give us the full address rather than just the city, and the driver will come off the GT Road at the right point instead of threading through the centre."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Amritsar Airport to Jalandhar?",
        "answer": "About 1h 30m for the 82 km. The Grand Trunk Road is divided highway the whole way, so the time is set by traffic at the Amritsar and Jalandhar ends rather than by the road itself. Late evening and early morning runs are quickest."
      },
      {
        "question": "Why hire a taxi rather than fly into Amritsar and take the train to Jalandhar?",
        "answer": "The station is in the city, not at the airport, so a train still means a cab across Amritsar and a wait for the next departure. A direct car leaves when your flight lands and goes to your door in Jalandhar. For a family with luggage it is usually quicker overall."
      },
      {
        "question": "Can the taxi stop at the Golden Temple before leaving Amritsar?",
        "answer": "Yes, if you have the time. The Golden Temple is in the old city and vehicles stop at the parking areas nearby rather than at the gate, so allow for the walk and the queue. Tell us when booking and the driver hours will be planned around the stop."
      },
      {
        "question": "Do you also do Jalandhar to Amritsar Airport for the return flight?",
        "answer": "Yes. For a departing flight we collect from your Jalandhar address with the drive time and airport check-in counted, and the driver drops you at the departure gate. Book both legs together and we hold the same vehicle class for each."
      }
    ],
    related: [
      "amritsar-airport-to-dalhousie-taxi",
      "amritsar-airport-to-pathankot-taxi"
    ],
  }),
  "amritsar-airport-to-pathankot-taxi": ar({
    slug: "amritsar-airport-to-pathankot-taxi", hub: "amritsar-airport",
    airport: "Amritsar Sri Guru Ram Dass Jee International Airport", airportCode: "ATQ", airportCity: "Amritsar",
    destination: "Pathankot", destinationState: "Punjab",
    // outstationCityData amritsar-to-pathankot
    km: 110, time: "2h", highway: "The Amritsar-Pathankot highway via Batala and Gurdaspur",
    attractions: [
      "Ranjit Sagar Dam",
      "Shahpurkandi Fort",
      "Mukteshwar Temple",
      "Kathgarh Temple",
      "Nurpur Fort",
      "Nagni Mata Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Cantonment and station drops",
      "Onward hill connections from Pathankot"
    ],
    description: [
      "Amritsar Airport to Pathankot is 110 km and takes 2h. The driver takes the Batala road out of the airport, through Gurdaspur and Dinanagar to Pathankot, meeting you at arrivals after tracking the flight. It is a flat route the whole way.",
      "Pathankot is a junction town more than a destination for most travellers, the point where the plains end and the roads to Dalhousie, Dharamshala and Jammu begin. Many people use this transfer to reach the cantonment, the railway station or a hotel before an early hill departure the next morning.",
      "The highway is single carriageway in parts, with town traffic at Batala and Gurdaspur, and it carries a good deal of army and goods traffic. Tell us whether the drop is in the cantonment, at the station or in the bazaar area, since they are in different parts of town."
    ],
    faqs: [
      {
        "question": "How long does the Amritsar Airport to Pathankot taxi take?",
        "answer": "About 2h for the 110 km. The road is flat but passes through Batala, Gurdaspur and Dinanagar, and the town sections set the pace. Early morning runs are faster than those in the market hours of the evening."
      },
      {
        "question": "Can I continue from Pathankot to Dalhousie or Dharamshala in the same car?",
        "answer": "Yes, and it is often simpler than changing vehicles in Pathankot. Tell us the final destination when you book and we quote the full run from the airport, with the hill section driven by someone who knows it. If you would rather break the journey in Pathankot for a night, we can do the hill leg the next morning."
      },
      {
        "question": "Can the taxi drop me at Pathankot Cantt railway station?",
        "answer": "Yes. Pathankot has two stations some distance apart, Pathankot Junction and Pathankot Cantt, and trains to Jammu and the Kangra valley line use different ones. Tell us the train and we will take you to the right one."
      },
      {
        "question": "Is this a fixed fare?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle type, and it does not change if your flight is late because the driver is tracking it. There is no surge and no meter."
      }
    ],
    related: [
      "amritsar-airport-to-dalhousie-taxi",
      "amritsar-airport-to-jalandhar-taxi"
    ],
  }),
  "chandigarh-airport-to-bir-billing-taxi": ar({
    slug: "chandigarh-airport-to-bir-billing-taxi", hub: "chandigarh-airport",
    airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
    destination: "Bir Billing", destinationState: "Himachal Pradesh",
    // placesToVisit Chandigarh FAQ: "Bir Billing is 270 km (5-6 hours) from Chandigarh"
    km: 270, time: "5-6 hours", highway: "The national highway via Bilaspur, Mandi and Jogindernagar",
    attractions: [
      "Billing take-off site",
      "Bir landing site",
      "Chokling Monastery",
      "Palpung Sherabling Monastery",
      "Deer Park Institute",
      "Baijnath Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Paragliding-season timing advice"
    ],
    description: [
      "Chandigarh Airport to Bir Billing is 270 km and takes 5-6 hours. The airport is on the Mohali side of the city, and the driver heads out through Kiratpur to Bilaspur and Mandi, then over to Jogindernagar and down into the Bir valley. Your flight is tracked and the driver meets you at the arrival hall.",
      "The first part to Kiratpur is fast plains road. From there the route is hill highway, with the Mandi section and the climb beyond Jogindernagar slowest of all, and it is this hill driving that fills most of the 5-6 hours. A morning arrival at Chandigarh keeps the whole run in daylight, which matters on a road with this many bends.",
      "Bir is the village on the valley floor where most guesthouses and the landing site are; Billing is the take-off point on the ridge above it, reached by a separate steep road. Tell us which you are heading for, and whether you are flying in the morning, because pilots like to be at Billing early and the car can be timed to suit."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Chandigarh Airport to Bir Billing?",
        "answer": "Allow 5-6 hours for the 270 km. The plains to Kiratpur go quickly, and the hill highway through Bilaspur, Mandi and Jogindernagar takes the rest. In the monsoon and on winter fog mornings the hill sections take longer."
      },
      {
        "question": "Will the taxi take me up to Billing, or only to Bir?",
        "answer": "Either, but say which when you book. Bir is the valley village with most of the stays; Billing is the ridge take-off site above it on a steep separate road. If you are staying in Bir and flying next morning, the drop in Bir is the usual choice and the Billing run is arranged locally."
      },
      {
        "question": "Is a sedan all right for the Bir Billing road?",
        "answer": "For two people with ordinary luggage, yes. For a group with paragliding kit, an SUV or Tempo Traveller is better for the gradient and for the gear. Whichever you choose, the driver is someone who runs the Mandi and Jogindernagar road regularly."
      },
      {
        "question": "Can I stop at Baijnath Temple on the way?",
        "answer": "Yes. Baijnath is on the road just before Bir and the ancient Shiva temple there is a natural short stop. Mention it when you book so the driver hours include it."
      }
    ],
    related: [
      "chandigarh-airport-to-chail-taxi",
      "chandigarh-airport-to-jalandhar-taxi",
      "chandigarh-airport-to-kufri-taxi"
    ],
  }),
  "chandigarh-airport-to-chail-taxi": ar({
    slug: "chandigarh-airport-to-chail-taxi", hub: "chandigarh-airport",
    airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
    destination: "Chail", destinationState: "Himachal Pradesh",
    // roundTripData chandigarh-to-chail
    km: 110, time: "3-4 hours", highway: "The Chandigarh-Shimla road (NH5) to Kandaghat, then the Chail road",
    attractions: [
      "Chail Palace",
      "Chail Cricket Ground",
      "Kali Ka Tibba",
      "Sidh Baba Ka Mandir",
      "Chail Wildlife Sanctuary",
      "Sadhupul"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Quieter alternative to the Shimla road"
    ],
    description: [
      "Chandigarh Airport to Chail is 110 km and takes 3-4 hours. From the Mohali side of the city the driver heads to Zirakpur and Kalka, climbs the Shimla road through Dharampur and Solan to Kandaghat, then turns off onto the narrow Chail road. The flight is tracked and the driver meets you at arrivals.",
      "The Shimla road is wide and well surfaced but busy, and the Chail turn-off at Kandaghat leads onto a quiet single-lane road through pine forest that is slow and should be driven in daylight. The 3-4 hours allows for both; a late-afternoon landing means the Chail road is driven at dusk, which is best avoided.",
      "Chail is spread over three hills, with the palace on one, the cricket ground on another and the village and hotels between them. The lanes are narrow and steep. Give us the hotel when you book and the driver will plan the approach."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Chandigarh Airport to Chail take?",
        "answer": "Around 3-4 hours for the 110 km. The Shimla road to Kandaghat is wide but can queue at Parwanoo and Solan, and the Chail road after Kandaghat is a narrow forest road that is slow whatever a map says. Weekend mornings up the hill are the busiest."
      },
      {
        "question": "Can the taxi go via Shimla instead of Kandaghat?",
        "answer": "Yes, if you want to see Shimla on the way, though it is longer. The usual run turns off at Kandaghat and misses Shimla altogether, which is quicker and quieter. Tell us if you want the Shimla route and we will plan the day for it."
      },
      {
        "question": "Is Chail a good alternative to Shimla for a weekend?",
        "answer": "Many people think so. It is a small place with a palace, a famous high-altitude cricket ground and a wildlife sanctuary, and it is far quieter than Shimla in the May and June rush. Shimla and Kufri are both reachable for a day trip from Chail if you want them."
      },
      {
        "question": "Do you also do Chail to Chandigarh Airport for the return?",
        "answer": "Yes. For a departure we collect from your Chail hotel with the hill road, the Shimla road traffic and check-in time allowed for, and drop you at the departure gate. Book both legs together and we keep the same vehicle class."
      }
    ],
    related: [
      "chandigarh-airport-to-bir-billing-taxi",
      "chandigarh-airport-to-jalandhar-taxi",
      "chandigarh-airport-to-kufri-taxi"
    ],
  }),
  "chandigarh-airport-to-jalandhar-taxi": ar({
    slug: "chandigarh-airport-to-jalandhar-taxi", hub: "chandigarh-airport",
    airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
    destination: "Jalandhar", destinationState: "Punjab",
    // independent sources 148-161 km (yatra 148; travelmath/trippy 152-161); no site record
    km: 150, time: "2.5-3.5 hours", highway: "The national highway via Kharar, Rupnagar and Nawanshahr",
    attractions: [
      "Devi Talab Mandir",
      "Pushpa Gujral Science City",
      "Wonderland Theme Park",
      "Nikku Park",
      "Tulsi Mandir",
      "Imam Nasir Mausoleum"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Door drop anywhere in Jalandhar",
      "Return airport legs timed to your flight"
    ],
    description: [
      "Chandigarh Airport to Jalandhar is 150 km and takes 2.5-3.5 hours. The airport is on the Mohali side of the city, which is the right side for Punjab, and the driver heads out through Kharar and Rupnagar towards Nawanshahr and Jalandhar. Your flight is tracked and the driver waits at arrivals.",
      "The route is plains road throughout, part four-lane and part two-lane, passing through a string of Punjab towns. The spread in the time comes from those towns and from the Kharar stretch out of Chandigarh, which is slow at rush hour. Late evening and early morning are the quickest.",
      "Jalandhar's cantonment, Model Town, the railway station and the industrial areas are well apart. Give us the full address when you book and the driver comes in on the right side of the city rather than crossing the centre."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Chandigarh Airport to Jalandhar take?",
        "answer": "Allow 2.5-3.5 hours for the 150 km. It is plains road all the way, so the variation comes from traffic at Kharar leaving Chandigarh and from the town sections through Rupnagar and Nawanshahr. Early morning and late evening are quickest."
      },
      {
        "question": "Is Chandigarh or Amritsar the better airport for Jalandhar?",
        "answer": "Amritsar is closer and the run from there is on the Grand Trunk Road. Chandigarh has far more flights, so it is often the practical choice. Either way the car meets the flight and the fare is fixed in advance."
      },
      {
        "question": "Can the taxi go via Ludhiana instead?",
        "answer": "Yes, if you have a stop in Ludhiana or prefer the Grand Trunk Road. The usual run goes via Rupnagar and Nawanshahr, which avoids Ludhiana's traffic. Tell us if you want the other way and we will plan it."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge at any hour."
      }
    ],
    related: [
      "chandigarh-airport-to-bir-billing-taxi",
      "chandigarh-airport-to-chail-taxi",
      "chandigarh-airport-to-kufri-taxi"
    ],
  }),
  "chandigarh-airport-to-kufri-taxi": ar({
    slug: "chandigarh-airport-to-kufri-taxi", hub: "chandigarh-airport",
    airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
    destination: "Kufri", destinationState: "Himachal Pradesh",
    // cityRoutesData Chandigarh to Shimla 115 km + tempoTravellerData "16 km to Kufri"
    km: 130, time: "3.5-5 hours", highway: "NH5 via Kalka, Solan and Shimla",
    attractions: [
      "Mahasu Peak",
      "Kufri Fun World",
      "Himalayan Nature Park",
      "Fagu",
      "Indira Tourist Park",
      "Green Valley"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Snow-season road advice"
    ],
    description: [
      "Chandigarh Airport to Kufri is 130 km and takes 3.5-5 hours. The car heads from the Mohali side of the city to Zirakpur and Kalka, climbs NH5 through Dharampur and Solan to Shimla, and continues through Shimla's outskirts up to Kufri. The flight is tracked and the driver meets you at arrivals.",
      "The climb from Kalka is the whole journey, and the wide spread in the time is honest: the Shimla road queues at Parwanoo, Solan and the approach to Shimla on weekends and in the May and June season, and the final stretch beyond Shimla is a narrower hill road. A morning landing is far better than an evening one.",
      "Kufri is higher and colder than Shimla and gets snow from late December into February. On snow days the Shimla to Kufri stretch can be slow or briefly closed, and the drop may be at the Kufri road head rather than your hotel gate. Tell us where you are staying and we will say what to expect."
    ],
    faqs: [
      {
        "question": "How long does the Chandigarh Airport to Kufri taxi take?",
        "answer": "Allow 3.5-5 hours for the 130 km. Almost all of it is hill road from Kalka onwards, and weekend and season traffic on the Shimla road is what pushes it to the upper end. Snow between late December and February can add more."
      },
      {
        "question": "Does the taxi pass through Shimla?",
        "answer": "Yes. Kufri lies beyond Shimla on the road towards Fagu and Narkanda, so the car passes Shimla's outskirts on the way. If you want to stop in Shimla or be dropped there instead, say so when you book."
      },
      {
        "question": "Can the taxi reach Kufri in snow?",
        "answer": "Usually, with care. Our drivers run this road through the winter and know when to wait and when to go. On a heavy snow day the last stretch may be slow or closed for a time, and we will tell you plainly if the drop has to be at the road head."
      },
      {
        "question": "Which vehicle is best for the Kufri road?",
        "answer": "A sedan is fine in the dry months. In winter, or for a family with luggage, an SUV is the better choice for the gradient beyond Shimla. Groups travel in a Tempo Traveller, driven by someone experienced on the hill."
      }
    ],
    related: [
      "chandigarh-airport-to-bir-billing-taxi",
      "chandigarh-airport-to-chail-taxi",
      "chandigarh-airport-to-jalandhar-taxi"
    ],
  }),
  "chandigarh-airport-to-mcleodganj-taxi": ar({
    slug: "chandigarh-airport-to-mcleodganj-taxi", hub: "chandigarh-airport",
    airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
    destination: "McLeodganj", destinationState: "Himachal Pradesh",
    // cityRoutesData Chandigarh to McLeodganj
    km: 250, time: "5-6 hours", highway: "The national highway via Rupnagar, Una and Kangra to Dharamshala",
    attractions: [
      "Tsuglagkhang Complex",
      "Bhagsunag Temple and Waterfall",
      "Namgyal Monastery",
      "Triund",
      "Dal Lake McLeodganj",
      "St. John in the Wilderness"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Drop at the McLeodganj taxi stand or hotel approach"
    ],
    description: [
      "Chandigarh Airport to McLeodganj is 250 km and takes 5-6 hours. From the Mohali side the driver heads through Rupnagar and Nangal into Himachal at Una, on through Kangra to Dharamshala, and then up the steep final climb to McLeodganj. The flight is tracked and the driver meets you at arrivals.",
      "The Punjab plains and the Una stretch pass quickly. The Kangra valley road is hill highway with towns along it, and the last climb from Dharamshala to McLeodganj is short, steep and often congested. Most of the 5-6 hours is spent beyond Una, and a morning or early afternoon arrival keeps the climb in daylight.",
      "McLeodganj's main square and the lanes around Temple Road and Jogiwara Road are very narrow and often one-way or closed to cars. The drop is usually at the taxi stand near the square or at your hotel's nearest vehicle point, with the last part walked. Tell us the hotel and we will plan the approach."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Chandigarh Airport to McLeodganj?",
        "answer": "Allow 5-6 hours for the 250 km. The plains to Una are quick; the Kangra valley road and the final climb from Dharamshala to McLeodganj take the rest. The climb is often slow in the afternoon and in the monsoon."
      },
      {
        "question": "Can the taxi drop me at my McLeodganj hotel?",
        "answer": "To the nearest point a car can reach, yes. The lanes off the main square are narrow and some are closed to vehicles, so the drop is often at the taxi stand or the hotel's approach road with a short walk. Hotels on the Dharamshala side and in Bhagsu usually have direct access."
      },
      {
        "question": "Is Gaggal airport a better option than Chandigarh?",
        "answer": "Gaggal is much closer to McLeodganj, but its schedule is small and flights there are often cancelled or delayed in poor weather. Chandigarh has many more flights and a reliable road, which is why many travellers choose it even with the longer drive."
      },
      {
        "question": "Can I stop at Kangra Fort or Chamunda Devi on the way?",
        "answer": "Yes. Both are close to the road in the Kangra valley and are natural short stops before the climb. Mention them when you book so the driver hours include them."
      }
    ],
    related: [
      "chandigarh-airport-to-bir-billing-taxi",
      "chandigarh-airport-to-chail-taxi",
      "chandigarh-airport-to-jalandhar-taxi"
    ],
  }),
  "dehradun-airport-to-chakrata-taxi": ar({
    slug: "dehradun-airport-to-chakrata-taxi", hub: "dehradun-airport",
    airport: "Dehradun Jolly Grant Airport", airportCode: "DED", airportCity: "Dehradun",
    destination: "Chakrata", destinationState: "Uttarakhand",
    // airportCityData Jolly Grant 25 km from the centre + placesToVisit Dehradun "Chakrata (90 km)"
    km: 115, time: "3.5-4.5 hours", highway: "The Rishikesh road into Dehradun, then the Vikasnagar road via Kalsi",
    attractions: [
      "Tiger Falls",
      "Deoban",
      "Chilmiri Neck",
      "Budher Caves",
      "Kanasar",
      "Lakhamandal"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Cantonment entry guidance"
    ],
    description: [
      "Dehradun's Jolly Grant Airport to Chakrata is 115 km and takes 3.5-4.5 hours. The airport is out on the Rishikesh road, so the driver first crosses Dehradun, then takes the Vikasnagar road through Herbertpur and Kalsi before the long climb to Chakrata. Your flight is tracked and the driver meets you at arrivals.",
      "The run across Dehradun and out to Kalsi is on the plains and moves at city and valley pace. The climb from Kalsi is a narrow, steep hill road with hairpins and little traffic, and it takes a large share of the time. This is a daylight road; a morning or midday landing suits it, and we would rather not start the climb after dark.",
      "Chakrata is a cantonment town and parts of it are army-controlled, with restrictions on where civilian vehicles and visitors may go. Hotels and guesthouses are mostly on the approach side and around the bazaar. Tell us where you are staying and we will confirm the car can reach it."
    ],
    faqs: [
      {
        "question": "How long does the Jolly Grant Airport to Chakrata taxi take?",
        "answer": "Allow 3.5-4.5 hours for the 115 km. Crossing Dehradun and reaching Kalsi is plains driving; the climb from Kalsi is a narrow hill road with hairpins and sets the arrival time. Fog in winter and rain in the monsoon make it slower."
      },
      {
        "question": "Can I visit Tiger Falls on the way or the same day?",
        "answer": "Tiger Falls lies beyond Chakrata and involves a drive and a walk down, so it is better planned as a half day after you arrive rather than on the transfer. If you want the car kept for it, say so when you book and we quote the day rather than the drop alone."
      },
      {
        "question": "Is Chakrata open to tourists?",
        "answer": "Yes, but it is a cantonment and some areas are restricted to the army. Civilian hotels, Chilmiri Neck, Deoban and Tiger Falls are all accessible. Foreign nationals should check the current rules before travelling, as access for them has been restricted in the past."
      },
      {
        "question": "Which vehicle suits the Chakrata road?",
        "answer": "An SUV is the comfortable choice for the hairpins beyond Kalsi, particularly with luggage. A sedan is fine for a couple in dry weather. Groups go in a Tempo Traveller with a driver who knows the climb."
      }
    ],
    related: [
      "dehradun-airport-to-dehradun-city-taxi",
      "dehradun-airport-to-dhanaulti-taxi",
      "dehradun-airport-to-kanatal-taxi"
    ],
  }),
  "dehradun-airport-to-dehradun-city-taxi": ar({
    slug: "dehradun-airport-to-dehradun-city-taxi", hub: "dehradun-airport",
    airport: "Dehradun Jolly Grant Airport", airportCode: "DED", airportCity: "Dehradun",
    destination: "Dehradun City", destinationState: "Uttarakhand",
    // airportCityData dehradun: "25 km from city center"
    km: 25, time: "25-35 min", highway: "The Dehradun-Rishikesh road (NH7) via Doiwala",
    attractions: [
      "Robber's Cave",
      "Sahastradhara",
      "Forest Research Institute",
      "Tapkeshwar Temple",
      "Mindrolling Monastery",
      "Paltan Bazaar"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Door drop across Dehradun",
      "Onward hill connections arranged"
    ],
    description: [
      "Jolly Grant Airport is not in Dehradun itself but out on the Rishikesh road, and the run into the city is 25 km and takes 25-35 min. The driver tracks your flight, meets you at the arrival exit and brings you in through Doiwala on the Haridwar bypass road.",
      "The road is good two-lane and four-lane highway, and the time depends mostly on where in Dehradun you are going. Rajpur Road, the Mussoorie side and the cantonment are further than the railway station and Clock Tower area, and the city centre is slow in the evening.",
      "Many travellers use this transfer as the first step to Mussoorie, Dhanaulti or the Forest Research Institute side of town. If your final stop is beyond the city, tell us and we quote the whole run rather than a city drop and a second car."
    ],
    faqs: [
      {
        "question": "How far is Jolly Grant Airport from Dehradun city?",
        "answer": "About 25 km and 25-35 min by road. The airport sits on the Rishikesh road near Doiwala rather than in the city, so a car is the practical way in for anyone with luggage."
      },
      {
        "question": "Where in Dehradun will the taxi drop me?",
        "answer": "Anywhere you ask, from the railway station and Clock Tower to Rajpur Road, Sahastradhara Road or the cantonment. Give us the full address when you book and the driver plans the approach, since the far side of town adds time in the evening."
      },
      {
        "question": "Is the fare fixed, and does it change if my flight is late?",
        "answer": "The fare is fixed before you travel and shown above by vehicle class. It does not change for a delayed flight because the driver is tracking it, and there is no surge at any hour."
      },
      {
        "question": "Can the same taxi continue to Mussoorie?",
        "answer": "Yes. Mussoorie is up the hill beyond Dehradun and we run that transfer directly from the airport. Tell us your hotel name and we quote the full route and plan the drop point, since much of the Mall is closed to vehicles."
      }
    ],
    related: [
      "dehradun-airport-to-chakrata-taxi",
      "dehradun-airport-to-dhanaulti-taxi",
      "dehradun-airport-to-kanatal-taxi"
    ],
  }),
  "dehradun-airport-to-dhanaulti-taxi": ar({
    slug: "dehradun-airport-to-dhanaulti-taxi", hub: "dehradun-airport",
    airport: "Dehradun Jolly Grant Airport", airportCode: "DED", airportCity: "Dehradun",
    destination: "Dhanaulti", destinationState: "Uttarakhand",
    // airport 25 km from the centre + placesToVisit Dehradun "Dhanaulti (60 km)"
    km: 85, time: "2.5-3.5 hours", highway: "The Mussoorie road through Dehradun, then the Mussoorie-Chamba road",
    attractions: [
      "Eco Park",
      "Surkanda Devi Temple",
      "Deogarh Fort",
      "Dashavatar Temple",
      "Aloo Khet",
      "Kaddukhal"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Winter snow-road advice"
    ],
    description: [
      "Jolly Grant Airport to Dhanaulti is 85 km and takes 2.5-3.5 hours. The airport is on the Rishikesh road, so the driver first crosses Dehradun, climbs the Mussoorie road and then follows the quieter Mussoorie-Chamba road along the ridge to Dhanaulti. The flight is tracked and the driver meets you at arrivals.",
      "The city crossing is the slow flat part; the climb to Mussoorie is steady hill road; and the stretch beyond Mussoorie is a narrow, winding ridge road through deodar forest with little traffic. Together they account for the 2.5-3.5 hours, and the ridge road is far better in daylight.",
      "Dhanaulti gets snow from late December into February and the ridge road can be slow or briefly shut on heavy snow days. Hotels are strung along the road rather than in a town centre, so tell us the name and we will plan the drop and tell you honestly if snow is likely to affect it."
    ],
    faqs: [
      {
        "question": "How long is the Jolly Grant Airport to Dhanaulti taxi?",
        "answer": "Allow 2.5-3.5 hours for the 85 km. Crossing Dehradun, the climb to Mussoorie and the ridge road beyond each take their share, and the ridge road is slow whatever a map estimates. Snow in winter and rain in the monsoon add more."
      },
      {
        "question": "Does the taxi go through Mussoorie?",
        "answer": "Yes, the usual route climbs to Mussoorie and continues along the ridge. If you want a stop in Mussoorie on the way, say so when booking. An alternative via Rishikesh and Chamba exists, but the Mussoorie route is the one we normally use from the airport."
      },
      {
        "question": "Is Dhanaulti reachable in snow?",
        "answer": "Usually, with care. Our drivers run the ridge road through the winter and know when to wait. On a heavy snow day the last stretch can be slow or closed for a time, and we will tell you plainly if the drop has to be short of your hotel."
      },
      {
        "question": "Can I visit Surkanda Devi on the way?",
        "answer": "Surkanda Devi is reached from Kaddukhal, just beyond Dhanaulti on the Chamba road, with a steep walk or a ropeway from the road. It is better done as a half day after you arrive rather than during the transfer, and we can keep the car for it if you ask when booking."
      }
    ],
    related: [
      "dehradun-airport-to-chakrata-taxi",
      "dehradun-airport-to-dehradun-city-taxi",
      "dehradun-airport-to-kanatal-taxi"
    ],
  }),
  "dehradun-airport-to-kanatal-taxi": ar({
    slug: "dehradun-airport-to-kanatal-taxi", hub: "dehradun-airport",
    airport: "Dehradun Jolly Grant Airport", airportCode: "DED", airportCity: "Dehradun",
    destination: "Kanatal", destinationState: "Uttarakhand",
    // airport 25 km from the centre + placesToVisit Dehradun "Kanatal (78 km)"
    km: 100, time: "3-4 hours", highway: "The Mussoorie road through Dehradun, then the Mussoorie-Chamba road via Dhanaulti",
    attractions: [
      "Surkanda Devi Temple",
      "Tehri Lake",
      "Kodia Jungle",
      "New Tehri",
      "Chamba",
      "Dhanaulti Eco Park"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Resort approach-road guidance"
    ],
    description: [
      "Jolly Grant Airport to Kanatal is 100 km and takes 3-4 hours. From the Rishikesh road the driver crosses Dehradun, climbs to Mussoorie and continues along the ridge road through Dhanaulti and Kaddukhal to Kanatal. The flight is tracked and the driver meets you at arrivals.",
      "Everything beyond Dehradun is hill road, and the ridge section past Mussoorie is narrow and winding with little traffic and no lighting. That is why the 3-4 hours is longer than the distance suggests, and why a morning or midday landing is the right one for this transfer.",
      "Kanatal is a scatter of resorts and camps along the road rather than a village with a centre, and some of them are reached by steep private approach roads. Tell us the property name when you book so the right vehicle is sent and the driver knows the turn."
    ],
    faqs: [
      {
        "question": "How long does the Jolly Grant Airport to Kanatal taxi take?",
        "answer": "Allow 3-4 hours for the 100 km. After Dehradun it is hill road throughout, and the ridge section beyond Mussoorie is slow and unlit. Snow in winter and rain in the monsoon add time."
      },
      {
        "question": "Which route does the taxi take to Kanatal?",
        "answer": "The usual route climbs to Mussoorie and follows the ridge through Dhanaulti and Kaddukhal. A route via Rishikesh, Narendranagar and Chamba also reaches Kanatal from the other side, and the driver may use it if the Mussoorie road is blocked or if you ask."
      },
      {
        "question": "Can the taxi reach my Kanatal camp or resort directly?",
        "answer": "Most of them, yes. Some camps sit below the road on steep approach tracks better suited to an SUV, and a few ask guests to walk the last stretch. Give us the property name and we will confirm the vehicle and the drop point."
      },
      {
        "question": "Is Kanatal reachable in winter?",
        "answer": "Yes, with care. It snows from late December into February and the ridge road can be slow or briefly closed on heavy days. Our drivers know the road in winter and will say honestly if a departure should wait."
      }
    ],
    related: [
      "dehradun-airport-to-chakrata-taxi",
      "dehradun-airport-to-dehradun-city-taxi",
      "dehradun-airport-to-dhanaulti-taxi"
    ],
  }),
  "dehradun-airport-to-landour-taxi": ar({
    slug: "dehradun-airport-to-landour-taxi", hub: "dehradun-airport",
    airport: "Dehradun Jolly Grant Airport", airportCode: "DED", airportCity: "Dehradun",
    destination: "Landour", destinationState: "Uttarakhand",
    // airport 25 km from the centre + placesToVisit Dehradun "Landour (40 km)"
    km: 65, time: "2-2.5 hours", highway: "The Mussoorie road through Dehradun, then up through Mussoorie's eastern end to Landour",
    attractions: [
      "Lal Tibba",
      "Char Dukan",
      "St. Paul's Church",
      "Kellogg Memorial Church",
      "Sisters' Bazaar",
      "Jabarkhet Nature Reserve"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Cantonment lane drop guidance"
    ],
    description: [
      "Jolly Grant Airport to Landour is 65 km and takes 2-2.5 hours. The driver crosses Dehradun from the Rishikesh road, climbs the Mussoorie road and continues past Picture Palace up the steep cantonment road to Landour. The flight is tracked and the driver meets you at arrivals.",
      "The Dehradun crossing is slow in the evening and the climb to Mussoorie is steady hill road. The final part through Mussoorie's eastern end and up to Landour is short but very steep and narrow, with cantonment restrictions on where cars may stop. That stretch, not the distance, is what fills the 2-2.5 hours.",
      "Landour's guesthouses and homestays are tucked along one-lane roads around Char Dukan and Sisters' Bazaar, and several can only be reached on foot from the nearest turning place. Tell us where you are staying and we will say exactly where the car can stop."
    ],
    faqs: [
      {
        "question": "How long does the Jolly Grant Airport to Landour taxi take?",
        "answer": "Allow 2-2.5 hours for the 65 km. Crossing Dehradun and the climb to Mussoorie take most of it, and the last steep climb from Picture Palace to Landour is slow because the road is narrow and one-way in places. Weekend afternoons on the Mussoorie road add time."
      },
      {
        "question": "Can the taxi drop me at my Landour guesthouse?",
        "answer": "To the nearest point a car can turn, yes. Landour is a cantonment with one-lane roads, and many stays around Char Dukan and Sisters' Bazaar are reached by a short walk from the road. Tell us the name and we will plan the drop and tell you what to expect."
      },
      {
        "question": "Is Landour better than Mussoorie for a quiet stay?",
        "answer": "Many visitors prefer it. Landour sits above Mussoorie, is quieter and greener, and has the Lal Tibba viewpoint, old churches and the Char Dukan corner. The Mall and the shops of Mussoorie are a short drive or a steep walk below."
      },
      {
        "question": "Is the Landour road open in winter?",
        "answer": "Yes, though it gets snow and ice in January and the steep cantonment road can be tricky on frosty mornings. Our drivers run it year round and an SUV is the better choice in winter."
      }
    ],
    related: [
      "dehradun-airport-to-chakrata-taxi",
      "dehradun-airport-to-dehradun-city-taxi",
      "dehradun-airport-to-dhanaulti-taxi"
    ],
  }),
  "delhi-airport-to-ahmedabad-taxi": ar({
    slug: "delhi-airport-to-ahmedabad-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Ahmedabad", destinationState: "Gujarat",
    // cityRoutesData Delhi to Ahmedabad
    km: 930, time: "15-18 hours", highway: "NH48 via Jaipur, Ajmer and Udaipur",
    attractions: [
      "Sabarmati Ashram",
      "Sabarmati Riverfront",
      "Adalaj Stepwell",
      "Kankaria Lake",
      "Sidi Saiyyed Mosque",
      "Akshardham Gandhinagar"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Overnight halt planned on request",
      "Drop at any address in Ahmedabad"
    ],
    description: [
      "Delhi Airport to Ahmedabad is 930 km on NH48 through Jaipur, Ajmer and Udaipur and takes 15-18 hours. It is the longest transfer we run out of IGI, and it is a journey rather than a drop. The driver tracks your flight and meets you at arrivals, and the car leaves when you are ready.",
      "A run of this length cannot be done safely in one sitting by a single driver, and we do not pretend otherwise. The usual pattern is an overnight halt at Udaipur or Ajmer and an easy second day, or a two-driver car that keeps moving through the night with proper rest stops. Tell us which you prefer when you book.",
      "Most people fly to Ahmedabad directly, and we will say so. This transfer suits those carrying things a flight will not take, a family moving house, a group touring Rajasthan on the way, or a traveller whose onward flight was cancelled. If that is you, a fixed-fare car that is yours for the whole run is often the simplest answer."
    ],
    faqs: [
      {
        "question": "How long does a taxi from Delhi Airport to Ahmedabad take?",
        "answer": "Allow 15-18 hours of driving for the 930 km on NH48. With a single driver that means an overnight halt, usually at Udaipur or Ajmer. A two-driver car can run through with rest stops, but it is still a long day and night on the road."
      },
      {
        "question": "Can I break the Delhi Airport to Ahmedabad drive with sightseeing?",
        "answer": "Yes, and it is the sensible way to do it. Jaipur, Pushkar, Udaipur and Mount Abu all sit on or near NH48, and a night at one of them turns a slog into a short Rajasthan tour. Tell us the stops and we quote the whole plan as one booking."
      },
      {
        "question": "Is it cheaper to fly to Ahmedabad than to take a taxi?",
        "answer": "For one or two people a flight is almost always cheaper and quicker. A car makes sense for a group, for luggage a flight will not take, for a household move, or for a route with stops in Rajasthan. We would rather tell you that than sell a drive you do not need."
      },
      {
        "question": "What is included in the fixed fare?",
        "answer": "The fare shown above by vehicle class covers the car, the driver and the running costs for the route, agreed before you travel. It does not change if your flight is late, and there is no surge. Overnight halts and a second driver are quoted when you ask for them."
      }
    ],
    related: [
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi",
      "delhi-airport-to-jaisalmer-taxi"
    ],
  }),
  "delhi-airport-to-ayodhya-taxi": ar({
    slug: "delhi-airport-to-ayodhya-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Ayodhya", destinationState: "Uttar Pradesh",
    // cityRoutesData Delhi to Ayodhya
    km: 690, time: "12-14 hours", highway: "The Yamuna and Agra-Lucknow expressways, then NH27 via Barabanki",
    attractions: [
      "Ram Mandir",
      "Hanuman Garhi",
      "Kanak Bhawan",
      "Ram ki Paidi",
      "Nageshwarnath Temple",
      "Guptar Ghat"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Expressway route throughout",
      "Darshan-day timing advice"
    ],
    description: [
      "Delhi Airport to Ayodhya is 690 km and takes 12-14 hours. The route is expressway almost all the way, down the Yamuna Expressway to Agra, along the Agra-Lucknow Expressway, round Lucknow and on NH27 through Barabanki to Ayodhya. The driver tracks your flight and meets you at arrivals.",
      "The expressways make this a steady run rather than a hard one, but it is still a full day in the car. A morning landing at Delhi puts you in Ayodhya late at night; an afternoon landing is better taken with an overnight halt at Agra or Lucknow and an easy morning arrival for darshan.",
      "Ayodhya's temple area is largely closed to private vehicles, with drops at the designated parking areas and a walk or an e-rickshaw to the Ram Mandir and Hanuman Garhi. On major festival days the restrictions widen considerably. Tell us your dates and hotel and we will plan the drop."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Ayodhya take?",
        "answer": "Allow 12-14 hours for the 690 km. The Yamuna and Agra-Lucknow expressways carry most of the distance at a steady pace, and the NH27 stretch beyond Lucknow is slower. An overnight halt at Agra or Lucknow is the comfortable option for an afternoon landing."
      },
      {
        "question": "Can the taxi drop me at the Ram Mandir?",
        "answer": "At the nearest permitted point, yes. Private cars stop at the designated parking areas around the temple zone, and the final approach is on foot or by e-rickshaw. On Ram Navami, Diwali and other festival days the no-vehicle zone grows larger."
      },
      {
        "question": "Would flying to Ayodhya or Lucknow and taking a taxi from there be better?",
        "answer": "Usually, yes, for one or two people. Ayodhya has its own airport and Lucknow is close enough for a short transfer, which we also run. A car from Delhi makes sense for a group, for pilgrims combining Mathura, Agra and Ayodhya in one journey, or when connecting flights are not available."
      },
      {
        "question": "Can I stop at Mathura and Agra on the way to Ayodhya?",
        "answer": "Yes, both are on the route. Mathura and Vrindavan sit beside the Yamuna Expressway and Agra is where the two expressways meet, so a night at Agra with a Taj Mahal visit is a natural break. Tell us the stops and we quote the whole journey as one booking."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-bikaner-taxi",
      "delhi-airport-to-jaisalmer-taxi"
    ],
  }),
  "delhi-airport-to-bikaner-taxi": ar({
    slug: "delhi-airport-to-bikaner-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Bikaner", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Bikaner
    km: 445, time: "8-10 hours", highway: "Via Rewari, Jhunjhunu and Fatehpur Shekhawati, then NH11 to Bikaner",
    attractions: [
      "Junagarh Fort",
      "Karni Mata Temple Deshnoke",
      "Lalgarh Palace",
      "National Research Centre on Camel",
      "Rampuria Havelis",
      "Bhandasar Jain Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Shekhawati route with haveli stops",
      "Overnight halt planned on request"
    ],
    description: [
      "Delhi Airport to Bikaner is 445 km and takes 8-10 hours. The driver takes the Rewari road out of Delhi into the Shekhawati country of Rajasthan, through Jhunjhunu and Fatehpur, then joins NH11 for the final desert stretch into Bikaner. Your flight is tracked and the driver meets you at arrivals.",
      "The roads are plains highway throughout, but much of the Shekhawati stretch is two-lane and passes through market towns, which is why the run takes 8-10 hours rather than the time the distance might suggest. Beyond Fatehpur the road is open and fast with very little on either side.",
      "The Shekhawati towns of Jhunjhunu, Mandawa and Fatehpur are famous for their painted havelis and sit on or just off the route, and a short stop at one is easily added. Bikaner itself has a walled old city with narrow lanes; tell us the hotel and the driver will come in on the right side."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Delhi Airport to Bikaner?",
        "answer": "Allow 8-10 hours for the 445 km. The Shekhawati section through Jhunjhunu and Fatehpur is two-lane road with towns, and the open desert highway beyond Fatehpur is quick. A morning landing gives a comfortable evening arrival."
      },
      {
        "question": "Can I stop in Mandawa or Jhunjhunu on the way to Bikaner?",
        "answer": "Yes. Mandawa is a short detour from the route and Jhunjhunu and Fatehpur are on it, and their painted havelis are worth an hour. Say so when booking and the driver hours are planned for the stop, or make it an overnight if you want to see the towns properly."
      },
      {
        "question": "Is Karni Mata Temple at Deshnoke on the way?",
        "answer": "Deshnoke lies beyond Bikaner on the Jodhpur road, not on the route from Delhi, so it is better visited as a half day once you are there. If you want the car kept for it, tell us and we quote the day."
      },
      {
        "question": "Is it a fixed fare?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class, and it does not change if your flight is delayed because the driver tracks it. There is no surge at any hour."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-jaisalmer-taxi"
    ],
  }),
  "delhi-airport-to-jaisalmer-taxi": ar({
    slug: "delhi-airport-to-jaisalmer-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Jaisalmer", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Jaisalmer
    km: 800, time: "14-17 hours", highway: "The national highway via Jaipur, Jodhpur and Pokhran",
    attractions: [
      "Jaisalmer Fort",
      "Patwon ki Haveli",
      "Sam Sand Dunes",
      "Gadisar Lake",
      "Kuldhara",
      "Bada Bagh"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Overnight halt at Jodhpur planned",
      "Desert-road experienced drivers"
    ],
    description: [
      "Delhi Airport to Jaisalmer is 800 km and takes 14-17 hours, out through Jaipur and Jodhpur and across the Thar on the Pokhran road. It is a two-day journey for almost everyone, and we plan it that way. The driver tracks your flight and meets you at arrivals.",
      "The Delhi to Jaipur and Jaipur to Jodhpur sections are good highway. Beyond Jodhpur the road to Pokhran and Jaisalmer is open desert with long empty stretches, strong afternoon heat for much of the year and very little in the way of stops, which is why we would rather drive it in the morning after a night in Jodhpur.",
      "Jaisalmer's living fort and the old town around it are closed to most vehicles, so the drop is at a fort gate or the nearest point to your haveli. Camps at Sam and Khuri are further out on desert roads. Tell us where you are staying and we will plan the final approach and the vehicle."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Jaisalmer take?",
        "answer": "Allow 14-17 hours of driving for the 800 km. That is too long for one day with a single driver, so the usual plan is a night at Jodhpur and a morning desert run to Jaisalmer. A two-driver car can go through, but the night desert road is not something we recommend."
      },
      {
        "question": "Can I see Jaipur and Jodhpur on the way to Jaisalmer?",
        "answer": "Yes, and most people do. Both sit on the route, and a night at each turns the transfer into a short Rajasthan circuit. Tell us the stops and we quote the whole trip as one booking with the same car and driver."
      },
      {
        "question": "Can the taxi take me to a desert camp at Sam or Khuri?",
        "answer": "Yes. The camps are out on the desert roads beyond Jaisalmer and the approach to some is sand track for the last part. Give us the camp name and we will send a vehicle suited to it and tell the driver the turn."
      },
      {
        "question": "Is it better to fly to Jodhpur or Jaisalmer and hire a car there?",
        "answer": "For one or two people flying is quicker and cheaper, and we will say so. A car from Delhi makes sense for a group, for a route with stops in Jaipur and Jodhpur, or for luggage a flight will not take. Jaisalmer's own airport has a small seasonal schedule, so Jodhpur is the usual flying option."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-jodhpur-taxi": ar({
    slug: "delhi-airport-to-jodhpur-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Jodhpur", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Jodhpur
    km: 620, time: "10-12 hours", highway: "NH48 via Jaipur and Ajmer, then on through Beawar and Pali",
    attractions: [
      "Mehrangarh Fort",
      "Umaid Bhawan Palace",
      "Jaswant Thada",
      "Mandore Gardens",
      "Clock Tower and Sardar Market",
      "Toorji ka Jhalra"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Overnight halt planned on request",
      "Old-city drop guidance"
    ],
    description: [
      "Delhi Airport to Jodhpur is 620 km and takes 10-12 hours. The route follows NH48 through Jaipur and Ajmer, then turns south-west through Beawar and Pali into Marwar. The driver tracks your flight and meets you at arrivals.",
      "The Delhi to Jaipur and Jaipur to Ajmer sections are fast divided highway. The Beawar to Pali to Jodhpur stretch is good road but single carriageway in parts, with trucks, and the whole run is a long day. A morning landing gives an evening arrival; an afternoon landing is better taken with a night at Jaipur or Ajmer.",
      "Jodhpur's old blue city below Mehrangarh is a maze of narrow lanes where a car cannot go, and many heritage stays are inside it. The drop is at the nearest lane end, often near the Clock Tower, and the hotel sends someone to walk you in. Tell us the hotel and we will plan it."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Jodhpur take?",
        "answer": "Allow 10-12 hours for the 620 km. NH48 to Jaipur and Ajmer is fast; the Beawar and Pali section into Jodhpur is slower single carriageway in parts. For an afternoon landing an overnight at Jaipur or Ajmer makes the second day easy."
      },
      {
        "question": "Can I stop at Pushkar or Ajmer on the way to Jodhpur?",
        "answer": "Yes. Ajmer is on the route and Pushkar is a short detour from it, so a stop at the Dargah or the Brahma Temple adds little. Tell us when you book and the driver hours are planned for it."
      },
      {
        "question": "Will the taxi reach my hotel in the old city?",
        "answer": "To the nearest point a car can go, yes. The blue city's lanes below the fort are too narrow for vehicles, so the drop is at a lane end near the Clock Tower or the fort road and the last part is walked. Hotels on the Umaid Bhawan side and in the newer areas have direct access."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, and it does not change if your flight is delayed because the driver tracks it. An overnight halt is quoted when you ask for one."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-kasauli-taxi": ar({
    slug: "delhi-airport-to-kasauli-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Kasauli", destinationState: "Himachal Pradesh",
    // cityRoutesData Delhi to Kasauli
    km: 310, time: "6-8 hours", highway: "NH44 via Panipat and Ambala, then NH5 via Kalka and Dharampur",
    attractions: [
      "Monkey Point",
      "Christ Church Kasauli",
      "Gilbert Trail",
      "Sunset Point",
      "Baptist Church",
      "Dagshai Jail Museum"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Cantonment entry guidance"
    ],
    description: [
      "Delhi Airport to Kasauli is 310 km and takes 6-8 hours. The route runs up NH44 through Panipat, Karnal and Ambala to Zirakpur, then onto the Kalka and Shimla road, with the turn for Kasauli at Dharampur or the shorter, steeper road from Garkhal. The driver tracks your flight and meets you at arrivals.",
      "The NH44 section is fast divided highway and most of the time is spent on it. The hill section from Kalka is short by comparison, but it climbs steadily and the Kasauli road beyond Dharampur or Garkhal is narrow. A morning landing is comfortable; an evening one means the climb in the dark.",
      "Kasauli is a cantonment town and a quiet one. Cars are restricted on the upper and lower malls, and hotels on the ridge are reached by narrow cantonment lanes with limited turning space. Tell us the hotel and we will plan the drop and the vehicle."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Kasauli take?",
        "answer": "Allow 6-8 hours for the 310 km. NH44 to Ambala and Zirakpur is fast highway; the Kalka to Kasauli hill section is short but slow and often queued at Parwanoo on weekends. Winter fog on the plains adds time in December and January."
      },
      {
        "question": "Can the taxi drop me in the Kasauli cantonment?",
        "answer": "Yes, to the hotel approach. Vehicles are restricted on parts of the upper and lower mall, and the lanes to some ridge hotels are narrow. Give us the hotel name and the driver will plan the approach rather than searching with luggage."
      },
      {
        "question": "Is Chandigarh Airport a better start for Kasauli?",
        "answer": "Chandigarh is far closer and we run that transfer too. Delhi makes sense when your flight lands there, or when you want a car for a longer circuit taking in Shimla or Chail afterwards. Either way the fare is fixed in advance."
      },
      {
        "question": "Can I combine Kasauli with Shimla or Chail?",
        "answer": "Yes. Both are up the same Shimla road beyond the Kasauli turn, and a few nights split between them is a common plan. Tell us the itinerary and we quote the whole trip as one booking."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-mount-abu-taxi": ar({
    slug: "delhi-airport-to-mount-abu-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Mount Abu", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Mount Abu
    km: 740, time: "13-16 hours", highway: "NH48 via Jaipur, Ajmer and Udaipur, then the hill road from Abu Road",
    attractions: [
      "Dilwara Temples",
      "Nakki Lake",
      "Guru Shikhar",
      "Sunset Point",
      "Achalgarh Fort",
      "Toad Rock"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Hill-experienced drivers",
      "Overnight halt at Udaipur planned"
    ],
    description: [
      "Delhi Airport to Mount Abu is 740 km and takes 13-16 hours, down NH48 through Jaipur, Ajmer and Udaipur to Abu Road, then up the hill to Rajasthan's only hill station. It is a two-day journey for almost everyone. The driver tracks your flight and meets you at arrivals.",
      "The highway sections are good and steady, and Udaipur is the natural overnight halt, leaving a short morning run and the climb from Abu Road for the second day. The climb itself is a winding single carriageway through forest and is far better driven in daylight.",
      "The roads around Nakki Lake and the market are closed to vehicles at busy times. Hotels are spread between the lake, the Dilwara road and the Sunset Point side. Tell us the hotel and we will plan the drop."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Mount Abu take?",
        "answer": "Allow 13-16 hours of driving for the 740 km. That is too long for one day with a single driver, so the usual plan is a night at Udaipur and a morning run to Abu Road and up the hill. The climb from Abu Road is the slow part of the second day."
      },
      {
        "question": "Can I see Udaipur on the way to Mount Abu?",
        "answer": "Yes, and it is the natural break. Udaipur sits on NH48 before the Abu Road turn, so a night there with a morning at the City Palace costs no detour. Tell us the stops and we quote the trip as one booking."
      },
      {
        "question": "Is the Mount Abu road safe at night?",
        "answer": "The climb from Abu Road is a forest road with wild animals crossing after dark and no lighting. We would rather drive it in daylight, which is one more reason for the Udaipur halt. In the monsoon the hill section can be slow with landslide risk."
      },
      {
        "question": "Is it better to fly to Udaipur or Ahmedabad and hire a car from there?",
        "answer": "For one or two people, usually yes, and we run cars from both cities. A car from Delhi makes sense for a group or for a route that takes in Jaipur, Pushkar and Udaipur on the way. We will say which suits you when you ask."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-pushkar-taxi": ar({
    slug: "delhi-airport-to-pushkar-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Pushkar", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Pushkar
    km: 410, time: "7-9 hours", highway: "NH48 via Jaipur to Ajmer, then the Pushkar road over the Nag Pahar",
    attractions: [
      "Brahma Temple",
      "Pushkar Lake",
      "Savitri Temple",
      "Varaha Temple",
      "Pushkar Bazaar",
      "Ajmer Sharif Dargah"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Ajmer Dargah stop on request",
      "Fair-season timing advice"
    ],
    description: [
      "Delhi Airport to Pushkar is 410 km and takes 7-9 hours. The route follows NH48 through Jaipur to Ajmer, then crosses the Nag Pahar ridge on the short hill road into Pushkar. The driver tracks your flight and meets you at arrivals.",
      "Almost all of the distance is divided highway, so the 7-9 hours is a steady run rather than a hard one. What stretches it is Jaipur's bypass traffic and the approach to Ajmer, and in the fair season the Pushkar road itself. A morning landing gives an easy afternoon arrival.",
      "Pushkar's lake and the bazaar around it are closed to cars, and the town's guesthouses are in lanes beyond the vehicle limit. The drop is at the nearest approach, often near the bus stand or your hotel's parking, with a short walk. In the Kartik fair period vehicle restrictions widen and the roads from Ajmer are very slow."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Delhi Airport to Pushkar?",
        "answer": "Allow 7-9 hours for the 410 km. NH48 to Jaipur and Ajmer is divided highway and the Nag Pahar road into Pushkar is short. Jaipur bypass traffic and, in the fair season, the Pushkar approach are what push it towards the upper end."
      },
      {
        "question": "Can the taxi stop at Ajmer Sharif on the way to Pushkar?",
        "answer": "Yes. Ajmer is on the route and the Dargah is a natural stop, though the lanes around it are closed to cars and the walk and queue take time. Tell us when you book and the driver hours are planned for it."
      },
      {
        "question": "Will the taxi drop me at my Pushkar hotel?",
        "answer": "To the nearest point a car can reach. The lake area and main bazaar are closed to vehicles, so most stays in the old town are a short walk from the drop. Hotels on the Ajmer road and towards the Savitri ropeway have direct access."
      },
      {
        "question": "Should I visit during the Pushkar Camel Fair?",
        "answer": "It is the busiest and most colourful week of the year, in the Hindu month of Kartik, usually in November. Hotels fill months ahead, the Ajmer road is very slow and vehicle restrictions extend further out of town. If you are coming for the fair, book the car early and expect a longer final approach."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-ranthambore-taxi": ar({
    slug: "delhi-airport-to-ranthambore-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Ranthambore", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Ranthambore
    km: 370, time: "7-9 hours", highway: "The national highway via Bharatpur and Gangapur City to Sawai Madhopur",
    attractions: [
      "Ranthambore Fort",
      "Trinetra Ganesh Temple",
      "Padam Talao",
      "Jogi Mahal",
      "Surwal Lake",
      "Kachida Valley"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Safari timing coordination",
      "Resort drop on the park road"
    ],
    description: [
      "Delhi Airport to Ranthambore is 370 km and takes 7-9 hours. The driver heads down past Mathura and Bharatpur and on through Gangapur City to Sawai Madhopur, the town at the park gate. Your flight is tracked and the driver meets you at arrivals.",
      "The first part is expressway and good highway; the stretch beyond Bharatpur towards Gangapur City and Sawai Madhopur is two-lane in places with towns and level crossings, and that is where the time goes. A morning or early afternoon landing gives an evening arrival in time for a dawn safari next day.",
      "Safaris run on booked permits at dawn and in the afternoon, by zone, and the resorts are strung along the Ranthambore road between Sawai Madhopur and the park gate. Book the permits first and tell us the resort name, and we will time the car to the safari rather than the other way round."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Ranthambore take?",
        "answer": "Allow 7-9 hours for the 370 km. The expressway and the highway to Bharatpur are quick, and the two-lane road through Gangapur City to Sawai Madhopur is slower, with level crossings. Land in the morning and you reach the resort for an early night before a dawn safari."
      },
      {
        "question": "Can I go straight from Delhi Airport to a safari?",
        "answer": "Not on the same day, realistically. The drive alone is 7-9 hours and safaris run at dawn and mid-afternoon on pre-booked slots. Reach the resort in the evening and take the morning safari next day; that is the pattern that works."
      },
      {
        "question": "Do I need to book Ranthambore safari permits before the taxi?",
        "answer": "Yes. Permits are issued by the forest department per zone and slot and the good ones go weeks ahead, especially from October to March and over long weekends. Fix the safari first and we will build the car around it."
      },
      {
        "question": "Can I stop at Bharatpur bird sanctuary on the way?",
        "answer": "Yes. Keoladeo National Park is beside the route at Bharatpur and a few hours there in the winter months is a natural break. Tell us when booking and the driver hours are planned for it, or make it an overnight."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-udaipur-taxi": ar({
    slug: "delhi-airport-to-udaipur-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Udaipur", destinationState: "Rajasthan",
    // cityRoutesData Delhi to Udaipur
    km: 660, time: "11-13 hours", highway: "NH48 via Jaipur and Ajmer",
    attractions: [
      "City Palace",
      "Lake Pichola",
      "Jag Mandir",
      "Saheliyon ki Bari",
      "Fateh Sagar Lake",
      "Jagdish Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Overnight halt planned on request",
      "Old-city lane drop guidance"
    ],
    description: [
      "Delhi Airport to Udaipur is 660 km and takes 11-13 hours, down NH48 through Jaipur and Ajmer and on through the Aravalli country to the lake city. The driver tracks your flight and meets you at arrivals.",
      "NH48 is divided highway for the whole route, so the run is steady, but it is a long day. A morning landing gives a late evening arrival; an afternoon landing is better taken with a night at Jaipur, Pushkar or Ajmer, which also turns the transfer into a Rajasthan circuit at no extra distance.",
      "Udaipur's old city around Lake Pichola and the Jagdish Temple is a tangle of narrow lanes, and many lakeside havelis can only be reached on foot from the nearest lane end. The drop is at the closest point a car can turn, and the hotel sends someone for the luggage. Tell us the hotel and we will plan it."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Delhi Airport to Udaipur?",
        "answer": "Allow 11-13 hours for the 660 km on NH48. It is divided highway throughout, so the time is steady rather than variable, but it is a full day. An overnight at Jaipur or Ajmer makes an afternoon landing comfortable."
      },
      {
        "question": "Can I stop at Jaipur, Pushkar or Chittorgarh on the way to Udaipur?",
        "answer": "Jaipur and Ajmer are on the route and Pushkar is a short detour from Ajmer. Chittorgarh is a longer detour east of NH48 and is better as its own stop with a night. Tell us the plan and we quote the whole journey as one booking."
      },
      {
        "question": "Will the taxi reach my lakeside hotel in Udaipur?",
        "answer": "To the nearest lane end, yes. The old city around Pichola is closed to cars in places and the lanes to many havelis are too narrow, so the last part is walked with the hotel's help. Hotels on Fateh Sagar and in the newer areas have direct access."
      },
      {
        "question": "Is it a fixed fare?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge at any hour. Halts are quoted when you ask for them."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "delhi-airport-to-varanasi-taxi": ar({
    slug: "delhi-airport-to-varanasi-taxi", hub: "delhi-airport",
    airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
    destination: "Varanasi", destinationState: "Uttar Pradesh",
    // cityRoutesData Delhi to Varanasi
    km: 820, time: "14-17 hours", highway: "The Yamuna and Agra-Lucknow expressways, then on via Prayagraj",
    attractions: [
      "Kashi Vishwanath Temple",
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Sarnath",
      "Manikarnika Ghat",
      "Ramnagar Fort"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Overnight halt planned on request",
      "Ghat-area drop guidance"
    ],
    description: [
      "Delhi Airport to Varanasi is 820 km and takes 14-17 hours, down the Yamuna Expressway to Agra, along the Agra-Lucknow Expressway, then south-east through Prayagraj to the Ganga at Varanasi. It is a two-day journey for most people. The driver tracks your flight and meets you at arrivals.",
      "The expressways carry most of the distance quickly. The Prayagraj to Varanasi stretch is highway with town traffic, and the approach into Varanasi is slow at any hour. The usual plan is a night at Lucknow or Prayagraj and an easy second day, arriving in time for the evening aarti.",
      "The ghats and the lanes of the old city around Kashi Vishwanath are closed to cars, so the drop is at Godowlia or the nearest permitted point and the last part is on foot or by rickshaw. Tell us the hotel and we will plan the drop and tell you what to expect."
    ],
    faqs: [
      {
        "question": "How long does the taxi from Delhi Airport to Varanasi take?",
        "answer": "Allow 14-17 hours of driving for the 820 km. That is too long for one day with a single driver, so the usual plan is a night at Lucknow or Prayagraj. A two-driver car can go through, but the Varanasi approach is slow and arriving rested is better."
      },
      {
        "question": "Can I stop at Prayagraj on the way to Varanasi?",
        "answer": "Yes. Prayagraj is on the route and the Sangam is a natural stop or overnight, especially for pilgrims. Agra and Lucknow are also on the way. Tell us the stops and we quote the trip as one booking with the same car."
      },
      {
        "question": "Will the taxi drop me at the ghats?",
        "answer": "At the nearest permitted point, usually around Godowlia or the Dashashwamedh approach. The old city lanes are closed to cars and the ghats are reached on foot or by rickshaw. Hotels in Cantonment, Nadesar and on the Sarnath side have direct access."
      },
      {
        "question": "Is flying to Varanasi and taking a taxi there a better idea?",
        "answer": "For one or two people, yes, and we run cars from Varanasi airport too. A car from Delhi makes sense for a group, for a pilgrimage that takes in Mathura, Agra, Ayodhya or Prayagraj on the way, or when flights are full. We will say which suits you."
      }
    ],
    related: [
      "delhi-airport-to-ahmedabad-taxi",
      "delhi-airport-to-ayodhya-taxi",
      "delhi-airport-to-bikaner-taxi"
    ],
  }),
  "hindon-airport-to-agra-taxi": ar({
    slug: "hindon-airport-to-agra-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Agra", destinationState: "Uttar Pradesh",
    // cityRoutesData Ghaziabad to Agra (Hindon is 8 km from the Ghaziabad centre)
    km: 210, time: "3-4 hours", highway: "The Yamuna Expressway via Greater Noida",
    attractions: [
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Itimad-ud-Daulah",
      "Mehtab Bagh",
      "Akbar's Tomb at Sikandra"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Yamuna Expressway route",
      "Taj viewing-time advice"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, a small building with a short daily schedule, and it is a few minutes from our base at Mohan Nagar. Hindon to Agra is 210 km and takes 3-4 hours. The driver tracks your flight, meets you at the exit and takes you through Greater Noida onto the Yamuna Expressway.",
      "The expressway carries almost the whole distance at a steady pace, so the 3-4 hours is reliable. The slow parts are getting out of Ghaziabad to Greater Noida in the evening peak, and Agra's own roads at the far end. A morning landing gives you the afternoon in Agra.",
      "If your flight is into Delhi IGI instead, which is where most flights land, we run the same transfer from there. The Taj Mahal is closed on Fridays and opens from sunrise, so if a sunrise visit is the aim, plan to arrive the evening before."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Agra taxi take?",
        "answer": "Allow 3-4 hours for the 210 km. The Yamuna Expressway is quick; the drive from Hindon through Ghaziabad and Noida to join it and Agra's city roads at the end set the variation. Evening departures from Hindon take longer to reach the expressway."
      },
      {
        "question": "Where is Hindon Airport and which flights use it?",
        "answer": "Hindon is Ghaziabad's civil terminal, next to the Hindon air force station, with a small schedule of regional flights. Most flights into the region land at Delhi IGI, and we run the Agra transfer from there as well. Check which airport your ticket shows before booking."
      },
      {
        "question": "Can I stop at Mathura or Vrindavan on the way to Agra?",
        "answer": "Yes. Both are reached from the Mathura exit of the Yamuna Expressway and a temple stop adds little to the day. Tell us when booking so the driver hours are planned for it."
      },
      {
        "question": "Is this a fixed fare?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is delayed, because the driver tracks it, and there is no surge."
      }
    ],
    related: [
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi",
      "hindon-airport-to-greater-noida-taxi",
      "hindon-airport-to-hapur-taxi"
    ],
  }),
  "hindon-airport-to-dehradun-taxi": ar({
    slug: "hindon-airport-to-dehradun-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Dehradun", destinationState: "Uttarakhand",
    // cityRoutesData Ghaziabad to Dehradun
    km: 245, time: "5-6 hours", highway: "The Delhi-Meerut Expressway, then NH334 via Muzaffarnagar and Roorkee",
    attractions: [
      "Robber's Cave",
      "Sahastradhara",
      "Forest Research Institute",
      "Tapkeshwar Temple",
      "Mindrolling Monastery",
      "Mussoorie"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Onward Mussoorie connection",
      "Door drop across Dehradun"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal with a small schedule of regional flights, and it sits close to our Mohan Nagar base. Hindon to Dehradun is 245 km and takes 5-6 hours, up the Delhi-Meerut Expressway and then NH334 through Muzaffarnagar and Roorkee. The driver tracks your flight and meets you at the exit.",
      "The expressway section to Meerut is quick. NH334 beyond it is highway with towns, and the final approach through the Mohand forest and into the Doon valley is a two-lane ghat road that slows in the evening. The 5-6 hours allows for all of it.",
      "Most flights to this region land at Delhi IGI rather than Hindon, and we run the Dehradun transfer from there too. If Mussoorie or Rishikesh is your real destination, say so and we quote the whole run rather than a Dehradun drop and a second car."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Dehradun taxi take?",
        "answer": "Allow 5-6 hours for the 245 km. The Delhi-Meerut Expressway is fast; NH334 through Muzaffarnagar and Roorkee has town traffic, and the Mohand ghat into Dehradun is slow in the evening and in fog. Morning departures are quickest."
      },
      {
        "question": "Is Hindon or Delhi IGI the better airport for Dehradun?",
        "answer": "Whichever your flight uses. Hindon has a small schedule and is on the right side of the city for the Meerut road, so the drive is shorter. IGI has far more flights, and we run the same transfer from there. Dehradun also has its own airport at Jolly Grant, which is often the better flight."
      },
      {
        "question": "Can the taxi continue to Mussoorie?",
        "answer": "Yes. Mussoorie is up the hill beyond Dehradun and we quote the full run as one booking. Tell us the hotel name, because much of the Mall is closed to vehicles and the drop point depends on where you are staying."
      },
      {
        "question": "Is it a fixed fare?",
        "answer": "Yes. The fare is agreed before you travel, shown above by vehicle class, and does not change if your flight is late because the driver tracks it. There is no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-delhi-taxi",
      "hindon-airport-to-greater-noida-taxi",
      "hindon-airport-to-hapur-taxi"
    ],
  }),
  "hindon-airport-to-delhi-taxi": ar({
    slug: "hindon-airport-to-delhi-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Delhi", destinationState: "Delhi",
    // distanceData Delhi to Ghaziabad
    km: 25, time: "30-50 minutes", highway: "The Delhi-Meerut Expressway or the Dilshad Garden road, depending on your destination",
    attractions: [
      "India Gate",
      "Qutub Minar",
      "Red Fort",
      "Humayun's Tomb",
      "Lotus Temple",
      "Akshardham Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Drop anywhere in Delhi",
      "IGI connection runs"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, a small building beside the Hindon air force station with a short daily schedule, and it is minutes from our Mohan Nagar base. Hindon to Delhi is 25 km and takes 30-50 minutes, though the right road and the real time depend on which part of Delhi you want.",
      "For east and central Delhi the driver uses the Dilshad Garden and Seemapuri road or the Delhi-Meerut Expressway; for south Delhi and Noida-side destinations the expressway and the ring roads. The Ghazipur and Anand Vihar borders are the slow points, particularly in the evening peak.",
      "Most flights into the region land at Delhi IGI, not Hindon, and some travellers use Hindon for one leg and IGI for the other. We run the Hindon to IGI connection as well. Give us the full Delhi address and the driver takes the right crossing."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Delhi taxi take?",
        "answer": "Around 30-50 minutes for the 25 km to central or east Delhi. The border crossings at Ghazipur and Anand Vihar are the slow points, and the evening peak adds time. South and west Delhi are further and take longer."
      },
      {
        "question": "What is Hindon Airport?",
        "answer": "It is Ghaziabad's civil terminal, built beside the Hindon air force station, with a small schedule of regional flights. Delhi IGI is the main airport for the region and the alternative for most flights. Check which airport your ticket shows."
      },
      {
        "question": "Can the taxi take me from Hindon to Delhi IGI for a connecting flight?",
        "answer": "Yes. It is a common run for travellers using Hindon for one leg and IGI for the other. Tell us the onward flight time and we plan the departure with Delhi traffic and check-in allowed for."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge at any hour."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-greater-noida-taxi",
      "hindon-airport-to-hapur-taxi"
    ],
  }),
  "hindon-airport-to-greater-noida-taxi": ar({
    slug: "hindon-airport-to-greater-noida-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Greater Noida", destinationState: "Uttar Pradesh",
    // monthly record Ghaziabad to Noida 25 km + ncrLocalityData Greater Noida to Noida Sector 18 22 km
    km: 47, time: "45-65 min", highway: "Via Noida and the Noida-Greater Noida Expressway",
    attractions: [
      "Pari Chowk",
      "India Expo Mart",
      "Buddh International Circuit",
      "Surajpur Wetland",
      "Gautam Buddha University"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Expo Mart and university drops",
      "Yamuna Expressway onward runs"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, with a small daily schedule and a location close to our Mohan Nagar base. Hindon to Greater Noida is 47 km and takes 45-65 min, down through Noida and along the Noida-Greater Noida Expressway to Pari Chowk and the sectors beyond.",
      "The expressway section is quick. The slow part is the first stretch through Ghaziabad and Noida, which queues in the morning and evening peaks. Greater Noida itself is spread out, with the Expo Mart, the university and the residential sectors some way apart, so the full address matters.",
      "Many travellers heading to the India Expo Mart for a trade fair or to Gautam Buddha University arrive via Delhi IGI, which has most of the flights, and we run that transfer too. Tell us the venue or sector and the driver comes off the expressway at the right exit."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Hindon Airport to Greater Noida?",
        "answer": "Allow 45-65 min for the 47 km. The Noida-Greater Noida Expressway is fast; the Ghaziabad and Noida stretch before it is slow in the peaks. Off-peak the run is at the lower end."
      },
      {
        "question": "Can the taxi drop me at the India Expo Mart?",
        "answer": "Yes. The Expo Mart is off the expressway near Knowledge Park and is a straightforward drop. In fair weeks the approach roads are busy, so allow a little extra. Tell us the gate or hall if you know it."
      },
      {
        "question": "Which airport is better for Greater Noida, Hindon or Delhi IGI?",
        "answer": "Whichever your flight uses. Hindon has a small regional schedule and a shorter drive; IGI has the full range of flights and a longer run across Delhi. We run the Greater Noida transfer from both."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-gurgaon-taxi": ar({
    slug: "hindon-airport-to-gurgaon-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Gurgaon", destinationState: "Haryana",
    // monthly record "Ghaziabad to Gurgaon run is 55 km each way"
    km: 55, time: "55-75 min", highway: "NH9 into Delhi, then NH48 to Gurgaon",
    attractions: [
      "Cyber Hub",
      "Kingdom of Dreams",
      "Sultanpur National Park",
      "Ambience Mall",
      "Leisure Valley Park",
      "Sheetla Mata Mandir"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Cross-Delhi route planning",
      "Corporate and hotel drops"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, with a small schedule of regional flights, a short walk from the car park to the exit and a few minutes from our Mohan Nagar base. Hindon to Gurgaon is 55 km and takes 55-75 min, across Delhi on NH9 and then down NH48 to Gurgaon.",
      "This is a crossing of the whole capital from its eastern edge to its south-western one, and the time depends on Delhi's traffic more than on distance. Off-peak it is a quick run; in the morning and evening peaks the Ring Road and the Dhaula Kuan approach to NH48 add real time.",
      "Most travellers to Gurgaon fly into Delhi IGI, which is far closer to it, and we run that transfer too. If your ticket shows Hindon, give us the Gurgaon address and the driver chooses between the inner Ring Road and the outer ring depending on the hour."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Gurgaon taxi take?",
        "answer": "Allow 55-75 min for the 55 km off-peak. In the morning and evening peaks the crossing of Delhi on NH9, the Ring Road and NH48 can take longer, and we will say so when you tell us the flight time."
      },
      {
        "question": "Is Delhi IGI a better airport for Gurgaon than Hindon?",
        "answer": "IGI is much closer to Gurgaon and has most of the flights. Hindon is Ghaziabad's civil terminal with a small schedule, and it is on the far side of Delhi from Gurgaon. If your flight uses Hindon we run the transfer; if you have a choice, IGI is the shorter drive."
      },
      {
        "question": "Can the taxi drop me at a Cyber City office or a Gurgaon hotel?",
        "answer": "Yes, anywhere in Gurgaon from Cyber City and Udyog Vihar to the Golf Course Road and Sohna Road sectors. Give us the full address, since the Gurgaon side of the run varies a good deal by sector."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge in the peaks."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-hapur-taxi": ar({
    slug: "hindon-airport-to-hapur-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Hapur", destinationState: "Uttar Pradesh",
    // ncrLocalityData hapur: Mohan Nagar, our base 50 km; the terminal sits between Mohan Nagar and the Hapur road
    km: 45, time: "45-60 min", highway: "NH9 via Dasna and Pilkhuwa",
    attractions: [
      "Brijghat",
      "Garhmukteshwar Ganga Ghat",
      "Pilkhuwa handloom market",
      "Hapur papad market"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Garhmukteshwar onward runs",
      "Door drop in Hapur"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, with a small daily schedule and a location between our Mohan Nagar base and the Hapur road. Hindon to Hapur is 45 km and takes 45-60 min, out along NH9 through Dasna and Pilkhuwa.",
      "NH9 here is wide and quick, and the only slow parts are the Ghaziabad exit and Hapur's own bypass junction. The run is reliable at most hours, with the morning and evening peaks around Ghaziabad adding a little.",
      "Hapur is a market town rather than a tourist stop, known for its papad and for Pilkhuwa's handloom trade, and many travellers use this transfer to go on to Garhmukteshwar and the Ganga at Brijghat. Most flights into the region land at Delhi IGI, and we run the Hapur transfer from there too."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Hindon Airport to Hapur?",
        "answer": "Allow 45-60 min for the 45 km. NH9 is wide divided highway through Dasna and Pilkhuwa, so the time is set by the Ghaziabad exit and the Hapur approach rather than by the road."
      },
      {
        "question": "Can the taxi continue to Garhmukteshwar or Brijghat?",
        "answer": "Yes. Both are beyond Hapur on the same highway and are common additions for pilgrims heading to the Ganga. Tell us when booking and we quote the full run as one booking."
      },
      {
        "question": "Which airport is better for Hapur, Hindon or Delhi IGI?",
        "answer": "Hindon is on the right side of Ghaziabad for the Hapur road and the drive is short, but it has a small regional schedule. IGI has most flights and a longer run across Delhi. We run the transfer from either."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-haridwar-taxi": ar({
    slug: "hindon-airport-to-haridwar-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Haridwar", destinationState: "Uttarakhand",
    // cityRoutesData Ghaziabad to Haridwar
    km: 220, time: "4-5 hours", highway: "The Delhi-Meerut Expressway, then NH334 via Muzaffarnagar and Roorkee",
    attractions: [
      "Har Ki Pauri",
      "Mansa Devi Temple",
      "Chandi Devi Temple",
      "Maya Devi Temple",
      "Daksh Mahadev Temple",
      "Bharat Mata Mandir"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Ganga aarti timing advice",
      "Rishikesh onward runs"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal with a small schedule of regional flights, close to our Mohan Nagar base and on the right side of the city for the Meerut road. Hindon to Haridwar is 220 km and takes 4-5 hours, up the Delhi-Meerut Expressway and NH334 through Muzaffarnagar and Roorkee.",
      "The expressway to Meerut is quick and NH334 beyond it is highway with town sections, slowest at Muzaffarnagar and Roorkee in the evening. The 4-5 hours allows for them. On Kanwar Yatra days in the monsoon month of Shravan the highway carries pilgrims on foot and is very slow; tell us your dates.",
      "Har Ki Pauri and the lanes around it are closed to cars, so the drop is at the nearest parking area and the last part is walked or by rickshaw. Most flights to this region land at Delhi IGI, and we run the Haridwar transfer from there too."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Haridwar taxi take?",
        "answer": "Allow 4-5 hours for the 220 km. The Delhi-Meerut Expressway is fast and NH334 through Muzaffarnagar and Roorkee slows at the towns. During the Kanwar Yatra in Shravan the highway is very slow and some stretches are closed to cars."
      },
      {
        "question": "Can the taxi drop me at Har Ki Pauri?",
        "answer": "At the nearest parking area, yes. The ghats and the bazaar lanes are closed to vehicles, so the last part is on foot or by rickshaw. Hotels on the Rishikesh road and in Kankhal have direct access."
      },
      {
        "question": "Can the taxi continue to Rishikesh?",
        "answer": "Yes. Rishikesh is a short run beyond Haridwar and we quote the whole journey as one booking. Tell us whether you want the Laxman Jhula or Tapovan side, since they are reached by different approaches."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-meerut-taxi": ar({
    slug: "hindon-airport-to-meerut-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Meerut", destinationState: "Uttar Pradesh",
    // cabServiceCityData Ghaziabad to Meerut
    km: 55, time: "1.5 hrs", highway: "The Delhi-Meerut Expressway",
    attractions: [
      "Augarnath Temple",
      "Shahpeer Sahab Dargah",
      "Suraj Kund Park",
      "St. John's Church",
      "Shahid Smarak",
      "Hastinapur"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Expressway run throughout",
      "Cantonment and city drops"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, with a small daily schedule and a location a few minutes from our Mohan Nagar base. Hindon to Meerut is 55 km and takes 1.5 hrs, out onto the Delhi-Meerut Expressway and off at the Meerut end for the city, the cantonment or the university.",
      "The expressway is fast and the time is set by the Ghaziabad entry and Meerut's own roads at the far end. The cantonment, the Begum Bridge area and Modipuram on the far side of the city are some way apart, so give us the full address.",
      "Most flights into the region land at Delhi IGI rather than Hindon, and we run the Meerut transfer from there as well. Hastinapur, with its Jain temples and the Mahabharata sites, is a short run beyond Meerut and is easily added."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Meerut taxi take?",
        "answer": "Allow 1.5 hrs for the 55 km. The Delhi-Meerut Expressway carries most of the distance quickly; the Ghaziabad entry and Meerut's city roads set the rest. Evening peaks around Ghaziabad add time."
      },
      {
        "question": "Which airport is better for Meerut, Hindon or Delhi IGI?",
        "answer": "Hindon is on the right side of Ghaziabad for the expressway and the drive is short, but its schedule is small. IGI has most flights and a longer run across Delhi before the expressway. We run the transfer from either."
      },
      {
        "question": "Can the taxi continue to Hastinapur?",
        "answer": "Yes. Hastinapur is a short run beyond Meerut and is a common addition for Jain pilgrims and for visitors to the Mahabharata sites. Tell us when booking and we quote the full run."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-noida-taxi": ar({
    slug: "hindon-airport-to-noida-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Noida", destinationState: "Uttar Pradesh",
    // monthly record "Ghaziabad to Noida is 25 km each way"
    km: 25, time: "25-35 min", highway: "NH9 past Indirapuram, then into Noida's sector grid",
    attractions: [
      "Okhla Bird Sanctuary",
      "DLF Mall of India",
      "Worlds of Wonder",
      "Noida Botanical Garden",
      "Atta Market",
      "The Great India Place"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Sector-wise drop planning",
      "Film City and office-park drops"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal, a small building with a short daily schedule, close to our Mohan Nagar base. Hindon to Noida is 25 km and takes 25-35 min, along NH9 past Indirapuram and into Noida's numbered sectors.",
      "The run is short and the time is set by the hour of day. The Indirapuram stretch and the Noida entry on the Ghaziabad side queue in the morning and evening peaks; off-peak the lower figure holds. Noida's sectors are spread out, so the sector number matters more than the word Noida.",
      "Most flights into the region land at Delhi IGI, which is on the far side of Delhi from Noida, and we run that transfer too. If your flight uses Hindon, you are on the right side of the city and the drive is one of the shortest we do."
    ],
    faqs: [
      {
        "question": "How long does the Hindon Airport to Noida taxi take?",
        "answer": "Allow 25-35 min for the 25 km off-peak. The Indirapuram stretch of NH9 and the Noida entry queue in the peaks and can add time. Tell us the sector and we plan the approach."
      },
      {
        "question": "Can the taxi drop me at a Noida office park or Film City?",
        "answer": "Yes, anywhere in Noida, from the office sectors on the Ghaziabad side to Film City, the Atta market and the Expressway sectors. Give us the full address, since the sectors are far apart."
      },
      {
        "question": "Is Hindon or Delhi IGI the better airport for Noida?",
        "answer": "Hindon is on the Noida side of the city and the drive is short, but it has a small regional schedule. IGI has most flights and a longer run across Delhi. We run the Noida transfer from both."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "hindon-airport-to-rishikesh-taxi": ar({
    slug: "hindon-airport-to-rishikesh-taxi", hub: "hindon-airport",
    airport: "Hindon Airport (Ghaziabad civil terminal)", airportCode: "HDO", airportCity: "Hindon",
    destination: "Rishikesh", destinationState: "Uttarakhand",
    // cityRoutesData Ghaziabad to Rishikesh
    km: 235, time: "4-5 hours", highway: "The Delhi-Meerut Expressway, then NH334 via Roorkee and Haridwar",
    attractions: [
      "Laxman Jhula",
      "Ram Jhula",
      "Triveni Ghat",
      "Parmarth Niketan",
      "Neelkanth Mahadev Temple",
      "Beatles Ashram"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Tapovan and Laxman Jhula side drops",
      "Char Dham onward planning"
    ],
    description: [
      "Hindon Airport is Ghaziabad's civil terminal with a small schedule of regional flights, close to our Mohan Nagar base and well placed for the Meerut road. Hindon to Rishikesh is 235 km and takes 4-5 hours, up the Delhi-Meerut Expressway and NH334 through Muzaffarnagar, Roorkee and Haridwar.",
      "The expressway is quick and NH334 has town sections at Muzaffarnagar and Roorkee that slow in the evening. The Haridwar bypass and the final stretch into Rishikesh are busy on weekends and in the yoga and rafting seasons. The 4-5 hours allows for the usual conditions.",
      "Rishikesh is split by the Ganga, and the Laxman Jhula and Tapovan side is reached by a different approach from the Triveni Ghat and town side. The bridges are for pedestrians, so a car cannot cross between them. Tell us the ashram or hotel and the driver takes the right bank."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Hindon Airport to Rishikesh?",
        "answer": "Allow 4-5 hours for the 235 km. The Delhi-Meerut Expressway is fast and NH334 slows at Muzaffarnagar and Roorkee. Weekend traffic through Haridwar and into Rishikesh and the Kanwar Yatra in Shravan add time."
      },
      {
        "question": "Which side of Rishikesh will the taxi drop me?",
        "answer": "Whichever you ask for, but it matters. Tapovan, Laxman Jhula and the ashrams on the east bank are reached by a different road from Triveni Ghat and the town, and the footbridges do not carry cars. Give us the name of the ashram or hotel."
      },
      {
        "question": "Can the taxi continue on the Char Dham route?",
        "answer": "Yes. Rishikesh is the usual start for Badrinath, Kedarnath, Gangotri and Yamunotri, and we run those hill routes with experienced drivers. Tell us the plan and we quote it as one booking rather than a transfer and a separate hire."
      },
      {
        "question": "Is Hindon or Delhi IGI the better airport for Rishikesh?",
        "answer": "Whichever your flight uses. Hindon is on the right side of Ghaziabad for the Meerut road and has a small schedule; IGI has most flights and a longer run. Dehradun's Jolly Grant airport is on the Rishikesh road and is often the best flight of all, and we run that transfer too."
      }
    ],
    related: [
      "hindon-airport-to-agra-taxi",
      "hindon-airport-to-dehradun-taxi",
      "hindon-airport-to-delhi-taxi"
    ],
  }),
  "jaipur-airport-to-alwar-taxi": ar({
    slug: "jaipur-airport-to-alwar-taxi", hub: "jaipur-airport",
    airport: "Jaipur International Airport", airportCode: "JAI", airportCity: "Jaipur",
    destination: "Alwar", destinationState: "Rajasthan",
    // independent sources 145-160 km (yatra 160, makemytrip/trippy ~150); no site record
    km: 150, time: "2.5-3.5 hours", highway: "The national highway via Shahpura, then the state road via Bansur",
    attractions: [
      "Bala Qila",
      "City Palace Alwar",
      "Siliserh Lake",
      "Sariska Tiger Reserve",
      "Bhangarh Fort",
      "Moosi Maharani ki Chhatri"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Sariska safari timing advice",
      "Siliserh and Bhangarh add-ons"
    ],
    description: [
      "Jaipur Airport is at Sanganer on the south side of the city, and Alwar lies to the north-east, so the driver first crosses Jaipur before heading out on the Delhi highway and turning off for Bansur and Alwar. The run is 150 km and takes 2.5-3.5 hours. Your flight is tracked and the driver meets you at arrivals.",
      "The Jaipur crossing is the slow part, particularly in the evening peak, and the Bansur road is two-lane through farmland and small towns. That is why the time spreads as it does. A morning landing gives an easy early afternoon arrival.",
      "Many travellers on this route are heading to Sariska Tiger Reserve rather than Alwar town itself, and safaris there run on morning and afternoon slots. Tell us the resort or the safari time and we plan the car around it."
    ],
    faqs: [
      {
        "question": "How long does the Jaipur Airport to Alwar taxi take?",
        "answer": "Allow 2.5-3.5 hours for the 150 km. Crossing Jaipur from Sanganer is the slow part, and the Bansur road is two-lane through towns. Early morning runs are quickest."
      },
      {
        "question": "Can the taxi take me to Sariska instead of Alwar town?",
        "answer": "Yes. Sariska Tiger Reserve is beyond Alwar on the Jaipur side and its resorts are along the park road. Tell us the resort name and the safari slot, and we time the drop so you are not rushing from the car to the gate."
      },
      {
        "question": "Can I stop at Bhangarh Fort or Abhaneri on the way?",
        "answer": "Bhangarh lies off the route between Jaipur and Alwar and is a short detour. Abhaneri's Chand Baori is further east and better combined with a Bharatpur or Agra trip. Tell us the stops when you book and we plan the day for them."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "jaipur-airport-to-bharatpur-taxi",
      "jaipur-airport-to-khatu-shyam-taxi",
      "jaipur-airport-to-sikar-taxi"
    ],
  }),
  "jaipur-airport-to-bharatpur-taxi": ar({
    slug: "jaipur-airport-to-bharatpur-taxi", hub: "jaipur-airport",
    airport: "Jaipur International Airport", airportCode: "JAI", airportCity: "Jaipur",
    destination: "Bharatpur", destinationState: "Rajasthan",
    // independent sources 177-186 km via NH21 (yatra 186, distancesfrom 177); no site record
    km: 185, time: "3-4 hours", highway: "NH21 via Dausa and Mahwa",
    attractions: [
      "Keoladeo National Park",
      "Lohagarh Fort",
      "Deeg Palace",
      "Bharatpur Government Museum",
      "Ganga Mandir",
      "Laxman Mandir"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Birdwatching-season timing advice",
      "Agra and Fatehpur Sikri onward runs"
    ],
    description: [
      "Jaipur Airport at Sanganer to Bharatpur is 185 km and takes 3-4 hours, out on NH21 through Dausa and Mahwa on the Agra road. The driver tracks your flight and meets you at arrivals, and the run skirts Jaipur's south side rather than crossing the centre.",
      "NH21 is divided highway for most of the distance and the time is set by the towns on it and by the approach to Bharatpur. A morning landing gives an afternoon arrival, which suits anyone planning an early start in Keoladeo the next day.",
      "Keoladeo National Park is best in the winter months when migratory birds are in, and it is explored on foot, by cycle or by cycle rickshaw rather than by car; the car drops you at the gate. Bharatpur is also the natural halt between Jaipur and Agra, and Fatehpur Sikri is close by."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Jaipur Airport to Bharatpur?",
        "answer": "Allow 3-4 hours for the 185 km on NH21 through Dausa and Mahwa. It is divided highway for most of the way, so the time varies mainly with the town sections and the Bharatpur approach."
      },
      {
        "question": "When is the best time to visit Keoladeo National Park?",
        "answer": "From October to March, when migratory birds are present and the weather is cool. The park opens from sunrise and the first hours are the best, so an evening arrival the day before suits most visitors."
      },
      {
        "question": "Can the taxi continue to Agra or Fatehpur Sikri?",
        "answer": "Yes. Fatehpur Sikri is a short run from Bharatpur and Agra is beyond it, and the Jaipur to Agra journey with a night at Bharatpur is a common plan. Tell us the stops and we quote the whole route as one booking."
      },
      {
        "question": "Can I stop at Abhaneri's Chand Baori on the way?",
        "answer": "Yes. Abhaneri is a short detour from NH21 near Dausa and the stepwell takes little time to see. Mention it when booking so the driver hours include it."
      }
    ],
    related: [
      "jaipur-airport-to-alwar-taxi",
      "jaipur-airport-to-khatu-shyam-taxi",
      "jaipur-airport-to-sikar-taxi"
    ],
  }),
  "jaipur-airport-to-khatu-shyam-taxi": ar({
    slug: "jaipur-airport-to-khatu-shyam-taxi", hub: "jaipur-airport",
    airport: "Jaipur International Airport", airportCode: "JAI", airportCity: "Jaipur",
    destination: "Khatu Shyam", destinationState: "Rajasthan",
    // independent sources 80-85 km from the city (rome2rio 77, others 80-90) + airportCityData airport 13 km south of the centre; the site's own sightseeing line "Jaipur to Khatu Shyam 180 km" is contradicted by every source and is flagged
    km: 95, time: "1.5-2 hours", highway: "NH52 via Chomu to Reengus, then the Khatu road",
    attractions: [
      "Khatu Shyam Ji Temple",
      "Shyam Kund",
      "Shyam Bagh",
      "Gaurishankar Mandir",
      "Jeen Mata Temple",
      "Harshnath Temple"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Darshan-day timing advice",
      "Salasar and Jeen Mata add-ons"
    ],
    description: [
      "Jaipur Airport at Sanganer to Khatu Shyam is 95 km and takes 1.5-2 hours. The driver crosses Jaipur to the Sikar road, runs up NH52 through Chomu to Reengus and turns off for Khatu. Your flight is tracked and the driver meets you at arrivals.",
      "The Sikar road is divided highway and quick; the Jaipur crossing from the airport and the last stretch into Khatu are what set the time. On Ekadashi days, at the annual Phalgun Mela and on weekends the Khatu approach is very slow and the village fills with pilgrims.",
      "Cars stop at the parking areas outside the village and the temple is reached on foot through the lanes. On busy days the parking is further out. Tell us your dates and we will say honestly what the approach will be like."
    ],
    faqs: [
      {
        "question": "How long does the Jaipur Airport to Khatu Shyam taxi take?",
        "answer": "Allow 1.5-2 hours for the 95 km. The Sikar road is divided highway and quick; the crossing of Jaipur from Sanganer and the approach into Khatu set the variation. Ekadashi days, weekends and the Phalgun Mela are much slower."
      },
      {
        "question": "Where does the taxi drop me at Khatu Shyam?",
        "answer": "At the parking area nearest the temple that is open that day, with the final approach through the lanes on foot. On ordinary days that is a short walk; on festival days the parking is further out and the walk longer."
      },
      {
        "question": "Can I combine Khatu Shyam with Salasar Balaji or Jeen Mata?",
        "answer": "Yes, and many pilgrims do. Jeen Mata is near Sikar on the same side, and Salasar Balaji is further on towards Churu. Tell us the plan and we quote a day or a two-day trip from the airport rather than separate transfers."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge on festival days."
      }
    ],
    related: [
      "jaipur-airport-to-alwar-taxi",
      "jaipur-airport-to-bharatpur-taxi",
      "jaipur-airport-to-sikar-taxi"
    ],
  }),
  "jaipur-airport-to-sikar-taxi": ar({
    slug: "jaipur-airport-to-sikar-taxi", hub: "jaipur-airport",
    airport: "Jaipur International Airport", airportCode: "JAI", airportCity: "Jaipur",
    destination: "Sikar", destinationState: "Rajasthan",
    // independent sources 120-131 km from the airport (oneway.cab 127, gogacab 120); no site record
    km: 125, time: "2-3 hours", highway: "NH52 via Chomu and Reengus",
    attractions: [
      "Harshnath Temple",
      "Jeen Mata Temple",
      "Khatu Shyam Ji Temple",
      "Laxmangarh Fort",
      "Fatehpur Shekhawati havelis",
      "Ramgarh Shekhawati havelis"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Shekhawati haveli add-ons",
      "Coaching-hub and hospital drops"
    ],
    description: [
      "Jaipur Airport at Sanganer to Sikar is 125 km and takes 2-3 hours. The driver crosses Jaipur to the Sikar road and runs up NH52 through Chomu and Reengus into the Shekhawati region. Your flight is tracked and the driver meets you at arrivals.",
      "NH52 is divided highway and the run is quick once clear of Jaipur. The Jaipur crossing from the south side of the city is the slow part, worst in the evening peak, and Sikar's own ring road and market roads add a little at the end.",
      "Sikar is the gateway to the painted havelis of Shekhawati, with Fatehpur, Laxmangarh and Ramgarh a short way beyond, and a stop at Khatu Shyam or Jeen Mata is easily built into the same run. Tell us the destination within Sikar, since the hospitals, coaching institutes and the old town are in different parts."
    ],
    faqs: [
      {
        "question": "How long is the taxi from Jaipur Airport to Sikar?",
        "answer": "Allow 2-3 hours for the 125 km. NH52 through Chomu and Reengus is divided highway and quick; crossing Jaipur from Sanganer is what sets the variation, especially in the evening peak."
      },
      {
        "question": "Can I stop at Khatu Shyam on the way to Sikar?",
        "answer": "Yes. Khatu is a short detour from Reengus on the same road and a darshan stop adds little to the day, except on Ekadashi and festival days when the village is very busy. Tell us when booking and the driver hours are planned for it."
      },
      {
        "question": "Can the taxi continue to Fatehpur, Laxmangarh or Mandawa?",
        "answer": "Yes. The Shekhawati haveli towns lie beyond Sikar and a day among them is a common plan. Tell us the towns and we quote the full route as one booking."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "jaipur-airport-to-alwar-taxi",
      "jaipur-airport-to-bharatpur-taxi",
      "jaipur-airport-to-khatu-shyam-taxi"
    ],
  }),
  "lucknow-airport-to-kanpur-taxi": ar({
    slug: "lucknow-airport-to-kanpur-taxi", hub: "lucknow-airport",
    airport: "Lucknow Chaudhary Charan Singh Airport", airportCode: "LKO", airportCity: "Lucknow",
    destination: "Kanpur", destinationState: "Uttar Pradesh",
    // outstationCityData lucknow-to-kanpur
    km: 85, time: "1h 30m", highway: "NH27 via Unnao",
    attractions: [
      "JK Temple",
      "Kanpur Zoological Park",
      "Bithoor",
      "Moti Jheel",
      "Kanpur Memorial Church",
      "Jajmau"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Direct highway run from Amausi",
      "IIT and industrial-area drops"
    ],
    description: [
      "Lucknow's airport at Amausi is on the Kanpur side of the city, so this is one of the simpler transfers we run: Lucknow Airport to Kanpur is 85 km and takes 1h 30m, straight down NH27 through Unnao with no city crossing at the start. The driver tracks your flight and meets you at arrivals.",
      "The highway is divided and fast, and the time is set by the Unnao stretch and by Kanpur's own roads at the far end, which are slow in the peaks. Kanpur is a large spread-out city, with IIT Kanpur on the far north-west side and the industrial areas and the old city well apart.",
      "Give us the full address rather than the city name, and the driver will come off the highway at the right point. Bithoor, on the Ganga north of Kanpur, is a short run beyond and easily added."
    ],
    faqs: [
      {
        "question": "How long does the Lucknow Airport to Kanpur taxi take?",
        "answer": "About 1h 30m for the 85 km on NH27 through Unnao. Amausi is on the Kanpur side of Lucknow, so there is no city crossing at the start. Kanpur's own roads at the far end set the variation."
      },
      {
        "question": "Can the taxi drop me at IIT Kanpur?",
        "answer": "Yes. IIT Kanpur is on the Kalyanpur side north-west of the city, and the driver will approach it from the highway without crossing the centre. Give us the gate or hostel if you know it."
      },
      {
        "question": "Why not take the train from Lucknow to Kanpur?",
        "answer": "The railway station is in the city, not at the airport, so a train means a cab across Lucknow and a wait for the next departure. A direct car leaves when your flight lands and goes to your Kanpur door. For anyone with luggage it is usually quicker overall."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is late because the driver tracks it, and there is no surge."
      }
    ],
    related: [
      "lucknow-airport-to-lucknow-city-taxi",
      "lucknow-airport-to-naimisharanya-taxi"
    ],
  }),
  "lucknow-airport-to-lucknow-city-taxi": ar({
    slug: "lucknow-airport-to-lucknow-city-taxi", hub: "lucknow-airport",
    airport: "Lucknow Chaudhary Charan Singh Airport", airportCode: "LKO", airportCity: "Lucknow",
    destination: "Lucknow City", destinationState: "Uttar Pradesh",
    // airportCityData lucknow: "15 km from city center"
    km: 15, time: "15-20 min", highway: "Kanpur Road (NH27) into the city via Alambagh",
    attractions: [
      "Bara Imambara",
      "Chota Imambara",
      "Rumi Darwaza",
      "Hazratganj",
      "British Residency",
      "Ambedkar Memorial Park"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Door drop across Lucknow",
      "Gomti Nagar and Hazratganj runs"
    ],
    description: [
      "Lucknow's airport is at Amausi, on the Kanpur road on the south-west edge of the city, and the run into the centre is 15 km and takes 15-20 min. The driver tracks your flight, meets you at the arrival exit and brings you in along Kanpur Road through Alambagh.",
      "The time depends on where in Lucknow you are going. Hazratganj and the Charbagh station area are the nearest; Gomti Nagar, Indira Nagar and the old city around the Imambaras are further and take longer, particularly in the evening peak. Give us the full address.",
      "Many travellers use this transfer as the start of a longer journey to Ayodhya, Naimisharanya or Kanpur, all of which we run directly from the airport. If your final stop is beyond the city, say so and we quote the whole run as one booking."
    ],
    faqs: [
      {
        "question": "How far is Lucknow Airport from the city centre?",
        "answer": "About 15 km and 15-20 min to Hazratganj and the Charbagh area along Kanpur Road. Gomti Nagar and the old city are further and add time, especially in the evening."
      },
      {
        "question": "Where in Lucknow will the taxi drop me?",
        "answer": "Anywhere you ask, from Charbagh and Hazratganj to Gomti Nagar, Indira Nagar, Aliganj and the Chowk area. Give us the full address when you book and the driver plans the route for the hour."
      },
      {
        "question": "Is the fare fixed, and does it change if my flight is late?",
        "answer": "The fare is fixed before you travel and shown above by vehicle class. It does not change for a delayed flight because the driver is tracking it, and there is no surge at any hour."
      },
      {
        "question": "Can the same taxi take me on to Ayodhya?",
        "answer": "Yes. Ayodhya is a direct run from the airport on NH27 through Barabanki and we quote it as one booking. Tell us your hotel and the day, since the temple area has vehicle restrictions that widen on festival days."
      }
    ],
    related: [
      "lucknow-airport-to-kanpur-taxi",
      "lucknow-airport-to-naimisharanya-taxi"
    ],
  }),
  "lucknow-airport-to-naimisharanya-taxi": ar({
    slug: "lucknow-airport-to-naimisharanya-taxi", hub: "lucknow-airport",
    airport: "Lucknow Chaudhary Charan Singh Airport", airportCode: "LKO", airportCity: "Lucknow",
    destination: "Naimisharanya", destinationState: "Uttar Pradesh",
    // independent sources 88-95 km via Sitapur Road (distancesfrom 88, tripcosmos 85-95); no site record
    km: 90, time: "1.5-2 hours", highway: "Sitapur Road (NH30) to Sidhauli, then the Misrikh road",
    attractions: [
      "Chakra Tirth",
      "Vyas Gaddi",
      "Lalita Devi Temple",
      "Hanuman Garhi Naimisharanya",
      "Dadhichi Kund",
      "Pandav Kila"
    ],
    highlights: [
      "Flight tracking included",
      "Meet and greet at arrival",
      "Fixed fare, no surge",
      "Misrikh and Dadhichi Kund included on request",
      "Parikrama-season timing advice"
    ],
    description: [
      "Lucknow Airport at Amausi to Naimisharanya is 90 km and takes 1.5-2 hours. The driver crosses the city from the Kanpur road to Sitapur Road, runs north to Sidhauli and turns off for Misrikh and Naimisharanya. Your flight is tracked and the driver meets you at arrivals.",
      "The Lucknow crossing is the slow part, since the airport is on the opposite side of the city from Sitapur Road, and the evening peak adds to it. Sitapur Road itself is divided highway and quick; the Misrikh road is two-lane through villages.",
      "Naimisharanya is a pilgrimage town around Chakra Tirth and the Lalita Devi temple, with Misrikh and the Dadhichi Kund a short way off, and the lanes near the tirth are narrow. In the month of Phalgun the Chaurasi Kos Parikrama fills the town and the roads. Tell us your dates and your dharamshala or hotel."
    ],
    faqs: [
      {
        "question": "How long does the Lucknow Airport to Naimisharanya taxi take?",
        "answer": "Allow 1.5-2 hours for the 90 km. Crossing Lucknow from Amausi to Sitapur Road is the slow part; the highway to Sidhauli is quick and the Misrikh road is two-lane through villages. The parikrama period in Phalgun is far busier."
      },
      {
        "question": "Can the taxi stop at Misrikh and Dadhichi Kund?",
        "answer": "Yes. Misrikh is on the way in and the Dadhichi Kund is close by, and both are usually part of the pilgrimage. Tell us when booking and the driver hours are planned for them."
      },
      {
        "question": "Can I do Naimisharanya as a day trip from Lucknow Airport?",
        "answer": "Yes, if your flight lands in the morning. The run each way is 1.5-2 hours and the main tirths can be seen in a few hours, leaving time for the return to a Lucknow hotel. Tell us and we quote the day rather than a one-way drop."
      },
      {
        "question": "Is the fare fixed?",
        "answer": "Yes. It is agreed before you travel and shown above by vehicle class, does not change if your flight is late because the driver tracks it, and has no surge."
      }
    ],
    related: [
      "lucknow-airport-to-kanpur-taxi",
      "lucknow-airport-to-lucknow-city-taxi"
    ],
  }),
  "ayodhya-to-delhi-airport-taxi": {
    ...ar({
      slug: "ayodhya-to-delhi-airport-taxi", hub: "delhi-airport",
      airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
      destination: "Delhi", destinationState: "Delhi",
      // cityRoutesData Delhi to Ayodhya
      km: 690, time: "12-14 hours", highway: "NH27 to Lucknow, then the Agra-Lucknow and Yamuna expressways",
      attractions: [
        "Ram Mandir",
        "Hanuman Garhi",
        "Kanak Bhawan",
        "Ram ki Paidi",
        "Nageshwarnath Temple",
        "Guptar Ghat"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Overnight halt planned on request"
      ],
      description: [
        "Ayodhya to Delhi Airport is 690 km and takes 12-14 hours, so for a flight out of IGI this is a journey planned backwards from the departure time. We collect from your Ayodhya hotel or dharamshala, run NH27 through Barabanki to Lucknow, then take the Agra-Lucknow and Yamuna expressways to Delhi and straight to your departure terminal.",
        "The expressways make the run steady, but it is a long day in the car and a driver cannot do it twice without rest. For a morning flight, leaving Ayodhya the day before and halting at Agra or Lucknow is far safer than an overnight dash. For an evening flight, a pre-dawn departure from Ayodhya can work if the roads are clear, and we will tell you honestly whether it does.",
        "We build the departure time from the flight, adding the check-in cut-off, the Delhi approach and a margin for the Barabanki and Lucknow sections. The driver tracks the flight, so if it is rescheduled the pickup moves with it."
      ],
      faqs: [
        {
          "question": "When should I leave Ayodhya for a flight from Delhi Airport?",
          "answer": "That depends on the flight time, and we work it out for you. The drive is 12-14 hours for 690 km, so a morning flight means leaving the day before with a halt at Agra or Lucknow. An evening flight can be reached with an early departure the same morning if conditions are good."
        },
        {
          "question": "Can I break the Ayodhya to Delhi Airport journey at Agra?",
          "answer": "Yes, and for a morning flight it is the sensible plan. Agra sits where the two expressways meet, and a night there leaves an easy morning run to IGI. A Taj Mahal visit can be fitted in before leaving."
        },
        {
          "question": "Which terminal will the taxi drop me at?",
          "answer": "Whichever your airline uses. Tell us the flight and the driver drops you at the right departure gate rather than a general airport stop. If the flight is retimed the pickup moves, because we track it."
        },
        {
          "question": "Would a flight from Ayodhya or Lucknow be easier?",
          "answer": "For one or two people, usually yes, and we run the Ayodhya to Lucknow Airport transfer too. The Delhi run makes sense for a group, for luggage a flight will not take, or when the Delhi departure is the only connection. We will say which suits you."
        }
      ],
      related: [
        "delhi-airport-to-ahmedabad-taxi",
        "delhi-airport-to-ayodhya-taxi",
        "delhi-airport-to-bikaner-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Ayodhya",
    originState: "Uttar Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "ayodhya-to-lucknow-airport-taxi": {
    ...ar({
      slug: "ayodhya-to-lucknow-airport-taxi", hub: "lucknow-airport",
      airport: "Lucknow Chaudhary Charan Singh Airport", airportCode: "LKO", airportCity: "Lucknow",
      destination: "Lucknow", destinationState: "Uttar Pradesh",
      // cityRoutesData Ayodhya to Lucknow
      km: 135, time: "3-4 hours", highway: "NH27 via Barabanki, then round to Amausi on the Shaheed Path and Kanpur Road",
      attractions: [
        "Ram Mandir",
        "Hanuman Garhi",
        "Kanak Bhawan",
        "Ram ki Paidi",
        "Nageshwarnath Temple",
        "Guptar Ghat"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Early-morning pickups for first flights"
      ],
      description: [
        "Ayodhya to Lucknow Airport is 135 km and takes 3-4 hours. We collect from your Ayodhya hotel or dharamshala, run NH27 through Barabanki to the edge of Lucknow and skirt the city on the Shaheed Path to reach the airport at Amausi on the Kanpur side.",
        "The highway is divided and quick as far as Lucknow. What stretches the time is the Ayodhya exit on festival days, the Barabanki stretch, and the ring round Lucknow, which is slow in the morning and evening peaks. The airport sits on the far side of the city from the Ayodhya road, so the ring is unavoidable.",
        "For a morning flight we set a pre-dawn pickup, which also gets you past Barabanki before the day's traffic. The driver tracks the flight and the pickup time is built from the departure, with check-in and a margin for the Lucknow ring added."
      ],
      faqs: [
        {
          "question": "When should I leave Ayodhya for a flight from Lucknow Airport?",
          "answer": "We work it back from the flight. The drive is 3-4 hours for 135 km, and we add the check-in cut-off and a margin for the Barabanki stretch and the Lucknow ring road. For an early morning flight that usually means a pre-dawn pickup."
        },
        {
          "question": "Does the taxi go through Lucknow city?",
          "answer": "No, it skirts it. The airport at Amausi is on the Kanpur side of Lucknow and the driver uses the Shaheed Path and Kanpur Road to reach it without crossing the centre. In the peaks even the ring road is slow, which is why we leave a margin."
        },
        {
          "question": "Can the taxi pick me up from a dharamshala near the Ram Mandir?",
          "answer": "From the nearest point a car can reach, yes. The temple area is closed to private vehicles, so the pickup is at the edge of the no-vehicle zone, and on festival days that edge moves further out. Tell us where you are staying and we confirm the spot."
        },
        {
          "question": "Is the fare fixed?",
          "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is retimed, because the driver tracks it and the pickup moves with it. There is no surge."
        }
      ],
      related: [
        "lucknow-airport-to-kanpur-taxi",
        "lucknow-airport-to-lucknow-city-taxi",
        "lucknow-airport-to-naimisharanya-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Ayodhya",
    originState: "Uttar Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "haridwar-to-delhi-airport-taxi": {
    ...ar({
      slug: "haridwar-to-delhi-airport-taxi", hub: "delhi-airport",
      airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
      destination: "Delhi", destinationState: "Delhi",
      // cityRoutesData Haridwar to Delhi
      km: 230, time: "4-5 hours", highway: "NH334 via Roorkee, Muzaffarnagar and Meerut, then the Delhi-Meerut Expressway",
      attractions: [
        "Har Ki Pauri",
        "Mansa Devi Temple",
        "Chandi Devi Temple",
        "Maya Devi Temple",
        "Daksh Mahadev Temple",
        "Bharat Mata Mandir"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Kanwar-season route advice"
      ],
      description: [
        "Haridwar to Delhi Airport is 230 km and takes 4-5 hours. We collect from your Haridwar hotel or ashram, run NH334 through Roorkee and Muzaffarnagar to Meerut, join the Delhi-Meerut Expressway and cross Delhi to your departure terminal at IGI.",
        "NH334 has town sections at Roorkee and Muzaffarnagar that slow in the evening, and the Delhi crossing from the expressway to IGI is slow in the peaks. The 4-5 hours allows for the usual run; on Kanwar Yatra days in Shravan the highway is very slow and we plan a much earlier departure.",
        "For a morning flight we set a departure in the small hours, when the highway and Delhi are both clear. The driver tracks the flight, and the pickup is worked back from the departure with check-in and a margin for the Delhi approach built in."
      ],
      faqs: [
        {
          "question": "When should I leave Haridwar for a flight from Delhi Airport?",
          "answer": "We work it back from the flight. The drive is 4-5 hours for 230 km, and we add the check-in cut-off and a margin for Delhi's traffic. For a morning flight that means a departure in the small hours, which is also the quickest time on the road."
        },
        {
          "question": "Is the Haridwar to Delhi Airport road affected by the Kanwar Yatra?",
          "answer": "Yes, badly, in the monsoon month of Shravan. Pilgrims on foot fill the highway and parts of it are closed to cars or diverted. Tell us your dates and we plan an earlier departure or an alternative road."
        },
        {
          "question": "Can the taxi pick me up from Har Ki Pauri?",
          "answer": "From the nearest parking area, yes. The ghats and the bazaar lanes are closed to vehicles, so the pickup is at the edge of that zone and the hotel or the driver helps with the luggage. Hotels on the Rishikesh road and in Kankhal have direct access."
        },
        {
          "question": "Which terminal will the taxi drop me at?",
          "answer": "Whichever your airline uses. Tell us the flight and the driver drops you at the right departure gate. If the flight is retimed the pickup moves with it, because we track it."
        }
      ],
      related: [
        "delhi-airport-to-ahmedabad-taxi",
        "delhi-airport-to-ayodhya-taxi",
        "delhi-airport-to-bikaner-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Haridwar",
    originState: "Uttarakhand",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "manali-to-chandigarh-airport-taxi": {
    ...ar({
      slug: "manali-to-chandigarh-airport-taxi", hub: "chandigarh-airport",
      airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
      destination: "Chandigarh", destinationState: "Punjab",
      // cityRoutesData Manali to Chandigarh
      km: 310, time: "6-8 hours", highway: "NH3 via Kullu and Mandi, then NH205 via Bilaspur and Kiratpur",
      attractions: [
        "Hadimba Temple",
        "Old Manali",
        "Solang Valley",
        "Vashisht Hot Springs",
        "Jogini Falls",
        "Manu Temple"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Hill-experienced drivers"
      ],
      description: [
        "Manali to Chandigarh Airport is 310 km and takes 6-8 hours. We collect from your Manali hotel, run down the Beas valley through Kullu to Mandi, over to Bilaspur and down to the plains at Kiratpur, and finish at the airport on the Mohali side of Chandigarh.",
        "Almost all of the route is hill highway, and the spread in the time is honest. The Kullu to Mandi section is slow where the road is being widened, the Mandi and Bilaspur stretches have towns and bends, and landslides in the monsoon can close the road for hours. The time only becomes predictable once you are on the plains at Kiratpur.",
        "For a morning flight we do not recommend a same-morning departure from Manali; leave the previous afternoon and halt at Mandi, Bilaspur or Chandigarh. For an afternoon or evening flight a pre-dawn departure from Manali works in good conditions, and the driver tracks the flight throughout."
      ],
      faqs: [
        {
          "question": "When should I leave Manali for a flight from Chandigarh Airport?",
          "answer": "The drive is 6-8 hours for 310 km, and that can grow on a bad day in the hills. For a morning flight, leave the previous afternoon and halt lower down. For an afternoon or evening flight, a pre-dawn departure usually works; we build the time from the flight and add a hill margin."
        },
        {
          "question": "Is the Manali to Chandigarh road affected by landslides?",
          "answer": "In the monsoon, yes. The Kullu to Mandi stretch along the Beas can close for hours after heavy rain, and in winter snow on the upper valley adds time. Our drivers run it year round and will say plainly if you should leave earlier or halt."
        },
        {
          "question": "Can I stop at Kullu or Mandi on the way to the airport?",
          "answer": "Yes, if the flight time allows. A short stop at Kullu's shawl shops or the Mandi temples adds little, but we do not plan sightseeing on a tight airport run. Tell us the flight and we will say what fits."
        },
        {
          "question": "Which vehicle suits the Manali to Chandigarh road?",
          "answer": "A sedan is fine for a couple with normal luggage. For a family or a group, an SUV or Tempo Traveller is more comfortable on the bends and better with hill luggage. Every vehicle on this route has a driver who knows the Mandi road."
        }
      ],
      related: [
        "chandigarh-airport-to-bir-billing-taxi",
        "chandigarh-airport-to-chail-taxi",
        "chandigarh-airport-to-jalandhar-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Manali",
    originState: "Himachal Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "manali-to-delhi-airport-taxi": {
    ...ar({
      slug: "manali-to-delhi-airport-taxi", hub: "delhi-airport",
      airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
      destination: "Delhi", destinationState: "Delhi",
      // cityRoutesData Manali to Delhi
      km: 540, time: "9-11 hours", highway: "NH3 via Kullu and Mandi, NH205 via Bilaspur to Kiratpur, then NH44 via Ambala",
      attractions: [
        "Hadimba Temple",
        "Old Manali",
        "Solang Valley",
        "Vashisht Hot Springs",
        "Jogini Falls",
        "Manu Temple"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Hill-experienced drivers"
      ],
      description: [
        "Manali to Delhi Airport is 540 km and takes 9-11 hours. We collect from your Manali hotel, run down the Beas valley through Kullu and Mandi, over Bilaspur to the plains at Kiratpur, then down NH44 through Ambala and Panipat to Delhi and straight to your departure terminal at IGI.",
        "The hill section to Kiratpur takes a large share of the time and is where the day can go wrong: road widening below Kullu, bends and towns through Mandi and Bilaspur, and monsoon landslides that close the road for hours. The plains run on NH44 is fast, and Delhi's approach to IGI is slow in the peaks.",
        "For a morning flight the only safe plan is to leave Manali the day before and halt at Chandigarh or lower, which also turns the second day into a short easy run. For a late evening flight, a pre-dawn departure from Manali can work in good conditions. We build the pickup from the flight and track it throughout."
      ],
      faqs: [
        {
          "question": "When should I leave Manali for a flight from Delhi Airport?",
          "answer": "The drive is 9-11 hours for 540 km, and the hill section can add more on a bad day. For a morning or midday flight, leave the day before and halt at Chandigarh or Bilaspur. For a late evening flight, a pre-dawn departure usually works; we add a hill margin and Delhi traffic to the plan."
        },
        {
          "question": "Can I break the Manali to Delhi Airport journey at Chandigarh?",
          "answer": "Yes, and for most flights it is the right plan. Chandigarh sits where the hills end and NH44 begins, and a night there leaves a straightforward plains run to IGI. Chandigarh Airport is also an option if your airline flies from there, and we run that shorter leg too."
        },
        {
          "question": "Is the Manali to Delhi road safe in the monsoon?",
          "answer": "The Kullu to Mandi stretch along the Beas is prone to landslides in July, August and September, and closures of several hours happen. Our drivers run it year round and will tell you honestly if a departure should move earlier or a halt should be added."
        },
        {
          "question": "Which terminal will the taxi drop me at?",
          "answer": "Whichever your airline uses. Tell us the flight and the driver drops you at the right departure gate. If the flight is retimed the pickup moves with it, because we track it."
        }
      ],
      related: [
        "delhi-airport-to-ahmedabad-taxi",
        "delhi-airport-to-ayodhya-taxi",
        "delhi-airport-to-bikaner-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Manali",
    originState: "Himachal Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "rishikesh-to-delhi-airport-taxi": {
    ...ar({
      slug: "rishikesh-to-delhi-airport-taxi", hub: "delhi-airport",
      airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
      destination: "Delhi", destinationState: "Delhi",
      // cityRoutesData Rishikesh to Delhi
      km: 250, time: "5-6 hours", highway: "Via Haridwar, then NH334 via Roorkee, Muzaffarnagar and Meerut and the Delhi-Meerut Expressway",
      attractions: [
        "Laxman Jhula",
        "Ram Jhula",
        "Triveni Ghat",
        "Parmarth Niketan",
        "Neelkanth Mahadev Temple",
        "Beatles Ashram"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Tapovan and east-bank pickups"
      ],
      description: [
        "Rishikesh to Delhi Airport is 250 km and takes 5-6 hours. We collect from your Rishikesh hotel or ashram, run down past Haridwar onto NH334 through Roorkee and Muzaffarnagar to Meerut, join the Delhi-Meerut Expressway and cross Delhi to your departure terminal at IGI.",
        "Rishikesh is split by the Ganga and its footbridges do not carry cars, so a pickup in Tapovan or near Laxman Jhula starts on a different road from one in the town, and the east bank adds time at the beginning. NH334 slows at Roorkee and Muzaffarnagar, and Delhi's approach to IGI is slow in the peaks.",
        "For a morning flight we set a departure in the small hours, when the highway and Delhi are clear. The pickup is worked back from the flight with check-in and a margin for the Delhi approach, and the driver tracks the flight so a retimed departure moves the pickup."
      ],
      faqs: [
        {
          "question": "When should I leave Rishikesh for a flight from Delhi Airport?",
          "answer": "We work it back from the flight. The drive is 5-6 hours for 250 km, plus the check-in cut-off and a margin for Delhi's traffic. For a morning flight that means a departure in the small hours, which is also the quickest time on the road."
        },
        {
          "question": "Can the taxi pick me up from Tapovan or an east-bank ashram?",
          "answer": "Yes. The east bank is reached by its own road because the footbridges do not carry cars, so tell us the ashram or hotel name and we plan the pickup and the extra time from that side. Hotels in the town and on the Haridwar road are a quicker start."
        },
        {
          "question": "Is Dehradun's Jolly Grant Airport a better option than Delhi?",
          "answer": "It is far closer, on the Rishikesh road, and we run that short transfer too. Delhi has many more flights and international departures, which is why the longer run is often needed. If your airline flies from both, Jolly Grant is the easier morning."
        },
        {
          "question": "Is the fare fixed?",
          "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is retimed, because the driver tracks it and the pickup moves with it. There is no surge."
        }
      ],
      related: [
        "delhi-airport-to-ahmedabad-taxi",
        "delhi-airport-to-ayodhya-taxi",
        "delhi-airport-to-bikaner-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Rishikesh",
    originState: "Uttarakhand",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "shimla-to-chandigarh-airport-taxi": {
    ...ar({
      slug: "shimla-to-chandigarh-airport-taxi", hub: "chandigarh-airport",
      airport: "Chandigarh International Airport", airportCode: "IXC", airportCity: "Chandigarh",
      destination: "Chandigarh", destinationState: "Punjab",
      // cityRoutesData Shimla to Chandigarh
      km: 115, time: "2-3 hours", highway: "NH5 via Solan, Dharampur and Kalka, then Zirakpur to the Mohali side",
      attractions: [
        "The Ridge",
        "Mall Road",
        "Jakhu Temple",
        "Christ Church",
        "Kufri",
        "Viceregal Lodge"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Hill-experienced drivers"
      ],
      description: [
        "Shimla to Chandigarh Airport is 115 km and takes 2-3 hours. We collect from the nearest point to your Shimla hotel that a car can reach, run down NH5 through Solan and Dharampur to Kalka, and cross Zirakpur to the airport on the Mohali side of Chandigarh.",
        "The whole descent is hill road and the time depends on the day. Weekend and season traffic queues at Shimla's exits, Solan and Parwanoo, and winter fog on the lower hill and snow on the upper one both add time. The 2-3 hours covers the usual run; we add a margin when the forecast or the calendar says so.",
        "Shimla's Mall and Ridge are closed to vehicles and many hotels are reached from the Cart Road or a lift, so the pickup point is agreed in advance and the hotel helps with the luggage. For a morning flight we set an early departure before the hill traffic builds, and the driver tracks the flight throughout."
      ],
      faqs: [
        {
          "question": "When should I leave Shimla for a flight from Chandigarh Airport?",
          "answer": "We work it back from the flight. The drive is 2-3 hours for 115 km, and we add the check-in cut-off and a hill margin for weekend traffic, fog or snow. For a morning flight that usually means leaving early, before the Shimla exits queue."
        },
        {
          "question": "Where will the taxi pick me up in Shimla?",
          "answer": "At the nearest point a car can reach your hotel, since the Mall and Ridge are closed to vehicles. For many hotels that is the Cart Road or the lift, and the hotel carries the luggage down. Tell us the hotel and we fix the spot and time."
        },
        {
          "question": "Is the Shimla to Chandigarh road affected by snow?",
          "answer": "The upper section near Shimla can be slow or briefly closed after heavy snow in January, and the lower hill has winter fog. Our drivers run it year round and will say plainly if you should leave earlier on a given morning."
        },
        {
          "question": "Is the fare fixed?",
          "answer": "Yes. The fare is agreed before you travel and shown above by vehicle class. It does not change if your flight is retimed, because the driver tracks it and the pickup moves with it. There is no surge."
        }
      ],
      related: [
        "chandigarh-airport-to-bir-billing-taxi",
        "chandigarh-airport-to-chail-taxi",
        "chandigarh-airport-to-jalandhar-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Shimla",
    originState: "Himachal Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  "shimla-to-delhi-airport-taxi": {
    ...ar({
      slug: "shimla-to-delhi-airport-taxi", hub: "delhi-airport",
      airport: "Delhi IGI Airport", airportCode: "DEL", airportCity: "Delhi",
      destination: "Delhi", destinationState: "Delhi",
      // cityRoutesData Shimla to Delhi
      km: 360, time: "7-8 hours", highway: "NH5 via Solan and Kalka to Zirakpur, then NH44 via Ambala, Karnal and Panipat",
      attractions: [
        "The Ridge",
        "Mall Road",
        "Jakhu Temple",
        "Christ Church",
        "Kufri",
        "Viceregal Lodge"
      ],
      highlights: [
        "Flight tracking included",
        "Pickup timed to your flight",
        "Fixed fare, no surge",
        "Drop at your departure terminal",
        "Hill-experienced drivers"
      ],
      description: [
        "Shimla to Delhi Airport is 360 km and takes 7-8 hours. We collect from the nearest vehicle point to your Shimla hotel, run down NH5 through Solan and Dharampur to Kalka and Zirakpur, then join NH44 through Ambala, Karnal and Panipat to Delhi and your departure terminal at IGI.",
        "The hill descent to Kalka takes a disproportionate share of the time and is where the day can slip, with weekend queues at Solan and Parwanoo, winter fog and January snow near Shimla. NH44 is fast divided highway, and the Delhi approach to IGI is slow in the peaks.",
        "For a morning flight the comfortable plan is to leave Shimla the previous afternoon and halt at Chandigarh, leaving a short plains run to IGI. For an evening flight a pre-dawn departure from Shimla works in good conditions. We build the pickup from the flight and track it throughout."
      ],
      faqs: [
        {
          "question": "When should I leave Shimla for a flight from Delhi Airport?",
          "answer": "The drive is 7-8 hours for 360 km, and the hill section can add more on a bad day. For a morning flight, leave the day before and halt at Chandigarh. For an afternoon or evening flight, a pre-dawn departure usually works; we add the check-in cut-off, a hill margin and Delhi traffic to the plan."
        },
        {
          "question": "Can I break the Shimla to Delhi Airport journey at Chandigarh?",
          "answer": "Yes, and for a morning flight it is the right plan. Chandigarh is where the hill road ends and NH44 begins, and a night there leaves an easy run to IGI. Chandigarh Airport itself is an option if your airline flies from there, and we run that shorter leg too."
        },
        {
          "question": "Where will the taxi pick me up in Shimla?",
          "answer": "At the nearest point a car can reach, since the Mall and Ridge are closed to vehicles. For many hotels that is the Cart Road or the lift, and the hotel brings the luggage down. Tell us the hotel and we agree the spot and the time."
        },
        {
          "question": "Which terminal will the taxi drop me at?",
          "answer": "Whichever your airline uses. Tell us the flight and the driver drops you at the right departure gate. If the flight is retimed the pickup moves with it, because we track it."
        }
      ],
      related: [
        "delhi-airport-to-ahmedabad-taxi",
        "delhi-airport-to-ayodhya-taxi",
        "delhi-airport-to-bikaner-taxi"
      ],
    }),
    // A leg INTO the airport: the template reads origin/toAirport and swaps the two ends.
    toAirport: true,
    origin: "Shimla",
    originState: "Himachal Pradesh",
    pickupPoints: ['Your hotel or home', 'Any address in town'],
  },
  };
}
