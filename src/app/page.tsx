import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { BookingSection } from "@/components/home/BookingSection";
import { PricingSection } from "@/components/home/PricingSection";
import { EasyBookingSection } from "@/components/home/EasyBookingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { ServiceAreas } from "@/components/ui/ServiceAreas";

const title = "Drink and Drive Service Colombo | Go Safe Home Drivers";
const description = "24/7 drink and drive service in Colombo and islandwide. A professional designated driver takes you home in your own vehicle. Call or WhatsApp 078 333 9188.";

export const metadata: Metadata = {
  ...pageMeta({ title, description, path: "/" }),
  title: { absolute: title },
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
