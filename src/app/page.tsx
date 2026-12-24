import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { BookingSection } from "@/components/home/BookingSection";
import { PricingSection } from "@/components/home/PricingSection";
import { EasyBookingSection } from "@/components/home/EasyBookingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { ServiceAreas } from "@/components/ui/ServiceAreas";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Drink and Drive Service Colombo – Designated Driver Sri Lanka` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

/** Section order follows the reference "Home Default" layout. */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ServicesSection />
      <PricingSection />
      <BookingSection />
      <EasyBookingSection />
      <TestimonialsSection />
      <ServiceAreas />
      <CTASection />
    </>
  );
}
