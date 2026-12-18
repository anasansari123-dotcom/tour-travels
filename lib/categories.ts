import { CATEGORY_LABEL } from "./i18n";
import type { CategoryDef } from "./types";

/**
 * Trip categories. Three are built in (they have their own pages: /yatras, /experiences,
 * /travel-circle). The owner can add more in /admin → Categories; those are kept in
 * settings.categories and listed under Upcoming Trips (/upcoming-trips?category=…).
 */
export const BUILTIN_CATEGORIES = ["yatras", "experiences", "travel-circle"] as const;

export const CATEGORY_COLORS = ["#c2410c", "#7c3aed", "#0f766e", "#be185d", "#1d4ed8", "#4d7c0f", "#a16207", "#334155"];

export interface CategoryInfo {
  slug: string;
  en: string;
  hi: string;
  color?: string;
  builtin: boolean;
  /** Page listing this category's trips. */
  path: string;
}

const BUILTIN_PATH: Record<string, string> = { yatras: "/yatras", experiences: "/experiences", "travel-circle": "/travel-circle" };

export function isBuiltinCategory(slug: string) {
  return (BUILTIN_CATEGORIES as readonly string[]).includes(slug);
}

export function allCategories(custom: CategoryDef[] = []): CategoryInfo[] {
  const builtin = BUILTIN_CATEGORIES.map((slug) => ({ slug, ...CATEGORY_LABEL[slug], builtin: true, path: BUILTIN_PATH[slug] }));
  const extra = custom
    .filter((c) => !isBuiltinCategory(c.slug))
    .map((c) => ({ slug: c.slug, en: c.name, hi: c.nameHi || c.name, color: c.color, builtin: false, path: `/upcoming-trips?category=${c.slug}` }));
  return [...builtin, ...extra];
}

/** Label, colour and page for a trip's category; unknown (deleted) categories fall back to their slug. */
export function categoryInfo(slug: string, custom: CategoryDef[] = []): CategoryInfo {
  const found = allCategories(custom).find((c) => c.slug === slug);
  if (found) return found;
  const en = slug.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase()) || "Trips";
  return { slug, en, hi: en, builtin: false, path: "/upcoming-trips" };
}
