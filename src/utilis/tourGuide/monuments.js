// src/utilis/tourGuide/monuments.js
//
// The thirteen monument guide pages. These answer two searches: "{monument}
// guide fee" and "do you need a guide at {monument}".
//
// THE SECOND QUESTION IS ANSWERED HONESTLY
// ----------------------------------------
// `verdict` on each monument is a judgement, and on four of the thirteen it is
// no. A page selling guides that recommends a guide at all thirteen monuments is
// not answering the question, it is answering a different one, and a reader can
// tell. The four noes are the reason the nine yeses are worth believing:
//
//   Hawa Mahal    a facade one room deep; an hour, and nothing to interpret
//   India Gate    an inscribed arch on a public axis, free and open always
//   Lotus Temple  a Bahá'í house of worship whose interior is deliberately
//                 empty of imagery — there is nothing to explain inside
//   Akshardham    runs its own visitor operation and its own commentary, and
//                 admits no phones; an outside guide cannot conduct it
//
// Mehrangarh in Jodhpur is a borderline fifth: its audio guide is the best in
// Rajasthan and the city page says so, which is why the monument page for it
// has not been written rather than written as a yes.
//
// THE FEE
// -------
// Entry fees are the monument's own, copied from the attraction guide already
// on this site (see cities.js for the provenance note). The guide fee is
// Triveni's published day or half-day rate from rates.js, because that is the
// only guide fee this business can state. There is a separate thing a visitor
// may be offered at the gate — an ASI-approved guide hired on the spot — and we
// do not publish a rate for that, because we do not set it and have not
// measured it. The page says so rather than inventing a figure.

import { GUIDE_CITIES } from './cities';

export const MONUMENT_GUIDE_ORDER = [
  'taj-mahal', 'agra-fort', 'fatehpur-sikri',
  'amber-fort', 'city-palace-jaipur', 'hawa-mahal',
  'red-fort', 'qutub-minar', 'humayuns-tomb',
  'golden-temple',
  // Added when the twenty-five translated pages were dropped. All three are
  // Delhi, all three have verified fee and timing data on this site already,
  // and all three answer "do you need a guide here" with no — which is the
  // reason to publish them rather than a reason not to. Five noes out of
  // thirteen is what makes the eight yeses worth believing.
  'india-gate', 'lotus-temple', 'akshardham',
];

