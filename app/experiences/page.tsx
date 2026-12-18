import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SmartImage from "@/components/SmartImage";
import { L } from "@/components/Providers";
import { DestinationGrid, TripGrid } from "@/components/Grids";
import { ActivitiesStrip, PlanBand, SectionHead } from "@/components/Sections";
import { CalendarCheckIcon, CompassIcon, HouseIcon, MountainIcon, TentIcon, UsersIcon } from "@/components/Icons";
import { EXPERIENCE_CATEGORIES } from "@/lib/content";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/experiences",
  title: "ROAMRAHI Experiences – Safar Zindagi Ka | Manali, Jaipur, Nainital, Rishikesh",
  description: "Holidays, weekend getaways, family trips, adventures and group departures: Rajasthan, Himachal, Uttarakhand and Delhi.",
});

const CAT_ICONS = [CompassIcon, CalendarCheckIcon, HouseIcon, TentIcon, UsersIcon, MountainIcon];
const CAT_LINKS = ["#destinations", "/upcoming-trips?duration=1-2", "/upcoming-trips?type=family", "/activities", "/upcoming-trips?type=group", "/travel-circle"];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero tone="experiences" kicker="ROAMRAHI EXPERIENCES" kickerHi="रोमराही एक्सपीरियंस" title="Safar Zindagi Ka." titleHi="सफ़र ज़िंदगी का।" crumb="Experiences" crumbHi="एक्सपीरियंस"
        text="Discover beautiful destinations, explore different cultures, enjoy mountain adventures and create unforgettable memories. ROAMRAHI EXPERIENCES brings together holidays, group trips, weekend escapes and customised travel plans."
        textHi="सुंदर जगहें देखिए, अलग-अलग संस्कृतियों को जानिए, पहाड़ों के रोमांच का आनंद लीजिए और यादगार पल बनाइए। रोमराही एक्सपीरियंस में छुट्टियाँ, ग्रुप ट्रिप, वीकेंड सफ़र और आपके हिसाब से बनी यात्राएँ शामिल हैं।"
        image={img(IMAGES.shimlaToyTrain, 1920)} />

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <div className="cat-grid">
            {EXPERIENCE_CATEGORIES.map(([en, hi], i) => {
              const Icon = CAT_ICONS[i];
              return (
                <Link key={en} href={CAT_LINKS[i]} className={`cat-tile ${i === 5 ? "cat-circle" : ""}`}>
                  <Icon size={26} /><span><L en={en} hi={hi} /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="destinations" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHead eyebrow="Destinations" eyebrowHi="गंतव्य" title="Where will your next story be?" titleHi="आपकी अगली कहानी कहाँ होगी?" />
          <DestinationGrid vertical="experiences" grouped />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container delhi-promo">
          <div className="delhi-promo-media"><SmartImage src={img(IMAGES.indiaGateDay, 1200)} alt="India Gate, New Delhi" sizes="(max-width: 900px) 100vw, 45vw" /></div>
          <div>
            <span className="eyebrow"><L en="Delhi – The Capital Experience" hi="दिल्ली – राजधानी का अनुभव" /></span>
            <h2><L en="Complete Delhi Tour" hi="संपूर्ण दिल्ली दर्शन" /></h2>
            <p className="muted"><L en="Discover the history, culture, architecture and vibrant spirit of India's capital through carefully planned sightseeing experiences: Red Fort, Qutub Minar, India Gate, Akshardham, Chandni Chowk and more." hi="भारत की राजधानी के इतिहास, संस्कृति, वास्तुकला और जीवंत माहौल को सोच-समझकर बनाए गए दर्शनीय टूर से जानिए: लाल किला, क़ुतुब मीनार, इंडिया गेट, अक्षरधाम, चाँदनी चौक और बहुत कुछ।" /></p>
            <Link href="/delhi" className="btn btn-primary"><L en="Explore Delhi tours" hi="दिल्ली टूर देखें" /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Adventure & Activities" eyebrowHi="एडवेंचर और एक्टिविटी" title="Experiences Worth Exploring" titleHi="अनुभव जो ज़रूर लेने चाहिए" href="/activities" />
          <ActivitiesStrip />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Departures" eyebrowHi="रवानगी" title="Upcoming experiences & group trips" titleHi="आगामी एक्सपीरियंस और ग्रुप ट्रिप" href="/upcoming-trips" />
          <TripGrid category={["experiences", "travel-circle"]} limit={6} />
        </div>
      </section>

      <section className="section"><div className="container"><PlanBand /></div></section>
    </>
  );
}
