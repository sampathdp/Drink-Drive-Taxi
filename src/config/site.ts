/**
 * Central business configuration — Go Safe Home Drivers (Drink and drive GSHC).
 *
 * Details marked VERIFIED were taken from the business's public Facebook page
 * (facebook.com/p/Drink-and-drive-GSHC-100064494590314) on 12 Oct 2026.
 * Values marked TODO are still unknown — confirm them with the client.
 */

export const siteConfig = {
  /** VERIFIED — brand name used on the logo */
  name: "Go Safe Home Drivers",
  /** Short form used in headings ("Why ride with …?") */
  shortName: "Go Safe Home",
  /** VERIFIED — Facebook page name / trading name */
  tradingName: "Drink and drive GSHC",
  /** VERIFIED — cover image slogan */
  tagline: "Your safety, our responsibility.",
  /** VERIFIED — paraphrased from the Facebook intro */
  description:
    "Professional drink & drive and designated driver service in Sri Lanka. Safe, reliable and experienced drivers available 24/7 — we drive you home safely in your own vehicle. Based in Galle, serving Colombo and islandwide.",
  /** Absolute production URL — used for canonical links, sitemap and Open Graph */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_LK",

  /**
   * Logo. `src` is the dark-background badge from the client's Facebook page
   * (placeholder until the original file is supplied). The header uses the
   * built-in SVG wordmark when `useWordmarkInHeader` is true.
   */
  logo: {
    src: "/images/brand/gshc-logo.jpg",
    width: 720,
    height: 720,
    useWordmarkInHeader: true,
  },

  announcement: "Don't drink and drive — enjoy your night, we'll drive you home in your own car. Available 24/7.",

  contact: {
    /** VERIFIED — hotline / WhatsApp from the Facebook cover & intro */
    phone: "078 333 9188",
    /** E.164 for tel: links */
    phoneHref: "+94783339188",
    /** VERIFIED — cover says "Hotline / WhatsApp". International format without "+" */
    whatsapp: "94783339188",
    /** TODO — no email published on Facebook. Placeholder (reserved domain). */
    email: "info@example.com",
    address: {
      /** TODO — street address not published; Facebook lists the page under Galle */
      street: "",
      city: "Galle",
      region: "Southern Province",
      postalCode: "",
      country: "Sri Lanka",
      countryCode: "LK",
    },
    /** Short label shown in the header */
    areaLabel: "Galle · Colombo · Islandwide",
    mapEmbedUrl: "",
  },

  /** VERIFIED — Facebook shows "Always open" */
  hours: [
    { label: "Every day", value: "Open 24 hours" },
    { label: "Weekends & holidays", value: "Open 24 hours" },
    { label: "Late-night pickups", value: "Available" },
  ],
  openingHoursSpec: "Mo-Su 00:00-23:59",

  social: [
    { label: "Facebook", href: "https://www.facebook.com/p/Drink-and-drive-GSHC-100064494590314/" },
    // TODO — add TikTok / Instagram handles once confirmed by the client.
  ],

  /** VERIFIED — "Serving Colombo & islandwide"; page is listed under Galle */
  serviceAreas: ["Galle", "Colombo", "Southern Province", "Islandwide on request"],

  /** Facebook rating snapshot (12 Oct 2026). Update or remove if it changes. */
  rating: {
    show: true,
    text: "100% recommend on Facebook",
    detail: "8 reviews",
    href: "https://www.facebook.com/p/Drink-and-drive-GSHC-100064494590314/",
  },

  founder: {
    /** TODO — founder/owner name unknown; hidden until provided */
    show: false,
    name: "",
    title: "Founder",
  },

  /** Verified business statistics only. Leave empty to hide the counters. */
  stats: [] as { value: number; suffix?: string; label: string }[],

  hero: {
    /** Optional licensed transparent PNG of a vehicle for the hero. Empty = built-in SVG. */
    carImage: "",
    slides: [
      {
        eyebrow: "Don't drink and drive!",
        title: ["Enjoy your night.", "We'll drive you home!"],
        text: ["A professional driver takes you and your car home safely —", "24 hours a day, 7 days a week."],
        cta: { label: "Book a Driver", href: "/booking" },
        image: "/images/gshc/night-city-drive.jpg",
        vehicle: "executive",
        livery: "black",
      },
      {
        eyebrow: "Your safety, our responsibility!",
        title: ["Your car. Our driver.", "Home safe tonight."],
        text: ["Experienced, trusted drivers for parties, weddings,", "dinners and late nights out."],
        cta: { label: "How It Works", href: "/about" },
        image: "/images/hero/slide-2.jpg",
        vehicle: "suv",
        livery: "white",
      },
      {
        eyebrow: "Galle · Colombo · Islandwide",
        title: ["Professional drivers", "whenever you need one!"],
        text: ["Airport runs, long trips and events —", "we drive your vehicle so you can relax."],
        cta: { label: "Call 078 333 9188", href: "tel:+94783339188" },
        image: "/images/gshc/dusk-highway.jpg",
        vehicle: "sedan",
        livery: "silver",
      },
    ],
  },

  booking: {
    maxPassengers: 8,
    /** Minimum notice (minutes) before pickup for online requests */
    minNoticeMinutes: 30,
    maxDaysAhead: 180,
    enableWhatsApp: true,
  },

  /** Brand colours — sampled from the client logo; mirrored in src/app/globals.css */
  colors: {
    primary: "#efad11",
    dark: "#141414",
    grey: "#666666",
    light: "#f5f4f0",
  },

  /** LocalBusiness JSON-LD (name, phone, city and hours are verified). */
  structuredData: {
    enabled: true,
  },

  /** Testimonials in src/data/testimonials.ts are samples until replaced with verified reviews */
  testimonialsAreSamples: true,
} as const;

export type SiteConfig = typeof siteConfig;

export const fullAddress = (() => {
  const a = siteConfig.contact.address;
  return [a.street, a.city, a.country].filter(Boolean).join(", ");
})();
