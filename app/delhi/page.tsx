import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { SectionHead } from "@/components/Sections";
import { CameraIcon, LandmarkIcon, MapIcon, TicketIcon } from "@/components/Icons";
import { DELHI_ATTRACTIONS, DELHI_TOURS } from "@/lib/content";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delhi – The Capital Experience | Delhi Sightseeing Tours",
  description: "Full day Delhi sightseeing, Old Delhi heritage, New Delhi, spiritual Delhi, shopping & food, and customised Delhi tours: Red Fort, Qutub Minar, India Gate, Akshardham, Chandni Chowk.",
  alternates: { canonical: "/delhi" },
};

const GROUP_ICONS = [LandmarkIcon, MapIcon, CameraIcon, TicketIcon];

export default function DelhiPage() {
  return (
    <>
      <PageHero tone="experiences" kicker="ROAMRAHI EXPERIENCES" title="Delhi – The Capital Experience" titleHi="दिल्ली – राजधानी का अनुभव" crumb="Delhi" crumbHi="दिल्ली"
        text="Discover the history, culture, architecture and vibrant spirit of India's capital through carefully planned sightseeing experiences."
        textHi="भारत की राजधानी के इतिहास, संस्कृति, वास्तुकला और जीवंत माहौल को सोच-समझकर बनाए गए दर्शनीय टूर से जानिए।"
        image={img(IMAGES.indiaGateDay, 1920)} />

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <SectionHead eyebrow="Delhi tour packages" eyebrowHi="दिल्ली टूर पैकेज" title="Choose your Delhi tour" titleHi="अपना दिल्ली टूर चुनें" />
          <div className="grid grid-3">
            {DELHI_TOURS.map((tour) => (
              <div key={tour.name} className="feature tour-option">
                <h3><L en={tour.name} hi={tour.nameHi} /></h3>
                <p>{tour.covers}</p>
                <WaLink message={`Hello ROAMRAHI, I am interested in the ${tour.name}. Please share the available dates, itinerary, price and pickup details.`} className="btn btn-wa btn-sm">
                  <L en="Enquire" hi="पूछें" />
                </WaLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="What you can see" eyebrowHi="क्या-क्या देख सकते हैं" title="Delhi attractions" titleHi="दिल्ली के आकर्षण" />
          <div className="grid grid-2">
            {DELHI_ATTRACTIONS.map((g, i) => {
              const Icon = GROUP_ICONS[i];
              return (
                <div key={g.group} className="detail-block">
                  <h3 className="group-title"><Icon size={20} /> <L en={g.group} hi={g.groupHi} /></h3>
                  <ul className="attraction-list">
                    {g.items.map(([name, desc]) => <li key={name}><strong>{name}</strong> — {desc}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="muted small note-line"><L en="Monuments have their own weekly closing days and entry rules. Rashtrapati Bhavan and Parliament House are seen from permitted public areas." hi="स्मारकों के अपने साप्ताहिक बंद दिन और प्रवेश नियम होते हैं। राष्ट्रपति भवन और संसद भवन अनुमत सार्वजनिक क्षेत्रों से देखे जाते हैं।" /></p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="center"><L en="Plan a customised Delhi tour" hi="अपना दिल्ली टूर बनवाएँ" /></h2>
          <div className="card form-card"><EnquiryForm kind="contact" defaultDestination="Delhi sightseeing" /></div>
        </div>
      </section>
    </>
  );
}
