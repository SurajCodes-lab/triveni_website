// src/utilis/tourGuide/cities.js
//
// The eight cities the guide line covers, with the facts a guide-hire page has
// to carry.
//
// WHERE THE NUMBERS COME FROM
// ---------------------------
// Every entry fee, opening time, closed day, time-needed figure and coordinate
// pair in this file is copied from the attraction guide already published on
// this site for that monument — the `attractionData` object in
// attractionBlogs.js that the monument's own page renders. The `guide` field on
// each monument links to that page, so a reader can check the figure against
// the page it came from in one click.
//
// A monument whose attraction guide does not record an entry fee has no
// `entry` field here. It is listed with its hours and the time it needs and
// nothing else. That is deliberate: the alternative is a plausible-looking
// rupee figure that nobody has verified, on eighty pages at once, and this
// repository has been burned by exactly that before (see the note at the top of
// sightseeingData.js). An omission a reader notices is recoverable; a wrong
// ticket price they budget around is not.
//
// ONE KNOWN DISCREPANCY, NOT PROPAGATED
// -------------------------------------
// The Agra Fort attraction guide records `closedOn: "Friday"`. Agra Fort is open
// seven days a week; it is the Taj Mahal that closes on Friday. Rather than
// copy the error onto another twenty pages, Agra Fort carries no closed-day line
// here and the discrepancy is flagged for correction at source.
//
// ITINERARIES
// -----------
// The half-day and full-day plans are written per city against that city's own
// monument hours, so the Amber Fort morning starts at 08:00 because Amber opens
// at 08:00, and the Varanasi half day starts at 05:00 because the boats go out
// at 05:00. They are not one plan with the place names swapped.

export const GUIDE_CITY_ORDER = [
  'delhi', 'agra', 'jaipur', 'udaipur', 'varanasi', 'amritsar', 'jodhpur', 'rishikesh',
  // Added when the twenty-five translated pages were dropped. Both are North
  // India, both already had a hub, a travel guide, a sightseeing page and real
  // photography on this site, and both reach an inbound audience the original
  // eight do not: Haridwar the pilgrimage traffic, Jaisalmer the desert circuit.
  'haridwar', 'jaisalmer',
];

