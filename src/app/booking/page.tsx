import { Clock, Mail, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { telHref, whatsappHref } from "@/lib/utils";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { WhatsAppIcon } from "@/components/ui/Icons";

export const metadata = pageMeta({
  title: "Book Your Driver",
  description:
    "Book a drink and drive driver online, by phone or WhatsApp. Safe, convenient and professional driver service in Colombo and islandwide — hire a driver to take you and your vehicle home.",
  path: "/booking",
});

export default function BookingPage() {
  const { contact } = siteConfig;
  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Book your <span>driver</span>
          </>
        }
        text="Safe, convenient and professional driver service."
        crumbs={[{ label: "Booking Form" }]}
        image="/images/gshc/steering-dark.jpg"
      />
      <section className="section" style={{ paddingTop: 120 }} id="booking-form" aria-labelledby="bf-title">
        <div className="container detail-layout">
          <div>
            <SectionHeading
              sub="Booking Form"
              id="bf-title"
              title="Book your driver today!"
              desc="Need a driver to take you and your vehicle home? Complete the booking form below or contact us directly by phone or WhatsApp."
            />
            <BookingForm tone="light" idPrefix="booking-page" />
          </div>
          <aside className="sidebar" aria-label="Other ways to book">
            <div className="side-widget">
              <h2 className="widget-title">Prefer to talk?</h2>
              <ul className="info-list" style={{ color: "var(--grey)" }}>
                <li style={{ display: "flex", gap: 12 }}>
                  <PhoneCall color="var(--primary)" aria-hidden="true" />
                  <a href={telHref(contact.phoneHref)} style={{ color: "var(--dark)", fontWeight: 600 }}>
                    {contact.phone}
                  </a>
                </li>
                <li style={{ display: "flex", gap: 12 }}>
                  <Mail color="var(--primary)" aria-hidden="true" />
                  <a href={`mailto:${contact.email}`} style={{ color: "var(--dark)", fontWeight: 600, wordBreak: "break-all" }}>
                    {contact.email}
                  </a>
                </li>
                <li style={{ display: "flex", gap: 12 }}>
                  <Clock color="var(--primary)" aria-hidden="true" />
                  <span>{siteConfig.hours.map((h) => `${h.label}: ${h.value}`).join(" · ")}</span>
                </li>
              </ul>
              {siteConfig.booking.enableWhatsApp && (
                <a
                  className="dl-btn btn-wa dl-btn--block"
                  style={{ marginTop: 24 }}
                  href={whatsappHref(contact.whatsapp, `Hello ${siteConfig.name}, I would like to book a driver.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} /> <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
            <div className="side-widget">
              <h2 className="widget-title">Booking instructions</h2>
              <ul className="info-list" style={{ margin: 0, color: "var(--grey)" }}>
                <li>Please provide accurate pickup and destination details.</li>
                <li>Request your booking at least {siteConfig.booking.recommendedNoticeHours} hours in advance whenever possible.</li>
                <li>Your booking will be confirmed only after our team verifies the driver&rsquo;s availability and the agreed-upon fare.</li>
              </ul>
            </div>
            <div className="side-widget">
              <h2 className="widget-title">Service areas</h2>
              <p style={{ margin: 0, color: "var(--grey)" }}>{siteConfig.serviceAreaNote}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
