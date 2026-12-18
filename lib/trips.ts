import type { TourPackage, TripStatus } from "./types";

export function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Confirmed departures from today onwards, sorted. */
export function futureDepartures(p: TourPackage, today = todayIso()) {
  return [...p.departures].filter((d) => d >= today).sort();
}

export function nextDeparture(p: TourPackage, today = todayIso()) {
  return futureDepartures(p, today)[0];
}

/** Trips customers may see. */
export function visibleTrips(list: TourPackage[]) {
  return list.filter((p) => p.published && p.status !== "completed");
}

/** Map statuses saved by older versions of the site onto the current three-way model. */
export function normaliseStatus(s: string | undefined): TripStatus {
  if (s === "booking-open" || s === "planned" || s === "custom" || s === "fully-booked" || s === "completed") return s;
  if (s === "filling-fast") return "booking-open";
  return "planned"; // "upcoming", "enquiry-open" and anything unknown
}

/** What the owner still has to fill in before a trip can show as "Booking Open". */
export function missingForBooking(p: TourPackage, today = todayIso()) {
  const missing: string[] = [];
  if (!futureDepartures(p, today).length) missing.push("a future departure date");
  if (!p.price) missing.push("the price");
  if (!p.transport?.trim()) missing.push("transport details");
  if (!p.stay?.trim()) missing.push("accommodation details");
  return missing;
}

/**
 * Confirmed Departure: the owner marked it Booking Open (or Fully Booked) AND dates, price,
 * transport and accommodation are all filled in. Anything less is shown as a planned trip,
 * so an unconfirmed trip can never be labelled "Booking Open" (brief P0-B, test 13).
 */
export function isConfirmed(p: TourPackage, today = todayIso()) {
  return (p.status === "booking-open" || p.status === "fully-booked") && missingForBooking(p, today).length === 0;
}

export type TripSection = "confirmed" | "planned" | "custom";

export function tripSection(p: TourPackage, today = todayIso()): TripSection {
  if (isConfirmed(p, today)) return "confirmed";
  if (p.status === "custom") return "custom";
  return "planned";
}

/** Status actually shown on the site, after the confirmation check. */
export function displayStatus(p: TourPackage, today = todayIso()): TripStatus {
  const section = tripSection(p, today);
  if (section === "confirmed") return p.status;
  return section;
}

/** Solo label only on a confirmed departure that is genuinely open to individuals. */
export function isSoloOpen(p: TourPackage) {
  return p.soloOpen && isConfirmed(p) && p.status !== "fully-booked";
}

/** Sort: confirmed departures first (soonest first), then planned, then custom trips. */
export function sortTrips(list: TourPackage[]) {
  const today = todayIso();
  const rank = { confirmed: 0, planned: 1, custom: 2 } as const;
  return [...list].sort((a, b) => {
    const ra = rank[tripSection(a, today)];
    const rb = rank[tripSection(b, today)];
    if (ra !== rb) return ra - rb;
    const da = nextDeparture(a, today);
    const db = nextDeparture(b, today);
    if (da && db) return da.localeCompare(db);
    return 0;
  });
}

/** WhatsApp message for a package (brief P0-C): names the package. */
export function tripWaMessage(p: TourPackage, date?: string) {
  return packageWaMessage(`${p.title}${date && isConfirmed(p) ? ` (departure ${date})` : ""}`);
}

export function packageWaMessage(name: string) {
  return `Hello ROAMRAHI, I am interested in ${name}. Please share the available dates, itinerary, package price, inclusions and booking details.`;
}

/** "Register Your Interest" message for a planned trip. */
export function interestWaMessage(p: TourPackage) {
  return `Hello ROAMRAHI, I would like to register my interest in ${p.title}. Please let me know when the dates, itinerary, package price and inclusions are announced.`;
}
