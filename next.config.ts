import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is intentionally off: every page is static marketing content
  // (prerendered via generateStaticParams), and third-party client libraries used
  // for the reference animations (Swiper) read `Date` during render, which
  // Cache Components rejects at prerender time.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old standalone pages now live as sections of /about and /services; blog and fleet were removed.
  redirects() {
    return [
      // Send the old Vercel address to the real domain so search engines see one copy of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "drink-drive-taxi.vercel.app" }],
        destination: "https://gosafehomedrivers.lk/:path*",
        statusCode: 301,
      },
      { source: "/why-choose-us", destination: "/about#why-choose-us", permanent: true },
      { source: "/testimonials", destination: "/about#testimonials", permanent: true },
      { source: "/faq", destination: "/about#faq", permanent: true },
      { source: "/services/:slug", destination: "/services#:slug", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/fleet/:path*", destination: "/", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 60, 70, 75],
    // Google review author photos
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
};

export default nextConfig;
