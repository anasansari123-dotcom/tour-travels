import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search Destinations & Trips",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <section className="section">
      <div className="container">
        <Suspense fallback={null}><SearchResults /></Suspense>
      </div>
    </section>
  );
}
