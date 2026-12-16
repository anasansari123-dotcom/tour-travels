import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import SearchBox from "@/components/SearchBox";
import { L } from "@/components/Providers";
import { DestinationGrid, TripGrid } from "@/components/Grids";
import {
  ActivitiesStrip, ChooseJourney, CircleBanner, JournalLatest, PlanBand, SectionHead, TravellerStories, WhyChoose,
} from "@/components/Sections";
import { ArrowRightIcon, PinIcon } from "@/components/Icons";
import { IMAGES, img, site, VERTICALS } from "@/lib/site";

/** The three ways to travel, shown as quick links in the hero. */
const HERO_PICKS = [
  { href: VERTICALS.yatras.path, name: VERTICALS.yatras.short, nameHi: VERTICALS.yatras.shortHi, tagline: VERTICALS.yatras.tagline, taglineHi: VERTICALS.yatras.taglineHi, image: IMAGES.ghats, tone: "pick-yatra" },
  { href: VERTICALS.experiences.path, name: VERTICALS.experiences.short, nameHi: VERTICALS.experiences.shortHi, tagline: VERTICALS.experiences.tagline, taglineHi: VERTICALS.experiences.taglineHi, image: IMAGES.shimla, tone: "pick-exp" },
  { href: VERTICALS.circle.path, name: VERTICALS.circle.short, nameHi: VERTICALS.circle.shortHi, tagline: VERTICALS.circle.tagline, taglineHi: VERTICALS.circle.taglineHi, image: IMAGES.friendsStreet, tone: "pick-circle" },
];

/** Popular destinations shown on the homepage, from both verticals. */
const POPULAR = ["khatu-shyam-ji", "kainchi-dham", "manali", "haridwar", "jaipur", "rishikesh", "ayodhya-dham", "nainital"];

