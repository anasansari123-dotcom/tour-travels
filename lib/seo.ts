import type { Metadata } from "next";
import { site } from "./site";

/**
 * SEO helpers: one place for page titles, descriptions, keywords, canonical URLs and
 * social-share (Open Graph / Twitter) tags, so every page is complete and consistent.
 */

/** Default share image (1200×630), made from the approved logo. */
export const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "ROAMRAHI – Travels & Experiences" };

/** Brand + local keywords used on every page. */
export const BASE_KEYWORDS = [
  "ROAMRAHI", "ROAMRAHI Travels", "Roam Rahi", "travel agency in Baghpat", "tour and travels Baghpat", "Baraut travel agency",
  "Meerut tour packages", "Delhi NCR tour packages", "tour packages from Delhi", "group tours from Delhi",
];

/** Extra keywords per page (Hindi-English mixes are what people actually type). */
const PAGE_KEYWORDS: Record<string, string[]> = {
  "/": [
    "yatra packages", "religious tour packages", "weekend trips from Delhi", "family holiday packages", "solo group trips India",
    "Khatu Shyam yatra", "Kainchi Dham tour", "Haridwar Rishikesh tour", "Ayodhya tour package", "Delhi sightseeing tour",
  ],
  "/yatras": [
    "yatra packages", "religious tours", "pilgrimage tour packages", "Khatu Shyam Ji yatra", "Salasar Balaji yatra",
    "Kainchi Dham yatra", "Jageshwar Dham", "Haridwar Rishikesh yatra", "Mathura Vrindavan tour", "Ayodhya Dham yatra", "teerth yatra from Delhi",
  ],
  "/experiences": [
    "holiday packages", "weekend getaways from Delhi", "Manali tour package", "Jaipur tour package", "Nainital tour package",
    "Rishikesh trip", "Mussoorie trip", "Kasol trip", "Udaipur tour", "Jaisalmer desert trip", "Jim Corbett tour", "hill station trips",
  ],
  "/travel-circle": [
    "solo group trips", "group trips for solo travellers", "travel with strangers India", "backpacking trips from Delhi",
    "social travel group", "Rishikesh group trip", "Manali group trip", "Kasol backpacking trip",
  ],
  "/upcoming-trips": ["upcoming trips", "group departures from Delhi", "fixed departure tours", "trip dates and prices", "weekend trips"],
  "/delhi": [
    "Delhi tour package", "Delhi sightseeing tour", "Old Delhi heritage tour", "New Delhi sightseeing", "Delhi one day tour",
    "Delhi city tour with cab", "Delhi food tour", "spiritual Delhi tour",
  ],
  "/activities": ["river rafting Rishikesh", "paragliding Manali", "camel safari Jaisalmer", "jungle safari Jim Corbett", "camping Rishikesh", "trekking Uttarakhand"],
  "/customise-your-trip": ["customised tour package", "private tour package", "family trip planner", "custom trip from Delhi", "tour package within budget"],
  "/travel-journal": ["travel guide India", "Uttarakhand travel guide", "Himachal travel guide", "Rajasthan travel guide", "travel tips", "packing guide"],
  "/about": ["about ROAMRAHI", "travel company Baghpat", "GST registered travel agency", "MSME travel agency"],
  "/contact": ["ROAMRAHI contact", "travel agent Baghpat contact", "tour enquiry WhatsApp"],
  "/faq": ["tour booking FAQ", "group trip questions", "solo travel FAQ", "yatra FAQ"],
};

export function keywordsFor(path: string, extra: string[] = []) {
  return [...new Set([...extra, ...(PAGE_KEYWORDS[path] ?? []), ...BASE_KEYWORDS])];
}

/** Complete metadata for a page: title, description, keywords, canonical, Open Graph and Twitter. */
export function pageMeta({
  path, title, description, keywords = [], image, type = "website", noindex,
}: { path: string; title: string; description: string; keywords?: string[]; image?: string; type?: "website" | "article"; noindex?: boolean }): Metadata {
  const images = image ? [{ url: image, alt: title }] : [OG_IMAGE];
  return {
    title,
    description,
    keywords: keywordsFor(path, keywords),
    alternates: { canonical: path },
    openGraph: { type, url: path, title, description, siteName: site.fullName, locale: "en_IN", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Short meta description: first sentence(s) up to ~158 characters. */
export function shortDescription(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).replace(/[,;:–-]$/, "")}…`;
}

/** BreadcrumbList JSON-LD for a page. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
