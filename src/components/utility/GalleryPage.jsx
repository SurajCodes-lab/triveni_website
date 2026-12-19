// src/components/utility/GalleryPage.jsx
//
// /gallery (new-pages list, phase 6): the photographs the site already holds,
// in one place: the fleet as photographed, every place folder in the
// sightseeing library by its hero, and a mosaic of the landmarks. Every path is
// read from the generated image manifest or the vehicle folders listed from
// disk; nothing is referenced that is not there.
import folders from '@/generated/sightseeing-images.json';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, PhotoCards, Gallery, Chips, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { tempoPhoto, TEMPO_SEATS } from '@/utilis/tempoPhotos';
import { routeExists } from '@/lib/seo/route-exists';
import { Camera, Car, Bus } from '@/components/ui/icons';

const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const CARS = [{ src: '/images/car/swift_dzire.jpg', caption: 'Swift Dzire' }, { src: '/images/car/ertiga.jpg', caption: 'Ertiga' }, { src: '/images/car/innova_crysta.jpg', caption: 'Innova Crysta' }];
const BUSES = [22, 25, 27, 35, 41, 45, 49, 56].map((n) => ({ src: `/images/bus/${n}_SEATER_BUS.jpg`, caption: `${n}-seater coach` }));
const LANDMARK_FOLDERS = ['delhi', 'agra', 'jaipur', 'varanasi', 'amritsar', 'manali', 'shimla', 'udaipur', 'jodhpur', 'haridwar', 'rishikesh', 'ayodhya', 'nainital', 'jaisalmer', 'mathuravrindavan', 'chardham'];

export function getGalleryData() {
  const tempos = TEMPO_SEATS.map((n) => ({ src: tempoPhoto(n), caption: `${n}-seater tempo traveller` }));
  const places = Object.values(folders).filter((f) => f.hero).map((f) => { const slug = slugify(f.name); const href = routeExists(`/${slug}`) ? `/${slug}` : routeExists(`/tempo-traveller/${slug}`) ? `/tempo-traveller/${slug}` : null; return { title: f.name, image: f.hero, href, count: 1 + (f.gallery || []).length }; }).sort((a, b) => a.title.localeCompare(b.title));
  const landmarks = LANDMARK_FOLDERS.flatMap((k) => (folders[k]?.gallery || []).slice(0, 2).map((g) => ({ src: g.src, caption: `${g.caption}, ${folders[k].name}` })));
  const total = places.reduce((n, p) => n + p.count, 0) + tempos.length + CARS.length + BUSES.length;
  return { tempos, cars: CARS, buses: BUSES, places, landmarks, total };
}

export default function GalleryPage({ data: d }) {
  const waText = 'Hi, I saw the gallery and want to book a trip. Please share the fare.';
  const withHref = d.places.filter((p) => p.href);
  const noHref = d.places.filter((p) => !p.href);
  return (
    <Shell>
      <SetStickyCta price={`${d.total} photos`} label="Gallery" whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/about', label: 'About' }, { label: 'Gallery' }]}
        kicker="The places and the fleet, in pictures"
        title="Gallery"
        lead={`${d.places.length} places photographed · ${d.tempos.length} tempo travellers, ${d.cars.length} cars and ${d.buses.length} coaches as they are · every photograph is the site's own`}
        highlight={`${d.total} photographs`}
        highlightNote="places, vehicles and landmarks"
        bullets={['The vehicles as photographed, not stock', 'Every place links to its page', 'North India']}
        image={folders.jaipur?.hero || folders.agra?.hero}
        imageAlt="Jaipur, from the sightseeing library"
        inset={{ src: tempoPhoto(17), alt: '17-seater tempo traveller' }}
        badge="Gallery"
        specs={[{ icon: Camera, label: 'Places', value: String(d.places.length) }, { icon: Car, label: 'Vehicles', value: String(d.tempos.length + d.cars.length) }, { icon: Bus, label: 'Coaches', value: String(d.buses.length) }]}
        waText={waText}
      />
      <StatsBand stats={[{ value: String(d.places.length), label: 'places in the library' }, { value: String(d.total), label: 'photographs on the site' }, { value: String(d.tempos.length + d.cars.length + d.buses.length), label: 'vehicles photographed' }, { value: String(d.landmarks.length), label: 'landmarks in the mosaic' }]} />
      <SectionNav items={[{ href: '#fleet', label: 'The fleet' }, { href: '#places', label: 'The places', count: d.places.length }, { href: '#landmarks', label: 'Landmarks' }]} />

      <Section id="fleet">
        <Heading kicker="The fleet" title="The vehicles, as they are" desc="The tempo travellers from 12 to 26 seats, the cars and the coaches, photographed on the fleet; the vehicle in the picture is the class that reports." />
        <div className="mt-10"><Gallery items={[...d.tempos, ...d.cars]} /></div>
        <div className="mt-6"><Gallery items={d.buses} /></div>
      </Section>

      <Section id="places" tone="muted">
        <Heading kicker="The places" title={`${d.places.length} places in the library`} desc="Each folder in the sightseeing library by its hero photograph; the card opens the city's page where there is one." />
        <div className="mt-10"><PhotoCards items={withHref.map((p) => ({ href: p.href, image: p.image, alt: p.title, title: p.title, meta: `${p.count} photograph${p.count === 1 ? '' : 's'}`, cta: 'The page' }))} /></div>
        {noHref.length > 0 && <div className="mt-8"><PhotoCards items={noHref.map((p) => ({ image: p.image, alt: p.title, title: p.title, meta: `${p.count} photograph${p.count === 1 ? '' : 's'}` }))} /></div>}
      </Section>

      <Section id="landmarks">
        <Heading kicker="Landmarks" title="Where the cars go" desc="Two photographs from each of the most-visited folders, with the landmark and the city in the caption." />
        <div className="mt-10"><Gallery items={d.landmarks} /></div>
        <div className="mt-8"><Chips items={[{ href: '/locations', label: 'Our offices and pickup points' }, { href: '/vehicles', label: 'The fleet in detail' }, { href: '/tempo-traveller', label: 'Tempo travellers' }, { href: '/bus-hire', label: 'Coaches' }].filter((c) => routeExists(c.href))} /></div>
      </Section>

      <CtaBand title="Book the trip in the picture" lede="Say the place and the date; the fare comes in writing with the vehicle named." waText={waText} secondary={{ href: '/contact', label: 'Contact' }} />
    </Shell>
  );
}
