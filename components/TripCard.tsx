"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import WaLink from "./Wa";
import { useLang, useStore } from "./Providers";
import { categoryInfo } from "@/lib/categories";
import { CalendarIcon, ClockIcon, PinIcon, UsersIcon, WalletIcon } from "./Icons";
import { STATUS_LABEL, formatDate, formatINR } from "@/lib/i18n";
import { displayStatus, interestWaMessage, isSoloOpen, nextDeparture, tripSection, tripWaMessage } from "@/lib/trips";
import type { TourPackage } from "@/lib/types";

export function CategoryBadge({ category }: { category: string }) {
  const { pick } = useLang();
  const { settings } = useStore();
  const c = categoryInfo(category, settings.categories);
  return <span className={`badge badge-cat cat-${category}`} style={c.color ? { background: c.color, color: "#fff" } : undefined}>{pick(c.en, c.hi)}</span>;
}

export function StatusBadge({ status }: { status: string }) {
  const { pick } = useLang();
  const l = STATUS_LABEL[status];
  if (!l) return null;
  return <span className={`status status-${status}`}>{pick(l.en, l.hi)}</span>;
}

/**
 * Trip card. What it shows depends on the trip's section (brief P0-B):
 * - Confirmed: date, pickup, seats (if kept), price, "Enquire Now".
 * - Planned: "Dates and prices will be announced soon." + "Register Your Interest";
 *   with a starting price set in admin: "Starting from ₹X* (approx.)".
 * - Custom & private: "Plan Your Trip".
 * Unconfirmed trips never show "Booking Open", "Pickup to be confirmed", "Price on request" or the solo label.
 */
export default function TripCard({ pkg, date }: { pkg: TourPackage; date?: string }) {
  const { t, pick, lang } = useLang();
  const section = tripSection(pkg);
  const next = section === "confirmed" ? date ?? nextDeparture(pkg) : undefined;
  const href = `/trips/${pkg.slug}`;

  return (
    <article className={`card trip-card trip-${section}`}>
      <Link href={href} className="trip-media" aria-label={pkg.title}>
        <SmartImage src={pkg.image} alt={pkg.title} />
        <CategoryBadge category={pkg.category} />
        {isSoloOpen(pkg) && <span className="badge badge-solo">{t("soloWelcome")}</span>}
      </Link>
      <div className="trip-body">
        <div className="trip-top">
          <StatusBadge status={displayStatus(pkg)} />
          {pkg.labels.slice(0, 2).map((l) => <span key={l} className="mini-label">{l}</span>)}
        </div>
        <h3 className="trip-title"><Link href={href}>{pick(pkg.title, pkg.titleHi)}</Link></h3>
        <ul className="trip-facts">
          {section === "confirmed" && next && (
            <li className="next-dep"><CalendarIcon size={16} /><strong>{t("nextDeparture")}:</strong>&nbsp;{formatDate(next, lang)}</li>
          )}
          {section === "planned" && <li><CalendarIcon size={16} /> {pkg.startingPrice ? t("datesOnlySoon") : t("datesSoon")}</li>}
          {section === "custom" && <li><CalendarIcon size={16} /> {pick("Your dates, your group — planned on request.", "आपकी तारीख़, आपका ग्रुप — अनुरोध पर योजना।")}</li>}
          {pkg.location && <li><PinIcon size={16} /> {pkg.location}</li>}
          {section === "confirmed" && pkg.pickup.length > 0 && <li><PinIcon size={16} /> {t("pickup")}: {pkg.pickup.join(", ")}</li>}
          <li><ClockIcon size={16} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</li>
          {section === "confirmed" && pkg.seats != null && pkg.status !== "fully-booked" && <li><UsersIcon size={16} /> {pkg.seats} {t("seatsLeft")}</li>}
        </ul>
        <div className="trip-foot">
          {section === "confirmed" && pkg.price ? (
            <div className="trip-price"><WalletIcon size={16} /><span><strong>{formatINR(pkg.price)}</strong> <small>{t("perPerson")}</small></span></div>
          ) : section === "planned" && pkg.startingPrice ? (
            <div className="trip-price trip-price-from"><WalletIcon size={16} /><span><small>{t("startingFrom")}</small> <strong>{formatINR(pkg.startingPrice)}*</strong> <small className="approx">{t("approxPrice")}</small></span></div>
          ) : <span />}
          <div className="trip-actions">
            <Link href={href} className="btn btn-outline btn-sm">{section === "confirmed" ? t("viewItinerary") : t("viewDetails")}</Link>
            {section === "confirmed" && <WaLink message={tripWaMessage(pkg, next)} className="btn btn-primary btn-sm" icon={false}>{t("enquireNow")}</WaLink>}
            {section === "planned" && <WaLink message={interestWaMessage(pkg)} className="btn btn-primary btn-sm" icon={false}>{t("registerInterest")}</WaLink>}
            {section === "custom" && <Link href={`/customise-your-trip?destination=${encodeURIComponent(pkg.title)}`} className="btn btn-primary btn-sm">{t("planYourTrip")}</Link>}
          </div>
        </div>
      </div>
    </article>
  );
}
