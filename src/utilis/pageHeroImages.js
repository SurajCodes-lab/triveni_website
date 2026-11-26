/**
 * Hero photographs for the standalone landing pages.
 *
 * These pages are hand-built one at a time rather than generated from a
 * template, so none of the family-level photo work reached them and they
 * rendered no photograph at all.
 *
 * THE RULE USED FOR CHOOSING EACH ONE
 * -----------------------------------
 * A photograph of the destination where the repository has one. Where it does
 * not, a photograph of the VEHICLE — never a different destination dressed up
 * as this one. A page about a family trip to Auli shows the car it is sold
 * with, not a picture of some other hill town, because a reader cannot tell
 * the second case from a lie. The site has made that mistake once already,
 * when a shared Ajmer/Pushkar folder put the Ajmer dargah on two Pushkar pages.
 *
 * Where the substitution is defensible it is because the place is genuinely
 * the same place: McLeodganj is a part of Dharamshala, and the NCR pages list
 * destinations around Delhi.
 *
 * Every path here was listed from the directory, not constructed. The spelling
 * is inconsistent across folders — Amristar_hero_section.jpg is misspelled in
 * the repository, mathura and shimla are lower case where others are not — and
 * Windows resolves a wrong-case path that returns 404 from the Linux server.
 */

const S = '/images/sightseeing';

/** The fleet line-up: sedan, Ertiga, Innova and a tempo traveller. */
export const FLEET = {
  src: '/images/home/Triveni_Cabs_Desktop.webp',
  alt: 'The Triveni Cabs fleet — sedan, Ertiga, Innova and tempo traveller',
};

