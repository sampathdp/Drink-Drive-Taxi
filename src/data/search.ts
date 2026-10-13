import { services } from "./services";

export interface SearchEntry {
  title: string;
  href: string;
  type: string;
  keywords: string;
}

export const searchIndex: SearchEntry[] = [
  { title: "Book a Driver", href: "/booking", type: "Page", keywords: "booking reserve driver online form whatsapp drink drive" },
  { title: "About Us", href: "/about", type: "Page", keywords: "company team galle story how it works" },
  { title: "Our Services", href: "/services", type: "Page", keywords: "services drink drive designated driver" },
  { title: "Why Choose Us", href: "/about#why-choose-us", type: "Page", keywords: "safety drivers reliable trusted" },
  { title: "Help & FAQ", href: "/about#faq", type: "Page", keywords: "questions help price cost area insurance vehicle" },
  { title: "Testimonials", href: "/about#testimonials", type: "Page", keywords: "reviews customers" },
  { title: "Contact", href: "/contact", type: "Page", keywords: "phone whatsapp galle colombo hours" },
  ...services.map((s) => ({ title: s.title, href: `/services#${s.slug}`, type: "Service", keywords: s.short })),
];
