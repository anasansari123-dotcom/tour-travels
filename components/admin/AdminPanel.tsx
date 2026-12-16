"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useStore } from "../Providers";
import SmartImage from "../SmartImage";
import TripForm, { EMPTY_TRIP } from "./TripForm";
import DestinationForm, { EMPTY_DEST } from "./DestinationForm";
import { downloadJson, ImageField } from "./shared";
import { CATEGORY_LABEL, STATUS_LABEL, formatINR } from "@/lib/i18n";
import { destinationHref } from "@/lib/destinations";
import { futureDepartures } from "@/lib/trips";
import type { Destination, Review, Settings, TourPackage } from "@/lib/types";

const PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "admin123";
type Tab = "trips" | "destinations" | "reviews" | "settings";

export default function AdminPanel() {
  const store = useStore();
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [tab, setTab] = useState<Tab>("trips");
  const [flash, setFlash] = useState("");

  useEffect(() => { setAuthed(sessionStorage.getItem("rr_admin") === "1"); }, []);
  useEffect(() => { if (flash) { const t = setTimeout(() => setFlash(""), 3500); return () => clearTimeout(t); } }, [flash]);

  if (!authed) {
    return (
      <div className="container">
        <form className="card login-box" onSubmit={(e) => {
          e.preventDefault();
          if (pin === PIN) { sessionStorage.setItem("rr_admin", "1"); setAuthed(true); } else setFlash("Wrong PIN");
        }}>
          <h1 style={{ fontSize: "1.5rem" }}>ROAMRAHI admin</h1>
          <p className="muted">Enter the admin PIN to manage trips, destinations, reviews and settings.</p>
          <input className="input" type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" autoFocus />
          {flash && <p className="form-error">{flash}</p>}
          <button className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>Log in</button>
        </form>
      </div>
    );
  }

  function exportAll() {
    downloadJson({ packages: store.packages.items, destinations: store.destinations.items, reviews: store.reviews.items, settings: store.settings }, "roamrahi-backup");
  }

  return (
    <div className="container admin">
      <div className="admin-bar">
        <div>
          <h1 style={{ fontSize: "1.8rem", margin: 0 }}>ROAMRAHI admin</h1>
          <p className="muted" style={{ margin: 0 }}>Changes appear on the website instantly (in this browser — see the note below).</p>
        </div>
        <div className="actions">
          <button className="btn btn-outline btn-sm" onClick={exportAll}>Export full backup</button>
          <button className="btn btn-outline btn-sm" onClick={() => { sessionStorage.removeItem("rr_admin"); setAuthed(false); setPin(""); }}>Log out</button>
        </div>
      </div>

      <div className="admin-note">
        <strong>Front-end demo mode:</strong> everything is saved in this browser only, so other visitors will not see it yet.
        Use <em>Export full backup</em> to keep a copy. Connecting a backend (database or headless CMS) makes the same screens save for everyone.
      </div>
      {flash && <p className="admin-note ok" role="status">{flash}</p>}

      <div className="admin-tabs" role="tablist">
        {([["trips", `Trips (${store.packages.items.length})`], ["destinations", `Destinations (${store.destinations.items.length})`], ["reviews", `Reviews (${store.reviews.items.length})`], ["settings", "Settings"]] as [Tab, string][]).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={`chip ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "trips" && <TripsTab onFlash={setFlash} />}
      {tab === "destinations" && <DestinationsTab onFlash={setFlash} />}
      {tab === "reviews" && <ReviewsTab onFlash={setFlash} />}
      {tab === "settings" && <SettingsTab onFlash={setFlash} />}
    </div>
  );
}

function ImportButton<T>({ label, valid, onImport }: { label: string; valid: (x: unknown) => x is T[]; onImport: (x: T[]) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <button className="btn btn-outline btn-sm" onClick={() => ref.current?.click()}>{label}</button>
      <input ref={ref} type="file" accept="application/json" hidden onChange={async (e) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        try {
          const data = JSON.parse(await file.text());
          if (!valid(data)) throw new Error();
          onImport(data);
        } catch {
          alert("That file is not a valid backup for this list.");
        }
      }} />
    </>
  );
}

function TripsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { packages } = useStore();
  const [editing, setEditing] = useState<TourPackage | null>(null);
  const [filter, setFilter] = useState("");
  const list = packages.items.filter((p) => !filter || p.category === filter);

  return (
    <>
      <div className="admin-bar">
        <div className="chips">
          <button className={`chip chip-sm ${!filter ? "on" : ""}`} onClick={() => setFilter("")}>All</button>
          {Object.entries(CATEGORY_LABEL).map(([k, l]) => <button key={k} className={`chip chip-sm ${filter === k ? "on" : ""}`} onClick={() => setFilter(k)}>{l.en}</button>)}
        </div>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setEditing({ ...EMPTY_TRIP, category: (filter || "experiences") as TourPackage["category"] })}>+ Add trip</button>
          <ImportButton<TourPackage> label="Import trips" valid={(x): x is TourPackage[] => Array.isArray(x) && x.every((p) => p && p.slug && p.title && Array.isArray(p.departures))}
            onImport={(x) => { packages.replaceAll(x); onFlash(`Imported ${x.length} trips`); }} />
          <button className="btn btn-danger btn-sm" onClick={() => { if (confirm("Restore the starter trips? Your trip changes will be lost.")) { packages.reset(); onFlash("Starter trips restored"); } }}>Reset</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th></th><th>Trip</th><th>Category</th><th>Next departure</th><th>Price</th><th>Seats</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {list.map((p) => {
              const next = futureDepartures(p)[0];
              return (
                <tr key={p.slug} className={p.published ? "" : "row-draft"}>
                  <td><div className="thumb">{p.image && <SmartImage src={p.image} alt="" sizes="64px" />}</div></td>
                  <td><Link href={`/trips/${p.slug}`} target="_blank"><strong>{p.title}</strong></Link><br /><small className="muted">{p.days}D/{p.nights}N · /trips/{p.slug}</small></td>
                  <td>{CATEGORY_LABEL[p.category].en}{p.soloOpen && <><br /><span className="tag">Solo OK</span></>}</td>
                  <td>{next ?? <span className="muted">—</span>}</td>
                  <td>{p.price ? formatINR(p.price) : <span className="muted">on request</span>}</td>
                  <td>{p.seats ?? <span className="muted">—</span>}</td>
                  <td>{STATUS_LABEL[p.status].en}<br />{p.published ? <span className="tag">Published</span> : <span className="tag tag-draft">Draft</span>}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => setEditing(p)}>Edit</button>
                      <button className="btn btn-outline btn-sm" onClick={() => { packages.save({ ...p, published: !p.published }, p.slug); onFlash(p.published ? "Trip unpublished" : "Trip published"); }}>{p.published ? "Unpublish" : "Publish"}</button>
                      <button className="btn btn-danger btn-sm" onClick={() => { if (confirm(`Delete "${p.title}"?`)) { packages.remove(p.slug); onFlash("Trip deleted"); } }}>Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {editing && (
        <TripForm initial={editing} takenSlugs={packages.items.map((p) => p.slug)} onCancel={() => setEditing(null)}
          onSave={(pkg) => {
            try { packages.save(pkg, editing.slug || undefined); onFlash(editing.slug ? "Trip updated" : "Trip added"); setEditing(null); }
            catch { alert("Browser storage is full — try a smaller image or use an image URL."); }
          }} />
      )}
    </>
  );
}

function DestinationsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { destinations } = useStore();
  const [editing, setEditing] = useState<Destination | null>(null);
  const groups = [...new Set(destinations.items.map((d) => d.group))];
  return (
    <>
      <div className="admin-bar">
        <p className="muted" style={{ margin: 0 }}>Replace the placeholder photos with ROAMRAHI&apos;s own pictures here.</p>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setEditing(EMPTY_DEST)}>+ Add destination</button>
          <ImportButton<Destination> label="Import destinations" valid={(x): x is Destination[] => Array.isArray(x) && x.every((d) => d && d.slug && d.name && Array.isArray(d.attractions))}
            onImport={(x) => { destinations.replaceAll(x); onFlash(`Imported ${x.length} destinations`); }} />
          <button className="btn btn-danger btn-sm" onClick={() => { if (confirm("Restore the original destination catalogue?")) { destinations.reset(); onFlash("Destinations restored"); } }}>Reset</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th></th><th>Destination</th><th>Vertical</th><th>Region</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {destinations.items.map((d) => (
              <tr key={d.slug} className={d.published ? "" : "row-draft"}>
                <td><div className="thumb">{d.image && <SmartImage src={d.image} alt="" sizes="64px" />}</div></td>
                <td><Link href={destinationHref(d)} target="_blank"><strong>{d.name}</strong></Link>{d.note && <><br /><small className="form-error">⚠ {d.note}</small></>}</td>
                <td>{d.vertical === "yatras" ? "Yatras" : "Experiences"}</td>
                <td><small>{d.group}</small></td>
                <td>{d.published ? <span className="tag">Published</span> : <span className="tag tag-draft">Draft</span>}</td>
                <td>
                  <div className="row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(d)}>Edit</button>
                    <button className="btn btn-outline btn-sm" onClick={() => destinations.save({ ...d, published: !d.published }, d.slug)}>{d.published ? "Unpublish" : "Publish"}</button>
                    <button className="btn btn-danger btn-sm" onClick={() => { if (confirm(`Delete "${d.name}"?`)) { destinations.remove(d.slug); onFlash("Destination deleted"); } }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <DestinationForm initial={editing} groups={groups} takenSlugs={destinations.items.map((d) => d.slug)} onCancel={() => setEditing(null)}
          onSave={(d) => {
            try { destinations.save(d, editing.slug || undefined); onFlash(editing.slug ? "Destination updated" : "Destination added"); setEditing(null); }
            catch { alert("Browser storage is full — try a smaller image or use an image URL."); }
          }} />
      )}
    </>
  );
}

function ReviewsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { reviews } = useStore();
  const blank: Review = { id: "", name: "", trip: "", text: "", date: new Date().toISOString().slice(0, 10) };
  const [r, setR] = useState<Review>(blank);
  return (
    <>
      <div className="admin-note">Add <strong>only genuine reviews</strong> from real ROAMRAHI travellers, with their permission. They appear in “Traveller Stories” on the homepage.</div>
      <form className="card admin-card admin-form" onSubmit={(e) => {
        e.preventDefault();
        if (!r.name.trim() || !r.text.trim()) return;
        reviews.save({ ...r, id: r.id || String(Date.now()) }, r.id || undefined);
        setR(blank); onFlash("Review saved");
      }}>
        <label><span>Traveller name *</span><input className="input" value={r.name} onChange={(e) => setR({ ...r, name: e.target.value })} required /></label>
        <label><span>Trip</span><input className="input" value={r.trip} onChange={(e) => setR({ ...r, trip: e.target.value })} placeholder="Kainchi Dham, March 2027" /></label>
        <label><span>Date</span><input className="input" type="date" value={r.date} onChange={(e) => setR({ ...r, date: e.target.value })} /></label>
        <label className="full"><span>Review *</span><textarea className="input" rows={3} value={r.text} onChange={(e) => setR({ ...r, text: e.target.value })} required /></label>
        <ImageField value={r.photo ?? ""} onChange={(v) => setR({ ...r, photo: v || undefined })} label="Trip photo (optional)" />
        <div className="form-actions full">
          <button className="btn btn-primary">{r.id ? "Save review" : "Add review"}</button>
          {r.id && <button type="button" className="btn btn-outline" onClick={() => setR(blank)}>Cancel</button>}
        </div>
      </form>
      {reviews.items.length > 0 && (
        <div className="table-wrap" style={{ marginTop: "1.2rem" }}>
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Trip</th><th>Review</th><th>Actions</th></tr></thead>
            <tbody>
              {reviews.items.map((x) => (
                <tr key={x.id}>
                  <td>{x.name}</td><td>{x.trip}</td><td><small>{x.text}</small></td>
                  <td><div className="row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => setR(x)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => { if (confirm("Delete this review?")) reviews.remove(x.id); }}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function SettingsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { settings, saveSettings, resetSettings } = useStore();
  const [s, setS] = useState<Settings>(settings);
  const field = (k: keyof Settings, label: string, hint?: string) => (
    <label><span>{label} {hint && <span className="hint">{hint}</span>}</span>
      <input className="input" value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
    </label>
  );
  return (
    <form className="card admin-card admin-form" onSubmit={(e) => {
      e.preventDefault();
      const digits = s.whatsapp.replace(/\D/g, "");
      if (digits.length < 10) return alert("WhatsApp number needs the country code, e.g. 9198XXXXXXXX.");
      saveSettings({ ...s, whatsapp: digits }); onFlash("Settings saved");
    }}>
      {field("whatsapp", "WhatsApp number", "with country code, digits only (91…)")}
      {field("phone", "Phone (shown on site)")}
      {field("email", "Business email")}
      {field("address", "Address / location")}
      {field("instagram", "Instagram link")}
      {field("facebook", "Facebook link")}
      {field("youtube", "YouTube link", "(optional)")}
      <div className="form-actions full">
        <button className="btn btn-primary">Save settings</button>
        <button type="button" className="btn btn-outline" onClick={() => { if (confirm("Restore default settings?")) { resetSettings(); onFlash("Settings reset"); } }}>Reset</button>
      </div>
    </form>
  );
}