export const MONUMENT_GUIDES = {
  'taj-mahal': {
    key: 'taj-mahal',
    slug: 'taj-mahal-guide',
    name: 'Taj Mahal',
    cityKey: 'agra',
    hero: '/images/sightseeing/Agra/Taj_mahal.jpg',
    heroAlt: 'The Taj Mahal from the forecourt at sunrise',
    gallery: [
      { src: '/images/sightseeing/Agra/Agra_Hero_section.jpg', alt: 'The Taj Mahal and the reflecting pool at dawn' },
      { src: '/images/sightseeing/Agra/Baby_Taj.jpg', alt: "Itimad-ud-Daulah's tomb, where the inlay technique was developed" },
      { src: '/images/sightseeing/Agra/Mehtab_Bagh.jpg', alt: 'The Taj Mahal from Mehtab Bagh across the Yamuna' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes — and at the Taj Mahal more for the logistics than the history. There are three ticket tiers, a separate ₹200 mausoleum ticket, three gates that are not interchangeable, and a security queue that trebles between seven and nine in the morning.',
    whatAGuideDoes: [
      'Gets you through the right gate with the right ticket, in the right order. This alone is usually worth the fee on a first visit.',
      'Reads the calligraphy on the great gateway and tells you which surahs were chosen and why — including the optical correction that keeps the letters looking the same size as they rise.',
      'Shows you where the marble is original and where it has been repaired, and what the inlay stones are and where each came from.',
      'Tells you whether the ₹200 mausoleum ticket is worth it for you, which depends on what you came for.',
    ],
    skipIf:
      'You have been before, you are travelling light on a Thursday morning in August, and you only want an hour in the gardens. The complex is navigable without help once you know the gates.',
    monumentFacts: {
      entry: { indian: '₹50, plus ₹200 to enter the mausoleum', foreign: '₹1,100, plus ₹200 to enter the mausoleum', saarc: '₹540, plus ₹200', children: 'Free below 15' },
      open: '30 minutes before sunrise',
      close: '30 minutes before sunset',
      closedOn: 'Friday',
      timeNeeded: '2–3 hours',
      lat: 27.1751, lng: 78.0421,
      unesco: true,
      source: '/blog/taj-mahal-complete-guide-2026',
    },
    faqs: [
      {
        question: 'How much does a guide at the Taj Mahal cost?',
        answer:
          'Our published rate is ₹1,500 for a full day with an English-speaking licensed guide and ₹900 for a half day, which is the morning most people want here. Hindi is ₹1,200 and ₹700. Foreign languages run from ₹2,500 to ₹3,000 a day. That is the guide only — monument tickets are separate and paid at the gate, and the vehicle, if you want one, is the published 4 hr / 40 km or 8 hr / 80 km package. The full table is on our [tour guide charges](/tour-guide-charges) page.',
      },
      {
        question: 'Can I hire a guide at the Taj Mahal gate instead?',
        answer:
          'There are ASI-approved guides who take work at the gate, and there are a great many unlicensed men in the car park who will tell you they are the same thing. They are not: licensed guides are admitted inside the monument and unlicensed ones are stopped at the ticket gate, which is why that pitch is always made outside. We cannot publish a rate for a guide you hire at the gate because we do not set it. What we can tell you is to ask for the licence card before you agree a price, and to check that the photograph matches.',
      },
      {
        question: 'Is the Taj Mahal audio guide a good substitute?',
        answer:
          'For the commentary, largely yes — it is competently written and covers the chronology. For everything else, no. It cannot choose your gate, move you through the ticket tiers, tell you whether to buy the mausoleum ticket, or answer the question you actually arrived with. Several travellers do best with a half-day guide and no audio guide at all; almost nobody does best with the audio guide alone on a first visit.',
      },
      {
        question: 'What happens on Friday?',
        answer:
          'The Taj Mahal is closed all day every Friday for congregational prayer at the mosque inside the complex, and tickets are not sold at all. Agra Fort, Fatehpur Sikri, the Baby Taj and Mehtab Bagh are open. If Friday is your only day in Agra, the guided day becomes the Fatehpur Sikri and Agra Fort day, and it is a good one — but tell us when you book so it is planned that way rather than discovered at the gate.',
      },
    ],
  },

  'agra-fort': {
    key: 'agra-fort',
    slug: 'agra-fort-guide',
    name: 'Agra Fort',
    cityKey: 'agra',
    hero: '/images/sightseeing/Agra/agra_fort.jpg',
    heroAlt: 'The red sandstone walls of Agra Fort',
    gallery: [
      { src: '/images/sightseeing/Agra/Diwan_i_kHAS.jpg', alt: 'Diwan-i-Khas, Agra Fort' },
      { src: '/images/sightseeing/Agra/agra_fort.jpg', alt: 'Agra Fort’s curtain wall and moat' },
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal, visible from the fort’s river-facing side' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes. Agra Fort is the one monument in Agra that makes no sense without a commentary: it is three centuries of Mughal building on one site, half of it closed to visitors because the army still uses it, and nothing inside it is labelled in a way that explains the sequence.',
    whatAGuideDoes: [
      'Separates the layers: Akbar’s red sandstone of the 1560s, Shah Jahan’s marble refacing of the 1630s, and the British military alterations after 1803.',
      'Takes you to the Musamman Burj, where Shah Jahan was held under house arrest by his son for eight years with the Taj Mahal in view, and explains how that happened.',
      'Reads the Diwan-i-Khas and Diwan-i-Aam as working spaces — who stood where, and what the architecture was arranging.',
      'Tells you which parts you cannot enter and why, so you are not looking for a wing that is a barracks.',
    ],
    skipIf:
      'Nothing here — this is the monument on the Agra list where a guide adds the most and the fewest people hire one, because they have spent their money and attention at the Taj that morning.',
    monumentFacts: {
      entry: { indian: '₹40', foreign: '₹550', children: 'Free below 15' },
      open: '6:00 AM',
      close: '6:00 PM',
      closedOn: null,
      timeNeeded: '2 hours',
      lat: 27.1795, lng: 78.0211,
      unesco: true,
      source: '/blog/agra-fort-complete-guide-2026',
    },
    faqs: [
      {
        question: 'How much is a guide at Agra Fort?',
        answer:
          'The same published rate as anywhere in Agra, because our guides are hired by the day or half day rather than per monument: ₹1,500 a day or ₹900 a half day in English, ₹1,200 and ₹700 in Hindi, ₹2,500 to ₹3,000 a day for the foreign languages. Entry is ₹40 for an Indian visitor and ₹550 for a foreign one, paid at the gate. A half day in Agra almost always covers the Taj and the fort together, which is the sensible way to buy it.',
      },
      {
        question: 'Is Agra Fort closed on Friday like the Taj Mahal?',
        answer:
          'No. The Friday closure applies to the Taj Mahal only — Agra Fort opens at six in the morning and closes at six in the evening, seven days a week. That is precisely what makes Friday a workable day in Agra: the fort, Fatehpur Sikri, the Baby Taj and Mehtab Bagh are all available, and the Taj moves to another day.',
      },
      {
        question: 'How much of Agra Fort can visitors actually see?',
        answer:
          'Roughly a quarter of it. The fort is still partly an Indian Army cantonment and the northern section is closed. What is open is the part that matters most — the Jahangiri Mahal, the Khas Mahal, the Sheesh Mahal, the two audience halls, the Musamman Burj and the river-facing terraces with the Taj in the distance. Two hours covers it properly. A guide who tells you the proportion at the start saves you looking for something that is not open.',
      },
    ],
  },

  'fatehpur-sikri': {
    key: 'fatehpur-sikri',
    slug: 'fatehpur-sikri-guide',
    name: 'Fatehpur Sikri',
    cityKey: 'agra',
    hero: '/images/sightseeing/Fatehpur_Sikri/Fatehpur_Sikri_hero_section.jpg',
    heroAlt: 'Fatehpur Sikri — Akbar’s abandoned capital in red sandstone',
    gallery: [
      { src: '/images/sightseeing/Fatehpur_Sikri/Buland_Darwaza.jpg', alt: 'The Buland Darwaza, Fatehpur Sikri' },
      { src: '/images/sightseeing/Fatehpur_Sikri/Panch_Mahal.jpg', alt: 'The five-storey Panch Mahal' },
      { src: '/images/sightseeing/Fatehpur_Sikri/Salim_Chishti_Tomb.jpg', alt: 'The marble tomb of Salim Chishti' },
      { src: '/images/sightseeing/Fatehpur_Sikri/Jodha_Bai_Palace.jpg', alt: 'Jodha Bai’s palace, Fatehpur Sikri' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, and here it is not close. Fatehpur Sikri is an empty city with almost no signage, where every building is a room whose function is the only interesting thing about it — and the touts at the Buland Darwaza are the most persistent on the Agra circuit.',
    whatAGuideDoes: [
      'Tells you what each building was for, which is the entire content of the site: the Diwan-i-Khas and its single carved pillar, the Panch Mahal, the Ankh Michauli, Birbal’s house, the hospital.',
      'Explains Akbar’s religious debates — held in this complex with Muslim, Hindu, Jain, Zoroastrian and Jesuit participants — and what the Din-i-Ilahi actually was.',
      'Separates the palace complex, which is ticketed, from the Jama Masjid and the Salim Chishti dargah, which are a working mosque and shrine with free entry and their own etiquette.',
      'Deals with the men at the mosque gate who will attach themselves to you, ask for a donation at the dargah and name a figure. A guide stops that before it starts.',
    ],
    skipIf:
      'Nothing. Of the ten monuments on this list, this is the one where unguided visitors most often leave early because they could not tell what they were looking at.',
    monumentFacts: {
      entry: { indian: '₹50', foreign: '₹610', saarc: '₹50', children: 'Free below 15' },
      open: 'Sunrise (about 6:00 AM)',
      close: 'Sunset (about 6:00 PM)',
      closedOn: null,
      timeNeeded: '2–3 hours',
      lat: 27.0945, lng: 77.6679,
      unesco: true,
      source: '/blog/fatehpur-sikri-complete-guide-2026',
      note: 'One ticket covers every monument in the palace complex. 40 km from Agra, about an hour each way.',
    },
    faqs: [
      {
        question: 'Do I need a guide at Fatehpur Sikri?',
        answer:
          'More than at any other monument on the Agra circuit. The site is a complete sixteenth-century city that was abandoned after about fourteen years, there is very little interpretive signage, and the buildings are empty — so what each room was for is the whole of the interest, and you cannot work it out by looking. Add the persistent unofficial guides at the Buland Darwaza and the dargah donation approach, and a licensed guide pays for itself in the first twenty minutes.',
      },
      {
        question: 'Is the mosque included in the Fatehpur Sikri ticket?',
        answer:
          'No, and the distinction catches people out. The ₹50 or ₹610 ticket covers the palace complex — the Diwan-i-Khas, the Panch Mahal, the harem courts and the rest. The Jama Masjid and the Salim Chishti dargah next to it are a working mosque and shrine, free to enter, with their own conduct expectations: heads covered, shoes off well before the gate, and a thread-tying custom at the dargah that a visitor will be invited to participate in and asked to pay for. Your guide will walk you through both and tell you what is customary and what is a shakedown.',
      },
      {
        question: 'How does Fatehpur Sikri fit into a day from Agra or Delhi?',
        answer:
          'From Agra it is forty kilometres and about an hour each way, which makes it a comfortable half of a full day — the better plan is to go out first thing, before the heat and against the traffic, and do Agra Fort and the Taj on the way back. From Delhi it is roughly two hundred and thirty kilometres and only works as part of a long day or an overnight. On a Friday, when the Taj is shut, Fatehpur Sikri is the obvious anchor for the day.',
      },
    ],
  },

  'amber-fort': {
    key: 'amber-fort',
    slug: 'amber-fort-guide',
    name: 'Amber Fort',
    cityKey: 'jaipur',
    hero: '/images/sightseeing/Jaipur/amber_fort.jpg',
    heroAlt: 'Amber Fort above Maota Lake, Jaipur',
    gallery: [
      { src: '/images/sightseeing/Jaipur/amber_fort.jpg', alt: 'Amber Fort’s ramparts and the Aravalli ridge' },
      { src: '/images/sightseeing/Jaipur/Jal_Mahal.jpg', alt: 'Jal Mahal on the Amber road' },
      { src: '/images/sightseeing/Jaipur/Nahargarh_Fort.jpg', alt: 'Nahargarh Fort on the ridge above Jaipur' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, with a caveat: Amber sells a ₹200 audio guide that is decent, and if your only interest is the chronology it will do. What it will not do is get you round the fort in the order that avoids the queues, which at Amber is most of the battle.',
    whatAGuideDoes: [
      'Routes you through the fort in the order that works at the hour you arrive — the Sheesh Mahal is a crush by eleven and empty at eight.',
      'Explains the Kachwaha–Mughal alliance that the building is an argument about: Mughal gardens and Mughal decorative schemes laid over a Rajput hill-fort plan.',
      'Reads the Sheesh Mahal’s mirror vaulting and the Ganesh Pol’s surface as geometry rather than decoration.',
      'Tells you the honest state of the elephant ride — morning only, capped, and a queue — before you commit the morning to it.',
    ],
    skipIf:
      'You take the ₹200 audio guide, arrive at eight when the gates open, and are content to work out the route as you go. At that hour it is a pleasant way to see the fort.',
    monumentFacts: {
      entry: { indian: '₹100 (₹200 with audio guide)', foreign: '₹500 (₹550 with audio guide)', children: 'Free below 15' },
      open: '8:00 AM',
      close: '5:30 PM, last entry 5:00 PM',
      closedOn: null,
      timeNeeded: '2.5–3 hours',
      lat: 26.9855, lng: 75.8513,
      unesco: true,
      source: '/blog/amber-fort-jaipur-complete-guide-2026',
      note: 'Sound-and-light show from about 7:00 PM, seasonal.',
    },
    faqs: [
      {
        question: 'How much does a guide at Amber Fort cost?',
        answer:
          'Our guides are hired by the half or full day rather than per fort, so Amber comes inside a Jaipur day: ₹1,500 a day or ₹900 a half day in English, ₹1,200 and ₹700 in Hindi, ₹2,500 to ₹3,000 a day for the foreign languages. Entry is ₹100 for an Indian visitor and ₹500 for a foreign one, with the audio-guide version at ₹200 and ₹550. The Jaipur half day is usually Amber plus Jaigarh; the full day adds the walled city.',
      },
      {
        question: 'Is the Amber Fort audio guide worth it instead of a guide?',
        answer:
          'It is one of the better audio guides in Rajasthan and the ₹100 premium over the plain ticket is fair. If you want the history and nothing else, take it. What it cannot do is decide the route for the hour you have arrived, and at Amber that matters more than at any other fort in the state — the Sheesh Mahal and the Ganesh Pol become a slow-moving crowd between eleven and three, and a guide who takes you anticlockwise at half past eight shows you the same fort in half the time.',
      },
      {
        question: 'Can I still ride an elephant up to Amber Fort?',
        answer:
          'Rides up to the Jaleb Chowk run in the morning only, with a daily limit on trips per animal, and they stop well before the fort closes. In practice that means arriving at eight if it is why you came, and accepting a queue. Most visitors take a jeep instead, which runs all day and is faster. Your guide will tell you what the queue looks like on the day rather than selling you the ride — and will also tell you that walking up through the Jaleb Chowk is free, takes fifteen minutes and is the best approach to the fort.',
      },
    ],
  },

  'city-palace-jaipur': {
    key: 'city-palace-jaipur',
    slug: 'city-palace-jaipur-guide',
    name: 'City Palace Jaipur',
    cityKey: 'jaipur',
    hero: '/images/sightseeing/Jaipur/city_palace.jpg',
    heroAlt: 'The Pritam Niwas Chowk gates at City Palace, Jaipur',
    gallery: [
      { src: '/images/sightseeing/Jaipur/city_palace.jpg', alt: 'City Palace Jaipur courtyard' },
      { src: '/images/sightseeing/Jaipur/jantar_mantar.jpg', alt: 'Jantar Mantar, next door to the palace' },
      { src: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg', alt: 'Hawa Mahal, a few hundred metres away' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, mainly for one reason: the palace sells two tickets and the difference between them is ₹190 for an Indian visitor and ₹700 for a foreign one, with no clear statement at the counter of what the second one buys. A guide who explains that before you queue earns the fee there.',
    whatAGuideDoes: [
      'Explains the two ticket tiers plainly — what the base ticket covers, and whether Chandra Mahal is worth the add-on for you.',
      'Takes the armoury and the textile galleries as collections rather than rooms, and tells you what the two silver urns in the Diwan-i-Khas were made for.',
      'Reads the Pritam Niwas Chowk gates — the four seasonal gates and their iconography — which almost every visitor photographs and nobody explains.',
      'Links the palace to Jantar Mantar next door and the 1727 city grid outside, which together are one story rather than three stops.',
    ],
    skipIf:
      'You are short of time and have already seen Amber. The palace is well labelled by Indian museum standards and a self-guided hour works. The galleries reward a guide; the courtyards do not need one.',
    monumentFacts: {
      entry: { indian: '₹75, plus ₹190 for Chandra Mahal', foreign: '₹300, plus ₹700 for Chandra Mahal', children: '₹50 below 7', camera: '₹50' },
      open: '9:30 AM',
      close: '5:00 PM, last entry 4:30 PM',
      closedOn: 'Holi',
      timeNeeded: '2–3 hours',
      lat: 26.9255, lng: 75.8237,
      source: '/blog/city-palace-jaipur-complete-guide-2026',
    },
    faqs: [
      {
        question: 'What does the extra Chandra Mahal ticket at City Palace include?',
        answer:
          'Chandra Mahal is the seven-storey residential block the Jaipur royal family still occupies, and the add-on — ₹190 for an Indian visitor, ₹700 for a foreign one — buys an escorted walk through several furnished floors of it. The base ticket, ₹75 or ₹300, covers the courtyards, the Mubarak Mahal, the textile and armoury galleries and the Diwan-i-Khas. If you have already seen Amber and Jaigarh and want interiors rather than architecture, Chandra Mahal is the best interior in Jaipur. If this is your only fort-and-palace day, spend the time at Amber instead.',
      },
      {
        question: 'Is a guide allowed inside City Palace Jaipur?',
        answer:
          'Yes — it is a privately managed palace museum rather than an ASI monument, and licensed guides work inside it routinely. The camera charge of ₹50 is separate and applies to you, not the guide. Chandra Mahal, if you take that ticket, is escorted by the palace’s own staff for part of the route, and your guide waits and picks the commentary back up afterwards.',
      },
      {
        question: 'How much time do I need at City Palace?',
        answer:
          'Two hours for the base ticket and three with Chandra Mahal. The constraint is the closing time rather than your stamina: last entry is half past four and the galleries shut at five, so an afternoon that starts after three is a rush. Jantar Mantar is next door and takes another hour, Hawa Mahal is a few hundred metres further and takes one, which makes an afternoon of three stops that works well if you begin at half past one.',
      },
    ],
  },

  'hawa-mahal': {
    key: 'hawa-mahal',
    slug: 'hawa-mahal-guide',
    name: 'Hawa Mahal',
    cityKey: 'jaipur',
    hero: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg',
    heroAlt: 'The 953-window facade of Hawa Mahal, Jaipur',
    gallery: [
      { src: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg', alt: 'Hawa Mahal’s latticed screen from the street' },
      { src: '/images/sightseeing/Jaipur/Johari_bazar.jpg', alt: 'Johari Bazaar, directly below Hawa Mahal' },
      { src: '/images/sightseeing/Jaipur/city_palace.jpg', alt: 'City Palace, a few hundred metres away' },
    ],
    verdict: 'no',
    verdictLine:
      'Not on its own. Hawa Mahal is a facade — a screen wall five storeys high and one room deep, built so that the women of the court could watch the street without being seen. It takes an hour, the inside is largely empty, and there is no commentary here that needs an hour of its own.',
    whatAGuideDoes: [
      'Explains in five minutes what the building actually is, which is the only thing most visitors get wrong: it is a screen, not a palace, and it was built in 1799 for a single purpose.',
      'Tells you where to photograph it from — the rooftop cafe directly opposite, not the gate — which is the question everybody asks.',
      'Folds it into the walled-city walk where it belongs, between the City Palace and Johari Bazaar, rather than treating it as a destination.',
    ],
    skipIf:
      'You are visiting Hawa Mahal alone. Buy the ₹100 or ₹600 ticket, go up for the view through the screens, and spend the money you saved on a guide for Amber instead. Where a guide is worth it is the walled-city half day that includes this, the City Palace, Jantar Mantar and the bazaars.',
    monumentFacts: {
      entry: { indian: '₹100', foreign: '₹600', children: 'Free below 15' },
      open: '9:00 AM',
      close: '5:00 PM',
      closedOn: null,
      timeNeeded: '1 hour',
      lat: 26.9239, lng: 75.8267,
      source: '/blog/hawa-mahal-jaipur-complete-guide-2026',
    },
    faqs: [
      {
        question: 'Do I need a guide at Hawa Mahal?',
        answer:
          'Honestly, no — not for this building alone. It is a one-room-deep screen wall with a ramp to the upper floors and very little inside, and an hour covers it. What is worth a guide is the walled city it sits in: Hawa Mahal, the City Palace, Jantar Mantar and Johari Bazaar are within a few hundred metres of each other and make a half day that a guide genuinely improves. Hiring a guide for Hawa Mahal on its own is not good value and we would rather say so.',
      },
      {
        question: 'Where is the best place to photograph Hawa Mahal?',
        answer:
          'From the rooftop cafes directly across Hawa Mahal Road, which face the screen square on and are at the right height. The frame everyone recognises is taken from there, not from the pavement below and not from inside the building. Morning light, between nine and eleven, puts the sun on the facade; by afternoon it is in shadow. Any guide will tell you this, and it is the single most asked question about the building.',
      },
      {
        question: 'What was Hawa Mahal actually for?',
        answer:
          'It was built in 1799 as a screen for the women of the royal household, who observed purdah and could not appear in public — the 953 small windows let them watch the street, the processions and the bazaar below without being seen from it. The lattice also moves air, which is where the name comes from. It is not a palace and nobody lived in it: it is a viewing gallery attached to the back of the City Palace complex, which is why it is one room deep.',
      },
    ],
  },

  'red-fort': {
    key: 'red-fort',
    slug: 'red-fort-guide',
    name: 'Red Fort',
    cityKey: 'delhi',
    hero: '/images/sightseeing/Delhi/red_fort.jpg',
    heroAlt: 'The Lahori Gate of the Red Fort, Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'Red Fort curtain wall and Lahori Gate' },
      { src: '/images/sightseeing/Delhi/Raj_Ghat.jpg', alt: 'Raj Ghat, a short distance from the fort' },
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb, the earlier Mughal building in Delhi" },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, because most of what made the Red Fort important is no longer standing and a visitor cannot see the gaps. Two-thirds of the palace was demolished after 1857 and replaced with barracks; what you walk through is the surviving third plus a great deal of lawn where the rest was.',
    whatAGuideDoes: [
      'Shows you what is missing: which buildings were demolished after the 1857 rebellion, what the barracks replaced, and what the lawns were.',
      'Explains the Diwan-i-Khas, the Rang Mahal and the Khas Mahal as a connected palace with a water channel running through it, rather than as separate pavilions.',
      'Covers the twentieth century — the 1945 Indian National Army trials held inside the fort, and the Independence Day address from the ramparts — which is why the fort matters politically today.',
      'Points out where the pietra dura panels in the Diwan-i-Khas were, and where the Orpheus plaque went.',
    ],
    skipIf:
      'You have an hour and want the Lahori Gate and the Diwan-i-Aam. For a short visit the fort reads adequately on its own; it is the two-hour visit that needs explaining.',
    monumentFacts: {
      entry: { indian: '₹35', foreign: '₹550', children: 'Free below 15' },
      open: '9:30 AM',
      close: '4:30 PM',
      closedOn: 'Monday',
      timeNeeded: '2–2.5 hours',
      lat: 28.6562, lng: 77.241,
      unesco: true,
      source: '/blog/red-fort-delhi-complete-guide-2026',
      note: 'Sound-and-light show Tue–Sun, 7:30 PM in Hindi and 9:00 PM in English.',
    },
    faqs: [
      {
        question: 'How much is a guide at the Red Fort?',
        answer:
          'Hired by the half or full day rather than per monument: ₹900 for a half day or ₹1,500 for a full day in English, ₹700 and ₹1,200 in Hindi, ₹2,500 to ₹3,000 a day for the foreign languages. Entry is ₹35 for an Indian visitor and ₹550 for a foreign one. An Old Delhi half day normally takes in the fort, the Jama Masjid and Chandni Chowk together, which is how most people buy it.',
      },
      {
        question: 'Is the Red Fort closed on Monday?',
        answer:
          'Yes, all day. So are the Lotus Temple and Akshardham, which is worth knowing before you plan a Monday in Delhi. Qutub Minar, Humayun’s Tomb and India Gate are all open every day, and a Monday itinerary built around those three plus the Mehrauli ruins is a good day rather than a compromise.',
      },
      {
        question: 'Is the Red Fort sound-and-light show worth staying for?',
        answer:
          'It runs Tuesday to Sunday at half past seven in Hindi and nine in English, and it is a separate evening trip rather than something you tack onto a day visit — the fort closes at half past four and you would be going back. If you have an evening free in Delhi it is a reasonable way to spend an hour, in a city with not many other evening options. Your guide can arrange tickets, but will usually tell you the Old Delhi food lanes are the better evening.',
      },
    ],
  },

  'qutub-minar': {
    key: 'qutub-minar',
    slug: 'qutub-minar-guide',
    name: 'Qutub Minar',
    cityKey: 'delhi',
    hero: '/images/sightseeing/Delhi/Outub_Minar.jpg',
    heroAlt: 'Qutub Minar rising above the Mehrauli ruins, Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/Outub_Minar.jpg', alt: 'The fluted shaft of Qutub Minar' },
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb, the later Mughal tomb in Delhi" },
      { src: '/images/sightseeing/Delhi/Lotus Temple.jpg', alt: 'The Lotus Temple, near the Qutub complex' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes — and this is the monument in Delhi where a guide changes the most, because the interesting things are all details you would not notice. The minaret was built in four campaigns and you can see the joins; the mosque beside it is made of dismantled temple columns; the iron pillar has not rusted in sixteen centuries.',
    whatAGuideDoes: [
      'Shows you the four building campaigns in the minaret itself — the change of material, ornament and proportion at each stage, and the storey that collapsed.',
      'Takes you round the Quwwat-ul-Islam mosque and points out the reused temple columns, with the recut carving still legible on them.',
      'Explains the iron pillar’s condition in metallurgical rather than mystical terms, and tells you why it is now fenced.',
      'Covers the rest of the complex, which most visitors miss entirely: the Alai Darwaza, Alauddin’s unfinished minar, and the Ilbari and Tughlaq tombs.',
    ],
    skipIf:
      'Nothing much. The complex is not large and the ticket is ₹35 or ₹550, but it is almost entirely undetailed by signage, and an unguided visit is twenty minutes of photographs.',
    monumentFacts: {
      entry: { indian: '₹35', foreign: '₹550', children: 'Free below 15' },
      open: '7:00 AM',
      close: '5:00 PM',
      closedOn: null,
      timeNeeded: '1.5–2 hours',
      lat: 28.5244, lng: 77.1855,
      unesco: true,
      source: '/blog/qutub-minar-delhi-complete-guide-2026',
    },
    faqs: [
      {
        question: 'Can you climb Qutub Minar?',
        answer:
          'No. The staircase has been closed to the public since a stampede in the staircase in 1981, and it has not reopened. The visit is the complex at ground level — the minaret from outside, the mosque, the iron pillar, the Alai Darwaza and the surrounding tombs — which is an hour and a half and more interesting than the climb would have been. Any guide offering to take you up is not telling you the truth.',
      },
      {
        question: 'Why has the iron pillar not rusted?',
        answer:
          'Because of what it is made of and where it stands. The iron is unusually high in phosphorus and low in sulphur and magnesium, which in Delhi’s climate forms a thin passive layer of iron hydrogen phosphate hydrate on the surface — and that layer, once formed, protects the metal underneath. It is a well-studied piece of fourth-century metallurgy, not a mystery. A guide who tells you it is inexplicable is choosing atmosphere over the much better real answer.',
      },
      {
        question: 'Is the Qutub complex worth as much time as the Red Fort?',
        answer:
          'In our experience, more — and it is a fraction of the size. The Red Fort is a large site of which two-thirds was demolished, so a lot of the visit is lawn. The Qutub complex is a dense half-hectare where four centuries of construction stand side by side and the explanation is physical: you can put your hand on a reused temple column and see the recut carving. If you only have time for one Delhi monument with a guide, this is the one that rewards it.',
      },
    ],
  },

  'humayuns-tomb': {
    key: 'humayuns-tomb',
    slug: 'humayuns-tomb-guide',
    name: "Humayun's Tomb",
    cityKey: 'delhi',
    hero: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg",
    heroAlt: "Humayun's Tomb and its charbagh garden, Nizamuddin, Delhi",
    gallery: [
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb from the charbagh" },
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal, which this building is the prototype for' },
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'The Red Fort, Shah Jahan’s Delhi' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, for one argument that makes the whole building land: this is the Taj Mahal’s prototype, built eighty years earlier, and once you can see what the two have in common and what changed between them, both buildings become legible.',
    whatAGuideDoes: [
      'Makes the Taj comparison properly: the double dome, the high plinth, the four-part garden, the symmetrical plan — and what Shah Jahan’s architects did differently.',
      'Walks you through the charbagh as a designed landscape with a water system, rather than as a lawn around a building.',
      'Takes in Isa Khan’s tomb, which is on the same ticket, pre-dates Humayun’s by twenty years, and is skipped by most visitors.',
      'Explains the restoration — this is one of the most thoroughly restored monuments in India — and what was reconstructed from what evidence.',
    ],
    skipIf:
      'You are going for an hour at golden hour with a camera. It is the most photogenic monument in Delhi and needs no commentary to be that.',
    monumentFacts: {
      entry: { indian: '₹35', foreign: '₹550', saarc: '₹35', children: 'Free below 15', camera: 'Free' },
      open: 'Sunrise (about 6:00 AM)',
      close: 'Sunset (about 6:00 PM)',
      closedOn: null,
      timeNeeded: '1.5–2 hours',
      lat: 28.5933, lng: 77.2507,
      unesco: true,
      source: '/blog/humayuns-tomb-delhi-complete-guide-2026',
      note: "One ticket also admits you to Isa Khan's tomb and the surrounding gardens.",
    },
    faqs: [
      {
        question: 'Is Humayun’s Tomb really the model for the Taj Mahal?',
        answer:
          'It is the building the Taj descends from, and the line is direct rather than inferred. Humayun’s Tomb, finished in the 1570s, established the scheme: a domed mausoleum on a high plinth, bilaterally symmetrical, set at the centre of a four-part charbagh garden divided by water channels, with a double-shell dome over the chamber. The Taj, eighty years later, is that scheme executed in white marble at a riverside rather than a garden centre. Seeing them in the same week, with a guide who makes the comparison explicit, is the single best way to understand either.',
      },
      {
        question: 'Does the ticket include Isa Khan’s tomb?',
        answer:
          'Yes — one ticket, ₹35 or ₹550, covers Humayun’s Tomb, Isa Khan’s tomb and the garden enclosures around them. Isa Khan’s is the first thing you pass and almost everyone walks straight by it: an octagonal walled tomb garden from the 1540s, twenty years older than Humayun’s, built for a nobleman of the Sur dynasty that briefly displaced the Mughals. It takes fifteen minutes and it is the better-preserved of the two gardens.',
      },
      {
        question: 'When is the best time to visit Humayun’s Tomb?',
        answer:
          'Early morning or the last hour before sunset — the complex opens at sunrise and closes at sunset, the red sandstone takes warm light extremely well, and the middle of the day flattens it. Late afternoon in the winter months, between about half past four and six, is the best hour in Delhi for photographs. Camera use is free here, unlike several Jaipur monuments, so there is nothing to pay for the privilege.',
      },
    ],
  },

  'golden-temple': {
    key: 'golden-temple',
    slug: 'golden-temple-guide',
    name: 'Golden Temple',
    cityKey: 'amritsar',
    hero: '/images/sightseeing/Amritsar/Golden_Temple.jpg',
    heroAlt: 'The Harmandir Sahib reflected in the sarovar, Amritsar',
    gallery: [
      { src: '/images/sightseeing/Amritsar/Golden_Temple.jpg', alt: 'The Harmandir Sahib and the causeway' },
      { src: '/images/sightseeing/Amritsar/Jallianwala_Bagh.jpg', alt: 'Jallianwala Bagh, two minutes’ walk away' },
      { src: '/images/sightseeing/Amritsar/Partition_Museum.jpg', alt: 'The Partition Museum in the old Town Hall' },
    ],
    verdict: 'yes',
    verdictLine:
      'Yes, and for an unusual reason: entry is free, the complex offers no commentary of its own in any language, and there is almost no signage. Everything a visitor needs to know here — the conduct, the theology, what is happening at any given hour — has to come from a person.',
    whatAGuideDoes: [
      'Gives you the conduct before the gate rather than after: head covered, shoes and socks at the free deposit, the water channel, and where photography stops.',
      'Explains what a gurdwara is and is not, which matters more here than anywhere else in India — no idol, no clergy, no service, a book at the centre and continuous singing of it.',
      'Times the visit around what is actually happening: the palki procession at dawn and dusk, the causeway queue, the aarti.',
      'Takes you into the langar, shows you the kitchen, and explains the institution rather than presenting it as a free meal.',
    ],
    skipIf:
      'Nothing. This is the monument on the list with the least information available on site and the most conduct a visitor can get wrong without meaning to.',
    monumentFacts: {
      entry: { indian: 'Free', foreign: 'Free', children: 'Free' },
      open: '24 hours',
      close: '24 hours',
      closedOn: null,
      timeNeeded: '3–4 hours',
      lat: 31.62, lng: 74.8765,
      source: '/blog/golden-temple-amritsar-complete-guide-2026',
      note: 'Heads must be covered and shoes left at the free deposit. The langar serves free meals around the clock. Photography is permitted on the parikrama but not inside the sanctum.',
    },
    faqs: [
      {
        question: 'Is there an entry fee at the Golden Temple?',
        answer:
          'None, at any hour, for anyone. There is no ticket, no foreign-visitor rate, no camera charge on the parikrama and no charge for the langar — that is the institution rather than a concession, and it follows from the theology. The shoe deposit and the head scarves are also free. The only money you will spend here is a guide, if you book one, and whatever you choose to give at the donation counters, which nobody will ask you for.',
      },
      {
        question: 'Do I need a guide if entry is free?',
        answer:
          'This is the monument on our list where we would most strongly say yes, and it has nothing to do with the ticket. The complex provides no commentary in any language and barely any signage: the conduct rules are unposted, the categories are unexplained, and what is happening at any given moment — the palki procession, which aarti is being sung, what the Akal Takht facing the shrine is for — is invisible to a visitor. Without that, the Golden Temple is a very beautiful building and an hour. With it, it is the three hours it deserves.',
      },
      {
        question: 'What should I wear and what are the rules?',
        answer:
          'Heads must be covered by everyone — scarves are given out free at the entrance if you have not brought one. Shoes and socks come off at the free deposit and you walk through a shallow water channel before entering the complex. Dress modestly; there is no stricter code than that. Photography is fine on the parikrama around the water and not permitted inside the sanctum. Alcohol and tobacco are not permitted anywhere in the complex. A guide covers all of it before you reach the gate, which is the point of having one here.',
      },
      {
        question: 'When is the best time to visit the Golden Temple?',
        answer:
          'Dawn, for the palki procession when the Guru Granth Sahib is carried into the sanctum, and because the parikrama is nearly empty at five in the morning and a slow-moving crowd by ten. The second-best hour is the corresponding evening procession. The complex is open twenty-four hours and is genuinely worth seeing twice in one day — many visitors do dawn and then return after dark, when the gold is lit and reflected in the water.',
      },
    ],
  },

  'india-gate': {
    key: 'india-gate',
    slug: 'india-gate-guide',
    name: 'India Gate',
    cityKey: 'delhi',
    hero: '/images/sightseeing/Delhi/India_Gate.jpg',
    heroAlt: 'India Gate war memorial on Kartavya Path, New Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/India_Gate.jpg', alt: 'India Gate at dusk' },
      { src: '/images/sightseeing/Delhi/Raj_Ghat.jpg', alt: 'Raj Ghat, a short drive away' },
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'The Red Fort, the other end of Delhi’s history' },
    ],
    verdict: 'no',
    verdictLine:
      'No. India Gate is a war memorial on a ceremonial axis, free to approach, open at all hours, and it takes about an hour of which fifty minutes is walking and looking. There is nothing here a guide needs to get you past and no ticket to decide about.',
    whatAGuideDoes: [
      'Explains in five minutes what the memorial actually is — the names of some 13,000 Indian and British soldiers of the First World War and the Third Anglo-Afghan War, carved on the arch itself.',
      'Points out what changed in 2022, when the Amar Jawan Jyoti flame was merged into the National War Memorial a few hundred metres away, because most material online still describes the old arrangement.',
      'Sets it in the imperial plan — Lutyens, the 1911 transfer of the capital, and the axis running to Rashtrapati Bhavan — which is the only part that genuinely needs explaining.',
    ],
    skipIf:
      'You are visiting India Gate on its own. Drive past it in the evening when it is lit, walk the lawns for half an hour, and spend the guide fee on Qutub Minar or Humayun’s Tomb instead. Where a guide earns it is the full Delhi day this sits at the end of.',
    monumentFacts: {
      entry: { indian: 'Free', foreign: 'Free' },
      open: '24 hours',
      close: '24 hours',
      closedOn: null,
      timeNeeded: '1 hour',
      lat: 28.6129, lng: 77.2295,
      source: '/blog/india-gate-delhi-complete-guide-2026',
      note: 'Best in the evening, when the arch is lit and the lawns fill with people. No ticket at any hour.',
    },
    faqs: [
      {
        question: 'Is there an entry fee at India Gate?',
        answer:
          'None, at any hour. It is an open memorial on a public axis with no ticket, no gate and no camera charge. The adjacent National War Memorial is also free. Anyone selling you a ticket is selling you something that does not exist.',
      },
      {
        question: 'Do I need a guide at India Gate?',
        answer:
          'Not for this monument alone, and we would rather say so. It is an arch with inscribed names on a ceremonial avenue, and an hour covers it. What is worth a guide is the Delhi day this belongs at the end of — the Red Fort, Humayun’s Tomb and Qutub Minar are where a licensed guide changes what you get, and India Gate is the evening stop on the way back.',
      },
      {
        question: 'When is the best time to visit India Gate?',
        answer:
          'Early evening, after about five o’clock, when the arch is floodlit and the lawns fill up with families and ice-cream sellers. It is one of the few places in Delhi that is more interesting at night than in daylight, and it is open twenty-four hours, so there is no closing time to work around.',
      },
    ],
  },

  'lotus-temple': {
    key: 'lotus-temple',
    slug: 'lotus-temple-guide',
    name: 'Lotus Temple',
    cityKey: 'delhi',
    hero: '/images/sightseeing/Delhi/Lotus Temple.jpg',
    heroAlt: 'The marble petals of the Lotus Temple, Bahapur, New Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/Lotus Temple.jpg', alt: 'The Lotus Temple’s twenty-seven marble petals' },
      { src: '/images/sightseeing/Delhi/Akshardham_Temple.jpg', alt: 'Akshardham, Delhi’s other modern temple complex' },
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb, fifteen minutes away" },
    ],
    verdict: 'no',
    verdictLine:
      'No, and the building itself rather makes the point. It is a Bahá’í House of Worship: no idol, no clergy, no sermon and no ritual, with a central hall kept deliberately silent and open to people of every faith. There is nothing to interpret inside, because the interior is intentionally empty of imagery.',
    whatAGuideDoes: [
      'States the one thing almost everyone gets wrong before you go in: this is not a Hindu temple and it is not a tourist attraction with a faith attached — it is one of a handful of Bahá’í Houses of Worship worldwide, and the silence inside is the practice rather than a rule for visitors.',
      'Explains the architecture: twenty-seven free-standing marble petals in nine groups of three, which is why it reads as a lotus from every angle, and the nine doors that follow the Bahá’í number.',
      'Handles the practical side — shoes off at the entrance, bags deposited, queue timing, and the Monday closure that catches people out.',
    ],
    skipIf:
      'Almost always. Buy nothing, walk in, take your shoes off, sit in the hall for ten minutes, and leave. It is free, it takes forty-five minutes, and the experience is designed to need no mediation. Keep the guide for the Delhi monuments that reward one.',
    monumentFacts: {
      entry: { indian: 'Free', foreign: 'Free' },
      open: '9:00 AM',
      close: '5:30 PM',
      closedOn: 'Monday',
      timeNeeded: '45 minutes to 1 hour',
      lat: 28.5535, lng: 77.2588,
      source: '/blog/lotus-temple-delhi-complete-guide-2026',
      note: 'Shoes are left at the entrance and the central hall is kept silent. No photography inside the prayer hall.',
    },
    faqs: [
      {
        question: 'Is the Lotus Temple a Hindu temple?',
        answer:
          'No. It is a Bahá’í House of Worship — a separate religion, with no images, no clergy and no ritual service. The central hall holds nothing but seating and silence, and it is open to people of any faith or none. The lotus form is used because it carries meaning across several Indian traditions, not because the building belongs to one of them.',
      },
      {
        question: 'Do I need a guide at the Lotus Temple?',
        answer:
          'Honestly, no. Entry is free, the visit is forty-five minutes, and the interior is deliberately without imagery to interpret. The useful information is practical — it closes on Mondays, shoes come off at the entrance, and there is no photography in the prayer hall. A guide on a Delhi day will cover all that in two minutes on the way there.',
      },
      {
        question: 'Is the Lotus Temple closed on any day?',
        answer:
          'Mondays, all day. So are the Red Fort and Akshardham, which is worth knowing before you plan a Monday in Delhi — a Monday itinerary built around Qutub Minar, Humayun’s Tomb and the Mehrauli ruins is a good day rather than a compromise.',
      },
    ],
  },

  'akshardham': {
    key: 'akshardham',
    slug: 'akshardham-guide',
    name: 'Akshardham',
    cityKey: 'delhi',
    hero: '/images/sightseeing/Delhi/Akshardham_Temple.jpg',
    heroAlt: 'The Akshardham temple complex beside the Yamuna, Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/Akshardham_Temple.jpg', alt: 'Akshardham’s carved sandstone and marble mandir' },
      { src: '/images/sightseeing/Delhi/Lotus Temple.jpg', alt: 'The Lotus Temple, Delhi’s other modern place of worship' },
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'The Red Fort, the Mughal end of Delhi' },
    ],
    verdict: 'no',
    verdictLine:
      'No — and here it is not a judgement about value but about access. Akshardham runs its own visitor operation, does not admit phones or cameras, and does not work like a monument an outside guide walks you through. The complex provides its own exhibition commentary, and that is the commentary you will get.',
    whatAGuideDoes: [
      'Tells you the thing that actually ruins visits here: phones, cameras and bags are not admitted, the deposit queue is slow, and you should plan to leave everything in the car.',
      'Gets the time budget right. Four to five hours with the exhibitions, which is why Akshardham does not fit into a day that also covers Old Delhi — a fact worth knowing before you build the itinerary rather than at two in the afternoon.',
      'Explains what you are choosing between: the mandir alone is free and takes about an hour; the exhibitions are ₹260 and are the bulk of the time; the musical fountain is ₹110 and runs after sunset.',
    ],
    skipIf:
      'Any day that also includes the Red Fort and Chandni Chowk. Akshardham is a half day in its own right. If you have a spare afternoon in Delhi and want the modern stone-carving tradition rather than the Mughal one, go — and go without a guide, because the complex runs its own.',
    monumentFacts: {
      entry: {
        indian: 'Mandir free; exhibitions ₹260 adult, ₹210 senior, ₹160 child 4–11',
        foreign: 'Mandir free; exhibitions ₹260 adult, ₹210 senior, ₹160 child 4–11',
        children: '₹160 (4–11); under 4 free',
      },
      open: '10:00 AM',
      close: 'Last entry 6:30 PM',
      closedOn: 'Monday',
      timeNeeded: '4–5 hours with the exhibitions',
      lat: 28.6127, lng: 77.2773,
      source: '/blog/akshardham-temple-delhi-guide-2026',
      note: 'Phones, cameras and bags are not admitted — leave them in the car. Musical fountain ₹110 adult and ₹80 child, about 7:30 PM depending on the season.',
    },
    faqs: [
      {
        question: 'Can my tour guide come into Akshardham with me?',
        answer:
          'Akshardham operates its own access arrangements and its own exhibition commentary, and it is not a monument an outside licensed guide conducts you around in the way the Red Fort or Qutub Minar is. Plan on the complex providing the interpretation. What a guide is genuinely useful for is everything before the gate: the phone and camera ban, the deposit queue, and whether this fits your day at all.',
      },
      {
        question: 'How much does Akshardham cost?',
        answer:
          'The mandir itself is free. The exhibitions are ₹260 for an adult, ₹210 for a senior and ₹160 for a child aged four to eleven, and they are what the four to five hours are for. The musical fountain is ₹110 for an adult and ₹80 for a child, and runs after sunset at around half past seven depending on the season.',
      },
      {
        question: 'Why can I not take my phone into Akshardham?',
        answer:
          'It is the complex’s own security rule and it is strictly enforced — phones, cameras and bags all go into a deposit before you enter. There is no photography anywhere inside. The practical consequence is that you should leave everything in the car rather than queue twice, and that this is not a visit you will come away with pictures from.',
      },
      {
        question: 'Is Akshardham worth half a day?',
        answer:
          'If the modern Indian stone-carving tradition interests you, yes — it is a genuinely enormous piece of hand-carved sandstone and marble work completed in 2005, and the scale is the point. If you have two days in Delhi and want the Mughal and Sultanate city, spend them on the Red Fort, Humayun’s Tomb and Qutub Minar instead. Four hours is four hours.',
      },
    ],
  },
};

export function getMonumentGuide(key) {
  return MONUMENT_GUIDES[key] || null;
}

export function getMonumentGuideBySlug(slug) {
  return Object.values(MONUMENT_GUIDES).find((m) => m.slug === slug) || null;
}

export function allMonumentGuides() {
  return MONUMENT_GUIDE_ORDER.map((k) => MONUMENT_GUIDES[k]);
}

/** The city record a monument belongs to, for cross-linking. */
export function monumentCity(key) {
  const m = getMonumentGuide(key);
  return m ? GUIDE_CITIES[m.cityKey] : null;
}

export const MONUMENT_GUIDE_SLUGS = MONUMENT_GUIDE_ORDER.map((k) => MONUMENT_GUIDES[k].slug);

export default MONUMENT_GUIDES;