export const GUIDE_CITIES = {
  // =====================================================================
  delhi: {
    key: 'delhi',
    name: 'Delhi',
    slug: 'delhi-tour-guide',
    state: 'Delhi',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 28.6139,
    lng: 77.209,
    hero: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    heroAlt: 'The Red Fort ramparts in Old Delhi at dusk',
    gallery: [
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'Red Fort, Delhi — Lahori Gate and the red sandstone curtain wall' },
      { src: '/images/sightseeing/Delhi/Outub_Minar.jpg', alt: 'Qutub Minar rising above the Mehrauli ruins' },
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb and its charbagh garden, Nizamuddin" },
      { src: '/images/sightseeing/Delhi/India_Gate.jpg', alt: 'India Gate war memorial on Kartavya Path' },
      { src: '/images/sightseeing/Delhi/Lotus Temple.jpg', alt: 'The Lotus Temple petals, Bahapur' },
      { src: '/images/sightseeing/Delhi/Akshardham_Temple.jpg', alt: 'Akshardham temple complex beside the Yamuna' },
    ],
    // One sentence on what makes guiding here different from guiding anywhere else.
    guidingNote:
      'Delhi is the only city on this list where a guided day is a choice between three cities that happen to share a name: the Mughal walled city, the Sultanate ruins of the south, and Lutyens’ imperial capital. They are forty minutes apart in traffic and belong to different centuries, and a guide’s first useful act is to tell you which one you came for.',
    orientation:
      'Old Delhi sits in the north-east around the Red Fort and Chandni Chowk. The Sultanate monuments — Qutub Minar, Mehrauli, Hauz Khas — are fifteen kilometres south. New Delhi, with India Gate and the government buildings, lies between them. Humayun’s Tomb is east of centre, close to Nizamuddin.',
    monuments: [
      {
        name: 'Red Fort',
        entry: { indian: '₹35', foreign: '₹550', children: 'Free (below 15)' },
        open: '9:30 AM', close: '4:30 PM', closedOn: 'Monday',
        extra: 'Sound-and-light show Tue–Sun, 7:30 PM in Hindi and 9:00 PM in English',
        timeNeeded: '2–2.5 hours',
        lat: 28.6562, lng: 77.241, unesco: true,
        guide: '/blog/red-fort-delhi-complete-guide-2026',
      },
      {
        name: 'Qutub Minar',
        entry: { indian: '₹35', foreign: '₹550', children: 'Free (below 15)' },
        open: '7:00 AM', close: '5:00 PM', closedOn: null,
        timeNeeded: '1.5–2 hours',
        lat: 28.5244, lng: 77.1855, unesco: true,
        guide: '/blog/qutub-minar-delhi-complete-guide-2026',
      },
      {
        name: "Humayun's Tomb",
        entry: { indian: '₹35', foreign: '₹550', saarc: '₹35', children: 'Free (below 15)' },
        open: 'Sunrise (about 6:00 AM)', close: 'Sunset (about 6:00 PM)', closedOn: null,
        extra: "One ticket also admits you to Isa Khan's tomb and the surrounding gardens",
        timeNeeded: '1.5–2 hours',
        lat: 28.5933, lng: 77.2507, unesco: true,
        guide: '/blog/humayuns-tomb-delhi-complete-guide-2026',
      },
      {
        name: 'India Gate',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '24 hours', close: '24 hours', closedOn: null,
        timeNeeded: '1 hour',
        lat: 28.6129, lng: 77.2295,
        guide: '/blog/india-gate-delhi-complete-guide-2026',
      },
      {
        name: 'Lotus Temple',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '9:00 AM', close: '5:30 PM', closedOn: 'Monday',
        timeNeeded: '45 minutes to 1 hour',
        lat: 28.5535, lng: 77.2588,
        guide: '/blog/lotus-temple-delhi-complete-guide-2026',
      },
      {
        name: 'Akshardham',
        entry: { indian: 'Temple free; exhibitions ₹260 adult, ₹160 child 4–11', foreign: 'Temple free; exhibitions ₹260 adult, ₹160 child 4–11' },
        open: '10:00 AM', close: 'Last entry 6:30 PM', closedOn: 'Monday',
        extra: 'Musical fountain ₹110 adult, ₹80 child, about 7:30 PM depending on season. Phones and cameras are not admitted.',
        timeNeeded: '4–5 hours with the exhibitions',
        lat: 28.6127, lng: 77.2773,
        guide: '/blog/akshardham-temple-delhi-guide-2026',
      },
    ],
    halfDay: {
      title: 'Old Delhi in a morning',
      note: 'The only half day in Delhi that does not spend its time in traffic — everything below is within two kilometres of the Red Fort.',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'Guide and driver together at the lobby. Plan the morning over the first five minutes rather than on the move.' },
        { time: '09:30', place: 'Red Fort', detail: 'Gates open at 09:30. The first hour is the quiet one — Lahori Gate, the Diwan-i-Aam, the marble pavilions of the Rang Mahal.' },
        { time: '11:15', place: 'Jama Masjid', detail: 'Five minutes from the fort. Courtyard for 25,000; the southern minaret is climbable for the rooftop view over the old city.' },
        { time: '12:00', place: 'Chandni Chowk on foot and by cycle-rickshaw', detail: 'Dariba Kalan for silver, Kinari Bazaar for wedding trim, Paranthe Wali Gali for lunch. Walking is the only way in; the guide leads.' },
        { time: '13:30', place: 'Drop', detail: 'Back at the hotel, or onward — the guide signs off here and the car stays with you if you booked the full package.' },
      ],
    },
    fullDay: {
      title: 'Mughal, Sultanate and imperial Delhi in a day',
      note: 'Three cities in one day. The driving between them is what the day costs; the order below keeps it to about 35 kilometres.',
      stops: [
        { time: '08:00', place: 'Hotel pickup', detail: 'An early start matters here — the Red Fort is calm at 09:30 and full by 11:00.' },
        { time: '09:30', place: 'Red Fort', detail: 'Two hours inside, finishing at the Rang Mahal and the Khas Mahal with the river-facing side explained.' },
        { time: '11:30', place: 'Jama Masjid and Chandni Chowk', detail: 'Mosque courtyard, then the lanes on a cycle-rickshaw as far as Dariba Kalan.' },
        { time: '13:00', place: 'Lunch in the old city or Connaught Place', detail: 'Paranthe Wali Gali for the street version, Karim’s for Mughlai, CP if the group wants a table and air conditioning. Paid separately.' },
        { time: '14:15', place: "Humayun's Tomb", detail: 'The building the Taj Mahal was drawn from, forty years earlier. One hour, including Isa Khan’s tomb on the same ticket.' },
        { time: '15:45', place: 'Qutub Minar and the Mehrauli complex', detail: 'The Sultanate layer — the minaret, the Iron Pillar, the Alai Darwaza, and the ruins of the mosque built from twenty-seven dismantled temples.' },
        { time: '17:15', place: 'India Gate and the Rajpath drive', detail: 'The imperial axis at the end of the day, when it is lit and the lawns fill up.' },
        { time: '18:00', place: 'Drop at hotel', detail: 'Guide signs off. The 8 hr / 80 km package covers the day as laid out above.' },
      ],
    },
    faqs: [
      {
        question: 'Can one guide cover the whole of Delhi in a day?',
        answer: 'Yes — Delhi is a single licensing region, so one Northern Region guide covers the Red Fort, Qutub Minar, Humayun’s Tomb and everything in between. That is not true once you cross into Rajasthan: Jaipur needs a Rajasthan-licensed guide, which is why a Golden Triangle tour changes guide at the state line and keeps the same car and driver.',
      },
      {
        question: 'Which Delhi monuments are closed on Monday?',
        answer: 'The Red Fort, the Lotus Temple and Akshardham all close on Monday. Qutub Minar, Humayun’s Tomb and India Gate are open every day. A Monday in Delhi is best spent on the Sultanate monuments in the south of the city and Humayun’s Tomb, and that is the itinerary your guide will propose if you book a Monday.',
      },
      {
        question: 'Is a guide allowed inside the Red Fort and Qutub Minar?',
        answer: 'Yes, if the guide is licensed. Both are Archaeological Survey of India monuments and the ASI admits Ministry-of-Tourism licensed guides and turns away unlicensed ones at the ticket gate. That is the reason the men who approach you in the car park never offer to come in with you.',
      },
      {
        question: 'Can my guide take me into Akshardham?',
        answer: 'Akshardham operates its own access rules and does not admit phones or cameras, so plan on leaving them in the car. Entry to the temple itself is free; the exhibitions are ₹260 for an adult and the musical fountain ₹110. Allow four hours if you want the exhibitions, which is why it rarely fits into a day that also covers Old Delhi.',
      },
      {
        question: 'How much walking does a Delhi guided day involve?',
        answer: 'More than most people expect. Chandni Chowk is walking-and-rickshaw only, the Mehrauli complex around Qutub Minar is spread over several hundred metres of uneven ground, and the Red Fort is about a kilometre end to end. Tell your guide at the start if someone in the group needs a shorter version; the car can meet you at a different gate rather than the one you went in by.',
      },
    ],
    links: [
      { href: '/delhi', label: 'Delhi cab service and city hub' },
      { href: '/sightseeing/delhi', label: 'Delhi sightseeing tours' },
      { href: '/delhi-in-2-days-itinerary', label: 'Delhi in 2 days — itinerary' },
      { href: '/local-taxi/delhi', label: 'Delhi local taxi by the hour' },
      { href: '/tourist-attractions/delhi', label: 'Delhi tourist attractions' },
      { href: '/delhi-food-tour', label: 'Delhi food tour' },
    ],
  },

  // =====================================================================
  agra: {
    key: 'agra',
    name: 'Agra',
    slug: 'agra-tour-guide',
    state: 'Uttar Pradesh',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 27.1767,
    lng: 78.0081,
    hero: '/images/sightseeing/Agra/Agra_Hero_section.jpg',
    heroAlt: 'The Taj Mahal from the forecourt at first light',
    gallery: [
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal mausoleum and reflecting pool' },
      { src: '/images/sightseeing/Agra/agra_fort.jpg', alt: 'Agra Fort — the red sandstone walls above the Yamuna' },
      { src: '/images/sightseeing/Agra/Fathepur_shikiri.jpg', alt: 'Fatehpur Sikri — Akbar’s abandoned capital' },
      { src: '/images/sightseeing/Agra/Baby_Taj.jpg', alt: "Itimad-ud-Daulah's tomb, the Baby Taj" },
      { src: '/images/sightseeing/Agra/Mehtab_Bagh.jpg', alt: 'Mehtab Bagh across the Yamuna with the Taj behind' },
      { src: '/images/sightseeing/Agra/Diwan_i_kHAS.jpg', alt: 'Diwan-i-Khas, Agra Fort' },
    ],
    guidingNote:
      'Agra is the one city where the guide earns their fee in the first twenty minutes, at the ticket counter. There are three ticket tiers at the Taj Mahal, a separate ₹200 ticket for the mausoleum itself, a gate you should use depending on where you are staying, and a crowd that doubles between seven and nine in the morning. A guide who knows that sequence saves you an hour before the commentary has even started.',
    orientation:
      'The Taj Mahal and Agra Fort are two and a half kilometres apart on the same bank of the Yamuna. Mehtab Bagh is directly across the river from the Taj. Fatehpur Sikri is forty kilometres west — an hour each way, which is why it is a full-day add-on rather than an afternoon one.',
    monuments: [
      {
        name: 'Taj Mahal',
        entry: { indian: '₹50, plus ₹200 to enter the mausoleum', foreign: '₹1,100, plus ₹200 to enter the mausoleum', saarc: '₹540, plus ₹200', children: 'Free (below 15)' },
        open: '30 minutes before sunrise', close: '30 minutes before sunset', closedOn: 'Friday',
        timeNeeded: '2–3 hours',
        lat: 27.1751, lng: 78.0421, unesco: true,
        guide: '/blog/taj-mahal-complete-guide-2026',
      },
      {
        name: 'Agra Fort',
        entry: { indian: '₹40', foreign: '₹550', children: 'Free (below 15)' },
        open: '6:00 AM', close: '6:00 PM', closedOn: null,
        timeNeeded: '2 hours',
        lat: 27.1795, lng: 78.0211, unesco: true,
        guide: '/blog/agra-fort-complete-guide-2026',
      },
      {
        name: 'Fatehpur Sikri',
        entry: { indian: '₹50', foreign: '₹610', saarc: '₹50', children: 'Free (below 15)' },
        open: 'Sunrise (about 6:00 AM)', close: 'Sunset (about 6:00 PM)', closedOn: null,
        extra: 'One ticket covers every monument in the complex. 40 km from Agra, about an hour each way.',
        timeNeeded: '2–3 hours',
        lat: 27.0945, lng: 77.6679, unesco: true,
        guide: '/blog/fatehpur-sikri-complete-guide-2026',
      },
      {
        name: "Itimad-ud-Daulah's Tomb (the Baby Taj)",
        open: 'Sunrise', close: 'Sunset', closedOn: null,
        timeNeeded: '45 minutes',
        lat: 27.1928, lng: 78.0306,
      },
      {
        name: 'Mehtab Bagh',
        open: 'Sunrise', close: 'Sunset', closedOn: null,
        extra: 'The Mughal garden across the river that frames the back of the Taj at sunset',
        timeNeeded: '45 minutes',
        lat: 27.1817, lng: 78.0428,
      },
    ],
    halfDay: {
      title: 'Sunrise Taj Mahal and Agra Fort',
      note: 'The half day that most people actually want in Agra, and the only one that gets you the marble before the crowd.',
      stops: [
        { time: '05:15', place: 'Hotel pickup', detail: 'Early, and worth it. Tajganj hotels are five minutes from the East Gate; Fatehabad Road is ten.' },
        { time: '05:45', place: 'Taj Mahal, first entry', detail: 'In with the first batch, 30 minutes before sunrise. Two hours inside: the gateway, the mausoleum, the mosque and the Mihman Khana, and the marble changing from grey to pink to ivory while you stand there.' },
        { time: '08:15', place: 'Agra Fort', detail: 'Opens at 06:00, so there is no wait. The Diwan-i-Khas, the Sheesh Mahal, and the Musamman Burj where Shah Jahan spent his last eight years looking at the Taj.' },
        { time: '10:00', place: 'Drop', detail: 'Hotel, station or onward to Delhi. The 4 hr / 40 km package covers this morning as laid out.' },
      ],
    },
    fullDay: {
      title: 'Taj Mahal, Agra Fort and Fatehpur Sikri',
      note: 'The full Mughal sequence in chronological order — Akbar’s capital, Akbar’s fort, Shah Jahan’s tomb — which is a better day than the usual order.',
      stops: [
        { time: '06:00', place: 'Hotel pickup', detail: 'Guide and car together. The order below puts Fatehpur Sikri first, against the traffic and before the heat.' },
        { time: '07:15', place: 'Fatehpur Sikri', detail: 'An hour out on the Agra–Jaipur road. The Buland Darwaza, the Panch Mahal, Jodha Bai’s palace, and the Diwan-i-Khas with its single carved pillar where Akbar held his inter-faith debates. One ticket covers all of it.' },
        { time: '10:30', place: 'Drive back to Agra', detail: 'An hour. Most itineraries stop at a marble-inlay workshop on this stretch; say so if you would rather not.' },
        { time: '12:00', place: 'Lunch on Fatehabad Road', detail: 'Mughlai if you want the local thing — Esphahan or Pinch of Spice. Paid separately.' },
        { time: '13:30', place: 'Agra Fort', detail: 'Two hours. Akbar built it, Shah Jahan rebuilt it in marble, and Aurangzeb imprisoned his father in it — the whole dynasty in one building.' },
        { time: '15:30', place: 'Taj Mahal', detail: 'Afternoon light on the west face, and a thinner crowd than the morning. Two hours inside.' },
        { time: '17:45', place: 'Mehtab Bagh (October–March) or drop', detail: 'In the winter months the sun sets late enough for the garden across the river. In summer the Taj closes too late for it and the day ends at the gate.' },
        { time: '18:30', place: 'Drop at hotel or station', detail: 'The 8 hr / 80 km package covers Agra city plus the Fatehpur Sikri run.' },
      ],
    },
    faqs: [
      {
        question: 'The Taj Mahal is closed on Friday — what happens to my guided day?',
        answer: 'The Taj closes every Friday for congregational prayer at the mosque inside the complex and does not sell tickets at all. Agra Fort, Fatehpur Sikri, the Baby Taj and Mehtab Bagh are all open, so a Friday in Agra becomes the Fatehpur Sikri day and the Taj moves to Thursday or Saturday. If your dates are fixed and Friday is your only day in Agra, say so when you book and the guide will plan around it rather than around the Taj.',
      },
      {
        question: 'Is the ₹200 mausoleum ticket worth it?',
        answer: 'The main ₹50 or ₹1,100 ticket admits you to the complex, the gardens, the mosque and the platform. The extra ₹200 admits you inside the mausoleum itself, to the marble screen around the cenotaphs. It is a ten-minute shuffle in a queue, in near-darkness, and photography is not allowed. Most guides will tell you honestly that the building is better from the outside — but the inlay on the screen is the finest work in the complex, so if that is why you came, pay the ₹200.',
      },
      {
        question: 'Which Taj Mahal gate should I use?',
        answer: 'East Gate if you are staying in Tajganj or anywhere east of the complex, and it is the gate the first-batch sunrise queue forms at. West Gate is the busiest and has the longest security line. South Gate is a walk through the old Tajganj lanes and has no vehicle access. Your guide picks the gate from where you are staying and where the car can wait, and tells the driver which gate to collect you from — they are not the same thing.',
      },
      {
        question: 'Do I need a guide at the Taj Mahal, or is the audio guide enough?',
        answer: 'If all you want is the chronology, the audio guide covers it. What it cannot do is move you through the ticket tiers and the security queue in the right order, read the Quranic calligraphy on the gateway, point out where the marble was repaired and where it is original, or answer the question you actually came with. A licensed guide is admitted inside; the unlicensed men in the car park are not, which is the whole of the difference between them.',
      },
      {
        question: 'Can one guide take me from Agra to Jaipur or Delhi?',
        answer: 'An Agra guide holds a Northern Region licence, which also covers Delhi — so the same guide can do Agra and Delhi. Jaipur is in Rajasthan and needs a Rajasthan-licensed guide. On a Golden Triangle run we keep one car and one driver throughout and change guide at the state line, which is both the licensed way to do it and the better tour: each guide is working on their own monuments.',
      },
    ],
    links: [
      { href: '/agra', label: 'Agra cab service and city hub' },
      { href: '/sightseeing/agra', label: 'Agra sightseeing tours' },
      { href: '/agra-travel-guide', label: 'Agra travel guide' },
      { href: '/agra-in-1-day-itinerary', label: 'Agra in 1 day — itinerary' },
      { href: '/same-day-agra-tour-from-delhi', label: 'Same-day Agra tour from Delhi' },
      { href: '/local-taxi/agra', label: 'Agra local taxi by the hour' },
    ],
  },

  // =====================================================================
  jaipur: {
    key: 'jaipur',
    name: 'Jaipur',
    slug: 'jaipur-tour-guide',
    state: 'Rajasthan',
    region: 'rajasthan',
    licenceRegion: 'Rajasthan',
    lat: 26.9124,
    lng: 75.7873,
    hero: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg',
    heroAlt: 'Hawa Mahal’s latticed facade on Hawa Mahal Road, Jaipur',
    gallery: [
      { src: '/images/sightseeing/Jaipur/amber_fort.jpg', alt: 'Amber Fort above Maota Lake' },
      { src: '/images/sightseeing/Jaipur/city_palace.jpg', alt: 'City Palace, Jaipur — the Pritam Niwas Chowk gates' },
      { src: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg', alt: 'Hawa Mahal — the 953-window screen' },
      { src: '/images/sightseeing/Jaipur/jantar_mantar.jpg', alt: 'Jantar Mantar astronomical instruments' },
      { src: '/images/sightseeing/Jaipur/Nahargarh_Fort.jpg', alt: 'Nahargarh Fort over the walled city at sunset' },
      { src: '/images/sightseeing/Jaipur/Johari_bazar.jpg', alt: 'Johari Bazaar, Jaipur' },
    ],
    guidingNote:
      'Jaipur is the city on this list where a guide is most often the difference between shopping and being shopped. It is the world’s largest centre for cut and polished gemstones, the commission chain around a tourist is long and well practised, and a licensed guide who is paid a fixed fee by you has no stake in where you buy. Ask your guide directly whether they take commission; a licensed one will give you a straight answer.',
    orientation:
      'The walled Pink City holds the City Palace, Jantar Mantar and Hawa Mahal within a few hundred metres of each other. Amber Fort is eleven kilometres north, about half an hour. Jaigarh sits two kilometres above Amber; Nahargarh is six kilometres from the centre on the other side of the ridge.',
    monuments: [
      {
        name: 'Amber Fort',
        entry: { indian: '₹100 (₹200 with audio guide)', foreign: '₹500 (₹550 with audio guide)', children: 'Free (below 15)' },
        open: '8:00 AM', close: '5:30 PM, last entry 5:00 PM', closedOn: null,
        extra: 'Sound-and-light show from about 7:00 PM, seasonal',
        timeNeeded: '2.5–3 hours',
        lat: 26.9855, lng: 75.8513, unesco: true,
        guide: '/blog/amber-fort-jaipur-complete-guide-2026',
      },
      {
        name: 'City Palace',
        entry: { indian: '₹75, plus ₹190 for Chandra Mahal', foreign: '₹300, plus ₹700 for Chandra Mahal', children: '₹50 (below 7)', camera: '₹50' },
        open: '9:30 AM', close: '5:00 PM, last entry 4:30 PM', closedOn: 'Holi',
        timeNeeded: '2–3 hours',
        lat: 26.9255, lng: 75.8237,
        guide: '/blog/city-palace-jaipur-complete-guide-2026',
      },
      {
        name: 'Hawa Mahal',
        entry: { indian: '₹100', foreign: '₹600', children: 'Free (below 15)' },
        open: '9:00 AM', close: '5:00 PM', closedOn: null,
        timeNeeded: '1 hour',
        lat: 26.9239, lng: 75.8267,
        guide: '/blog/hawa-mahal-jaipur-complete-guide-2026',
      },
      {
        name: 'Nahargarh Fort',
        entry: { indian: '₹100', foreign: '₹600', camera: '₹30 (video ₹70)' },
        open: '10:00 AM', close: '5:30 PM, to 9:00 PM in peak season', closedOn: null,
        timeNeeded: '1.5–2 hours',
        lat: 26.9376, lng: 75.8155,
        guide: '/blog/nahargarh-fort-jaipur-complete-guide-2026',
      },
      {
        name: 'Jaigarh Fort',
        entry: { indian: '₹35', foreign: '₹85', camera: '₹50 (video ₹200)' },
        open: '9:00 AM', close: '4:30 PM', closedOn: null,
        extra: 'Two kilometres above Amber, reached by road or the old connecting tunnel',
        timeNeeded: '1.5–2 hours',
        lat: 26.9855, lng: 75.8513,
        guide: '/blog/jaigarh-fort-jaipur-complete-guide-2026',
      },
      {
        name: 'Jantar Mantar',
        open: '9:00 AM', close: '4:30 PM', closedOn: null,
        extra: 'The eighteenth-century observatory next to the City Palace; a UNESCO site in its own right',
        timeNeeded: '1 hour',
        lat: 26.9247, lng: 75.8244, unesco: true,
      },
    ],
    halfDay: {
      title: 'Amber Fort in the morning',
      note: 'Amber opens at 08:00 and is a different place at 08:15 than at 11:00. This half day exists to use that.',
      stops: [
        { time: '07:30', place: 'Hotel pickup', detail: 'Half an hour up the Amber road, which is clear at this hour and a car park by ten.' },
        { time: '08:00', place: 'Amber Fort, at opening', detail: 'Two hours. The Jaleb Chowk, the Ganesh Pol, the Sheesh Mahal with its mirror vault, and the Sukh Niwas with the water channel that cooled it. Up by jeep, down on foot through the Jaleb Chowk if the group is willing.' },
        { time: '10:15', place: 'Panna Meena ka Kund and the Amber lanes', detail: 'The stepwell below the fort, and the old town most itineraries drive straight past.' },
        { time: '11:00', place: 'Jal Mahal and the drive back', detail: 'A photo stop at the lake palace — you cannot go in, and the guide will tell you so rather than let you expect otherwise.' },
        { time: '11:45', place: 'Drop', detail: 'Back at the hotel by noon, which leaves the walled city for the afternoon on your own if you want it.' },
      ],
    },
    fullDay: {
      title: 'Amber Fort and the walled city',
      note: 'The full Jaipur day: a Rajput hill fort in the morning, the planned city of 1727 in the afternoon.',
      stops: [
        { time: '07:30', place: 'Hotel pickup', detail: 'The early start is the whole trick in Jaipur — Amber at 08:00 and the City Palace after lunch, rather than both in the middle of the day.' },
        { time: '08:00', place: 'Amber Fort', detail: 'Two and a half hours at opening. Sheesh Mahal, Ganesh Pol, the Mughal garden in the lake, and the Kesar Kyari.' },
        { time: '10:45', place: 'Jaigarh Fort', detail: 'Two kilometres above Amber, and nearly empty. The Jaivana cannon — the largest wheeled cannon of its era — and the water system that supplied both forts.' },
        { time: '12:15', place: 'Lunch in the city', detail: 'Rajasthani thali, or a rooftop on Hawa Mahal Road with the facade in front of you. Paid separately.' },
        { time: '13:30', place: 'City Palace', detail: 'Two hours. The Mubarak Mahal, the armoury, the two silver urns in the Diwan-i-Khas, and Chandra Mahal if you took the ₹190 or ₹700 add-on.' },
        { time: '15:30', place: 'Jantar Mantar', detail: 'Next door, and an hour well spent — the instruments still work, and a guide who can read them turns a courtyard of sculptures into an observatory.' },
        { time: '16:30', place: 'Hawa Mahal and Johari Bazaar', detail: 'The facade from the street and from the rooftop cafe opposite, then the bazaar: Johari for gemstones, Bapu for textiles.' },
        { time: '18:00', place: 'Nahargarh Fort for sunset, or drop', detail: 'In peak season Nahargarh stays open to 21:00 and the view over the lit walled city is the best in Jaipur. Otherwise the day ends in the bazaar.' },
      ],
    },
    faqs: [
      {
        question: 'Does my Delhi or Agra guide cover Jaipur too?',
        answer: 'No. Rajasthan issues its own regional guide licences, so a Northern Region licence that covers Delhi, Agra and Uttar Pradesh does not cover Jaipur. On a Golden Triangle tour we change guide at the Rajasthan border and keep the same vehicle and driver for the whole trip — one car, three guides, each licensed where they are working.',
      },
      {
        question: 'Are elephant rides at Amber Fort still running?',
        answer: 'Elephant rides up to the Jaleb Chowk are regulated and run in the morning only, with a daily cap on trips per animal. They stop well before the fort closes. Most travellers take a jeep up instead, which is faster and runs all day. If the elephant ride is why you are going, be at the gate at 08:00 — and your guide will tell you honestly what the queue looks like before you commit to it.',
      },
      {
        question: 'Is the ₹190 Chandra Mahal ticket at the City Palace worth it?',
        answer: 'The ₹75 or ₹300 ticket covers the courtyards, the Mubarak Mahal, the armoury and the Diwan-i-Khas. Chandra Mahal is the part the royal family still occupies, and the extra ticket — ₹190 for an Indian visitor, ₹700 for a foreign one — buys a guided walk through four furnished floors of it. If you have already seen Amber and Jaigarh and want interiors rather than architecture, it is the best interior in Jaipur. If this is your only fort day, spend the time at Amber instead.',
      },
      {
        question: 'Will my guide take me to shops for commission?',
        answer: 'A licensed guide on a fixed day rate has no reason to. Ask the question directly when you meet — it is a fair question and a licensed guide will not be offended by it. If you do want to buy gemstones or textiles, say so and ask to be taken to a dealer who will show you the certification; Jaipur has plenty of honest ones and the problem is telling them apart, which is exactly what a guide is for.',
      },
      {
        question: 'How many forts is too many in one day?',
        answer: 'Three is the practical limit and two is usually the better day. Amber and Jaigarh work together because they are two kilometres apart and tell one story. Adding Nahargarh in the same morning means three hill climbs before lunch and a group that has stopped listening by the second one. Nahargarh is better at sunset, at the end of the day, with nothing after it.',
      },
    ],
    links: [
      { href: '/jaipur', label: 'Jaipur cab service and city hub' },
      { href: '/sightseeing/jaipur', label: 'Jaipur sightseeing tours' },
      { href: '/jaipur-travel-guide', label: 'Jaipur travel guide' },
      { href: '/jaipur-in-2-days-itinerary', label: 'Jaipur in 2 days — itinerary' },
      { href: '/local-taxi/jaipur', label: 'Jaipur local taxi by the hour' },
      { href: '/jaipur-shopping-guide', label: 'Jaipur shopping guide' },
    ],
  },

  // =====================================================================
  udaipur: {
    key: 'udaipur',
    name: 'Udaipur',
    slug: 'udaipur-tour-guide',
    state: 'Rajasthan',
    region: 'rajasthan',
    licenceRegion: 'Rajasthan',
    lat: 24.5854,
    lng: 73.7125,
    hero: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg',
    heroAlt: 'Lake Pichola and the City Palace waterfront, Udaipur',
    gallery: [
      { src: '/images/sightseeing/Udaipur/City_Palace.jpg', alt: 'City Palace Udaipur above Lake Pichola' },
      { src: '/images/sightseeing/Udaipur/Lake_Pichola.jpg', alt: 'Lake Pichola at dusk' },
      { src: '/images/sightseeing/Udaipur/Jag_Mandir.jpg', alt: 'Jag Mandir island palace' },
      { src: '/images/sightseeing/Udaipur/Jagdish_Temple.jpg', alt: 'Jagdish Temple, Udaipur' },
      { src: '/images/sightseeing/Udaipur/Fateh_Sagar_Lake.jpg', alt: 'Fateh Sagar Lake and the Aravalli hills' },
    ],
    guidingNote:
      'Udaipur is the Rajput city that never submitted to the Mughals, and that is the whole of its character: the Sisodia rulers of Mewar refused the marriage alliances that Amber and Jodhpur accepted, lost their capital at Chittorgarh three times for it, and built this city in the hills afterwards. A guide who tells you that first makes sense of everything you then look at. One who starts with the lake and the hotel from the Bond film does not.',
    orientation:
      'The old city wraps around the eastern shore of Lake Pichola, with the City Palace on the water and Jagdish Temple a few hundred metres up the hill. Fateh Sagar is two kilometres north. Jag Mandir and the Lake Palace are islands, reached only by boat from the palace jetty.',
    monuments: [
      {
        name: 'City Palace Udaipur',
        open: '9:30 AM', close: '5:30 PM', closedOn: null,
        extra: 'The largest palace complex in Rajasthan, still partly occupied by the Mewar family. Allow the museum and the Zenana Mahal.',
        timeNeeded: '2.5–3 hours',
        lat: 24.5760, lng: 73.6833,
      },
      {
        name: 'Lake Pichola and Jag Mandir',
        entry: { indian: 'Boat ride ₹400–800', foreign: 'Boat ride ₹400–800' },
        open: 'Boats 10:00 AM', close: 'Boats 5:00 PM', closedOn: null,
        extra: 'The Lake Palace itself admits hotel guests only — the boat circles it and lands at Jag Mandir',
        timeNeeded: '1–2 hours',
        lat: 24.5753, lng: 73.6803,
        guide: '/blog/lake-palace-udaipur-complete-guide-2026',
      },
      {
        name: 'Jagdish Temple',
        open: '5:00 AM', close: '2:00 PM, reopening 4:00 PM to 10:00 PM', closedOn: null,
        extra: 'A working 1651 Vishnu temple a few minutes’ walk above the palace gate',
        timeNeeded: '30–45 minutes',
        lat: 24.5796, lng: 73.6836,
      },
      {
        name: 'Saheliyon ki Bari',
        open: '9:00 AM', close: '7:00 PM', closedOn: null,
        extra: 'The garden of the maids of honour, with its fountains fed entirely by gravity from Fateh Sagar',
        timeNeeded: '45 minutes',
        lat: 24.6005, lng: 73.6868,
      },
    ],
    halfDay: {
      title: 'City Palace and a Pichola sunset',
      note: 'Udaipur’s half day is best taken in the afternoon, which is the opposite of everywhere else on this list — the boats run until five and the light on the water is the point.',
      stops: [
        { time: '13:30', place: 'Hotel pickup', detail: 'Most of the old-city hotels are a five-minute walk from the palace gate; the car matters more for Fateh Sagar and Saheliyon ki Bari.' },
        { time: '14:00', place: 'City Palace', detail: 'Two hours and change. The Mor Chowk peacock mosaics, the Zenana Mahal, the Krishna Vilas miniatures, and the Amar Vilas terrace at the top with the whole lake below it.' },
        { time: '16:15', place: 'Jagdish Temple', detail: 'Five minutes up the hill, and still a working temple rather than a monument — which your guide will brief you on before you go in.' },
        { time: '16:45', place: 'Boat on Lake Pichola', detail: 'The last boats leave around five. Past the Lake Palace, landing at Jag Mandir, and back as the light goes.' },
        { time: '18:00', place: 'Drop', detail: 'The 4 hr / 40 km package covers the afternoon as laid out.' },
      ],
    },
    fullDay: {
      title: 'Mewar in a day — palace, lakes and gardens',
      stops: [
        { time: '09:00', place: 'Hotel pickup', detail: 'A later start than the fort cities. Udaipur’s monuments open at 09:30 and nothing is improved by being early.' },
        { time: '09:30', place: 'City Palace', detail: 'Three hours at opening, before the day-trip coaches arrive from Jaipur and Jodhpur.' },
        { time: '12:30', place: 'Jagdish Temple and the old-city lanes', detail: 'The temple, then the lanes behind it — miniature-painting studios, the Bada Bazaar, and the ghats where the city still washes.' },
        { time: '13:30', place: 'Lunch on a rooftop over the lake', detail: 'Paid separately. Almost every rooftop in the old city has the same view; your guide knows which ones also have the food.' },
        { time: '15:00', place: 'Saheliyon ki Bari', detail: 'The gravity-fed fountain garden — a short visit, and a good one in the heat of the afternoon.' },
        { time: '16:00', place: 'Fateh Sagar and the Monsoon Palace road', detail: 'The lake drive, and up to the Sajjangarh ridge if the group wants the long view back over the city.' },
        { time: '17:00', place: 'Boat on Lake Pichola', detail: 'Jag Mandir and back at sunset, which is when this city earns its reputation.' },
        { time: '18:30', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers the day as laid out.' },
      ],
    },
    faqs: [
      {
        question: 'Can I go inside the Lake Palace?',
        answer: 'No — the Taj Lake Palace is a working hotel and admits its own guests only. The boat from the City Palace jetty circles it and lands at Jag Mandir, which is the island palace you can walk around. Any guide who implies you will be going in is managing your expectations badly; the boat ride is worth it on its own terms, at ₹400 to ₹800 depending on the hour.',
      },
      {
        question: 'How long do I need in Udaipur?',
        answer: 'Two days to see it, one to see the City Palace and the lake. The palace alone takes three hours properly, and it is the single best palace interior in Rajasthan. A one-day stop that also tries to fit Chittorgarh or Kumbhalgarh in is two long drives and not much looking.',
      },
      {
        question: 'Is a guide needed inside the City Palace museum?',
        answer: 'The museum has labelling, so you will not be lost. What you will miss is the Mewar argument the whole building is making — which rooms the family still uses, why the Mughal elements appear where they do in a dynasty that refused Mughal alliance, and what the Chittorgarh paintings in the Krishna Vilas are telling you. That is a guide’s work, not a label’s.',
      },
      {
        question: 'Do you have Rajasthan-licensed guides in Udaipur?',
        answer: 'Yes. Udaipur is in Rajasthan, so the licence is the state regional one, the same basis as Jaipur and Jodhpur. For the foreign languages — German, Spanish, Italian, Japanese, Mandarin, Russian, Portuguese — book 48 to 72 hours ahead here rather than the 24 you can usually get away with in Jaipur: the bench is smaller in Udaipur.',
      },
    ],
    links: [
      { href: '/udaipur', label: 'Udaipur cab service and city hub' },
      { href: '/sightseeing/udaipur', label: 'Udaipur sightseeing tours' },
      { href: '/udaipur-travel-guide', label: 'Udaipur travel guide' },
      { href: '/udaipur-in-2-days-itinerary', label: 'Udaipur in 2 days — itinerary' },
      { href: '/local-taxi/udaipur', label: 'Udaipur local taxi by the hour' },
    ],
  },

  // =====================================================================
  varanasi: {
    key: 'varanasi',
    name: 'Varanasi',
    slug: 'varanasi-tour-guide',
    state: 'Uttar Pradesh',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 25.3176,
    lng: 82.9739,
    hero: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg',
    heroAlt: 'The ghats of Varanasi from the Ganges at first light',
    gallery: [
      { src: '/images/sightseeing/Varanasi/Boat_Ride_Ganges.jpg', alt: 'A rowing boat on the Ganges at sunrise, Varanasi' },
      { src: '/images/sightseeing/Varanasi/Dashashwamedh_Ghat_Aarti.jpg', alt: 'Ganga aarti at Dashashwamedh Ghat' },
      { src: '/images/sightseeing/Varanasi/Kashi_Vishwanath_Temple.jpg', alt: 'Kashi Vishwanath temple corridor' },
      { src: '/images/sightseeing/Varanasi/Assi_Ghat.jpg', alt: 'Assi Ghat in the morning' },
      { src: '/images/sightseeing/Varanasi/Sarnath.jpg', alt: 'The Dhamek Stupa at Sarnath' },
    ],
    guidingNote:
      'Varanasi is the city on this list where a guide is least about monuments and most about conduct. Two of the ghats are working cremation grounds, the temple has a security regime, and the lanes of the old city are genuinely unnavigable on a first visit. What a good guide here mostly does is tell you where to put your camera away, when to stand still, and what you are actually looking at — which is not a sight but a city doing what it has done continuously for three thousand years.',
    orientation:
      'The ghats run for about seven kilometres along the western bank, from Assi in the south to Raj Ghat in the north. Dashashwamedh, where the evening aarti is performed, is roughly in the middle, with Kashi Vishwanath temple a few hundred metres behind it through the lanes. Sarnath is ten kilometres north-east.',
    monuments: [
      {
        name: 'Kashi Vishwanath Temple',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '3:00 AM', close: '11:00 PM', closedOn: null,
        extra: 'Strict security. Phones, cameras and bags are not admitted — leave them in the car. Several aartis through the day, each with its own timing.',
        timeNeeded: '1–1.5 hours including the queue',
        lat: 25.3109, lng: 83.0107,
      },
      {
        name: 'The ghats and the Ganga aarti',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Aarti 6:30 PM', close: 'Aarti ends about 7:30 PM', closedOn: null,
        extra: 'Performed nightly at Dashashwamedh Ghat. Best seen from a boat on the water rather than from the steps.',
        timeNeeded: '1.5 hours',
        lat: 25.3109, lng: 83.0105,
      },
      {
        name: 'Sunrise boat ride on the Ganges',
        open: 'Boats 5:00 AM', close: '8:00 AM; evening boats 5:00 PM to 7:00 PM', closedOn: null,
        extra: 'The only way to see the ghats as a single sequence. Rowed, not motorised, if you want to hear anything.',
        timeNeeded: '1.5–2 hours',
        lat: 25.3176, lng: 82.9739,
      },
      {
        name: 'Sarnath',
        entry: { indian: '₹20', foreign: '₹200' },
        open: '9:00 AM', close: '5:00 PM', closedOn: null,
        extra: 'Where the Buddha preached his first sermon. The Dhamek Stupa, the excavated monastery, and the museum with the Ashokan lion capital.',
        timeNeeded: '2–2.5 hours',
        lat: 25.3811, lng: 83.0247,
      },
    ],
    halfDay: {
      title: 'Sunrise on the river and the old city on foot',
      note: 'Varanasi’s half day starts in the dark. There is no version of this that begins at nine.',
      stops: [
        { time: '04:45', place: 'Hotel pickup', detail: 'The car can only reach the top of the ghat; the last few hundred metres are on foot, and your guide walks them with you.' },
        { time: '05:15', place: 'Boat from Assi or Dashashwamedh', detail: 'An hour and a half rowing north along the ghats as the light comes up and the city comes down to the water — bathers, washermen, wrestlers, and the two burning ghats, which your guide will tell you how to pass.' },
        { time: '07:00', place: 'The lanes behind the ghats', detail: 'On foot. Vishwanath Gali, the brass and silk shops, the small shrines in the walls. Unnavigable alone and the best hour of the morning with someone who knows it.' },
        { time: '08:00', place: 'Kashi Vishwanath', detail: 'Phones and bags stay in the car. The queue and the security are the slow part; the aarti timings decide when it is worth going in.' },
        { time: '09:15', place: 'Drop', detail: 'Back at the hotel for breakfast, which is the right end to this morning.' },
      ],
    },
    fullDay: {
      title: 'Sunrise boat, the old city, Sarnath and the evening aarti',
      note: 'A split day with a long break in the middle, because this is the one city where the middle of the day has nothing to offer and the two ends have everything.',
      stops: [
        { time: '04:45', place: 'Hotel pickup', detail: 'Early start. The guide meets you at the lobby and walks you down to the water.' },
        { time: '05:15', place: 'Sunrise boat ride', detail: 'Ninety minutes on the river along the full sweep of the ghats.' },
        { time: '07:00', place: 'Old-city lanes and Kashi Vishwanath', detail: 'Two hours on foot, ending at the temple.' },
        { time: '09:30', place: 'Back to the hotel', detail: 'Breakfast and a break. The driver and guide return in the afternoon; nobody benefits from being out between ten and three here.' },
        { time: '15:00', place: 'Sarnath', detail: 'Ten kilometres out. The Dhamek Stupa on the spot of the first sermon, the monastery excavations, and the museum — the Ashokan lion capital in it is the original of the Indian state emblem.' },
        { time: '17:30', place: 'Back to the ghats', detail: 'Through the evening traffic, which is the slow leg of the day.' },
        { time: '18:15', place: 'Ganga aarti from a boat', detail: 'The nightly ceremony at Dashashwamedh, watched from the water rather than the crush on the steps. Ends about 19:30.' },
        { time: '20:00', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers the split day as laid out, including the Sarnath run.' },
      ],
    },
    faqs: [
      {
        question: 'Can I photograph the cremation ghats?',
        answer: 'No. Manikarnika and Harishchandra are working cremation grounds and photographing them is both prohibited and, more to the point, an intrusion on a family burying someone that morning. Your guide will tell you where the boundary is before you reach it, and will also tell you to ignore anyone who offers to take you closer for a donation — that approach is a known scam and the money does not reach the families it claims to.',
      },
      {
        question: 'Is the sunrise boat ride better than the evening one?',
        answer: 'They are different things. The sunrise ride shows you the ghats being used — bathing, washing, exercise, prayer — with the light behind the city. The evening ride exists to watch the aarti from the water. If you only do one, take the sunrise. If you have a full day, do both: they are the two ends of the day this city is built around.',
      },
      {
        question: 'What should I know before entering Kashi Vishwanath?',
        answer: 'Phones, cameras and bags are not admitted and there is no cloakroom you would want to trust, so leave them in the car. Security is thorough and the queue can be long. Shoes come off well before the entrance. There are several aartis through the day at fixed times, and whether you go in at all depends on which one you want to be there for — ask your guide to pick the hour rather than turning up and queueing twice.',
      },
      {
        question: 'Do I need a guide for Varanasi, or just a boatman?',
        answer: 'A boatman rows. The lanes behind the ghats are where most of the old city is, they are not navigable on a first visit, and the conduct questions — where to photograph, how to pass a cremation, what to do with your shoes, which of the men approaching you is a priest and which is not — are exactly what a licensed guide answers. Varanasi is the city on this list where travellers most often tell us afterwards that the guide was the thing that made it work.',
      },
      {
        question: 'Is Sarnath worth the trip?',
        answer: 'If you have any interest in Buddhism, yes — it is where the Buddha gave his first sermon, and the Dhamek Stupa stands on the spot. Entry is ₹20 for an Indian visitor and ₹200 for a foreign one, and the museum next door holds the Ashokan lion capital that India took as its state emblem. For Japanese, Mandarin and Thai-speaking travellers this is often the reason for the whole trip rather than an add-on, and the day is built around it accordingly.',
      },
    ],
    links: [
      { href: '/varanasi', label: 'Varanasi cab service and city hub' },
      { href: '/sightseeing/varanasi', label: 'Varanasi sightseeing tours' },
      { href: '/varanasi-travel-guide', label: 'Varanasi travel guide' },
      { href: '/varanasi-in-2-days-itinerary', label: 'Varanasi in 2 days — itinerary' },
      { href: '/local-taxi/varanasi', label: 'Varanasi local taxi by the hour' },
    ],
  },

  // =====================================================================
  amritsar: {
    key: 'amritsar',
    name: 'Amritsar',
    slug: 'amritsar-tour-guide',
    state: 'Punjab',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 31.634,
    lng: 74.8723,
    hero: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg',
    heroAlt: 'The Harmandir Sahib on the sarovar at Amritsar',
    gallery: [
      { src: '/images/sightseeing/Amritsar/Golden_Temple.jpg', alt: 'The Golden Temple reflected in the sarovar' },
      { src: '/images/sightseeing/Amritsar/Jallianwala_Bagh.jpg', alt: 'Jallianwala Bagh memorial garden' },
      { src: '/images/sightseeing/Amritsar/Partition_Museum.jpg', alt: 'The Partition Museum in the Town Hall, Amritsar' },
      { src: '/images/sightseeing/Amritsar/Wagah_Border.jpg', alt: 'The retreat ceremony at the Wagah border' },
    ],
    guidingNote:
      'Amritsar is three things within eight hundred metres of each other: the central shrine of the Sikh faith, the garden where a British general had unarmed people shot in 1919, and the museum of the 1947 Partition that cut the province in half. A guide here is doing history that is still within living memory, in a city where many families have a direct stake in it. The tone matters as much as the facts, which is not true of a Mughal tomb.',
    orientation:
      'The Golden Temple, Jallianwala Bagh and the Partition Museum are all inside the walled old city, within a few minutes’ walk of one another. The Wagah border is twenty-eight kilometres west, and the retreat ceremony there is a late-afternoon event that dictates the shape of any day that includes it.',
    monuments: [
      {
        name: 'Golden Temple (Harmandir Sahib)',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '24 hours', close: '24 hours', closedOn: null,
        extra: 'Heads must be covered and shoes left at the free deposit. The langar serves free meals around the clock. Photography is permitted on the parikrama but not inside the sanctum.',
        timeNeeded: '3–4 hours',
        lat: 31.62, lng: 74.8765,
        guide: '/blog/golden-temple-amritsar-complete-guide-2026',
      },
      {
        name: 'Jallianwala Bagh',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '6:30 AM', close: '7:30 PM', closedOn: null,
        extra: 'A two-minute walk from the temple’s main entrance. The bullet marks and the well are preserved.',
        timeNeeded: '45 minutes',
        lat: 31.6203, lng: 74.8800,
      },
      {
        name: 'Partition Museum',
        open: '10:00 AM', close: '6:00 PM', closedOn: 'Monday',
        extra: 'In the old Town Hall. Oral histories, objects carried across the border, and the newspaper record of 1947.',
        timeNeeded: '1.5–2 hours',
        lat: 31.6256, lng: 74.8767,
      },
      {
        name: 'Wagah border retreat ceremony',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Gates about 4:00 PM', close: 'Ceremony at sunset', closedOn: null,
        extra: '28 km west. Arrive early for a seat; no bags are allowed and the car parks well back from the gate.',
        timeNeeded: '3.5–4 hours including the drive',
        lat: 31.6047, lng: 74.5733,
      },
    ],
    halfDay: {
      title: 'The Golden Temple and Jallianwala Bagh',
      note: 'Best taken at dawn, when the Guru Granth Sahib is carried into the sanctum and the parikrama is nearly empty.',
      stops: [
        { time: '05:30', place: 'Hotel pickup', detail: 'The old-city hotels are minutes away. Your guide briefs you on head covering, shoes and the sanctum rules before you go in, not after.' },
        { time: '06:00', place: 'Golden Temple at dawn', detail: 'Two hours. The palki procession, the parikrama, the Akal Takht, the causeway to the sanctum, and the langar — which you are welcome to eat in, and should.' },
        { time: '08:15', place: 'Jallianwala Bagh', detail: 'Two minutes’ walk. The narrow entrance lane, the bullet marks, the well. Forty-five minutes, and a guide who gets the tone right is the difference between a memorial and a photo stop.' },
        { time: '09:15', place: 'Drop', detail: 'The 4 hr / 40 km package covers the morning.' },
      ],
    },
    fullDay: {
      title: 'Golden Temple, Partition Museum and the Wagah retreat',
      note: 'The Wagah ceremony is at sunset and fills up long before, so the day is built backwards from it.',
      stops: [
        { time: '05:30', place: 'Hotel pickup', detail: 'Dawn at the temple is the best hour of the day and the reason for the early start.' },
        { time: '06:00', place: 'Golden Temple', detail: 'Two and a half hours, including the langar and the Central Sikh Museum on the upper floor of the clock-tower entrance.' },
        { time: '08:45', place: 'Jallianwala Bagh', detail: 'Forty-five minutes on foot from the temple.' },
        { time: '09:45', place: 'Breakfast in the old city', detail: 'Kulcha on Lawrence Road, or a dhaba near the temple. Paid separately.' },
        { time: '11:00', place: 'Partition Museum', detail: 'Two hours. The oral-history recordings are the part people remember; closed on Monday, so a Monday day swaps in the Gobindgarh Fort instead.' },
        { time: '13:30', place: 'Lunch and a break at the hotel', detail: 'The afternoon is dead time here and the Wagah drive is better taken rested.' },
        { time: '15:30', place: 'Drive to Wagah', detail: 'Twenty-eight kilometres, about forty-five minutes. No bags past the checkpoint; the car parks well back and the last stretch is on foot.' },
        { time: '16:30', place: 'Retreat ceremony', detail: 'Early arrival is the whole of getting a seat. The ceremony itself runs to sunset.' },
        { time: '19:00', place: 'Back to Amritsar', detail: 'The 8 hr / 80 km package covers the city; the Wagah run adds distance beyond the 80 km, charged at the published per-km rate.' },
      ],
    },
    faqs: [
      {
        question: 'What are the rules for visiting the Golden Temple?',
        answer: 'Heads must be covered — scarves are handed out free at the entrance if you do not have one — and shoes and socks are left at the free deposit before you walk through the water channel. Photography is fine on the parikrama around the sarovar and not permitted inside the sanctum. There is no dress code beyond modesty and no entry fee at any hour. Your guide covers all of this before you reach the gate, which is the point of having one.',
      },
      {
        question: 'When is the langar served, and can I eat there?',
        answer: 'The langar runs around the clock and serves everyone who sits down, without charge and without distinction — that is the institution, not a tourist facility. You sit in rows on the floor, you are served, and you are welcome to help in the kitchen afterwards if you want to see the scale of it. Your guide will take you in and show you where to leave your plate; eating there is the single best thing most visitors do in Amritsar.',
      },
      {
        question: 'Do I need a guide at the Golden Temple when entry is free?',
        answer: 'Entry is free, and the complex offers no commentary of its own. What a guide gives you is the structure — why the Harmandir Sahib sits below the level of the parikrama rather than above it, what the Akal Takht is for and why it faces the shrine, what is happening during the palki procession at dawn and dusk, what the Central Sikh Museum’s portraits are recording. Without that it is a very beautiful building and an hour; with it, it is the three hours it deserves.',
      },
      {
        question: 'How does the Wagah border ceremony fit into a guided day?',
        answer: 'It dictates the day. The gates open around four in the afternoon, the ceremony runs to sunset, and the seating fills well before the start, so arriving late means standing at the back of a crowd of several thousand. Twenty-eight kilometres each way puts it outside the 80 km of the full-day package, so the extra distance is charged at the published per-km rate — your guide and driver will tell you the figure before you set off, not after.',
      },
      {
        question: 'Is a Punjabi or Hindi guide better than an English one here?',
        answer: 'For the Sikh scripture and the Partition oral histories, a guide working in Hindi or Punjabi can quote the sources directly and gloss them, which no translation quite reproduces. For a foreign visitor, an English, French, German, Spanish or Russian guide is doing the harder job well: the vocabulary of Sikhism has no settled equivalents in those languages and a careless rendering turns a gurdwara into a temple and a Guru into a saint. Both are available here; the choice depends on the group.',
      },
    ],
    links: [
      { href: '/amritsar', label: 'Amritsar cab service and city hub' },
      { href: '/sightseeing/amritsar', label: 'Amritsar sightseeing tours' },
      { href: '/amritsar-travel-guide', label: 'Amritsar travel guide' },
      { href: '/amritsar-in-2-days-itinerary', label: 'Amritsar in 2 days — itinerary' },
      { href: '/amritsar-airport-to-city-taxi', label: 'Amritsar airport taxi' },
      { href: '/local-taxi/amritsar', label: 'Amritsar local taxi by the hour' },
    ],
  },

  // =====================================================================
  jodhpur: {
    key: 'jodhpur',
    name: 'Jodhpur',
    slug: 'jodhpur-tour-guide',
    state: 'Rajasthan',
    region: 'rajasthan',
    licenceRegion: 'Rajasthan',
    lat: 26.2389,
    lng: 73.0243,
    hero: '/images/sightseeing/Jodhpur/Jodhpur_Hero_section.jpg',
    heroAlt: 'Mehrangarh Fort above the blue houses of old Jodhpur',
    gallery: [
      { src: '/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg', alt: 'Mehrangarh Fort walls rising from the rock' },
      { src: '/images/sightseeing/Jodhpur/Blue City_Iconic blue-painted houses in jodhpur.jpg', alt: 'The blue-painted houses of the old city, Jodhpur' },
      { src: '/images/sightseeing/Jodhpur/Jaswant Thada.jpg', alt: 'Jaswant Thada, the white marble cenotaph' },
      { src: '/images/sightseeing/Jodhpur/Umaid Bhawan Palace.jpg', alt: 'Umaid Bhawan Palace, Jodhpur' },
      { src: '/images/sightseeing/Jodhpur/Clock Tower _Bustling Sardar Market in Jodhpur.jpg', alt: 'The clock tower and Sardar Market, Jodhpur' },
    ],
    guidingNote:
      'Mehrangarh is the best-presented fort in Rajasthan and the only one where the museum is genuinely good, which changes what a guide is for: here the labels are reliable and the audio guide is well made, so the guide’s job moves outward — to the blue city below the walls, to Sardar Market, to why the houses are that colour, and to the Rathore history that the fort tells from the inside and the town tells from the outside.',
    orientation:
      'Mehrangarh sits on a rock a hundred and twenty metres above the old city, which spreads out below it in blue. Jaswant Thada is a few hundred metres along the same ridge. The clock tower and Sardar Market are in the middle of the old town; Umaid Bhawan is three kilometres south-east.',
    monuments: [
      {
        name: 'Mehrangarh Fort',
        entry: { indian: '₹100', foreign: '₹600', children: 'Free (below 5)', camera: 'Included in the ticket' },
        open: '9:00 AM', close: '5:00 PM, last entry 4:30 PM', closedOn: null,
        extra: 'Audio guide ₹250 in Hindi or English, ₹400 in other languages. The museum galleries are the best in Rajasthan.',
        timeNeeded: '2.5–3 hours',
        lat: 26.2989, lng: 73.0187,
        guide: '/blog/mehrangarh-fort-jodhpur-complete-guide-2026',
      },
      {
        name: 'Jaswant Thada',
        open: '9:00 AM', close: '5:00 PM', closedOn: null,
        extra: 'The white marble cenotaph of Jaswant Singh II, a few hundred metres from the fort gate along the ridge',
        timeNeeded: '30–45 minutes',
        lat: 26.3038, lng: 73.0255,
      },
      {
        name: 'The blue city and Sardar Market',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Market from about 10:00 AM', close: 'Late evening', closedOn: null,
        extra: 'The clock tower, the spice and textile stalls, and the lanes of indigo-washed houses below the fort',
        timeNeeded: '1.5–2 hours',
        lat: 26.2924, lng: 73.0251,
      },
      {
        name: 'Umaid Bhawan Palace museum',
        open: '9:00 AM', close: '5:00 PM', closedOn: null,
        extra: 'Part palace, part museum, part hotel. The museum wing is open to visitors; the rest is not.',
        timeNeeded: '1 hour',
        lat: 26.2831, lng: 73.0472,
      },
    ],
    halfDay: {
      title: 'Mehrangarh and Jaswant Thada',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'The old-city hotels are a steep ten minutes below the fort gate; the car takes the ramp road.' },
        { time: '09:00', place: 'Mehrangarh Fort, at opening', detail: 'Two and a half hours. The seven gates and the cannonball scars on them, the Phool Mahal and Moti Mahal, the palanquin and armoury galleries, and the ramparts with the blue city laid out below.' },
        { time: '11:45', place: 'Jaswant Thada', detail: 'Along the ridge. Marble thin enough to glow when the sun is behind it, and quiet after the fort.' },
        { time: '12:30', place: 'Drop', detail: 'The 4 hr / 40 km package covers the morning.' },
      ],
    },
    fullDay: {
      title: 'The fort, the blue city and the bazaar',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'Mehrangarh opens at 09:00 and is best in the first two hours.' },
        { time: '09:00', place: 'Mehrangarh Fort', detail: 'Three hours with the museum galleries, which here are worth the time rather than a detour.' },
        { time: '12:00', place: 'Jaswant Thada', detail: 'Forty-five minutes along the ridge.' },
        { time: '13:00', place: 'Lunch in the old city', detail: 'A rooftop under the fort wall, or mirchi bada and pyaaz kachori at the clock tower. Paid separately.' },
        { time: '14:30', place: 'The blue city on foot', detail: 'Down into the Brahmpuri lanes with the guide — why the houses are indigo, who painted them and when, and the stepwell at Toorji ka Jhalra that the town has just finished restoring.' },
        { time: '16:00', place: 'Sardar Market and the clock tower', detail: 'Spices, textiles, and the bangle lanes. A guide is useful here for the same reason as in Jaipur: the commission chain is long and you are the end of it.' },
        { time: '17:30', place: 'Umaid Bhawan museum, or the fort ramparts at sunset', detail: 'The palace museum if the group wants the twentieth-century end of the story; the ramparts if they want the view.' },
        { time: '18:30', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers the day as laid out.' },
      ],
    },
    faqs: [
      {
        question: 'Is the Mehrangarh audio guide good enough without a guide?',
        answer: 'It is the best audio guide in Rajasthan — ₹250 in Hindi or English and ₹400 in other languages, and genuinely well made. If your interest is the fort alone, it will serve. What it cannot do is take you down into the blue city afterwards, explain the indigo, get you through Sardar Market without being steered into three shops, or answer a question. Several travellers book a guide for the half day below the fort and take the audio guide inside it, which is a sensible combination and we will quote it that way if you ask.',
      },
      {
        question: 'Why are the houses in Jodhpur blue?',
        answer: 'The short answer is that nobody is entirely certain, and a guide who gives you one confident reason is choosing between several. The explanations in circulation are Brahmin caste marking, a copper-sulphate wash used against termites and insects, and simple heat reflection — and they are not mutually exclusive, since the practice has been reinterpreted over a long period. What is observable is that the blue concentrates in the Brahmpuri and Navchokiya lanes under the fort rather than across the whole city, which is the part a guide can actually walk you through.',
      },
      {
        question: 'How long do I need in Jodhpur?',
        answer: 'One full day covers the fort, Jaswant Thada and the old city properly. Half a day covers the fort and nothing else, which is a reasonable choice if you are passing through between Udaipur and Jaisalmer. Two days lets you add Mandore, Osian or the Bishnoi villages, and those are a different kind of day — rural Rajasthan rather than Rathore court history.',
      },
      {
        question: 'Can I get a foreign-language guide in Jodhpur?',
        answer: 'Yes, with notice. Jodhpur is a Rajasthan-licensed city like Jaipur and Udaipur, and the European languages — German, Spanish, French, Italian, Russian, Portuguese — can be arranged on 48 to 72 hours. Japanese and Mandarin need 72 hours here. If your dates are fixed and the language matters, book before you fly rather than on arrival: this is a smaller guide market than Jaipur.',
      },
    ],
    links: [
      { href: '/jodhpur', label: 'Jodhpur cab service and city hub' },
      { href: '/sightseeing/jodhpur', label: 'Jodhpur sightseeing tours' },
      { href: '/jodhpur-travel-guide', label: 'Jodhpur travel guide' },
      { href: '/jodhpur-in-2-days-itinerary', label: 'Jodhpur in 2 days — itinerary' },
      { href: '/local-taxi/jodhpur', label: 'Jodhpur local taxi by the hour' },
    ],
  },

  // =====================================================================
  rishikesh: {
    key: 'rishikesh',
    name: 'Rishikesh',
    slug: 'rishikesh-tour-guide',
    state: 'Uttarakhand',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 30.0869,
    lng: 78.2676,
    hero: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
    heroAlt: 'Lakshman Jhula and the Ganges at Rishikesh',
    gallery: [
      { src: '/images/sightseeing/Rishikesh/Laxman_Jhula.jpg', alt: 'Lakshman Jhula suspension bridge over the Ganges' },
      { src: '/images/sightseeing/Rishikesh/Ram_Jhula.jpg', alt: 'Ram Jhula and the Swarg Ashram bank' },
      { src: '/images/sightseeing/Rishikesh/Triveni_Ghat.jpg', alt: 'Evening aarti at Triveni Ghat, Rishikesh' },
      { src: '/images/sightseeing/Rishikesh/Beatles_Ashram.jpg', alt: 'The painted domes of the Beatles Ashram, Chaurasi Kutia' },
      { src: '/images/sightseeing/Rishikesh/River_Rafting.jpg', alt: 'Rafting on the Ganges above Rishikesh' },
    ],
    guidingNote:
      'Rishikesh has almost no ticketed monuments, which makes it the odd one out on this list and changes what a guide does entirely. There is nothing to queue for and nothing to explain the ticket tiers of. What there is: a town of working ashrams with their own rules and timetables, two aartis at opposite ends of the day, a riverfront with a rafting industry on it, and a set of distinctions — ashram, temple, ghat, akhara — that a visitor cannot read without help.',
    orientation:
      'The town sits where the Ganges leaves the Himalaya. Triveni Ghat is in the main bazaar at the southern end. Ram Jhula and Lakshman Jhula are footbridges two and four kilometres upstream, with Swarg Ashram and Parmarth Niketan on the far bank between them. The Beatles Ashram is just above Ram Jhula on the east side.',
    monuments: [
      {
        name: 'Triveni Ghat and the evening aarti',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Aarti at sunset', close: 'About an hour', closedOn: null,
        extra: 'The town’s own aarti, in the main bazaar — busier with pilgrims and less staged than the ashram ceremony upstream',
        timeNeeded: '1 hour',
        lat: 30.1087, lng: 78.3139,
      },
      {
        name: 'Parmarth Niketan Ganga aarti',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Aarti at sunset', close: 'About an hour', closedOn: null,
        extra: 'On the ghat steps of the ashram at Swarg Ashram, between the two footbridges',
        timeNeeded: '1 hour',
        lat: 30.1206, lng: 78.3187,
      },
      {
        name: 'Lakshman Jhula and Ram Jhula',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Daylight hours', close: '—', closedOn: null,
        extra: 'The two suspension footbridges the town is organised around, with the temple complexes at each end',
        timeNeeded: '1.5–2 hours to walk both banks',
        lat: 30.1247, lng: 78.3245,
      },
      {
        name: 'Beatles Ashram (Chaurasi Kutia)',
        open: '10:00 AM', close: '4:00 PM', closedOn: null,
        extra: 'The abandoned Maharishi Mahesh Yogi ashram inside the Rajaji reserve boundary, with the painted meditation domes. A forest-department ticket is issued at the gate.',
        timeNeeded: '1.5 hours',
        lat: 30.1093, lng: 78.3213,
      },
      {
        name: 'Neelkanth Mahadev',
        open: '6:00 AM', close: '7:00 PM', closedOn: null,
        extra: '32 km up a hill road, about an hour and a half each way. A working pilgrimage temple rather than a sight.',
        timeNeeded: '4 hours including the drive',
        lat: 30.1486, lng: 78.4137,
      },
    ],
    halfDay: {
      title: 'The two bridges and the evening aarti',
      note: 'Rishikesh’s half day belongs at the end of the afternoon, because the aarti is at sunset and everything else is a walk.',
      stops: [
        { time: '15:00', place: 'Hotel pickup', detail: 'Guide and car. Most of what follows is on foot, and the car leapfrogs between the bridges.' },
        { time: '15:30', place: 'Beatles Ashram', detail: 'Ninety minutes. The painted domes, the lecture hall, and what the 1968 visit actually was, as against what it has become — which is the part a guide is for here.' },
        { time: '17:00', place: 'Ram Jhula and Swarg Ashram', detail: 'Across the footbridge and along the far bank. Ashram, temple, ghat and akhara are four different things and this walk passes all four.' },
        { time: '18:00', place: 'Ganga aarti at Parmarth Niketan', detail: 'On the steps, an hour. Your guide tells you where to sit and what is happening rather than leaving you to guess.' },
        { time: '19:15', place: 'Drop', detail: 'The 4 hr / 40 km package covers the afternoon.' },
      ],
    },
    fullDay: {
      title: 'Rishikesh and Haridwar — the river from both ends',
      note: 'A full day here is best spent on the two towns together: Rishikesh is where the Ganges leaves the mountains and Haridwar is where it reaches the plain, twenty-five kilometres apart and completely different places.',
      stops: [
        { time: '08:00', place: 'Hotel pickup', detail: 'An early start to get the walking done before the heat.' },
        { time: '08:30', place: 'Lakshman Jhula and the east bank temples', detail: 'The bridge, the Tera Manzil temple, and the lanes behind it before the shops open.' },
        { time: '10:00', place: 'Beatles Ashram', detail: 'Opens at 10:00. Ninety minutes inside the Chaurasi Kutia compound.' },
        { time: '11:45', place: 'Ram Jhula and Swarg Ashram', detail: 'The second bridge and the ashram bank — Parmarth Niketan, Gita Bhawan, the bookshops and the ghats.' },
        { time: '13:00', place: 'Lunch', detail: 'Vegetarian, and no alcohol anywhere in town — both are rules here rather than preferences, and your guide will have mentioned it before you ask. Paid separately.' },
        { time: '14:30', place: 'Drive to Haridwar', detail: 'Twenty-five kilometres, about forty-five minutes.' },
        { time: '15:30', place: 'Har Ki Pauri and the Haridwar bazaar', detail: 'The ghat where the Ganges is formally received onto the plain, and the market behind it.' },
        { time: '17:45', place: 'Ganga aarti at Har Ki Pauri', detail: 'The larger of the two aartis, and the one most pilgrims come for.' },
        { time: '19:30', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers Rishikesh plus the Haridwar leg within the included distance.' },
      ],
    },
    faqs: [
      {
        question: 'Is there anything to pay for in Rishikesh?',
        answer: 'Very little. The bridges, the ghats, the aartis and the ashram riverfronts are all free. The Beatles Ashram at Chaurasi Kutia issues a forest-department ticket at the gate, and rafting and other activities are priced by the operator. This is the only city on this list where the guide fee is most of what a guided day costs, because there are almost no entry tickets to add to it.',
      },
      {
        question: 'Which aarti should I go to — Triveni Ghat or Parmarth Niketan?',
        answer: 'Triveni Ghat is the town’s own, in the main bazaar, and is busier with pilgrims and less arranged for visitors. Parmarth Niketan’s, on the ashram steps upstream, is more orderly and easier to follow, with chanting led from the front. If you want to understand what is happening, Parmarth first. If you want the town rather than the performance, Triveni. Both are at sunset, so you are choosing between them on any single evening, and your guide will ask which you would rather have.',
      },
      {
        question: 'Do the ashrams have rules I should know about?',
        answer: 'Yes, and they differ between them. Several close their gates in the middle of the day, most expect modest dress and bare feet in the prayer halls, some do not admit visitors to the halls at all during practice, and photography inside is usually not welcome even where nobody stops you. Rishikesh is also a vegetarian town with no alcohol sold anywhere in it. A guide knows which gate is open at which hour, which saves a good deal of walking.',
      },
      {
        question: 'Can one guide cover Rishikesh and Haridwar?',
        answer: 'Yes. Both are in Uttarakhand and inside the Northern Region licence, so one guide covers the pair — and they are better taken together than separately, since the two towns are the same river doing two different things twenty-five kilometres apart. The same licence also covers Delhi and Agra, so a Delhi guide can travel up with you if you would rather keep the same person for the week.',
      },
    ],
    links: [
      { href: '/rishikesh', label: 'Rishikesh cab service and city hub' },
      { href: '/sightseeing/rishikesh', label: 'Rishikesh sightseeing tours' },
      { href: '/rishikesh-travel-guide', label: 'Rishikesh travel guide' },
      { href: '/haridwar-travel-guide', label: 'Haridwar travel guide' },
      { href: '/local-taxi/rishikesh', label: 'Rishikesh local taxi by the hour' },
    ],
  },

  // =====================================================================
  haridwar: {
    key: 'haridwar',
    name: 'Haridwar',
    slug: 'haridwar-tour-guide',
    state: 'Uttarakhand',
    region: 'north',
    licenceRegion: 'Northern Region',
    lat: 29.9457,
    lng: 78.1642,
    hero: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg',
    heroAlt: 'Har Ki Pauri and the Ganges at Haridwar',
    gallery: [
      { src: '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg', alt: 'Har Ki Pauri, the ghat where the Ganges is received onto the plain' },
      { src: '/images/sightseeing/Haridwar/Ganga_Aarti.jpg', alt: 'The evening Ganga aarti at Har Ki Pauri' },
      { src: '/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg', alt: 'Chandi Devi temple on Neel Parvat above Haridwar' },
      { src: '/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg', alt: 'Mansa Devi temple on Bilwa Parvat, reached by cable car' },
    ],
    guidingNote:
      'Haridwar is a working pilgrimage town rather than a monument city, and a guide here does almost none of the things a guide does in Agra. There are no ticket tiers to navigate and nothing to queue for. What there is: a riverfront organised around one ghat and one ceremony, three hill temples reached by cable car, and a set of customs — where to bathe, what to do with the leaf-boat of flowers, which of the men offering to perform a ritual for you is actually a priest — that a visitor cannot read unaided.',
    orientation:
      'Har Ki Pauri is the centre of everything, in the old town on the Ganges canal. Mansa Devi sits on Bilwa Parvat directly above it and Chandi Devi on Neel Parvat across the river, both reached by cable car. Daksha Mahadev is four kilometres south at Kankhal. Rishikesh is twenty-five kilometres upstream.',
    monuments: [
      {
        name: 'Har Ki Pauri and the Ganga aarti',
        entry: { indian: 'Free', foreign: 'Free' },
        open: 'Open all day; aarti at sunset', close: 'Aarti runs about an hour', closedOn: null,
        extra: 'The ghat where the Ganges is formally received onto the plain. The evening aarti is the larger of the two on this stretch of river and the one most pilgrims come for.',
        timeNeeded: '1.5–2 hours including the aarti',
        lat: 29.9558, lng: 78.1707,
      },
      {
        name: 'Mansa Devi Temple',
        entry: { indian: 'Free; cable car charged separately', foreign: 'Free; cable car charged separately' },
        open: '8:00 AM', close: '5:00 PM', closedOn: null,
        extra: 'On Bilwa Parvat above the town, reached by the Udan Khatola cable car or a steep walk of about 1.5 km',
        timeNeeded: '1.5 hours with the cable car queue',
        lat: 29.9447, lng: 78.1631,
      },
      {
        name: 'Chandi Devi Temple',
        entry: { indian: 'Free; cable car charged separately', foreign: 'Free; cable car charged separately' },
        open: '6:00 AM', close: '8:00 PM', closedOn: null,
        extra: 'On Neel Parvat across the river, also reached by cable car. The walk up is about 3 km and takes an hour.',
        timeNeeded: '2 hours',
        lat: 29.9276, lng: 78.1736,
      },
      {
        name: 'Daksha Mahadev Temple',
        entry: { indian: 'Free', foreign: 'Free' },
        open: '6:00 AM', close: '7:30 PM', closedOn: null,
        extra: 'At Kankhal, four kilometres south. Quieter than the ghat, and the Shiva temple with the oldest claim in the town.',
        timeNeeded: '45 minutes',
        lat: 29.9183, lng: 78.1480,
      },
    ],
    halfDay: {
      title: 'The ghat and the aarti',
      note: 'Haridwar belongs at the end of the afternoon. The aarti is at sunset and everything else here is a short walk or a cable car.',
      stops: [
        { time: '15:30', place: 'Hotel pickup', detail: 'The car gets you to the edge of the old town; the last stretch to the ghat is on foot and the guide walks it with you.' },
        { time: '16:00', place: 'Mansa Devi by cable car', detail: 'Up Bilwa Parvat for the view over the town and the canal. The queue is the slow part, and the guide will tell you whether it is worth it on the day.' },
        { time: '17:15', place: 'The old-town bazaar on foot', detail: 'Brass, rudraksha, ayurvedic shops and the sweet stalls, between the cable car and the ghat.' },
        { time: '18:00', place: 'Ganga aarti at Har Ki Pauri', detail: 'On the steps, an hour. Your guide finds you a place to sit, explains the sequence, and tells you what the leaf-boat of flowers is for before someone sells you one.' },
        { time: '19:15', place: 'Drop', detail: 'The 4 hr / 40 km package covers the afternoon.' },
      ],
    },
    fullDay: {
      title: 'Haridwar and Rishikesh — the river from both ends',
      note: 'The better full day here takes both towns: Rishikesh is where the Ganges leaves the mountains and Haridwar is where it reaches the plain, twenty-five kilometres apart and completely different places.',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'Start in Haridwar while the ghat is quiet and the morning bathers are still there.' },
        { time: '09:00', place: 'Har Ki Pauri in the morning', detail: 'A different place from the evening — working, unceremonial, and far easier to understand before the crowd arrives.' },
        { time: '10:00', place: 'Daksha Mahadev at Kankhal', detail: 'Four kilometres south, quiet, and the temple with the oldest claim in the town.' },
        { time: '11:15', place: 'Chandi Devi by cable car', detail: 'Across the river and up Neel Parvat. Two hours including the queue.' },
        { time: '13:30', place: 'Lunch', detail: 'Vegetarian, and no alcohol anywhere in town — both are rules here rather than preferences. Paid separately.' },
        { time: '14:30', place: 'Drive to Rishikesh', detail: 'Twenty-five kilometres, about forty-five minutes.' },
        { time: '15:30', place: 'Lakshman Jhula and Ram Jhula', detail: 'The two footbridges and the ashram bank between them — ashram, temple, ghat and akhara are four different things and this walk passes all four.' },
        { time: '18:00', place: 'Back for the Haridwar aarti, or stay for Rishikesh', detail: 'Both are at sunset, so you are choosing. Har Ki Pauri is the larger; Parmarth Niketan in Rishikesh is easier to follow.' },
        { time: '19:30', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers both towns within the included distance.' },
      ],
    },
    faqs: [
      {
        question: 'Is there anything to pay for in Haridwar?',
        answer:
          'Almost nothing. Har Ki Pauri, the aarti, the temples and the ghats are all free. The two cable cars to Mansa Devi and Chandi Devi are charged separately by their operator, and that is the only ticket most visitors buy. Like Rishikesh, this is a city where the guide fee is most of what a guided day costs, because there are no entry tickets to add to it.',
      },
      {
        question: 'Which aarti is better, Haridwar or Rishikesh?',
        answer:
          'They are different. Har Ki Pauri is much the larger and much the busier, with thousands of pilgrims on the steps and a scale that is the point of it. Parmarth Niketan in Rishikesh is smaller, more orderly, led from the front and considerably easier to follow if you want to understand what is happening. Both are at sunset, so on any single evening you are choosing between them.',
      },
      {
        question: 'Do I need a guide in Haridwar?',
        answer:
          'Not for navigation — the old town is small. What a guide is for here is conduct and meaning: where it is appropriate to bathe and where it is not, what the aarti sequence is doing, what the leaf-boat of flowers is and what it should cost, and which of the men offering to perform a ritual at the ghat is a priest and which is running a donation scam. That last one catches a great many first-time visitors.',
      },
      {
        question: 'Can one guide cover Haridwar and Rishikesh?',
        answer:
          'Yes, and they are better taken together. Both are in Uttarakhand and inside the Northern Region licence, so one guide covers the pair — and the same licence also covers Delhi and Agra, so a guide can travel up with you from the Golden Triangle if you would rather keep the same person for the week.',
      },
    ],
    links: [
      { href: '/haridwar', label: 'Haridwar cab service and city hub' },
      { href: '/sightseeing/haridwar', label: 'Haridwar sightseeing tours' },
      { href: '/haridwar-travel-guide', label: 'Haridwar travel guide' },
      { href: '/haridwar-in-2-days-itinerary', label: 'Haridwar in 2 days — itinerary' },
      { href: '/rishikesh-travel-guide', label: 'Rishikesh travel guide' },
      { href: '/local-taxi/haridwar', label: 'Haridwar local taxi by the hour' },
    ],
  },

  // =====================================================================
  jaisalmer: {
    key: 'jaisalmer',
    name: 'Jaisalmer',
    slug: 'jaisalmer-tour-guide',
    state: 'Rajasthan',
    region: 'rajasthan',
    licenceRegion: 'Rajasthan',
    lat: 26.9157,
    lng: 70.9083,
    hero: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg',
    heroAlt: 'Jaisalmer Fort rising from the Thar desert in yellow sandstone',
    gallery: [
      { src: '/images/sightseeing/Jaisalmer/Jaisalmer_Fort.jpg', alt: 'Jaisalmer Fort, a living fort with a town inside its walls' },
      { src: '/images/sightseeing/Jaisalmer/Patwon_Ki_Haveli.jpg', alt: 'Patwon ki Haveli and its carved sandstone facades' },
      { src: '/images/sightseeing/Jaisalmer/Gadisar_Lake.jpg', alt: 'Gadisar Lake, the old reservoir below the fort' },
      { src: '/images/sightseeing/Jaisalmer/Sam_Sand_Dunes.jpg', alt: 'The Sam sand dunes, 40 km west of Jaisalmer' },
      { src: '/images/sightseeing/Jaisalmer/Desert_Safari.jpg', alt: 'A camel safari in the Thar desert' },
    ],
    guidingNote:
      'Jaisalmer Fort is one of very few living forts anywhere — about a quarter of the town still lives inside the walls, in houses their families have held for generations, alongside shops, hotels and seven Jain temples. That changes what a guide does here completely. There is no ticket gate and no circuit: you walk into a working neighbourhood, and the job is to explain whose house you are standing next to, and why the drainage of the fort is a live political argument rather than a piece of heritage trivia.',
    orientation:
      'The fort sits on Trikuta hill in the middle of the town, and the lanes below it hold the havelis — Patwon ki, Salim Singh ki, Nathmal ki — within a few hundred metres. Gadisar Lake is a kilometre south-east. The Sam dunes are forty kilometres west, about an hour, and are an evening trip rather than an afternoon one.',
    monuments: [
      {
        name: 'Jaisalmer Fort',
        entry: { indian: 'Free to enter the fort complex', foreign: 'Free to enter the fort complex' },
        open: '24 hours — it is a living fort', close: 'Palace museum 9:00 AM to 6:00 PM', closedOn: null,
        extra: 'The fort itself is a working town and free to walk into. The Jain temples and the palace museum inside it charge separately.',
        timeNeeded: '3 hours',
        lat: 26.9124, lng: 70.9124, unesco: true,
        guide: '/blog/jaisalmer-fort-complete-guide-2026',
      },
      {
        name: 'Patwon ki Haveli',
        open: '9:00 AM', close: '6:00 PM', closedOn: null,
        extra: 'Five adjoining merchant mansions built over fifty years, with the most elaborate carved sandstone facades in Rajasthan',
        timeNeeded: '1 hour',
        lat: 26.9169, lng: 70.9140,
      },
      {
        name: 'Gadisar Lake',
        entry: { indian: 'Free; boat hire charged separately', foreign: 'Free; boat hire charged separately' },
        open: 'Daylight hours', close: '—', closedOn: null,
        extra: 'A fourteenth-century rainwater reservoir that was the town’s only water supply, ringed with small shrines and ghats',
        timeNeeded: '45 minutes',
        lat: 26.9052, lng: 70.9222,
      },
      {
        name: 'Sam Sand Dunes',
        open: 'Afternoon and sunset', close: '—', closedOn: null,
        extra: 'Forty kilometres west, about an hour each way. Camel and jeep rides are run by operators at the dunes and priced by them.',
        timeNeeded: '4 hours including the drive',
        lat: 26.8966, lng: 70.5021,
      },
    ],
    halfDay: {
      title: 'The fort and the havelis',
      note: 'Jaisalmer’s half day is a walking morning. The fort has no vehicle access beyond the first gate, and the havelis are in lanes a car cannot enter.',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'The car takes you to the first fort gate; everything after that is on foot and uphill.' },
        { time: '09:00', place: 'Jaisalmer Fort', detail: 'Three hours inside a living fort — the four gates, the palace museum, the Jain temples, and the lanes where people actually live. Free to walk into, which surprises most visitors.' },
        { time: '11:30', place: 'Patwon ki Haveli', detail: 'Down into the lanes below the fort. Five merchant mansions and the finest carved sandstone in the state.' },
        { time: '12:30', place: 'Drop', detail: 'The 4 hr / 40 km package covers the morning. The dunes are a separate evening trip.' },
      ],
    },
    fullDay: {
      title: 'Fort, havelis and the dunes at sunset',
      note: 'The full day here is built backwards from sunset at the dunes, which is the thing people come to Jaisalmer for and the one part that cannot be moved.',
      stops: [
        { time: '08:30', place: 'Hotel pickup', detail: 'Early, because the fort is pleasant before eleven and hard work after it.' },
        { time: '09:00', place: 'Jaisalmer Fort', detail: 'Three hours — the gates, the palace museum, the seven Jain temples and the inhabited lanes.' },
        { time: '12:00', place: 'The havelis', detail: 'Patwon ki, and Salim Singh ki or Nathmal ki depending on the time. All within a few hundred metres.' },
        { time: '13:30', place: 'Lunch and a break', detail: 'The middle of a desert afternoon has nothing to offer and the dunes are better taken rested. Paid separately.' },
        { time: '16:00', place: 'Gadisar Lake', detail: 'The old reservoir, the ghats and the shrines, on the way out of town.' },
        { time: '17:00', place: 'Drive to the Sam dunes', detail: 'Forty kilometres, about an hour. Camel and jeep rides are arranged at the dunes by the operators there and priced by them, not by us.' },
        { time: '18:15', place: 'Sunset on the dunes', detail: 'The reason for the day. Your guide will tell you which stretch is quieter than the main arena.' },
        { time: '20:00', place: 'Back to Jaisalmer', detail: 'The dunes run is eighty kilometres return, so a dune day goes beyond the package distance and the extra bills at the published per-km rate — stated before you set off, not after.' },
      ],
    },
    faqs: [
      {
        question: 'Is Jaisalmer Fort free to enter?',
        answer:
          'The fort itself is, and that catches most visitors out. It is a living fort with about a quarter of the town inside the walls, so you walk in through the gate like any resident and there is no ticket. What charges separately is the palace museum inside it and the seven Jain temples. Anyone selling you a fort entry ticket at the gate is selling you something that does not exist.',
      },
      {
        question: 'What does a living fort actually mean?',
        answer:
          'That people live in it — not caretakers, residents, in houses their families have held for generations, alongside shops, guesthouses and working temples. It is one of very few such forts anywhere. It also means the fort has a problem: the drainage was built for a few hundred people and now carries a town with modern plumbing, and the seepage is undermining the foundations. That is a live argument in Jaisalmer, not a piece of heritage trivia, and a guide who tells you about it is giving you the place rather than a postcard.',
      },
      {
        question: 'Are the camel rides at the dunes included?',
        answer:
          'No. The camel and jeep rides at the Sam dunes are run by operators at the dunes and priced by them, and we do not publish a rate for something we do not set. What we provide is the vehicle, the driver and the licensed guide. Your guide will tell you what the going rate is on the day and which stretch of dune is quieter than the main arena, which is worth more than a booking.',
      },
      {
        question: 'How far ahead should I book a guide in Jaisalmer?',
        answer:
          'Further than anywhere else on this list. Jaisalmer is a Rajasthan-licensed city and a small market a long way from Jaipur, so English wants 48 hours and the foreign languages 72 or more — and in the October-to-February season, longer still. If your dates are fixed, book before you fly. We would rather tell you we cannot field your language than confirm and substitute on the morning.',
      },
    ],
    links: [
      { href: '/jaisalmer', label: 'Jaisalmer cab service and city hub' },
      { href: '/sightseeing/jaisalmer', label: 'Jaisalmer sightseeing tours' },
      { href: '/jaisalmer-travel-guide', label: 'Jaisalmer travel guide' },
      { href: '/jaisalmer-in-2-days-itinerary', label: 'Jaisalmer in 2 days — itinerary' },
      { href: '/jaisalmer-shopping-guide', label: 'Jaisalmer shopping guide' },
      { href: '/local-taxi/jaisalmer', label: 'Jaisalmer local taxi by the hour' },
    ],
  },
};

