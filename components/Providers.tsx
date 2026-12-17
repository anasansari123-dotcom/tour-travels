"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_PACKAGES } from "@/lib/packages";
import { DEFAULT_DESTINATIONS } from "@/lib/destinations";
import { DEFAULT_SETTINGS, waLinkFor } from "@/lib/site";
import { translate, type DictKey, type Lang } from "@/lib/i18n";
import type { Destination, Review, Settings, TourPackage } from "@/lib/types";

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

/* ---------------- Content store ----------------
 * Front-end only: the admin panel saves to the browser's localStorage.
 * Swap `persist` for API calls (headless CMS, database) when a backend is
 * connected, so changes are visible to every visitor.
 */

const KEYS = {
  packages: "rr_packages_v1",
  destinations: "rr_destinations_v1",
  reviews: "rr_reviews_v1",
  settings: "rr_settings_v1",
  lang: "rr_lang",
} as const;

interface Collection<T> {
  items: T[];
  get: (slug: string) => T | undefined;
  save: (item: T, originalKey?: string) => void;
  remove: (key: string) => void;
  replaceAll: (items: T[]) => void;
  reset: () => void;
}

interface StoreCtx {
  ready: boolean;
  packages: Collection<TourPackage>;
  destinations: Collection<Destination>;
  reviews: Collection<Review>;
  settings: Settings;
  saveSettings: (s: Settings) => void;
  resetSettings: () => void;
  /** WhatsApp link with the owner's current number. */
  wa: (message: string) => string;
}

const StoreContext = createContext<StoreCtx | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <Providers>");
  return ctx;
}

function load<T>(key: string, fallback: T, valid: (v: unknown) => boolean): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return valid(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

function useCollection<T>(storageKey: string, defaults: T[], keyOf: (x: T) => string, valid: (x: unknown) => boolean) {
  const [items, setItems] = useState<T[]>(defaults);

  useEffect(() => {
    setItems(load(storageKey, defaults, (v) => Array.isArray(v) && v.every(valid)));
    // defaults/valid are module constants
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const persist = useCallback(
    (next: T[]) => {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setItems(next);
    },
    [storageKey]
  );

  return useMemo<Collection<T>>(
    () => ({
      items,
      get: (k) => items.find((x) => keyOf(x) === k),
      save: (item, originalKey) => {
        const k = originalKey ?? keyOf(item);
        const exists = items.some((x) => keyOf(x) === k);
        persist(exists ? items.map((x) => (keyOf(x) === k ? item : x)) : [item, ...items]);
      },
      remove: (k) => persist(items.filter((x) => keyOf(x) !== k)),
      replaceAll: (next) => persist(next),
      reset: () => {
        localStorage.removeItem(storageKey);
        setItems(defaults);
      },
    }),
    [items, persist, storageKey, defaults, keyOf]
  );
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null;
const validPackage = (x: unknown) => isObj(x) && typeof x.slug === "string" && typeof x.category === "string" && Array.isArray(x.departures);
const validDestination = (x: unknown) => isObj(x) && typeof x.slug === "string" && typeof x.vertical === "string" && Array.isArray(x.attractions);
const validReview = (x: unknown) => isObj(x) && typeof x.id === "string" && typeof x.text === "string";
const bySlug = (x: { slug: string }) => x.slug;
const byId = (x: { id: string }) => x.id;
const NO_REVIEWS: Review[] = [];

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  const packages = useCollection<TourPackage>(KEYS.packages, DEFAULT_PACKAGES, bySlug, validPackage);
  const destinations = useCollection<Destination>(KEYS.destinations, DEFAULT_DESTINATIONS, bySlug, validDestination);
  const reviews = useCollection<Review>(KEYS.reviews, NO_REVIEWS, byId, validReview);

  useEffect(() => {
    const savedLang = localStorage.getItem(KEYS.lang);
    if (savedLang === "hi" || savedLang === "en") setLangState(savedLang);
    const saved = load<Partial<Settings>>(KEYS.settings, {}, isObj);
    // Drop placeholder contact details saved before the real ones were added.
    if (saved.whatsapp === "919999999999") delete saved.whatsapp;
    if (saved.phone === "+91 99999 99999") delete saved.phone;
    if (saved.address === "Dhikoli, Baghpat, Uttar Pradesh") delete saved.address;
    if (saved.email === "info@example.com") delete saved.email;
    setSettings({ ...DEFAULT_SETTINGS, ...saved });
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(KEYS.lang, l);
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

  const storeValue = useMemo<StoreCtx>(
    () => ({
      ready,
      packages,
      destinations,
      reviews,
      settings,
      saveSettings: (s) => {
        localStorage.setItem(KEYS.settings, JSON.stringify(s));
        setSettings(s);
      },
      resetSettings: () => {
        localStorage.removeItem(KEYS.settings);
        setSettings(DEFAULT_SETTINGS);
      },
      wa: (message) => waLinkFor(settings.whatsapp, message),
    }),
    [ready, packages, destinations, reviews, settings]
  );

  return (
    <LanguageContext.Provider value={langValue}>
      <StoreContext.Provider value={storeValue}>{children}</StoreContext.Provider>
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
