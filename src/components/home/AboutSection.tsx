import Image from "next/image";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TaxiPin } from "@/components/ui/Icons";

function RotatingBadge() {
  return (
    <div className="about-media__badge" data-anim="scale-in" data-anim-delay="500">
      <svg className="about-media__badge-text anim-rotate" style={{ ["--dur" as string]: "15s" }} viewBox="0 0 170 170" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M85,85 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" startOffset="0">
            PROFESSIONAL • RELIABLE • TRUSTED • 24/7 •
          </textPath>
        </text>
      </svg>
      <TaxiPin className="about-media__pin" />
    </div>
  );
}

export function AboutSection() {
  const { founder, contact } = siteConfig;
  const initials = founder.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  return (
    <section className="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about-media">
          <div className="about-media__bar" aria-hidden="true" data-anim="clip-up" data-anim-duration="1.2" />
          <div className="about-media__img about-media__img--1" data-anim="fade-left" data-anim-delay="100" data-anim-duration="2">
            <Image src="/images/gshc/driver-wheel.jpg" alt="Professional driver with hands on the steering wheel" fill sizes="(max-width: 575px) 64vw, 300px" />
          </div>
          <div className="about-media__img about-media__img--2" data-anim="fade-up" data-anim-delay="300" data-anim-duration="2">
            <Image src="/images/gshc/black-car.jpg" alt="Black luxury car in low light" fill sizes="(max-width: 575px) 46vw, 200px" />
          </div>
          <RotatingBadge />
        </div>

        <div>
          <SectionHeading
            sub="About Our Company"
            id="about-title"
            title={<>Enjoy your night — we&rsquo;ll drive you home safely!</>}
            desc={`${siteConfig.name} is a professional drink & drive and designated driver service based in Galle. When you have had a drink, an experienced driver comes to you and drives you home safely in your own vehicle — 24 hours a day, serving Colombo and islandwide.`}
            anim="fade-right"
          />
          <div className="about__founder" data-anim="fade-right" data-anim-delay="300">
            {founder.show && (
              <>
                <div className="about__avatar" aria-hidden="true">
                  {initials}
                </div>
                <div>
                  <p className="about__founder-title">{founder.title}</p>
                  <div className="about__signature">{founder.name}</div>
                </div>
              </>
            )}
            <div className="about__call">
              <div className="about__call-label">Hotline / WhatsApp</div>
              <a className="about__call-number" href={telHref(contact.phoneHref)}>
                {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
