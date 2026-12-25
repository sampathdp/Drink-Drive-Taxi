import { siteConfig } from "@/config/site";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export function whatsappHref(number: string, message?: string) {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Absolute production URL with the trailing slash the site serves pages under. */
export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.replace(/\/$/, "")}/`;
}

/** JSON for a <script type="application/ld+json">; escapes "<" so text cannot close the tag. */
export const jsonLdHtml = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
