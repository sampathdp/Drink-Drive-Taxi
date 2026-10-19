import { siteConfig } from "@/config/site";
import { galleryImages } from "@/data/gallery";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta({
  title: "Gallery",
  description: `Photos of ${siteConfig.name} drivers and event vehicles — professional designated drivers who drive your own vehicle safely in Colombo and islandwide.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Meet our drivers <span>on the road</span>
          </>
        }
        text="Real photos of our professional drivers and the vehicles they look after."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="section" style={{ paddingTop: 120 }} aria-labelledby="gallery-title">
        <div className="container">
          <SectionHeading
            align="center"
            sub="Our gallery"
            id="gallery-title"
            title="Trusted drivers, every journey"
            desc="From late-night drink and drive pickups to weddings and corporate events — a look at our team at work."
          />
          <div style={{ marginTop: 50 }} data-anim="fade-up">
            <GalleryGrid images={galleryImages} />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
