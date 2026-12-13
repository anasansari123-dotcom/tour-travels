"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import { useLang, usePackages } from "./Providers";
import { REGION_LIST } from "@/lib/regions";

export default function RegionTiles() {
  const { packages } = usePackages();
  const { pick, t } = useLang();
  return (
    <div className="grid grid-3">
      {REGION_LIST.map((r) => {
        const count = packages.filter((p) => p.region === r.key).length;
        return (
          <Link key={r.key} href={r.path} className="region-tile">
            <SmartImage src={r.image} alt={r.name} />
            <div className="region-tile-body">
              <h3>{pick(r.name, r.nameHi)}</h3>
              <p>{pick(r.tagline, r.taglineHi)}</p>
              <span className="count">{count} {t("packages")}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
