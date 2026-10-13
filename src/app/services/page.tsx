import Image from "next/image";
import { BadgeCheck, Clock, Headphones, ShieldCheck } from "lucide-react";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SideCTA } from "@/components/ui/SideCTA";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { BookingSection } from "@/components/home/BookingSection";

export const metadata = pageMeta({
  title: "Our Services",
  description: "Drink & drive service, designated drivers, party and wedding drivers, long trips and airport drops — in your own vehicle, 24/7.",
  path: "/services",
});

const highlightIcons = [Clock, BadgeCheck, ShieldCheck, Headphones];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Driver services for <span>every occasion</span>
          </>
        }
        text="Your car, our professional driver — choose the service that suits your plans."
        crumbs={[{ label: "Our Services" }]}
        image="/images/gshc/bar-night.jpg"
      />
      <section className="section" style={{ paddingTop: 120 }} aria-labelledby="svc-title">
        <div className="container">
          <SectionHeading align="center" sub="What we offer" id="svc-title" title="Our driver services" />
          <div className="blog-grid" style={{ marginTop: 50 }} data-anim="stagger">
            {services.map((s) => (
              <div key={s.slug} data-anim-child>
                <ServiceCard service={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-label="Service details">
        <div className="container detail-layout">
          <div>
            {services.map((service, si) => (
              // scrollMarginTop keeps the heading clear of the sticky header for /services#<slug> links.
              <article className="prose" id={service.slug} key={service.slug} style={{ scrollMarginTop: 100, marginTop: si === 0 ? 0 : 90 }}>
                <div className="detail-hero-img" data-anim="clip-up" data-anim-duration="1.2">
                  <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 992px) 100vw, 760px" />
                </div>
                <h2 data-anim="fade-up">{service.title}</h2>
                {service.intro.map((p) => (
                  <p key={p.slice(0, 20)} data-anim="fade-up">
                    {p}
                  </p>
                ))}
                <div className="highlight-grid" data-anim="stagger">
                  {service.highlights.map((h, i) => {
                    const Icon = highlightIcons[i % highlightIcons.length];
                    return (
                      <div className="highlight-item" key={h.title} data-anim-child>
                        <div className="highlight-item__icon">
                          <Icon size={26} aria-hidden="true" />
                        </div>
                        <div>
                          <h3>{h.title}</h3>
                          <p>{h.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <h3 data-anim="fade-up">Why customers choose it</h3>
                <ul data-anim="fade-up">
                  {service.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 30 }} data-anim="fade-up">
                  <ButtonLink href={`/booking?service=${service.slug}#booking-form`} arrow>
                    Book {service.title}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
          <aside className="sidebar" aria-label="Service categories">
            <div className="side-widget">
              <h2 className="widget-title">Categories</h2>
              <ul className="side-cats">
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={`#${s.slug}`}>
                      {s.title} <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <SideCTA />
          </aside>
        </div>
      </section>
      <BookingSection />
    </>
  );
}
