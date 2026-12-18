"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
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
import { categoryInfo } from "@/lib/categories";
import { TRIP_TYPE_LABEL, formatDate, formatINR } from "@/lib/i18n";
import { displayStatus, futureDepartures, interestWaMessage, isSoloOpen, tripSection, tripWaMessage } from "@/lib/trips";

export default function TripDetail({ slug }: { slug: string }) {
  const { packages, destinations, ready, settings } = useStore();
  const { t, pick, lang } = useLang();
  const pkg = packages.get(slug);
  const router = useRouter();
  // An old link of a trip whose link was changed in admin: forward to the current page.
  const moved = pkg ? undefined : packages.items.find((p) => p.previousSlugs?.includes(slug));
  useEffect(() => { if (moved) router.replace(`/trips/${moved.slug}`); }, [moved, router]);

  if (!pkg || !pkg.published) {
    if (!ready || moved) return <div className="section container">…</div>;
    return (
      <section className="section container center narrow">
        <h1>{pick("Trip not found", "यात्रा नहीं मिली")}</h1>
        <p className="muted">{pick("This trip may have been removed or is not published yet.", "यह यात्रा हटाई जा चुकी है या अभी प्रकाशित नहीं है।")}</p>
        <Link href="/upcoming-trips" className="btn btn-primary">{t("upcomingTrips")}</Link>
      </section>
    );
  }

  const section = tripSection(pkg);
  const confirmed = section === "confirmed";
  const dates = confirmed ? futureDepartures(pkg) : [];
  const dateLine = confirmed && dates[0] ? `${t("nextDeparture")}: ${formatDate(dates[0], lang)}` : section === "custom" ? pick("Dates planned on request", "तारीख़ अनुरोध पर तय") : t("datesSoon");
  const waMessage = section === "planned" ? interestWaMessage(pkg) : tripWaMessage(pkg, dates[0]);
  const ctaLabel = section === "planned" ? t("registerInterest") : section === "custom" ? t("planYourTrip") : t("enquireNow");
  const hasStay = !!(pkg.stay || pkg.transport || pkg.meals);
  const dest = pkg.destination ? destinations.get(pkg.destination) : undefined;
  const circle = pkg.category === "travel-circle";
  const tbc = pick("Shared once confirmed for this departure", "इस यात्रा के लिए तय होने पर बताया जाएगा");
  const cat = categoryInfo(pkg.category, settings.categories);
  const catPath = cat.path;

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
            <StatusBadge status={displayStatus(pkg)} />
            {isSoloOpen(pkg) && <span className="badge badge-solo">{t("soloWelcome")}</span>}
          </div>
          <h1>{pick(pkg.title, pkg.titleHi)}</h1>
          <div className="detail-facts">
            <span><ClockIcon size={17} /> {pkg.days} {t("days")} / {pkg.nights} {t("nights")}</span>
            <span><PinIcon size={17} /> {pkg.location}</span>
            <span><CalendarIcon size={17} /> {dateLine}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container detail-layout">
          <div>
            <div className="detail-block">
              <h2>{t("overview")}</h2>
              <p>{pick(pkg.summary, pkg.summaryHi)}</p>
              {confirmed ? (
                <dl className="facts-grid">
                  {pkg.pickup.length > 0 && <div><dt><PinIcon size={18} /> {pick("Pickup points", "पिकअप स्थान")}</dt><dd>{pkg.pickup.join(", ")}</dd></div>}
                  <div><dt><CalendarCheckIcon size={18} /> {pick("Departure dates", "रवानगी की तारीख़ें")}</dt><dd>{dates.map((d) => formatDate(d, lang)).join(" · ")}</dd></div>
                  <div><dt><WalletIcon size={18} /> {pick("Price per person", "प्रति व्यक्ति कीमत")}</dt><dd>{formatINR(pkg.price!)}</dd></div>
                  <div><dt><UsersIcon size={18} /> {pick("Trip type", "यात्रा का प्रकार")}</dt><dd>{pick(TRIP_TYPE_LABEL[pkg.tripType].en, TRIP_TYPE_LABEL[pkg.tripType].hi)}{pkg.seats != null && pkg.status !== "fully-booked" ? ` · ${pkg.seats} ${t("seatsLeft")}` : ""}</dd></div>
                </dl>
              ) : (
                <div className={`status-note note-${section}`}>
                  <InfoIcon size={20} />
                  <div>
                    <strong>{section === "planned" ? t("plannedTrips") : t("customTrips")}</strong>
                    <p>{section === "planned"
                      ? pkg.startingPrice
                        ? pick(`Dates will be announced soon. Expected price starts from ${formatINR(pkg.startingPrice)} per person (approx.); the final price is shared when the departure is confirmed. Register your interest and we will message you first.`, `तारीख़ जल्द घोषित होंगी। अनुमानित कीमत ${formatINR(pkg.startingPrice)} प्रति व्यक्ति से शुरू; अंतिम कीमत यात्रा तय होने पर बताई जाएगी। अपनी रुचि दर्ज करें, हम सबसे पहले आपको बताएँगे।`)
                        : pick("Dates and prices will be announced soon. Register your interest and we will message you as soon as this departure is confirmed.", "तारीख़ और कीमत जल्द घोषित होंगी। अपनी रुचि दर्ज करें, यह यात्रा तय होते ही हम आपको बताएँगे।")
                      : pick("Planned for your family, friends or private group. Tell us your dates, departure city and group size and we will send a quote.", "आपके परिवार, दोस्तों या प्राइवेट ग्रुप के लिए। अपनी तारीख़, रवानगी शहर और ग्रुप साइज़ बताइए, हम कोटेशन भेजेंगे।")}</p>
                  </div>
                </div>
              )}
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

            {hasStay && (
              <div className="detail-block">
                <h2>{pick("Stay, transport & meals", "ठहराव, परिवहन और भोजन")}</h2>
                <dl className="facts-grid">
                  {pkg.stay && <div><dt><BedIcon size={18} /> {pick("Stay and accommodation", "ठहरने की व्यवस्था")}</dt><dd>{pkg.stay}</dd></div>}
                  {pkg.transport && <div><dt><BusIcon size={18} /> {pick("Transportation", "परिवहन")}</dt><dd>{pkg.transport}</dd></div>}
                  {pkg.meals && <div><dt><UtensilsIcon size={18} /> {pick("Meals", "भोजन")}</dt><dd>{pkg.meals}</dd></div>}
                </dl>
              </div>
            )}

            {(pkg.inclusions.length > 0 || pkg.exclusions.length > 0) && <div className="grid grid-2">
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
            </div>}

            {circle && (
              <div className="detail-block circle-block">
                <h2>{pick("Travel Circle details", "ट्रैवल सर्कल विवरण")}</h2>
                <dl className="facts-list">
                  <div><dt><UsersIcon size={18} /> {pick("Solo joiners", "अकेले यात्री")}</dt><dd>{!pkg.soloOpen ? pick("This trip is for groups that book together.", "यह यात्रा साथ बुक करने वाले ग्रुप के लिए है।") : isSoloOpen(pkg) ? pick("Yes — individuals can join this departure.", "हाँ — अकेले यात्री इस यात्रा से जुड़ सकते हैं।") : pick("Solo joiners can register their interest now; seats open once the departure is confirmed.", "अकेले यात्री अभी अपनी रुचि दर्ज कर सकते हैं; यात्रा तय होने पर सीटें खुलेंगी।")}</dd></div>
                  {pkg.capacity ? <div><dt><UsersIcon size={18} /> {pick("Group size", "ग्रुप का आकार")}</dt><dd>{`${pkg.capacity} ${pick("travellers", "यात्री")}`}</dd></div> : null}
                  <div><dt><HeadphonesIcon size={18} /> {pick("Trip coordinator", "ट्रिप कोऑर्डिनेटर")}</dt><dd>{pkg.coordinator || pick("A designated coordinator travels with the group. Contact details are shared before departure.", "ग्रुप के साथ एक निर्धारित कोऑर्डिनेटर रहेगा। संपर्क विवरण रवानगी से पहले दिया जाएगा।")}</dd></div>
                  {pkg.roomSharing && <div><dt><BedIcon size={18} /> {pick("Room-sharing policy", "रूम-शेयरिंग नीति")}</dt><dd>{pkg.roomSharing}</dd></div>}
                  {pkg.participation && <div><dt><InfoIcon size={18} /> {pick("Participation criteria", "भागीदारी की शर्तें")}</dt><dd>{pkg.participation}</dd></div>}
                  <div><dt><ShieldCheckIcon size={18} /> {pick("Group conduct & safety", "ग्रुप आचरण और सुरक्षा")}</dt><dd>{pkg.safety ? <>{pkg.safety} </> : null}<Link href="/travel-circle#safety" className="link-arrow">{pick("Safety guidelines", "सुरक्षा दिशानिर्देश")} →</Link></dd></div>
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
              {confirmed ? (
                <>
                  <small className="muted">{pick("Price per person", "प्रति व्यक्ति कीमत")}</small>
                  <div className="price">{formatINR(pkg.price!)}</div>
                </>
              ) : (
                <>
                  <div className="price price-soon">{section === "planned" ? pick("Coming Soon", "जल्द आ रहा है") : pick("Custom & Private", "कस्टम और प्राइवेट")}</div>
                  {section === "planned" && pkg.startingPrice && (
                    <p className="price-from">{t("startingFrom")} <strong>{formatINR(pkg.startingPrice)}*</strong> {t("perPerson")}<br /><small className="muted">*{t("approxPrice")}</small></p>
                  )}
                </>
              )}
              <small className="muted">{dateLine}</small>
              <WaLink message={waMessage}>{section === "confirmed" ? t("whatsappEnquiry") : ctaLabel}</WaLink>
              {section === "custom" && <Link href={`/customise-your-trip?destination=${encodeURIComponent(pkg.title)}`} className="btn btn-primary">{t("planYourTrip")}</Link>}
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn btn-outline"><PhoneIcon size={18} /> {t("callUs")}</a>
            </div>
            <div className="card price-card">
              <h3>{section === "planned" ? t("registerInterest") : circle ? pick("Enquire / Join This Trip", "पूछें / इस यात्रा से जुड़ें") : t("enquireNow")}</h3>
              <EnquiryForm kind="trip" trip={pkg.title} compact />
            </div>
          </aside>
        </div>
      </section>

      <div className="sticky-cta">
        <div>
          <strong>{confirmed ? formatINR(pkg.price!) : pick(pkg.title, pkg.titleHi)}</strong>
          <small>{dateLine}</small>
        </div>
        <WaLink message={waMessage} className="btn btn-wa btn-sm">{ctaLabel}</WaLink>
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
