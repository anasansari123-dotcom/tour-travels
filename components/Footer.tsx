"use client";

import Link from "next/link";
import { useLang } from "./Providers";
import { site } from "@/lib/site";
import { REGION_LIST } from "@/lib/regions";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  const { t, pick } = useLang();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">{pick(site.name, site.nameHi)}</div>
          <p className="muted-light">{pick(site.tagline, site.taglineHi)}</p>
          <ul className="footer-contact">
            <li><PinIcon size={16} /> {site.address}</li>
            <li><PhoneIcon size={16} /> <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
            <li><MailIcon size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t("destinations")}</h3>
          <ul>
            {REGION_LIST.map((r) => (
              <li key={r.key}><Link href={r.path}>{pick(r.name, r.nameHi)} {t("tours")}</Link></li>
            ))}
            <li><Link href="/packages">{t("allPackages")}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{t("quickLinks")}</h3>
          <ul>
            <li><Link href="/about">{t("about")}</Link></li>
            <li><Link href="/blog">{t("blogs")}</Link></li>
            <li><Link href="/contact">{t("contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{t("policies")}</h3>
          <ul>
            <li><Link href="/privacy-policy">{t("privacy")}</Link></li>
            <li><Link href="/terms-and-conditions">{t("terms")}</Link></li>
            <li><Link href="/cancellation-refund-policy">{t("refund")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. {pick("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</span>
        <span className="footer-social">
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
        </span>
      </div>
    </footer>
  );
}
