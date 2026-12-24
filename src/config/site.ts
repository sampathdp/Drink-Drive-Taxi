/**
 * Central business configuration — Go Safe Home Drivers (Drink and drive GSHC).
 *
 * Details marked CLIENT COPY come from the website copy supplied by the client
 * on 13 Oct 2026. Details marked VERIFIED were taken from the business's public
 * Facebook page (facebook.com/p/Drink-and-drive-GSHC-100064494590314) on 12 Oct 2026.
 * Values marked TODO are still unknown — confirm them with the client.
 */

export const siteConfig = {
  /** CLIENT COPY — brand name used on the logo */
  name: "Go Safe Home Drivers",
  /** Short form used in headings ("Why ride with …?") */
  shortName: "Go Safe Home",
  /** VERIFIED — Facebook page name / trading name */
  tradingName: "Drink and drive GSHC",
  /** CLIENT COPY — site slogan */
  tagline: "Your Journey, Our Responsibility.",
  /** CLIENT COPY — secondary slogan */
  motto: "Your Safety Is Our Priority.",
  /** CLIENT COPY — home page intro */
  description:
    "Professional designated driver service in Sri Lanka. Enjoy your night out without worrying about driving home — our driver drives your own vehicle safely to your destination. Phone and WhatsApp bookings 24/7, Colombo and islandwide.",
  /** CLIENT COPY — target SEO keywords */
  keywords: [
    "Drink and Drive",
    "Drink and Drive Service",
    "Professional Driver Service",
    "Safe Driver Service",
    "Night Driver Service",
    "Driver Service Colombo",
    "Hire a Driver in Colombo",
    "Designated Driver Sri Lanka",
    "Driver Service Sri Lanka",
    "Drink and Drive Colombo",
  ],
  /** CLIENT COPY — business registration details (About Us page and footer) */
  registration: {
    br: "BR 260720001",
    tin: "244580750",
  },
  /** Absolute production URL — used for canonical links, sitemap, structured data and Open Graph */
  url: "https://gosafehomedrivers.lk",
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

  announcement: "Drink and drive? We'll drive you home safely! Phone & WhatsApp bookings available 24/7.",

  contact: {
    /** VERIFIED — hotline / WhatsApp from the Facebook cover & intro */
    phone: "078 333 9188",
    /** E.164 for tel: links */
    phoneHref: "+94783339188",
    /** VERIFIED — cover says "Hotline / WhatsApp". International format without "+" */
    whatsapp: "94783339188",
    /** CLIENT — contact email */
    email: "gosafehomedrivers@gmail.com",
    /** CLIENT COPY — head office */
    address: {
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

  /** CLIENT COPY — office locations */
  locations: [
    { label: "Head Office", address: "Galle, Sri Lanka" },
    { label: "Colombo Service Location", address: "Leslie Ranagala Mawatha, Borella, Colombo" },
  ],

  /** CLIENT COPY — "Available 24/7 for booking requests" */
  hours: [
    { label: "Booking requests", value: "24 hours, 7 days" },
    { label: "Phone & WhatsApp", value: "Available 24/7" },
    { label: "Drivers", value: "Subject to availability" },
  ],
  openingHoursSpec: "Mo-Su 00:00-23:59",

  social: [
    { label: "Facebook", href: "https://www.facebook.com/p/Drink-and-drive-GSHC-100064494590314/" },
    { label: "Instagram", href: "https://www.instagram.com/gosafehomedrives" },
    { label: "TikTok", href: "https://www.tiktok.com/@gosafehomedrivers" },
    // TODO — client also lists a Google Business Profile; add the URL once supplied.
  ],

  /** CLIENT COPY — service areas */
  serviceAreas: ["Colombo 01–15", "Greater Colombo & Suburbs", "Western Province", "Galle", "Islandwide"],
  /** CLIENT COPY — home and contact page "Service Areas" section */
  serviceAreaIntro: [
    "Go Safe Home Drivers provides professional Drink and Drive, Designated Driver, Night Driver and Personal Driver Services across Colombo, Galle and throughout Sri Lanka.",
    "Whether you need a driver after a party, a night out, a special event or for a personal journey, our professional drivers are ready to assist you. We provide 24/7 booking services, subject to driver availability.",
  ],
  serviceAreaGroups: [
    {
      title: "Colombo City Areas",
      areas: [
        "Colombo 01 – Fort",
        "Colombo 02 – Slave Island, Union Place",
        "Colombo 03 – Kollupitiya",
        "Colombo 04 – Bambalapitiya",
        "Colombo 05 – Havelock Town, Kirulapone",
        "Colombo 06 – Wellawatte",
        "Colombo 07 – Cinnamon Gardens",
        "Colombo 08 – Borella",
        "Colombo 09 – Dematagoda",
        "Colombo 10 – Maradana",
        "Colombo 11 – Pettah",
        "Colombo 12 – Hulftsdorp",
        "Colombo 13 – Kotahena",
        "Colombo 14 – Grandpass",
        "Colombo 15 – Mattakkuliya, Modara",
      ],
      text: "",
    },
    {
      title: "Greater Colombo & Western Province",
      areas: [
        "Narahenpita",
        "Thimbirigasyaya",
        "Nugegoda",
        "Rajagiriya",
        "Battaramulla",
        "Sri Jayawardenepura Kotte",
        "Pelawatta",
        "Maharagama",
        "Kottawa",
        "Dehiwala",
        "Mount Lavinia",
        "Moratuwa",
        "Wattala",
        "Kelaniya",
        "Kiribathgoda",
        "Kadawatha",
        "Gampaha",
        "Negombo",
        "Panadura",
        "Kalutara",
        // From the client's earlier list
        "Nawala",
        "Pannipitiya",
        "Thalawathugoda",
        "Malabe",
        "Kaduwela",
        "Ratmalana",
        "Ja-Ela",
        "Katunayake",
        "Peliyagoda",
        "Horana",
        "Pamankada",
        "Panchikawatta",
        "Kochchikade",
        "Mutwal",
      ],
      text: "",
    },
    { title: "Galle", areas: [], text: "Galle City and surrounding areas." },
    { title: "Islandwide Driver Service", areas: [], text: "We accept driver service bookings from all parts of Sri Lanka." },
    { title: "Booking Availability", areas: [], text: "24 Hours a Day | 7 Days a Week. Islandwide bookings are arranged subject to driver availability." },
  ],
  serviceAreaNote: "Colombo and islandwide service arrangements, subject to driver availability.",

  /** Facebook rating snapshot (12 Oct 2026). Update or remove if it changes. */
  rating: {
    show: true,
    text: "100% recommend on Facebook",
    detail: "8 reviews",
    href: "https://www.facebook.com/p/Drink-and-drive-GSHC-100064494590314/",
  },

  /**
   * VERIFIED — Google Business Profile "Drink and Drive - Go Safe Home Drivers"
   * (knowledge graph id /g/11nq06wdcn). Reviews are fetched in src/lib/google-reviews.ts.
   */
  google: {
    profileUrl: "https://www.google.com/search?kgmid=/g/11nq06wdcn&q=Drink+and+Drive+-+Go+Safe+Home+Drivers",
    /** Used to look up the Place ID when GOOGLE_PLACE_ID is not set */
    searchQuery: "Drink and Drive - Go Safe Home Drivers",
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
    /** CLIENT COPY — home page slides */
    slides: [
      {
        eyebrow: "Professional Driver Service in Colombo",
        title: "Need a Drink and Drive Driver in Colombo?",
        text: "Looking for a reliable Drink and Drive service in Colombo? Book a professional designated driver to drive your own vehicle safely home after parties, events, dinners or nights out. Available 24/7 across Colombo and selected areas of Sri Lanka.",
        cta: { label: "Book a Driver", href: "/booking" },
        image: "/images/services/night-driver.jpg",
        vehicle: "sedan",
        livery: "silver",
      },
      {
        eyebrow: "Your vehicle. Our professional driver.",
        title: "Designated Driver Service in Colombo",
        text: "Enjoy your journey without driving yourself. Our professional drivers drive your own car to your chosen destination. Ideal for hotel guests, business professionals, private events, weddings and special occasions.",
        cta: { label: "Our Services", href: "/services" },
        image: "/images/services/drink-and-drive.jpg",
        vehicle: "suv",
        livery: "white",
      },
      {
        eyebrow: "Don't drink and drive!",
        title: "Drink and Drive? We'll Drive You Home Safely!",
        text: "Had a night out in Colombo? Don't risk driving after drinking. Book Go Safe Home Drivers and let our responsible professional designated driver drive your own vehicle safely to your destination.",
        cta: { label: "Call 078 333 9188", href: "tel:+94783339188" },
        image: "/images/services/drink-and-drive-ride.jpg",
        vehicle: "executive",
        livery: "black",
      },
    ],
  },

  booking: {
    /**
     * Minimum notice (minutes) enforced for online requests. The client asks for
     * two hours "whenever possible", so that is shown as advice, not enforced.
     */
    minNoticeMinutes: 30,
    /** CLIENT COPY — recommended notice shown to customers */
    recommendedNoticeHours: 2,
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

  /** Testimonials in src/data/testimonials.ts are real Google reviews (copied 13 Oct 2026) */
  testimonialsAreSamples: false,
} as const;

export type SiteConfig = typeof siteConfig;

export const fullAddress = (() => {
  const a = siteConfig.contact.address;
  return [a.street, a.city, a.country].filter(Boolean).join(", ");
})();
