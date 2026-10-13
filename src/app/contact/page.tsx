import { Mail, MapPin, PhoneCall } from "lucide-react";
import { siteConfig, fullAddress } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { telHref } from "@/lib/utils";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/AnimatedButton";

export const metadata = pageMeta({
  title: "Contact Us",
  description: `Call, email or message ${siteConfig.name}. Find our office address, opening hours and service areas.`,
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Get in <span>touch</span>
          </>
        }
        text="Hotline & WhatsApp 078 333 9188 — available 24/7."
        crumbs={[{ label: "Contact" }]}
        image="/images/gshc/unawatuna-coast.jpg"
      />
      <section className="section" style={{ paddingTop: 120 }} aria-label="Contact details">
        <div className="container contact-cards" data-anim="stagger">
          <div className="contact-card" data-anim-child>
            <div className="contact-card__icon">
              <PhoneCall size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 style={{ fontSize: 20, margin: "0 0 6px" }}>Hotline / WhatsApp</h2>
              <a href={telHref(contact.phoneHref)}>{contact.phone}</a>
            </div>
          </div>
          <div className="contact-card" data-anim-child>
            <div className="contact-card__icon">
              <Mail size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 style={{ fontSize: 20, margin: "0 0 6px" }}>Email Us</h2>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </div>
          <div className="contact-card" data-anim-child>
            <div className="contact-card__icon">
              <MapPin size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 style={{ fontSize: 20, margin: "0 0 6px" }}>Based In</h2>
              <p>{fullAddress}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="contact-form-title">
        <div className="container contact-wrap">
          <div data-anim="fade-left">
            <SectionHeading sub="Send a message" id="contact-form-title" title="We would love to hear from you" anim="" />
            <div style={{ marginTop: 30 }}>
              <ContactForm />
            </div>
          </div>
          <div className="area-panel" data-anim="fade-right">
            <h2>Service areas</h2>
            <p>Based in Galle and serving Colombo and islandwide. Travelling further? Ask us.</p>
            <ul className="area-list">
              {siteConfig.serviceAreas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h3 style={{ color: "#fff", fontSize: 20 }}>Opening hours</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 30px", display: "grid", gap: 6 }}>
              {siteConfig.hours.map((h) => (
                <li key={h.label}>
                  <strong style={{ color: "var(--primary)" }}>{h.label}:</strong> {h.value}
                </li>
              ))}
            </ul>
            <ButtonLink href="/booking" arrow>
              Book a Driver
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
