import Link from "next/link";
import SmartImage from "./SmartImage";
import { L } from "./Providers";

export default function PageHero({
  title, titleHi, text, textHi, image, crumb, crumbHi,
}: { title: string; titleHi?: string; text?: string; textHi?: string; image?: string; crumb?: string; crumbHi?: string }) {
  return (
    <section className="page-hero">
      {image && <SmartImage src={image} alt="" sizes="100vw" priority />}
      <div className="container">
        <div className="breadcrumb">
          <Link href="/"><L en="Home" hi="होम" /></Link> / <L en={crumb ?? title} hi={crumbHi ?? titleHi} />
        </div>
        <h1><L en={title} hi={titleHi} /></h1>
        {text && <p><L en={text} hi={textHi} /></p>}
      </div>
    </section>
  );
}
