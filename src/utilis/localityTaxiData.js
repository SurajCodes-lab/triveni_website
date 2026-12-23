// Local taxi by locality, the list's second set (new-pages list, phase 11, 23
// December 2026): /local-taxi/{locality} for twenty-two NCR localities. The
// earlier locality pages carry typed package figures; these read the engine
// through the hourly-rental data builder (hourlyCabRentalData.js), so the
// 4 hr / 40 km figure, the per-km rate and the airport and station legs are
// all the card's, and the page is the elevated template of phase 6. What is
// written here is only where each locality is and what it is known for; every
// distance comes from the NCR locality records, and a locality with no record
// of its own borrows the measured legs of the city it sits in, which the page
// says.
export const LOCALITIES = {
  // Delhi
  'dwarka': { name: 'Dwarka', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'dwarka', about: 'Dwarka is the planned sub-city of sectors in south-west Delhi, next to the airport and the Yashobhoomi convention centre, with the Blue Line and the Airport Express running through it.' },
  'janakpuri': { name: 'Janakpuri', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'janakpuri', about: 'Janakpuri is the block-lettered residential colony of west Delhi around the District Centre, on the Blue and Magenta lines, with Tilak Nagar and Vikaspuri beside it.' },
  'karol-bagh': { name: 'Karol Bagh', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'karol-bagh', about: 'Karol Bagh is the hotel and market district of central Delhi, Ajmal Khan Road and Ghaffar Market, a short run from New Delhi station and Connaught Place.' },
  'rohini': { name: 'Rohini', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'rohini', about: 'Rohini is the sector grid of north-west Delhi on the Red Line, with Adventure Island, the District Centre and the Japanese Park as its reference points.' },
  'south-delhi': { name: 'South Delhi', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'south-delhi', about: 'South Delhi runs from Hauz Khas and Green Park through Saket and Greater Kailash to Vasant Kunj and Chhatarpur, the Qutub Minar at its centre and the airport at its western edge.' },
  'lajpat-nagar': { name: 'Lajpat Nagar', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'south-delhi', about: 'Lajpat Nagar is the market colony of south-east Delhi, the Central Market and the Ring Road, on the Violet and Pink lines, with Nizamuddin station a short run away.', borrows: 'South Delhi' },
  'pitampura': { name: 'Pitampura', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'rohini', about: 'Pitampura is the north-west Delhi colony beside Rohini, known for the TV tower and the Netaji Subhash Place commercial centre, on the Red Line.', borrows: 'Rohini' },
  'saket': { name: 'Saket', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'south-delhi', about: 'Saket is the south Delhi neighbourhood of the Select Citywalk and DLF Avenue malls, the Max and Saket hospitals and the Yellow Line, with the Qutub Minar and Mehrauli beside it.', borrows: 'South Delhi' },
  'vasant-kunj': { name: 'Vasant Kunj', parent: 'delhi', parentName: 'Delhi', state: 'Delhi', ncr: 'south-delhi', about: 'Vasant Kunj is the sector colony of south-west Delhi on the airport side, the Ambience and DLF Promenade malls, JNU and the Fortis hospital, with Aerocity a short run away.', borrows: 'South Delhi' },
  // Gurgaon
  'dlf-phase': { name: 'DLF Phase', parent: 'gurgaon', parentName: 'Gurgaon', state: 'Haryana', ncr: 'gurgaon', about: 'The DLF Phases, one to five, are the office and residential heart of Gurgaon around Cyber City and the Golf Course Road, on the Rapid Metro and the Yellow Line at Sikanderpur.', borrows: 'Gurgaon' },
  'golf-course-road': { name: 'Golf Course Road', parent: 'gurgaon', parentName: 'Gurgaon', state: 'Haryana', ncr: 'gurgaon', about: 'Golf Course Road is the corporate and high-rise spine of Gurgaon from Sikanderpur to Sector 56, with the Rapid Metro along it and the Golf Course Extension beyond.', borrows: 'Gurgaon' },
  'manesar': { name: 'Manesar', parent: 'gurgaon', parentName: 'Gurgaon', state: 'Haryana', ncr: 'gurgaon', about: 'Manesar is the industrial township on NH-48 south-west of Gurgaon, the IMT factories and the Heritage Village, the first stop on the road to Jaipur.', borrows: 'Gurgaon' },
  'sohna-road': { name: 'Sohna Road', parent: 'gurgaon', parentName: 'Gurgaon', state: 'Haryana', ncr: 'gurgaon', about: 'Sohna Road runs south from Rajiv Chowk through the Sector 48 and 49 societies and the Omaxe and Vipul office towers towards Sohna and the Delhi–Mumbai Expressway.', borrows: 'Gurgaon' },
  'udyog-vihar': { name: 'Udyog Vihar', parent: 'gurgaon', parentName: 'Gurgaon', state: 'Haryana', ncr: 'gurgaon', about: 'Udyog Vihar is the office and factory estate on the Delhi border of Gurgaon, beside Cyber City and NH-48, the closest Gurgaon address to the airport.', borrows: 'Gurgaon' },
  // Faridabad and Haryana
  'ballabhgarh': { name: 'Ballabhgarh', parent: 'faridabad', parentName: 'Faridabad', state: 'Haryana', ncr: 'faridabad', about: 'Ballabhgarh is the southern town of Faridabad on the Mathura Road, the Violet Line terminus at Raja Nahar Singh and the last stop before Palwal.', borrows: 'Faridabad' },
  'faridabad-sector-15': { name: 'Faridabad Sector 15', parent: 'faridabad', parentName: 'Faridabad', state: 'Haryana', ncr: 'faridabad', about: 'Sector 15 is the central residential sector of Faridabad beside Sector 16 and the Mathura Road, with the Old Faridabad metro and the station a short run away.', borrows: 'Faridabad' },
  'bahadurgarh': { name: 'Bahadurgarh', parent: 'delhi', parentName: 'Delhi', state: 'Haryana', ncr: null, about: 'Bahadurgarh is the Jhajjar district town on the western edge of Delhi, the Green Line terminus and the industrial area along the Rohtak road.' },
  'sonipat': { name: 'Sonipat', parent: 'delhi', parentName: 'Delhi', state: 'Haryana', ncr: null, about: 'Sonipat is the Haryana town north of Delhi on NH-44, the Rajiv Gandhi Education City and Murthal\'s dhabas on its doorstep, the first stop on the road to Chandigarh.' },
  // Noida
  'noida-sector-18': { name: 'Noida Sector 18', parent: 'noida', parentName: 'Noida', state: 'Uttar Pradesh', ncr: 'noida', about: 'Sector 18 is the commercial centre of Noida, the Atta Market, the DLF Mall of India and the Great India Place, on the Blue Line at Sector 18 and Botanical Garden.', borrows: 'Noida' },
  'noida-sector-62': { name: 'Noida Sector 62', parent: 'noida', parentName: 'Noida', state: 'Uttar Pradesh', ncr: 'noida', about: 'Sector 62 is the IT and institutional belt of north Noida on the NH-24 side, the Electronic City metro and the Fortis hospital, with Indirapuram across the border.', borrows: 'Noida' },
  'noida-sector-137': { name: 'Noida Sector 137', parent: 'noida', parentName: 'Noida', state: 'Uttar Pradesh', ncr: 'noida', about: 'Sector 137 is the high-rise society belt on the Noida–Greater Noida Expressway, on the Aqua Line, with the Sector 142 and Advant office towers beside it.', borrows: 'Noida' },
  'noida-expressway': { name: 'Noida Expressway', parent: 'noida', parentName: 'Noida', state: 'Uttar Pradesh', ncr: 'noida', about: 'The Noida–Greater Noida Expressway belt runs from Sector 94 through the office and society sectors to Pari Chowk, the Aqua Line along it and Jewar at the far end.', borrows: 'Noida' },
};
export const LOCALITY_SLUGS = Object.keys(LOCALITIES);
export function isLocality(slug) { return Object.prototype.hasOwnProperty.call(LOCALITIES, slug); }
export function getLocalityParams() { return LOCALITY_SLUGS.map((city) => ({ city })); }
export function getLocalityPaths() { return LOCALITY_SLUGS.map((s) => `/local-taxi/${s}`); }
