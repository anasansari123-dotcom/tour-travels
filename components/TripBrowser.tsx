"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useMemo } from "react";
import { useLang, useStore } from "./Providers";
import TripCard from "./TripCard";
import { allCategories } from "@/lib/categories";
import { TRIP_TYPE_LABEL, formatDate } from "@/lib/i18n";
import { site } from "@/lib/site";
import { futureDepartures, sortTrips, todayIso, tripSection, visibleTrips } from "@/lib/trips";
import { CalendarCheckIcon, CompassIcon, UsersIcon } from "./Icons";

const BUDGETS: [string, string, string][] = [
  ["0-5000", "Under ₹5,000", "₹5,000 से कम"],
  ["5000-10000", "₹5,000 – ₹10,000", "₹5,000 – ₹10,000"],
  ["10000-20000", "₹10,000 – ₹20,000", "₹10,000 – ₹20,000"],
  ["20000-999999", "Above ₹20,000", "₹20,000 से अधिक"],
];
const DURATIONS: [string, string, string][] = [
  ["1-2", "1–2 days (weekend)", "1–2 दिन (वीकेंड)"],
  ["3-4", "3–4 days", "3–4 दिन"],
  ["5-30", "5+ days", "5+ दिन"],
];

export default function TripBrowser({ fixedCategory }: { fixedCategory?: string }) {
  const { packages, destinations, settings } = useStore();
  const { t, pick, lang } = useLang();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const get = (k: string) => params.get(k) ?? "";
  const f = {
    category: fixedCategory ?? get("category"),
    destination: get("destination"),
    month: get("month"),
    budget: get("budget"),
    duration: get("duration"),
    pickup: get("pickup"),
    type: get("type"),
    solo: get("solo"),
    section: get("section"),
  };
  const active = Object.entries(f).some(([k, v]) => v && !(k === "category" && fixedCategory));

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  }

  const today = todayIso();
  const all = useMemo(() => sortTrips(visibleTrips(packages.items)), [packages.items]);

  const filtered = useMemo(() => all.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.destination && p.destination !== f.destination) return false;
    if (f.pickup && !p.pickup.includes(f.pickup)) return false;
    if (f.section && tripSection(p, today) !== f.section) return false;
    if (f.type && p.tripType !== f.type) return false;
    if (f.solo === "solo" && !p.soloOpen) return false;
    if (f.solo === "group" && p.tripType !== "group") return false;
    if (f.duration) {
      const [a, b] = f.duration.split("-").map(Number);
      if (p.days < a || p.days > b) return false;
    }
    const confirmed = tripSection(p, today) === "confirmed";
    if (f.budget) {
      const [a, b] = f.budget.split("-").map(Number);
      if (!confirmed || !p.price || p.price < a || p.price > b) return false;
    }
    if (f.month && (!confirmed || !futureDepartures(p, today).some((d) => d.startsWith(f.month)))) return false;
    if (f.pickup && !confirmed) return false;
    return true;
  }), [all, f.category, f.destination, f.pickup, f.type, f.solo, f.duration, f.budget, f.month, today]);

  // Month-wise view of confirmed departures (a trip appears under each month it departs).
  const months = useMemo(() => {
    const map = new Map<string, { pkg: (typeof filtered)[number]; date: string }[]>();
    for (const p of filtered) {
      if (tripSection(p, today) !== "confirmed") continue;
      for (const d of futureDepartures(p, today)) {
        if (f.month && !d.startsWith(f.month)) continue;
        const key = d.slice(0, 7);
        if (!map.has(key)) map.set(key, []);
        const bucket = map.get(key)!;
        if (!bucket.some((x) => x.pkg.slug === p.slug)) bucket.push({ pkg: p, date: d });
      }
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered, today, f.month]);

  const planned = filtered.filter((p) => tripSection(p, today) === "planned");
  const custom = filtered.filter((p) => tripSection(p, today) === "custom");
  const showCustomCta = !f.month && !f.budget && !f.pickup && f.solo !== "solo" && (!f.section || f.section === "custom");

  const monthOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of all) if (tripSection(p, today) === "confirmed") for (const d of futureDepartures(p, today)) set.add(d.slice(0, 7));
    return [...set].sort();
  }, [all, today]);
  const destOptions = destinations.items.filter((d) => d.published && all.some((p) => p.destination === d.slug));
  const monthName = (ym: string) => formatDate(`${ym}-01`, lang, { month: "long", year: "numeric" });

  return (
    <>
      <div className="filters card">
        {!fixedCategory && (
          <div className="chips" role="group" aria-label={pick("Trip category", "यात्रा श्रेणी")}>
            <button type="button" className={`chip ${!f.category ? "on" : ""}`} onClick={() => update("category", "")}>{pick("All trips", "सभी यात्राएँ")}</button>
            {allCategories(settings.categories).filter((c) => c.builtin || all.some((p) => p.category === c.slug)).map((c) => (
              <button type="button" key={c.slug} className={`chip ${f.category === c.slug ? "on" : ""}`} onClick={() => update("category", c.slug)}>{pick(c.en, c.hi)}</button>
            ))}
          </div>
        )}
        <div className="filter-grid">
          <select className="input" value={f.month} onChange={(e) => update("month", e.target.value)} aria-label={pick("Departure month", "रवानगी का महीना")}>
            <option value="">{pick("Any month", "कोई भी महीना")}</option>
            {monthOptions.map((m) => <option key={m} value={m}>{monthName(m)}</option>)}
          </select>
          <select className="input" value={f.destination} onChange={(e) => update("destination", e.target.value)} aria-label={pick("Destination", "गंतव्य")}>
            <option value="">{pick("Any destination", "कोई भी गंतव्य")}</option>
            {destOptions.map((d) => <option key={d.slug} value={d.slug}>{pick(d.name, d.nameHi)}</option>)}
          </select>
          <select className="input" value={f.budget} onChange={(e) => update("budget", e.target.value)} aria-label={pick("Budget", "बजट")}>
            <option value="">{pick("Any budget", "कोई भी बजट")}</option>
            {BUDGETS.map(([v, en, hi]) => <option key={v} value={v}>{pick(en, hi)}</option>)}
          </select>
          <select className="input" value={f.duration} onChange={(e) => update("duration", e.target.value)} aria-label={pick("Duration", "अवधि")}>
            <option value="">{pick("Any duration", "कोई भी अवधि")}</option>
            {DURATIONS.map(([v, en, hi]) => <option key={v} value={v}>{pick(en, hi)}</option>)}
          </select>
          <select className="input" value={f.pickup} onChange={(e) => update("pickup", e.target.value)} aria-label={pick("Pickup location", "पिकअप स्थान")}>
            <option value="">{pick("Any pickup point", "कोई भी पिकअप")}</option>
            {site.pickupPoints.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="input" value={f.type} onChange={(e) => update("type", e.target.value)} aria-label={pick("Trip type", "यात्रा का प्रकार")}>
            <option value="">{pick("Family / Private / Group", "फ़ैमिली / प्राइवेट / ग्रुप")}</option>
            {Object.entries(TRIP_TYPE_LABEL).map(([k, l]) => <option key={k} value={k}>{pick(l.en, l.hi)}</option>)}
          </select>
          <select className="input" value={f.solo} onChange={(e) => update("solo", e.target.value)} aria-label={pick("Solo joiner or group", "सोलो या ग्रुप")}>
            <option value="">{pick("Solo Joiner / Group Trip", "सोलो जॉइनर / ग्रुप ट्रिप")}</option>
            <option value="solo">{t("soloWelcome")}</option>
            <option value="group">{pick("Group trips", "ग्रुप ट्रिप")}</option>
          </select>
          {active && <button type="button" className="btn btn-outline btn-sm" onClick={() => router.replace(pathname, { scroll: false })}>{pick("Clear filters", "फ़िल्टर हटाएँ")}</button>}
        </div>
        {(f.budget || f.month || f.pickup) && (
          <p className="muted small">{pick("Budget, month and pickup filters show only confirmed departures.", "बजट, महीना और पिकअप फ़िल्टर केवल तय यात्राएँ दिखाते हैं।")}</p>
        )}
      </div>

      <nav className="section-tabs" aria-label={pick("Trip sections", "यात्रा श्रेणियाँ")}>
        <a href="#confirmed"><CalendarCheckIcon size={16} /> {t("confirmedTrips")}</a>
        <a href="#planned"><CompassIcon size={16} /> {t("plannedTrips")}</a>
        <a href="#custom"><UsersIcon size={16} /> {t("customTrips")}</a>
      </nav>

      {/* 1. Confirmed Departures – Booking Open */}
      <section id="confirmed" className="trip-section">
        <h2 className="trip-section-title"><CalendarCheckIcon size={22} /> {t("confirmedTrips")}</h2>
        <p className="muted">{pick("Dates, price, transport, accommodation and availability confirmed.", "तारीख़, कीमत, परिवहन, ठहराव और उपलब्धता तय।")}</p>
        {months.length === 0 ? (
          <div className="empty empty-inline">
            <p>{pick("No confirmed departures right now. New departures are added here as soon as every detail is confirmed — register your interest in a planned trip below to be told first.", "अभी कोई तय यात्रा नहीं है। हर विवरण तय होते ही नई यात्राएँ यहाँ जोड़ी जाती हैं — सबसे पहले जानने के लिए नीचे किसी योजनाबद्ध यात्रा में अपनी रुचि दर्ज करें।")}</p>
          </div>
        ) : months.map(([ym, items]) => (
          <div key={ym} className="month-block">
            <h3 className="month-title">{monthName(ym)}</h3>
            <div className="grid grid-3">{items.map(({ pkg, date }) => <TripCard key={pkg.slug + date} pkg={pkg} date={date} />)}</div>
          </div>
        ))}
      </section>

      {/* 2. Planned Trips – Coming Soon */}
      <section id="planned" className="trip-section">
        <h2 className="trip-section-title"><CompassIcon size={22} /> {t("plannedTrips")}</h2>
        <p className="muted">{pick("Dates and prices will be announced soon. Register your interest and we will message you first.", "तारीख़ और कीमत जल्द घोषित होंगी। अपनी रुचि दर्ज करें, हम सबसे पहले आपको बताएँगे।")}</p>
        {planned.length > 0
          ? <div className="grid grid-3">{planned.map((p) => <TripCard key={p.slug} pkg={p} />)}</div>
          : <div className="empty empty-inline"><p>{pick("No planned trips match these filters.", "इन फ़िल्टर से कोई योजनाबद्ध यात्रा नहीं मिली।")}</p></div>}
      </section>

      {/* 3. Custom & Private Trips */}
      <section id="custom" className="trip-section">
        <h2 className="trip-section-title"><UsersIcon size={22} /> {t("customTrips")}</h2>
        <p className="muted">{pick("For families, friends and private groups — your dates, your pickup, your pace.", "परिवार, दोस्तों और प्राइवेट ग्रुप के लिए — आपकी तारीख़, आपका पिकअप, आपकी रफ़्तार।")}</p>
        <div className="grid grid-3">
          {custom.map((p) => <TripCard key={p.slug} pkg={p} />)}
          {showCustomCta && (
            <div className="card custom-cta">
              <h3>{pick("Plan a private trip", "प्राइवेट यात्रा प्लान करें")}</h3>
              <p className="muted">{pick("Any destination on our site, or one of your own. Tell us your dates, group size and budget.", "हमारी साइट का कोई भी गंतव्य या आपकी अपनी पसंद। अपनी तारीख़, ग्रुप और बजट बताइए।")}</p>
              <Link href="/customise-your-trip" className="btn btn-primary">{t("planYourTrip")}</Link>
            </div>
          )}
        </div>
      </section>

      {months.length === 0 && planned.length === 0 && custom.length === 0 && active && (
        <div className="empty">
          <p>{pick("No trips match these filters yet.", "इन फ़िल्टर से कोई यात्रा नहीं मिली।")}</p>
          <Link href="/customise-your-trip" className="btn btn-primary">{t("customise")}</Link>
        </div>
      )}
    </>
  );
}
