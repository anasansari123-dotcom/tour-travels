import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { DEFAULT_DESTINATIONS } from "@/lib/destinations";
import { BLOGS } from "@/lib/blogs";
import { dbConfigured } from "@/lib/server/db";
import { getAllContent, publicView } from "@/lib/server/content";
import type { Destination, TourPackage } from "@/lib/types";

/** Rebuilt at most once an hour, so trips and destinations added in admin are listed for Google. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  let packages: TourPackage[] = DEFAULT_PACKAGES.filter((p) => p.published);
  let destinations: Destination[] = DEFAULT_DESTINATIONS.filter((d) => d.published);
  if (dbConfigured()) {
    try {
      const c = publicView(await getAllContent());
      packages = c.packages;
      destinations = c.destinations;
    } catch {
      // database unreachable: fall back to the starter content
    }
  }
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "daily"], ["/upcoming-trips", 0.9, "daily"], ["/yatras", 0.9, "weekly"], ["/experiences", 0.9, "weekly"],
    ["/travel-circle", 0.8, "weekly"], ["/delhi", 0.8, "weekly"], ["/customise-your-trip", 0.7, "monthly"],
    ["/activities", 0.6, "monthly"], ["/travel-journal", 0.6, "weekly"], ["/about", 0.5, "monthly"], ["/contact", 0.6, "monthly"],
    ["/faq", 0.5, "monthly"], ["/privacy-policy", 0.2, "yearly"], ["/terms-and-conditions", 0.2, "yearly"], ["/cancellation-refund-policy", 0.2, "yearly"],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency, priority })),
    ...packages.filter((p) => p.status !== "completed").map((p) => ({ url: `${site.url}/trips/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...destinations.filter((d) => !d.href).map((d) => ({ url: `${site.url}/destinations/${d.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...BLOGS.map((b) => ({ url: `${site.url}/travel-journal/${b.slug}`, lastModified: new Date(b.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
