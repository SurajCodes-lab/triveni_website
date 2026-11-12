// Destination photography for the */-trip-cost-from-delhi family.
//
// TripCostClient has always accepted a `media` prop and rendered a hero
// behind its amber wash; no page ever passed one, so all 23 rendered no
// imagery at all. Filenames below were listed from the directories, not
// constructed: the repository spelling is inconsistent and Windows will
// happily resolve a wrong-case path that 404s on the Linux server.
const TRIP_COST_HERO = {
  'agra': { src: '/images/sightseeing/Agra/Agra_Hero_section.jpg', alt: 'Agra — trip cost from Delhi' },
  'amritsar': { src: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg', alt: 'Amritsar — trip cost from Delhi' },
  'ayodhya': { src: '/images/sightseeing/Ayodhya/Ayodhya_Hero_section.jpg', alt: 'Ayodhya — trip cost from Delhi' },
  'chandigarh': { src: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg', alt: 'Chandigarh — trip cost from Delhi' },
  'dehradun': { src: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg', alt: 'Dehradun — trip cost from Delhi' },
  'dharamshala': { src: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg', alt: 'Dharamshala — trip cost from Delhi' },
  'haridwar': { src: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg', alt: 'Haridwar — trip cost from Delhi' },
  'jaipur': { src: '/images/sightseeing/Jaipur/jaipur_hero_section.jpg', alt: 'Jaipur — trip cost from Delhi' },
  'jaisalmer': { src: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg', alt: 'Jaisalmer — trip cost from Delhi' },
  'jim-corbett': { src: '/images/sightseeing/Jim_Corbett/Jim_corbett_hero_section.jpg', alt: 'Jim Corbett — trip cost from Delhi' },
  'jodhpur': { src: '/images/sightseeing/Jodhpur/Jodhpur_Hero_section.jpg', alt: 'Jodhpur — trip cost from Delhi' },
  'kashmir': { src: '/images/sightseeing/Kashmir_Valley/Kashmir_Valley_hero_section.jpg', alt: 'Kashmir — trip cost from Delhi' },
  'kasol': { src: '/images/sightseeing/Kasol/Kasol_hero_section.jpg', alt: 'Kasol — trip cost from Delhi' },
  'leh-ladakh': { src: '/images/sightseeing/Ladakh/Ladakh_hero_section.jpg', alt: 'Leh Ladakh — trip cost from Delhi' },
  'lucknow': { src: '/images/sightseeing/Lucknow/Lucknow_hero_section.jpg', alt: 'Lucknow — trip cost from Delhi' },
  'manali': { src: '/images/sightseeing/Manali/Manali_hero_section.jpg', alt: 'Manali — trip cost from Delhi' },
  'mussoorie': { src: '/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg', alt: 'Mussoorie — trip cost from Delhi' },
  'nainital': { src: '/images/sightseeing/Nainital/Nainital_hero_section.jpg', alt: 'Nainital — trip cost from Delhi' },
  // The Ajmer_Pushkar folder's only *hero*-named file is the Ajmer dargah, so
  // auto-discovery picked a photograph of the wrong town. Pinned to Pushkar.
  'pushkar': { src: '/images/sightseeing/Ajmer_Pushkar/Pushkar_Lake_Ghats.jpg', alt: 'Pushkar lake and ghats — trip cost from Delhi' },
  'rishikesh': { src: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg', alt: 'Rishikesh — trip cost from Delhi' },
  'shimla': { src: '/images/sightseeing/Shimla/shimla_hero_section.jpg', alt: 'Shimla — trip cost from Delhi' },
  'udaipur': { src: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg', alt: 'Udaipur — trip cost from Delhi' },
  'varanasi': { src: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg', alt: 'Varanasi — trip cost from Delhi' },
};

/** Hero media for a trip-cost page, or undefined when none is mapped. */
export function getTripCostMedia(slug) {
  const hero = TRIP_COST_HERO[slug];
  return hero ? { hero } : undefined;
}

export default TRIP_COST_HERO;
