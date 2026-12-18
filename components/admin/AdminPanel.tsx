"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { adminFetch, useStore } from "../Providers";
import SmartImage from "../SmartImage";
import TripForm, { EMPTY_TRIP } from "./TripForm";
import DestinationForm, { EMPTY_DEST } from "./DestinationForm";
import EnquiriesTab from "./EnquiriesTab";
import { downloadJson, ImageField, uniqueSlug } from "./shared";
import { allCategories, categoryInfo, CATEGORY_COLORS } from "@/lib/categories";
import { BusIcon, HouseIcon, LayersIcon, MailIcon, MapIcon, MenuIcon, PhoneIcon, StarIcon } from "../Icons";
import { formatINR } from "@/lib/i18n";
import { destinationHref } from "@/lib/destinations";
import { DELHI_TOURS } from "@/lib/content";
import { futureDepartures, missingForBooking, tripSection } from "@/lib/trips";
import type { CategoryDef, Destination, Review, Settings, TourPackage } from "@/lib/types";

type Tab = "dashboard" | "enquiries" | "trips" | "categories" | "destinations" | "reviews" | "settings";

const NAV: { key: Tab; label: string; desc: string; Icon: (p: { size?: number }) => React.ReactNode }[] = [
  { key: "dashboard", label: "Dashboard", desc: "A quick overview of your website and what needs attention.", Icon: HouseIcon },
  { key: "enquiries", label: "Enquiries", desc: "Messages and trip requests sent from the website forms.", Icon: MailIcon },
  { key: "trips", label: "Trips", desc: "Add trips, set prices and dates, and choose what visitors see.", Icon: BusIcon },
  { key: "categories", label: "Categories", desc: "Create and manage the groups your trips are listed under.", Icon: LayersIcon },
  { key: "destinations", label: "Destinations", desc: "Destination pages and their starting prices.", Icon: MapIcon },
  { key: "reviews", label: "Reviews", desc: "Genuine traveller reviews shown on the homepage.", Icon: StarIcon },
  { key: "settings", label: "Contact & homepage", desc: "Phone, WhatsApp, social links, homepage text and Delhi tour prices.", Icon: PhoneIcon },
];

const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

