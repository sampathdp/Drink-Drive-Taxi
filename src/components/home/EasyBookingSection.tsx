import { Calendar, Clock3, MapPin, MapPinned, Receipt } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref, whatsappHref } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { Skyline } from "@/components/ui/Skyline";
import { TaxiPin, WhatsAppIcon } from "@/components/ui/Icons";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";

/**
 * Same composition as the reference's "Get the mobile app" block. The client
 * has no app, so the CTAs point to the booking form, WhatsApp and phone instead.
 */
export function EasyBookingSection() {
  const features = [
    { icon: MapPinned, title: "Share your pickup & destination!" },
    { icon: Clock3, title: "Available 24/7 for booking requests!" },
    { icon: Receipt, title: "Fare confirmed before you go!" },
  ];
  return (
    <section className="section easy-sec" aria-labelledby="easy-title">
      <div className="container easy-sec__grid">
        <div>
          <SectionHeading
            sub="Online Booking"
            id="easy-title"
            title={<>Book in a minute and start your journey!</>}
            desc={`Contact us by phone or WhatsApp on ${siteConfig.contact.phone}, or book online. Confirm the fare and booking details, and our driver meets you at the agreed location.`}
          />
          <div className="easy-features" data-anim="stagger">
            {features.map((f) => (
              <div className="easy-feature" key={f.title} data-anim-child>
                <div className="easy-feature__icon">
                  <f.icon size={32} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{f.title}</h3>
              </div>
            ))}
          </div>
          <div className="easy-actions" data-anim="fade-up" data-anim-delay="200">
            <ButtonLink href="/booking" arrow>
              Book Online
            </ButtonLink>
            {siteConfig.booking.enableWhatsApp && (
              <ButtonLink href={whatsappHref(siteConfig.contact.whatsapp, `Hello ${siteConfig.name}, I would like to book a driver.`)} variant="whatsapp" icon={<WhatsAppIcon size={18} />}>
                WhatsApp Us
              </ButtonLink>
            )}
            <ButtonLink href={telHref(siteConfig.contact.phoneHref)} variant="dark">
              Call Now
            </ButtonLink>
          </div>
        </div>

        <div className="easy-art" aria-hidden="true">
          <Skyline className="easy-art__skyline" tone="light" />
          <div className="easy-art__car" data-anim="fade-left" data-anim-delay="100" data-anim-duration="2">
            <VehicleIllustration shape="suv" livery="black" />
          </div>
          <div className="easy-art__card" data-anim="fade-up" data-anim-delay="300" data-anim-duration="1.6">
            <div className="easy-art__card-row">
              <MapPin size={16} /> Where are you?
            </div>
            <div className="easy-art__card-row">
              <MapPinned size={16} /> Where to?
            </div>
            <div className="easy-art__card-row">
              <Calendar size={16} /> Date &amp; time
            </div>
            <div className="easy-art__card-btn">Book a Driver</div>
          </div>
          <div className="easy-art__pin anim-bounce">
            <TaxiPin />
          </div>
        </div>
      </div>
    </section>
  );
}
