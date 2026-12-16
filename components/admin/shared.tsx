"use client";

import { useState } from "react";

export const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Resize an uploaded image in the browser so it fits in localStorage. */
export function fileToDataUrl(file: File, maxW = 1200): Promise<string> {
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
