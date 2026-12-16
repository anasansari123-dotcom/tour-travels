"use client";

import { useMemo, useState } from "react";
import { useLang, useStore } from "./Providers";
import { site, WA_MESSAGES } from "@/lib/site";
import { CheckCircleIcon, WhatsAppIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";
export type FormKind = "contact" | "custom" | "circle" | "trip";

type Field = {
  name: string;
  en: string;
  hi: string;
  type?: "text" | "tel" | "email" | "date" | "number" | "textarea" | "select";
  required?: boolean;
  options?: [string, string][];
  wide?: boolean;
  list?: boolean;
};

const NAME: Field = { name: "name", en: "Full Name", hi: "पूरा नाम", required: true };
const PHONE: Field = { name: "phone", en: "Mobile Number", hi: "मोबाइल नंबर", type: "tel", required: true };
const EMAIL: Field = { name: "email", en: "Email (optional)", hi: "ईमेल (वैकल्पिक)", type: "email" };
const DATE: Field = { name: "date", en: "Preferred Travel Date", hi: "यात्रा की पसंदीदा तारीख़", type: "date" };
const FROM: Field = { name: "from", en: "Departure Location", hi: "कहाँ से चलेंगे", list: true };
const NOTES: Field = { name: "notes", en: "Special Requirements", hi: "विशेष आवश्यकताएँ", type: "textarea", wide: true };

const FIELDS: Record<FormKind, Field[]> = {
  contact: [
    NAME, PHONE, EMAIL,
    { name: "destination", en: "Destination / Trip", hi: "गंतव्य / यात्रा", list: true },
    DATE,
    { name: "travellers", en: "Number of Travellers", hi: "यात्रियों की संख्या", type: "number" },
    { name: "notes", en: "Message", hi: "संदेश", type: "textarea", wide: true },
  ],
  custom: [
    NAME, PHONE,
    { name: "destination", en: "Destination", hi: "गंतव्य", required: true, list: true },
    FROM, DATE,
    { name: "adults", en: "Adults", hi: "वयस्क", type: "number", required: true },
    { name: "children", en: "Children", hi: "बच्चे", type: "number" },
    { name: "budget", en: "Budget Per Person", hi: "प्रति व्यक्ति बजट", type: "select", options: [["", "—"], ["Under ₹5,000", "₹5,000 से कम"], ["₹5,000 – ₹10,000", "₹5,000 – ₹10,000"], ["₹10,000 – ₹20,000", "₹10,000 – ₹20,000"], ["₹20,000 – ₹40,000", "₹20,000 – ₹40,000"], ["Above ₹40,000", "₹40,000 से अधिक"]] },
    { name: "tripType", en: "Trip Type", hi: "यात्रा का प्रकार", type: "select", options: [["", "—"], ["Religious Yatra", "धार्मिक यात्रा"], ["Family Holiday", "पारिवारिक छुट्टी"], ["Weekend Getaway", "वीकेंड गेटअवे"], ["Adventure", "एडवेंचर"], ["Group Trip", "ग्रुप ट्रिप"], ["Honeymoon / Couple", "हनीमून / कपल"], ["Delhi Sightseeing", "दिल्ली दर्शन"]] },
    NOTES,
  ],
  circle: [
    NAME, PHONE, EMAIL,
    { name: "destination", en: "Destination of Interest", hi: "पसंदीदा गंतव्य", required: true, list: true },
    DATE, FROM,
    { name: "travellers", en: "Number of Travellers", hi: "यात्रियों की संख्या", type: "number", required: true },
    { name: "joining", en: "Are You Joining Solo or With Friends?", hi: "आप अकेले आ रहे हैं या दोस्तों के साथ?", type: "select", required: true, options: [["", "—"], ["Solo", "अकेले"], ["With friends", "दोस्तों के साथ"]] },
    { name: "ageGroup", en: "Age Group (optional)", hi: "आयु वर्ग (वैकल्पिक)", type: "select", options: [["", "—"], ["18–25", "18–25"], ["26–35", "26–35"], ["36–45", "36–45"], ["46+", "46+"]] },
    NOTES,
  ],
  trip: [
    NAME, PHONE,
    { name: "date", en: "Preferred date", hi: "पसंदीदा तारीख़", type: "date" },
    { name: "travellers", en: "Number of Travellers", hi: "यात्रियों की संख्या", type: "number", required: true },
    { name: "notes", en: "Message", hi: "संदेश", type: "textarea", wide: true },
  ],
};

const SUBJECT: Record<FormKind, string> = {
  contact: "Website enquiry",
  custom: "Customise Your Trip enquiry",
  circle: "Travel Circle enquiry",
  trip: "Trip enquiry",
};

/**
 * Enquiry form.
 * - With NEXT_PUBLIC_FORM_ENDPOINT set (Web3Forms, Formspree or your own API) the
 *   enquiry is POSTed there and emailed to the business inbox.
 * - Otherwise it opens the visitor's mail app addressed to the business email.
 * After submitting, a WhatsApp button sends the same details (brief Part 6).
 * A hidden "website" field catches simple spam bots.
 */
export default function EnquiryForm({
  kind = "contact", defaultDestination = "", compact = false,
}: { kind?: FormKind; defaultDestination?: string; compact?: boolean }) {
  const { t, pick } = useLang();
  const { destinations, packages, settings, wa } = useStore();
  const fields = FIELDS[kind];
  const initial = useMemo(() => {
    const o: Record<string, string> = { website: "" };
    for (const f of fields) o[f.name] = "";
    o.destination = defaultDestination;
    if ("travellers" in o) o.travellers = kind === "circle" ? "1" : "2";
    if ("adults" in o) o.adults = "2";
    return o;
  }, [fields, defaultDestination, kind]);
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");

  const label = (f: Field) => pick(f.en, f.hi);
  const summary = () => {
    const lines = fields.filter((f) => form[f.name]).map((f) => `${f.en}: ${form[f.name]}`);
    if (kind === "trip" && defaultDestination) lines.unshift(`Trip: ${defaultDestination}`);
    const intro = kind === "circle" ? WA_MESSAGES.circle : `Hello ROAMRAHI, ${SUBJECT[kind].toLowerCase()}.`;
    return `${intro}\n\n${lines.join("\n")}`;
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    if (form.website) { setStatus("sent"); return; } // bot
    setStatus("sending");
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    const subject = `${SUBJECT[kind]}: ${form.destination || defaultDestination || "General"} — ${form.name}`;
    try {
      if (endpoint) {
        const { website: _hp, ...data } = form;
        void _hp;
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...data,
            form: SUBJECT[kind],
            trip: kind === "trip" ? defaultDestination : undefined,
            subject,
            ...(process.env.NEXT_PUBLIC_WEB3FORMS_KEY ? { access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY, botcheck: "" } : {}),
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        window.location.href = `mailto:${settings.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary())}`;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <CheckCircleIcon size={40} />
        <p><strong>{t("formSuccess")}</strong></p>
        <p className="muted">{t("formSuccessWa")}</p>
        <div className="form-actions" style={{ justifyContent: "center" }}>
          <a className="btn btn-wa" href={wa(summary())} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
          <button type="button" className="btn btn-outline" onClick={() => { setStatus("idle"); setForm(initial); }}>
            {pick("Send another enquiry", "एक और पूछताछ भेजें")}
          </button>
        </div>
      </div>
    );
  }

  const listId = `dest-options-${kind}`;
  const fromId = `from-options-${kind}`;

  return (
    <form className={`enquiry-form ${compact ? "compact" : ""}`} onSubmit={onSubmit}>
      <div className="form-grid">
        {fields.map((f) => {
          const common = {
            id: `${kind}-${f.name}`,
            className: "input",
            required: f.required,
            value: form[f.name],
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [f.name]: e.target.value }),
          };
          let control: React.ReactNode;
          if (f.type === "textarea") control = <textarea {...common} rows={compact ? 3 : 4} />;
          else if (f.type === "select") control = (
            <select {...common}>{f.options!.map(([v, hi]) => <option key={v} value={v}>{v ? pick(v, hi) : "—"}</option>)}</select>
          );
          else if (f.type === "tel") control = <input {...common} type="tel" inputMode="tel" pattern="[+0-9 ]{10,15}" title="10-digit mobile number" placeholder="+91" autoComplete="tel" />;
          else if (f.type === "date") control = <input {...common} type="date" min={new Date().toISOString().slice(0, 10)} />;
          else if (f.type === "number") control = <input {...common} type="number" min={f.name === "children" ? 0 : 1} max={100} />;
          else control = (
            <input {...common} type={f.type ?? "text"} minLength={f.name === "name" ? 2 : undefined}
              autoComplete={f.name === "name" ? "name" : f.type === "email" ? "email" : undefined}
              list={f.list ? (f.name === "from" ? fromId : listId) : undefined} />
          );
          return (
            <label key={f.name} htmlFor={common.id} className={f.wide ? "span-2" : ""}>
              <span>{label(f)}{f.required ? " *" : ""}</span>
              {control}
            </label>
          );
        })}
        <label className="hp" aria-hidden="true">
          Website <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
        </label>
      </div>
      <datalist id={listId}>
        {destinations.items.filter((d) => d.published).map((d) => <option key={d.slug} value={d.name} />)}
        {packages.items.filter((p) => p.published).map((p) => <option key={p.slug} value={p.title} />)}
      </datalist>
      <datalist id={fromId}>{site.pickupPoints.map((p) => <option key={p} value={p} />)}</datalist>
      {status === "error" && <p className="form-error" role="alert">{t("formError")}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? t("formSending") : t("formSubmit")}
        </button>
        <a className="btn btn-wa" href={wa(summary())} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
      </div>
    </form>
  );
}
