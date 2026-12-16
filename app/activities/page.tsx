import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SmartImage from "@/components/SmartImage";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { ACTIVITY_ICONS, CalendarIcon, ClockIcon, PinIcon, ShieldCheckIcon, UsersIcon, WalletIcon } from "@/components/Icons";
import { ACTIVITIES } from "@/lib/content";
import { IMAGES, img } from "@/lib/site";
import { formatINR } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Activities & Things To Do – Rafting, Paragliding, Safaris, Camping",
  description: "River rafting in Rishikesh, paragliding in Manali, camel safari in Jaisalmer, jungle safari in Jim Corbett, camping, trekking, boating, heritage walks and food experiences.",
  alternates: { canonical: "/activities" },
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero kicker="ROAMRAHI EXPERIENCES" title="Experiences Worth Exploring" titleHi="अनुभव जो ज़रूर लेने चाहिए" crumb="Activities" crumbHi="एक्टिविटी"
        text="Add an activity to your trip, or ask about one on its own. Each is arranged only through a suitable, authorised operator, with availability and safety confirmed before booking."
        textHi="अपनी यात्रा में कोई एक्टिविटी जोड़ें या अलग से पूछें। हर एक्टिविटी केवल उपयुक्त, अधिकृत ऑपरेटर के साथ, उपलब्धता और सुरक्षा की पुष्टि के बाद कराई जाती है।"
        image={img(IMAGES.paraglidingSky, 1920)} />
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container activity-list">
          {ACTIVITIES.map((a) => {
            const Icon = ACTIVITY_ICONS[a.icon];
            return (
              <article key={a.slug} id={a.slug} className="card activity-card">
                <div className="activity-media"><SmartImage src={a.image} alt={`${a.name} – ${a.location}`} sizes="(max-width: 900px) 100vw, 40vw" /></div>
                <div className="activity-body">
                  <div className="activity-head">
                    <span className="activity-icon"><Icon size={24} /></span>
                    <div>
                      <h2><L en={a.name} hi={a.nameHi} /></h2>
                      <p className="muted"><PinIcon size={15} /> {a.location}</p>
                    </div>
                  </div>
                  <dl className="facts-grid">
                    <div><dt><ClockIcon size={17} /> <L en="Duration" hi="अवधि" /></dt><dd>{a.duration}</dd></div>
                    <div><dt><CalendarIcon size={17} /> <L en="Seasonal availability" hi="मौसमी उपलब्धता" /></dt><dd>{a.season}</dd></div>
                    <div><dt><WalletIcon size={17} /> <L en="Approximate price" hi="अनुमानित कीमत" /></dt><dd>{a.price ? formatINR(a.price) : <L en="Shared on enquiry once confirmed" hi="तय होने पर पूछताछ में बताई जाएगी" />}</dd></div>
                    <div><dt><UsersIcon size={17} /> <L en="Operator" hi="ऑपरेटर" /></dt><dd>{a.operator ?? <L en="Authorised operator confirmed before booking" hi="बुकिंग से पहले अधिकृत ऑपरेटर तय किया जाएगा" />}</dd></div>
                  </dl>
                  <h3 className="small-h"><ShieldCheckIcon size={17} /> <L en="Safety requirements" hi="सुरक्षा आवश्यकताएँ" /></h3>
                  <ul className="dot-list">{a.safety.map((s) => <li key={s}>{s}</li>)}</ul>
                  <WaLink message={`Hello ROAMRAHI, I am interested in ${a.name} in ${a.location}. Please share availability, operator details and price.`} className="btn btn-wa btn-sm">
                    <L en="Enquire on WhatsApp" hi="व्हाट्सऐप पर पूछें" />
                  </WaLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
