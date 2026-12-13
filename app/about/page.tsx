import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SmartImage from "@/components/SmartImage";
import { L, T } from "@/components/Providers";
import { WhyChooseUs } from "@/components/InfoSections";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "A Dehradun-based travel company crafting Uttarakhand, Himachal and Rajasthan journeys since 2014.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" titleHi="हमारे बारे में"
        text="Mountain people, planning mountain journeys — since 2014." textHi="पहाड़ के लोग, पहाड़ों की यात्राएँ — 2014 से।"
        image={img(IMAGES.sunsetRange, 1920)} />
      <section className="section">
        <div className="container about-split">
          <div className="about-media"><SmartImage src={img(IMAGES.meadow, 1000)} alt="Himalayan meadow" sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div>
            <span className="eyebrow"><L en="Our story" hi="हमारी कहानी" /></span>
            <h2><L en="Born in Devbhoomi, built on trust" hi="देवभूमि में जन्मे, भरोसे पर बने" /></h2>
            <p><L en="We started as a two-car taxi service in Dehradun, driving pilgrims to Kedarnath and Badrinath. Over the years our guests asked us to take them further — to the snow of Manali, the monasteries of Spiti and the palaces of Rajasthan." hi="हमने देहरादून में दो गाड़ियों की टैक्सी सेवा से शुरुआत की, जो श्रद्धालुओं को केदारनाथ और बद्रीनाथ ले जाती थी। समय के साथ हमारे मेहमान हमें मनाली की बर्फ, स्पीति के मठों और राजस्थान के महलों तक ले गए।" /></p>
            <p><L en="Today a team of 25 travel planners, drivers and trek leaders looks after more than 1,500 travellers every year. What hasn't changed: honest pricing, personal attention and the belief that every guest should leave as a friend." hi="आज 25 लोगों की टीम हर साल 1,500 से अधिक यात्रियों की देखभाल करती है। जो नहीं बदला: ईमानदार कीमत, व्यक्तिगत ध्यान और यह विश्वास कि हर मेहमान दोस्त बनकर लौटे।" /></p>
            <Link href="/contact" className="btn btn-primary"><T k="enquireNow" /></Link>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container stats">
          {[["2014", "Founded", "स्थापना"], ["12,000+", "Travellers hosted", "यात्रियों की मेज़बानी"], ["60+", "Partner hotels", "सहयोगी होटल"], ["4.8★", "Average rating", "औसत रेटिंग"]].map(([n, en, hi]) => (
            <div className="stat" key={en}><strong>{n}</strong><L en={en} hi={hi} /></div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head"><h2><T k="whyChoose" /></h2></div>
          <WhyChooseUs />
        </div>
      </section>
    </>
  );
}
