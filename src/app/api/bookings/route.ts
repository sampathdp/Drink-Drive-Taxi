import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations";
import { createBookingId, getBookingStore } from "@/lib/booking-store";
import type { Booking } from "@/types";

/**
 * POST /api/bookings — server-side boundary for booking requests.
 * Re-validates the payload, assigns an ID, and hands it to the configured
 * BookingStore. Never reports success unless the store accepted it.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const { company, contactPreference, ...data } = parsed.data;
  // Honeypot filled → silently accept without storing (bots get no signal).
  if (company) {
    return NextResponse.json({ ok: true, id: "BK-IGNORED", persisted: false, mode: "ignored", message: "Thank you." });
  }

  const booking: Booking = {
    id: createBookingId(),
    ...data,
    notes: [data.notes, `Preferred confirmation: ${contactPreference}`].filter(Boolean).join("\n"),
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  const store = getBookingStore();
  try {
    await store.save(booking);
  } catch (err) {
    console.error("[booking] store failed", err);
    return NextResponse.json({ error: "We could not save your request right now. Please call or WhatsApp us instead." }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    id: booking.id,
    persisted: store.persistent,
    mode: store.label,
    message: store.persistent
      ? "Thank you! Our team will contact you shortly to confirm availability and the cost. Your driver is not confirmed until you hear from us."
      : "We checked your booking details, but online bookings are not yet connected to our team.",
  });
}
