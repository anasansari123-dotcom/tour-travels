import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata: Metadata = pageMeta({
  path: "/search",
  title: "Search Destinations & Trips",
  description: "Search ROAMRAHI destinations, yatras and trips.",
  noindex: true,
});

export default function SearchPage() {
  return (
    <section className="section">
      <div className="container">
        <Suspense fallback={null}><SearchResults /></Suspense>
      </div>
    </section>
  );
}
