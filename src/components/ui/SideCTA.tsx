import Image from "next/image";
import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { ButtonLink } from "./AnimatedButton";

export function SideCTA() {
  return (
    <div className="side-cta">
      <div className="side-cta__bg" aria-hidden="true">
        <Image src="/images/backgrounds/window.jpg" alt="" fill sizes="360px" />
      </div>
      <div className="side-cta__icon">
        <PhoneCall size={30} aria-hidden="true" />
      </div>
      <h3>Need a ride now?</h3>
      <p>Call our team for availability and quotes.</p>
      <a className="side-cta__phone" href={telHref(siteConfig.contact.phoneHref)}>
        {siteConfig.contact.phone}
      </a>
      <ButtonLink href="/booking" arrow>
        Book Online
      </ButtonLink>
    </div>
  );
}
