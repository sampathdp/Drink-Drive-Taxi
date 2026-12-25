import { BadgeCheck, CarFront, HeartHandshake, MapPin, ShieldCheck, Smile, Target, Telescope } from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faq";
import { howItWorks } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { pageMeta } from "@/lib/seo";
import { jsonLdHtml } from "@/lib/utils";
import { getGoogleReviews } from "@/lib/google-reviews";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialCard } from "@/components/home/TestimonialsSlider";
import { CTASection } from "@/components/home/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SideCTA } from "@/components/ui/SideCTA";

export const metadata = pageMeta({
  title: "About Our Designated Drivers in Sri Lanka",
  description: `${siteConfig.name} is a designated driver service in Sri Lanka with offices in Galle and Borella, Colombo. Read our values, reviews and FAQs.`,
  path: "/about",
});

/** CLIENT COPY — mission, vision and commitment */
const mission = [
  { icon: Target, title: "Our Mission", text: "To promote responsible driving and road safety by providing convenient designated driver services." },
  { icon: Telescope, title: "Our Vision", text: "To become a trusted and recognised designated driver service provider in Sri Lanka." },
  { icon: HeartHandshake, title: "Our Commitment", text: "We are committed to providing a convenient booking experience and helping our customers reach their destinations safely." },
];

/** CLIENT COPY — values (titles); descriptions restate the About Us copy */
const values = [
  { icon: ShieldCheck, title: "Safety and Responsibility", text: "Responsible driving helps protect lives and makes our roads safer." },
  { icon: CarFront, title: "Professionalism", text: "Professional, responsible drivers who drive your own vehicle with care." },
  { icon: Smile, title: "Customer Satisfaction", text: "Helping individuals, families, VIP and corporate clients get home safely." },
  { icon: BadgeCheck, title: "Reliability and Convenience", text: "Phone and WhatsApp bookings, available 24/7 for booking requests." },
];

// Offset in-page anchors (/about#faq etc.) so headings are not hidden under the sticky header.
const anchorStyle = { scrollMarginTop: 100 } as const;

export default async function AboutPage() {
  const google = await getGoogleReviews();
  const liveReviews = google?.reviews.length ? google.reviews : null;
  const googleProfileUrl = google?.profileUrl || siteConfig.google.profileUrl;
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
            Your safety is <br />
            <span>our priority</span>
          </>
        }
        text={`${siteConfig.name} — ${siteConfig.tagline}`}
        crumbs={[{ label: "About Us" }]}
      />
      <AboutSection variant="about" />

      {siteConfig.stats.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }} aria-label="Company statistics">
          <div className="container stats">
            {siteConfig.stats.map((s) => (
              <AnimatedCounter key={s.label} {...s} />
            ))}
          </div>
        </section>
      )}

      <section id="mission" className="section" style={anchorStyle} aria-labelledby="mission-title">
        <div className="container">
          <SectionHeading align="center" sub="Who we are" id="mission-title" title="Our mission, vision and commitment" />
          <div className="value-grid" style={{ marginTop: 50 }} data-anim="stagger">
            {mission.map((v) => (
              <div className="value-card" key={v.title} data-anim-child>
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

      <section id="why-choose-us" className="section" style={{ ...anchorStyle, paddingTop: 0 }} aria-labelledby="values-title">
        <div className="container">
          <SectionHeading align="center" sub="Our values" id="values-title" title="What we stand for" />
          <div className="value-grid value-grid--4" style={{ marginTop: 50 }} data-anim="stagger">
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
          <div className="steps steps--5" style={{ marginTop: 50 }} data-anim="stagger">
            {howItWorks.map((s) => (
              <div className="step" key={s.title} data-anim-child>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="locations" className="section" style={{ ...anchorStyle, paddingTop: 0 }} aria-labelledby="locations-title">
        <div className="container">
          <SectionHeading align="center" sub="Our locations" id="locations-title" title="Where to find us" desc={siteConfig.serviceAreaNote} />
          <div className="contact-cards" style={{ marginTop: 50 }} data-anim="stagger">
            {siteConfig.locations.map((l) => (
              <div className="contact-card" key={l.label} data-anim-child>
                <div className="contact-card__icon">
                  <MapPin size={28} aria-hidden="true" />
                </div>
                <div>
                  <h3 style={{ fontSize: 20, margin: "0 0 6px" }}>{l.label}</h3>
                  <p style={{ margin: 0 }}>{l.address}</p>
                </div>
              </div>
            ))}
            <div className="contact-card" data-anim-child>
              <div className="contact-card__icon">
                <BadgeCheck size={28} aria-hidden="true" />
              </div>
              <div>
                <h3 style={{ fontSize: 20, margin: "0 0 6px" }}>Registered Business</h3>
                <p style={{ margin: 0 }}>
                  BR Number: {siteConfig.registration.br}
                  <br />
                  TIN Number: {siteConfig.registration.tin}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section split-sec" style={anchorStyle} aria-labelledby="reviews-title">
        <div className="split-sec__dots" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <SectionHeading align="center" sub="Testimonials" id="reviews-title" title="What our customers say" />
          {!liveReviews && siteConfig.testimonialsAreSamples && (
            <p className="legal-note" style={{ maxWidth: 760, margin: "30px auto 0", textAlign: "center" }}>
              The reviews below are <strong>sample content</strong> for layout purposes and are not from real customers. Real reviews can be read on our{" "}
              <a href={siteConfig.rating.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                Facebook page
              </a>
              .
            </p>
          )}
          <div className="blog-grid" style={{ marginTop: 60, rowGap: 60 }} data-anim="stagger">
            {(liveReviews ?? testimonials).map((t, i) => (
              <div key={`${t.name}-${i}`} data-anim-child>
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
          <div className="testi-more testi-more--center" data-anim="fade-up">
            <ButtonLink href={googleProfileUrl} variant="dark" arrow aria-label="View more reviews on our Google profile (opens in a new tab)">
              View more reviews on Google
            </ButtonLink>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd)} />
    </>
  );
}
