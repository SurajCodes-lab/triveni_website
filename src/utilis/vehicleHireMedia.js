/**
 * Photography for the /vehicles/[slug] hire pages.
 *
 * WHY THIS EXISTS
 * ---------------
 * /vehicles/[slug] renders one of two components. Five legacy category slugs
 * (sedan, suv, tempo-traveller, luxury-bus, bus) go to VehicleDetails, which
 * has a full image gallery. The thirteen newer slugs go to VehicleHireClient,
 * which had no imagery at all — so thirteen pages selling a specific vehicle
 * never showed the vehicle.
 *
 * WHERE THERE IS NO PHOTOGRAPH OF THE VEHICLE
 * -------------------------------------------
 * Two of these — the XUV700 and the electric car — have no photograph anywhere
 * in the repository. They show the fleet line-up, and the alt text says the
 * fleet rather than naming a vehicle that is not in the picture.
 *
 * That distinction matters. `car/premium_suv.jpg` would have sat plausibly on
 * the XUV700 page while being a photograph of something else entirely, which
 * tells a customer they are booking a vehicle we have not shown them. This
 * site has made that mistake once already, when a shared Ajmer/Pushkar folder
 * put the Ajmer dargah on two Pushkar pages. A labelled fleet photograph is
 * honest; a specific wrong vehicle is not.
 *
 * Both remain on the list for the next photo shoot.
 *
 * Every path below was listed from the directory and confirmed to exist. The
 * bus filenames are upper case and the tempo ones are not; Windows resolves a
 * wrong-case path that returns 404 from the Linux server.
 */
const VEHICLE_HERO = {
  'swift-dzire': {
    src: '/images/car/swift_dzire.jpg',
    alt: 'Maruti Swift Dzire sedan with chauffeur',
  },
  'ertiga': {
    src: '/images/car/ertiga.jpg',
    alt: 'Maruti Ertiga seven-seater with chauffeur',
  },
  'innova-crysta': {
    src: '/images/car/innova_crysta.jpg',
    alt: 'Toyota Innova Crysta with chauffeur',
  },
  'luxury-car-rental': {
    src: '/images/car/premium_suv.jpg',
    alt: 'Premium SUV from the luxury rental fleet',
  },
  'vintage-car-rental': {
    src: '/images/wedding/vintage_car.jpg',
    alt: 'Vintage car dressed for a wedding',
  },
  // The deluxe tempo is quoted from the 12-seater upward, so the 12-seater is
  // the right photograph for the page rather than the largest coach we own.
  'ac-deluxe-tempo': {
    src: '/images/tempo/12_seater.jpg',
    alt: 'AC deluxe tempo traveller, 12-seater',
  },
  // The Maharaja is a luxury-modified tempo traveller and the 16-seater is its
  // common configuration. The alt says tempo traveller rather than naming a
  // trim the photograph cannot be checked against.
  'maharaja-tempo': {
    src: '/images/tempo/16_seater.jpg',
    alt: 'Tempo traveller in 16-seater configuration',
  },
  'mini-bus-20-seater': {
    src: '/images/tempo/20_seater.jpg',
    alt: '20-seater mini bus',
  },
  'volvo-bus-45-seater': {
    src: '/images/bus/45_SEATER_BUS.jpg',
    alt: '45-seater luxury coach',
  },

  // The four that were left blank earlier, now resolved — see the note above,
  // which this supersedes for these entries.
  //
  // car/premium_suv.jpg was opened and looked at rather than trusted by its
  // name: it is a Toyota Fortuner, badge and all. So it is not a stand-in on
  // this page, it is the vehicle.
  'fortuner': {
    src: '/images/car/premium_suv.jpg',
    alt: 'Toyota Fortuner with chauffeur',
  },
  // The Urbania has no photograph of its own anywhere in the repository. The
  // 351 pages of the /force-urbania family already run on the generic tempo
  // photographs, so this follows the convention the site already set rather
  // than inventing a different answer for one page.
  'force-urbania': {
    src: '/images/tempo/12_seater.jpg',
    alt: 'A 12-seater tempo traveller from the group-vehicle fleet',
  },
  // No photograph exists of either of these. They get the fleet line-up, and
  // the alt text says so plainly instead of naming a vehicle that is not in
  // the picture. Still on the shoot list.
  'xuv700': {
    src: '/images/home/Triveni_Cabs_Desktop.webp',
    alt: 'The Triveni Cabs fleet — sedan, Ertiga, Innova and tempo traveller',
  },
  'electric-car': {
    src: '/images/home/Triveni_Cabs_Desktop.webp',
    alt: 'The Triveni Cabs fleet — sedan, Ertiga, Innova and tempo traveller',
  },
};

/** Hero photograph for a vehicle hire page, or null when none is mapped. */
export function getVehicleHireMedia(slug) {
  return VEHICLE_HERO[slug] || null;
}

/** Absolute URL for structured data, or null when the vehicle has no photo. */
export function getVehicleHireImageUrl(slug) {
  const hero = VEHICLE_HERO[slug];
  return hero ? `https://www.trivenicabs.in${hero.src}` : null;
}

export default VEHICLE_HERO;
