import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import SmartImage from "@/components/SmartImage";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { ACTIVITY_ICONS, CalendarIcon, ClockIcon, PinIcon, ShieldCheckIcon, UsersIcon, WalletIcon } from "@/components/Icons";
import { ACTIVITIES } from "@/lib/content";
import Link from "next/link";
import { IMAGES, img, WA_MESSAGES } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/activities",
  title: "Activities & Things To Do – Rafting, Paragliding, Safaris, Camping",
  description: "River rafting in Rishikesh, paragliding in Manali, camel safari in Jaisalmer, jungle safari in Jim Corbett, camping, trekking, boating, heritage walks and food experiences.",
});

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
                    <div><dt><UsersIcon size={17} /> <L en="Age / fitness" hi="उम्र / फ़िटनेस" /></dt><dd>{a.restrictions}</dd></div>
                    <div><dt><WalletIcon size={17} /> <L en="Price" hi="कीमत" /></dt><dd><L en="Price on enquiry" hi="कीमत पूछताछ पर" /></dd></div>
                  </dl>
                  <h3 className="small-h"><ShieldCheckIcon size={17} /> <L en="Safety requirements" hi="सुरक्षा आवश्यकताएँ" /></h3>
                  <ul className="dot-list">{a.safety.map((s) => <li key={s}>{s}</li>)}</ul>
                  <p className="muted small"><L en="Arranged only through a suitable operator, with availability and safety confirmed before booking." hi="केवल उपयुक्त ऑपरेटर के ज़रिए, बुकिंग से पहले उपलब्धता और सुरक्षा की पुष्टि के साथ।" /></p>
                  <div className="form-actions">
                    <WaLink message={WA_MESSAGES.activity(a.name, a.location)} className="btn btn-wa btn-sm">
                      <L en="Enquire / Book on WhatsApp" hi="व्हाट्सऐप पर पूछें / बुक करें" />
                    </WaLink>
                    <Link href={`/contact?destination=${encodeURIComponent(`${a.name} – ${a.location}`)}`} className="btn btn-outline btn-sm"><L en="Send an enquiry" hi="पूछताछ भेजें" /></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
