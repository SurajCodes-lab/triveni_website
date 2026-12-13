// The cities with a /bus-hire/{city} page (new-pages list, phase 4). Kept in its
// own small module so the tempo city page and the bus hub can link to the
// family without pulling the bus route data behind busHireCityData.js.
export const BUS_HIRE_CITY_SLUGS = [
  'agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala',
  'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow',
  'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla',
  // phase 5
  'udaipur', 'varanasi',
];

export const busHireCityName = (slug) => slug.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