export default function AdminPanel() {
  const store = useStore();
  const { loadAdmin } = store;
  const [auth, setAuth] = useState<"checking" | "out" | "in">("checking");
  const [configured, setConfigured] = useState(true);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [navOpen, setNavOpen] = useState(false);
  const [flash, setFlash] = useState("");
  const [loadError, setLoadError] = useState("");
  const [newCount, setNewCount] = useState(0);

  const enter = useCallback(async () => {
    setAuth("in");
    setLoadError("");
    try { await loadAdmin(); } catch (e) { setLoadError(errMsg(e)); }
    // New-enquiry count for the menu badge and the dashboard.
    adminFetch<{ enquiries: { status: string }[] }>("enquiries")
      .then((r) => setNewCount(r.enquiries.filter((x) => x.status === "new").length))
      .catch(() => {});
  }, [loadAdmin]);

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" }).then((r) => r.json()).then((d) => {
      setConfigured(d.configured !== false);
      if (d.admin) enter(); else setAuth("out");
    }).catch(() => setAuth("out"));
  }, [enter]);
  useEffect(() => { if (flash) { const t = setTimeout(() => setFlash(""), 3500); return () => clearTimeout(t); } }, [flash]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setFlash("");
    try {
      const res = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) { setFlash(d.error || "Login failed"); return; }
      setPassword("");
      await enter();
    } finally { setBusy(false); }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    window.location.reload(); // drop drafts from memory
  }

  if (auth === "checking") return <div className="container section"><p className="muted">Loading…</p></div>;

  if (auth === "out") {
    return (
      <div className="container">
        <form className="card login-box" onSubmit={login}>
          <h1 style={{ fontSize: "1.5rem" }}>ROAMRAHI admin</h1>
          <p className="muted">Log in to manage enquiries, trips, destinations, reviews and contact settings.</p>
          {!configured && <p className="form-error">ADMIN_PASSWORD is not set on the server. Add it to the environment variables first.</p>}
          <label htmlFor="admin-pw" className="sr-only">Password</label>
          <input id="admin-pw" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin password" autoComplete="current-password" autoFocus required />
          {flash && <p className="form-error" role="alert">{flash}</p>}
          <button className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }} disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
        </form>
      </div>
    );
  }

  function exportAll() {
    downloadJson({ packages: store.packages.items, destinations: store.destinations.items, reviews: store.reviews.items, settings: store.settings }, "roamrahi-backup");
  }

  const current = NAV.find((n) => n.key === tab)!;
  const go = (t: Tab) => { setTab(t); setNavOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const counts: Partial<Record<Tab, string>> = {
    enquiries: newCount ? `${newCount} new` : "",
    trips: String(store.packages.items.length),
    categories: String(allCategories(store.settings.categories).length),
    destinations: String(store.destinations.items.length),
    reviews: String(store.reviews.items.length),
  };

  return (
    <div className="dash">
      <aside className={`dash-side ${navOpen ? "open" : ""}`} aria-label="Admin menu">
        <div className="dash-brand">
          <strong>ROAMRAHI</strong>
          <small>Admin panel</small>
        </div>
        <nav className="dash-nav">
          {NAV.map(({ key, label, Icon }) => (
            <button key={key} type="button" className={`dash-link ${tab === key ? "on" : ""}`} aria-current={tab === key ? "page" : undefined} onClick={() => go(key)}>
              <Icon size={18} />
              <span>{label}</span>
              {counts[key] && <em className={`dash-count ${key === "enquiries" ? "hot" : ""}`}>{counts[key]}</em>}
            </button>
          ))}
        </nav>
        <div className="dash-side-foot">
          <a className="dash-link" href="/" target="_blank" rel="noopener">↗ <span>View website</span></a>
          <button type="button" className="dash-link" onClick={exportAll}>⤓ <span>Download backup</span></button>
          <button type="button" className="dash-link dash-logout" onClick={logout}>⎋ <span>Log out</span></button>
        </div>
      </aside>
      {navOpen && <div className="dash-scrim" onClick={() => setNavOpen(false)} />}

      <main className="dash-main">
        <header className="dash-top">
          <button type="button" className="dash-burger" aria-label="Open menu" aria-expanded={navOpen} onClick={() => setNavOpen(true)}><MenuIcon size={22} /></button>
          <div>
            <h1>{current.label}</h1>
            <p className="muted">{current.desc}</p>
          </div>
          <span className={`dash-live ${loadError ? "off" : ""}`}>{loadError ? "Database offline" : "● Live — changes show on the website in ~10 s"}</span>
        </header>

        {loadError && <div className="admin-note warn"><strong>Database not reachable:</strong> {loadError}. Showing the starter content; saving will fail until the connection works. <button className="btn btn-outline btn-sm" onClick={enter}>Retry</button></div>}
        {flash && <p className="admin-note ok dash-toast" role="status">{flash}</p>}

        {tab === "dashboard" && <DashboardTab newCount={newCount} go={go} />}
        {tab === "enquiries" && <EnquiriesTab onFlash={setFlash} onCount={setNewCount} />}
        {tab === "trips" && <TripsTab onFlash={setFlash} />}
        {tab === "categories" && <CategoriesTab onFlash={setFlash} />}
        {tab === "destinations" && <DestinationsTab onFlash={setFlash} />}
        {tab === "reviews" && <ReviewsTab onFlash={setFlash} />}
        {tab === "settings" && <SettingsTab onFlash={setFlash} />}
      </main>
    </div>
  );
}

/* ---------------- Dashboard (overview) ---------------- */

