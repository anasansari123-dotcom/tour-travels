"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SearchBox from "./SearchBox";
import DestinationCard from "./DestinationCard";
import TripCard from "./TripCard";
import { useLang, useStore } from "./Providers";
import { searchAll } from "@/lib/search";

export default function SearchResults() {
  const q = useSearchParams().get("q") ?? "";
  const { destinations, packages } = useStore();
  const { pick, t } = useLang();
  const res = q ? searchAll(q, destinations.items, packages.items) : null;

  return (
    <>
      <SearchBox />
      {res && (
        <div style={{ marginTop: "2rem" }}>
          <h1 className="search-heading">{pick(`Results for “${q}”`, `“${q}” के परिणाम`)}</h1>
          {res.destinations.length > 0 && (
            <>
              <h2 className="month-title">{pick("Destinations", "गंतव्य")}</h2>
              <div className="grid grid-4">{res.destinations.map((d) => <DestinationCard key={d.slug} d={d} />)}</div>
            </>
          )}
          {res.trips.length > 0 && (
            <>
              <h2 className="month-title">{pick("Packages & departures", "पैकेज और यात्राएँ")}</h2>
              <div className="grid grid-3">{res.trips.map((p) => <TripCard key={p.slug} pkg={p} />)}</div>
            </>
          )}
          {res.destinations.length + res.trips.length === 0 && (
            <div className="empty">
              <p>{pick("We could not find that yet — but we may still be able to plan it for you.", "यह अभी सूची में नहीं है — पर हम फिर भी आपकी यात्रा की योजना बना सकते हैं।")}</p>
              <Link href="/customise-your-trip" className="btn btn-primary">{t("customise")}</Link>
            </div>
          )}
        </div>
      )}
    </>
  );
}
