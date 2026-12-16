import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { TripGrid } from "@/components/Grids";
import { SafetyNote, SectionHead } from "@/components/Sections";
import {
  BackpackIcon, CalendarCheckIcon, CameraIcon, HandshakeIcon, HeadphonesIcon, MessagesIcon, ShieldCheckIcon, TentIcon, UserPlusIcon, UsersIcon,
} from "@/components/Icons";
import { CIRCLE_CATEGORIES, CIRCLE_SAFETY, FAQS } from "@/lib/content";
import { IMAGES, img, VERTICALS, WA_MESSAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "ROAMRAHI Travel Circle – Solo Joiners & Social Group Travel",
  description: "Strangers Today. Friends Tomorrow. Join organised group departures as a solo traveller: weekend trips to Rishikesh, Mussoorie, Kasol and Manali with a trip coordinator.",
  alternates: { canonical: "/travel-circle" },
};

const HIGHLIGHTS: [typeof UsersIcon, string, string][] = [
  [BackpackIcon, "No travel partner required.", "किसी साथी की ज़रूरत नहीं।"],
  [UserPlusIcon, "Individual travellers can join group departures.", "अकेले यात्री ग्रुप डिपार्चर से जुड़ सकते हैं।"],
  [HandshakeIcon, "Meet fellow travellers.", "साथी यात्रियों से मिलें।"],
  [TentIcon, "Planned itineraries and group activities.", "तय कार्यक्रम और ग्रुप एक्टिविटी।"],
  [HeadphonesIcon, "Dedicated trip coordinator.", "समर्पित ट्रिप कोऑर्डिनेटर।"],
  [CalendarCheckIcon, "Clear departure details and package information.", "रवानगी और पैकेज की साफ़ जानकारी।"],
];
const CAT_ICONS = [BackpackIcon, HandshakeIcon, CalendarCheckIcon, TentIcon, CameraIcon];

export default function TravelCirclePage() {
  const circleFaqs = FAQS.find((f) => f.topic.startsWith("Travel Circle"))!.items;
  return (
    <>
      <PageHero tone="circle" kicker={VERTICALS.circle.name} kickerHi="रोमराही ट्रैवल सर्कल" crumb="Travel Circle" crumbHi="ट्रैवल सर्कल"
        title="Your Next Trip Could Begin With Someone You've Never Met." titleHi="आपकी अगली यात्रा किसी ऐसे के साथ शुरू हो सकती है जिससे आप कभी नहीं मिले।"
        text="Not everyone has a ready-made travel group. Sometimes, all you need is a destination, a confirmed departure and a group of people ready to explore. Come solo, join the journey and make new memories along the way."
        textHi="हर किसी के पास घूमने के लिए तैयार ग्रुप नहीं होता। कई बार बस एक जगह, एक तय रवानगी और घूमने को तैयार लोगों का ग्रुप चाहिए। अकेले आइए, सफ़र से जुड़िए और रास्ते में नई यादें बनाइए।"
        image={img(IMAGES.groupWalk, 1920)}>
        <p className="hero-tagline">{VERTICALS.circle.tagline} <span>· {VERTICALS.circle.hindiLine}</span></p>
        <div className="hero-cta">
          <Link href="#join" className="btn btn-gold"><L en="Join a Group Trip" hi="ग्रुप ट्रिप से जुड़ें" /></Link>
          <WaLink message={WA_MESSAGES.circle} className="btn btn-wa">WhatsApp</WaLink>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <div className="grid grid-3">
            {HIGHLIGHTS.map(([Icon, en, hi]) => (
              <div key={en} className="feature"><div className="feature-icon"><Icon size={24} /></div><p><strong><L en={en} hi={hi} /></strong></p></div>
            ))}
          </div>
          <SafetyNote />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Ways to join" eyebrowHi="जुड़ने के तरीके" title="Travel Circle categories" titleHi="ट्रैवल सर्कल की श्रेणियाँ" />
          <div className="grid grid-3">
            {CIRCLE_CATEGORIES.map((c, i) => {
              const Icon = CAT_ICONS[i];
              return (
                <div key={c.name} className="feature">
                  <div className="feature-icon circle-icon"><Icon size={24} /></div>
                  <h3><L en={c.name} hi={c.nameHi} /></h3>
                  <p>{c.text}</p>
                  {i === 4 && <span className="mini-label">Coming later</span>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Group departures" eyebrowHi="ग्रुप डिपार्चर" title="Travel Circle trips" titleHi="ट्रैवल सर्कल यात्राएँ"
            text="Suggested first destinations: Rishikesh, Mussoorie, Kasol and Manali. Dates, prices and seats are published once each departure is confirmed."
            textHi="पहली सुझाई गई जगहें: ऋषिकेश, मसूरी, कसोल और मनाली। तारीख़, कीमत और सीटें हर यात्रा तय होने पर प्रकाशित होंगी।"
            href="/upcoming-trips?category=travel-circle" linkEn="Filter group trips" linkHi="ग्रुप ट्रिप फ़िल्टर करें" />
          <TripGrid category="travel-circle" />
        </div>
      </section>

      <section className="section section-alt" id="safety">
        <div className="container safety-split">
          <div>
            <span className="eyebrow"><ShieldCheckIcon size={16} /> <L en="Safety, trust & group travel guidelines" hi="सुरक्षा, भरोसा और ग्रुप यात्रा दिशानिर्देश" /></span>
            <h2><L en="Travelling with people you have just met should feel safe." hi="नए लोगों के साथ यात्रा सुरक्षित महसूस होनी चाहिए।" /></h2>
            <p className="muted"><L en="Here is what every Travel Circle departure is built around. The exact arrangements (ID checks, rooms, insurance) are written on each trip page, so you know before you book." hi="हर ट्रैवल सर्कल यात्रा इन्हीं बातों पर आधारित है। सटीक व्यवस्था (पहचान जाँच, कमरे, बीमा) हर ट्रिप पेज पर लिखी होती है, ताकि बुकिंग से पहले आपको पता हो।" /></p>
            <p className="muted small"><L en="We do not promise that every participant is personally verified, or that a trip is women-only, unless that trip page says so." hi="जब तक ट्रिप पेज पर न लिखा हो, हम यह वादा नहीं करते कि हर प्रतिभागी व्यक्तिगत रूप से सत्यापित है या यात्रा केवल महिलाओं के लिए है।" /></p>
          </div>
          <ul className="check-list yes safety-list">
            {CIRCLE_SAFETY.map(([en, hi]) => <li key={en}><ShieldCheckIcon size={18} /> <L en={en} hi={hi} /></li>)}
          </ul>
        </div>
      </section>

      <section className="section" id="join">
        <div className="container join-split">
          <div>
            <span className="eyebrow"><MessagesIcon size={16} /> <L en="Travel Circle enquiry" hi="ट्रैवल सर्कल पूछताछ" /></span>
            <h2><L en="Akele Aao, Naye Dost Banao, Yaadein Saath Le Jao." hi="अकेले आओ, नए दोस्त बनाओ, यादें साथ ले जाओ।" /></h2>
            <p className="muted"><L en="Tell us where you would like to go and when. We will share upcoming departures, the itinerary, price and joining details." hi="बताइए आप कहाँ और कब जाना चाहते हैं। हम आगामी यात्राएँ, कार्यक्रम, कीमत और जुड़ने की जानकारी भेजेंगे।" /></p>
            <div className="faq-list">
              {circleFaqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </div>
          <div className="card form-card">
            <EnquiryForm kind="circle" />
          </div>
        </div>
      </section>
    </>
  );
}
