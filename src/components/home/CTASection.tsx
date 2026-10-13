import Image from "next/image";
import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/AnimatedButton";

export function CTASection() {
  return (
    <section className="cta-sec" aria-labelledby="cta-title">
      <div className="cta-sec__bg bg-texture-dark" aria-hidden="true" />
      <div className="container cta-sec__grid">
        <div data-anim="fade-up">
          <h2 className="cta-sec__title" id="cta-title">
            Need a driver? <span>Don&rsquo;t drink and drive.</span>
            <br /> Book a responsible driver.
          </h2>
          <p className="cta-sec__desc">Call or WhatsApp us today to arrange your journey. Colombo and islandwide service arrangements, subject to driver availability.</p>
          <div className="cta-sec__actions">
            <div className="cta-call">
              <div className="cta-call__icon">
                <PhoneCall size={30} aria-hidden="true" />
              </div>
              <div>
                <div className="cta-call__label">Hotline / WhatsApp</div>
                <a href={telHref(siteConfig.contact.phoneHref)} className="cta-call__number">
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
            <ButtonLink href="/booking" arrow>
              Book Online
            </ButtonLink>
          </div>
        </div>
        <div className="cta-art" aria-hidden="true">
          <div className="cta-art__bar" data-anim="clip-up" data-anim-delay="200" />
          <div className="cta-art__frame" data-anim="clip-left" data-anim-duration="1.2">
            <Image src="/images/gshc/black-car.jpg" alt="" fill sizes="(max-width: 992px) 90vw, 480px" />
          </div>
        </div>
      </div>
    </section>
  );
}
