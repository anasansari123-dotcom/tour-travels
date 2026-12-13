"use client";

import { useState } from "react";
import type { Region, TourPackage } from "@/lib/types";
import { REGION_LIST } from "@/lib/regions";

const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Resize an uploaded image in the browser so it fits in localStorage. */
function fileToDataUrl(file: File, maxW = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, maxW / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      image.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const EMPTY: TourPackage = {
  slug: "", title: "", titleHi: "", region: "uttarakhand", location: "", days: 5, nights: 4, price: 10000,
  image: "", summary: "", summaryHi: "", highlights: [], itinerary: [], inclusions: [], exclusions: [],
  bestTime: "", featured: false, popular: false, rating: 4.5,
};

export default function PackageForm({
  initial, takenSlugs, onSave, onCancel,
}: { initial: TourPackage; takenSlugs: string[]; onSave: (p: TourPackage) => void; onCancel: () => void }) {
  const isNew = !initial.slug;
  const [f, setF] = useState({
    ...initial,
    oldPrice: initial.oldPrice ?? "",
    highlightsText: initial.highlights.join("\n"),
    inclusionsText: initial.inclusions.join("\n"),
    exclusionsText: initial.exclusions.join("\n"),
    itineraryText: initial.itinerary.map((d) => `${d.title} | ${d.desc}`).join("\n"),
  });
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((prev) => ({ ...prev, [k]: v }));
  const input = (k: keyof typeof f) => ({
    value: f[k] as string | number,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value as never),
  });

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try { set("image", await fileToDataUrl(file)); } catch { setError("Could not read that image."); }
    setUploading(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const slug = slugify(f.slug || f.title);
    if (!f.title.trim()) return setError("Title is required.");
    if (!slug) return setError("Please enter a URL slug using English letters.");
    if (slug !== initial.slug && takenSlugs.includes(slug)) return setError(`Another package already uses the URL "/packages/${slug}".`);
    if (!f.image) return setError("Please add an image URL or upload a photo.");
    const pkg: TourPackage = {
      slug,
      title: f.title.trim(),
      titleHi: f.titleHi?.trim() || undefined,
      region: f.region as Region,
      location: f.location.trim(),
      days: Number(f.days) || 1,
      nights: Number(f.nights) || 0,
      price: Number(f.price) || 0,
      oldPrice: f.oldPrice ? Number(f.oldPrice) : undefined,
      image: f.image,
      summary: f.summary.trim(),
      summaryHi: f.summaryHi?.trim() || undefined,
      highlights: lines(f.highlightsText),
      inclusions: lines(f.inclusionsText),
      exclusions: lines(f.exclusionsText),
      itinerary: lines(f.itineraryText).map((l) => {
        const [title, ...rest] = l.split("|");
        return { title: title.trim(), desc: rest.join("|").trim() };
      }),
      bestTime: f.bestTime.trim(),
      featured: f.featured,
      popular: f.popular,
      rating: Math.min(5, Math.max(0, Number(f.rating) || 0)),
    };
    onSave(pkg);
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={isNew ? "Add package" : "Edit package"}>
      <form className="modal" onSubmit={submit}>
        <h2>{isNew ? "Add new package" : `Edit: ${initial.title}`}</h2>
        <div className="admin-form">
          <label className="full"><span>Package title (English) *</span>
            <input className="input" {...input("title")} onBlur={() => isNew && !f.slug && set("slug", slugify(f.title))} required />
          </label>
          <label><span>Title in Hindi <span className="hint">(optional)</span></span><input className="input" {...input("titleHi")} /></label>
          <label><span>URL slug <span className="hint">/packages/…</span></span><input className="input" {...input("slug")} placeholder="auto from title" /></label>
          <label><span>Destination *</span>
            <select className="input" {...input("region")}>{REGION_LIST.map((r) => <option key={r.key} value={r.key}>{r.name}</option>)}</select>
          </label>
          <label><span>Places covered</span><input className="input" {...input("location")} placeholder="Manali · Solang · Kasol" /></label>
          <label><span>Days</span><input className="input" type="number" min={1} {...input("days")} /></label>
          <label><span>Nights</span><input className="input" type="number" min={0} {...input("nights")} /></label>
          <label><span>Price per person (₹) *</span><input className="input" type="number" min={0} {...input("price")} required /></label>
          <label><span>Original price (₹) <span className="hint">shows a discount badge</span></span><input className="input" type="number" min={0} {...input("oldPrice")} /></label>
          <label><span>Best time to visit</span><input className="input" {...input("bestTime")} /></label>
          <label><span>Rating (0–5)</span><input className="input" type="number" step="0.1" min={0} max={5} {...input("rating")} /></label>
          <label className="full"><span>Image URL <span className="hint">or upload a photo below</span></span>
            <input className="input" value={f.image.startsWith("data:") ? "(uploaded image)" : f.image} onChange={(e) => set("image", e.target.value)} placeholder="https://…" />
          </label>
          <label className="full"><span>Upload photo</span>
            <input type="file" accept="image/*" onChange={onFile} />{uploading && <span className="hint"> Processing…</span>}
          </label>
          <label className="full"><span>Short description (English)</span><textarea className="input" rows={3} {...input("summary")} /></label>
          <label className="full"><span>Short description (Hindi) <span className="hint">(optional)</span></span><textarea className="input" rows={3} {...input("summaryHi")} /></label>
          <label className="full"><span>Highlights <span className="hint">— one per line</span></span><textarea className="input" rows={4} {...input("highlightsText")} /></label>
          <label className="full"><span>Day-wise itinerary <span className="hint">— one day per line: Title | Description</span></span>
            <textarea className="input" rows={6} {...input("itineraryText")} placeholder={"Arrive Manali | Check in and evening at Mall Road\nSolang Valley | Snow activities"} />
          </label>
          <label><span>Inclusions <span className="hint">— one per line</span></span><textarea className="input" rows={5} {...input("inclusionsText")} /></label>
          <label><span>Exclusions <span className="hint">— one per line</span></span><textarea className="input" rows={5} {...input("exclusionsText")} /></label>
          <div className="checks full">
            <label><input type="checkbox" checked={f.popular} onChange={(e) => set("popular", e.target.checked)} /> Show in Popular</label>
            <label><input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> Show in Featured</label>
          </div>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{isNew ? "Add package" : "Save changes"}</button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
