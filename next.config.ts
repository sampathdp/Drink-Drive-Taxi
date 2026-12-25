import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image-sizes.mjs";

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
  poweredByHeader: false,
  // No image optimisation server on static hosting: scripts/postbuild.mjs writes the resized files.
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes, imageSizes },
};

export default nextConfig;
