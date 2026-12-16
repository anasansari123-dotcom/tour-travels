import type { Metadata } from "next";
import DestinationDetail from "@/components/DestinationDetail";
import { DEFAULT_DESTINATIONS } from "@/lib/destinations";
import { VERTICALS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DEFAULT_DESTINATIONS.filter((d) => !d.href).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = DEFAULT_DESTINATIONS.find((x) => x.slug === slug);
  if (!d) return { title: "Destination" };
  const v = VERTICALS[d.vertical];
  const title = `${d.name} – ${v.name.replace("ROAMRAHI ", "")} ${d.vertical === "yatras" ? "Yatra" : "Trip"}`;
  return {
    title,
    description: d.oneLine,
    alternates: { canonical: `/destinations/${d.slug}` },
    openGraph: { title, description: d.oneLine, images: [{ url: d.image }] },
    robots: d.published ? undefined : { index: false, follow: false },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  return <DestinationDetail slug={decodeURIComponent(slug)} />;
}
