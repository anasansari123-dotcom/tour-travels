import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { DEFAULT_DESTINATIONS } from "@/lib/destinations";
import { BLOGS } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "", "/yatras", "/experiences", "/travel-circle", "/upcoming-trips", "/activities", "/customise-your-trip", "/delhi",
    "/travel-journal", "/about", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/cancellation-refund-policy",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...DEFAULT_DESTINATIONS.filter((d) => d.published && !d.href).map((d) => ({ url: `${site.url}/destinations/${d.slug}`, lastModified: now, priority: 0.8 })),
    ...DEFAULT_PACKAGES.filter((p) => p.published).map((p) => ({ url: `${site.url}/trips/${p.slug}`, lastModified: now, priority: 0.9 })),
    ...BLOGS.map((b) => ({ url: `${site.url}/travel-journal/${b.slug}`, lastModified: new Date(b.date), priority: 0.6 })),
  ];
}
