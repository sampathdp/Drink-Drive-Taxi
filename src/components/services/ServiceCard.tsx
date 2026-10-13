import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const href = `/services#${service.slug}`;
  return (
    <article className="service-card">
      <div className="service-card__thumb">
        <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 380px" />
        <div className="service-card__shape-wrap" aria-hidden="true">
          <div className="service-card__shape" />
        </div>
        <div className="service-card__car" aria-hidden="true">
          <VehicleIllustration shape={service.vehicle} livery={service.vehicle === "executive" || service.vehicle === "limo" ? "black" : "white"} />
        </div>
      </div>
      <div className="service-card__body">
        <H className="service-card__title">
          <Link href={href}>{service.title}</Link>
        </H>
        <p className="service-card__text">{service.short}</p>
        <Link href={href} className="tag-link" aria-label={`Read more about ${service.title}`}>
          Read More
        </Link>
      </div>
    </article>
  );
}
