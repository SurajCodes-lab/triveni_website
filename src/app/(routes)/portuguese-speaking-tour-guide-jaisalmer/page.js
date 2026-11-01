// src/app/(routes)/portuguese-speaking-tour-guide-jaisalmer/page.js
//
// Composed by the guide-page factory. Everything on this page — its copy, its
// rates, its monuments, its schema and its design — comes from the city,
// language and monument records in src/utilis/tourGuide, so this file stays a
// wiring stub and the page itself is edited at the data layer.
import { cityLanguagePage } from '@/lib/seo/tourGuidePage';

const page = cityLanguagePage('portuguese', 'jaisalmer');

export const revalidate = 3600;
export const generateMetadata = page.generateMetadata;
export default page.default;
