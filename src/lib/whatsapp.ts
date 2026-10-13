import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";
import type { BookingInput } from "./validations";
import { whatsappHref } from "./utils";

/** Builds a pre-filled, URL-encoded WhatsApp booking request. */
export function buildBookingWhatsAppUrl(b: BookingInput, reference?: string) {
  const vehicle = vehicles.find((v) => v.slug === b.vehicle)?.name ?? "Not specified";
  const service = services.find((s) => s.slug === b.service)?.title;
  const lines = [
    `Hello ${siteConfig.name}, I would like to book a driver.`,
    reference ? `Reference: ${reference}` : null,
    "",
    `Full name: ${b.name}`,
    `Contact number: ${b.phone}`,
    b.whatsapp ? `WhatsApp number: ${b.whatsapp}` : null,
    `Pickup location: ${b.pickup}`,
    `Destination: ${b.dropoff}`,
    `Booking date: ${b.date}`,
    `Preferred pickup time: ${b.time}`,
    service ? `Service: ${service}` : null,
    `Vehicle type: ${vehicle}`,
    b.notes ? `Additional requirements: ${b.notes}` : null,
    "",
    "Please confirm driver availability and the fare. Thank you!",
  ].filter((l): l is string => l !== null);
  return whatsappHref(siteConfig.contact.whatsapp, lines.join("\n"));
}
