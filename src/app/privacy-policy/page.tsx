import { siteConfig, fullAddress } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbBanner } from "@/components/ui/BreadcrumbBanner";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects personal information.`,
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  const { name, contact } = siteConfig;
  return (
    <>
      <BreadcrumbBanner title={<>Privacy <span>Policy</span></>} crumbs={[{ label: "Privacy Policy" }]} />
      <section className="section" style={{ paddingTop: 120 }}>
        <div className="container">
          <article className="prose legal">
            <p className="legal-note">
              Template content. This policy must be reviewed and adapted by the business (and a legal adviser) to reflect actual data practices and
              the laws that apply in its jurisdiction before the site goes live.
            </p>
            <h2>1. Who we are</h2>
            <p>
              {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides drink &amp; drive and designated driver services. We are based in {fullAddress}. You can
              contact us at {contact.email} or {contact.phone}.
            </p>
            <h2>2. Information we collect</h2>
            <ul>
              <li>Booking details: your full name, contact number, WhatsApp number, pickup location, destination, booking date, preferred pickup time, vehicle type and additional requirements.</li>
              <li>Messages you send through our contact form, email, phone or WhatsApp.</li>
              <li>Basic technical data (such as browser type) collected by our hosting provider for security and performance.</li>
            </ul>
            <h2>3. How we use your information</h2>
            <ul>
              <li>To respond to booking requests, confirm journeys and arrange your driver.</li>
              <li>To contact you about your booking, including changes and delays.</li>
              <li>To answer enquiries and provide customer support.</li>
              <li>To meet legal, accounting and regulatory obligations.</li>
            </ul>
            <h2>4. Sharing your information</h2>
            <p>
              We share booking details only with the driver assigned to your journey and with service providers that help us operate (for example
              hosting, email or messaging providers). We do not sell your personal information.
            </p>
            <h2>5. How long we keep it</h2>
            <p>We keep booking records only as long as needed for the purposes above and to meet legal requirements.</p>
            <h2>6. Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to certain
              uses. To make a request, contact us at {contact.email}.
            </p>
            <h2>7. Cookies</h2>
            <p>This website does not use advertising or tracking cookies. If analytics are added in future, this policy will be updated.</p>
            <h2>8. Changes</h2>
            <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
          </article>
        </div>
      </section>
    </>
  );
}
