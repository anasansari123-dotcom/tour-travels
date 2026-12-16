import type { Metadata } from "next";
import TripDetail from "@/components/TripDetail";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DEFAULT_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = DEFAULT_PACKAGES.find((x) => x.slug === slug);
  if (!p) return { title: "Trip" };
  const title = `${p.title} – ${p.days} Days / ${p.nights} Nights`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/trips/${p.slug}` },
    openGraph: { title, description: p.summary, images: [{ url: p.image }] },
  };
}

export default async function TripPage({ params }: Props) {
  const { slug } = await params;
  const p = DEFAULT_PACKAGES.find((x) => x.slug === slug);
  const jsonLd = p && {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: p.title,
    description: p.summary,
    image: p.image,
    provider: { "@type": "TravelAgency", name: site.fullName, url: site.url },
    itinerary: { "@type": "ItemList", itemListElement: p.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title })) },
    ...(p.price ? { offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: `${site.url}/trips/${p.slug}` } } : {}),
  };
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <TripDetail slug={decodeURIComponent(slug)} />
    </>
  );
}