// ---------------------------------------------------------------------------
// MONUMENT PHOTOGRAPHY
// ---------------------------------------------------------------------------
// Kept as a lookup rather than a field on each monument so that the monument
// records stay purely factual — fees, hours, coordinates — and the presentation
// layer is separate. Every path is checked against public/images/sightseeing;
// a monument with no photograph of its own falls back to its city's hero, which
// is always present, rather than rendering a broken image or an empty card.

const MONUMENT_IMAGES = {
  // Delhi
  'Red Fort': ['/images/sightseeing/Delhi/red_fort.jpg', 'The Lahori Gate and curtain wall of the Red Fort, Delhi'],
  'Qutub Minar': ['/images/sightseeing/Delhi/Outub_Minar.jpg', 'Qutub Minar rising above the Mehrauli ruins'],
  "Humayun's Tomb": ["/images/sightseeing/Delhi/Humayun's_Tomb.jpg", "Humayun's Tomb and its charbagh garden"],
  'India Gate': ['/images/sightseeing/Delhi/India_Gate.jpg', 'India Gate war memorial, New Delhi'],
  'Lotus Temple': ['/images/sightseeing/Delhi/Lotus Temple.jpg', 'The marble petals of the Lotus Temple'],
  Akshardham: ['/images/sightseeing/Delhi/Akshardham_Temple.jpg', 'Akshardham temple complex beside the Yamuna'],

  // Agra
  'Taj Mahal': ['/images/sightseeing/Agra/Taj_mahal.jpg', 'The Taj Mahal and its reflecting pool'],
  'Agra Fort': ['/images/sightseeing/Agra/agra_fort.jpg', 'The red sandstone walls of Agra Fort'],
  'Fatehpur Sikri': ['/images/sightseeing/Agra/Fathepur_shikiri.jpg', "Fatehpur Sikri, Akbar's abandoned capital"],
  "Itimad-ud-Daulah's Tomb (the Baby Taj)": ['/images/sightseeing/Agra/Baby_Taj.jpg', "Itimad-ud-Daulah's tomb, the Baby Taj"],
  'Mehtab Bagh': ['/images/sightseeing/Agra/Mehtab_Bagh.jpg', 'Mehtab Bagh across the Yamuna, with the Taj Mahal behind'],

  // Jaipur
  'Amber Fort': ['/images/sightseeing/Jaipur/amber_fort.jpg', 'Amber Fort above Maota Lake'],
  'City Palace': ['/images/sightseeing/Jaipur/city_palace.jpg', 'The Pritam Niwas Chowk gates at City Palace, Jaipur'],
  'Hawa Mahal': ['/images/sightseeing/Jaipur/Hawa_Mahal.jpg', 'The 953-window screen of Hawa Mahal'],
  'Nahargarh Fort': ['/images/sightseeing/Jaipur/Nahargarh_Fort.jpg', 'Nahargarh Fort on the ridge above Jaipur'],
  'Jaigarh Fort': ['/images/sightseeing/Jaipur/jaipur_hero_section.jpg', 'The Aravalli ridge above Amber, where Jaigarh stands'],
  'Jantar Mantar': ['/images/sightseeing/Jaipur/jantar_mantar.jpg', 'The masonry instruments of Jantar Mantar'],

  // Udaipur
  'City Palace Udaipur': ['/images/sightseeing/Udaipur/City_Palace.jpg', 'City Palace Udaipur above Lake Pichola'],
  'Lake Pichola and Jag Mandir': ['/images/sightseeing/Udaipur/Jag_Mandir.jpg', 'Jag Mandir island palace on Lake Pichola'],
  'Jagdish Temple': ['/images/sightseeing/Udaipur/Jagdish_Temple.jpg', 'Jagdish Temple, Udaipur'],
  'Saheliyon ki Bari': ['/images/sightseeing/Udaipur/Fateh_Sagar_Lake.jpg', 'Fateh Sagar Lake, which feeds the garden fountains'],

  // Varanasi
  'Kashi Vishwanath Temple': ['/images/sightseeing/Varanasi/Kashi_Vishwanath_Temple.jpg', 'Kashi Vishwanath temple, Varanasi'],
  'The ghats and the Ganga aarti': ['/images/sightseeing/Varanasi/Dashashwamedh_Ghat_Aarti.jpg', 'Ganga aarti at Dashashwamedh Ghat'],
  'Sunrise boat ride on the Ganges': ['/images/sightseeing/Varanasi/Boat_Ride_Ganges.jpg', 'A rowing boat on the Ganges at sunrise'],
  Sarnath: ['/images/sightseeing/Varanasi/Sarnath.jpg', 'The Dhamek Stupa at Sarnath'],

  // Amritsar
  'Golden Temple (Harmandir Sahib)': ['/images/sightseeing/Amritsar/Golden_Temple.jpg', 'The Harmandir Sahib reflected in the sarovar'],
  'Jallianwala Bagh': ['/images/sightseeing/Amritsar/Jallianwala_Bagh.jpg', 'Jallianwala Bagh memorial garden, Amritsar'],
  'Partition Museum': ['/images/sightseeing/Amritsar/Partition_Museum.jpg', 'The Partition Museum in the old Town Hall, Amritsar'],
  'Wagah border retreat ceremony': ['/images/sightseeing/Amritsar/Wagah_Border.jpg', 'The retreat ceremony at the Wagah border'],

  // Jodhpur
  'Mehrangarh Fort': ['/images/sightseeing/Jodhpur/Mehrangarh Fort.jpg', 'Mehrangarh Fort rising from the rock above Jodhpur'],
  'Jaswant Thada': ['/images/sightseeing/Jodhpur/Jaswant Thada.jpg', 'Jaswant Thada, the translucent marble cenotaph'],
  'The blue city and Sardar Market': ['/images/sightseeing/Jodhpur/Blue City_Iconic blue-painted houses in jodhpur.jpg', 'The blue-painted houses of old Jodhpur'],
  'Umaid Bhawan Palace museum': ['/images/sightseeing/Jodhpur/Umaid Bhawan Palace.jpg', 'Umaid Bhawan Palace, Jodhpur'],

  // Haridwar
  'Har Ki Pauri and the Ganga aarti': ['/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg', 'Har Ki Pauri, where the Ganges is received onto the plain'],
  'Mansa Devi Temple': ['/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg', 'Mansa Devi temple on Bilwa Parvat, Haridwar'],
  'Chandi Devi Temple': ['/images/sightseeing/Haridwar/Chandi_Devi_Temple.jpg', 'Chandi Devi temple on Neel Parvat, Haridwar'],
  'Daksha Mahadev Temple': ['/images/sightseeing/Haridwar/Ganga_Aarti.jpg', 'The Ganges at Haridwar, near Kankhal'],

  // Jaisalmer
  'Jaisalmer Fort': ['/images/sightseeing/Jaisalmer/Jaisalmer_Fort.jpg', 'Jaisalmer Fort, a living fort in yellow sandstone'],
  'Patwon ki Haveli': ['/images/sightseeing/Jaisalmer/Patwon_Ki_Haveli.jpg', 'The carved facades of Patwon ki Haveli'],
  'Gadisar Lake': ['/images/sightseeing/Jaisalmer/Gadisar_Lake.jpg', 'Gadisar Lake and its ghats, Jaisalmer'],
  'Sam Sand Dunes': ['/images/sightseeing/Jaisalmer/Sam_Sand_Dunes.jpg', 'The Sam sand dunes west of Jaisalmer'],

  // Rishikesh
  'Triveni Ghat and the evening aarti': ['/images/sightseeing/Rishikesh/Triveni_Ghat.jpg', 'Evening aarti at Triveni Ghat, Rishikesh'],
  'Parmarth Niketan Ganga aarti': ['/images/sightseeing/Rishikesh/Ram_Jhula.jpg', 'Ram Jhula and the Swarg Ashram bank'],
  'Lakshman Jhula and Ram Jhula': ['/images/sightseeing/Rishikesh/Laxman_Jhula.jpg', 'Lakshman Jhula suspension bridge over the Ganges'],
  'Beatles Ashram (Chaurasi Kutia)': ['/images/sightseeing/Rishikesh/Beatles_Ashram.jpg', 'The painted domes of Chaurasi Kutia'],
  'Neelkanth Mahadev': ['/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg', 'The hill road above Rishikesh toward Neelkanth'],
};

