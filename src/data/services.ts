import type { Service } from "@/types";

/**
 * Services for Go Safe Home Drivers. The core service (drink & drive /
 * designated driver, 24/7, in the customer's own vehicle) is verified from
 * the Facebook intro; the other packages are suggested — confirm with the client.
 */
export const services: Service[] = [
  {
    slug: "drink-and-drive",
    title: "Drink & Drive Service",
    short: "Had a drink? Our professional driver drives you home safely in your own car — 24/7.",
    image: "/images/gshc/night-city-drive.jpg",
    imageAlt: "City lights seen from inside a car driving at night",
    vehicle: "sedan",
    intro: [
      "Never risk driving after drinking. Call or message us and a professional driver will meet you at your location, take the wheel of your own vehicle and drive you home safely.",
      "Your car comes home with you, so there is nothing to collect the next morning — and you, your friends and everyone else on the road stay safe.",
    ],
    highlights: [
      { title: "Available 24/7", text: "Day or night, every day of the year." },
      { title: "Your Own Car", text: "We drive your vehicle — it comes home with you." },
      { title: "Experienced Drivers", text: "Safe, reliable and trusted." },
      { title: "Book in Minutes", text: "Call, WhatsApp or book online." },
    ],
    benefits: [
      "No need to leave your car behind overnight",
      "Avoid the risks and penalties of drink driving",
      "Passengers travel home with you",
      "Pickups from hotels, restaurants, bars and private parties",
    ],
  },
  {
    slug: "designated-driver",
    title: "Designated Driver",
    short: "Book a dedicated driver for the evening so everyone can enjoy the occasion.",
    image: "/images/gshc/driver-wheel.jpg",
    imageAlt: "Driver's hand on the steering wheel of a car",
    vehicle: "executive",
    intro: [
      "Planning an evening out? Book a designated driver in advance. Your driver can take you to the venue, wait or return at an agreed time, and bring everyone home in your vehicle.",
      "Ideal for birthdays, office parties, reunions and dinners where you would rather not worry about who is driving.",
    ],
    highlights: [
      { title: "Pre-Booked", text: "Reserve your driver ahead of time." },
      { title: "Flexible Timing", text: "Agree a pickup time that suits you." },
      { title: "Professional", text: "Polite, well-presented drivers." },
      { title: "Peace of Mind", text: "Everyone gets home safely." },
    ],
    benefits: ["Birthdays, reunions and office parties", "Return trips in one booking", "No parking or taxi hassle", "Your car is home by the end of the night"],
  },
  {
    slug: "party-and-night-out",
    title: "Party & Night Out",
    short: "Enjoy the party — we'll be ready to drive you home when the night is over.",
    image: "/images/gshc/bar-night.jpg",
    imageAlt: "Bartenders serving drinks in a busy bar",
    vehicle: "hybrid",
    intro: [
      "Parties, concerts and nights out are more fun when you don't have to stay sober to drive. Send us your location when you're ready to leave and we'll get you and your car home.",
      "Pre-book for big nights such as New Year, Avurudu celebrations or weekend events, when demand is high.",
    ],
    highlights: [
      { title: "Late-Night Pickups", text: "We work while you celebrate." },
      { title: "WhatsApp Location", text: "Share your pin for a quick pickup." },
      { title: "Group Friendly", text: "Friends ride home with you." },
      { title: "Pre-Book Big Nights", text: "Secure a driver in advance." },
    ],
    benefits: ["Clubs, bars, hotels and private parties", "Weekend and holiday bookings", "Friends travel home together", "No car left behind"],
  },
  {
    slug: "weddings-and-events",
    title: "Weddings & Events",
    short: "Drivers for wedding guests, families and VIPs so the celebration ends safely.",
    image: "/images/gshc/wedding-car.jpg",
    imageAlt: "Bride and groom sitting in a car on their wedding day",
    vehicle: "limo",
    intro: [
      "Weddings, homecomings and family functions often go late. Book one or more drivers to get guests and family members home safely in their own vehicles.",
      "Tell us how many vehicles and the expected finishing time, and we will plan the drivers you need.",
    ],
    highlights: [
      { title: "Multiple Drivers", text: "Cover several family vehicles." },
      { title: "Planned Timing", text: "Drivers ready when the event ends." },
      { title: "Well Presented", text: "Smart, courteous drivers." },
      { title: "VIP Care", text: "Discreet service for special guests." },
    ],
    benefits: ["Weddings and homecomings", "Family functions and parties", "Corporate events", "Hotel receptions"],
  },
  {
    slug: "long-trips-and-outstation",
    title: "Long Trips & Outstation",
    short: "Hire a driver for long journeys in your own vehicle — Galle, Colombo and islandwide.",
    image: "/images/gshc/dusk-highway.jpg",
    imageAlt: "Highway seen from a car dashboard at dusk",
    vehicle: "suv",
    intro: [
      "Tired of driving long distances yourself? Hire an experienced driver for trips between Galle, Colombo and other parts of the island while you relax in your own vehicle.",
      "Perfect for family trips, business travel and journeys after a long flight.",
    ],
    highlights: [
      { title: "Islandwide", text: "Trips across Sri Lanka on request." },
      { title: "Relax on the Way", text: "Rest while we drive." },
      { title: "Experienced", text: "Drivers used to long routes." },
      { title: "Agreed Quote", text: "Confirm the cost before you travel." },
    ],
    benefits: ["Galle ⇄ Colombo trips", "Family holidays and pilgrimages", "Business trips", "One-way or return"],
  },
  {
    slug: "airport-drop-and-pickup",
    title: "Airport Drop & Pickup",
    short: "We drive you to or from the airport in your own car — no parking fees, no tired driving.",
    image: "/images/services/airport.jpg",
    imageAlt: "Traveller hurrying through a bright airport terminal",
    vehicle: "van",
    intro: [
      "Heading to Bandaranaike International Airport, or arriving after a long flight? Our driver can take you in your own vehicle, then return it home — or collect you on arrival.",
      "Share your flight details when booking so we can plan the timing.",
    ],
    highlights: [
      { title: "Your Vehicle", text: "Travel in comfort with your own car." },
      { title: "Flight Timing", text: "Plan pickups around your flight." },
      { title: "Car Returned", text: "We can bring the car back home." },
      { title: "Late Arrivals", text: "Available around the clock." },
    ],
    benefits: ["No airport parking costs", "Drive home rested after a flight", "Family and luggage travel together", "Early-morning and late-night flights"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
