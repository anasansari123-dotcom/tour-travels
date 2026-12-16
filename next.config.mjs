/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  poweredByHeader: false,
  async redirects() {
    // Old URLs from the previous version of the site.
    return [
      { source: "/packages", destination: "/upcoming-trips", permanent: true },
      { source: "/packages/:slug", destination: "/upcoming-trips", permanent: true },
      { source: "/uttarakhand-tours", destination: "/experiences", permanent: true },
      { source: "/himachal-tours", destination: "/experiences", permanent: true },
      { source: "/rajasthan-tours", destination: "/experiences", permanent: true },
      { source: "/blog", destination: "/travel-journal", permanent: true },
      { source: "/blog/:slug", destination: "/travel-journal/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
