import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
export const metadata = {
  title: tightenTitle("Discover India's Hidden Treasures! Top Tourist Spots & Attractions | Complete Travel Guide"),
  description: tightenDescription("Explore breathtaking destinations across India! Comprehensive guides to tourist spots in Jaipur, Udaipur, Jodhpur, Delhi, Agra & more. Forts, palaces, temples, lakes & cultural sites. Complete travel info, timings, entry fees & best routes. 100+ attractions covered. Plan your perfect sightseeing tour with expert tips!"),
  keywords: "tourist spots India, tourist attractions India, places to visit India, sightseeing India, Jaipur tourist spots, Amber Fort, Hawa Mahal, City Palace Jaipur, Udaipur tourist spots, Lake Pichola, City Palace Udaipur, Jodhpur tourist spots, Mehrangarh Fort, Umaid Bhawan Palace, Delhi tourist spots, Agra tourist spots, Taj Mahal, Red Fort, India Gate, Qutub Minar, tourist places near me, historical places India, heritage sites India, monuments India, famous tourist spots, best tourist places India, top attractions India, must visit places India, sightseeing tour, tourist destinations India, travel guide India, tourist information, visitor attractions, tourist spots with photos, popular tourist places",
  alternates: {
    canonical: "https://www.trivenicabs.in/tourist-spots"
  },
  openGraph: {
    title: "Discover India's Hidden Treasures! Top Tourist Spots & Complete Travel Guide",
    description: "100+ attractions covered | Forts • Palaces • Temples • Lakes. Complete travel info, timings & best routes. Plan your perfect India tour!",
    type: "website",
    locale: "en_IN",
    url: "https://www.trivenicabs.in/tourist-spots",
    siteName: "Triveni Cabs™",
  },
  twitter: {
    card: "summary_large_image",
    title: "India's Top Tourist Spots | Complete Travel Guide",
    description: "Explore forts, palaces, temples & lakes across India. Complete guides with timings, fees & routes!"
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function TouristSpotsLayout({ children }) {
  return children;
}
