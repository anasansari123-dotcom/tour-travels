import type { Metadata } from "next";
import TripDetail from "@/components/TripDetail";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { site } from "@/lib/site";
import { categoryInfo } from "@/lib/categories";
import { breadcrumbJsonLd, pageMeta, shortDescription } from "@/lib/seo";
import { formatINR } from "@/lib/i18n";
import { findTrip, shareImage } from "@/lib/server/seo-content";

type Props = { params: Promise<{ slug: string }> };

/** Titles, descriptions and prices come from the database: refresh the built page every 10 minutes. */
export const revalidate = 600;

export function generateStaticParams() {
  return DEFAULT_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const { trip: p, categories } = await findTrip(slug);
  if (!p) return { title: "Trip not found", robots: { index: false, follow: true } };
  const cat = categoryInfo(p.category, categories);
  const duration = `${p.days} Days / ${p.nights} Nights`;
  const priceText = p.price ? ` ${formatINR(p.price)} per person.` : p.startingPrice ? ` Starting from ${formatINR(p.startingPrice)}* (approx.).` : "";
  const places = p.location.split(/[·,|]/).map((x) => x.trim()).filter(Boolean);
  return pageMeta({
    path: `/trips/${p.slug}`,
    title: `${p.title} – ${duration} Tour Package`,
    description: shortDescription(`${p.title} (${duration}) from Delhi NCR.${priceText} ${p.summary}`),
    keywords: [
      p.title, `${p.title} package`, ...places.map((x) => `${x} tour package`), ...places.map((x) => `${x} trip from Delhi`),
      `${cat.en} from Delhi`, `${p.days} days ${p.nights} nights tour`,
    ],
    image: shareImage(p.image),
    noindex: !p.published || p.status === "completed",
  });
}

export default async function TripPage({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const { trip: p, categories } = await findTrip(slug);
  const cat = p && categoryInfo(p.category, categories);
  const price = p?.price ?? p?.startingPrice;
  const jsonLd = p && p.published && [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: p.title,
      description: p.summary,
      ...(shareImage(p.image) ? { image: shareImage(p.image)!.startsWith("/") ? `${site.url}${p.image}` : p.image } : {}),
      touristType: cat?.en,
      provider: { "@type": "TravelAgency", name: site.fullName, url: site.url },
      itinerary: { "@type": "ItemList", itemListElement: p.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })) },
      ...(price ? { offers: { "@type": "Offer", price, priceCurrency: "INR", url: `${site.url}/trips/${p.slug}`, availability: p.status === "fully-booked" ? "https://schema.org/SoldOut" : "https://schema.org/InStock" } } : {}),
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: cat!.en, path: cat!.path }, { name: p.title, path: `/trips/${p.slug}` }]),
  ];
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <TripDetail slug={slug} />
    </>
  );
}
