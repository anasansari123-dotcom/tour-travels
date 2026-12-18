"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import WaLink from "./Wa";
import BlogCard from "./BlogCard";
import { FromPrice } from "./FromPrice";
import { L, useLang, useStore } from "./Providers";
import {
  ACTIVITY_ICONS, ArrowRightIcon, BackpackIcon, CalendarCheckIcon, CameraIcon, CheckCircleIcon, HandshakeIcon,
  HeadphonesIcon, ShieldCheckIcon, StarIcon, UserPlusIcon, UsersIcon,
} from "./Icons";
import { ACTIVITIES, CIRCLE_FEATURES, DELHI_TOURS, WHY_CHOOSE } from "@/lib/content";
import { packageWaMessage } from "@/lib/trips";
import { BLOGS } from "@/lib/blogs";
import { IMAGES, img, VERTICALS, WA_MESSAGES } from "@/lib/site";
import { formatDate } from "@/lib/i18n";

export function SectionHead({
  eyebrow, eyebrowHi, title, titleHi, text, textHi, href, linkEn, linkHi, center,
}: { eyebrow?: string; eyebrowHi?: string; title: string; titleHi?: string; text?: string; textHi?: string; href?: string; linkEn?: string; linkHi?: string; center?: boolean }) {
  return (
    <div className={`section-head ${center ? "center-head" : ""}`}>
      <div>
        {eyebrow && <span className="eyebrow"><L en={eyebrow} hi={eyebrowHi} /></span>}
        <h2><L en={title} hi={titleHi} /></h2>
        {text && <p><L en={text} hi={textHi} /></p>}
      </div>
      {href && <Link href={href} className="link-arrow"><L en={linkEn ?? "View all"} hi={linkHi ?? "सभी देखें"} /> →</Link>}
    </div>
  );
}

/* Section 4 – Upcoming trips heading; title and text are editable in /admin → Contact & homepage. */
export function TripsSectionHead() {
  const { settings } = useStore();
  return (
    <SectionHead eyebrow="Upcoming & Planned Trips" eyebrowHi="आगामी और योजनाबद्ध यात्राएँ"
      title={settings.tripsTitle} titleHi={settings.tripsTitleHi}
      text={settings.tripsText} textHi={settings.tripsTextHi}
      href="/upcoming-trips" linkEn="All trips & filters" linkHi="सभी यात्राएँ और फ़िल्टर" />
  );
}

