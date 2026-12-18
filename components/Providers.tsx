"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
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
 * The site renders with the starter content, then loads the live content
 * (published trips, destinations, reviews, settings) from MongoDB via /api/content.
 * The admin panel saves through /api/admin/* so every visitor sees the change.
 */

const LANG_KEY = "rr_lang";

interface Collection<T> {
  items: T[];
  get: (slug: string) => T | undefined;
  /** Admin only: save to the database. Throws with a readable message on failure. */
  save: (item: T, originalKey?: string) => Promise<void>;
  remove: (key: string) => Promise<void>;
  replaceAll: (items: T[]) => Promise<void>;
  reset: () => Promise<void>;
  /** Replace the local copy without saving (used when loading). */
  set: (items: T[]) => void;
}

interface StoreCtx {
  /** True once live content has loaded (or failed to load). */
  ready: boolean;
  /** "db" when live content loaded from MongoDB, "defaults" when showing the starter content. */
  source: "db" | "defaults" | "loading";
  packages: Collection<TourPackage>;
  destinations: Collection<Destination>;
  reviews: Collection<Review>;
  settings: Settings;
  saveSettings: (s: Settings) => Promise<void>;
  /** Admin: load everything including drafts. */
  loadAdmin: () => Promise<void>;
  /** WhatsApp link with the owner's current number. */
  wa: (message: string) => string;
}

const StoreContext = createContext<StoreCtx | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <Providers>");
  return ctx;
}

/** Call an admin API endpoint; throws Error(message) on failure. */
export async function adminFetch<T = unknown>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const res = await fetch(`/api/admin/${path}`, {
    ...init,
    headers: init?.json !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

function useCollection<T>(resource: string, defaults: T[], keyOf: (x: T) => string) {
  const [items, setItems] = useState<T[]>(defaults);

  return useMemo<Collection<T>>(
    () => ({
      items,
      get: (k) => items.find((x) => keyOf(x) === k),
      set: setItems,
      save: async (item, originalKey) => {
        const res = await adminFetch<{ item: T }>(resource, { method: "PUT", json: { item, originalKey } });
        const saved = res.item;
        const k = originalKey ?? keyOf(saved);
        setItems((prev) => (prev.some((x) => keyOf(x) === k) ? prev.map((x) => (keyOf(x) === k ? saved : x)) : [saved, ...prev]));
      },
      remove: async (k) => {
        await adminFetch(`${resource}?key=${encodeURIComponent(k)}`, { method: "DELETE" });
        setItems((prev) => prev.filter((x) => keyOf(x) !== k));
      },
      replaceAll: async (next) => {
        const res = await adminFetch<{ items: T[] }>(resource, { method: "POST", json: { action: "replaceAll", items: next } });
        setItems(res.items);
      },
      reset: async () => {
        const res = await adminFetch<{ items: T[] }>(resource, { method: "POST", json: { action: "reset" } });
        setItems(res.items);
      },
    }),
    [items, resource, keyOf]
  );
}

const bySlug = (x: { slug: string }) => x.slug;
const byId = (x: { id: string }) => x.id;
const NO_REVIEWS: Review[] = [];
const PUBLISHED_PACKAGES = DEFAULT_PACKAGES.filter((p) => p.published);
const PUBLISHED_DESTINATIONS = DEFAULT_DESTINATIONS.filter((d) => d.published);

interface ContentPayload { packages: TourPackage[]; destinations: Destination[]; reviews: Review[]; settings: Settings; version?: number }

/** How often an open page checks for admin changes (only while the tab is visible). */
const LIVE_POLL_MS = 10_000;

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [source, setSource] = useState<StoreCtx["source"]>("loading");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const versionRef = useRef<number | null>(null);
  const adminMode = useRef(false);

  const packages = useCollection<TourPackage>("packages", PUBLISHED_PACKAGES, bySlug);
  const destinations = useCollection<Destination>("destinations", PUBLISHED_DESTINATIONS, bySlug);
  const reviews = useCollection<Review>("reviews", NO_REVIEWS, byId);
  const { set: setPackages } = packages;
  const { set: setDestinations } = destinations;
  const { set: setReviews } = reviews;

  const apply = useCallback((c: ContentPayload) => {
    setPackages(c.packages);
    setDestinations(c.destinations);
    setReviews(c.reviews);
    setSettings({ ...DEFAULT_SETTINGS, ...c.settings });
  }, [setPackages, setDestinations, setReviews]);

  useEffect(() => {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "hi" || savedLang === "en") setLangState(savedLang);
    let cancelled = false;
    fetch("/api/content")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: ContentPayload & { source: string }) => {
        if (cancelled || data.source !== "db") return setSource("defaults");
        if (adminMode.current) return; // the admin panel loaded its own copy (with drafts)
        apply(data);
        versionRef.current = data.version ?? null;
        setSource("db");
      })
      .catch(() => !cancelled && setSource("defaults"));
    return () => { cancelled = true; };
  }, [apply]);

  /* Live updates: poll the small version endpoint; when an admin save changes it, reload the
   * content in place so open pages show the change without a refresh. Paused in hidden tabs. */
  useEffect(() => {
    let busy = false;
    let stopped = false;
    async function check() {
      if (busy || stopped || adminMode.current || document.visibilityState !== "visible") return;
      busy = true;
      try {
        const r = await fetch("/api/content/version", { cache: "no-store" });
        if (!r.ok) return;
        const { version } = (await r.json()) as { version: number | null };
        if (version == null || version === versionRef.current) return;
        // Version in the URL: each change gets its own CDN cache entry, so this is never stale.
        const c = await fetch(`/api/content?v=${version}`, { cache: "no-store" });
        if (!c.ok) return;
        const data = (await c.json()) as ContentPayload & { source: string };
        if (stopped || adminMode.current || data.source !== "db") return;
        apply(data);
        versionRef.current = data.version ?? version;
        setSource("db");
      } catch {
        // offline or server busy: try again on the next tick
      } finally {
        busy = false;
      }
    }
    const timer = setInterval(check, LIVE_POLL_MS);
    const onVisible = () => { if (document.visibilityState === "visible") check(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
      window.removeEventListener("online", onVisible);
    };
  }, [apply]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(LANG_KEY, l);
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
      ready: source !== "loading",
      source,
      packages,
      destinations,
      reviews,
      settings,
      saveSettings: async (s) => {
        const res = await adminFetch<{ settings: Settings }>("settings", { method: "PUT", json: s });
        setSettings(res.settings);
      },
      loadAdmin: async () => {
        adminMode.current = true; // stop live updates from replacing the admin's drafts with the public view
        apply(await adminFetch<ContentPayload>("content"));
        setSource("db");
      },
      wa: (message) => waLinkFor(settings.whatsapp, message),
    }),
    [source, packages, destinations, reviews, settings, apply]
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
