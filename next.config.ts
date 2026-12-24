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
  // Static export to out/ for PHP-only hosting. Redirects live in public/.htaccess,
  // and the booking/contact endpoints are the PHP files in public/api/.
  output: "export",
  trailingSlash: true,
  // No image optimisation server on static hosting.
  images: { unoptimized: true },
};

export default nextConfig;
