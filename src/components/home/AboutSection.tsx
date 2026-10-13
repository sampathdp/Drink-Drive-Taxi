import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whyChooseUs } from "@/data/services";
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
            PROFESSIONAL • RESPONSIBLE • SAFE • 24/7 •
          </textPath>
        </text>
      </svg>
      <TaxiPin className="about-media__pin" />
    </div>
  );
}

/** CLIENT COPY — home intro ("home") and About Us introduction ("about"). */
const copy = {
  home: {
    sub: "Professional Designated Driver Service in Sri Lanka",
    title: <>Drink and drive? We&rsquo;ll drive you home safely!</>,
    desc: [
      "Enjoy your night out without worrying about driving home. Our service provides a professional driver to drive your own vehicle safely to your destination.",
    ],
    listTitle: "Why choose us?",
  },
  about: {
    sub: "About Our Company",
    title: <>Your safety is our priority</>,
    desc: [
      `${siteConfig.name} is a professional designated driver service in Sri Lanka, committed to providing convenient, reliable, and responsible driving solutions.`,
      "We help individuals, families, VIP customers, and corporate clients who need a driver to drive their own vehicle home after a night out, social event, business meeting, or other occasion.",
      "We believe that responsible driving helps protect lives and makes our roads safer. Our goal is to make it easier for customers to choose a safe alternative whenever they do not wish to drive themselves.",
    ],
    listTitle: null,
  },
};

export function AboutSection({ variant = "home" }: { variant?: "home" | "about" }) {
  const { founder, contact } = siteConfig;
  const c = copy[variant];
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
          <SectionHeading sub={c.sub} id="about-title" title={c.title} desc={c.desc[0]} anim="fade-right" />
          {c.desc.slice(1).map((p) => (
            <p key={p.slice(0, 24)} className="about__text" data-anim="fade-right">
              {p}
            </p>
          ))}
          {c.listTitle && (
            <div data-anim="fade-right" data-anim-delay="200">
              <h3 className="about__list-title">{c.listTitle}</h3>
              <ul className="about__list">
                {whyChooseUs.map((item) => (
                  <li key={item}>
                    <CircleCheck size={20} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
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
