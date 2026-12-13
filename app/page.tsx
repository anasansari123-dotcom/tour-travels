import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import SearchBox from "@/components/SearchBox";
import PackageGrid from "@/components/PackageGrid";
import RegionTiles from "@/components/RegionTiles";
import BlogCard from "@/components/BlogCard";
import { L, T } from "@/components/Providers";
import { WhyChooseUs, TravelInfo } from "@/components/InfoSections";
import { WhatsAppIcon } from "@/components/Icons";
import { IMAGES, img, waLink } from "@/lib/site";
import { REGION_LIST } from "@/lib/regions";
import { BLOGS } from "@/lib/blogs";

const TESTIMONIALS = [
  { name: "Ankit & Priya Sharma", from: "Delhi · Manali Honeymoon", text: "Every hotel was better than the photos and our driver Rakesh ji felt like family. The candle-light dinner was a lovely surprise!" },
  { name: "Suresh Patel", from: "Ahmedabad · Char Dham Yatra", text: "Took my parents (68 & 65) on Char Dham. The team handled registration, helicopter tickets and even a wheelchair at Badrinath." },
  { name: "Meera Iyer", from: "Bengaluru · Royal Rajasthan", text: "The desert camp night at Sam was magical. Perfectly paced itinerary — never felt rushed." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media">
          <SmartImage src={img(IMAGES.heroPeaks, 1920)} alt="Himalayan peaks above the clouds" sizes="100vw" priority />
        </div>
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow" style={{ color: "#ffc26b" }}><L en="Uttarakhand · Himachal · Rajasthan" hi="उत्तराखंड · हिमाचल · राजस्थान" /></span>
            <h1>
              <L en="Journeys through the " hi="हिमालय और " />
              <em><L en="Himalayas" hi="राजाओं की धरती" /></em>
              <L en=" & the Land of Kings" hi=" की यादगार यात्राएँ" />
            </h1>
            <p><L en="Handcrafted tour packages by local experts — sacred yatras, snow escapes, honeymoons and royal heritage trails." hi="स्थानीय विशेषज्ञों द्वारा बनाए गए टूर पैकेज — तीर्थ यात्राएँ, बर्फीली छुट्टियाँ, हनीमून और शाही विरासत यात्राएँ।" /></p>
            <div className="hero-cta">
              <Link href="/packages" className="btn btn-primary"><T k="heroCta" /></Link>
              <a href={waLink("Hello! I'd like to plan a trip. Please share package details.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <WhatsAppIcon size={18} /> <T k="whatsappEnquiry" />
              </a>
            </div>
            <div className="hero-stats">
              <div><strong>12,000+</strong><span><L en="Happy travellers" hi="खुश यात्री" /></span></div>
              <div><strong>4.8★</strong><span><L en="Google rating" hi="गूगल रेटिंग" /></span></div>
              <div><strong>10+</strong><span><L en="Years of experience" hi="वर्षों का अनुभव" /></span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="container search-wrap">
        <SearchBox />
      </div>

      {/* Popular */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Most booked" hi="सबसे ज़्यादा बुक" /></span>
              <h2><T k="popularPackages" /></h2>
              <p><L en="Trips our travellers love the most this season." hi="इस सीज़न यात्रियों की पसंदीदा यात्राएँ।" /></p>
            </div>
            <Link href="/packages" className="link-arrow"><T k="viewAll" /> →</Link>
          </div>
          <PackageGrid popular limit={6} />
        </div>
      </section>

      {/* Destinations */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Where we go" hi="हम कहाँ ले चलते हैं" /></span>
              <h2><T k="exploreBy" /></h2>
            </div>
          </div>
          <RegionTiles />
        </div>
      </section>

      {/* Region sections */}
      {REGION_LIST.map((r, i) => (
        <section key={r.key} className={`section ${i % 2 ? "section-alt" : ""}`}>
          <div className="container">
            <div className="region-strip">
              <div className="region-strip-media"><SmartImage src={r.image} alt={r.name} sizes="(max-width: 900px) 100vw, 45vw" /></div>
              <div>
                <span className="eyebrow"><L en={r.tagline} hi={r.taglineHi} /></span>
                <h2><L en={`${r.name} Tours`} hi={`${r.nameHi} टूर`} /></h2>
                <p className="muted"><L en={r.intro} hi={r.introHi} /></p>
                <ul className="places">{r.places.map((p) => <li key={p}>{p}</li>)}</ul>
                <Link href={r.path} className="btn btn-outline"><L en={`All ${r.name} packages`} hi={`सभी ${r.nameHi} पैकेज`} /> →</Link>
              </div>
            </div>
            <PackageGrid region={r.key} limit={3} />
          </div>
        </section>
      ))}

      {/* Featured */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Handpicked" hi="चुनिंदा" /></span>
              <h2><T k="featuredPackages" /></h2>
            </div>
            <Link href="/packages" className="link-arrow"><T k="viewAll" /> →</Link>
          </div>
          <PackageGrid featured limit={6} />
        </div>
      </section>

      {/* Why choose us */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Our promise" hi="हमारा वादा" /></span>
              <h2><T k="whyChoose" /></h2>
            </div>
          </div>
          <WhyChooseUs />
        </div>
      </section>

      {/* Travel information */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Before you go" hi="जाने से पहले" /></span>
              <h2><T k="travelInfo" /></h2>
            </div>
          </div>
          <TravelInfo />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Reviews" hi="समीक्षाएँ" /></span>
              <h2><L en="What our travellers say" hi="हमारे यात्री क्या कहते हैं" /></h2>
            </div>
          </div>
          <div className="grid grid-3">
            {TESTIMONIALS.map((q) => (
              <blockquote key={q.name} className="card quote" style={{ margin: 0 }}>
                <p>“{q.text}”</p>
                <footer>{q.name}<span>{q.from}</span></footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en="Guides & tips" hi="गाइड और सुझाव" /></span>
              <h2><T k="latestBlogs" /></h2>
            </div>
            <Link href="/blog" className="link-arrow"><T k="viewAll" /> →</Link>
          </div>
          <div className="grid grid-3">
            {BLOGS.slice(0, 3).map((b) => <BlogCard key={b.slug} post={b} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2><L en="Not sure where to go?" hi="तय नहीं कर पा रहे कहाँ जाएँ?" /></h2>
              <p><T k="bookingHelpText" /></p>
            </div>
            <div className="actions">
              <a href={waLink("Hello! I need help choosing a tour package.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WhatsAppIcon size={18} /> WhatsApp</a>
              <Link href="/contact" className="btn btn-ghost-light"><T k="enquireNow" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
