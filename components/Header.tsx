"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang, useStore } from "./Providers";
import WaLink from "./Wa";
import { MenuIcon, XIcon, PhoneIcon, PinIcon } from "./Icons";
import { site, WA_MESSAGES } from "@/lib/site";
import type { DictKey } from "@/lib/i18n";

const PICKUP_HI: Record<string, string> = { Delhi: "दिल्ली", Baghpat: "बागपत", Baraut: "बड़ौत", Meerut: "मेरठ" };

/** Main navigation, in the order given in the brief (P0-A). */
export const NAV: { href: string; k: DictKey }[] = [
  { href: "/", k: "home" },
  { href: "/yatras", k: "yatras" },
  { href: "/experiences", k: "experiences" },
  { href: "/travel-circle", k: "travelCircle" },
  { href: "/upcoming-trips", k: "upcomingTrips" },
  { href: "/activities", k: "activities" },
  { href: "/customise-your-trip", k: "customise" },
  { href: "/travel-journal", k: "journal" },
  { href: "/about", k: "about" },
  { href: "/contact", k: "contact" },
];

export default function Header() {
  const { t, lang, setLang, pick } = useLang();
  const { settings } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // Hide only the top bar when scrolling down (logo + menu row stays); show it again when scrolling up, show it again when scrolling up.
  const topRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [topH, setTopH] = useState(0);

  useEffect(() => {
    const el = topRef.current;
    if (!el) return;
    const measure = () => setTopH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < 80) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        if (Math.abs(delta) > 6) lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const collapsed = hidden && !open;
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const tel = `tel:${settings.phone.replace(/\s/g, "")}`;
  const langToggle = (extra = "") => (
    <div className={`lang-toggle ${extra}`} role="group" aria-label="Language / भाषा">
      <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" className={lang === "hi" ? "on" : ""} aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>हिं</button>
    </div>
  );
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // The admin dashboard has its own menu.
  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={`header ${collapsed ? "header-hidden" : ""}`}
      style={{ "--top-h": `${topH}px` } as React.CSSProperties}
    >
      <div className="header-top" ref={topRef}>
      <div className="topbar">
        <div className="container topbar-inner">
          <p className="topbar-dep">
            <PinIcon size={14} />
            <span className="topbar-dep-label">{pick("Departures from", "रवानगी:")}</span>
            <span className="topbar-dep-list">
              {site.pickupPoints.map((p, i) => (
                <span key={p}>{i > 0 && <span className="sep" aria-hidden="true">|</span>}{pick(p, PICKUP_HI[p])}</span>
              ))}
            </span>
          </p>
          <a href={tel} className="topbar-phone"><PhoneIcon size={14} /> {settings.phone}</a>
          {langToggle("lang-topbar")}
        </div>
      </div>
      </div>
      <div className="container nav">
        <Link href="/" className="logo" aria-label={site.fullName}>
          <Image src={site.logo.src} alt={site.fullName} width={site.logo.width} height={site.logo.height} preload sizes="120px" className="logo-img" />
        </Link>

        <nav id="main-nav" className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          <div className="container nav-links-inner">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`${isActive(n.href) ? "active" : ""} ${n.href === "/travel-circle" ? "nav-circle" : ""}`}>
                {t(n.k)}
              </Link>
            ))}
            <div className="nav-mobile-cta">
              <a href={tel} className="btn btn-primary"><PhoneIcon size={18} /> {pick("Call Now", "कॉल करें")}</a>
              <WaLink message={WA_MESSAGES.general} className="btn btn-wa">WhatsApp</WaLink>
              <p className="nav-mobile-addr"><PinIcon size={15} /> {settings.address}</p>
            </div>
          </div>
        </nav>

        <div className="nav-actions">
          {langToggle("lang-desktop")}
          <WaLink message={WA_MESSAGES.general} className="btn btn-wa btn-sm hide-sm">WhatsApp</WaLink>
          <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
