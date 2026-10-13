import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticRoutes = ["", "/about", "/services", "/booking", "/contact", "/privacy-policy", "/terms-and-conditions"];
  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : r === "/booking" ? 0.9 : 0.7 })),
  ];
}