const HERO = {
  // ---- Agra and the Taj ---------------------------------------------------
  'agra-day-trip-from-delhi': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'same-day-agra-tour-from-delhi': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'same-day-taj-mahal-tour': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'sunrise-taj-mahal-tour-from-delhi': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal at sunrise, Agra'],
  'taj-mahal-private-tour-from-delhi': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'taj-mahal-tour-from-delhi': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'moonlight-taj-mahal-tour': [`${S}/Agra/Agra_Hero_section.jpg`, 'The Taj Mahal, Agra'],
  'golden-triangle-english-speaking-driver': [`${S}/Golden_Triangle/Golden_triangle_hero_section.jpg`, 'Delhi, Agra and Jaipur — the Golden Triangle'],

  // ---- Ayodhya and pilgrimage --------------------------------------------
  'ayodhya-ram-mandir-tour-from-agra': [`${S}/Ayodhya/Ayodhya_Hero_section.jpg`, 'Ayodhya'],
  'ayodhya-ram-mandir-tour-from-delhi': [`${S}/Ayodhya/Ayodhya_Hero_section.jpg`, 'Ayodhya'],
  'ayodhya-ram-mandir-tour-from-lucknow': [`${S}/Ayodhya/Ayodhya_Hero_section.jpg`, 'Ayodhya'],
  'prayagraj-sangam-tour': [`${S}/Prayagraj/Prayagraj_hero_section.jpg`, 'The Sangam at Prayagraj'],
  'char-dham-yatra-by-tempo-traveller': [`${S}/Char_Dham/Chardham_hero_section.jpg`, 'The Char Dham circuit'],
  'char-dham-yatra-taxi-fare-from-haridwar': [`${S}/Char_Dham/Chardham_hero_section.jpg`, 'The Char Dham circuit'],
  'kanwar-yatra-cab-haridwar': [`${S}/Haridwar/Haridwar_hero_section.jpg`, 'Har Ki Pauri, Haridwar'],
  'uttarakhand-spiritual-circuit-tour': [`${S}/Haridwar/Haridwar_hero_section.jpg`, 'Haridwar on the Uttarakhand circuit'],
  'pilgrimage-cabs': [`${S}/Char_Dham/Chardham_hero_section.jpg`, 'The Char Dham pilgrimage circuit'],

  // ---- Rajasthan ----------------------------------------------------------
  '5-day-rajasthan-road-trip-jaipur-udaipur-jodhpur': [`${S}/Udaipur/Udaipur_hero_section.jpg`, 'Udaipur, on the Rajasthan circuit'],
  'rajasthan-desert-circuit-tour': [`${S}/Jaisalmer/Jaisalmer_hero_section.jpg`, 'Jaisalmer, in the Thar desert'],
  'rajasthan-trip-cost-budget': [`${S}/Jaipur/jaipur_hero_section.jpg`, 'Jaipur, Rajasthan'],

  // ---- Hills --------------------------------------------------------------
  '7-day-himachal-tour-by-car': [`${S}/Manali/Manali_hero_section.jpg`, 'Manali, Himachal Pradesh'],
  'spiti-valley-road-trip-from-delhi': [`${S}/Spiti_Valley/Spiti_Valley_hero_section.jpg`, 'Spiti Valley'],
  'kashmir-road-trip-from-delhi': [`${S}/Kashmir_Valley/Kashmir_Valley_hero_section.jpg`, 'The Kashmir valley'],
  'honeymoon-trip-cost-shimla-manali': [`${S}/Shimla/shimla_hero_section.jpg`, 'Shimla'],
  '10-day-north-india-road-trip': [`${S}/Golden_Triangle/Golden_triangle_hero_section.jpg`, 'North India by road'],
  'india-road-trip-guide-for-tourists': [`${S}/Golden_Triangle/Golden_triangle_hero_section.jpg`, 'North India by road'],

  // ---- Chandigarh ---------------------------------------------------------
  'chandigarh-rock-garden-guide': [`${S}/Chandigarh/Chandigarh_hero_section.jpg`, 'Chandigarh'],
  // Names Chandigarh in its own title, so this is one of the two places the
  // page is actually comparing rather than a stand-in.
  'chandigarh-vs-mohali': [`${S}/Chandigarh/Chandigarh_hero_section.jpg`, 'Chandigarh'],

  // ---- Weekend getaways, by the city they start from ----------------------
  'weekend-getaways-from-delhi-by-car': [`${S}/Delhi/Delhi_hero_section.jpg`, 'Delhi'],
  'weekend-getaways-from-chandigarh-by-car': [`${S}/Chandigarh/Chandigarh_hero_section.jpg`, 'Chandigarh'],
  'weekend-getaways-from-jaipur-by-car': [`${S}/Jaipur/jaipur_hero_section.jpg`, 'Jaipur'],
  'weekend-getaways-from-noida-by-car': [`${S}/Delhi/Delhi_hero_section.jpg`, 'Delhi and the NCR'],
  'weekend-getaways-from-udaipur-by-car': [`${S}/Udaipur/Udaipur_hero_section.jpg`, 'Udaipur'],

  // ---- NCR and McLeodganj -------------------------------------------------
  // McLeodganj is a part of Dharamshala, so this is the same place and not a
  // substitution. The NCR pages list destinations around Delhi.
  'places-to-visit-near-mcleodganj': [`${S}/Dharamshala/Dharamshala_hero_section.jpg`, 'Dharamshala, above which McLeodganj sits'],
  'places-to-visit-near-faridabad': [`${S}/Delhi/Delhi_hero_section.jpg`, 'Delhi and the NCR'],
  'places-to-visit-near-ghaziabad': [`${S}/Delhi/Delhi_hero_section.jpg`, 'Delhi and the NCR'],
  'places-to-visit-near-noida': [`${S}/Delhi/Delhi_hero_section.jpg`, 'Delhi and the NCR'],

  // ---- Vehicle comparisons: show the vehicle ------------------------------
  '12-seater-vs-17-seater-tempo': ['/images/tempo/17_seater.jpg', 'A 17-seater tempo traveller'],
  'force-urbania-vs-tempo-traveller': ['/images/tempo/12_seater.jpg', 'A 12-seater tempo traveller'],
  'maharaja-tempo-traveller-vs-urbania': ['/images/tempo/16_seater.jpg', 'A 16-seater tempo traveller'],
  'tempo-traveller-vs-mini-bus': ['/images/bus/25_SEATER_BUS.jpg', 'A 25-seater mini bus'],
  'bus-vs-tempo-for-wedding': ['/images/bus/35_SEATER_BUS.jpg', 'A 35-seater coach'],

  // ---- Services: show the car, because that is what is being sold ---------
  'full-day-cab-rental': ['/images/car/swift_dzire.jpg', 'A Swift Dzire with chauffeur'],
  'half-day-cab-rental': ['/images/car/swift_dzire.jpg', 'A Swift Dzire with chauffeur'],
  'self-drive-vs-driver-cab-delhi': ['/images/car/swift_dzire.jpg', 'A Swift Dzire with chauffeur'],
  'private-driver-hire-india': ['/images/car/innova_crysta.jpg', 'A Toyota Innova Crysta with chauffeur'],
  'wheelchair-accessible-cab': ['/images/car/ertiga.jpg', 'A Maruti Ertiga, used for accessible transfers'],
  'women-safety-cab-service': ['/images/car/swift_dzire.jpg', 'A Swift Dzire with chauffeur'],
  'safe-travel-india-for-tourists': ['/images/car/innova_crysta.jpg', 'A Toyota Innova Crysta with chauffeur'],
  'corporate-cab-vs-aggregators': ['/images/car/innova_crysta.jpg', 'A Toyota Innova Crysta with chauffeur'],

  // ---- Destinations with no photograph in the repository ------------------
  // Auli, Chopta, Jibhi and the Tirthan valley have no folder. These pages
  // show the vehicle rather than a photograph of a different hill town.
  'family-trip-auli-from-delhi': ['/images/car/innova_crysta.jpg', 'A Toyota Innova Crysta, used for hill trips'],
  'family-trip-chopta-from-delhi': ['/images/car/innova_crysta.jpg', 'A Toyota Innova Crysta, used for hill trips'],
  'friends-trip-jibhi': ['/images/car/ertiga.jpg', 'A Maruti Ertiga, used for hill trips'],
  'friends-trip-tirthan-valley': ['/images/car/ertiga.jpg', 'A Maruti Ertiga, used for hill trips'],
};

/**
 * Hero photograph for a standalone landing page.
 *
 * Falls back to the fleet line-up. Utility pages — the FAQ, pricing, the fare
 * calculator, the trust and reviews pages, the quote form — have no
 * destination and no single vehicle, and the fleet is the honest answer for
 * them rather than an arbitrary city.
 */
export function getPageHero(slug) {
  const hit = HERO[String(slug || '').replace(/^\/+|\/+$/g, '')];
  return hit ? { src: hit[0], alt: hit[1] } : FLEET;
}

export default HERO;
