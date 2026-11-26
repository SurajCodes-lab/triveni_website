import { getPageHero } from '@/utilis/pageHeroImages';

/**
 * One photograph for a standalone landing page.
 *
 * The family templates all gained imagery through their own components. These
 * landing pages are hand-built one at a time, so none of that reached them and
 * they rendered no photograph at all. This is the shared block they now use, so
 * a later change lands on all of them at once instead of sixty-odd times.
 *
 * A plain <img>, not the Image component and not a CSS background. It is the
 * largest element on the page at this point, so it needs to start downloading
 * with the HTML rather than after hydration, and a CSS background can be
 * neither the largest contentful paint nor found by image search.
 *
 * The alt text is real rather than empty: unlike the decorative heroes behind
 * the gradient panels elsewhere on the site, this photograph sits in the
 * content flow and is the only image on the page, so it carries meaning.
 */
export default function PageHeroImage({ slug, className = '' }) {
  const hero = getPageHero(slug);
  if (!hero?.src) return null;

  return (
    <figure className={`mx-auto my-6 max-w-5xl px-4 ${className}`}>
      <img
        src={hero.src}
        alt={hero.alt}
        fetchPriority="high"
        decoding="async"
        className="h-56 w-full rounded-2xl object-cover shadow-sm sm:h-72 lg:h-80"
      />
    </figure>
  );
}
