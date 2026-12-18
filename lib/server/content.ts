import type { Collection, Document } from "mongodb";
import { getDb } from "./db";
import { DEFAULT_PACKAGES } from "../packages";
import { DEFAULT_DESTINATIONS } from "../destinations";
import { DEFAULT_SETTINGS } from "../site";
import { normaliseStatus } from "../trips";
import type { Destination, Review, Settings, TourPackage } from "../types";

/**
 * Website content stored in MongoDB: packages, destinations, reviews, settings.
 * On first use each collection is seeded from the starter content in lib/*.ts,
 * after which the admin panel is the source of truth.
 */

export type ResourceName = "packages" | "destinations" | "reviews";
export const RESOURCES: ResourceName[] = ["packages", "destinations", "reviews"];
const KEY: Record<ResourceName, "slug" | "id"> = { packages: "slug", destinations: "slug", reviews: "id" };

export interface SiteContent {
  packages: TourPackage[];
  destinations: Destination[];
  reviews: Review[];
  settings: Settings;
  /** Content version when this snapshot was read (see getContentVersion). */
  version: number;
}

/* ---------------- sanitising ---------------- */

const str = (v: unknown, max = 5000) => (typeof v === "string" ? v.slice(0, max) : "");
const optStr = (v: unknown, max = 5000) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && Number.isFinite(Number(v)) ? Number(v) : undefined);
const strArr = (v: unknown, max = 200) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").map((x) => x.slice(0, 2000)).slice(0, max) : []);
const bool = (v: unknown) => v === true;
const days = (v: unknown) =>
  Array.isArray(v)
    ? v.filter((d) => d && typeof d === "object").slice(0, 60).map((d) => ({ title: str((d as Record<string, unknown>).title, 300), desc: str((d as Record<string, unknown>).desc, 3000) }))
    : [];
/** Images: an https URL, a site path or an uploaded data: URL (kept under ~2.5 MB). */
const image = (v: unknown) => {
  const s = str(v, 2_600_000);
  return /^(https:\/\/|\/(?!\/)|data:image\/(jpeg|png|webp);base64,)/.test(s) ? s : "";
};
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Old website links kept for forwarding (valid slugs only, never the current one). */
const oldLinks = (v: unknown, current: string) => {
  const list = [...new Set(strArr(v, 20).filter((s) => SLUG.test(s) && s !== current))];
  return list.length ? list : undefined;
};

