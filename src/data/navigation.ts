import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
];

export const usefulLinks: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Help Center", href: "/about#faq" },
  { label: "Service Areas", href: "/#service-areas" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-and-conditions" },
  { label: "Contact Us", href: "/contact" },
];

export const topbarLinks: NavItem[] = [
  { label: "Help", href: "/about#faq" },
  { label: "Booking", href: "/booking" },
  { label: "FAQ", href: "/about#faq" },
];
