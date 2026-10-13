import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMeta({ title, description, path, image = "/images/backgrounds/page-banner.jpg" }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description, images: [image] },
  };
}
