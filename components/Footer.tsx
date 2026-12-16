"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang, useStore } from "./Providers";
import { site, VERTICALS } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  const { t, pick } = useLang();
  const { settings } = useStore();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">
            <Image src={site.logo.src} alt={site.fullName} width={site.logo.width} height={site.logo.height} sizes="180px" />
          </div>
          <p className="footer-brand">ROAMRAHI – Travels &amp; Experiences</p>
          <p className="footer-tagline">{pick(site.tagline, site.taglineHi)}</p>
          <ul className="footer-contact">
            <li><PinIcon size={16} /> {settings.address}</li>
            <li><PhoneIcon size={16} /> <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a></li>
            <li><MailIcon size={16} /> <a href={`mailto:${settings.email}`}>{settings.email}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t("quickLinks")}</h3>
          <ul>
            <li><Link href="/yatras">{t("yatras")}</Link></li>
            <li><Link href="/experiences">{t("experiences")}</Link></li>
            <li><Link href="/travel-circle">{t("travelCircle")}</Link></li>
            <li><Link href="/upcoming-trips">{t("upcomingTrips")}</Link></li>
            <li><Link href="/about">{t("about")}</Link></li>
            <li><Link href="/contact">{t("contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{pick("Explore", "देखें")}</h3>
          <ul>
            <li><Link href="/activities">{t("activities")}</Link></li>
            <li><Link href="/delhi">{t("delhi")}</Link></li>
            <li><Link href="/customise-your-trip">{t("customise")}</Link></li>
            <li><Link href="/travel-journal">{t("journal")}</Link></li>
            <li><Link href="/faq">{t("faq")}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{t("policies")}</h3>
          <ul>
            <li><Link href="/privacy-policy">{t("privacy")}</Link></li>
            <li><Link href="/terms-and-conditions">{t("terms")}</Link></li>
            <li><Link href="/cancellation-refund-policy">{t("refund")}</Link></li>
          </ul>
          <div className="footer-verticals">
            <span>{VERTICALS.yatras.name} · {VERTICALS.yatras.tagline}</span>
            <span>{VERTICALS.experiences.name} · {VERTICALS.experiences.tagline}</span>
            <span>{VERTICALS.circle.name} · {VERTICALS.circle.tagline}</span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.fullName}. {pick("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</span>
        <span className="footer-social">
          {settings.instagram && <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon size={18} /> Instagram</a>}
          {settings.facebook && <a href={settings.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon size={18} /> Facebook</a>}
          {settings.youtube && <a href={settings.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
        </span>
      </div>
    </footer>
  );
}
