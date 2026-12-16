"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import WaLink from "./Wa";
import { useLang } from "./Providers";
import { CalendarIcon, ClockIcon, PinIcon, UsersIcon, WalletIcon } from "./Icons";
import { CATEGORY_LABEL, STATUS_LABEL, formatDate, formatINR } from "@/lib/i18n";
import { isSoloOpen, nextDeparture, tripWaMessage } from "@/lib/trips";
import type { TourPackage } from "@/lib/types";

export function CategoryBadge({ category }: { category: string }) {
  const { pick } = useLang();
  const l = CATEGORY_LABEL[category];
  return <span className={`badge badge-cat cat-${category}`}>{pick(l.en, l.hi)}</span>;
}

export function StatusBadge({ status }: { status: string }) {
  const { pick } = useLang();
  const l = STATUS_LABEL[status];
  if (!l) return null;
  return <span className={`status status-${status}`}>{pick(l.en, l.hi)}</span>;
}

export default function TripCard({ pkg, date }: { pkg: TourPackage; date?: string }) {
  const { t, pick, lang } = useLang();
  const next = date ?? nextDeparture(pkg);
  const href = `/trips/${pkg.slug}`;

  return (
    <article className="card trip-card">
      <Link href={href} className="trip-media" aria-label={pkg.title}>
        <SmartImage src={pkg.image} alt={pkg.title} />
        <CategoryBadge category={pkg.category} />
        {isSoloOpen(pkg) && <span className="badge badge-solo">{t("soloWelcome")}</span>}
      </Link>
      <div className="trip-body">
        <div className="trip-top">
          <StatusBadge status={pkg.status} />
          {pkg.labels.slice(0, 2).map((l) => <span key={l} className="mini-label">{l}</span>)}
        </div>
        <h3 className="trip-title"><Link href={href}>{pick(pkg.title, pkg.titleHi)}</Link></h3>
        <ul className="trip-facts">
          <li className={next ? "next-dep" : ""}>
            <CalendarIcon size={16} />
            {next ? <><strong>{t("nextDeparture")}:</strong>&nbsp;{formatDate(next, lang)}</> : t("datesSoon")}
          </li>
          <li><PinIcon size={16} /> {t("pickup")}: {pkg.pickup.length ? pkg.pickup.join(", ") : t("pickupTbc")}</li>
          <li><ClockIcon size={16} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</li>
          {pkg.seats != null && pkg.status !== "fully-booked" && <li><UsersIcon size={16} /> {pkg.seats} {t("seatsLeft")}</li>}
        </ul>
        <div className="trip-foot">
          <div className="trip-price">
            <WalletIcon size={16} />
            {pkg.price ? <span><strong>{formatINR(pkg.price)}</strong> <small>{t("perPerson")}</small></span> : <span className="muted">{t("priceOnRequest")}</span>}
          </div>
          <div className="trip-actions">
            <Link href={href} className="btn btn-outline btn-sm">{t("viewItinerary")}</Link>
            <WaLink message={tripWaMessage(pkg, next)} className="btn btn-primary btn-sm" icon={false}>{t("enquireNow")}</WaLink>
          </div>
        </div>
      </div>
    </article>
  );
}
