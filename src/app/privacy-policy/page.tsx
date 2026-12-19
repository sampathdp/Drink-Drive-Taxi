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
              hosting, email or messaging providers). We also use Google Analytics and Google Ads, which receive usage data through
              cookies (see section 7). We do not sell your personal information.
            </p>
            <h2>5. How long we keep it</h2>
            <p>We keep booking records only as long as needed for the purposes above and to meet legal requirements.</p>
            <h2>6. Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to certain
              uses. To make a request, contact us at {contact.email}.
            </p>
            <h2>7. Cookies</h2>
            <p>
              Cookies are small text files stored on your device. This website uses cookies and similar technologies, including those provided by Google:
            </p>
            <ul>
              <li>
                <strong>Google Analytics</strong> cookies, to understand how visitors use the website (for example pages viewed, approximate location
                and device type) so that we can improve it.
              </li>
              <li>
                <strong>Google Ads</strong> cookies, to measure how our advertisements perform (such as calls, WhatsApp messages and booking requests
                after an ad click) and to show our ads to people who have previously visited this website.
              </li>
            </ul>
            <p>
              Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. You can turn off
              personalised advertising in{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              , opt out of Google Analytics with the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                Google Analytics opt-out add-on
              </a>
              , and block or delete cookies in your browser settings. See{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                how Google uses information from sites that use its services
              </a>
              .
            </p>
            <h2>8. Changes</h2>
            <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
          </article>
        </div>
      </section>
    </>
  );
}
