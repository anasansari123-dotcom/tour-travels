"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useLang, useStore } from "./Providers";
import { SearchIcon } from "./Icons";
import { destinationHref, SEARCH_SUGGESTIONS } from "@/lib/destinations";
import { searchAll } from "@/lib/search";

export default function SearchBox() {
  const { t, pick } = useLang();
  const { destinations, packages } = useStore();
  const router = useRouter();
  const [q, setQ] = useState("");

  const live = useMemo(() => (q.trim().length >= 2 ? searchAll(q, destinations.items, packages.items) : null), [q, destinations.items, packages.items]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  }

  return (
    <form className="search-box" onSubmit={submit} role="search">
      <h2 className="search-title">{t("searchTitle")}</h2>
      <div className="search-row">
        <label className="field search-field">
          <span className="sr-only">{t("search")}</span>
          <SearchIcon size={20} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPlaceholder")} autoComplete="off" />
        </label>
        <button type="submit" className="btn btn-primary">{t("search")}</button>
      </div>
      {live && (
        <div className="search-live" aria-live="polite">
          {live.destinations.length + live.trips.length === 0 ? (
            <p className="muted">{pick("No match yet. Try another name, or ask us on WhatsApp.", "कोई परिणाम नहीं। दूसरा नाम आज़माएँ या व्हाट्सऐप पर पूछें।")}</p>
          ) : (
            <ul>
              {live.destinations.slice(0, 5).map((d) => (
                <li key={d.slug}><Link href={destinationHref(d)}>{pick(d.name, d.nameHi)} <small>{d.group}</small></Link></li>
              ))}
              {live.trips.slice(0, 4).map((p) => (
                <li key={p.slug}><Link href={`/trips/${p.slug}`}>{pick(p.title, p.titleHi)} <small>{p.days}D / {p.nights}N</small></Link></li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className="chips search-chips">
        {SEARCH_SUGGESTIONS.slice(0, 10).map((s) => (
          <button type="button" key={s} className="chip chip-sm" onClick={() => router.push(`/search?q=${encodeURIComponent(s)}`)}>{s}</button>
        ))}
      </div>
    </form>
  );
}
