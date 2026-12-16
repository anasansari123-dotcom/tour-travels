import type { TourPackage } from "./types";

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

/** Solo label only when the departure is genuinely open to individuals. */
export function isSoloOpen(p: TourPackage) {
  return p.soloOpen && p.status !== "fully-booked" && p.status !== "completed";
}

/** Sort: trips with confirmed dates first (soonest first), then the rest. */
export function sortTrips(list: TourPackage[]) {
  const today = todayIso();
  return [...list].sort((a, b) => {
    const da = nextDeparture(a, today);
    const db = nextDeparture(b, today);
    if (da && db) return da.localeCompare(db);
    if (da) return -1;
    if (db) return 1;
    return 0;
  });
}

export function tripWaMessage(p: TourPackage, date?: string) {
  return `Hello ROAMRAHI, I am interested in your "${p.title}" trip (${p.days}D/${p.nights}N${date ? `, departure ${date}` : ""}). Please share the available dates, itinerary, package price and booking details.`;
}
