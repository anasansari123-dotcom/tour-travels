"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePackages } from "../Providers";
import PackageForm, { EMPTY } from "./PackageForm";
import SmartImage from "../SmartImage";
import { formatINR } from "@/lib/i18n";
import { REGIONS } from "@/lib/regions";
import type { TourPackage } from "@/lib/types";

const PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "admin123";

export default function AdminPanel() {
  const { packages, save, remove, replaceAll, reset } = usePackages();
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [editing, setEditing] = useState<TourPackage | null>(null);
  const [flash, setFlash] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setAuthed(sessionStorage.getItem("dy_admin") === "1"); }, []);
  useEffect(() => { if (flash) { const t = setTimeout(() => setFlash(""), 3000); return () => clearTimeout(t); } }, [flash]);

  if (!authed) {
    return (
      <div className="container">
        <form className="card login-box" onSubmit={(e) => {
          e.preventDefault();
          if (pin === PIN) { sessionStorage.setItem("dy_admin", "1"); setAuthed(true); } else setFlash("Wrong PIN");
        }}>
          <h1 style={{ fontSize: "1.5rem" }}>Admin login</h1>
          <p className="muted">Enter the admin PIN to manage tour packages.</p>
          <input className="input" type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" autoFocus />
          {flash && <p className="form-error">{flash}</p>}
          <button className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>Log in</button>
        </form>
      </div>
    );
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(packages, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `packages-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importJson(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data) || !data.every((p) => p.slug && p.title && p.region)) throw new Error();
      replaceAll(data);
      setFlash(`Imported ${data.length} packages`);
    } catch {
      setFlash("That file is not a valid packages backup.");
    }
  }

  return (
    <div className="container admin">
      <div className="admin-bar">
        <div>
          <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Tour packages</h1>
          <p className="muted" style={{ margin: 0 }}>{packages.length} packages · changes appear on the website instantly</p>
        </div>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setEditing(EMPTY)}>+ Add package</button>
          <button className="btn btn-outline btn-sm" onClick={exportJson}>Export backup</button>
          <button className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>Import backup</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={importJson} />
          <button className="btn btn-danger btn-sm" onClick={() => { if (confirm("Restore the original sample packages? Your changes will be lost.")) { reset(); setFlash("Restored sample packages"); } }}>Reset</button>
          <button className="btn btn-outline btn-sm" onClick={() => { sessionStorage.removeItem("dy_admin"); setAuthed(false); setPin(""); }}>Log out</button>
        </div>
      </div>

      <div className="admin-note">
        <strong>Front-end demo mode:</strong> packages are saved in this browser only. Use <em>Export backup</em> to keep a copy.
        Once a backend (WordPress REST API, headless CMS or database) is connected, the same screen will save for all visitors.
      </div>
      {flash && <p className="admin-note" role="status" style={{ background: "#ecfdf3", borderColor: "#abefc6", color: "#05603a" }}>{flash}</p>}

      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr><th></th><th>Package</th><th>Destination</th><th>Duration</th><th>Price</th><th>Shown in</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {packages.map((p) => (
              <tr key={p.slug}>
                <td><div className="thumb">{p.image && <SmartImage src={p.image} alt="" sizes="64px" />}</div></td>
                <td><Link href={`/packages/${p.slug}`} target="_blank"><strong>{p.title}</strong></Link><br /><small className="muted">/packages/{p.slug}</small></td>
                <td>{REGIONS[p.region]?.name}</td>
                <td>{p.days}D / {p.nights}N</td>
                <td>{formatINR(p.price)}</td>
                <td>{p.popular && <span className="tag">Popular</span>}{p.featured && <span className="tag">Featured</span>}</td>
                <td>
                  <div className="row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(p)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => { if (confirm(`Delete "${p.title}"?`)) { remove(p.slug); setFlash("Package deleted"); } }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <PackageForm
          initial={editing}
          takenSlugs={packages.map((p) => p.slug)}
          onCancel={() => setEditing(null)}
          onSave={(pkg) => {
            try {
              save(pkg, editing.slug || undefined);
              setFlash(editing.slug ? "Package updated" : "Package added");
              setEditing(null);
            } catch {
              alert("Browser storage is full — try a smaller image or use an image URL.");
            }
          }}
        />
      )}
    </div>
  );
}
