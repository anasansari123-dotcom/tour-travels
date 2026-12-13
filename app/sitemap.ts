import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { BLOGS } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about", "/packages", "/uttarakhand-tours", "/himachal-tours", "/rajasthan-tours", "/blog", "/contact",
    "/privacy-policy", "/terms-and-conditions", "/cancellation-refund-policy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...DEFAULT_PACKAGES.map((p) => ({ url: `${site.url}/packages/${p.slug}`, lastModified: now, priority: 0.9 })),
    ...BLOGS.map((b) => ({ url: `${site.url}/blog/${b.slug}`, lastModified: new Date(b.date), priority: 0.6 })),
  ];
}
