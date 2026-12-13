"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import EnquiryForm from "./EnquiryForm";
import PackageGrid from "./PackageGrid";
import { packageWaMessage } from "./PackageCard";
import { useLang, usePackages } from "./Providers";
import { CalendarIcon, CheckIcon, ClockIcon, PhoneIcon, PinIcon, StarIcon, WhatsAppIcon, XIcon } from "./Icons";
import { formatINR } from "@/lib/i18n";
import { REGIONS } from "@/lib/regions";
import { site, waLink } from "@/lib/site";

export default function PackageDetail({ slug }: { slug: string }) {
  const { getBySlug, ready } = usePackages();
  const { t, pick } = useLang();
  const pkg = getBySlug(slug);

  if (!pkg) {
    if (!ready) return <div className="section container">…</div>;
    return (
      <section className="section container center narrow">
        <h1>{pick("Package not found", "पैकेज नहीं मिला")}</h1>
        <p className="muted">{pick("This package may have been removed.", "यह पैकेज हटाया जा चुका है।")}</p>
        <Link href="/packages" className="btn btn-primary">{t("allPackages")}</Link>
      </section>
    );
  }

  const region = REGIONS[pkg.region];

  return (
    <>
      <section className="detail-hero">
        <SmartImage src={pkg.image} alt={pkg.title} sizes="100vw" priority />
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("home")}</Link> / <Link href={region.path}>{pick(region.name, region.nameHi)}</Link> / {pick(pkg.title, pkg.titleHi)}
          </div>
          <h1>{pick(pkg.title, pkg.titleHi)}</h1>
          <div className="detail-facts">
            <span><ClockIcon size={17} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</span>
            <span><PinIcon size={17} /> {pkg.location}</span>
            <span><StarIcon size={16} /> {pkg.rating.toFixed(1)}</span>
            <span><CalendarIcon size={17} /> {t("bestTime")}: {pkg.bestTime}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container detail-layout">
          <div>
            <div className="detail-block">
              <h2>{t("overview")}</h2>
              <p>{pick(pkg.summary, pkg.summaryHi)}</p>
              <h3 style={{ marginTop: "1.2rem" }}>{t("highlights")}</h3>
              <ul className="check-list yes highlights">
                {pkg.highlights.map((h) => <li key={h}><CheckIcon size={18} /> {h}</li>)}
              </ul>
            </div>

            <div className="detail-block">
              <h2>{t("itinerary")}</h2>
              <ol className="timeline">
                {pkg.itinerary.map((d, i) => (
                  <li key={i}>
                    <span className="day-num">{t("day")} {i + 1}</span>
                    <h3>{d.title}</h3>
                    <p>{d.desc}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-2">
              <div className="detail-block">
                <h2>{t("inclusions")}</h2>
                <ul className="check-list yes">{pkg.inclusions.map((x) => <li key={x}><CheckIcon size={18} /> {x}</li>)}</ul>
              </div>
              <div className="detail-block">
                <h2>{t("exclusions")}</h2>
                <ul className="check-list no">{pkg.exclusions.map((x) => <li key={x}><XIcon size={18} /> {x}</li>)}</ul>
              </div>
            </div>
          </div>

          <aside className="sidebar">
            <div className="card price-card">
              <small className="muted">{t("startingFrom")}</small>
              <div className="price">
                {formatINR(pkg.price)} {pkg.oldPrice ? <s>{formatINR(pkg.oldPrice)}</s> : null}
              </div>
              <small className="muted">{t("perPerson")} · {pick("twin sharing", "दो व्यक्ति साझा")}</small>
              <a href={waLink(packageWaMessage(pkg))} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon size={18} /> {t("whatsappEnquiry")}
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-outline"><PhoneIcon size={18} /> {t("callUs")}</a>
            </div>
            <div className="card price-card">
              <h3>{t("enquireNow")}</h3>
              <EnquiryForm defaultDestination={pkg.title} compact />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>{pick(`More ${region.name} tours`, `और ${region.nameHi} टूर`)}</h2>
            <Link href={region.path} className="link-arrow">{t("viewAll")} →</Link>
          </div>
          <PackageGrid region={pkg.region} exclude={pkg.slug} limit={3} />
        </div>
      </section>
    </>
  );
}
