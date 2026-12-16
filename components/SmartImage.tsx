import Image from "next/image";

/**
 * Optimised via next/image for whitelisted hosts; falls back to a lazy
 * <img> for images the admin pastes from any other URL or uploads.
 */
export default function SmartImage({
  src, alt, sizes = "(max-width: 768px) 100vw, 33vw", priority = false, className,
}: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const optimisable = src.startsWith("https://images.unsplash.com/") || (src.startsWith("/") && !src.startsWith("//"));
  if (optimisable) {
    return (
      <Image src={src} alt={alt} fill sizes={sizes} preload={priority} loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined} className={className} style={{ objectFit: "cover" }} />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={className} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
}
