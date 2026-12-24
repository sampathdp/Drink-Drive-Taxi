import { z } from "zod";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";

const { maxDaysAhead } = siteConfig.booking;

export const vehicleOptions = [
  { value: "any", label: "Vehicle Type" },
  ...vehicles.map((v) => ({ value: v.slug, label: v.name })),
] as const;

const vehicleValues = vehicleOptions.map((v) => v.value) as [string, ...string[]];
const serviceValues = ["", ...services.map((s) => s.slug)] as [string, ...string[]];

const phoneRegex = /^\+?[0-9\s\-().]{7,20}$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function localDateString(d = new Date()) {
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60_000).toISOString().slice(0, 10);
}

/**
 * Shared booking schema — used by the client form and mirrored in public/api/bookings.php.
 * Date checks allow one day of slack on the server so visitors in other time zones
 * are not rejected; the client applies the precise "not in the past" check.
 */
export const bookingSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name.").max(80, "Name is too long."),
    phone: z.string().trim().regex(phoneRegex, "Please enter a valid contact number."),
    whatsapp: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((v) => !v || phoneRegex.test(v), "Please enter a valid WhatsApp number."),
    pickup: z.string().trim().min(3, "Please enter your pickup location.").max(160),
    dropoff: z.string().trim().min(3, "Please enter your destination.").max(160),
    date: z.string().regex(dateRegex, "Please choose a booking date."),
    time: z.string().regex(timeRegex, "Please choose a preferred pickup time."),
    vehicle: z.enum(vehicleValues, { errorMap: () => ({ message: "Please choose your vehicle type." }) }),
    /** Pre-filled from ?service= on the booking page; not shown as a field */
    service: z.enum(serviceValues).optional().default(""),
    notes: z.string().trim().max(1000, "Please keep additional requirements under 1000 characters.").optional().default(""),
    /** Honeypot — must stay empty */
    company: z.string().max(0).optional().default(""),
  })
  .superRefine((val, ctx) => {
    if (val.pickup && val.dropoff && val.pickup.toLowerCase() === val.dropoff.toLowerCase()) {
      ctx.addIssue({ code: "custom", path: ["dropoff"], message: "Destination must differ from pickup location." });
    }
    if (dateRegex.test(val.date)) {
      const picked = Date.parse(val.date + "T00:00:00Z");
      const now = Date.now();
      const dayMs = 86_400_000;
      if (picked < now - 2 * dayMs) {
        ctx.addIssue({ code: "custom", path: ["date"], message: "Pickup date cannot be in the past." });
      } else if (picked > now + (maxDaysAhead + 1) * dayMs) {
        ctx.addIssue({ code: "custom", path: ["date"], message: `Bookings open up to ${maxDaysAhead} days ahead.` });
      }
    }
  });

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingData = z.output<typeof bookingSchema>;

/** Client-only stricter check, run in the form against the visitor's local clock. */
export function isPickupInFuture(date: string, time: string, minNoticeMinutes: number) {
  if (!dateRegex.test(date) || !timeRegex.test(time)) return true;
  const pickup = new Date(`${date}T${time}:00`);
  return pickup.getTime() >= Date.now() + minNoticeMinutes * 60_000;
}

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => !v || phoneRegex.test(v), "Please enter a valid phone number."),
  subject: z.string().trim().min(3, "Please add a subject.").max(120),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(2000),
  company: z.string().max(0).optional().default(""),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

