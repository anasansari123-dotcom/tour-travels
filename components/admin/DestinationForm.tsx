"use client";

import { useState } from "react";
import type { Destination, Vertical } from "@/lib/types";
import { ImageField, LinkField, lines, nextPreviousSlugs, slugify, uniqueSlug } from "./shared";

export const EMPTY_DEST: Destination = {
  slug: "", name: "", nameHi: "", vertical: "yatras", group: "", groupHi: "", oneLine: "", oneLineHi: "", about: "", aboutHi: "",
  attractions: [], bestTime: "", duration: "", itinerary: [], travelInfo: [], faqs: [], image: "", published: false,
};

export default function DestinationForm({
  initial, takenSlugs, groups, onSave, onCancel,
}: { initial: Destination; takenSlugs: string[]; groups: string[]; onSave: (d: Destination) => Promise<void>; onCancel: () => void }) {
  const isNew = !initial.slug;
  const [f, setF] = useState({
    ...initial,
    startingPrice: initial.startingPrice ? String(initial.startingPrice) : "",
    attractionsText: initial.attractions.join("\n"),
    itineraryText: initial.itinerary.map((d) => `${d.title} | ${d.desc}`).join("\n"),
    infoText: initial.travelInfo.join("\n"),
    faqText: initial.faqs.map((x) => `${x.q} | ${x.a}`).join("\n"),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const input = (k: keyof typeof f) => ({
    value: (f[k] ?? "") as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value as never),
  });
  const pairs = (s: string) => lines(s).map((l) => { const [a, ...b] = l.split("|"); return [a.trim(), b.join("|").trim()] as const; });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setError("Name is required.");
    const slug = isNew ? uniqueSlug(f.name, takenSlugs, "destination") : initial.href ? initial.slug : slugify(f.slug) || initial.slug;
    if (!isNew && slug !== initial.slug && takenSlugs.includes(slug)) return setError(`The link "/destinations/${slug}" is already used by another destination. Please choose a different one.`);
    if (!f.image) return setError("Please add a cover photo.");
    const dest: Destination = {
      slug,
      previousSlugs: isNew ? undefined : nextPreviousSlugs(initial.previousSlugs, initial.slug, slug),
      name: f.name.trim(), nameHi: f.nameHi?.trim() || undefined,
      vertical: f.vertical as Vertical,
      group: f.group.trim() || "Other", groupHi: f.groupHi?.trim() || undefined,
      oneLine: f.oneLine.trim(), oneLineHi: f.oneLineHi?.trim() || undefined,
      about: f.about.trim(), aboutHi: f.aboutHi?.trim() || undefined,
      attractions: lines(f.attractionsText),
      bestTime: f.bestTime.trim(), duration: f.duration.trim(),
      startingPrice: Number(f.startingPrice) > 0 ? Math.round(Number(f.startingPrice)) : undefined,
      itinerary: pairs(f.itineraryText).map(([title, desc]) => ({ title, desc })),
      travelInfo: lines(f.infoText),
      faqs: pairs(f.faqText).map(([q, a]) => ({ q, a })),
      image: f.image,
      note: f.note?.trim() || undefined,
      href: initial.href,
      published: f.published,
    };
    setSaving(true);
    setError("");
    try { await onSave(dest); }
    catch (err) { setError(err instanceof Error ? err.message : "Could not save"); }
    finally { setSaving(false); }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={isNew ? "Add destination" : "Edit destination"}>
      <form className="modal" onSubmit={submit}>
        <h2>{isNew ? "Add destination" : `Edit: ${initial.name}`}</h2>
        {initial.note && <p className="admin-note"><strong>Note:</strong> {initial.note}</p>}
        <div className="admin-form">
          <label><span>Name (English) *</span><input className="input" {...input("name")} required /></label>
          <label><span>Name (Hindi)</span><input className="input" {...input("nameHi")} /></label>
          <label><span>Vertical</span>
            <select className="input" {...input("vertical")}><option value="yatras">Yatras</option><option value="experiences">Experiences</option></select>
          </label>
          <label><span>Region heading</span><input className="input" list="dest-groups" {...input("group")} /></label>
          <datalist id="dest-groups">{groups.map((g) => <option key={g} value={g} />)}</datalist>
          <label><span>Region heading (Hindi)</span><input className="input" {...input("groupHi")} /></label>
          <ImageField value={f.image} onChange={(v) => set("image", v)} label="Cover photo" />
          <label className="full"><span>One-line description (English)</span><input className="input" {...input("oneLine")} /></label>
          <label className="full"><span>One-line description (Hindi)</span><input className="input" {...input("oneLineHi")} /></label>
          <label className="full"><span>About (English)</span><textarea className="input" rows={3} {...input("about")} /></label>
          <label className="full"><span>About (Hindi)</span><textarea className="input" rows={3} {...input("aboutHi")} /></label>
          <label><span>Best time to visit</span><input className="input" {...input("bestTime")} /></label>
          <label><span>Suggested duration</span><input className="input" {...input("duration")} /></label>
          <label><span>Starting from price (₹) <span className="hint">approx., per person, shown on the card; empty = hidden</span></span><input className="input" type="number" min={0} {...input("startingPrice")} placeholder="e.g. 4999" /></label>
          <label className="full"><span>Top attractions <span className="hint">— one per line</span></span><textarea className="input" rows={4} {...input("attractionsText")} /></label>
          <label className="full"><span>Sample itinerary <span className="hint">— Title | Description, one day per line</span></span><textarea className="input" rows={4} {...input("itineraryText")} /></label>
          <label className="full"><span>Important travel information <span className="hint">— one per line</span></span><textarea className="input" rows={3} {...input("infoText")} /></label>
          <label className="full"><span>FAQs <span className="hint">— Question | Answer, one per line</span></span><textarea className="input" rows={4} {...input("faqText")} /></label>
          <label className="full"><span>Internal note <span className="hint">(never shown on the site)</span></span><input className="input" {...input("note")} /></label>
          <LinkField base={initial.href ? "" : "/destinations/"} isNew={isNew} title={f.name} value={initial.href ?? f.slug} onChange={(v) => set("slug", v)} locked={!!initial.href} fallback="destination" />

          <div className="checks full">
            <label><input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} /> <strong>Published</strong></label>
          </div>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : isNew ? "Add destination" : "Save changes"}</button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
