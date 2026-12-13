"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { translate, type DictKey, type Lang } from "@/lib/i18n";
import type { TourPackage } from "@/lib/types";

/* ---------------- Language ---------------- */

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
  /** pick the Hindi variant when available */
  pick: (en: string, hi?: string) => string;
}

const LanguageContext = createContext<LangCtx | null>(null);

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <Providers>");
  return ctx;
}

/* ---------------- Packages store ----------------
 * Front-end only: the admin panel saves packages to the browser's
 * localStorage. Swap these functions for API calls (WordPress REST,
 * headless CMS, database) when a backend is connected.
 */

const STORAGE_KEY = "dy_packages_v1";

interface PackagesCtx {
  packages: TourPackage[];
  ready: boolean;
  getBySlug: (slug: string) => TourPackage | undefined;
  save: (pkg: TourPackage, originalSlug?: string) => void;
  remove: (slug: string) => void;
  replaceAll: (pkgs: TourPackage[]) => void;
  reset: () => void;
}

const PackagesContext = createContext<PackagesCtx | null>(null);

export function usePackages() {
  const ctx = useContext(PackagesContext);
  if (!ctx) throw new Error("usePackages must be used inside <Providers>");
  return ctx;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [packages, setPackages] = useState<TourPackage[]>(DEFAULT_PACKAGES);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("dy_lang");
    if (savedLang === "hi" || savedLang === "en") setLangState(savedLang);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setPackages(parsed);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("dy_lang", l);
  }, []);

  const persist = useCallback((next: TourPackage[]) => {
    setPackages(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const langValue = useMemo<LangCtx>(
    () => ({
      lang,
      setLang,
      t: (k) => translate(k, lang),
      pick: (en, hi) => (lang === "hi" && hi ? hi : en),
    }),
    [lang, setLang]
  );

  const pkgValue = useMemo<PackagesCtx>(
    () => ({
      packages,
      ready,
      getBySlug: (slug) => packages.find((p) => p.slug === slug),
      save: (pkg, originalSlug) => {
        const key = originalSlug ?? pkg.slug;
        const exists = packages.some((p) => p.slug === key);
        persist(exists ? packages.map((p) => (p.slug === key ? pkg : p)) : [pkg, ...packages]);
      },
      remove: (slug) => persist(packages.filter((p) => p.slug !== slug)),
      replaceAll: (pkgs) => persist(pkgs),
      reset: () => {
        localStorage.removeItem(STORAGE_KEY);
        setPackages(DEFAULT_PACKAGES);
      },
    }),
    [packages, ready, persist]
  );

  return (
    <LanguageContext.Provider value={langValue}>
      <PackagesContext.Provider value={pkgValue}>{children}</PackagesContext.Provider>
    </LanguageContext.Provider>
  );
}

/** Inline translated text, usable inside server components. */
export function T({ k }: { k: DictKey }) {
  const { t } = useLang();
  return <>{t(k)}</>;
}

/** Inline bilingual text, usable inside server components. */
export function L({ en, hi }: { en: string; hi?: string }) {
  const { pick } = useLang();
  return <>{pick(en, hi)}</>;
}
