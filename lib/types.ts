/** The two customer-facing verticals. Travel Circle trips sit inside Experiences. */
export type Vertical = "yatras" | "experiences";

/** Label shown on every trip card. */
export type TripCategory = "yatras" | "experiences" | "travel-circle";

/** Only show a status that is actually true for the departure. */
export type TripStatus = "upcoming" | "enquiry-open" | "booking-open" | "filling-fast" | "fully-booked" | "completed";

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
  /** Internal note for the owner, e.g. facts to confirm before publishing. Never shown on the site. */
  note?: string;
  /** Optional page that replaces the generic detail page (e.g. /delhi). */
  href?: string;
  published: boolean;
}

export interface TourPackage {
  slug: string;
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
