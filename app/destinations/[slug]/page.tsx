import type { Metadata } from "next";
import DestinationDetail from "@/components/DestinationDetail";
import { DEFAULT_DESTINATIONS } from "@/lib/destinations";
import { VERTICALS } from "@/lib/site";
import { formatINR } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMeta, shortDescription } from "@/lib/seo";
import { findDestination, shareImage } from "@/lib/server/seo-content";

type Props = { params: Promise<{ slug: string }> };

/** Titles, descriptions and prices come from the database: refresh the built page every 10 minutes. */
export const revalidate = 600;

export function generateStaticParams() {
  return DEFAULT_DESTINATIONS.filter((d) => !d.href).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const d = await findDestination(slug);
  if (!d) return { title: "Destination not found", robots: { index: false, follow: true } };
  const v = VERTICALS[d.vertical];
  const kind = d.vertical === "yatras" ? "Yatra" : "Tour Package";
  const priceText = d.startingPrice ? ` Starting from ${formatINR(d.startingPrice)}* per person (approx.).` : "";
  return pageMeta({
    path: `/destinations/${d.slug}`,
    title: `${d.name} ${kind} from Delhi – ${v.short}`,
    description: shortDescription(`${d.oneLine}${priceText} Best time: ${d.bestTime}. Suggested: ${d.duration}.`),
    keywords: [
      `${d.name} ${kind.toLowerCase()}`, `${d.name} tour package`, `${d.name} trip from Delhi`, `${d.name} tour from Baghpat`,
      `${d.name} itinerary`, `best time to visit ${d.name}`, ...d.attractions.slice(0, 4), d.group,
    ],
    image: shareImage(d.image),
    noindex: !d.published,
  });
}

export default async function DestinationPage({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const d = await findDestination(slug);
  const jsonLd = d && d.published && [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: d.name,
      description: d.oneLine,
      touristType: d.vertical === "yatras" ? "Pilgrims" : "Holiday travellers",
      ...(d.attractions.length ? { includesAttraction: d.attractions.slice(0, 10).map((a) => ({ "@type": "TouristAttraction", name: a })) } : {}),
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: d.vertical === "yatras" ? "Yatras" : "Experiences", path: `/${d.vertical}` }, { name: d.name, path: `/destinations/${d.slug}` }]),
  ];
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <DestinationDetail slug={slug} />
    </>
  );
}
