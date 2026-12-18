"use client";

import { useState } from "react";

export const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Resize and compress an uploaded photo in the browser before it is saved to the database. */
export function fileToDataUrl(file: File, maxW = 1400): Promise<string> {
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
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/** Image URL field plus an upload button. */
export function ImageField({ value, onChange, label = "Image" }: { value: string; onChange: (v: string) => void; label?: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <>
      <label className="full"><span>{label} URL <span className="hint">or upload a photo below</span></span>
        <input className="input" value={value.startsWith("data:") ? "(uploaded image)" : value} onChange={(e) => onChange(e.target.value)} placeholder="https://…" />
      </label>
      <label className="full"><span>Upload photo</span>
        <input type="file" accept="image/*" onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setBusy(true); setErr("");
          try { onChange(await fileToDataUrl(file)); } catch { setErr("Could not read that image."); }
          setBusy(false);
        }} />
        {busy && <span className="hint"> Processing…</span>}
        {err && <span className="form-error"> {err}</span>}
      </label>
    </>
  );
}

export function downloadJson(data: unknown, name: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------------- Website links (slugs) ----------------
 * The owner never has to type a slug: a new item gets one from its English title,
 * made unique automatically. An existing link stays the same (so shared links keep
 * working) unless the owner chooses "Change link"; the old link is then kept in
 * previousSlugs and the site forwards it to the new one.
 */

/** Slug from a title, unique among `taken` (adds -2, -3 …). Falls back to `fallback-xxxx` for non-English titles. */
export function uniqueSlug(title: string, taken: string[], fallback = "trip") {
  const base = slugify(title).slice(0, 80).replace(/-+$/, "") || `${fallback}-${Date.now().toString(36)}`;
  let slug = base;
  for (let i = 2; taken.includes(slug); i++) slug = `${base}-${i}`;
  return slug;
}

/** Old links to keep after a change of link: previous ones plus the one being replaced. */
export function nextPreviousSlugs(prev: string[] | undefined, oldSlug: string, newSlug: string) {
  const list = [...(prev ?? []), ...(oldSlug && oldSlug !== newSlug ? [oldSlug] : [])];
  return [...new Set(list)].filter((s) => s !== newSlug).slice(-20);
}

/** Read-only website link with Copy and an optional, guarded "Change link". */
export function LinkField({
  base, isNew, title, value, onChange, locked, fallback = "trip",
}: { base: string; isNew: boolean; title: string; value: string; onChange: (v: string) => void; locked?: boolean; fallback?: string }) {
  const [changing, setChanging] = useState(false);
  const [copied, setCopied] = useState(false);
  const preview = isNew ? slugify(title) || `${fallback}-…` : value;
  const url = typeof window !== "undefined" ? `${window.location.origin}${base}${preview}` : `${base}${preview}`;

  return (
    <div className="full link-field">
      <span className="field-label">Website link</span>
      <div className="link-row">
        <code className="link-url">{base}<strong>{preview}</strong></code>
        {!isNew && <button type="button" className="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Copied ✓" : "Copy link"}</button>}
        {!isNew && !locked && !changing && <button type="button" className="link-btn" onClick={() => setChanging(true)}>Change link</button>}
      </div>
      <small className="hint">
        {isNew ? "Made automatically from the title. You don’t need to do anything."
          : locked ? "This page has a fixed address."
          : "This link stays the same when you change the title, so links you shared on WhatsApp or Instagram keep working."}
      </small>
      {changing && (
        <div className="link-change">
          <p className="admin-note warn" style={{ margin: 0 }}>Only change this if you really need a different address. The old link will still work — visitors are sent to the new one automatically.</p>
          <div className="link-row">
            <span className="muted">{base}</span>
            <input className="input input-sm" value={value} onChange={(e) => onChange(e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))} aria-label="New link" />
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onChange(slugify(title))}>Use title</button>
          </div>
          <small className="hint">English letters, numbers and dashes only. It is saved when you save the form.</small>
        </div>
      )}
    </div>
  );
}
