export type Region = "uttarakhand" | "himachal" | "rajasthan";

export interface ItineraryDay {
  title: string;
  desc: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  titleHi?: string;
  region: Region;
  location: string;
  days: number;
  nights: number;
  price: number;
  oldPrice?: number;
  image: string; // full URL
  summary: string;
  summaryHi?: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  bestTime: string;
  featured: boolean;
  popular: boolean;
  rating: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleHi: string;
  excerpt: string;
  excerptHi: string;
  image: string;
  date: string;
  readMin: number;
  region: Region | "general";
  body: string[];
  bodyHi: string[];
}