function DashboardTab({ newCount, go }: { newCount: number; go: (t: Tab) => void }) {
  const { packages, destinations, reviews } = useStore();
  const trips = packages.items;
  const onSite = trips.filter((p) => p.published && p.status !== "completed");
  const bookingOpen = onSite.filter((p) => tripSection(p) === "confirmed");
  const comingSoon = onSite.filter((p) => tripSection(p) === "planned");
  const hidden = trips.filter((p) => !p.published || p.status === "completed");
  const destLive = destinations.items.filter((d) => d.published);

  const todo: { text: string; tab: Tab }[] = [];
  if (newCount) todo.push({ text: `${newCount} new enquir${newCount === 1 ? "y" : "ies"} waiting for a reply`, tab: "enquiries" });
  for (const p of trips) {
    if ((p.status === "booking-open" || p.status === "fully-booked") && p.published) {
      const miss = missingForBooking(p);
      if (miss.length) todo.push({ text: `“${p.title}” is set to Booking Open but still shows Coming Soon — add ${miss.join(", ")}`, tab: "trips" });
    }
  }
  const noPrice = comingSoon.filter((p) => !p.startingPrice);
  if (noPrice.length) todo.push({ text: `${noPrice.length} Coming Soon trip${noPrice.length === 1 ? " has" : "s have"} no starting price: ${noPrice.slice(0, 3).map((p) => p.title).join(", ")}${noPrice.length > 3 ? "…" : ""}`, tab: "trips" });
  if (!reviews.items.length) todo.push({ text: "No reviews yet — add genuine traveller reviews when you have them", tab: "reviews" });

  const stats: { label: string; value: number; tab: Tab; tone?: string }[] = [
    { label: "New enquiries", value: newCount, tab: "enquiries", tone: newCount ? "hot" : "" },
    { label: "Trips on website", value: onSite.length, tab: "trips" },
    { label: "Booking Open", value: bookingOpen.length, tab: "trips", tone: "green" },
    { label: "Coming Soon", value: comingSoon.length, tab: "trips", tone: "gold" },
    { label: "Hidden trips", value: hidden.length, tab: "trips", tone: "grey" },
    { label: "Destinations live", value: destLive.length, tab: "destinations" },
  ];

  return (
    <div className="dash-home">
      <div className="dash-stats">
        {stats.map((st) => (
          <button key={st.label} type="button" className={`dash-stat ${st.tone ?? ""}`} onClick={() => go(st.tab)}>
            <strong>{st.value}</strong><span>{st.label}</span>
          </button>
        ))}
      </div>

      <div className="dash-grid">
        <section className="dash-panel">
          <h2>Needs your attention</h2>
          {todo.length === 0
            ? <p className="muted">All good — nothing needs attention right now. ✓</p>
            : <ul className="dash-todo">{todo.map((x, i) => <li key={i}><span>{x.text}</span><button type="button" className="link-btn" onClick={() => go(x.tab)}>Open →</button></li>)}</ul>}
        </section>
        <section className="dash-panel">
          <h2>Quick actions</h2>
          <div className="dash-quick">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go("trips")}>+ Add or edit a trip</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go("enquiries")}>Reply to enquiries</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go("settings")}>Change homepage text</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => go("settings")}>Set Delhi tour prices</button>
            <a className="btn btn-outline btn-sm" href="/" target="_blank" rel="noopener">View website ↗</a>
          </div>
        </section>
      </div>
    </div>
  );
}

function ImportButton<T>({ label, valid, onImport }: { label: string; valid: (x: unknown) => x is T[]; onImport: (x: T[]) => Promise<void> }) {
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
          if (!valid(data)) throw new Error("That file is not a valid backup for this list.");
          if (!confirm(`Replace the whole list with the ${data.length} items in this file?`)) return;
          await onImport(data);
        } catch (err) {
          alert(errMsg(err));
        }
      }} />
    </>
  );
}

const TRIP_STATUS_OPTIONS: { value: TourPackage["status"]; label: string; help: string }[] = [
  { value: "planned", label: "Coming Soon", help: "Dates not fixed yet. Visitors can register interest." },
  { value: "booking-open", label: "Booking Open", help: "Dates and price are fixed. Visitors can book." },
  { value: "custom", label: "Custom / Private", help: "Made on request for families and groups." },
  { value: "fully-booked", label: "Fully Booked", help: "All seats are filled." },
  { value: "completed", label: "Completed", help: "Trip is over. Hidden from the website." },
];