/* Section 2 – Choose Your Journey */
export function ChooseJourney() {
  const { pick } = useLang();
  const cards = [
    { v: VERTICALS.yatras, image: img(IMAGES.ghats, 1400), text: "Sacred destinations, temple darshans, spiritual journeys and religious experiences.", textHi: "पवित्र स्थल, मंदिर दर्शन, आध्यात्मिक यात्राएँ और धार्मिक अनुभव।", btn: "Explore Yatras", btnHi: "यात्राएँ देखें", cls: "journey-yatras" },
    { v: VERTICALS.experiences, image: img(IMAGES.udaipurLake, 1400), text: "Hill stations, weekend escapes, family holidays, adventures and group travel.", textHi: "हिल स्टेशन, वीकेंड सफ़र, पारिवारिक छुट्टियाँ, एडवेंचर और ग्रुप यात्रा।", btn: "Explore Experiences", btnHi: "एक्सपीरियंस देखें", cls: "journey-exp" },
  ];
  return (
    <div className="journey-grid">
      {cards.map((c) => (
        <Link key={c.v.path} href={c.v.path} className={`journey-card ${c.cls}`}>
          <SmartImage src={c.image} alt={c.v.name} sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="journey-body">
            <span className="journey-kicker">ROAMRAHI</span>
            <h3>{c.v.name.replace("ROAMRAHI ", "")}</h3>
            <p className="journey-tag">{pick(c.v.tagline, c.v.taglineHi)}</p>
            <p>{pick(c.text, c.textHi)}</p>
            <span className="btn btn-gold">{pick(c.btn, c.btnHi)} <ArrowRightIcon size={18} /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* Section 3 – Travel Circle banner */
const CIRCLE_ICONS = [BackpackIcon, UserPlusIcon, HandshakeIcon, UsersIcon, CalendarCheckIcon, HeadphonesIcon];

export function CircleBanner() {
  const { pick } = useLang();
  return (
    <div className="circle-banner">
      <div className="circle-media">
        <SmartImage src={img(IMAGES.groupJeep, 1400)} alt="Group of travellers on a road trip" sizes="(max-width: 900px) 100vw, 45vw" />
        <span className="circle-stamp">{VERTICALS.circle.name}</span>
      </div>
      <div className="circle-copy">
        <span className="eyebrow eyebrow-light">{pick("New · Group travel", "नया · ग्रुप यात्रा")}</span>
        <h2>{VERTICALS.circle.tagline}</h2>
        <p className="circle-hindi">{VERTICALS.circle.hindiLine}</p>
        <p>{pick("Want to travel but don't have a travel partner? Don't wait for everyone else's plans to match yours.", "घूमना है पर कोई साथी नहीं? दूसरों की योजना मिलने का इंतज़ार मत कीजिए।")}</p>
        <p>{pick("Join a group of like-minded travellers, explore beautiful destinations, meet new people and create unforgettable memories together. Whether you are travelling solo or simply want to experience a group trip with new people, ROAMRAHI Travel Circle welcomes you.", "एक जैसी सोच वाले यात्रियों के ग्रुप से जुड़ें, सुंदर जगहें घूमें, नए लोगों से मिलें और साथ मिलकर यादगार पल बनाएँ। आप अकेले आएँ या नए लोगों के साथ ग्रुप ट्रिप का अनुभव लेना चाहें — रोमराही ट्रैवल सर्कल आपका स्वागत करता है।")}</p>
        <ul className="circle-features">
          {CIRCLE_FEATURES.map(([en, hi], i) => {
            const Icon = CIRCLE_ICONS[i];
            return <li key={en}><Icon size={20} /> {pick(en, hi)}</li>;
          })}
        </ul>
        <div className="hero-cta">
          <Link href="/travel-circle" className="btn btn-gold">{pick("Explore Travel Circle", "ट्रैवल सर्कल देखें")}</Link>
          <Link href="/upcoming-trips?category=travel-circle" className="btn btn-ghost-light">{pick("View Upcoming Group Trips", "आगामी ग्रुप ट्रिप देखें")}</Link>
        </div>
      </div>
    </div>
  );
}

/* Section 6 – Activities */
export function ActivitiesStrip({ limit }: { limit?: number }) {
  const { pick } = useLang();
  return (
    <div className="activity-grid">
      {ACTIVITIES.slice(0, limit).map((a) => {
        const Icon = ACTIVITY_ICONS[a.icon];
        return (
          <Link key={a.slug} href={`/activities#${a.slug}`} className="activity-chip">
            <span className="activity-icon"><Icon size={24} /></span>
            <span><strong>{pick(a.name, a.nameHi)}</strong><small>{a.location}</small></span>
          </Link>
        );
      })}
    </div>
  );
}

/* Delhi Tours entry point on the homepage */
export function DelhiToursStrip() {
  const { pick } = useLang();
  const { settings } = useStore();
  return (
    <div className="delhi-strip">
      <Link href="/delhi" className="delhi-feature">
        <SmartImage src={img(IMAGES.indiaGateDay, 1200)} alt="India Gate, New Delhi" sizes="(max-width: 900px) 100vw, 40vw" />
        <div className="delhi-feature-body">
          <span className="eyebrow eyebrow-light">ROAMRAHI EXPERIENCES</span>
          <h3>{pick("Delhi Tours", "दिल्ली टूर")}</h3>
          <p>{pick("Red Fort, Qutub Minar, India Gate, Akshardham, Chandni Chowk and more.", "लाल क़िला, क़ुतुब मीनार, इंडिया गेट, अक्षरधाम, चाँदनी चौक और भी बहुत कुछ।")}</p>
          <span className="btn btn-gold btn-sm">{pick("Explore Delhi Tours", "दिल्ली टूर देखें")} <ArrowRightIcon size={16} /></span>
        </div>
      </Link>
      <ul className="delhi-list">
        {DELHI_TOURS.map((tour) => (
          <li key={tour.slug}>
            <Link href={`/delhi#${tour.slug}`}><strong>{pick(tour.name, tour.nameHi)}</strong><small>{tour.duration}</small>{settings.delhiPrices[tour.slug] ? <FromPrice amount={settings.delhiPrices[tour.slug]} compact /> : null}</Link>
            <WaLink message={packageWaMessage(tour.name)} className="btn btn-wa btn-sm" label={`WhatsApp: ${tour.name}`}><span className="sr-only">WhatsApp</span></WaLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Section 8 – Why choose */
export function WhyChoose() {
  const { pick } = useLang();
  return (
    <ul className="why-list">
      {WHY_CHOOSE.map(([en, hi]) => <li key={en}><CheckCircleIcon size={22} /> {pick(en, hi)}</li>)}
    </ul>
  );
}

/* Section 7 – Customise + Part 11-D Talk to an expert */
export function PlanBand() {
  const { pick, t } = useLang();
  return (
    <div className="plan-band">
      <div className="plan-card plan-custom">
        <span className="eyebrow">{t("customise")}</span>
        <h2>{pick("Your Dates. Your Group. Your Budget.", "आपकी तारीख़। आपका ग्रुप। आपका बजट।")}</h2>
        <p>{pick("Have a destination in mind? Tell us your preferences, and we will help you plan a suitable journey.", "कोई जगह मन में है? अपनी पसंद बताइए, हम आपके लिए सही यात्रा की योजना बनाने में मदद करेंगे।")}</p>
        <Link href="/customise-your-trip" className="btn btn-primary">{pick("Plan My Trip", "मेरी यात्रा बनाएँ")}</Link>
      </div>
      <div className="plan-card plan-expert">
        <span className="eyebrow eyebrow-light">{pick("Talk to a travel expert", "यात्रा विशेषज्ञ से बात करें")}</span>
        <h2>{pick("Not Sure Where to Go? Let's Plan It Together.", "तय नहीं कहाँ जाएँ? चलिए साथ मिलकर तय करते हैं।")}</h2>
        <p>{pick("Share your travel plans, and we will help you explore suitable destinations and travel options.", "अपनी यात्रा की योजना बताइए, हम सही जगह और विकल्प चुनने में मदद करेंगे।")}</p>
        <WaLink message={WA_MESSAGES.expert}>{t("talkTo")}</WaLink>
      </div>
    </div>
  );
}

/* Section 9 – Travel Journal */
export function JournalLatest({ limit = 3 }: { limit?: number }) {
  return <div className="grid grid-3">{BLOGS.slice(0, limit).map((b) => <BlogCard key={b.slug} post={b} />)}</div>;
}

/* Section 10 – Traveller stories: only genuine reviews added by the owner in /admin */
export function TravellerStories() {
  const { reviews } = useStore();
  const { pick, lang } = useLang();
  if (!reviews.items.length) {
    return (
      <div className="stories-empty">
        <CameraIcon size={32} />
        <div>
          <h3>{pick("Our first stories are being written", "हमारी पहली कहानियाँ लिखी जा रही हैं")}</h3>
          <p className="muted">{pick("Genuine traveller photos, experiences and reviews will appear here after our trips begin. We never publish made-up reviews.", "हमारी यात्राएँ शुरू होने के बाद यहाँ यात्रियों की असली तस्वीरें, अनुभव और समीक्षाएँ दिखेंगी। हम कभी बनावटी समीक्षाएँ नहीं छापते।")}</p>
        </div>
        <WaLink message={WA_MESSAGES.general} className="btn btn-outline btn-sm">{pick("Be on our first trip", "हमारी पहली यात्रा में शामिल हों")}</WaLink>
      </div>
    );
  }
  return (
    <div className="grid grid-3">
      {reviews.items.slice(0, 6).map((r) => (
        <blockquote key={r.id} className="card quote">
          {r.photo && <div className="quote-photo"><SmartImage src={r.photo} alt={`${r.name} on ${r.trip}`} /></div>}
          <div className="quote-body">
            <StarIcon size={18} className="quote-mark" />
            <p>“{r.text}”</p>
            <footer>{r.name}<span>{r.trip}{r.date ? ` · ${formatDate(r.date, lang, { month: "short", year: "numeric" })}` : ""}</span></footer>
          </div>
        </blockquote>
      ))}
    </div>
  );
}

export function SafetyNote() {
  const { pick } = useLang();
  return (
    <p className="safety-note"><ShieldCheckIcon size={18} /> {pick("Travel Circle is a travel and community experience — not a dating or matchmaking service.", "ट्रैवल सर्कल एक यात्रा और समुदाय का अनुभव है — यह डेटिंग या मैचमेकिंग सेवा नहीं है।")}</p>
  );
}
