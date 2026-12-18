"use client";

import { usePathname } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { useLang, useStore } from "./Providers";
import { site } from "@/lib/site";
import { BUDGETS, ENQUIRY_FIELD_LABELS, NOT_DECIDED, OTHER, TRIP_TYPES } from "@/lib/enquiry-fields";
import { DELHI_TOURS } from "@/lib/content";
import { CheckCircleIcon, WhatsAppIcon } from "./Icons";
import type { EnquiryKind } from "@/lib/types";

type Status = "idle" | "sending" | "sent" | "error";
export type FormKind = EnquiryKind;

type Field = {
  name: string;
  en: string;
  hi: string;
  type?: "text" | "tel" | "email" | "date" | "number" | "textarea" | "select" | "destination" | "from" | "checkbox";
  required?: boolean;
  options?: [string, string][];
  wide?: boolean;
};

const NAME: Field = { name: "name", en: "Full Name", hi: "पूरा नाम", required: true };
const PHONE: Field = { name: "phone", en: "Mobile Number", hi: "मोबाइल नंबर", type: "tel", required: true };
const EMAIL: Field = { name: "email", en: "Email (optional)", hi: "ईमेल (वैकल्पिक)", type: "email" };
const DATE: Field = { name: "date", en: "Preferred Travel Date", hi: "यात्रा की पसंदीदा तारीख़", type: "date" };
const FROM: Field = { name: "from", en: "Departure Location", hi: "कहाँ से चलेंगे", type: "from" };
const ADULTS: Field = { name: "adults", en: "Number of Adults", hi: "वयस्कों की संख्या", type: "number", required: true };
const CHILDREN: Field = { name: "children", en: "Number of Children", hi: "बच्चों की संख्या", type: "number" };

const FIELDS: Record<FormKind, Field[]> = {
  // Contact Us (brief Part 11)
  contact: [
    NAME, PHONE, EMAIL,
    { name: "destination", en: "Destination / Trip", hi: "गंतव्य / यात्रा", type: "destination" },
    FROM,
    { ...DATE, en: "Preferred Date", hi: "पसंदीदा तारीख़" },
    ADULTS, CHILDREN,
    { name: "notes", en: "Message", hi: "संदेश", type: "textarea", wide: true },
  ],
  // Customise Your Trip (brief Part 8)
  custom: [
    NAME, PHONE, EMAIL,
    { name: "destination", en: "Destination", hi: "गंतव्य", type: "destination", required: true },
    { ...FROM, required: true },
    DATE,
    { name: "flexible", en: "My dates are flexible", hi: "मेरी तारीख़ें लचीली हैं", type: "checkbox" },
    ADULTS, CHILDREN,
    { name: "budget", en: "Budget Per Person", hi: "प्रति व्यक्ति बजट", type: "select", options: BUDGETS },
    { name: "tripType", en: "Trip Type", hi: "यात्रा का प्रकार", type: "select", options: TRIP_TYPES },
    { name: "notes", en: "Special Requirements", hi: "विशेष आवश्यकताएँ", type: "textarea", wide: true },
  ],
  // Travel Circle
  circle: [
    NAME, PHONE, EMAIL,
    { name: "destination", en: "Destination of Interest", hi: "पसंदीदा गंतव्य", type: "destination", required: true },
    FROM, DATE,
    { name: "joining", en: "Joining solo or with friends?", hi: "अकेले आ रहे हैं या दोस्तों के साथ?", type: "select", required: true, options: [["Solo", "अकेले"], ["With friends", "दोस्तों के साथ"]] },
    { name: "travellers", en: "Number of Travellers", hi: "यात्रियों की संख्या", type: "number", required: true },
    { name: "ageGroup", en: "Age Group (optional)", hi: "आयु वर्ग (वैकल्पिक)", type: "select", options: [["18–25", "18–25"], ["26–35", "26–35"], ["36–45", "36–45"], ["46+", "46+"]] },
    { name: "notes", en: "Message", hi: "संदेश", type: "textarea", wide: true },
  ],
  // Package / trip / Delhi tour / activity page
  trip: [
    NAME, PHONE, EMAIL, FROM,
    { ...DATE, en: "Preferred Date", hi: "पसंदीदा तारीख़" },
    ADULTS, CHILDREN,
    { name: "notes", en: "Message", hi: "संदेश", type: "textarea", wide: true },
  ],
};

const INTRO: Record<FormKind, string> = {
  contact: "Hello ROAMRAHI, I have a travel enquiry.",
  custom: "Hello ROAMRAHI, I would like to customise a trip.",
  circle: "Hello ROAMRAHI, I am interested in joining a Travel Circle group trip.",
  trip: "Hello ROAMRAHI, I am interested in",
};

function newClientId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Enquiry form (brief P0-D):
 * 1. saved securely in MongoDB through /api/enquiries (and emailed to ROAMRAHI when configured);
 * 2. the customer sees a confirmation;
 * 3. WhatsApp opens with the values actually entered, if the customer chooses it;
 * 4. spam and duplicate protection: hidden honeypot field, minimum fill time, one ID per form fill
 *    (a double click or retry is stored once) and a server-side rate limit.
 */
