"use client";

import { useState } from "react";
import { useLang, usePackages } from "./Providers";
import { site, waLink } from "@/lib/site";
import { REGION_LIST } from "@/lib/regions";
import { CheckIcon, WhatsAppIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Contact enquiry form.
 * - If NEXT_PUBLIC_FORM_ENDPOINT is set (Formspree, Web3Forms, Getform, or your own API),
 *   the enquiry is POSTed there and the service emails it to the business inbox.
 * - Otherwise it falls back to opening the user's mail app addressed to the business email.
 * A WhatsApp button sends the same details as a pre-filled WhatsApp message.
 */
export default function EnquiryForm({ defaultDestination = "", compact = false }: { defaultDestination?: string; compact?: boolean }) {
  const { t, pick } = useLang();
  const { packages } = usePackages();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "", phone: "", destination: defaultDestination, date: "", travellers: "2", message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const summary = () =>
    `New travel enquiry\nName: ${form.name}\nPhone: ${form.phone}\nDestination: ${form.destination || "-"}\nTravel date: ${form.date || "-"}\nTravellers: ${form.travellers}\nMessage: ${form.message || "-"}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setStatus("sending");
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...form,
            subject: `Travel enquiry: ${form.destination || "General"} — ${form.name}`,
            ...(process.env.NEXT_PUBLIC_WEB3FORMS_KEY ? { access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY } : {}),
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        const subject = encodeURIComponent(`Travel enquiry: ${form.destination || "General"}`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(summary())}`;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <CheckIcon size={36} />
        <p>{t("formSuccess")}</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setStatus("idle"); setForm({ ...form, message: "" }); }}>
          {pick("Send another enquiry", "एक और पूछताछ भेजें")}
        </button>
      </div>
    );
  }

  return (
    <form className={`enquiry-form ${compact ? "compact" : ""}`} onSubmit={onSubmit} noValidate={false}>
      <div className="form-grid">
        <label>
          <span>{t("formName")} *</span>
          <input className="input" required minLength={2} value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label>
          <span>{t("formPhone")} *</span>
          <input className="input" required type="tel" inputMode="tel" pattern="[+0-9 ]{10,15}" title="10-digit mobile number"
            value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91" />
        </label>
        <label>
          <span>{t("formDestination")} *</span>
          <input className="input" required list="destination-options" value={form.destination} onChange={set("destination")} />
          <datalist id="destination-options">
            {REGION_LIST.map((r) => <option key={r.key} value={r.name} />)}
            {packages.map((p) => <option key={p.slug} value={p.title} />)}
          </datalist>
        </label>
        <label>
          <span>{t("formDate")} *</span>
          <input className="input" required type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={set("date")} />
        </label>
        <label>
          <span>{t("formTravellers")} *</span>
          <input className="input" required type="number" min={1} max={100} value={form.travellers} onChange={set("travellers")} />
        </label>
        <label className="span-2">
          <span>{t("formMessage")}</span>
          <textarea className="input" rows={compact ? 3 : 4} value={form.message} onChange={set("message")} />
        </label>
      </div>
      {status === "error" && <p className="form-error" role="alert">{t("formError")}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? t("formSending") : t("formSubmit")}
        </button>
        <a className="btn btn-wa" href={waLink(summary())} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} /> WhatsApp
        </a>
      </div>
    </form>
  );
}
