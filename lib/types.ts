/** The two customer-facing verticals. Travel Circle trips sit inside Experiences. */
export type Vertical = "yatras" | "experiences";

/** Label shown on every trip card. */
/** "yatras" | "experiences" | "travel-circle", or a category the owner added in /admin → Categories. */
export type TripCategory = string;

/** A trip category added by the owner. */
export interface CategoryDef {
  slug: string;
  name: string;
  nameHi?: string;
  /** Badge colour, e.g. "#7c3aed". */
  color: string;
}

/**
 * Booking status (brief P0-B):
 * - booking-open: Confirmed Departure. Shown as "Booking Open" ONLY when future dates, price,
 *   transport and accommodation are all filled in (see isConfirmed in lib/trips.ts).
 * - planned: Planned Trip, "Coming Soon". Dates and prices will be announced soon.
 * - custom: Custom & Private Trip, planned on request for families, friends and private groups.
 * - fully-booked / completed: for confirmed departures that have filled up or finished.
 */
export type TripStatus = "booking-open" | "planned" | "custom" | "fully-booked" | "completed";

export type TripType = "group" | "private" | "family";

export interface ItineraryDay {
  title: string;
  desc: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Destination {
  slug: string;
  /** Earlier website links of this destination; they forward to the current one. */
  previousSlugs?: string[];
  name: string;
  nameHi?: string;
  vertical: Vertical;
  /** Region heading the destination is listed under, e.g. "Rajasthan". */
  group: string;
  groupHi?: string;
  oneLine: string;
  oneLineHi?: string;
  about: string;
  aboutHi?: string;
  attractions: string[];
  bestTime: string;
  duration: string;
  itinerary: ItineraryDay[];
  travelInfo: string[];
  faqs: Faq[];
  image: string;
  /** Approximate "Starting from" price per person in ₹, shown on the destination card. */
  startingPrice?: number;
  /** Internal note for the owner, e.g. facts to confirm before publishing. Never shown on the site. */
  note?: string;
  /** Optional page that replaces the generic detail page (e.g. /delhi). */
  href?: string;
  published: boolean;
}

export interface TourPackage {
  slug: string;
  /** Earlier website links of this trip; they forward to the current one. */
  previousSlugs?: string[];
  title: string;
  titleHi?: string;
  category: TripCategory;
  /** Slug of the destination this trip belongs to (optional). */
  destination?: string;
  location: string;
  days: number;
  nights: number;
  /** Price per person in ₹. Leave empty until the price is confirmed. */
  price?: number;
  /** Approximate "Starting from" price in ₹ for a planned trip, shown as an estimate until the final price is confirmed. */
  startingPrice?: number;
  image: string;
  summary: string;
  summaryHi?: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  stay?: string;
  transport?: string;
  meals?: string;
  cancellation?: string;
  notes?: string;
  /** Confirmed departure dates (YYYY-MM-DD). Leave empty until confirmed. */
  departures: string[];
  pickup: string[];
  /** Seats left. Leave empty unless you are keeping it updated. */
  seats?: number;
  status: TripStatus;
  tripType: TripType;
  /** Show "Open for solo joiners" only when individuals can genuinely join. */
  soloOpen: boolean;
  /** Extra labels, e.g. "Couples Welcome", "Family Friendly". */
  labels: string[];
  capacity?: number;
  coordinator?: string;
  roomSharing?: string;
  participation?: string;
  safety?: string;
  featured: boolean;
  published: boolean;
}

export interface Review {
  id: string;
  name: string;
  trip: string;
  text: string;
  date: string;
  photo?: string;
}

export interface Settings {
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  youtube: string;
  /** Homepage "Upcoming & Planned Trips" section heading and text (English / Hindi). */
  tripsTitle: string;
  tripsTitleHi: string;
  tripsText: string;
  tripsTextHi: string;
  /** Approximate "Starting from" price per person (₹) for each Delhi tour, keyed by tour slug. Missing = "On enquiry". */
  delhiPrices: Record<string, number>;
  /** Extra trip categories added by the owner (the three built-in ones are not stored here). */
  categories: CategoryDef[];
}

export type EnquiryKind = "contact" | "custom" | "circle" | "trip";
export type EnquiryStatus = "new" | "contacted" | "booked" | "closed" | "spam";

export interface Enquiry {
  id: string;
  kind: EnquiryKind;
  /** Package / trip / activity the enquiry is about, when sent from its page. */
  trip?: string;
  page?: string;
  fields: Record<string, string>;
  status: EnquiryStatus;
  adminNote?: string;
  notified?: boolean;
  createdAt: string;
}

export type BlogCategory =
  | "Religious Travel Guides"
  | "Uttarakhand Travel Guides"
  | "Himachal Travel Guides"
  | "Rajasthan Travel Guides"
  | "Delhi Travel Guides"
  | "Weekend Travel Ideas"
  | "Budget Travel Tips"
  | "Solo Travel Guides"
  | "Group Travel Experiences"
  | "Travel Safety Tips"
  | "Packing Guides"
  | "Best Time to Visit";

export interface BlogPost {
  slug: string;
  title: string;
  titleHi: string;
  excerpt: string;
  excerptHi: string;
  image: string;
  date: string;
  readMin: number;
  category: BlogCategory;
  /** Destination slugs this post relates to. */
  related: string[];
  body: string[];
  bodyHi: string[];
}
