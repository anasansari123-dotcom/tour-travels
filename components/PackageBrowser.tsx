"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useLang, usePackages } from "./Providers";
import PackageCard from "./PackageCard";
import { REGION_LIST } from "@/lib/regions";
import Link from "next/link";

export default function PackageBrowser() {
  const { packages } = usePackages();
  const { t, pick } = useLang();
  const params = useSearchParams();
  const router = useRouter();

  const q = params.get("q") ?? "";
  const region = params.get("region") ?? "";
  const duration = params.get("duration") ?? "";
  const sort = params.get("sort") ?? "";

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`/packages${next.size ? `?${next}` : ""}`, { scroll: false });
  }

  const list = useMemo(() => {
    const needle = q.toLowerCase();
    const [min, max] = duration ? duration.split("-").map(Number) : [0, 999];
    const out = packages.filter((p) => {
      const text = `${p.title} ${p.titleHi ?? ""} ${p.location} ${p.summary}`.toLowerCase();
      return (!needle || text.includes(needle)) && (!region || p.region === region) && p.days >= min && p.days <= max;
    });
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "days") out.sort((a, b) => a.days - b.days);
    return out;
  }, [packages, q, region, duration, sort]);

  return (
    <>
      <div className="filters">
        <div className="chips">
          <button type="button" className={`chip ${!region ? "on" : ""}`} onClick={() => update("region", "")}>{t("allRegions")}</button>
          {REGION_LIST.map((r) => (
            <button type="button" key={r.key} className={`chip ${region === r.key ? "on" : ""}`} onClick={() => update("region", r.key)}>
              {pick(r.name, r.nameHi)}
            </button>
          ))}
        </div>
        <div className="filter-row">
          <input className="input" defaultValue={q} key={q} placeholder={t("searchPlaceholder")}
            onKeyDown={(e) => { if (e.key === "Enter") update("q", (e.target as HTMLInputElement).value.trim()); }}
            onBlur={(e) => e.target.value.trim() !== q && update("q", e.target.value.trim())} aria-label={t("search")} />
          <select className="input" value={duration} onChange={(e) => update("duration", e.target.value)} aria-label="Duration">
            <option value="">{t("anyDuration")}</option>
            <option value="1-4">1 – 4 {t("days")}</option>
            <option value="5-7">5 – 7 {t("days")}</option>
            <option value="8-30">8+ {t("days")}</option>
          </select>
          <select className="input" value={sort} onChange={(e) => update("sort", e.target.value)} aria-label={t("sortBy")}>
            <option value="">{t("recommended")}</option>
            <option value="price-asc">{t("priceLow")}</option>
            <option value="price-desc">{t("priceHigh")}</option>
            <option value="days">{t("durationShort")}</option>
          </select>
        </div>
      </div>
      <p className="muted result-count">{list.length} {t("packagesFound")}</p>
      {list.length ? (
        <div className="grid grid-3">{list.map((p) => <PackageCard key={p.slug} pkg={p} />)}</div>
      ) : (
        <div className="empty">
          <p>{t("noResults")}</p>
          <Link href="/contact" className="btn btn-primary">{t("enquireNow")}</Link>
        </div>
      )}
    </>
  );
}
