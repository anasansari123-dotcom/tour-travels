"use client";

import { useState } from "react";
import type { TourPackage, TripCategory, TripStatus, TripType } from "@/lib/types";
import { TRIP_TYPE_LABEL } from "@/lib/i18n";
import { allCategories } from "@/lib/categories";
import { missingForBooking } from "@/lib/trips";
import { site } from "@/lib/site";
import { useStore } from "../Providers";
import { ImageField, LinkField, lines, nextPreviousSlugs, slugify, uniqueSlug } from "./shared";

export const EMPTY_TRIP: TourPackage = {
  slug: "", title: "", titleHi: "", category: "experiences", destination: "", location: "", days: 2, nights: 1,
  image: "", summary: "", summaryHi: "", highlights: [], itinerary: [], inclusions: [], exclusions: [],
  departures: [], pickup: [], status: "planned", tripType: "group", soloOpen: false, labels: [],
  featured: true, published: false,
};

const LABEL_OPTIONS = ["Couples Welcome", "Family Friendly", "Women-Only", "Senior Friendly", "Weekend Trip"];

export default function TripForm({
  initial, takenSlugs, onSave, onCancel,
}: { initial: TourPackage; takenSlugs: string[]; onSave: (p: TourPackage) => Promise<void>; onCancel: () => void }) {
  const { destinations, settings } = useStore();
  const isNew = !initial.slug;
  const [f, setF] = useState({
    ...initial,
    price: initial.price ?? ("" as number | ""),
    startingPrice: initial.startingPrice ?? ("" as number | ""),
    seats: initial.seats ?? ("" as number | ""),
    capacity: initial.capacity ?? ("" as number | ""),
    highlightsText: initial.highlights.join("\n"),
    inclusionsText: initial.inclusions.join("\n"),
    exclusionsText: initial.exclusions.join("\n"),
    itineraryText: initial.itinerary.map((d) => `${d.title} | ${d.desc}`).join("\n"),
    departuresText: initial.departures.join("\n"),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((prev) => ({ ...prev, [k]: v }));
  const input = (k: keyof typeof f) => ({
    value: (f[k] ?? "") as string | number,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(k, e.target.value as never),
  });
  const toggleIn = (k: "pickup" | "labels", v: string) =>
    set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);
  const num = (v: number | string | "") => (v === "" || v == null ? undefined : Number(v));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.title.trim()) return setError("Title is required.");
    // New trip: link made from the title. Existing trip: keep its link unless the owner changed it.
    const slug = isNew ? uniqueSlug(f.title, takenSlugs, "trip") : slugify(f.slug) || initial.slug;
    if (!isNew && slug !== initial.slug && takenSlugs.includes(slug)) return setError(`The link "/trips/${slug}" is already used by another trip. Please choose a different one.`);
    if (!f.image) return setError("Please add an image URL or upload a photo.");
    const departures = lines(f.departuresText);
    const bad = departures.find((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d));
    if (bad) return setError(`Departure date "${bad}" must be in the format YYYY-MM-DD, one per line.`);
    const pkg: TourPackage = {
      slug,
      previousSlugs: isNew ? undefined : nextPreviousSlugs(initial.previousSlugs, initial.slug, slug),
      title: f.title.trim(),
      titleHi: f.titleHi?.trim() || undefined,
      category: f.category as TripCategory,
      destination: f.destination || undefined,
      location: f.location.trim(),
      days: Number(f.days) || 1,
      nights: Number(f.nights) || 0,
      price: num(f.price),
      startingPrice: num(f.startingPrice),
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
      stay: f.stay?.trim() || undefined,
      transport: f.transport?.trim() || undefined,
      meals: f.meals?.trim() || undefined,
      cancellation: f.cancellation?.trim() || undefined,
      notes: f.notes?.trim() || undefined,
      departures: [...new Set(departures)].sort(),
      pickup: f.pickup,
      seats: num(f.seats),
      status: f.status as TripStatus,
      tripType: f.tripType as TripType,
      soloOpen: f.soloOpen,
      labels: f.labels,
      capacity: num(f.capacity),
      coordinator: f.coordinator?.trim() || undefined,
      roomSharing: f.roomSharing?.trim() || undefined,
      participation: f.participation?.trim() || undefined,
      safety: f.safety?.trim() || undefined,
      featured: f.featured,
      published: f.published,
    };
    setSaving(true);
    setError("");
    try { await onSave(pkg); }
    catch (err) { setError(err instanceof Error ? err.message : "Could not save"); }
    finally { setSaving(false); }
  }

  const draft = { ...initial, status: f.status as TripStatus, price: num(f.price), transport: f.transport, stay: f.stay, departures: lines(f.departuresText) };
  const missing = f.status === "booking-open" || f.status === "fully-booked" ? missingForBooking(draft) : [];

  const circle = f.category === "travel-circle";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={isNew ? "Add trip" : "Edit trip"}>
      <form className="modal" onSubmit={submit}>
        <h2>{isNew ? "Add new trip / package" : `Edit: ${initial.title}`}</h2>
        <div className="admin-form">
          <h3 className="full form-section">Basics</h3>
          <label className="full"><span>Trip title (English) *</span>
            <input className="input" {...input("title")} required />
          </label>
          <label><span>Title in Hindi <span className="hint">(optional)</span></span><input className="input" {...input("titleHi")} /></label>
          <label><span>Category *</span>
            <select className="input" {...input("category")}>
              {allCategories(settings.categories).map((c) => <option key={c.slug} value={c.slug}>{c.en}</option>)}
              {!allCategories(settings.categories).some((c) => c.slug === f.category) && <option value={f.category}>{f.category} (deleted category)</option>}
            </select>
            <small className="hint">New category? Add it in the <strong>Categories</strong> menu first.</small>
          </label>
          <label><span>Destination page</span>
            <select className="input" {...input("destination")}>
              <option value="">— none —</option>
              {destinations.items.map((d) => <option key={d.slug} value={d.slug}>{d.name} ({d.vertical})</option>)}
            </select>
          </label>
          <label><span>Places covered</span><input className="input" {...input("location")} placeholder="Manali · Solang · Atal Tunnel" /></label>
          <label><span>Days</span><input className="input" type="number" min={1} {...input("days")} /></label>
          <label><span>Nights</span><input className="input" type="number" min={0} {...input("nights")} /></label>
          <ImageField value={f.image} onChange={(v) => set("image", v)} label="Cover photo" />
          <label className="full"><span>Short description (English)</span><textarea className="input" rows={3} {...input("summary")} /></label>
          <label className="full"><span>Short description (Hindi) <span className="hint">(optional)</span></span><textarea className="input" rows={3} {...input("summaryHi")} /></label>

          <h3 className="full form-section">Departure, price &amp; seats <span className="hint">— fill only once confirmed</span></h3>
          <label><span>Final price per person (₹) <span className="hint">needed for Booking Open</span></span><input className="input" type="number" min={0} {...input("price")} placeholder="empty = not confirmed yet" /></label>
          <label><span>Starting from price (₹) <span className="hint">approx., shown on Coming Soon trips</span></span><input className="input" type="number" min={0} {...input("startingPrice")} placeholder="e.g. 4999" /></label>
          <label><span>Available seats <span className="hint">only if you keep it updated</span></span><input className="input" type="number" min={0} {...input("seats")} /></label>
          <label className="full"><span>Confirmed departure dates <span className="hint">— one per line, YYYY-MM-DD</span></span>
            <textarea className="input" rows={3} {...input("departuresText")} placeholder={"2027-01-10\n2027-01-24"} />
          </label>
          <div className="full"><span className="field-label">Pickup points</span>
            <div className="checks wrap">
              {site.pickupPoints.map((p) => <label key={p}><input type="checkbox" checked={f.pickup.includes(p)} onChange={() => toggleIn("pickup", p)} /> {p}</label>)}
            </div>
          </div>
          <label><span>Booking status</span>
            <select className="input" {...input("status")}>
              <option value="planned">Planned Trip – Coming Soon</option>
              <option value="booking-open">Confirmed Departure – Booking Open</option>
              <option value="custom">Custom &amp; Private Trip</option>
              <option value="fully-booked">Fully Booked</option>
              <option value="completed">Completed (hidden from site)</option>
            </select>
          </label>
          <label><span>Trip type</span>
            <select className="input" {...input("tripType")}>{Object.entries(TRIP_TYPE_LABEL).map(([k, l]) => <option key={k} value={k}>{l.en}</option>)}</select>
          </label>
          <div className="full"><span className="field-label">Labels <span className="hint">— use “Women-Only” only when actually organised</span></span>
            <div className="checks wrap">
              <label><input type="checkbox" checked={f.soloOpen} onChange={(e) => set("soloOpen", e.target.checked)} /> <strong>Open for solo joiners</strong></label>
              {LABEL_OPTIONS.map((l) => <label key={l}><input type="checkbox" checked={f.labels.includes(l)} onChange={() => toggleIn("labels", l)} /> {l}</label>)}
            </div>
          </div>

          {missing.length > 0 && (
            <p className="full admin-note warn">This trip will show as <strong>Planned – Coming Soon</strong> until you add {missing.join(", ")}. Transport and accommodation are in the next section.</p>
          )}

          <h3 className="full form-section">Itinerary &amp; inclusions</h3>
          <label className="full"><span>Highlights <span className="hint">— one per line</span></span><textarea className="input" rows={4} {...input("highlightsText")} /></label>
          <label className="full"><span>Day-wise itinerary <span className="hint">— one day per line: Title | Description</span></span>
            <textarea className="input" rows={5} {...input("itineraryText")} placeholder={"Arrive Manali | Check in and evening at Mall Road\nSolang Valley | Snow activities"} />
          </label>
          <label><span>Inclusions <span className="hint">— one per line</span></span><textarea className="input" rows={5} {...input("inclusionsText")} /></label>
          <label><span>Exclusions <span className="hint">— one per line</span></span><textarea className="input" rows={5} {...input("exclusionsText")} /></label>
          <label><span>Stay &amp; accommodation <span className="hint">needed for Booking Open</span></span><input className="input" {...input("stay")} placeholder="e.g. 3-star hotel, 2–3 sharing" /></label>
          <label><span>Transportation <span className="hint">needed for Booking Open</span></span><input className="input" {...input("transport")} placeholder="e.g. AC tempo traveller from Delhi" /></label>
          <label><span>Meals</span><input className="input" {...input("meals")} /></label>
          <label><span>Cancellation terms <span className="hint">empty = general policy</span></span><input className="input" {...input("cancellation")} /></label>
          <label className="full"><span>Important notes</span><textarea className="input" rows={2} {...input("notes")} /></label>

          {circle && (
            <>
              <h3 className="full form-section">Travel Circle details</h3>
              <label><span>Group size / capacity</span><input className="input" type="number" min={0} {...input("capacity")} /></label>
              <label><span>Trip coordinator <span className="hint">name / contact process, once confirmed</span></span><input className="input" {...input("coordinator")} /></label>
              <label className="full"><span>Room-sharing policy</span><textarea className="input" rows={2} {...input("roomSharing")} /></label>
              <label className="full"><span>Participation criteria</span><textarea className="input" rows={2} {...input("participation")} /></label>
              <label className="full"><span>Safety & group conduct</span><textarea className="input" rows={2} {...input("safety")} /></label>
            </>
          )}

          <LinkField base="/trips/" isNew={isNew} title={f.title} value={f.slug} onChange={(v) => set("slug", v)} fallback="trip" />

          <div className="checks full">
            <label><input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} /> <strong>Published</strong> (visible on the website)</label>
            <label><input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> Show on homepage</label>
          </div>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : isNew ? "Add trip" : "Save changes"}</button>
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
