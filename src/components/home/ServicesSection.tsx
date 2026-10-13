import Image from "next/image";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServicesCarousel } from "./ServicesCarousel";

export function ServicesSection() {
  return (
    <section className="services-sec" aria-labelledby="services-title">
      <div className="services-sec__bg">
        <Image src="/images/gshc/night-bustle.jpg" alt="" fill sizes="100vw" quality={60} />
      </div>
      <div className="services-sec__overlay" />
      <div className="services-sec__band" />
      <div className="container">
        <SectionHeading
          align="center"
          tone="light"
          sub="What we offer"
          id="services-title"
          title={
            <>
              Start your journey with <br />
              {siteConfig.name}!
            </>
          }
          desc={
            <>
              From nights out to weddings and long trips — a professional driver <br />
              takes the wheel of your own vehicle and gets you home safely.
            </>
          }
        />
        <div data-anim="fade-up" data-anim-delay="200">
          <ServicesCarousel label="Our services" slides={services.map((s) => <ServiceCard key={s.slug} service={s} />)} />
        </div>
      </div>
    </section>
  );
}
