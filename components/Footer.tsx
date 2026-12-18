"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLang, useStore } from "./Providers";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  const { t, pick } = useLang();
  const { settings } = useStore();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null; // the admin dashboard has its own layout
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <div className="footer-id">
            <div className="footer-logo">
              <Image src={site.logo.src} alt={site.fullName} width={site.logo.width} height={site.logo.height} sizes="120px" />
            </div>
            <div>
              <p className="footer-brand">ROAMRAHI – Travels &amp; Experiences</p>
              <p className="footer-tagline">{pick(site.tagline, site.taglineHi)}</p>
            </div>
          </div>
          <p className="footer-reg">{pick(site.serviceArea, site.serviceAreaHi)}<br />{pick("GST Registered · Udyam Registered (MSME)", "GST पंजीकृत · उद्यम पंजीकृत (MSME)")}</p>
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
        <div className="footer-policies">
          <h3>{t("policies")}</h3>
          <ul>
            <li><Link href="/privacy-policy">{t("privacy")}</Link></li>
            <li><Link href="/terms-and-conditions">{t("terms")}</Link></li>
            <li><Link href="/cancellation-refund-policy">{t("refund")}</Link></li>
          </ul>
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
      <div className="container footer-credit">
        Designed &amp; developed by{" "}
        <a href="https://www.linkedin.com/in/anas-ansari-45147b27a" target="_blank" rel="noopener noreferrer" title="Mohd Anas on LinkedIn">Mohd Anas</a>
      </div>
    </footer>
  );
}
