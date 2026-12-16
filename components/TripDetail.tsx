"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import EnquiryForm from "./EnquiryForm";
import WaLink from "./Wa";
import { TripGrid } from "./Grids";
import { CategoryBadge, StatusBadge } from "./TripCard";
import { useLang, useStore } from "./Providers";
import {
  BedIcon, BusIcon, CalendarCheckIcon, CalendarIcon, CheckCircleIcon, ClockIcon, HeadphonesIcon, InfoIcon,
  PhoneIcon, PinIcon, ShieldCheckIcon, UsersIcon, UtensilsIcon, WalletIcon, XCircleIcon,
} from "./Icons";
import { CATEGORY_LABEL, TRIP_TYPE_LABEL, formatDate, formatINR } from "@/lib/i18n";
import { futureDepartures, isSoloOpen, tripWaMessage } from "@/lib/trips";

export default function TripDetail({ slug }: { slug: string }) {
  const { packages, destinations, ready, settings } = useStore();
  const { t, pick, lang } = useLang();
  const pkg = packages.get(slug);

  if (!pkg || !pkg.published) {
    if (!ready) return <div className="section container">…</div>;
    return (
      <section className="section container center narrow">
        <h1>{pick("Trip not found", "यात्रा नहीं मिली")}</h1>
        <p className="muted">{pick("This trip may have been removed or is not published yet.", "यह यात्रा हटाई जा चुकी है या अभी प्रकाशित नहीं है।")}</p>
        <Link href="/upcoming-trips" className="btn btn-primary">{t("upcomingTrips")}</Link>
      </section>
    );
  }

  const dates = futureDepartures(pkg);
  const dest = pkg.destination ? destinations.get(pkg.destination) : undefined;
  const circle = pkg.category === "travel-circle";
  const tbc = pick("Shared once confirmed for this departure", "इस यात्रा के लिए तय होने पर बताया जाएगा");
  const cat = CATEGORY_LABEL[pkg.category];
  const catPath = circle ? "/travel-circle" : `/${pkg.category}`;

  return (
    <>
      <section className="detail-hero">
        <SmartImage src={pkg.image} alt={pkg.title} sizes="100vw" priority />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">{t("home")}</Link> / <Link href={catPath}>{pick(cat.en, cat.hi)}</Link> / {pick(pkg.title, pkg.titleHi)}
          </nav>
          <div className="detail-badges">
            <CategoryBadge category={pkg.category} />
            <StatusBadge status={pkg.status} />
            {isSoloOpen(pkg) && <span className="badge badge-solo">{t("soloWelcome")}</span>}
          </div>
          <h1>{pick(pkg.title, pkg.titleHi)}</h1>
          <div className="detail-facts">
            <span><ClockIcon size={17} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</span>
            <span><PinIcon size={17} /> {pkg.location}</span>
            <span><CalendarIcon size={17} /> {dates[0] ? `${t("nextDeparture")}: ${formatDate(dates[0], lang)}` : t("datesSoon")}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container detail-layout">
          <div>
            <div className="detail-block">
              <h2>{t("overview")}</h2>
              <p>{pick(pkg.summary, pkg.summaryHi)}</p>
              <dl className="facts-grid">
                <div><dt><PinIcon size={18} /> {pick("Departure location", "रवानगी स्थान")}</dt><dd>{pkg.pickup.length ? pkg.pickup.join(", ") : t("pickupTbc")}</dd></div>
                <div><dt><CalendarCheckIcon size={18} /> {pick("Departure dates", "रवानगी की तारीख़ें")}</dt><dd>{dates.length ? dates.map((d) => formatDate(d, lang)).join(" · ") : t("datesSoon")}</dd></div>
                <div><dt><WalletIcon size={18} /> {pick("Price per person", "प्रति व्यक्ति कीमत")}</dt><dd>{pkg.price ? formatINR(pkg.price) : t("priceOnRequest")}</dd></div>
                <div><dt><UsersIcon size={18} /> {pick("Trip type", "यात्रा का प्रकार")}</dt><dd>{pick(TRIP_TYPE_LABEL[pkg.tripType].en, TRIP_TYPE_LABEL[pkg.tripType].hi)}{pkg.seats != null ? ` · ${pkg.seats} ${t("seatsLeft")}` : ""}</dd></div>
              </dl>
              {pkg.highlights.length > 0 && (
                <>
                  <h3 style={{ marginTop: "1.4rem" }}>{t("highlights")}</h3>
                  <ul className="check-list yes highlights">
                    {pkg.highlights.map((h) => <li key={h}><CheckCircleIcon size={18} /> {h}</li>)}
                  </ul>
                </>
              )}
              {pkg.labels.length > 0 && <div className="label-row">{pkg.labels.map((l) => <span key={l} className="mini-label">{l}</span>)}</div>}
            </div>

            {pkg.itinerary.length > 0 && (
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
            )}

            <div className="detail-block">
              <h2>{pick("Stay, transport & meals", "ठहराव, परिवहन और भोजन")}</h2>
              <dl className="facts-grid">
                <div><dt><BedIcon size={18} /> {pick("Stay and accommodation", "ठहरने की व्यवस्था")}</dt><dd>{pkg.stay || tbc}</dd></div>
                <div><dt><BusIcon size={18} /> {pick("Transportation", "परिवहन")}</dt><dd>{pkg.transport || tbc}</dd></div>
                <div><dt><UtensilsIcon size={18} /> {pick("Meals", "भोजन")}</dt><dd>{pkg.meals || tbc}</dd></div>
              </dl>
            </div>

            <div className="grid grid-2">
              <div className="detail-block">
                <h2>{t("inclusions")}</h2>
                {pkg.inclusions.length
                  ? <ul className="check-list yes">{pkg.inclusions.map((x) => <li key={x}><CheckCircleIcon size={18} /> {x}</li>)}</ul>
                  : <p className="muted">{tbc}</p>}
              </div>
              <div className="detail-block">
                <h2>{t("exclusions")}</h2>
                {pkg.exclusions.length
                  ? <ul className="check-list no">{pkg.exclusions.map((x) => <li key={x}><XCircleIcon size={18} /> {x}</li>)}</ul>
                  : <p className="muted">{tbc}</p>}
              </div>
            </div>

            {circle && (
              <div className="detail-block circle-block">
                <h2>{pick("Travel Circle details", "ट्रैवल सर्कल विवरण")}</h2>
                <dl className="facts-list">
                  <div><dt><UsersIcon size={18} /> {pick("Solo joiners", "अकेले यात्री")}</dt><dd>{isSoloOpen(pkg) ? pick("Yes — individuals can join this departure.", "हाँ — अकेले यात्री इस यात्रा से जुड़ सकते हैं।") : pick("Not open for solo joiners on this departure.", "इस यात्रा में अकेले यात्रियों के लिए जगह नहीं है।")}</dd></div>
                  <div><dt><UsersIcon size={18} /> {pick("Group size", "ग्रुप का आकार")}</dt><dd>{pkg.capacity ? `${pkg.capacity} ${pick("travellers", "यात्री")}` : tbc}</dd></div>
                  <div><dt><HeadphonesIcon size={18} /> {pick("Trip coordinator", "ट्रिप कोऑर्डिनेटर")}</dt><dd>{pkg.coordinator || pick("A designated coordinator travels with the group. Contact details are shared before departure.", "ग्रुप के साथ एक निर्धारित कोऑर्डिनेटर रहेगा। संपर्क विवरण रवानगी से पहले दिया जाएगा।")}</dd></div>
                  <div><dt><BedIcon size={18} /> {pick("Room-sharing policy", "रूम-शेयरिंग नीति")}</dt><dd>{pkg.roomSharing || tbc}</dd></div>
                  <div><dt><InfoIcon size={18} /> {pick("Participation criteria", "भागीदारी की शर्तें")}</dt><dd>{pkg.participation || tbc}</dd></div>
                  <div><dt><ShieldCheckIcon size={18} /> {pick("Group conduct & safety", "ग्रुप आचरण और सुरक्षा")}</dt><dd>{pkg.safety || tbc} <Link href="/travel-circle#safety" className="link-arrow">{pick("Safety guidelines", "सुरक्षा दिशानिर्देश")} →</Link></dd></div>
                </dl>
              </div>
            )}

            <div className="detail-block">
              <h2>{pick("Cancellation & important notes", "रद्दीकरण और ज़रूरी बातें")}</h2>
              <p>{pkg.cancellation || <>{pick("As per our ", "हमारी ")}<Link href="/cancellation-refund-policy" className="link-arrow">{t("refund")}</Link>{pick(", unless different terms are shared with your booking.", " के अनुसार, जब तक बुकिंग के साथ अलग शर्तें न बताई जाएँ।")}</>}</p>
              {pkg.notes && <p className="muted">{pkg.notes}</p>}
            </div>
          </div>

          <aside className="sidebar">
            <div className="card price-card">
              <small className="muted">{pick("Price per person", "प्रति व्यक्ति कीमत")}</small>
              <div className="price">{pkg.price ? formatINR(pkg.price) : t("priceOnRequest")}</div>
              <small className="muted">{dates[0] ? `${t("nextDeparture")}: ${formatDate(dates[0], lang)}` : t("datesSoon")}</small>
              <WaLink message={tripWaMessage(pkg, dates[0])}>{t("whatsappEnquiry")}</WaLink>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn btn-outline"><PhoneIcon size={18} /> {t("callUs")}</a>
            </div>
            <div className="card price-card">
              <h3>{circle ? pick("Enquire / Join This Trip", "पूछें / इस यात्रा से जुड़ें") : t("enquireNow")}</h3>
              <EnquiryForm kind="trip" defaultDestination={pkg.title} compact />
            </div>
          </aside>
        </div>
      </section>

      <div className="sticky-cta">
        <div>
          <strong>{pkg.price ? formatINR(pkg.price) : t("priceOnRequest")}</strong>
          <small>{dates[0] ? formatDate(dates[0], lang) : t("datesSoon")}</small>
        </div>
        <WaLink message={tripWaMessage(pkg, dates[0])} className="btn btn-wa btn-sm">{t("enquireNow")}</WaLink>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>{dest ? pick(`More about ${dest.name}`, `${dest.nameHi ?? dest.name} के बारे में`) : pick("More trips", "और यात्राएँ")}</h2>
            {dest && <Link href={`/destinations/${dest.slug}`} className="link-arrow">{t("viewDestination")} →</Link>}
          </div>
          <TripGrid category={pkg.category} exclude={pkg.slug} limit={3} />
        </div>
      </section>
    </>
  );
}
