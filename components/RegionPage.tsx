import PageHero from "./PageHero";
import PackageGrid from "./PackageGrid";
import EnquiryForm from "./EnquiryForm";
import { L, T } from "./Providers";
import { CalendarIcon } from "./Icons";
import type { RegionInfo } from "@/lib/regions";

export default function RegionPage({ region }: { region: RegionInfo }) {
  return (
    <>
      <PageHero title={`${region.name} Tour Packages`} titleHi={`${region.nameHi} टूर पैकेज`}
        text={region.intro} textHi={region.introHi} image={region.image}
        crumb={`${region.name} Tours`} crumbHi={`${region.nameHi} टूर`} />
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow"><L en={region.tagline} hi={region.taglineHi} /></span>
              <h2><L en={`${region.name} packages`} hi={`${region.nameHi} पैकेज`} /></h2>
              <p><CalendarIcon size={16} /> <T k="bestTime" />: {region.bestTime}</p>
            </div>
          </div>
          <ul className="places">{region.places.map((p) => <li key={p}>{p}</li>)}</ul>
          <PackageGrid region={region.key} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="container narrow">
          <h2 className="center"><L en={`Plan your custom ${region.name} trip`} hi={`अपनी ${region.nameHi} यात्रा की योजना बनाएँ`} /></h2>
          <p className="muted center"><T k="bookingHelpText" /></p>
          <div className="card" style={{ padding: "1.6rem" }}><EnquiryForm defaultDestination={region.name} /></div>
        </div>
      </section>
    </>
  );
}
