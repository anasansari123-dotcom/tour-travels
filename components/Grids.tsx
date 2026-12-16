"use client";

import Link from "next/link";
import { useLang, useStore } from "./Providers";
import TripCard from "./TripCard";
import DestinationCard from "./DestinationCard";
import { groupDestinations } from "@/lib/destinations";
import { sortTrips, visibleTrips } from "@/lib/trips";
import type { TripCategory, Vertical } from "@/lib/types";

/** Trips from the store (home, vertical and destination pages). */
export function TripGrid({
  category, destination, limit, exclude, featured, emptyText,
}: { category?: TripCategory | TripCategory[]; destination?: string; limit?: number; exclude?: string; featured?: boolean; emptyText?: React.ReactNode }) {
  const { packages } = useStore();
  const { pick } = useLang();
  const cats = category ? (Array.isArray(category) ? category : [category]) : null;
  let list = sortTrips(visibleTrips(packages.items)).filter(
    (p) => (!cats || cats.includes(p.category)) && (!destination || p.destination === destination) && p.slug !== exclude && (!featured || p.featured)
  );
  if (limit) list = list.slice(0, limit);
  if (!list.length) {
    return (
      <div className="empty">
        <p>{emptyText ?? pick("New departures will be announced soon. Ask us on WhatsApp to be told first.", "नई यात्राएँ जल्द घोषित होंगी। सबसे पहले जानने के लिए व्हाट्सऐप पर पूछें।")}</p>
        <Link href="/customise-your-trip" className="btn btn-outline btn-sm">{pick("Plan a custom trip", "अपनी यात्रा बनाएँ")}</Link>
      </div>
    );
  }
  return <div className="grid grid-3">{list.map((p) => <TripCard key={p.slug} pkg={p} />)}</div>;
}

/** Destination cards, optionally grouped under their region headings. */
export function DestinationGrid({
  vertical, grouped = false, limit, slugs,
}: { vertical?: Vertical; grouped?: boolean; limit?: number; slugs?: string[] }) {
  const { destinations } = useStore();
  const { pick } = useLang();
  let list = destinations.items.filter((d) => d.published && (!vertical || d.vertical === vertical));
  if (slugs) list = slugs.map((s) => list.find((d) => d.slug === s)).filter((d): d is NonNullable<typeof d> => !!d);
  if (limit) list = list.slice(0, limit);

  if (!grouped) {
    return <div className="grid grid-4">{list.map((d) => <DestinationCard key={d.slug} d={d} />)}</div>;
  }
  return (
    <div className="dest-groups">
      {groupDestinations(list).map((g) => (
        <section key={g.group} className="dest-group">
          <h3 className="group-title">{pick(g.group, g.groupHi)}</h3>
          <div className="grid grid-4">{g.items.map((d) => <DestinationCard key={d.slug} d={d} showCategory={false} />)}</div>
        </section>
      ))}
    </div>
  );
}
