import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { usefulLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { telHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Skyline } from "@/components/ui/Skyline";
import { socialIcons } from "@/components/ui/Icons";

export function Footer() {
  const { contact } = siteConfig;
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-top__clip">
          <div className="container footer-top__wrap">
            <div className="footer-top__left">
              <Logo variant="light" />
              <p className="footer-top__text">
                Don&rsquo;t drink and drive. Call or WhatsApp us today to arrange your journey. {siteConfig.name} – {siteConfig.motto}
              </p>
            </div>
            <div className="footer-top__right">
              <div className="footer-call">
                <PhoneCall size={42} color="#fff" aria-hidden="true" />
                <div>
                  <div className="footer-call__label">Hotline / WhatsApp · 24/7</div>
                  <a href={telHref(contact.phoneHref)} className="footer-call__number">
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-widgets">
        <Skyline className="footer-skyline" />
        <div className="container footer-widgets__grid">
          <section aria-labelledby="fw-hours">
            <h2 className="widget-title" id="fw-hours">
              Working Hours
            </h2>
            <ul className="info-list">
              {siteConfig.hours.map((h) => (
                <li key={h.label}>
                  <div className="info-list__label">{h.label}:</div>
                  <div className="info-list__text">{h.value}</div>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="fw-links">
            <h2 className="widget-title" id="fw-links">
              Useful Links
            </h2>
            <ul className="footer-links">
              {usefulLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/services">All Services ({services.length})</Link>
              </li>
            </ul>
          </section>
          <section aria-labelledby="fw-office">
            <h2 className="widget-title" id="fw-office">
              Our Locations
            </h2>
            <ul className="info-list">
              {siteConfig.locations.map((l) => (
                <li key={l.label}>
                  <div className="info-list__label">{l.label}:</div>
                  <address className="info-list__text" style={{ fontStyle: "normal" }}>
                    {l.address}
                  </address>
                </li>
              ))}
              <li>
                <div className="info-list__label">Email:</div>
                <div className="info-list__text">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
            </ul>
            <ul className="footer-social" aria-label="Social media">
              {siteConfig.social.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      {Icon ? <Icon size={15} /> : s.label[0]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>

      <div className="copyright">
        <div className="container copyright__inner">
          <p>
            © Copyright {year} {siteConfig.name}. All Rights Reserved. · {siteConfig.registration.br}
          </p>
          <ul className="copyright__links">
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
