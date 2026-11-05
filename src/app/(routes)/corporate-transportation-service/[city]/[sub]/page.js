import { notFound } from "next/navigation";
import { NOINDEX_ROBOTS, isNoindexPath } from '@/lib/seo/noindex-families.mjs';
import CorporateComboClient from "@/components/corporate/CorporateComboClient";
import CorporateFleetTable from "@/components/seo/CorporateFleetTable";
import {
  getCorporateComboParams,
  getCorporateCombo,
  getCorporateSubSlugs,
} from "@/utilis/corporateComboData";
import {
  getAllCorporateSlugs,
  getCorporateCityBySlug,
  getCorporateCityPlaceSchema,
} from "@/utilis/corporateTransportData";
import { getIndustryBySlug } from "@/utilis/corporateIndustryData";
import { getUseCaseBySlug } from "@/utilis/corporateUseCaseData";
import { getCorporateCityLocal } from "@/utilis/corporateCityLocal";
import { getRatingAndReviews } from "@/lib/seo/review-helpers";
import {
  getSpeakableSchema,
  getHowToSchema,
  getArticleSchema,
  getTodayDate,
} from "@/lib/seo/speakable-helpers";
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { corporateComboFaqs } from '@/utilis/corporateComboFaqs';
const SITE_URL = "https://www.trivenicabs.in";
export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getCorporateComboParams();
}

function subName(slug) {
  const i = getIndustryBySlug(slug);
  if (i) return i.name;
  const u = getUseCaseBySlug(slug);
  return u ? u.name : slug;
}

function buildIntro(city, item, kind, local) {
  const areas = (Array.isArray(city.businessAreas) ? city.businessAreas : [])
    .slice(0, 3)
    .map((a) => a.name || a)
    .join(", ");
  const corridor = Array.isArray(local?.commuteCorridors) ? local.commuteCorridors[0] : "";
  const localContext = kind === "usecase"
    ? (item.slug === "airport-transfer-corporate" ? local?.airportAccess?.note : local?.shiftPattern)
    : (local?.industryMix || local?.shiftPattern);
  // Week 56 UX audit: this joined the commute corridor to the whole
  // industryMix paragraph, so the Agra page read "Local planning begins with
  // Sanjay Place, the commercial and office centre. Tourism and hospitality
  // above all, leather and footwear manufacturing, foundry and engineering
  // work..." -- an industry list grafted onto a planning cue, and clipped
  // mid-comma in the hero card. The cue takes the corridor only; the wider
  // context becomes its own sentence.
  const planningCue = String(corridor || "").replace(/[.\s]+$/, "");
  const contextSentence = String(localContext || "").trim();

  return `Triveni Cabs™ runs ${item.name} corporate transport in ${city.name} — employee pick-up & drop, shift shuttles, executive travel and airport transfers, billed from ₹11/km. ${areas ? `We cover ${city.name} hubs like ${areas}. ` : ""}${planningCue ? `Local planning begins with ${planningCue}. ` : ""}${contextSentence ? `${contextSentence.replace(/[.\s]+$/, "")}. ` : ""}A dedicated account manager coordinates GST invoicing, MIS reports, GPS-tracked vehicles, verified drivers and a 30-minute backup guarantee on 24/7 operations.`;
}

/**
 * Week 54: the questions now read corporateCityLocal as well.
 *
 * Corporate service is 140 pages at 2.2% unique share — the worst in the
 * uniqueness audit. The cause is structural: a page is a city crossed with an
 * industry, and the old FAQ used only the city NAME and the industry NAME in
 * otherwise fixed prose, plus four questions lifted whole from the industry
 * record and therefore identical on every city that industry appears in.
 *
 * corporateCityLocal holds the genuinely local operating facts for all nine
 * combo cities — five named commute corridors, the city's shift pattern, its
 * industry weighting, real airport timings, and a local compliance note — and
 * this page never imported it. That is the content belonging to Delhi x IT and
 * to nothing else. See corporateComboFaqs.js.
 *
 * The industry's own questions are appended after the derived ones rather than
 * replaced: they answer real industry questions and they are the fallback if a
 * city's local record is ever missing.
 */
