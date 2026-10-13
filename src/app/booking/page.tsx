import { Clock, Mail, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { telHref, whatsappHref } from "@/lib/utils";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { WhatsAppIcon } from "@/components/ui/Icons";

export const metadata = pageMeta({
  title: "Book a Driver",
  description: "Book a drink & drive or designated driver online, by phone or WhatsApp. Our team confirms availability and the cost.",
  path: "/booking",
});

export default function BookingPage() {
  const { contact } = siteConfig;
  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Book your <span>driver online</span>
          </>
        }
        text="Send your details and we will confirm your driver."
        crumbs={[{ label: "Booking Form" }]}
        image="/images/gshc/steering-dark.jpg"
      />
      <section className="section" style={{ paddingTop: 120 }} id="booking-form" aria-labelledby="bf-title">
        <div className="container detail-layout">
          <div>
            <SectionHeading
              sub="Online Booking"
              id="bf-title"
              title="Book your driver now!"
              desc="Tell us where you are, where you are going and what you drive. Nothing is charged online. For a driver right now, call or WhatsApp us."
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
              <h2 className="widget-title">Good to know</h2>
              <ul className="info-list" style={{ margin: 0, color: "var(--grey)" }}>
                <li>Your booking is confirmed only when we contact you.</li>
                <li>Have your car keys ready for the driver.</li>
                <li>Share a WhatsApp location pin for faster pickups.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