/** A monument's photograph and alt text, falling back to the city hero. */
export function monumentImage(cityKey, monumentName) {
  const hit = MONUMENT_IMAGES[monumentName];
  if (hit) return { image: hit[0], imageAlt: hit[1] };
  const city = GUIDE_CITIES[cityKey];
  return city ? { image: city.hero, imageAlt: city.heroAlt } : { image: null, imageAlt: null };
}

/** A city's monuments with their photography attached, ready for the components. */
export function cityMonuments(cityKey) {
  const city = GUIDE_CITIES[cityKey];
  if (!city) return [];
  return city.monuments.map((m) => ({ ...m, ...monumentImage(cityKey, m.name) }));
}

export function getCity(key) {
  return GUIDE_CITIES[key] || null;
}

export function allCities() {
  return GUIDE_CITY_ORDER.map((k) => GUIDE_CITIES[k]);
}

/** The monuments of a city that carry a published entry fee. */
export function ticketedMonuments(cityKey) {
  const city = getCity(cityKey);
  if (!city) return [];
  return city.monuments.filter((m) => m.entry);
}

/** Every city-guide-hire slug, for sitemaps and static params. */
export const CITY_GUIDE_SLUGS = GUIDE_CITY_ORDER.map((k) => GUIDE_CITIES[k].slug);

export default GUIDE_CITIES;
