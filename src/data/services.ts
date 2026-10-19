import type { Service } from "@/types";

/**
 * Services for Go Safe Home Drivers — titles and descriptions follow the
 * client's website copy (13 Oct 2026). Highlights and benefits only restate
 * points from that copy; confirm any additions with the client.
 */
export const services: Service[] = [
  {
    slug: "drink-and-drive",
    title: "Drink and Drive Service",
    short: "Enjoy your evening without driving after drinking. Book a driver to drive your own vehicle to your destination.",
    image: "/images/services/drink-and-drive.jpg",
    imageAlt: "Customer handing car keys to a professional designated driver beside a modern sedan outside an evening restaurant",
    vehicle: "sedan",
    intro: [
      "Enjoy your evening without driving after drinking. Book a driver to drive your own vehicle to your destination.",
      "Don't drink and drive — call or WhatsApp us and a professional, responsible driver will meet you at the agreed location and drive you home safely in your own vehicle.",
    ],
    highlights: [
      { title: "Available 24/7", text: "Booking requests any time, day or night." },
      { title: "Your Own Vehicle", text: "Driven by our professional driver." },
      { title: "Responsible Drivers", text: "Professional, safety-first driving." },
      { title: "Easy Booking", text: "Phone, WhatsApp or online form." },
    ],
    benefits: [
      "Your own vehicle comes home with you",
      "Avoid the risks of drink driving",
      "Convenient phone and WhatsApp bookings",
      "Colombo and islandwide service arrangements",
    ],
  },
  {
    slug: "night-driver",
    title: "Night Driver Service",
    short: "Need a driver late at night? Contact us to arrange a driver for your journey.",
    image: "/images/services/night-driver.jpg",
    imageAlt: "Professional chauffeur driving through illuminated city streets and highway at night",
    vehicle: "executive",
    intro: [
      "Need a driver late at night? Contact us to arrange a driver for your journey.",
      "Whether you are tired after a long day or would simply rather not drive at night, our driver will drive your own vehicle safely to your destination.",
    ],
    highlights: [
      { title: "Late-Night Journeys", text: "Request a driver at any hour." },
      { title: "Your Own Vehicle", text: "We drive, you relax." },
      { title: "Professional Drivers", text: "Responsible and reliable." },
      { title: "Fare Agreed First", text: "Confirmed before the journey." },
    ],
    benefits: ["Late-night and early-morning journeys", "No tired driving after a long day", "Fare confirmed before the journey", "Subject to driver availability"],
  },
  {
    slug: "personal-driver",
    title: "Personal Driver Service",
    short: "Need a driver for personal appointments, shopping, family visits, or other journeys? Contact us to discuss your requirements.",
    image: "/images/services/personal-driver.jpg",
    imageAlt: "Courteous personal driver holding the car door open for a customer outside city boutiques",
    vehicle: "hybrid",
    intro: [
      "Need a driver for personal appointments, shopping, family visits, or other journeys? Contact us to discuss your requirements.",
      "Our driver drives your own vehicle, so you can travel in comfort and focus on your day.",
    ],
    highlights: [
      { title: "Appointments", text: "Get to your appointments stress-free." },
      { title: "Shopping & Errands", text: "We drive while you shop." },
      { title: "Family Visits", text: "Travel together in your own vehicle." },
      { title: "Your Requirements", text: "Tell us what you need." },
    ],
    benefits: ["Personal appointments", "Shopping trips", "Family visits", "Other journeys on request"],
  },
  {
    slug: "vip-and-corporate",
    title: "VIP and Corporate Driver Service",
    short: "Driver arrangements for VIP customers, business professionals, corporate clients, and special occasions.",
    image: "/images/services/vip-corporate.jpg",
    imageAlt: "Executive chauffeur in suit opening the rear door of a black luxury sedan outside corporate headquarters",
    vehicle: "limo",
    intro: [
      "Driver arrangements for VIP customers, business professionals, corporate clients, and special occasions.",
      "Our professional drivers drive your own vehicle with care, so you can arrive relaxed for business meetings, functions and special events.",
    ],
    highlights: [
      { title: "VIP Customers", text: "Professional, discreet service." },
      { title: "Corporate Clients", text: "Drivers for business needs." },
      { title: "Special Occasions", text: "Arrive and leave in comfort." },
      { title: "Professionalism", text: "One of our core values." },
    ],
    benefits: ["VIP customers", "Business professionals", "Corporate clients", "Special occasions"],
  },
  {
    slug: "hotel-and-event",
    title: "Hotel and Event Driver Service",
    short: "Driver arrangements for hotels, restaurants, parties, and events, subject to availability.",
    image: "/images/services/hotel-event.jpg",
    imageAlt: "Uniformed chauffeur assisting gala event guests into a luxury SUV under the grand hotel entrance at night",
    vehicle: "suv",
    intro: [
      "Driver arrangements for hotels, restaurants, parties, and events, subject to availability.",
      "Hotels, restaurants and event organisers can arrange drivers for their guests, so everyone can enjoy the occasion and still get home safely in their own vehicles.",
    ],
    highlights: [
      { title: "Hotels", text: "Drivers for hotel guests." },
      { title: "Restaurants", text: "Safe journeys after dinner." },
      { title: "Parties & Events", text: "Enjoy the occasion." },
      { title: "Plan Ahead", text: "Subject to driver availability." },
    ],
    benefits: ["Hotels", "Restaurants", "Parties", "Events"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** CLIENT COPY — "Why choose us?" */
export const whyChooseUs = [
  "Professional and responsible drivers",
  "Your own vehicle, driven by our driver",
  "Convenient phone and WhatsApp bookings",
  "Available 24/7 for booking requests",
  "Colombo and islandwide service arrangements",
];

/** CLIENT COPY — "How our service works" */
export const howItWorks = [
  { title: "Contact us", text: "Contact us by phone or WhatsApp." },
  { title: "Share your trip", text: "Share your pickup location and destination." },
  { title: "Confirm", text: "Confirm the fare and booking details." },
  { title: "Meet your driver", text: "Our driver meets you at the agreed location." },
  { title: "Home safely", text: "Our driver drives your vehicle to your destination." },
];
