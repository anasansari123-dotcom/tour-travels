import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { DelhiTourPrice } from "@/components/FromPrice";
import { SectionHead } from "@/components/Sections";
import {
  BusIcon, CameraIcon, CheckCircleIcon, ClockIcon, LandmarkIcon, MapIcon, PinIcon, TicketIcon, WalletIcon, XCircleIcon,
} from "@/components/Icons";
import { DELHI_ATTRACTIONS, DELHI_TOURS } from "@/lib/content";
import { IMAGES, img } from "@/lib/site";
import { packageWaMessage } from "@/lib/trips";

export const metadata: Metadata = pageMeta({
  path: "/delhi",
  title: "Delhi Tours – Full Day, Old Delhi, New Delhi, Spiritual, Food & Custom",
  description: "ROAMRAHI Delhi Tours with pickup from Delhi, Baghpat, Baraut or Meerut: full day sightseeing, Old Delhi heritage, New Delhi, spiritual Delhi, shopping & food, and customised Delhi tours.",
});

const GROUP_ICONS = [LandmarkIcon, MapIcon, CameraIcon, TicketIcon];

export default function DelhiPage() {
  return (
    <>
      <PageHero tone="experiences" kicker="ROAMRAHI EXPERIENCES" title="Delhi Tours – The Capital Experience" titleHi="दिल्ली टूर – राजधानी का अनुभव" crumb="Delhi Tours" crumbHi="दिल्ली टूर"
        text="Discover the history, culture, architecture and vibrant spirit of India's capital, with pickup from Delhi, Baghpat, Baraut or Meerut."
        textHi="भारत की राजधानी के इतिहास, संस्कृति, वास्तुकला और जीवंत माहौल को जानिए — दिल्ली, बागपत, बड़ौत या मेरठ से पिकअप के साथ।"
        image={img(IMAGES.indiaGateDay, 1920)} />

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <SectionHead eyebrow="Delhi tour packages" eyebrowHi="दिल्ली टूर पैकेज" title="Choose your Delhi tour" titleHi="अपना दिल्ली टूर चुनें"
            text="Prices are shared on enquiry: they depend on your pickup point, group size and vehicle, and are confirmed in your quote."
            textHi="कीमत पूछताछ पर बताई जाती है: यह आपके पिकअप, ग्रुप साइज़ और वाहन पर निर्भर करती है और कोटेशन में तय होती है।" />
          <div className="delhi-tours">
            {DELHI_TOURS.map((tour) => (
              <article key={tour.slug} id={tour.slug} className="card delhi-tour">
                <header className="delhi-tour-head">
                  <h3><L en={tour.name} hi={tour.nameHi} /></h3>
                  <span className="mini-label"><ClockIcon size={14} /> {tour.duration}</span>
                </header>
                <dl className="delhi-facts">
                  <div><dt><MapIcon size={17} /> <L en="Places covered" hi="घूमने की जगहें" /></dt><dd>{tour.places.join(" · ")}</dd></div>
                  <div><dt><PinIcon size={17} /> <L en="Pickup options" hi="पिकअप विकल्प" /></dt><dd>{tour.pickup}</dd></div>
                  <div><dt><BusIcon size={17} /> <L en="Transport" hi="परिवहन" /></dt><dd>{tour.transport}</dd></div>
                  <div><dt><TicketIcon size={17} /> <L en="Entry tickets" hi="प्रवेश टिकट" /></dt><dd>{tour.tickets}</dd></div>
                  <div><dt><WalletIcon size={17} /> <L en="Price" hi="कीमत" /></dt><dd><DelhiTourPrice slug={tour.slug} /></dd></div>
                </dl>
                <div className="grid grid-2 delhi-incl">
                  <div>
                    <h4><L en="Inclusions" hi="शामिल है" /></h4>
                    <ul className="check-list yes">{tour.inclusions.map((x) => <li key={x}><CheckCircleIcon size={16} /> {x}</li>)}</ul>
                  </div>
                  <div>
                    <h4><L en="Exclusions" hi="शामिल नहीं है" /></h4>
                    <ul className="check-list no">{tour.exclusions.map((x) => <li key={x}><XCircleIcon size={16} /> {x}</li>)}</ul>
                  </div>
                </div>
                <div className="form-actions">
                  <WaLink message={packageWaMessage(tour.name)} className="btn btn-wa btn-sm"><L en="Enquire on WhatsApp" hi="व्हाट्सऐप पर पूछें" /></WaLink>
                  <a href="#delhi-enquiry" className="btn btn-outline btn-sm"><L en="Send an enquiry" hi="पूछताछ भेजें" /></a>
                </div>
              </article>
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
          <p className="muted small note-line"><L en="Timings, closing days and entry rules are set by each monument and can change. We check them for your travel date before you confirm." hi="समय, बंद रहने के दिन और प्रवेश नियम हर स्मारक तय करता है और बदल सकते हैं। आपकी यात्रा की तारीख़ के लिए हम इन्हें पुष्टि से पहले जाँचते हैं।" /></p>
        </div>
      </section>

      <section className="section" id="delhi-enquiry">
        <div className="container narrow">
          <h2 className="center"><L en="Plan your Delhi tour" hi="अपना दिल्ली टूर प्लान करें" /></h2>
          <div className="card form-card"><EnquiryForm kind="contact" defaultDestination="Customised Delhi Tour" /></div>
        </div>
      </section>
    </>
  );
}
