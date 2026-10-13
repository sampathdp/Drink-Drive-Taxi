import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { BookingSection } from "@/components/home/BookingSection";
import { EasyBookingSection } from "@/components/home/EasyBookingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Drink & Drive Designated Driver Service in Galle, Sri Lanka` },
  alternates: { canonical: "/" },
};

/** Section order follows the reference "Home Default" layout. */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ServicesSection />
      <BookingSection />
      <EasyBookingSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
