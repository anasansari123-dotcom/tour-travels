import Link from "next/link";
import SmartImage from "./SmartImage";
import { L } from "./Providers";

export default function PageHero({
  title, titleHi, text, textHi, image, crumb, crumbHi, kicker, kickerHi, tone, children,
}: {
  title: string; titleHi?: string; text?: string; textHi?: string; image?: string; crumb?: string; crumbHi?: string;
  kicker?: string; kickerHi?: string; tone?: "yatras" | "experiences" | "circle"; children?: React.ReactNode;
}) {
  return (
    <section className={`page-hero ${tone ? `tone-${tone}` : ""}`}>
      {image && <SmartImage src={image} alt="" sizes="100vw" priority />}
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/"><L en="Home" hi="होम" /></Link> / <L en={crumb ?? title} hi={crumbHi ?? titleHi} />
        </nav>
        {kicker && <span className="hero-kicker"><L en={kicker} hi={kickerHi} /></span>}
        <h1><L en={title} hi={titleHi} /></h1>
        {text && <p><L en={text} hi={textHi} /></p>}
        {children}
      </div>
    </section>
  );
}
