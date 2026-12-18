import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import TripBrowser from "@/components/TripBrowser";
import { PlanBand } from "@/components/Sections";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/upcoming-trips",
  title: "Upcoming Trips – Confirmed Departures, Planned Trips & Private Trips",
  description: "ROAMRAHI trips in three sections: Confirmed Departures (booking open), Planned Trips (coming soon — register your interest) and Custom & Private Trips. Departures from Delhi, Baghpat, Baraut and Meerut.",
});

export default function UpcomingTripsPage() {
  return (
    <>
      <PageHero title="Upcoming Trips – Your Next Journey Starts Here." titleHi="आगामी यात्राएँ – आपका अगला सफ़र यहीं से शुरू होता है।" crumb="Upcoming Trips" crumbHi="आगामी यात्राएँ"
        text="Confirmed departures with booking open, planned trips coming soon, and custom trips for families, friends and private groups."
        textHi="बुकिंग के लिए खुली तय यात्राएँ, जल्द आने वाली योजनाबद्ध यात्राएँ, और परिवार, दोस्तों व प्राइवेट ग्रुप के लिए कस्टम यात्राएँ।"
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
