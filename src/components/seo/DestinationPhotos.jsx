import Image from 'next/image';
import { getCityGallery } from '@/utilis/imageUtils';

// Captions identify the destination only: a city photograph is not evidence
// that a particular monument, terminal or pickup point is pictured.

// Week 56 on-page audit: the alt read "<city> destination photograph 1" through
// 4 on 151 pages, which tells a reader and a search engine nothing. The caution
// in the comment above is right about the CAPTION, because a city photo is not
// evidence a particular monument is pictured. It does not apply to the alt: the
// filename already records what the site believes the photo shows, so deriving
// the alt from it uses the site's own labelling rather than making a new claim.
// Where the filename is generic the numbered form is kept.
function landmarkAlt(src, city, index) {
  const file = String(src || '').split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  const name = file
    .replace(/[_-]+/g, ' ')
    .replace(/(hero|section|image|img|photo|banner|bg|background|\d+)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name || name.toLowerCase() === String(city).toLowerCase()) {
    return `${city} destination photograph ${index + 1}`;
  }
  const titled = name.replace(/[a-z]/g, (c) => c.toUpperCase());
  return titled.toLowerCase().includes(String(city).toLowerCase()) ? titled : `${titled}, ${city}`;
}

export default function DestinationPhotos({ city, images, title }) {
  const photos = [...new Set(images || getCityGallery(city))].slice(0, 4);
  if (!city || photos.length < 2) return null;
  return <section className="mx-auto max-w-6xl px-4 py-10">
    <h2 className="mb-5 text-2xl font-bold">{title || `What does ${city} look like?`}</h2>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{photos.map((src, i) => <figure key={src}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={src} alt={landmarkAlt(src, city, i)} fill sizes="(max-width: 768px) 45vw, 25vw" className="object-cover" /></div>
      <figcaption className="mt-2 text-sm">{city}</figcaption>
    </figure>)}</div>
  </section>;
}
