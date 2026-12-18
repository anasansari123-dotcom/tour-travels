import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { L } from "@/components/Providers";
import { SectionHead, WhyChoose } from "@/components/Sections";
import { IMAGES, img, site, VERTICALS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About Us",
  description: "ROAMRAHI – Travels & Experiences is a travel brand from Baghpat serving Delhi NCR: religious yatras, holidays, weekend getaways and Travel Circle group trips. GST and Udyam (MSME) registered.",
});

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
            <h2><L en="Our Story" hi="हमारी कहानी" /></h2>
            <p><L en="ROAMRAHI started with a love for travel and a vision to make meaningful journeys more accessible to people from Delhi NCR and nearby areas." hi="रोमराही की शुरुआत घूमने के शौक़ और इस सोच से हुई कि दिल्ली NCR और आसपास के लोगों के लिए सार्थक यात्राएँ आसान बनें।" /></p>
            <p><L en="Our aim is to bring people closer to destinations, experiences and each other through organised, transparent and memorable journeys." hi="हमारा लक्ष्य व्यवस्थित, पारदर्शी और यादगार यात्राओं के ज़रिए लोगों को जगहों, अनुभवों और एक-दूसरे के क़रीब लाना है।" /></p>
            <h3><L en="Our Mission" hi="हमारा मिशन" /></h3>
            <p><L en="From spiritual yatras to memorable holidays and journeys with new travel companions, we aim to make travel accessible, organised and meaningful for everyone." hi="आध्यात्मिक यात्राओं से लेकर यादगार छुट्टियों और नए साथियों के साथ सफ़र तक, हमारा उद्देश्य यात्रा को सबके लिए सुलभ, व्यवस्थित और सार्थक बनाना है।" /></p>
            <p><L en="Some journeys bring peace to the soul. Others create memories that stay with us forever. We bring both together under one brand: spiritual yatras for families and elders, holidays and adventures for those who want to explore, and Travel Circle for people who want to travel even when no one else is free." hi="कुछ यात्राएँ मन को शांति देती हैं, कुछ हमेशा याद रहने वाले पल देती हैं। हम दोनों को एक ब्रांड में लाते हैं: परिवार और बुज़ुर्गों के लिए आध्यात्मिक यात्राएँ, घूमने के शौकीनों के लिए छुट्टियाँ और एडवेंचर, और उनके लिए ट्रैवल सर्कल जो तब भी घूमना चाहते हैं जब कोई और खाली न हो।" /></p>
            <p><L en="Bookings are made personally through WhatsApp and enquiries, with clear inclusions, exclusions and confirmed details before you pay." hi="बुकिंग व्हाट्सऐप और पूछताछ के ज़रिए व्यक्तिगत रूप से होती है — भुगतान से पहले क्या शामिल है, क्या नहीं और सभी तय विवरण साफ़ बताए जाते हैं।" /></p>
            <ul className="about-facts">
              <li><strong><L en="Service area" hi="सेवा क्षेत्र" /></strong> <L en="Delhi NCR — based in Baghpat, Uttar Pradesh" hi="दिल्ली NCR — बागपत, उत्तर प्रदेश से" /></li>
              <li><strong>GST</strong> <L en="Registered" hi="पंजीकृत" /></li>
              <li><strong>Udyam (MSME)</strong> <L en="Registered" hi="पंजीकृत" /></li>
            </ul>
            <p className="muted small"><L en="GST and Udyam are business registrations. They are not a government approval or a travel-industry certification." hi="GST और उद्यम व्यावसायिक पंजीकरण हैं। ये कोई सरकारी स्वीकृति या ट्रैवल इंडस्ट्री प्रमाणन नहीं हैं।" /></p>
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
