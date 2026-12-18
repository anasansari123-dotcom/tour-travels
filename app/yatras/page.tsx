import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { L } from "@/components/Providers";
import { DestinationGrid, TripGrid } from "@/components/Grids";
import { PlanBand, SectionHead } from "@/components/Sections";
import { FlowerIcon, FootprintsIcon, HeartHandshakeIcon, LandmarkIcon, MountainIcon, SunIcon } from "@/components/Icons";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/yatras",
  title: "ROAMRAHI Yatras – Safar Aastha Ka | Khatu Shyam, Kainchi Dham, Haridwar, Ayodhya",
  description: "Religious journeys and pilgrimages from Baghpat: Khatu Shyam Ji, Salasar Balaji, Kainchi Dham, Jageshwar, Haridwar, Rishikesh, Mathura–Vrindavan and Ayodhya Dham.",
});

const THEMES = [
  { Icon: LandmarkIcon, en: "Temples & heritage", hi: "मंदिर और विरासत" },
  { Icon: HeartHandshakeIcon, en: "Faith & devotion", hi: "आस्था और भक्ति" },
  { Icon: FlowerIcon, en: "Spiritual experiences", hi: "आध्यात्मिक अनुभव" },
  { Icon: SunIcon, en: "Sunrise aartis", hi: "प्रातः आरती" },
  { Icon: MountainIcon, en: "Mountain pilgrimages", hi: "पहाड़ी तीर्थ" },
  { Icon: FootprintsIcon, en: "Pilgrimage journeys", hi: "तीर्थ यात्राएँ" },
];

export default function YatrasPage() {
  return (
    <>
      <PageHero tone="yatras" kicker="ROAMRAHI YATRAS" kickerHi="रोमराही यात्राएँ" title="Safar Aastha Ka." titleHi="सफ़र आस्था का।" crumb="Yatras" crumbHi="यात्राएँ"
        text="India's spiritual heritage is filled with sacred destinations, timeless traditions and journeys of faith. ROAMRAHI YATRAS brings travellers closer to these destinations through thoughtfully planned religious journeys and pilgrimage experiences."
        textHi="भारत की आध्यात्मिक विरासत पवित्र स्थलों, सदियों पुरानी परंपराओं और आस्था की यात्राओं से भरी है। रोमराही यात्राएँ सोच-समझकर बनाई गई धार्मिक यात्राओं के ज़रिए श्रद्धालुओं को इन स्थलों के करीब लाती हैं।"
        image={img(IMAGES.ghats, 1920)} />

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <ul className="theme-row">
            {THEMES.map(({ Icon, en, hi }) => <li key={en}><Icon size={22} /> <L en={en} hi={hi} /></li>)}
          </ul>
          <SectionHead eyebrow="Sacred destinations" eyebrowHi="पावन स्थल" title="Choose your yatra" titleHi="अपनी यात्रा चुनें" />
          <DestinationGrid vertical="yatras" grouped />
          <p className="muted small note-line"><L en="Note: Bageshwar in Uttarakhand and Bageshwar Dham in Madhya Pradesh are separate destinations." hi="ध्यान दें: उत्तराखंड का बागेश्वर और मध्य प्रदेश का बागेश्वर धाम अलग-अलग स्थान हैं।" /></p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Yatra departures" eyebrowHi="यात्रा रवानगी" title="Upcoming yatras" titleHi="आगामी यात्राएँ" href="/upcoming-trips?category=yatras" />
          <TripGrid category="yatras" />
        </div>
      </section>

      <section className="section"><div className="container"><PlanBand /></div></section>
    </>
  );
}
