import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { L } from "@/components/Providers";
import { SectionHead, WhyChoose } from "@/components/Sections";
import { IMAGES, img, site, VERTICALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "ROAMRAHI – Travels & Experiences is a travel brand from the Baghpat region offering religious yatras, holidays, weekend getaways and Travel Circle group trips.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const verticals = [
    { v: VERTICALS.yatras, en: "Sacred destinations, temple darshans, spiritual journeys and religious experiences.", hi: "पवित्र स्थल, मंदिर दर्शन, आध्यात्मिक यात्राएँ और धार्मिक अनुभव।" },
    { v: VERTICALS.experiences, en: "Hill stations, weekend escapes, family holidays, adventures and group travel.", hi: "हिल स्टेशन, वीकेंड सफ़र, पारिवारिक छुट्टियाँ, एडवेंचर और ग्रुप यात्रा।" },
    { v: VERTICALS.circle, en: "Organised group departures where solo travellers can join and make new friends.", hi: "तय ग्रुप यात्राएँ जिनमें अकेले यात्री जुड़कर नए दोस्त बना सकते हैं।" },
  ];
  return (
    <>
      <PageHero title="About ROAMRAHI" titleHi="रोमराही के बारे में" crumb="About Us" crumbHi="हमारे बारे में"
        text="Har Safar, Ek Nayi Kahani." textHi="हर सफ़र, एक नई कहानी।" image={img(IMAGES.sunsetRange, 1920)} />
      <section className="section">
        <div className="container about-split">
          <div className="about-logo">
            <Image src={site.logo.src} alt={site.fullName} width={site.logo.width} height={site.logo.height} sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div>
            <span className="eyebrow"><L en="Our story" hi="हमारी कहानी" /></span>
            <h2><L en="A travel brand from our own region" hi="हमारे अपने क्षेत्र का ट्रैवल ब्रांड" /></h2>
            <p><L en="ROAMRAHI – Travels & Experiences starts from Dhikoli, Baghpat, Baraut, Khekra and the nearby areas, and plans journeys across India." hi="रोमराही – ट्रैवल्स एंड एक्सपीरियंस ढिकौली, बागपत, बड़ौत, खेकड़ा और आसपास के क्षेत्रों से शुरू होकर पूरे भारत की यात्राएँ प्लान करता है।" /></p>
            <p><L en="Some journeys bring peace to the soul. Others create memories that stay with us forever. We bring both together under one brand: spiritual yatras for families and elders, holidays and adventures for those who want to explore, and Travel Circle for people who want to travel even when no one else is free." hi="कुछ यात्राएँ मन को शांति देती हैं, कुछ हमेशा याद रहने वाले पल देती हैं। हम दोनों को एक ब्रांड में लाते हैं: परिवार और बुज़ुर्गों के लिए आध्यात्मिक यात्राएँ, घूमने के शौकीनों के लिए छुट्टियाँ और एडवेंचर, और उनके लिए ट्रैवल सर्कल जो तब भी घूमना चाहते हैं जब कोई और खाली न हो।" /></p>
            <p><L en="Bookings are made personally through WhatsApp and enquiries, with clear inclusions, exclusions and confirmed details before you pay." hi="बुकिंग व्हाट्सऐप और पूछताछ के ज़रिए व्यक्तिगत रूप से होती है — भुगतान से पहले क्या शामिल है, क्या नहीं और सभी तय विवरण साफ़ बताए जाते हैं।" /></p>
            <Link href="/contact" className="btn btn-primary"><L en="Contact us" hi="संपर्क करें" /></Link>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionHead title="One brand, three ways to travel" titleHi="एक ब्रांड, यात्रा के तीन तरीके" center />
          <div className="grid grid-3">
            {verticals.map(({ v, en, hi }) => (
              <Link key={v.path} href={v.path} className="feature vertical-tile">
                <h3>{v.name}</h3>
                <p className="journey-tag">{v.tagline}</p>
                <p><L en={en} hi={hi} /></p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container why-split">
          <div><h2><L en="Why Choose ROAMRAHI?" hi="रोमराही क्यों चुनें?" /></h2></div>
          <WhyChoose />
        </div>
      </section>
    </>
  );
}
