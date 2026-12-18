"use client";

import { useLang, useStore } from "./Providers";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { site, WA_MESSAGES } from "@/lib/site";

/** "919286590380" → "+91 92865 90380" (falls back to "+" + digits). */
function formatIndian(n: string) {
  const d = n.replace(/\D/g, "");
  return /^91\d{10}$/.test(d) ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`;
}

export default function ContactCards() {
  const { t, pick } = useLang();
  const { settings, wa } = useStore();
  return (
    <div className="contact-cards">
      <a className="contact-card" href={wa(WA_MESSAGES.general)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={24} /><div><h3>WhatsApp</h3><p>{formatIndian(settings.whatsapp)}</p></div></a>
      <a className="contact-card" href={`tel:${settings.phone.replace(/\s/g, "")}`}><PhoneIcon size={24} /><div><h3>{t("callUs")}</h3><p>{settings.phone}</p></div></a>
      <a className="contact-card" href={`mailto:${settings.email}`}><MailIcon size={24} /><div><h3>{t("emailUs")}</h3><p>{settings.email}</p></div></a>
      <div className="contact-card"><PinIcon size={24} /><div><h3>{t("visitUs")}</h3><p>{settings.address}</p><p className="muted small">{pick(site.serviceArea, site.serviceAreaHi)}</p></div></div>
      <div className="contact-card"><ClockIcon size={24} /><div><h3>{t("officeHours")}</h3><p>{site.hours}</p></div></div>
      {/* Google Maps embed: add once the business location is finalised (brief Part 15). */}
    </div>
  );
}
