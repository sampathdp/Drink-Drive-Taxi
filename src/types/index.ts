export type VehicleShape = "sedan" | "executive" | "suv" | "van" | "limo" | "hybrid";
export type VehicleLivery = "taxi" | "black" | "white" | "silver";

export type VehicleCategory = "car" | "suv" | "van" | "luxury" | "hybrid";

export interface Vehicle {
  slug: string;
  name: string;
  category: VehicleCategory;
  shape: VehicleShape;
  livery: VehicleLivery;
  /** e.g. "Toyota Axio, Honda Fit, Suzuki Wagon R" */
  example: string;
  /** typical seats in this vehicle type */
  passengers: number;
  /** e.g. "Auto & manual" */
  transmission: string;
  idealFor: string;
  summary: string;
  description: string[];
  features: string[];
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  image: string;
  imageAlt: string;
  vehicle: VehicleShape;
  intro: string[];
  highlights: { title: string; text: string }[];
  benefits: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating?: number;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  pickup: string;
  dropoff: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  vehicle: string;
  transmission: string;
  service?: string;
  passengers: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string; // ISO
}