export default function EnquiryForm({
  kind = "contact", defaultDestination = "", trip, compact = false,
}: {
  kind?: FormKind;
  /** Pre-selected destination in the Destination field. */
  defaultDestination?: string;
  /** Package, tour or activity this form is about (shown in WhatsApp, email and admin). */
  trip?: string;
  compact?: boolean;
}) {
  const { t, pick } = useLang();
  const { destinations, packages, wa } = useStore();
  const pathname = usePathname();
  const fields = FIELDS[kind];

  const initial = useMemo(() => {
    const o: Record<string, string> = { website: "" };
    for (const f of fields) o[f.name] = "";
    if ("destination" in o) o.destination = defaultDestination;
    return o;
  }, [fields, defaultDestination]);
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(Date.now());
  const clientId = useRef(newClientId());

  const set = (name: string, value: string) => setForm((prev) => ({ ...prev, [name]: value }));

  /** Values to send: "Other" fields resolved, empty values dropped. */
  const values = () => {
    const out: Record<string, string> = {};
    for (const f of fields) {
      const v = form[f.name];
      if (!v) continue;
      if (f.type === "checkbox") { out[f.name] = "Yes"; continue; }
      out[f.name] = v;
    }
    if (form.destination === OTHER && form.destinationOther) out.destinationOther = form.destinationOther;
    if (form.from === OTHER && form.fromOther) out.fromOther = form.fromOther;
    return out;
  };

  /** WhatsApp text built from what the customer actually typed (brief P0-C). */
  const summary = () => {
    const v = values();
    const lines = Object.entries(v)
      .filter(([k]) => k !== "destinationOther" && k !== "fromOther")
      .map(([k, val]) => {
        let shown = val;
        if (k === "destination" && val === OTHER && v.destinationOther) shown = v.destinationOther;
        if (k === "from" && val === OTHER && v.fromOther) shown = v.fromOther;
        return `${ENQUIRY_FIELD_LABELS[k] ?? k}: ${shown}`;
      });
    const intro = kind === "trip" && trip ? `${INTRO.trip} ${trip}.` : INTRO[kind];
    const ask = kind === "trip"
      ? "Please share the available dates, itinerary, package price, inclusions and booking details."
      : "Please share the details.";
    return `${intro}\n\n${lines.join("\n")}\n\n${ask}`;
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return; // no double submits
    if (!e.currentTarget.reportValidity()) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind, trip: trip || undefined, page: pathname, fields: values(),
          website: form.website, startedAt: startedAt.current, clientId: clientId.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || t("formError"));
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError(t("formError"));
      setStatus("error");
    }
  }

  function openWhatsApp(e: React.MouseEvent<HTMLAnchorElement>) {
    // Make sure the message carries real details, not an empty template.
    if (status !== "sent" && formRef.current && !formRef.current.reportValidity()) e.preventDefault();
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <CheckCircleIcon size={40} />
        <p><strong>{t("formSuccess")}</strong></p>
        <p className="muted">{t("formSuccessWa")}</p>
        <div className="form-actions" style={{ justifyContent: "center" }}>
          <a className="btn btn-wa" href={wa(summary())} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> {pick("Send on WhatsApp", "व्हाट्सऐप पर भेजें")}</a>
          <button type="button" className="btn btn-outline" onClick={() => {
            setStatus("idle"); setForm(initial); startedAt.current = Date.now(); clientId.current = newClientId();
          }}>
            {pick("Send another enquiry", "एक और पूछताछ भेजें")}
          </button>
        </div>
      </div>
    );
  }

  const publishedDest = destinations.items.filter((d) => d.published);
  const yatraDest = publishedDest.filter((d) => d.vertical === "yatras");
  const expDest = publishedDest.filter((d) => d.vertical === "experiences");
  const tripNames = packages.items.filter((p) => p.published).map((p) => p.title);
  const known = new Set<string>([...publishedDest.map((d) => d.name), ...tripNames, ...DELHI_TOURS.map((d) => d.name), OTHER, NOT_DECIDED]);

  return (
    <form ref={formRef} className={`enquiry-form ${compact ? "compact" : ""}`} onSubmit={onSubmit} noValidate={false}>
      {trip && <p className="form-trip"><strong>{pick("Enquiry for", "पूछताछ")}:</strong> {trip}</p>}
      <div className="form-grid">
        {fields.map((f) => {
          const id = `${kind}-${f.name}`;
          const common = {
            id,
            name: f.name,
            className: "input",
            required: f.required,
            value: form[f.name],
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(f.name, e.target.value),
          };
          let control: React.ReactNode;
          if (f.type === "checkbox") {
            return (
              <label key={f.name} className="check-field">
                <input type="checkbox" checked={form[f.name] === "Yes"} onChange={(e) => set(f.name, e.target.checked ? "Yes" : "")} />
                <span>{pick(f.en, f.hi)}</span>
              </label>
            );
          }
          if (f.type === "textarea") control = <textarea {...common} rows={compact ? 3 : 4} maxLength={2000} />;
          else if (f.type === "select") control = (
            <select {...common}>
              <option value="">{pick("Select", "चुनें")}</option>
              {f.options!.map(([v, hi]) => <option key={v} value={v}>{pick(v, hi)}</option>)}
            </select>
          );
          else if (f.type === "destination") control = (
            <>
              <select {...common}>
                <option value="">{pick("Select destination", "गंतव्य चुनें")}</option>
                {form.destination && !known.has(form.destination) && <option value={form.destination}>{form.destination}</option>}
                <option value={NOT_DECIDED}>{pick("Not Decided Yet", "अभी तय नहीं")}</option>
                {yatraDest.length > 0 && <optgroup label={pick("Yatras", "यात्राएँ")}>{yatraDest.map((d) => <option key={d.slug} value={d.name}>{pick(d.name, d.nameHi)}</option>)}</optgroup>}
                {expDest.length > 0 && <optgroup label={pick("Experiences", "एक्सपीरियंस")}>{expDest.map((d) => <option key={d.slug} value={d.name}>{pick(d.name, d.nameHi)}</option>)}</optgroup>}
                <optgroup label={pick("Delhi Tours", "दिल्ली टूर")}>{DELHI_TOURS.map((d) => <option key={d.slug} value={d.name}>{pick(d.name, d.nameHi)}</option>)}</optgroup>
                {kind !== "custom" && tripNames.length > 0 && <optgroup label={pick("Packages", "पैकेज")}>{tripNames.map((n) => <option key={n} value={n}>{n}</option>)}</optgroup>}
                <option value={OTHER}>{pick("Other", "अन्य")}</option>
              </select>
              {form.destination === OTHER && (
                <input className="input input-other" required aria-label={pick("Which destination?", "कौन-सा गंतव्य?")} placeholder={pick("Which destination?", "कौन-सा गंतव्य?")}
                  value={form.destinationOther ?? ""} onChange={(e) => set("destinationOther", e.target.value)} maxLength={200} />
              )}
            </>
          );
          else if (f.type === "from") control = (
            <>
              <select {...common}>
                <option value="">{pick("Select", "चुनें")}</option>
                {site.departureOptions.map((p) => <option key={p} value={p}>{p === OTHER ? pick("Other", "अन्य") : p}</option>)}
              </select>
              {form.from === OTHER && (
                <input className="input input-other" required aria-label={pick("Your city / town", "आपका शहर / कस्बा")} placeholder={pick("Your city / town", "आपका शहर / कस्बा")}
                  value={form.fromOther ?? ""} onChange={(e) => set("fromOther", e.target.value)} maxLength={100} />
              )}
            </>
          );
          else if (f.type === "tel") control = <input {...common} type="tel" inputMode="tel" pattern="(\+91[\s-]?)?[6-9][0-9]{4}[\s-]?[0-9]{5}" title={pick("10-digit mobile number", "10 अंकों का मोबाइल नंबर")} placeholder="98XXX XXXXX" autoComplete="tel" maxLength={16} />;
          else if (f.type === "date") control = <input {...common} type="date" min={new Date().toISOString().slice(0, 10)} />;
          else if (f.type === "number") control = <input {...common} type="number" inputMode="numeric" min={f.required ? 1 : 0} max={200} step={1} />;
          else control = (
            <input {...common} type={f.type ?? "text"} minLength={f.name === "name" ? 2 : undefined} maxLength={f.name === "email" ? 120 : 100}
              autoComplete={f.name === "name" ? "name" : f.type === "email" ? "email" : undefined} />
          );
          return (
            <label key={f.name} htmlFor={id} className={f.wide ? "span-2" : ""}>
              <span>{pick(f.en, f.hi)}{f.required ? " *" : ""}</span>
              {control}
            </label>
          );
        })}
        <label className="hp" aria-hidden="true">
          Website <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error} {pick("You can still send the same details on WhatsApp below.", "आप यही जानकारी नीचे व्हाट्सऐप पर भेज सकते हैं।")}
        </p>
      )}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? t("formSending") : t("formSubmit")}
        </button>
        <a className="btn btn-wa" href={wa(summary())} target="_blank" rel="noopener noreferrer" onClick={openWhatsApp}>
          <WhatsAppIcon size={18} /> {pick("Send on WhatsApp", "व्हाट्सऐप पर भेजें")}
        </a>
      </div>
      <p className="muted small form-privacy">
        {pick("Your details are used only to reply to this enquiry. See our ", "आपकी जानकारी केवल इस पूछताछ का जवाब देने के लिए उपयोग होती है। देखें हमारी ")}
        <a href="/privacy-policy">{t("privacy")}</a>.
      </p>
    </form>
  );
}

