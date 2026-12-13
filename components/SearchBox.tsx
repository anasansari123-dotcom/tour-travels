"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLang } from "./Providers";
import { SearchIcon } from "./Icons";
import { REGION_LIST } from "@/lib/regions";

export default function SearchBox() {
  const { t, pick } = useLang();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [duration, setDuration] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (region) params.set("region", region);
    if (duration) params.set("duration", duration);
    router.push(`/packages${params.size ? `?${params}` : ""}`);
  }

  return (
    <form className="search-box" onSubmit={submit} role="search">
      <h2 className="search-title">{t("searchTitle")}</h2>
      <div className="search-fields">
        <label className="field">
          <span className="sr-only">{t("search")}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPlaceholder")} />
        </label>
        <label className="field">
          <span className="sr-only">{t("destinations")}</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">{t("anyDestination")}</option>
            {REGION_LIST.map((r) => <option key={r.key} value={r.key}>{pick(r.name, r.nameHi)}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="sr-only">Duration</span>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="">{t("anyDuration")}</option>
            <option value="1-4">1 – 4 {t("days")}</option>
            <option value="5-7">5 – 7 {t("days")}</option>
            <option value="8-30">8+ {t("days")}</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary"><SearchIcon size={18} /> {t("search")}</button>
      </div>
    </form>
  );
}
