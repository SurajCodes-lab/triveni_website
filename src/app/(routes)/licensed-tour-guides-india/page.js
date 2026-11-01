// src/app/(routes)/licensed-tour-guides-india/page.js
//
// Composed by the guide-page factory from the content spec in
// src/utilis/tourGuide/staticPages.js, so the page is edited at the data layer.
import { guideArticlePage } from '@/lib/seo/tourGuidePage';

const page = guideArticlePage('licensed-tour-guides-india');

export const revalidate = 3600;
export const generateMetadata = page.generateMetadata;
export default page.default;
