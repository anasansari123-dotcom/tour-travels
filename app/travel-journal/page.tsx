import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import JournalBrowser from "@/components/JournalBrowser";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/travel-journal",
  title: "Travel Journal – Guides, Tips & Seasonal Ideas",
  description: "Religious travel guides, Uttarakhand, Himachal, Rajasthan and Delhi guides, weekend ideas, solo and group travel tips, safety and packing guides.",
});

export default function JournalPage() {
  return (
    <>
      <PageHero title="Travel Journal" titleHi="ट्रैवल जर्नल"
        text="Travel guides, destination articles, travel tips and seasonal recommendations." textHi="यात्रा गाइड, गंतव्य लेख, यात्रा सुझाव और मौसमी सिफ़ारिशें।"
        image={img(IMAGES.journalMap, 1920)} />
      <section className="section">
        <div className="container"><Suspense fallback={null}><JournalBrowser /></Suspense></div>
      </section>
    </>
  );
}
