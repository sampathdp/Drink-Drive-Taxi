import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Image shown when a page is shared on WhatsApp, Facebook and so on. */
export const shareImage = { url: "/images/gshc/og-share.jpg", width: 1200, height: 675, alt: `${siteConfig.name} — designated driver service` };

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const shareTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: shareTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage] },
  };
}
