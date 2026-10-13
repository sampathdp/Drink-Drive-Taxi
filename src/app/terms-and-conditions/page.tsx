import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: `Terms that apply to bookings and journeys with ${siteConfig.name}.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const { name, contact } = siteConfig;
  return (
    <>
      <BreadcrumbBanner title={<>Terms &amp; <span>Conditions</span></>} crumbs={[{ label: "Terms & Conditions" }]} />
      <section className="section" style={{ paddingTop: 120 }}>
        <div className="container">
          <article className="prose legal">
            <p className="legal-note">
              Template content. These terms must be reviewed and completed by the business (and a legal adviser) — including cancellation fees,
              waiting-time charges, payment terms and vehicle damage/insurance responsibilities — before launch.
            </p>
            <h2>1. Bookings</h2>
            <p>
              Submitting the online form, a WhatsApp message or a phone request creates a booking <strong>request</strong>. A booking is confirmed only
              when {name} confirms it to you by phone, email or WhatsApp, including the agreed cost.
            </p>
            <h2>2. Pricing</h2>
            <p>
              Prices are quoted before confirmation and depend on distance, time of day, waiting time and any return travel for the driver. Any additional charges
              will be explained when your booking is confirmed.
            </p>
            <h2>3. Your responsibilities</h2>
            <ul>
              <li>Provide accurate pickup details, contact information and vehicle details (vehicle type, make, model and transmission).</li>
              <li>Ensure your vehicle is roadworthy, legally registered and insured.</li>
              <li>Be ready at the agreed pickup time and location.</li>
              <li>Wear seat belts and follow the driver&rsquo;s reasonable safety instructions.</li>
            </ul>
            <h2>4. Changes and cancellations</h2>
            <p>Please tell us about changes or cancellations as early as possible. Applicable cancellation terms are confirmed with your booking.</p>
            <h2>5. Delays</h2>
            <p>
              We work hard to be on time, but we are not responsible for delays caused by traffic, weather, road closures or other events beyond our
              control.
            </p>
            <h2>6. Your vehicle</h2>
            <p>Our driver will check the vehicle with you before setting off. Please remove valuables and report any existing damage at the start of the trip.</p>
            <h2>7. Contact</h2>
            <p>
              Questions about these terms? Email {contact.email} or call {contact.phone}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