export default function HomePage() {
  return (
    <>
      {/* Section 1 – Hero */}
      <section className="hero">
        <div className="hero-media">
          <SmartImage src={img(IMAGES.heroPeaks, 1920)} alt="Himalayan peaks at sunrise" sizes="100vw" priority />
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-kicker">ROAMRAHI – Travels &amp; Experiences</span>
            <h1>Har Safar, <em>Ek Nayi Kahani.</em></h1>
            <p className="hero-lead">
              <L en="Some journeys bring peace to the soul. Others create memories that stay with us forever."
                hi="कुछ यात्राएँ मन को शांति देती हैं। कुछ ऐसी यादें बनाती हैं जो हमेशा साथ रहती हैं।" />
            </p>
            <p className="hero-sub">
              <L en="Spiritual yatras, hill getaways, family holidays and group trips — planned around your interests, dates and budget."
                hi="आध्यात्मिक यात्राएँ, पहाड़ों की सैर, पारिवारिक छुट्टियाँ और ग्रुप ट्रिप — आपकी रुचि, तारीख़ और बजट के अनुसार।" />
            </p>
            <div className="hero-cta">
              <Link href="/customise-your-trip" className="btn btn-gold"><L en="Plan Your Trip" hi="अपनी यात्रा बनाएँ" /> <ArrowRightIcon size={18} /></Link>
              <Link href="/upcoming-trips" className="btn btn-ghost-light"><L en="Upcoming Trips" hi="आगामी यात्राएँ" /></Link>
            </div>
            <p className="hero-pickup">
              <PinIcon size={15} />
              <L en={`Pickup from ${site.pickupPoints.join(" · ")}`} hi="ढिकौली · बागपत · बड़ौत · खेकड़ा · दिल्ली से पिकअप" />
            </p>
          </div>

          {/* Quick picker for the three ways to travel */}
          <nav className="hero-picker" aria-label="Choose your journey">
            <span className="hero-picker-title"><L en="Choose your journey" hi="अपना सफ़र चुनें" /></span>
            {HERO_PICKS.map((v) => (
              <Link key={v.href} href={v.href} className={`hero-pick ${v.tone}`}>
                <span className="hero-pick-img"><SmartImage src={img(v.image, 240)} alt="" sizes="72px" /></span>
                <span className="hero-pick-text">
                  <strong><L en={v.name} hi={v.nameHi} /></strong>
                  <small><L en={v.tagline} hi={v.taglineHi} /></small>
                </span>
                <ArrowRightIcon size={18} className="hero-pick-arrow" />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Search (Part 11-A) */}
      <div className="container search-wrap">
        <SearchBox />
      </div>

      {/* Section 2 – Choose your journey */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Choose your journey" eyebrowHi="अपना सफ़र चुनें" title="Two ways to travel with ROAMRAHI" titleHi="रोमराही के साथ यात्रा के दो रास्ते" center />
          <ChooseJourney />
        </div>
      </section>

      {/* Section 3 – Travel Circle */}
      <section className="section section-circle">
        <div className="container">
          <CircleBanner />
        </div>
      </section>

      {/* Section 4 – Upcoming trips */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Upcoming Trips" eyebrowHi="आगामी यात्राएँ" title="Your Next Journey Starts Here." titleHi="आपका अगला सफ़र यहीं से शुरू होता है।"
            text="Confirmed dates, prices and seats are shown as soon as each departure is finalised."
            textHi="हर यात्रा तय होते ही उसकी तारीख़, कीमत और सीटें यहाँ दिखाई जाती हैं।"
            href="/upcoming-trips" linkEn="All trips & filters" linkHi="सभी यात्राएँ और फ़िल्टर" />
          <TripGrid featured limit={6} />
        </div>
      </section>

      {/* Section 5 – Popular destinations */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Explore Popular Destinations" eyebrowHi="लोकप्रिय गंतव्य" title="Sacred journeys & beautiful escapes" titleHi="पावन यात्राएँ और सुंदर सफ़र" href="/experiences" linkEn="All destinations" linkHi="सभी गंतव्य" />
          <DestinationGrid slugs={POPULAR} />
        </div>
      </section>

      {/* Section 6 – Activities */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Activities & Experiences" eyebrowHi="एक्टिविटी और अनुभव" title="Experiences worth exploring" titleHi="अनुभव जो ज़रूर लेने चाहिए"
            text="Every activity is arranged only through suitable, authorised operators with the right safety arrangements."
            textHi="हर एक्टिविटी केवल उपयुक्त, अधिकृत ऑपरेटरों और सही सुरक्षा व्यवस्था के साथ कराई जाती है।"
            href="/activities" />
          <ActivitiesStrip />
        </div>
      </section>

      {/* Sections 7 – Customise & talk to an expert */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container"><PlanBand /></div>
      </section>

      {/* Section 8 – Why choose */}
      <section className="section section-alt">
        <div className="container why-split">
          <div>
            <span className="eyebrow"><L en="Why choose us" hi="हमें क्यों चुनें" /></span>
            <h2><L en="Why Choose ROAMRAHI?" hi="रोमराही क्यों चुनें?" /></h2>
            <p className="muted"><L en="A local travel brand from Baghpat, built for both traditional travellers and the new generation of group and solo travellers." hi="बागपत का एक स्थानीय ट्रैवल ब्रांड, जो पारंपरिक यात्रियों और नई पीढ़ी के ग्रुप व सोलो यात्रियों — दोनों के लिए है।" /></p>
          </div>
          <WhyChoose />
        </div>
      </section>

      {/* Section 9 – Travel journal */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Travel Journal" eyebrowHi="ट्रैवल जर्नल" title="Guides, tips & seasonal ideas" titleHi="गाइड, सुझाव और मौसमी विचार" href="/travel-journal" />
          <JournalLatest />
        </div>
      </section>

      {/* Section 10 – Traveller stories */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Traveller Stories" eyebrowHi="यात्रियों की कहानियाँ" title="Real journeys, real people" titleHi="असली सफ़र, असली लोग" />
          <TravellerStories />
        </div>
      </section>
    </>
  );
}
