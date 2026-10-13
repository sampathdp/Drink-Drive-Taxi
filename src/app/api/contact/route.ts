import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

/**
 * POST /api/contact — validates and forwards a contact message to
 * CONTACT_WEBHOOK_URL when configured. Otherwise reports honestly that
 * the message was not delivered.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { company, ...message } = parsed.data;
  if (company) return NextResponse.json({ ok: true, delivered: false });

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    console.info("[contact:development] Message received (not delivered):", { subject: message.subject });
    return NextResponse.json({ ok: true, delivered: false });
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "contact.message", message, receivedAt: new Date().toISOString() }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch (err) {
    console.error("[contact] webhook failed", err);
    return NextResponse.json({ error: "We could not send your message. Please email or call us." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
