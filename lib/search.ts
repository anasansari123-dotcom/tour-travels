import type { Destination, TourPackage } from "./types";

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[–—-]/g, " ").replace(/[^a-z0-9ऀ-ॿ ]/g, "").replace(/\s+/g, " ").trim();

/** Match published destinations and trips against a free-text query. */
export function searchAll(query: string, destinations: Destination[], trips: TourPackage[]) {
  const words = norm(query).split(" ").filter(Boolean);
  const hit = (text: string) => {
    const n = norm(text);
    return words.every((w) => n.includes(w));
  };
  const dests = destinations.filter(
    (d) => d.published && hit(`${d.name} ${d.nameHi ?? ""} ${d.group} ${d.oneLine} ${d.attractions.join(" ")}`)
  );
  const destSlugs = new Set(dests.map((d) => d.slug));
  const out = trips.filter(
    (p) => p.published && p.status !== "completed" &&
      (hit(`${p.title} ${p.titleHi ?? ""} ${p.location} ${p.summary}`) || (p.destination ? destSlugs.has(p.destination) : false))
  );
  return { destinations: dests, trips: out };
}
