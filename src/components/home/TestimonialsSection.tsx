import { Clock, ShieldCheck, UserRoundCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getGoogleReviews } from "@/lib/google-reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { TestimonialsSlider } from "./TestimonialsSlider";

export const whyItems = [
  { icon: ShieldCheck, title: "Professional", text: "Experienced, well-presented drivers who treat your vehicle with care." },
  { icon: Clock, title: "Reliable 24/7", text: "Day or night, every day — we are there when you need a safe ride home." },
  { icon: UserRoundCheck, title: "Trusted", text: "Your safety is our responsibility, from pickup to your front door." },
];

/** Split section: testimonials (left, dotted map) + Why Choose Us (right, orange). */
export async function TestimonialsSection() {
  const google = await getGoogleReviews();
  const live = google && google.reviews.length > 0 ? google : null;
  const profileUrl = google?.profileUrl || siteConfig.google.profileUrl;
  const linkStyle = { fontWeight: 600, color: "var(--dark)", textDecoration: "underline" } as const;

  return (
    <section className="split-sec" aria-label="Passenger reviews and why choose us">
      <div className="split-sec__dots" aria-hidden="true" />
      <div className="container split-sec__grid">
        <div className="split-sec__left">
          <SectionHeading
            sub="Client Testimonials"
            title={<>What our customers say...</>}
            desc={
              live ? (
                <a href={profileUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                  {live.rating ? `Rated ${live.rating.toFixed(1)} / 5 on Google` : "Reviews on Google"}
                  {live.total ? ` (${live.total} reviews)` : ""}
                </a>
              ) : siteConfig.testimonialsAreSamples && siteConfig.rating.show ? (
                <>
                  <a href={siteConfig.rating.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    {siteConfig.rating.text} ({siteConfig.rating.detail})
                  </a>
                  . The reviews below are samples.
                </>
              ) : (
                <>
                  Real reviews from our customers on{" "}
                  <a href={profileUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    Google
                  </a>
                  .
                </>
              )
            }
          />
          <div data-anim="fade-up" data-anim-delay="200">
            <TestimonialsSlider items={live?.reviews} />
          </div>
          <div className="testi-more" data-anim="fade-up">
            <ButtonLink href={profileUrl} variant="dark" arrow aria-label="View more reviews on our Google profile (opens in a new tab)">
              View more reviews on Google
            </ButtonLink>
          </div>
        </div>
        <div className="split-sec__right">
          <SectionHeading
            tone="on-primary"
            sub="Why Choose Us?"
            title={<>Why choose {siteConfig.shortName}?</>}
            desc="Professional, reliable and trusted — because your safety is our responsibility."
            anim="fade-right"
          />
          <ul className="why-list" data-anim="stagger" data-anim-child="fade-right">
            {whyItems.map((w) => (
              <li key={w.title} data-anim-child>
                <w.icon className="why-list__icon" aria-hidden="true" />
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
