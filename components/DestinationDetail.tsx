"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import SmartImage from "./SmartImage";
import EnquiryForm from "./EnquiryForm";
import WaLink from "./Wa";
import { TripGrid } from "./Grids";
import { useLang, useStore } from "./Providers";
import { BedIcon, BusIcon, CalendarIcon, CheckCircleIcon, ClockIcon, InfoIcon, LandmarkIcon, MountainIcon, PinIcon, XCircleIcon } from "./Icons";
import { VERTICALS, WA_MESSAGES } from "@/lib/site";
import { visibleTrips } from "@/lib/trips";
import { destinationHref } from "@/lib/destinations";

/** Destination detail page (brief Part 9). */
export default function DestinationDetail({ slug }: { slug: string }) {
  const { destinations, packages, ready } = useStore();
  const { t, pick } = useLang();
  const d = destinations.get(slug);
  const router = useRouter();
  // An old link of a destination whose link was changed in admin: forward to the current page.
  const moved = d ? undefined : destinations.items.find((x) => x.previousSlugs?.includes(slug));
  useEffect(() => { if (moved) router.replace(destinationHref(moved)); }, [moved, router]);

  if (!d || !d.published) {
    if (!ready || moved) return <div className="section container">…</div>;
    return (
      <section className="section container center narrow">
        <h1>{pick("Destination not found", "गंतव्य नहीं मिला")}</h1>
        <Link href="/yatras" className="btn btn-primary">{t("yatras")}</Link>{" "}
        <Link href="/experiences" className="btn btn-outline">{t("experiences")}</Link>
      </section>
    );
  }

  const v = VERTICALS[d.vertical];
  const trips = visibleTrips(packages.items).filter((p) => p.destination === d.slug);
  const tbc = pick("Shared with each confirmed package", "हर तय पैकेज के साथ बताया जाएगा");
  const first = trips[0];

  return (
    <>
      <section className="detail-hero detail-hero-lg">
        <SmartImage src={d.image} alt={d.name} sizes="100vw" priority />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">{t("home")}</Link> / <Link href={v.path}>{pick(v.short, v.shortHi)}</Link> / {pick(d.name, d.nameHi)}
          </nav>
          <span className={`badge badge-cat cat-${d.vertical} static`}>{v.name} · {pick(v.tagline, v.taglineHi)}</span>
          <h1>{pick(d.name, d.nameHi)}</h1>
          <p className="detail-lead">{pick(d.oneLine, d.oneLineHi)}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container detail-layout">
          <div>
            <div className="detail-block">
              <h2>{pick(`About ${d.name}`, `${d.nameHi ?? d.name} के बारे में`)}</h2>
              <p>{pick(d.about, d.aboutHi)}</p>
              <dl className="facts-grid">
                <div><dt><CalendarIcon size={18} /> {t("bestTime")}</dt><dd>{d.bestTime}</dd></div>
                <div><dt><ClockIcon size={18} /> {pick("Suggested trip duration", "सुझाई गई अवधि")}</dt><dd>{d.duration}</dd></div>
              </dl>
            </div>

            <div className="detail-block">
              <h2>{pick("Top attractions & places to visit", "मुख्य आकर्षण और घूमने की जगहें")}</h2>
              <ul className="check-list yes highlights">
                {d.attractions.map((a) => <li key={a}>{d.vertical === "yatras" ? <LandmarkIcon size={18} /> : <MountainIcon size={18} />} {a}</li>)}
              </ul>
            </div>

            <div className="detail-block">
              <h2>{pick("Sample itinerary", "नमूना यात्रा कार्यक्रम")}</h2>
              <ol className="timeline">
                {d.itinerary.map((x, i) => (
                  <li key={i}>
                    <span className="day-num">{t("day")} {i + 1}</span>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="muted small">{pick("A sample plan. The final itinerary is shared with each package.", "यह नमूना योजना है। अंतिम कार्यक्रम हर पैकेज के साथ दिया जाता है।")}</p>
            </div>

            <div className="detail-block">
              <h2>{pick("Departure, stay & transport", "रवानगी, ठहराव और परिवहन")}</h2>
              <dl className="facts-grid">
                <div><dt><PinIcon size={18} /> {pick("Departure / pickup", "रवानगी / पिकअप")}</dt><dd>{first?.pickup.length ? first.pickup.join(", ") : tbc}</dd></div>
                <div><dt><BedIcon size={18} /> {pick("Accommodation", "ठहराव")}</dt><dd>{first?.stay || tbc}</dd></div>
                <div><dt><BusIcon size={18} /> {pick("Transportation", "परिवहन")}</dt><dd>{first?.transport || tbc}</dd></div>
              </dl>
              <div className="grid grid-2" style={{ marginTop: "1rem" }}>
                <div>
                  <h3>{t("inclusions")}</h3>
                  {first?.inclusions.length ? <ul className="check-list yes">{first.inclusions.map((x) => <li key={x}><CheckCircleIcon size={18} /> {x}</li>)}</ul> : <p className="muted">{tbc}</p>}
                </div>
                <div>
                  <h3>{t("exclusions")}</h3>
                  {first?.exclusions.length ? <ul className="check-list no">{first.exclusions.map((x) => <li key={x}><XCircleIcon size={18} /> {x}</li>)}</ul> : <p className="muted">{tbc}</p>}
                </div>
              </div>
            </div>

            <div className="detail-block">
              <h2>{pick("Important travel information", "ज़रूरी यात्रा जानकारी")}</h2>
              <ul className="check-list info">{d.travelInfo.map((x) => <li key={x}><InfoIcon size={18} /> {x}</li>)}</ul>
            </div>

            <div className="detail-block">
              <h2>FAQs</h2>
              <div className="faq-list">
                {d.faqs.map((f) => (
                  <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            </div>
          </div>

          <aside className="sidebar">
            <div className="card price-card">
              <h3>{pick(`Plan your ${d.name} trip`, `अपनी ${d.nameHi ?? d.name} यात्रा की योजना`)}</h3>
              <p className="muted small">{pick("Ask for available dates, itinerary and package price.", "उपलब्ध तारीख़, कार्यक्रम और पैकेज की कीमत पूछें।")}</p>
              <WaLink message={WA_MESSAGES.destination(d.name)}>{t("whatsappEnquiry")}</WaLink>
            </div>
            <div className="card price-card">
              <h3>{t("enquireNow")}</h3>
              <EnquiryForm kind="contact" defaultDestination={d.name} compact />
            </div>
          </aside>
        </div>
      </section>

      <div className="sticky-cta">
        <div><strong>{pick(d.name, d.nameHi)}</strong><small>{d.duration}</small></div>
        <WaLink message={WA_MESSAGES.destination(d.name)} className="btn btn-wa btn-sm">{t("enquireNow")}</WaLink>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head"><h2>{pick("Related packages & upcoming departures", "संबंधित पैकेज और आगामी यात्राएँ")}</h2></div>
          <TripGrid destination={d.slug} emptyText={pick(`No ${d.name} departure is published yet. Ask us on WhatsApp for the next plan.`, `${d.nameHi ?? d.name} की कोई यात्रा अभी प्रकाशित नहीं है। अगली योजना के लिए व्हाट्सऐप पर पूछें।`)} />
        </div>
      </section>
    </>
  );
}