function buildComboFaqs(city, item, kind, local) {
  const derived = corporateComboFaqs(city, item, local, kind);
  const own = Array.isArray(item.faqs) ? item.faqs : [];
  // Drop an industry question whose subject a derived question already covers,
  // so the page does not ask about pricing or shifts twice.
  const covered = derived.map((d) => d.question.toLowerCase());
  const keep = own.filter((f) => {
    const q = String(f.question || '').toLowerCase();
    const topic = /shift|timing|price|pricing|cost|bill|vehicle|fleet|start|onboard/.exec(q);
    if (!topic) return true;
    return !covered.some((c) => c.includes(topic[0]));
  });
  return [...derived, ...keep];
}


export async function generateMetadata({ params }) {
  const { city: citySlug, sub: subSlug } = await params;
  const combo = getCorporateCombo(citySlug, subSlug);
  if (!combo) return { title: "Corporate Transportation | Triveni Cabs™" };
  const { city, item, kind } = combo;
  const url = `${SITE_URL}/corporate-transportation-service/${citySlug}/${subSlug}`;
  // Week 56: the commercial search is "corporate cabs <city>" and the industry
  // is the qualifier, not the other way round. The old formula was 60-70
  // characters, so the helper cut it to "<industry> Transport in <city> —
  // Corporate" on all 140 pages and the ₹11/km never rendered.
  const useCaseTitle = `${item.name} in ${city.name} | Corporate Cabs ₹11/km`;
  const title = tightenTitle(kind === 'industry'
    ? `${item.name} Corporate Cabs in ${city.name} | ₹11/km`
    : (useCaseTitle.length <= 58 ? useCaseTitle : `${item.name} in ${city.name} | ₹11/km`));
  const description = tightenDescription(kind === 'industry'
    ? `${item.name} corporate cabs in ${city.name} from ₹11/km: employee pick-up & drop, shift shuttles, executive travel. GST invoice, MIS reports, 24/7 desk. Call 7668570551.`
    : `${item.name} in ${city.name} from ₹11/km: corporate cabs with verified drivers, GPS tracking, GST invoice and MIS reports, 24/7. Call 7668570551.`);
  const ogTitle = `${item.name} Corporate Transport in ${city.name} — Triveni Cabs™`;

  return {
    title,
    description: tightenDescription(description),
    keywords: [
      `${item.name} transport ${city.name.toLowerCase()}`,
      `${item.name} cab service ${city.name.toLowerCase()}`,
      `corporate transport ${city.name.toLowerCase()}`,
      `employee transport ${city.name.toLowerCase()}`,
      ...((item.keywords || []).slice(0, 4)),
      ...((city.keywords || []).slice(0, 3)),
    ],
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `/corporate-transportation-service/${citySlug}/${subSlug}` },
    openGraph: {
      title: ogTitle,
      description,
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Triveni Cabs™",
      images: [{ url: `${SITE_URL}${city.heroImage}`, width: 1200, height: 630, alt: `${item.name} transport in ${city.name}` }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, site: "@trivenicabs", creator: "@trivenicabs", images: [`${SITE_URL}${city.heroImage}`] },
    robots: isNoindexPath(`/corporate-transportation-service/${citySlug}/${subSlug}`) ? NOINDEX_ROBOTS : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function CorporateComboPage({ params }) {
  const { city: citySlug, sub: subSlug } = await params;
  const combo = getCorporateCombo(citySlug, subSlug);
  if (!combo) notFound();

  const { city, item, kind } = combo;
  const url = `${SITE_URL}/corporate-transportation-service/${citySlug}/${subSlug}`;
  const today = (getContentUpdatedOn(`/corporate-transportation-service/${citySlug}/${subSlug}`) || getTodayDate());

  const local = getCorporateCityLocal(citySlug);
  const intro = buildIntro(city, item, kind, local);
  const faqs = buildComboFaqs(city, item, kind, local);
  const { aggregateRating, review } = getRatingAndReviews(`corp-${citySlug}-${subSlug}`, "corporate");

  const otherSubs = getCorporateSubSlugs()
    .filter((s) => s !== subSlug)
    .slice(0, 9)
    .map((s) => ({ slug: s, name: subName(s) }));
  const sameSubOtherCities = getAllCorporateSlugs()
    .filter((c) => c !== citySlug)
    .map((c) => ({ slug: c, name: (getCorporateCityBySlug(c) || {}).name || c }));

  const speakable = getSpeakableSchema([".speakable-headline", ".speakable-lead", ".speakable-faq-first"]);

  const howTo = getHowToSchema({
    name: `How to Set Up ${item.name} Transport in ${city.name}`,
    description: `Set up ${item.name} corporate transport in ${city.name} with Triveni Cabs™ in four steps.`,
    totalTime: "PT5M",
    steps: [
      { name: "Share your roster", text: `Send headcount, employee addresses and shift timings for your ${city.name} office by call, WhatsApp or the online form.` },
      { name: "Get a proposal", text: `Receive a transparent, GST-invoiced ${city.name} proposal within 2–4 hours with the recommended fleet and pricing model.` },
      { name: "Onboard & optimise routes", text: "We assign a dedicated account manager, optimise routes and right-size vehicles for each batch." },
      { name: "Go live with 24/7 ops", text: "Daily GPS-tracked operations with MIS reports and a 30-minute backup-vehicle guarantee." },
    ],
  });

  const article = getArticleSchema({
    slug: `corporate-transportation-service/${citySlug}/${subSlug}`,
    headline: `${item.name} Transport in ${city.name} — Coverage, Fleet & Pricing Guide`,
    description: `Guide to ${item.name} corporate transportation in ${city.name}: covered business hubs, fleet, pricing models and how to onboard.`,
    image: city.heroImage,
    datePublished: "2024-03-01",
    dateModified: today,
    authorName: "editorial",
    speakableSelectors: [".speakable-headline", ".speakable-lead", ".speakable-faq-first"],
  });

  let geoPlace = null;
  try {
    geoPlace = getCorporateCityPlaceSchema(citySlug);
  } catch (e) {
    geoPlace = null;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${item.name} Transport in ${city.name}`,
        description: intro,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-IN",
        speakable,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Corporate Transportation", item: `${SITE_URL}/corporate-transportation-service` },
          { "@type": "ListItem", position: 3, name: city.name, item: `${SITE_URL}/corporate-transportation-service/${citySlug}` },
          { "@type": "ListItem", position: 4, name: item.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        serviceType: "Corporate Transportation",
        name: `${item.name} Corporate Transport in ${city.name}`,
        description: intro,
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Triveni Cabs", telephone: "+91-7668570551", url: SITE_URL },
        brand: { "@type": "Brand", name: "Triveni Cabs" },
        areaServed: { "@type": "City", name: city.name },
        offers: { "@type": "Offer", priceCurrency: "INR", price: "11", priceSpecification: { "@type": "UnitPriceSpecification", price: "11", priceCurrency: "INR", unitText: "per km" }, availability: "https://schema.org/InStock", url },
        aggregateRating,
        review,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        speakable,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
      howTo,
      article,
      ...(geoPlace ? [geoPlace] : []),
    ],
  };

  // Week 55: the city's local operating detail, passed through to the page.
  //
  // WHY THIS WAS THE FAULT
  // ----------------------
  // corporateCityLocal holds, for all nine corporate cities, five fields that
  // are genuinely different city to city: the industry mix, the named commute
  // corridors staff are actually collected from, the shift pattern that city
  // actually runs, the airport and realistic transfer times, and a local note
  // that is often a compliance constraint rather than a travel tip (Delhi's
  // commercial-vehicle age limit and the inter-state permit position being the
  // clearest example).
  //
  // Week 54 wired this into the FAQ generator, which was the right first step
  // and not enough on its own: FAQ answers sit collapsed at the foot of the
  // page, so the content was present in the markup and absent from what a
  // reader sees and from most of what gets compared when the family is measured
  // for distinctiveness.
  //
  // This puts the same five facts in the page body, high up, where the city
  // half of a "BPO transport in Gurgaon" query is answered before the subject
  // half. The data was always here; it was reaching the schema and not the page.
  return (
    <>
      <CorporateComboClient
        data={{ city, item, kind, citySlug, subSlug, intro, faqs, otherSubs, sameSubOtherCities, local }}
        jsonLd={jsonLd}
      />
      {/* Week 49: the fleet-and-rate table, from the corporate fleet records, on every combination page. */}
      <CorporateFleetTable city={city && city.name} context={item && item.name ? item.name.toLowerCase() : 'corporate travel'} />
    </>
  );
}
