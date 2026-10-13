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
          sub="Our services"
          id="services-title"
          title={
            <>
              Start your journey with <br />
              {siteConfig.name}!
            </>
          }
          desc={
            <>
              Drink and drive, night, personal, VIP and corporate, hotel and event driver services — <br />
              a responsible driver drives your own vehicle to your destination.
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
