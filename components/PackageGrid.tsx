"use client";

import { usePackages } from "./Providers";
import PackageCard from "./PackageCard";
import type { Region } from "@/lib/types";

/** Renders packages from the store with simple filters (used on home & region pages). */
export default function PackageGrid({
  region, featured, popular, limit, exclude,
}: { region?: Region; featured?: boolean; popular?: boolean; limit?: number; exclude?: string }) {
  const { packages } = usePackages();
  let list = packages.filter(
    (p) => (!region || p.region === region) && (!featured || p.featured) && (!popular || p.popular) && p.slug !== exclude
  );
  if (limit) list = list.slice(0, limit);
  if (!list.length) return <p className="muted">No packages yet.</p>;
  return (
    <div className="grid grid-3">
      {list.map((p) => <PackageCard key={p.slug} pkg={p} />)}
    </div>
  );
}
