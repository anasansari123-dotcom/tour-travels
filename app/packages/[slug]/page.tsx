import type { Metadata } from "next";
import PackageDetail from "@/components/PackageDetail";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DEFAULT_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = DEFAULT_PACKAGES.find((x) => x.slug === slug);
  if (!p) return { title: "Tour Package" };
  const title = `${p.title} – ${p.days}D/${p.nights}N from ₹${p.price.toLocaleString("en-IN")}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/packages/${p.slug}` },
    openGraph: { title, description: p.summary, images: [{ url: p.image }] },
  };
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const p = DEFAULT_PACKAGES.find((x) => x.slug === slug);
  const jsonLd = p && {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: p.title,
    description: p.summary,
    image: p.image,
    touristType: p.region,
    itinerary: { "@type": "ItemList", itemListElement: p.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })) },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: `${site.url}/packages/${p.slug}` },
  };
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <PackageDetail slug={decodeURIComponent(slug)} />
    </>
  );
}
