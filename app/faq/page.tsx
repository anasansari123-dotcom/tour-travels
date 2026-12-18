import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { FAQS } from "@/lib/content";
import { WA_MESSAGES } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/faq",
  title: "FAQs – Booking, Departures, Travel Circle, Yatras",
  description: "Answers about ROAMRAHI departure points, group trips, religious yatras, solo travellers, room-sharing, inclusions, booking, cancellation and safety.",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero title="Frequently Asked Questions" titleHi="अक्सर पूछे जाने वाले प्रश्न" crumb="FAQs" crumbHi="प्रश्न" />
      <section className="section">
        <div className="container narrow">
          {FAQS.map((g) => (
            <div key={g.topic} className="faq-group">
              <h2><L en={g.topic} hi={g.topicHi} /></h2>
              <div className="faq-list">
                {g.items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
              </div>
            </div>
          ))}
          <div className="center" style={{ marginTop: "2rem" }}>
            <p className="muted"><L en="Have another question?" hi="कोई और सवाल?" /></p>
            <WaLink message={WA_MESSAGES.general}><L en="Ask on WhatsApp" hi="व्हाट्सऐप पर पूछें" /></WaLink>
          </div>
        </div>
      </section>
    </>
  );
}
