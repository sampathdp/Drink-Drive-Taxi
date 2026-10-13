import type { Vehicle, VehicleCategory } from "@/types";

/**
 * Vehicle TYPES our drivers handle — the customer's own vehicle.
 * Sample content: confirm with the client which types and transmissions
 * their drivers cover (e.g. manual, heavy vans, left-hand drive).
 */
export const vehicleCategories: { id: VehicleCategory; label: string }[] = [
  { id: "car", label: "Cars" },
  { id: "hybrid", label: "Hybrid & EV" },
  { id: "suv", label: "SUV & Jeep" },
  { id: "van", label: "Vans" },
  { id: "luxury", label: "Luxury" },
];

const TRANSMISSION = "Tell us when booking";

export const vehicles: Vehicle[] = [
  {
    slug: "hatchback-and-compact-car",
    name: "Hatchback & Compact Car",
    category: "car",
    shape: "sedan",
    livery: "white",
    example: "e.g. Suzuki Wagon R, Toyota Vitz, Honda Fit",
    passengers: 4,
    transmission: TRANSMISSION,
    idealFor: "Nights out in town",
    summary: "Small everyday cars driven home safely after dinners, parties and nights out.",
    description: [
      "Compact cars are the most common vehicles we drive. Our driver meets you at your location, takes the wheel of your own car and drives you and your passengers home.",
      "Let us know the make, model and transmission when you book so we can send a suitable driver.",
    ],
    features: ["Your own car, driven by us", "Passengers ride with you", "Door-to-door", "Available 24/7"],
  },
  {
    slug: "sedan",
    name: "Sedan",
    category: "car",
    shape: "sedan",
    livery: "silver",
    example: "e.g. Toyota Axio, Toyota Premio, Honda Grace",
    passengers: 4,
    transmission: TRANSMISSION,
    idealFor: "Dinners & functions",
    summary: "Comfortable saloon cars driven home after functions, dinners and celebrations.",
    description: [
      "Enjoyed a function or a family dinner? Hand us the keys to your sedan and relax in the passenger seat while a professional driver gets everyone home.",
    ],
    features: ["Experienced drivers", "Your car stays with you", "Safe, calm driving", "Late-night pickups"],
  },
  {
    slug: "hybrid-and-electric",
    name: "Hybrid & Electric",
    category: "hybrid",
    shape: "hybrid",
    livery: "white",
    example: "e.g. Toyota Aqua, Toyota Prius, Nissan Leaf",
    passengers: 4,
    transmission: TRANSMISSION,
    idealFor: "Everyday hybrids",
    summary: "Hybrid and electric vehicles handled by drivers familiar with them.",
    description: [
      "Hybrids are among the most popular cars on Sri Lankan roads. Tell us your model when booking so we can match a driver who is comfortable with it.",
    ],
    features: ["Hybrid-aware drivers", "Smooth, efficient driving", "Door-to-door", "Available 24/7"],
  },
  {
    slug: "suv-and-jeep",
    name: "SUV & Jeep",
    category: "suv",
    shape: "suv",
    livery: "black",
    example: "e.g. Toyota Prado, Mitsubishi Montero, Honda Vezel",
    passengers: 7,
    transmission: TRANSMISSION,
    idealFor: "Families & groups",
    summary: "Larger family vehicles driven home with everyone on board.",
    description: [
      "Out with family or friends in your SUV or jeep? Our driver takes you all home together in your own vehicle, so nobody has to arrange a separate ride.",
    ],
    features: ["Room for the whole group", "Your vehicle, our driver", "Long trips on request", "Available 24/7"],
  },
  {
    slug: "van",
    name: "Van & Minibus",
    category: "van",
    shape: "van",
    livery: "white",
    example: "e.g. Toyota KDH, Nissan Caravan",
    passengers: 8,
    transmission: TRANSMISSION,
    idealFor: "Weddings & group trips",
    summary: "Vans and minibuses for group outings, weddings and trips.",
    description: [
      "Planning a group outing, wedding or trip with your own van? Book a driver so everyone can enjoy the occasion and still get home safely.",
      "Please mention the vehicle size and licence category when booking so we can confirm a suitably licensed driver.",
    ],
    features: ["Group outings", "Wedding & event trips", "Day or night", "Confirm licence category"],
  },
  {
    slug: "luxury-car",
    name: "Luxury Car",
    category: "luxury",
    shape: "executive",
    livery: "black",
    example: "e.g. Mercedes-Benz, BMW, Audi",
    passengers: 4,
    transmission: TRANSMISSION,
    idealFor: "VIP & special occasions",
    summary: "Careful, discreet drivers for premium and luxury vehicles.",
    description: [
      "Your premium vehicle deserves a careful driver. Our professional, well-presented drivers handle luxury cars with care for weddings, VIP events and evenings out.",
    ],
    features: ["Smartly dressed drivers", "Careful handling", "Discreet service", "Weddings & VIP events"],
  },
];

export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);
