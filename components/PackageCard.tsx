"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import { useLang } from "./Providers";
import { ClockIcon, PinIcon, StarIcon, WhatsAppIcon } from "./Icons";
import { formatINR } from "@/lib/i18n";
import { REGIONS } from "@/lib/regions";
import { waLink } from "@/lib/site";
import type { TourPackage } from "@/lib/types";

export function packageWaMessage(p: TourPackage) {
  return `Hello! I'm interested in the "${p.title}" package (${p.days}D/${p.nights}N, from ${formatINR(p.price)}). Please share details and availability.`;
}

export default function PackageCard({ pkg }: { pkg: TourPackage }) {
  const { t, pick } = useLang();
  const region = REGIONS[pkg.region];
  const off = pkg.oldPrice ? Math.round(((pkg.oldPrice - pkg.price) / pkg.oldPrice) * 100) : 0;

  return (
    <article className="card pkg-card">
      <Link href={`/packages/${pkg.slug}`} className="pkg-media" aria-label={pkg.title}>
        <SmartImage src={pkg.image} alt={pkg.title} />
        <span className="badge badge-region">{pick(region.name, region.nameHi)}</span>
        {off > 0 && <span className="badge badge-off">{off}% OFF</span>}
      </Link>
      <div className="pkg-body">
        <div className="pkg-meta">
          <span><ClockIcon size={15} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</span>
          <span className="rating"><StarIcon size={14} /> {pkg.rating.toFixed(1)}</span>
        </div>
        <h3 className="pkg-title">
          <Link href={`/packages/${pkg.slug}`}>{pick(pkg.title, pkg.titleHi)}</Link>
        </h3>
        <p className="pkg-loc"><PinIcon size={15} /> {pkg.location}</p>
        <div className="pkg-foot">
          <div>
            <small className="muted">{t("startingFrom")}</small>
            <div className="price">
              {formatINR(pkg.price)}
              {pkg.oldPrice ? <s>{formatINR(pkg.oldPrice)}</s> : null}
            </div>
            <small className="muted">{t("perPerson")}</small>
          </div>
          <div className="pkg-actions">
            <a href={waLink(packageWaMessage(pkg))} target="_blank" rel="noopener noreferrer" className="btn-icon wa" aria-label={t("whatsappEnquiry")} title={t("whatsappEnquiry")}>
              <WhatsAppIcon size={20} />
            </a>
            <Link href={`/packages/${pkg.slug}`} className="btn btn-primary btn-sm">{t("viewDetails")}</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