export function sanitizePackage(x: Record<string, unknown>): TourPackage {
  const slug = str(x.slug, 120);
  if (!SLUG.test(slug)) throw new Error("Invalid slug");
  const title = str(x.title, 200).trim();
  if (!title) throw new Error("Title is required");
  // Built-in categories or one added in /admin → Categories (any valid slug).
  const rawCat = str(x.category, 60);
  const category = SLUG.test(rawCat) ? rawCat : "experiences";
  const tripType = x.tripType === "private" || x.tripType === "family" ? x.tripType : "group";
  return {
    slug, previousSlugs: oldLinks(x.previousSlugs, slug), title, titleHi: optStr(x.titleHi, 200), category,
    destination: optStr(x.destination, 120), location: str(x.location, 300),
    days: Math.max(1, Math.round(num(x.days) ?? 1)), nights: Math.max(0, Math.round(num(x.nights) ?? 0)),
    price: num(x.price) && num(x.price)! > 0 ? num(x.price) : undefined,
    startingPrice: num(x.startingPrice) && num(x.startingPrice)! > 0 ? num(x.startingPrice) : undefined,
    image: image(x.image), summary: str(x.summary, 3000), summaryHi: optStr(x.summaryHi, 3000),
    highlights: strArr(x.highlights), itinerary: days(x.itinerary),
    inclusions: strArr(x.inclusions), exclusions: strArr(x.exclusions),
    stay: optStr(x.stay, 1000), transport: optStr(x.transport, 1000), meals: optStr(x.meals, 1000),
    cancellation: optStr(x.cancellation, 2000), notes: optStr(x.notes, 3000),
    departures: [...new Set(strArr(x.departures).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort(),
    pickup: strArr(x.pickup, 20), seats: num(x.seats), status: normaliseStatus(str(x.status, 30)),
    tripType, soloOpen: bool(x.soloOpen), labels: strArr(x.labels, 20), capacity: num(x.capacity),
    coordinator: optStr(x.coordinator, 500), roomSharing: optStr(x.roomSharing, 2000),
    participation: optStr(x.participation, 2000), safety: optStr(x.safety, 2000),
    featured: bool(x.featured), published: bool(x.published),
  };
}

export function sanitizeDestination(x: Record<string, unknown>): Destination {
  const slug = str(x.slug, 120);
  if (!SLUG.test(slug)) throw new Error("Invalid slug");
  const name = str(x.name, 200).trim();
  if (!name) throw new Error("Name is required");
  const faqs = Array.isArray(x.faqs)
    ? x.faqs.filter((f) => f && typeof f === "object").slice(0, 40).map((f) => ({ q: str((f as Record<string, unknown>).q, 500), a: str((f as Record<string, unknown>).a, 3000) }))
    : [];
  return {
    slug, previousSlugs: oldLinks(x.previousSlugs, slug), name, nameHi: optStr(x.nameHi, 200), vertical: x.vertical === "experiences" ? "experiences" : "yatras",
    group: str(x.group, 120) || "Other", groupHi: optStr(x.groupHi, 120),
    oneLine: str(x.oneLine, 500), oneLineHi: optStr(x.oneLineHi, 500),
    about: str(x.about, 5000), aboutHi: optStr(x.aboutHi, 5000),
    attractions: strArr(x.attractions), bestTime: str(x.bestTime, 300), duration: str(x.duration, 300),
    itinerary: days(x.itinerary), travelInfo: strArr(x.travelInfo), faqs, image: image(x.image),
    startingPrice: num(x.startingPrice) && num(x.startingPrice)! > 0 ? num(x.startingPrice) : undefined,
    note: optStr(x.note, 1000), href: optStr(x.href, 200), published: bool(x.published),
  };
}

export function sanitizeReview(x: Record<string, unknown>): Review {
  const id = str(x.id, 60);
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error("Invalid id");
  const name = str(x.name, 120).trim();
  const text = str(x.text, 3000).trim();
  if (!name || !text) throw new Error("Name and review text are required");
  const photo = image(x.photo);
  return { id, name, trip: str(x.trip, 200), text, date: str(x.date, 10), ...(photo ? { photo } : {}) };
}

export function sanitizeSettings(x: Record<string, unknown>): Settings {
  const url = (v: unknown) => {
    const s = str(v, 300).trim();
    return /^https:\/\/[^\s]+$/.test(s) ? s : "";
  };
  const whatsapp = str(x.whatsapp, 20).replace(/\D/g, "");
  if (whatsapp.length < 10) throw new Error("WhatsApp number needs the country code, e.g. 9198XXXXXXXX");
  return {
    whatsapp,
    phone: str(x.phone, 40).trim() || DEFAULT_SETTINGS.phone,
    email: str(x.email, 120).trim() || DEFAULT_SETTINGS.email,
    address: str(x.address, 200).trim() || DEFAULT_SETTINGS.address,
    instagram: url(x.instagram),
    facebook: url(x.facebook),
    youtube: url(x.youtube),
    tripsTitle: str(x.tripsTitle, 200).trim() || DEFAULT_SETTINGS.tripsTitle,
    tripsTitleHi: str(x.tripsTitleHi, 200).trim() || DEFAULT_SETTINGS.tripsTitleHi,
    tripsText: str(x.tripsText, 600).trim() || DEFAULT_SETTINGS.tripsText,
    tripsTextHi: str(x.tripsTextHi, 600).trim() || DEFAULT_SETTINGS.tripsTextHi,
    categories: (Array.isArray(x.categories) ? x.categories : [])
      .filter((c): c is Record<string, unknown> => !!c && typeof c === "object")
      .map((c) => ({ slug: str(c.slug, 60), name: str(c.name, 60).trim(), nameHi: optStr(c.nameHi, 60), color: /^#[0-9a-f]{6}$/i.test(str(c.color, 7)) ? str(c.color, 7) : "#334155" }))
      .filter((c, i, arr) => SLUG.test(c.slug) && !["yatras", "experiences", "travel-circle"].includes(c.slug) && c.name && arr.findIndex((y) => y.slug === c.slug) === i)
      .slice(0, 30),
    delhiPrices: Object.fromEntries(
      Object.entries(x.delhiPrices && typeof x.delhiPrices === "object" ? (x.delhiPrices as Record<string, unknown>) : {})
        .map(([k, v]) => [k, num(v)] as const)
        .filter((e): e is readonly [string, number] => SLUG.test(e[0]) && e[0].length <= 120 && e[1] !== undefined && e[1] > 0)
        .slice(0, 50)
        .map(([k, v]) => [k, Math.round(v)])
    ),
  };
}

export const SANITIZE: Record<ResourceName, (x: Record<string, unknown>) => TourPackage | Destination | Review> = {
  packages: sanitizePackage,
  destinations: sanitizeDestination,
  reviews: sanitizeReview,
};

/* ---------------- storage ---------------- */

/**
 * Content version: a timestamp bumped on every admin save. Visitors' browsers poll it
 * (/api/content/version) and reload the content only when it changes, so edits appear
 * on open pages without a refresh.
 */
const VERSION_ID = "content-version";

async function bumpVersion() {
  const db = await getDb();
  await db.collection<{ _id: string; v: number }>("meta").updateOne({ _id: VERSION_ID }, { $set: { v: Date.now() } }, { upsert: true });
}

export async function getContentVersion(): Promise<number> {
  const db = await getDb();
  const doc = await db.collection<{ _id: string; v: number }>("meta").findOne({ _id: VERSION_ID });
  return doc?.v ?? 0;
}

const DEFAULTS: Record<ResourceName, Document[]> = {
  packages: DEFAULT_PACKAGES as unknown as Document[],
  destinations: DEFAULT_DESTINATIONS as unknown as Document[],
  reviews: [],
};

async function coll(name: ResourceName): Promise<Collection> {
  const db = await getDb();
  return db.collection(name);
}

/** Seed a collection with the starter content once (and never again, even if the owner empties it). */
async function ensureSeeded(name: ResourceName) {
  const db = await getDb();
  const meta = db.collection<{ _id: string; at: Date }>("meta");
  const flag = `seeded:${name}`;
  if (await meta.findOne({ _id: flag })) return;
  const c = db.collection(name);
  await c.createIndex({ [KEY[name]]: 1 }, { unique: true });
  if ((await c.countDocuments()) === 0 && DEFAULTS[name].length) {
    await c.insertMany(DEFAULTS[name].map((d, i) => ({ ...d, _order: i })));
  }
  await meta.updateOne({ _id: flag }, { $setOnInsert: { at: new Date() } }, { upsert: true });
}

async function list<T>(name: ResourceName): Promise<T[]> {
  await ensureSeeded(name);
  const c = await coll(name);
  const docs = await c.find({}, { projection: { _id: 0, _order: 0, updatedAt: 0 } }).sort({ _order: 1 }).toArray();
  return docs as unknown as T[];
}

export async function getSettings(): Promise<Settings> {
  const db = await getDb();
  const doc = await db.collection<{ _id: string } & Partial<Settings>>("settings").findOne({ _id: "site" }, { projection: { _id: 0 } });
  return { ...DEFAULT_SETTINGS, ...(doc ?? {}) };
}

export async function saveSettings(s: Settings) {
  const db = await getDb();
  await db.collection<{ _id: string }>("settings").updateOne({ _id: "site" }, { $set: { ...s, updatedAt: new Date() } }, { upsert: true });
  await bumpVersion();
}

export async function getAllContent(): Promise<SiteContent> {
  // Read the version first: if a save lands mid-read, the client simply fetches again on the next poll.
  const version = await getContentVersion();
  const [packages, destinations, reviews, settings] = await Promise.all([
    list<TourPackage>("packages"),
    list<Destination>("destinations"),
    list<Review>("reviews"),
    getSettings(),
  ]);
  return { packages: packages.map((p) => ({ ...p, status: normaliseStatus(p.status) })), destinations, reviews, settings, version };
}

/** What visitors may see: published items only, internal notes removed. */
export function publicView(c: SiteContent): SiteContent {
  return {
    packages: c.packages.filter((p) => p.published),
    destinations: c.destinations.filter((d) => d.published).map(({ note: _note, ...d }) => d),
    reviews: c.reviews,
    settings: c.settings,
    version: c.version,
  };
}

/** Insert or update one item. `originalKey` lets the admin rename a slug. */
export async function upsertItem(name: ResourceName, item: TourPackage | Destination | Review, originalKey?: string) {
  await ensureSeeded(name);
  const c = await coll(name);
  const k = KEY[name];
  const key = (item as unknown as Record<string, string>)[k];
  const oldKey = originalKey || key;
  if (oldKey !== key && (await c.findOne({ [k]: key }))) throw new Error(`"${key}" is already used`);
  const existing = await c.findOne({ [k]: oldKey }, { projection: { _order: 1 } });
  const order = existing?._order ?? -Date.now(); // new items appear first
  await c.replaceOne({ [k]: oldKey }, { ...item, _order: order, updatedAt: new Date() }, { upsert: true });
  await bumpVersion();
}

export async function removeItem(name: ResourceName, key: string) {
  const c = await coll(name);
  await c.deleteOne({ [KEY[name]]: key });
  await bumpVersion();
}

export async function replaceAll(name: ResourceName, items: (TourPackage | Destination | Review)[]) {
  await ensureSeeded(name);
  const c = await coll(name);
  await c.deleteMany({});
  if (items.length) await c.insertMany(items.map((d, i) => ({ ...d, _order: i, updatedAt: new Date() })));
  await bumpVersion();
}

export async function resetToDefaults(name: ResourceName) {
  await replaceAll(name, DEFAULTS[name] as unknown as (TourPackage | Destination | Review)[]);
}
