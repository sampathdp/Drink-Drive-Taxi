import { BadgeCheck, CalendarDays, CarFront, Clock, ShieldCheck, UserRound } from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faq";
import { testimonials } from "@/data/testimonials";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialCard } from "@/components/home/TestimonialsSlider";
import { CTASection } from "@/components/home/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SideCTA } from "@/components/ui/SideCTA";

export const metadata = pageMeta({
  title: "About Us",
  description: `${siteConfig.name} is a Galle-based drink & drive and designated driver service — we drive you home safely in your own vehicle, 24/7. Why customers choose us, reviews and FAQs.`,
  path: "/about",
});

const steps = [
  { title: "Call or WhatsApp", text: "Contact us on 078 333 9188 or book online with your location and destination." },
  { title: "We confirm", text: "Our team confirms availability, timing and the cost before the driver sets off." },
  { title: "Your driver arrives", text: "A professional driver meets you and takes the wheel of your own vehicle." },
  { title: "Home safe", text: "You, your passengers and your car get home safely — nothing to collect tomorrow." },
];

const values = [
  { icon: ShieldCheck, title: "Safety First", text: "Your safety is our responsibility — careful, sober, experienced drivers on every trip." },
  { icon: UserRound, title: "Professional Drivers", text: "Courteous, well-presented drivers who respect you, your passengers and your vehicle." },
  { icon: Clock, title: "Available 24/7", text: "Late nights, weekends and holidays — we are always open." },
  { icon: CarFront, title: "Your Own Vehicle", text: "We drive your car home, so there is nothing to collect the next morning." },
  { icon: CalendarDays, title: "Easy Booking", text: "Call, WhatsApp or book online — share your location and we will come to you." },
  { icon: BadgeCheck, title: "Clear Pricing", text: "The cost is confirmed before the trip, so there are no surprises." },
];

// Offset in-page anchors (/about#faq etc.) so headings are not hidden under the sticky header.
const anchorStyle = { scrollMarginTop: 100 } as const;

export default function AboutPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.flatMap((g) => g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };

  return (
    <>
      <BreadcrumbBanner
        title={
          <>
            Feel your journey <br />
            with <span>{siteConfig.shortName}!</span>
          </>
        }
        text="Your safety, our responsibility — professional drivers available 24/7."
        crumbs={[{ label: "About Us" }]}
      />
      <AboutSection />

      {siteConfig.stats.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }} aria-label="Company statistics">
          <div className="container stats">
            {siteConfig.stats.map((s) => (
              <AnimatedCounter key={s.label} {...s} />
            ))}
          </div>
        </section>
      )}

      <section id="why-choose-us" className="section" style={anchorStyle} aria-labelledby="values-title">
        <div className="container">
          <SectionHeading align="center" sub="Why choose us" id="values-title" title="What makes our service different" />
          <div className="value-grid" style={{ marginTop: 50 }} data-anim="stagger">
            {values.map((v, i) => (
              <div className="value-card" key={v.title} data-anim-child>
                <span className="value-card__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <div className="value-card__icon">
                  <v.icon size={32} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHeading align="center" sub="How it works" id="how-title" title="How our service works" />
          <div className="steps" style={{ marginTop: 50 }} data-anim="stagger">
            {steps.map((s) => (
              <div className="step" key={s.title} data-anim-child>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section split-sec" style={anchorStyle} aria-labelledby="reviews-title">
        <div className="split-sec__dots" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <SectionHeading align="center" sub="Testimonials" id="reviews-title" title="What our customers say" />
          {siteConfig.testimonialsAreSamples && (
            <p className="legal-note" style={{ maxWidth: 760, margin: "30px auto 0", textAlign: "center" }}>
              The reviews below are <strong>sample content</strong> for layout purposes and are not from real customers. Real reviews can be read on our{" "}
              <a href={siteConfig.rating.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                Facebook page
              </a>
              .
            </p>
          )}
          <div className="blog-grid" style={{ marginTop: 60, rowGap: 60 }} data-anim="stagger">
            {testimonials.map((t) => (
              <div key={t.name} data-anim-child>
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section" style={anchorStyle} aria-labelledby="faq-title">
        <div className="container">
          <SectionHeading align="center" sub="Help & FAQ's" id="faq-title" title="Everything you need to know" />
          <div className="detail-layout" style={{ marginTop: 50 }}>
            <div>
              {faqs.map((g, gi) => (
                <div className="faq-group" key={g.category} data-anim="fade-up">
                  <h3 className="faq-group__title">{g.category}</h3>
                  <FaqAccordion items={g.items} defaultOpen={gi === 0 ? 0 : null} />
                </div>
              ))}
            </div>
            <aside className="sidebar" aria-label="Contact">
              <SideCTA />
            </aside>
          </div>
        </div>
      </section>

      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
