import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";
import { transmissionOptions } from "./validations";
import type { BookingInput } from "./validations";
import { whatsappHref } from "./utils";

/** Builds a pre-filled, URL-encoded WhatsApp booking request. */
export function buildBookingWhatsAppUrl(b: BookingInput, reference?: string) {
  const vehicle = vehicles.find((v) => v.slug === b.vehicle)?.name ?? "Not specified";
  const transmission = transmissionOptions.find((t) => t.value === b.transmission)?.label ?? b.transmission;
  const service = services.find((s) => s.slug === b.service)?.title;
  const lines = [
    `Hello ${siteConfig.name}, I would like to book a driver.`,
    reference ? `Reference: ${reference}` : null,
    "",
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    b.email ? `Email: ${b.email}` : null,
    `Pickup / meet me at: ${b.pickup}`,
    `Drop-off: ${b.dropoff}`,
    `Date: ${b.date}`,
    `Time: ${b.time}`,
    service ? `Service: ${service}` : null,
    `My vehicle: ${vehicle} (${transmission})`,
    `People travelling: ${b.passengers}`,
    b.notes ? `Notes: ${b.notes}` : null,
    "",
    "Please confirm availability and the cost. Thank you!",
  ].filter((l): l is string => l !== null);
  return whatsappHref(siteConfig.contact.whatsapp, lines.join("\n"));
}
