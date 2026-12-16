"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useMemo } from "react";
import { useLang, useStore } from "./Providers";
import TripCard from "./TripCard";
import { CATEGORY_LABEL, TRIP_TYPE_LABEL, formatDate } from "@/lib/i18n";
import { site } from "@/lib/site";
import { futureDepartures, isSoloOpen, sortTrips, todayIso, visibleTrips } from "@/lib/trips";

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
  const { packages, destinations } = useStore();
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
    if (f.type && p.tripType !== f.type) return false;
    if (f.solo === "solo" && !isSoloOpen(p)) return false;
    if (f.solo === "group" && p.tripType !== "group") return false;
    if (f.duration) {
      const [a, b] = f.duration.split("-").map(Number);
      if (p.days < a || p.days > b) return false;
    }
    if (f.budget) {
      const [a, b] = f.budget.split("-").map(Number);
      if (!p.price || p.price < a || p.price > b) return false;
    }
    if (f.month && !futureDepartures(p, today).some((d) => d.startsWith(f.month))) return false;
    return true;
  }), [all, f.category, f.destination, f.pickup, f.type, f.solo, f.duration, f.budget, f.month, today]);

  // Month-wise view of confirmed departures (a trip appears under each month it departs).
  const months = useMemo(() => {
    const map = new Map<string, { pkg: (typeof filtered)[number]; date: string }[]>();
    for (const p of filtered) {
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

  const undated = filtered.filter((p) => futureDepartures(p, today).length === 0);

  const monthOptions = useMemo(() => {
    const set = new Set<string>();
    for (const p of all) for (const d of futureDepartures(p, today)) set.add(d.slice(0, 7));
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
            {Object.entries(CATEGORY_LABEL).map(([k, l]) => (
              <button type="button" key={k} className={`chip ${f.category === k ? "on" : ""}`} onClick={() => update("category", k)}>{pick(l.en, l.hi)}</button>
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
          <p className="muted small">{pick("Budget, month and pickup filters show only trips whose price, dates and pickup points are confirmed.", "बजट, महीना और पिकअप फ़िल्टर केवल उन्हीं यात्राओं को दिखाते हैं जिनकी कीमत, तारीख़ और पिकअप तय हैं।")}</p>
        )}
      </div>

      {months.map(([ym, items]) => (
        <section key={ym} className="month-block">
          <h2 className="month-title">{monthName(ym)} {pick("Trips", "की यात्राएँ")}</h2>
          <div className="grid grid-3">{items.map(({ pkg, date }) => <TripCard key={pkg.slug + date} pkg={pkg} date={date} />)}</div>
        </section>
      ))}

      {undated.length > 0 && (
        <section className="month-block">
          <h2 className="month-title">{pick("Planned trips — enquiry open", "योजनाबद्ध यात्राएँ — पूछताछ खुली")}</h2>
          <p className="muted">{pick("Dates, prices and seats are published only after the arrangements are confirmed. Enquire now to be told first.", "तारीख़, कीमत और सीटें व्यवस्था तय होने के बाद ही प्रकाशित की जाती हैं। सबसे पहले जानने के लिए अभी पूछें।")}</p>
          <div className="grid grid-3">{undated.map((p) => <TripCard key={p.slug} pkg={p} />)}</div>
        </section>
      )}

      {months.length === 0 && undated.length === 0 && (
        <div className="empty">
          <p>{pick("No trips match these filters yet.", "इन फ़िल्टर से कोई यात्रा नहीं मिली।")}</p>
          <Link href="/customise-your-trip" className="btn btn-primary">{t("customise")}</Link>
        </div>
      )}
    </>
  );
}