/** The one price the admin needs to see on a trip card (editing happens in "Edit all details"). */
function shownPrice(p: { price?: number; startingPrice?: number }, confirmed: boolean) {
  if (confirmed && p.price) return `${formatINR(p.price)} / person`;
  if (p.startingPrice) return `From ${formatINR(p.startingPrice)}*`;
  if (p.price) return `${formatINR(p.price)} / person`;
  return "";
}

/** One plain sentence: what a visitor sees for this trip right now. */
function visitorView(p: TourPackage): { tone: "live" | "soon" | "custom" | "hidden"; text: string } {
  if (!p.published) return { tone: "hidden", text: "Hidden — not on the website (draft)" };
  if (p.status === "completed") return { tone: "hidden", text: "Hidden — trip completed" };
  const section = tripSection(p);
  if (section === "confirmed") {
    const next = futureDepartures(p)[0];
    return { tone: "live", text: `${p.status === "fully-booked" ? "Fully Booked" : "Booking Open"} · ${formatINR(p.price!)} per person · next date ${next}` };
  }
  if (section === "custom") return { tone: "custom", text: "Custom & Private · “Plan Your Trip” button" };
  return { tone: "soon", text: p.startingPrice ? `Coming Soon · Starting from ${formatINR(p.startingPrice)}* (approx.)` : "Coming Soon · no price shown" };
}

type TripView = "all" | "live" | "soon" | "custom" | "hidden";

function TripsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { packages, settings } = useStore();
  const [editing, setEditing] = useState<TourPackage | null>(null);
  const [category, setCategory] = useState("");
  const [view, setView] = useState<TripView>("all");
  const [q, setQ] = useState("");

  const all = packages.items;
  const counts = { all: all.length, live: 0, soon: 0, custom: 0, hidden: 0 };
  for (const p of all) counts[visitorView(p).tone]++;
  const needle = q.trim().toLowerCase();
  const list = all.filter((p) =>
    (!category || p.category === category) &&
    (view === "all" || visitorView(p).tone === view) &&
    (!needle || `${p.title} ${p.location} ${p.slug}`.toLowerCase().includes(needle))
  );

  const quickSave = async (p: TourPackage, patch: Partial<TourPackage>, msg: string) => {
    try { await packages.save({ ...p, ...patch }, p.slug); onFlash(msg); }
    catch (e) { alert(errMsg(e)); throw e; }
  };

  const VIEWS: [TripView, string][] = [
    ["all", `All (${counts.all})`],
    ["live", `Booking Open (${counts.live})`],
    ["soon", `Coming Soon (${counts.soon})`],
    ["custom", `Custom (${counts.custom})`],
    ["hidden", `Hidden (${counts.hidden})`],
  ];

  return (
    <>
      <div className="admin-bar">
        <div className="ta-filters">
          <input className="input ta-search" type="search" placeholder="Search trips…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search trips" />
          <select className="input ta-cat" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
            <option value="">All categories</option>
            {allCategories(settings.categories).map((c) => <option key={c.slug} value={c.slug}>{c.en}</option>)}
          </select>
        </div>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setEditing({ ...EMPTY_TRIP, category: (category || "experiences") as TourPackage["category"] })}>+ Add trip</button>
          <details className="ta-more">
            <summary className="btn btn-outline btn-sm">More ▾</summary>
            <div className="ta-more-menu">
              <ImportButton<TourPackage> label="Import trips from backup" valid={(x): x is TourPackage[] => Array.isArray(x) && x.every((p) => p && p.slug && p.title && Array.isArray(p.departures))}
                onImport={async (x) => { await packages.replaceAll(x); onFlash(`Imported ${x.length} trips`); }} />
              <button className="btn btn-danger btn-sm" onClick={async () => { if (confirm("Restore the starter trips? All your trip changes will be lost.")) { try { await packages.reset(); onFlash("Starter trips restored"); } catch (e) { alert(errMsg(e)); } } }}>Reset to starter trips</button>
            </div>
          </details>
        </div>
      </div>

      <div className="chips ta-views">
        {VIEWS.map(([k, l]) => <button key={k} className={`chip chip-sm ${view === k ? "on" : ""}`} onClick={() => setView(k)}>{l}</button>)}
      </div>

      <details className="admin-note ta-help">
        <summary><strong>How does this work?</strong> (click to read)</summary>
        <ol>
          <li><strong>To change a price</strong>, click <em>Edit all details</em> and fill the price boxes in the “Departure, price &amp; seats” section.</li>
          <li><strong>Final price</strong> is the real, confirmed price. It is shown only when the trip is <em>Booking Open</em>.</li>
          <li><strong>Starting price</strong> is an approximate price for <em>Coming Soon</em> trips. Visitors see “Starting from ₹X*”.</li>
          <li>A trip shows as <em>Booking Open</em> only when it also has a <strong>future date, transport and stay</strong>. Add these with <em>Edit all details</em>.</li>
          <li><strong>On website / Hidden</strong> switches the trip on or off for visitors. Changes appear on the website in about 10 seconds.</li>
        </ol>
      </details>

      {list.length === 0 && <p className="muted ta-empty">No trips match. <button className="btn btn-outline btn-sm" onClick={() => { setQ(""); setView("all"); setCategory(""); }}>Show all trips</button></p>}

      <div className="ta-list">
        {list.map((p) => {
          const seen = visitorView(p);
          const missing = p.status === "booking-open" || p.status === "fully-booked" ? missingForBooking(p) : [];
          return (
            <article key={p.slug} className={`ta-card ta-${seen.tone}`}>
              <div className="ta-head">
                <div className="ta-thumb">{p.image && <SmartImage src={p.image} alt="" sizes="96px" />}</div>
                <div className="ta-title">
                  <h3>{p.title}</h3>
                  <p className="muted small">{categoryInfo(p.category, settings.categories).en} · {p.days} days / {p.nights} nights{p.location ? ` · ${p.location}` : ""}</p>
                  <p className={`ta-seen ta-seen-${seen.tone}`}><span className="ta-dot" /> <strong>Visitors see:</strong>&nbsp;{seen.text}</p>
                </div>
                <button type="button" role="switch" aria-checked={p.published} className={`ta-switch ${p.published ? "on" : ""}`}
                  onClick={() => quickSave(p, { published: !p.published }, p.published ? `“${p.title}” is now hidden` : `“${p.title}” is now on the website`).catch(() => {})}>
                  <span className="ta-knob" /> {p.published ? "On website" : "Hidden"}
                </button>
              </div>

              <div className="ta-body">
                <div className="ta-prices">
                  <div className="ta-price">
                    <span className="qp-label">Price</span>
                    {shownPrice(p, tripSection(p) === "confirmed")
                      ? <span className="pv-value">{shownPrice(p, tripSection(p) === "confirmed")}</span>
                      : <span className="pv-value pv-empty">Not set</span>}
                  </div>
                </div>
                <div className="ta-status">
                  <span className="qp-label">Trip status</span>
                  <div className="ta-seg" role="radiogroup" aria-label={`Status of ${p.title}`}>
                    {TRIP_STATUS_OPTIONS.map((o) => (
                      <button key={o.value} type="button" role="radio" aria-checked={p.status === o.value} title={o.help}
                        className={`ta-seg-btn ${p.status === o.value ? "on" : ""}`}
                        onClick={() => p.status !== o.value && quickSave(p, { status: o.value }, `Status: ${o.label}`).catch(() => {})}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                  <small className="muted">{TRIP_STATUS_OPTIONS.find((o) => o.value === p.status)?.help}</small>
                  {missing.length > 0 && (
                    <p className="ta-warn">⚠ Visitors still see <strong>Coming Soon</strong>. To open booking, add: {missing.join(", ")}.{" "}
                      <button type="button" className="link-btn" onClick={() => setEditing(p)}>Add now →</button></p>
                  )}
                </div>
              </div>

              <div className="ta-foot">
                <button className="btn btn-primary btn-sm" onClick={() => setEditing(p)}>Edit all details</button>
                {p.published && <Link className="btn btn-outline btn-sm" href={`/trips/${p.slug}`} target="_blank">View on website ↗</Link>}
                <button className="btn btn-ghost-danger btn-sm" onClick={async () => { if (confirm(`Delete "${p.title}" permanently?`)) { try { await packages.remove(p.slug); onFlash("Trip deleted"); } catch (e) { alert(errMsg(e)); } } }}>Delete</button>
              </div>
            </article>
          );
        })}
      </div>

      {editing && (
        <TripForm initial={editing} takenSlugs={packages.items.filter((p) => p.slug !== editing.slug).flatMap((p) => [p.slug, ...(p.previousSlugs ?? [])])} onCancel={() => setEditing(null)}
          onSave={async (pkg) => {
            await packages.save(pkg, editing.slug || undefined);
            onFlash(editing.slug ? "Trip updated" : "Trip added");
            setEditing(null);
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
            onImport={async (x) => { await destinations.replaceAll(x); onFlash(`Imported ${x.length} destinations`); }} />
          <button className="btn btn-danger btn-sm" onClick={async () => { if (confirm("Restore the original destination catalogue? All your destination changes will be lost.")) { try { await destinations.reset(); onFlash("Destinations restored"); } catch (e) { alert(errMsg(e)); } } }}>Reset</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="admin-table">
          <thead><tr><th></th><th>Destination</th><th>Vertical</th><th>Region</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {destinations.items.map((d) => (
              <tr key={d.slug} className={d.published ? "" : "row-draft"}>
                <td><div className="thumb">{d.image && <SmartImage src={d.image} alt="" sizes="64px" />}</div></td>
                <td><Link href={destinationHref(d)} target="_blank"><strong>{d.name}</strong></Link>{d.note && <><br /><small className="form-error">⚠ {d.note}</small></>}</td>
                <td>{d.vertical === "yatras" ? "Yatras" : "Experiences"}</td>
                <td><small>{d.group}</small></td>
                <td>{d.startingPrice ? <span className="pv-value">From {formatINR(d.startingPrice)}*</span> : <span className="pv-value pv-empty">Not set</span>}</td>
                <td>{d.published ? <span className="tag">Published</span> : <span className="tag tag-draft">Draft</span>}</td>
                <td>
                  <div className="row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(d)}>Edit</button>
                    <button className="btn btn-outline btn-sm" onClick={async () => { try { await destinations.save({ ...d, published: !d.published }, d.slug); onFlash(d.published ? "Destination unpublished" : "Destination published"); } catch (e) { alert(errMsg(e)); } }}>{d.published ? "Unpublish" : "Publish"}</button>
                    <button className="btn btn-danger btn-sm" onClick={async () => { if (confirm(`Delete "${d.name}"?`)) { try { await destinations.remove(d.slug); onFlash("Destination deleted"); } catch (e) { alert(errMsg(e)); } } }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <DestinationForm initial={editing} groups={groups} takenSlugs={destinations.items.filter((d) => d.slug !== editing.slug).flatMap((d) => [d.slug, ...(d.previousSlugs ?? [])])} onCancel={() => setEditing(null)}
          onSave={async (d) => {
            await destinations.save(d, editing.slug || undefined);
            onFlash(editing.slug ? "Destination updated" : "Destination added");
            setEditing(null);
          }} />
      )}
    </>
  );
}

/* ---------------- Categories ---------------- */

function CategoriesTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { settings, saveSettings, packages } = useStore();
  const cats = allCategories(settings.categories);
  const used = (slug: string) => packages.items.filter((p) => p.category === slug).length;
  const [editing, setEditing] = useState<CategoryDef | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function persist(next: CategoryDef[], msg: string) {
    setSaving(true);
    try { await saveSettings({ ...settings, categories: next }); onFlash(msg); setEditing(null); }
    catch (e) { setError(errMsg(e)); }
    finally { setSaving(false); }
  }

  function startAdd() {
    setIsNew(true);
    setError("");
    setEditing({ slug: "", name: "", nameHi: "", color: CATEGORY_COLORS[settings.categories.length % CATEGORY_COLORS.length] });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const name = editing.name.trim();
    if (!name) return setError("Please enter a category name.");
    const nameTaken = cats.some((c) => c.slug !== editing.slug && c.en.toLowerCase() === name.toLowerCase());
    if (nameTaken) return setError(`A category called “${name}” already exists.`);
    if (isNew) {
      const slug = uniqueSlug(name, cats.map((c) => c.slug), "category");
      await persist([...settings.categories, { ...editing, slug, name, nameHi: editing.nameHi?.trim() || undefined }], `Category “${name}” added`);
    } else {
      await persist(settings.categories.map((c) => (c.slug === editing.slug ? { ...editing, name, nameHi: editing.nameHi?.trim() || undefined } : c)), `Category “${name}” updated`);
    }
  }

  async function remove(c: CategoryDef) {
    const n = used(c.slug);
    if (n) return alert(`“${c.name}” still has ${n} trip${n === 1 ? "" : "s"}. Move ${n === 1 ? "it" : "them"} to another category first (Trips → Edit all details → Category).`);
    if (!confirm(`Delete the category “${c.name}”?`)) return;
    await persist(settings.categories.filter((x) => x.slug !== c.slug), `Category “${c.name}” deleted`);
  }

  return (
    <>
      <div className="admin-bar">
        <p className="muted" style={{ margin: 0 }}>Categories group your trips (for example “Weekend Trips” or “Char Dham”). Each trip belongs to one category, chosen in the trip form.</p>
        <div className="actions"><button className="btn btn-primary" onClick={startAdd}>+ Add category</button></div>
      </div>

      <div className="cat-list">
        {cats.map((c) => {
          const n = used(c.slug);
          const custom = settings.categories.find((x) => x.slug === c.slug);
          return (
            <article key={c.slug} className="cat-card">
              <span className={`cat-swatch cat-${c.slug}`} style={c.color ? { background: c.color } : undefined} />
              <div className="cat-info">
                <h3>{c.en}{c.hi && c.hi !== c.en && <small> · {c.hi}</small>}</h3>
                <p className="muted small">{n} trip{n === 1 ? "" : "s"} · page: <Link href={c.path} target="_blank">{c.path} ↗</Link></p>
              </div>
              {c.builtin ? (
                <span className="tag" title="Built-in categories have their own pages and cannot be renamed or deleted here.">Built-in</span>
              ) : custom && (
                <div className="row-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => { setIsNew(false); setError(""); setEditing({ ...custom }); }}>Edit</button>
                  <button className="btn btn-ghost-danger btn-sm" onClick={() => remove(custom)} disabled={saving}>Delete</button>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <p className="muted small" style={{ marginTop: "1rem" }}>New categories appear as filter buttons on the Upcoming Trips page as soon as they have a published trip. Yatras, Experiences and Travel Circle are built in because they have their own menu pages.</p>

      {editing && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={isNew ? "Add category" : "Edit category"}>
          <form className="modal cat-modal" onSubmit={submit}>
            <h2>{isNew ? "Add category" : `Edit: ${editing.name}`}</h2>
            <div className="admin-form">
              <label className="full"><span>Category name (English) *</span>
                <input className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="e.g. Weekend Trips" autoFocus required />
              </label>
              <label className="full"><span>Name in Hindi <span className="hint">(optional)</span></span>
                <input className="input" value={editing.nameHi ?? ""} onChange={(e) => setEditing({ ...editing, nameHi: e.target.value })} placeholder="e.g. वीकेंड ट्रिप" />
              </label>
              <div className="full"><span className="field-label">Badge colour</span>
                <div className="cat-colors">
                  {CATEGORY_COLORS.map((col) => (
                    <button key={col} type="button" className={`cat-color ${editing.color === col ? "on" : ""}`} style={{ background: col }} aria-label={`Colour ${col}`} onClick={() => setEditing({ ...editing, color: col })} />
                  ))}
                </div>
              </div>
              <div className="full"><span className="field-label">Preview</span>
                <span className="cat-preview" style={{ background: editing.color }}>{editing.name.trim() || "Category name"}</span>
              </div>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : isNew ? "Add category" : "Save changes"}</button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </form>
        </div>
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
      <form className="card admin-card admin-form" onSubmit={async (e) => {
        e.preventDefault();
        if (!r.name.trim() || !r.text.trim()) return;
        try {
          await reviews.save({ ...r, id: r.id || String(Date.now()) }, r.id || undefined);
          setR(blank); onFlash("Review saved");
        } catch (err) { alert(errMsg(err)); }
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
                    <button className="btn btn-danger btn-sm" onClick={async () => { if (confirm("Delete this review?")) { try { await reviews.remove(x.id); onFlash("Review deleted"); } catch (e) { alert(errMsg(e)); } } }}>Delete</button>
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

type TextSetting = Exclude<keyof Settings, "delhiPrices" | "categories">;

function SettingsTab({ onFlash }: { onFlash: (s: string) => void }) {
  const { settings, saveSettings } = useStore();
  const [saving, setSaving] = useState(false);
  const [s, setS] = useState<Settings>(settings);
  const field = (k: TextSetting, label: string, hint?: string) => (
    <label><span>{label} {hint && <span className="hint">{hint}</span>}</span>
      <input className="input" value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
    </label>
  );
  const setDelhi = (slug: string, v: string) => {
    const n = Math.round(Number(v));
    const next = { ...s.delhiPrices };
    if (v.trim() && Number.isFinite(n) && n > 0) next[slug] = n; else delete next[slug];
    setS({ ...s, delhiPrices: next });
  };
  const area = (k: TextSetting, label: string) => (
    <label className="full"><span>{label}</span>
      <textarea className="input" rows={2} value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
    </label>
  );
  return (
    <form className="card admin-card admin-form" onSubmit={async (e) => {
      e.preventDefault();
      const digits = s.whatsapp.replace(/\D/g, "");
      if (digits.length < 10) return alert("WhatsApp number needs the country code, e.g. 9198XXXXXXXX.");
      for (const k of ["instagram", "facebook", "youtube"] as const) {
        if (s[k] && !/^https:\/\//.test(s[k])) return alert(`The ${k} link must start with https://`);
      }
      setSaving(true);
      // categories are managed in the Categories tab: always keep the latest list
      try { await saveSettings({ ...s, categories: settings.categories, whatsapp: digits }); onFlash("Settings saved"); }
      catch (err) { alert(errMsg(err)); }
      finally { setSaving(false); }
    }}>
      <p className="full muted small">Use the real ROAMRAHI profile links (for example https://www.instagram.com/your-handle). Leave a link empty to hide that icon on the website.</p>
      {field("whatsapp", "WhatsApp number", "with country code, digits only (91…)")}
      {field("phone", "Phone (shown on site)")}
      {field("email", "Business email")}
      {field("address", "Address / location")}
      {field("instagram", "Instagram profile link", "(https://…)")}
      {field("facebook", "Facebook page link", "(optional)")}
      {field("youtube", "YouTube link", "(optional)")}
      <h3 className="full form-section">Homepage – Upcoming &amp; Planned Trips section</h3>
      <p className="full muted small">The heading and short text above the trip cards on the homepage. Leave a box empty to use the standard wording.</p>
      {field("tripsTitle", "Heading (English)")}
      {field("tripsTitleHi", "Heading (Hindi)")}
      {area("tripsText", "Text (English)")}
      {area("tripsTextHi", "Text (Hindi)")}
      <h3 className="full form-section">Delhi Tours – starting prices</h3>
      <p className="full muted small">Approximate “Starting from ₹X*” per person, shown on the Delhi Tours cards (homepage and /delhi). Leave empty to show “On enquiry”.</p>
      {DELHI_TOURS.map((tour) => (
        <label key={tour.slug}><span>{tour.name}</span>
          <input className="input" type="number" min={0} inputMode="numeric" placeholder="On enquiry" value={s.delhiPrices[tour.slug] ?? ""} onChange={(e) => setDelhi(tour.slug, e.target.value)} />
        </label>
      ))}
      <div className="form-actions full">
        <button className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save settings"}</button>
        {s.instagram && <a className="btn btn-outline" href={s.instagram} target="_blank" rel="noopener noreferrer">Test Instagram link</a>}
        {s.facebook && <a className="btn btn-outline" href={s.facebook} target="_blank" rel="noopener noreferrer">Test Facebook link</a>}
      </div>
    </form>
  );
}
