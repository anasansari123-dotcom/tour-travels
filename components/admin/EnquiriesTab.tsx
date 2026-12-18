"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { adminFetch } from "../Providers";
import { ENQUIRY_FIELD_LABELS } from "@/lib/enquiry-fields";
import { waLinkFor } from "@/lib/site";
import type { Enquiry, EnquiryStatus } from "@/lib/types";

const KIND_LABEL: Record<string, string> = { contact: "Contact Us", custom: "Customise Your Trip", circle: "Travel Circle", trip: "Package" };
const STATUS: [EnquiryStatus, string][] = [["new", "New"], ["contacted", "Contacted"], ["booked", "Booked"], ["closed", "Closed"], ["spam", "Spam"]];

function when(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
}

function csv(rows: Enquiry[]) {
  const keys = Object.keys(ENQUIRY_FIELD_LABELS);
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["Received", "Form", "Package / trip", "Status", ...keys.map((k) => ENQUIRY_FIELD_LABELS[k]), "Admin note"];
  const lines = rows.map((r) => [when(r.createdAt), KIND_LABEL[r.kind], r.trip, r.status, ...keys.map((k) => r.fields[k]), r.adminNote].map(esc).join(","));
  const blob = new Blob(["\uFEFF" + [head.map(esc).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `roamrahi-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/** Enquiry inbox: every form submitted on the website, newest first. */
export default function EnquiriesTab({ onFlash, onCount }: { onFlash: (s: string) => void; onCount: (n: number) => void }) {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<EnquiryStatus | "all" | "open">("open");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await adminFetch<{ enquiries: Enquiry[] }>("enquiries");
      setItems(res.enquiries);
      onCount(res.enquiries.filter((e) => e.status === "new").length);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load enquiries");
    }
  }, [onCount]);

  useEffect(() => { load(); }, [load]);

  const list = useMemo(() => {
    if (!items) return [];
    const needle = q.trim().toLowerCase();
    return items.filter((e) => {
      if (filter === "open" && (e.status === "closed" || e.status === "spam")) return false;
      if (filter !== "all" && filter !== "open" && e.status !== filter) return false;
      if (needle && !JSON.stringify([e.fields, e.trip]).toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [items, filter, q]);

  async function patch(e: Enquiry, change: { status?: EnquiryStatus; adminNote?: string }) {
    try {
      await adminFetch("enquiries", { method: "PATCH", json: { id: e.id, ...change } });
      setItems((prev) => prev?.map((x) => (x.id === e.id ? { ...x, ...change } : x)) ?? prev);
      if (change.status) {
        const next = (items ?? []).map((x) => (x.id === e.id ? { ...x, ...change } : x));
        onCount(next.filter((x) => x.status === "new").length);
      }
      onFlash("Enquiry updated");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not update");
    }
  }

  async function remove(e: Enquiry) {
    if (!confirm(`Delete the enquiry from ${e.fields.name}? This cannot be undone.`)) return;
    try {
      await adminFetch(`enquiries?id=${e.id}`, { method: "DELETE" });
      setItems((prev) => prev?.filter((x) => x.id !== e.id) ?? prev);
      onFlash("Enquiry deleted");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not delete");
    }
  }

  if (error) return <div className="admin-note warn"><strong>Could not load enquiries:</strong> {error} <button className="btn btn-outline btn-sm" onClick={load}>Retry</button></div>;
  if (!items) return <p className="muted">Loading enquiries…</p>;

  return (
    <>
      <div className="admin-bar">
        <div className="chips">
          {([["open", "Open"], ["all", "All"], ...STATUS] as [string, string][]).map(([k, l]) => (
            <button key={k} className={`chip chip-sm ${filter === k ? "on" : ""}`} onClick={() => setFilter(k as typeof filter)}>
              {l} ({k === "all" ? items.length : k === "open" ? items.filter((e) => e.status !== "closed" && e.status !== "spam").length : items.filter((e) => e.status === k).length})
            </button>
          ))}
        </div>
        <div className="actions">
          <input className="input input-sm" placeholder="Search name, phone, place…" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn btn-outline btn-sm" onClick={load}>Refresh</button>
          <button className="btn btn-outline btn-sm" onClick={() => csv(list)} disabled={!list.length}>Download CSV</button>
        </div>
      </div>

      {!list.length && <p className="muted">No enquiries here yet.</p>}
      <div className="enquiry-list">
        {list.map((e) => {
          const open = openId === e.id;
          const phoneDigits = (e.fields.phone ?? "").replace(/\D/g, "");
          const waNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
          const subject = e.trip || e.fields.destinationOther || e.fields.destination || "General enquiry";
          return (
            <article key={e.id} className={`card enquiry-item status-${e.status}`}>
              <button type="button" className="enquiry-head" onClick={() => setOpenId(open ? null : e.id)} aria-expanded={open}>
                <span className={`tag tag-${e.status}`}>{STATUS.find(([k]) => k === e.status)?.[1]}</span>
                <strong>{e.fields.name}</strong>
                <span className="muted">{e.fields.phone}</span>
                <span className="enquiry-subject">{subject}</span>
                <small className="muted">{KIND_LABEL[e.kind]} · {when(e.createdAt)}</small>
              </button>
              {open && (
                <div className="enquiry-body">
                  <dl className="enquiry-fields">
                    {e.trip && <div><dt>Package / trip</dt><dd>{e.trip}</dd></div>}
                    {Object.entries(e.fields).map(([k, v]) => <div key={k}><dt>{ENQUIRY_FIELD_LABELS[k] ?? k}</dt><dd>{v}</dd></div>)}
                    {e.page && <div><dt>Sent from page</dt><dd>{e.page}</dd></div>}
                    <div><dt>Email alert</dt><dd>{e.notified ? "Sent" : "Not sent (email not configured or failed)"}</dd></div>
                  </dl>
                  <div className="row-actions">
                    {waNumber && <a className="btn btn-wa btn-sm" target="_blank" rel="noopener noreferrer" href={waLinkFor(waNumber, `Hello ${e.fields.name}, this is ROAMRAHI regarding your enquiry about ${subject}.`)}>WhatsApp customer</a>}
                    {phoneDigits && <a className="btn btn-outline btn-sm" href={`tel:+${waNumber}`}>Call</a>}
                    {e.fields.email && <a className="btn btn-outline btn-sm" href={`mailto:${e.fields.email}?subject=${encodeURIComponent(`Your ROAMRAHI enquiry: ${subject}`)}`}>Email</a>}
                    <select className="input input-sm" value={e.status} onChange={(ev) => patch(e, { status: ev.target.value as EnquiryStatus })} aria-label="Status">
                      {STATUS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                    </select>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(e)}>Delete</button>
                  </div>
                  <NoteField initial={e.adminNote ?? ""} onSave={(note) => patch(e, { adminNote: note })} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}

function NoteField({ initial, onSave }: { initial: string; onSave: (s: string) => void }) {
  const [v, setV] = useState(initial);
  return (
    <div className="note-field">
      <textarea className="input" rows={2} placeholder="Internal note (only visible in admin)" value={v} onChange={(e) => setV(e.target.value)} maxLength={2000} />
      <button className="btn btn-outline btn-sm" disabled={v === initial} onClick={() => onSave(v)}>Save note</button>
    </div>
  );
}
