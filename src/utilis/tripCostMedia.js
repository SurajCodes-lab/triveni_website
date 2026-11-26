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

  // Added for the /trip-cost/[route] corridor family, whose destinations are
  // not all in the 23-city standalone set above. These five are the ones that
  // have photography in the repository; every filename here was listed from
  // the directory rather than guessed, because the spelling is inconsistent
  // (mathura and mount_abu are lower case, the rest are not) and Windows will
  // resolve a wrong-case path that 404s on the Linux server.
  //
  // Ajmer points at the dargah deliberately. That is the right photograph for
  // Ajmer and the wrong one for Pushkar, which is why Pushkar above is pinned
  // to its own lake rather than left to pick the only *hero*-named file in the
  // shared Ajmer_Pushkar folder.
  'delhi': { src: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', alt: 'Delhi' },
  'mathura': { src: '/images/sightseeing/Mathura/mathura_hero_section.jpg', alt: 'Mathura' },
  'ajmer': { src: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg', alt: 'Ajmer Sharif Dargah' },
  'ahmedabad': { src: '/images/sightseeing/Ahmedabad/Ahmedabad_hero_section.jpg', alt: 'Ahmedabad' },
  'mount-abu': { src: '/images/sightseeing/Mount_Abu/mount_abu_hero_section.jpg', alt: 'Mount Abu' },

  // Added for the places-to-visit-near-* pages, which cover a wider set of
  // cities than the corridor families do.
  'bikaner': { src: '/images/sightseeing/Bikaner/Bikaner_hero_section.jpg', alt: 'Bikaner' },
  'dalhousie': { src: '/images/sightseeing/Dalhousie/dalhousie_hero_section.jpg', alt: 'Dalhousie' },
  'prayagraj': { src: '/images/sightseeing/Prayagraj/Prayagraj_hero_section.jpg', alt: 'Prayagraj' },
  'ranthambore': { src: '/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg', alt: 'Ranthambore' },
  'srinagar': { src: '/images/sightseeing/Srinagar/Srinagar_hero_section.jpg', alt: 'Srinagar' },
  // Mathura_Vrindavan is a shared folder and its only *hero*-named file covers
  // both towns, which is the same trap that once put the Ajmer dargah on two
  // Pushkar pages. ISKCON Vrindavan is unambiguously Vrindavan, so it is used
  // rather than the shared hero. Mathura keeps its own file above.
  'vrindavan': { src: '/images/sightseeing/Mathura_Vrindavan/ISKCON_Vrindavan.jpg', alt: 'ISKCON temple, Vrindavan' },

  // These five have no photography of their own in the repository, and the
  // entry points at the place the page is actually about rather than leaving
  // the page blank.
  //
  // McLeodganj is a part of Dharamshala, a few kilometres up the hill, so that
  // is the same place and not a substitution. The three NCR towns list Delhi
  // and NCR destinations on their pages, which is what the photograph shows —
  // the alt text says Delhi and the NCR rather than naming the town, because
  // this is not a picture of Noida.
  'mcleodganj': { src: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg', alt: 'Dharamshala, below McLeodganj' },
  'faridabad': { src: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', alt: 'Delhi and the NCR' },
  'ghaziabad': { src: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', alt: 'Delhi and the NCR' },
  'noida': { src: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', alt: 'Delhi and the NCR' },
  'gurgaon': { src: '/images/sightseeing/Delhi/Delhi_hero_section.jpg', alt: 'Delhi and the NCR' },
};

/**
 * Hero photograph for a city, by its lowercase-hyphen slug.
 *
 * The map above started as trip-cost photography but it is really a city photo
 * index, and a second family needs the same thing: the 14
 * /tourist-attractions/[city] pages carried one generic `tourist-bg.jpg` as a
 * CSS background for every city, so Varanasi and Shimla showed the same
 * picture — and a CSS background is neither indexable as an image nor usable as
 * the page's largest paintable element.
 *
 * Exported separately from getTripCostMedia so that caller gets the raw
 * {src, alt} and can write its own alt text, rather than inheriting the
 * "trip cost from Delhi" wording baked into the entries above.
 */
export function getCityHeroImage(citySlug) {
  const key = String(citySlug || '').toLowerCase().trim().replace(/\s+/g, '-');
  const hero = TRIP_COST_HERO[key];
  return hero ? { src: hero.src } : null;
}

/** Hero media for a trip-cost page, or undefined when none is mapped. */
export function getTripCostMedia(slug) {
  const hero = TRIP_COST_HERO[slug];
  return hero ? { hero } : undefined;
}

/**
 * Hero media for a corridor trip-cost page, e.g. "chandigarh-to-manali".
 *
 * All 44 pages in that family rendered no photograph at all. Note that there
 * are TWO components called TripCostClient: `components/tripcost/` serves the
 * 23 standalone pages and has always taken a `media` prop, while
 * `components/trip-cost/` serves this corridor family and did not take one
 * until it was added alongside this helper. Passing media to the corridor
 * family before that would have silently done nothing.
 *
 * The destination is what the page is about, so it is tried first. Where the
 * repository has no photography for it -- Noida, Meerut, Karnal, Moradabad and
 * the Statue of Unity have no directory at all -- the origin is used instead,
 * which still shows the reader somewhere on their journey. If neither is
 * mapped the page renders as it does today, with no hero, rather than showing
 * a photograph of the wrong place.
 */
export function getCorridorTripCostMedia(slug, { origin, destination } = {}) {
  const parts = String(slug || '').split('-to-');
  if (parts.length !== 2) return undefined;
  const [from, to] = parts;

  const pick = TRIP_COST_HERO[to]
    ? { key: to, name: destination, hero: TRIP_COST_HERO[to] }
    : TRIP_COST_HERO[from]
      ? { key: from, name: origin, hero: TRIP_COST_HERO[from] }
      : null;
  if (!pick) return undefined;

  // The stored alt text is written for the standalone "trip cost from Delhi"
  // pages and would be wrong on a corridor that starts somewhere else, so the
  // alt is rebuilt from the place name this page is actually about.
  const place = pick.name
    || pick.key.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const label = origin && destination ? `${origin} to ${destination}` : 'this route';
  return { hero: { src: pick.hero.src, alt: `${place} — trip cost for ${label} by cab` } };
}

export default TRIP_COST_HERO;
