import "server-only";
import type { Booking } from "@/types";

/**
 * Booking persistence boundary.
 *
 * Swap `getBookingStore()` to return a database-backed implementation
 * (Postgres, Supabase, Airtable, a CRM…) without touching the API route or UI.
 * Email / WhatsApp notifications and an admin dashboard can hook into `save()`.
 */
export interface BookingStore {
  /** True when bookings are durably saved somewhere the business can read them. */
  readonly persistent: boolean;
  readonly label: string;
  save(booking: Booking): Promise<void>;
}

/** Development handler — logs the request on the server and does NOT store it. */
class DevelopmentBookingStore implements BookingStore {
  readonly persistent = false;
  readonly label = "development";
  async save(booking: Booking) {
    console.info("[booking:development] Request received (not stored):", {
      id: booking.id,
      vehicle: booking.vehicle,
      date: booking.date,
      time: booking.time,
      passengers: booking.passengers,
    });
  }
}

/**
 * Forwards the booking as JSON to a server-side webhook (Zapier, Make, n8n,
 * a serverless function, etc.). The URL is read from the environment and
 * never exposed to the browser.
 */
class WebhookBookingStore implements BookingStore {
  readonly persistent = true;
  readonly label = "webhook";
  constructor(
    private url: string,
    private secret?: string,
  ) {}
  async save(booking: Booking) {
    const res = await fetch(this.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(this.secret ? { Authorization: `Bearer ${this.secret}` } : {}),
      },
      body: JSON.stringify({ type: "booking.created", booking }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Booking webhook responded with ${res.status}`);
  }
}

export function getBookingStore(): BookingStore {
  const url = process.env.BOOKING_WEBHOOK_URL;
  if (url) return new WebhookBookingStore(url, process.env.BOOKING_WEBHOOK_SECRET);
  return new DevelopmentBookingStore();
}

export function createBookingId() {
  const rand = crypto.randomUUID().split("-")[0].toUpperCase();
  return `BK-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${rand}`;
}
