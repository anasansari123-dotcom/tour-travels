import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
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
import { CIRCLE_CATEGORIES, CIRCLE_HOW, CIRCLE_SAFETY, FAQS } from "@/lib/content";
import { IMAGES, img, VERTICALS, WA_MESSAGES } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/travel-circle",
  title: "ROAMRAHI Travel Circle – Solo Joiners & Social Group Travel",
  description: "Strangers Today. Friends Tomorrow. Akele Aao, Naye Dost Banao, Yaadein Saath Le Jao. Join ROAMRAHI group departures as a solo traveller — how it works, room-sharing, safety and conduct guidelines.",
});

const HIGHLIGHTS: [typeof UsersIcon, string, string][] = [
  [BackpackIcon, "No travel partner required.", "किसी साथी की ज़रूरत नहीं।"],
  [UserPlusIcon, "Individual travellers can join group departures.", "अकेले यात्री ग्रुप डिपार्चर से जुड़ सकते हैं।"],
  [HandshakeIcon, "Meet fellow travellers.", "साथी यात्रियों से मिलें।"],
  [TentIcon, "Planned itineraries and group activities.", "तय कार्यक्रम और ग्रुप एक्टिविटी।"],
  [HeadphonesIcon, "A trip coordinator travels with the group.", "ग्रुप के साथ एक ट्रिप कोऑर्डिनेटर रहता है।"],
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
                  <p><L en={c.text} hi={c.textHi} /></p>
                  {i === 4 && <span className="mini-label">Coming later</span>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <SectionHead eyebrow="How it works" eyebrowHi="कैसे काम करता है" title="Joining Travel Circle, step by step" titleHi="ट्रैवल सर्कल से जुड़ना, क़दम-दर-क़दम" />
          <div className="grid grid-3">
            {CIRCLE_HOW.map((h) => (
              <div key={h.title} className="feature how-card">
                <h3><L en={h.title} hi={h.titleHi} /></h3>
                <p><L en={h.text} hi={h.textHi} /></p>
              </div>
            ))}
          </div>
          <div className="feature how-card how-wide">
            <h3><L en="Cancellation and refund rules" hi="रद्दीकरण और रिफ़ंड नियम" /></h3>
            <p><L en="Travel Circle trips follow our Cancellation & Refund Policy: 10% charge at 30+ days before departure, 25% at 15–29 days, 50% at 7–14 days and 100% at less than 7 days or no-show, plus any non-refundable supplier costs. If ROAMRAHI cancels a departure, you get a full refund of what you paid us or can move to another date." hi="ट्रैवल सर्कल यात्राएँ हमारी रद्दीकरण और धनवापसी नीति के अनुसार चलती हैं: रवानगी से 30+ दिन पहले 10%, 15–29 दिन पर 25%, 7–14 दिन पर 50% और 7 दिन से कम या न आने पर 100% शुल्क, साथ में नॉन-रिफ़ंडेबल सप्लायर लागत। अगर रोमराही यात्रा रद्द करता है, तो आपकी दी गई पूरी राशि वापस या दूसरी तारीख़ मिलती है।" /> <Link href="/cancellation-refund-policy" className="link-arrow"><L en="Full policy" hi="पूरी नीति" /> →</Link></p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Group departures" eyebrowHi="ग्रुप डिपार्चर" title="Travel Circle trips" titleHi="ट्रैवल सर्कल यात्राएँ"
            text="Planned first destinations: Rishikesh, Mussoorie, Kasol and Manali. Dates and prices will be announced soon — register your interest to be told first."
            textHi="पहली योजनाबद्ध जगहें: ऋषिकेश, मसूरी, कसोल और मनाली। तारीख़ और कीमत जल्द घोषित होंगी — सबसे पहले जानने के लिए अपनी रुचि दर्ज करें।"
            href="/upcoming-trips?category=travel-circle" linkEn="Filter group trips" linkHi="ग्रुप ट्रिप फ़िल्टर करें" />
          <TripGrid category="travel-circle" />
        </div>
      </section>

      <section className="section" id="safety">
        <div className="container safety-split">
          <div>
            <span className="eyebrow"><ShieldCheckIcon size={16} /> <L en="Safety and conduct guidelines" hi="सुरक्षा और आचरण दिशानिर्देश" /></span>
            <h2><L en="Travelling with people you have just met should feel safe." hi="नए लोगों के साथ यात्रा सुरक्षित महसूस होनी चाहिए।" /></h2>
            <p className="muted"><L en="Every traveller agrees to these guidelines when booking. They apply to everyone on the trip." hi="हर यात्री बुकिंग के समय इन नियमों को मानता है। ये यात्रा में सभी पर लागू होते हैं।" /></p>
            <p className="muted small"><L en="ROAMRAHI does not run background checks on travellers, and a trip is women-only only if its trip page says so." hi="रोमराही यात्रियों की बैकग्राउंड जाँच नहीं करता, और कोई यात्रा केवल महिलाओं के लिए तभी है जब उसके ट्रिप पेज पर ऐसा लिखा हो।" /></p>
          </div>
          <ul className="check-list yes safety-list">
            {CIRCLE_SAFETY.map(([en, hi]) => <li key={en}><ShieldCheckIcon size={18} /> <L en={en} hi={hi} /></li>)}
          </ul>
        </div>
      </section>

      <section className="section section-alt" id="join">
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
