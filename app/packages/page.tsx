import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import PackageBrowser from "@/components/PackageBrowser";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Tour Packages",
  description: "Browse all Uttarakhand, Himachal Pradesh and Rajasthan tour packages — Char Dham, Manali, Spiti, Jaipur and more. Filter by destination, duration and price.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHero title="All Tour Packages" titleHi="सभी टूर पैकेज"
        text="Find the perfect trip — filter by destination, duration and budget." textHi="गंतव्य, अवधि और बजट के अनुसार अपनी यात्रा चुनें।"
        image={img(IMAGES.alpine, 1920)} />
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <Suspense fallback={null}><PackageBrowser /></Suspense>
        </div>
      </section>
    </>
  );
}
