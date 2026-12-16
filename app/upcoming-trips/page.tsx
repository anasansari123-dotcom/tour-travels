import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import TripBrowser from "@/components/TripBrowser";
import { PlanBand } from "@/components/Sections";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Upcoming Trips – Group Departures, Yatras & Travel Circle",
  description: "Browse ROAMRAHI departures month by month. Filter by destination, budget, duration, pickup point (Baghpat, Baraut, Khekra, Delhi), trip type and solo-joiner availability.",
  alternates: { canonical: "/upcoming-trips" },
};

export default function UpcomingTripsPage() {
  return (
    <>
      <PageHero title="Upcoming Trips – Your Next Journey Starts Here." titleHi="आगामी यात्राएँ – आपका अगला सफ़र यहीं से शुरू होता है।" crumb="Upcoming Trips" crumbHi="आगामी यात्राएँ"
        text="Browse departures month-wise. Only confirmed dates, actual prices and updated seats are shown."
        textHi="महीने के अनुसार यात्राएँ देखें। केवल तय तारीख़ें, वास्तविक कीमतें और अपडेटेड सीटें दिखाई जाती हैं।"
        image={img(IMAGES.alpine, 1920)} />
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <Suspense fallback={null}><TripBrowser /></Suspense>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}><div className="container"><PlanBand /></div></section>
    </>
  );
}
