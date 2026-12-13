"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "./Providers";
import { MenuIcon, XIcon, PhoneIcon } from "./Icons";
import { REGION_LIST } from "@/lib/regions";
import { site } from "@/lib/site";

export default function Header() {
  const { t, lang, setLang, pick } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{pick("Government-registered tour operator · Dehradun", "सरकार द्वारा पंजीकृत टूर ऑपरेटर · देहरादून")}</span>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="topbar-phone">
            <PhoneIcon size={14} /> {site.phone}
          </a>
        </div>
      </div>
      <div className="container nav">
        <Link href="/" className="logo" aria-label={site.name}>
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30"><path d="M2 26 L12 10 L17 17 L21 12 L30 26 Z" fill="currentColor" /><circle cx="24" cy="7" r="3" fill="var(--saffron)" /></svg>
          </span>
          <span className="logo-text">
            {pick(site.name, site.nameHi)}
            <small>Tours & Travels</small>
          </span>
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          <Link href="/" className={isActive("/") ? "active" : ""}>{t("home")}</Link>
          <Link href="/packages" className={isActive("/packages") ? "active" : ""}>{t("packages")}</Link>
          <div className="dropdown">
            <button type="button" className="dropdown-toggle">{t("destinations")} ▾</button>
            <div className="dropdown-menu">
              {REGION_LIST.map((r) => (
                <Link key={r.key} href={r.path} className={isActive(r.path) ? "active" : ""}>
                  {pick(r.name, r.nameHi)} {t("tours")}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/blog" className={isActive("/blog") ? "active" : ""}>{t("blogs")}</Link>
          <Link href="/about" className={isActive("/about") ? "active" : ""}>{t("about")}</Link>
          <Link href="/contact" className={isActive("/contact") ? "active" : ""}>{t("contact")}</Link>
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            <button type="button" className={lang === "hi" ? "on" : ""} onClick={() => setLang("hi")}>हिं</button>
          </div>
          <Link href="/contact" className="btn btn-primary btn-sm hide-sm">{t("enquireNow")}</Link>
          <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
