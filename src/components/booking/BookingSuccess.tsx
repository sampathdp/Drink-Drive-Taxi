"use client";

import { motion } from "motion/react";
import { CircleCheck, Info, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";

export interface BookingResult {
  ok: true;
  id: string;
  /** true only when the booking was durably handed to a store/webhook */
  persisted: boolean;
  mode: string;
  message: string;
}

export function BookingSuccess({
  result,
  tone,
  whatsappUrl,
  onReset,
}: {
  result: BookingResult;
  tone: "dark" | "light";
  whatsappUrl?: string;
  onReset: () => void;
}) {
  const textColor = tone === "dark" ? "#ddd" : "var(--grey)";
  const headColor = tone === "dark" ? "#fff" : "var(--dark)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      role="status"
      aria-live="polite"
      style={{ marginTop: 40, color: textColor }}
    >
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        {result.persisted ? <CircleCheck size={44} color="#3ccf6e" aria-hidden="true" /> : <Info size={44} color="var(--primary)" aria-hidden="true" />}
        <div>
          <h3 style={{ color: headColor, fontSize: 26, margin: "0 0 8px" }}>{result.persisted ? "Booking request received" : "Your details are valid — please confirm by phone or WhatsApp"}</h3>
          <p style={{ margin: 0 }}>{result.message}</p>
          <p style={{ margin: "10px 0 0", fontFamily: "var(--font-primary)", fontWeight: 600, color: headColor }}>
            Reference: <span style={{ color: "var(--primary)" }}>{result.id}</span>
          </p>
        </div>
      </div>

      {!result.persisted && (
        <div className="form-alert form-alert--info" style={{ marginTop: 24 }}>
          <strong>Online booking is not connected yet.</strong> This request has <strong>not</strong> been stored or sent to our team. To book this
          ride, please call us or send the details via WhatsApp.
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 15, marginTop: 28 }}>
        {whatsappUrl && (
          <a className="dl-btn btn-wa" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> <span>Send details via WhatsApp</span>
          </a>
        )}
        <a className="dl-btn" href={telHref(siteConfig.contact.phoneHref)}>
          <Phone size={18} aria-hidden="true" /> <span>Call {siteConfig.contact.phone}</span>
        </a>
        <button type="button" className="dl-btn dl-btn--white" onClick={onReset}>
          <span>Make another request</span>
        </button>
      </div>
    </motion.div>
  );
}
