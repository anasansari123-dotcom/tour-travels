import { cache } from "react";
import { DEFAULT_PACKAGES } from "../packages";
import { DEFAULT_DESTINATIONS } from "../destinations";
import { DEFAULT_SETTINGS } from "../site";
import type { CategoryDef, Destination, TourPackage } from "../types";
import { dbConfigured } from "./db";
import { getAllContent } from "./content";

/**
 * Content for page titles, descriptions and structured data. Reads the live database
 * (so trips added in /admin get proper SEO) and falls back to the starter content.
 * cache() runs it once per request even when metadata and the page both ask.
 */
export const seoContent = cache(async (): Promise<{ packages: TourPackage[]; destinations: Destination[]; categories: CategoryDef[] }> => {
  if (dbConfigured()) {
    try {
      const c = await getAllContent();
      return { packages: c.packages, destinations: c.destinations, categories: c.settings.categories ?? [] };
    } catch {
      // fall through to the starter content
    }
  }
  return { packages: DEFAULT_PACKAGES, destinations: DEFAULT_DESTINATIONS, categories: DEFAULT_SETTINGS.categories };
});

/** A trip by its current or an earlier link. */
export async function findTrip(slug: string) {
  const { packages, categories } = await seoContent();
  return { trip: packages.find((p) => p.slug === slug) ?? packages.find((p) => p.previousSlugs?.includes(slug)), categories };
}

export async function findDestination(slug: string) {
  const { destinations } = await seoContent();
  return destinations.find((d) => d.slug === slug) ?? destinations.find((d) => d.previousSlugs?.includes(slug));
}

/** Uploaded photos (data: URLs) can't be share images; use the default then. */
export const shareImage = (src?: string) => (src && /^(https:\/\/|\/(?!\/))/.test(src) ? src : undefined);
