import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref, whatsappHref } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/AnimatedButton";

const { phone, phoneHref, whatsapp } = siteConfig.contact;

/** CLIENT COPY — rates. "Book Now" scrolls to the #book form (BookingSection). */
export function PricingSection() {
  return (
    <section className="section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHeading align="center" sub="Our rates" title="Fair and simple pricing" id="pricing-title" />
        <div className="price-grid" data-anim="stagger">
          <article className="price-card price-card--featured" data-anim-child>
            <h3>Drink &amp; Drive</h3>
            <ul>
              <li>
                <strong>Starting Fare: LKR 2,300</strong> (Covers Colombo 01–15 &amp; surrounding suburbs)
              </li>
              <li>
                <strong>Extra Distance:</strong> LKR 100 per additional km
              </li>
              <li>
                <strong>Waiting Time:</strong> First 15 minutes FREE | LKR 300 for every additional 15 minutes
              </li>
              <li>
                <strong>Note:</strong> Flexible and fair rates tailored to your route.
              </li>
            </ul>
            <div className="price-card__actions">
              <ButtonLink href="#book" block arrow>
                Book Now
              </ButtonLink>
            </div>
          </article>

          <article className="price-card" data-anim-child>
            <h3>Outstation &amp; Long-Distance Trips</h3>
            <ul>
              <li>
                <strong>Fare:</strong> Custom agreed rate based on distance and route
              </li>
              <li>
                <strong>Details:</strong> Available for Colombo, airport drops, weddings, and islandwide journeys.
              </li>
            </ul>
            <div className="price-card__actions">
              <ButtonLink href={whatsappHref(whatsapp, "Hello, I would like a quote for an outstation / long-distance trip.")} variant="whatsapp" block arrow>
                Get a Quote
              </ButtonLink>
            </div>
          </article>

          <article className="price-card" data-anim-child>
            <h3>Personal, VIP &amp; Hourly Chauffeur</h3>
            <ul>
              <li>
                <strong>Fare:</strong> Flexible hourly or full-day packages
              </li>
              <li>
                <strong>Details:</strong> Ideal for business meetings, shopping, events, or full-night arrangements.
              </li>
            </ul>
            <div className="price-card__actions">
              <ButtonLink href={whatsappHref(whatsapp, "Hello, I would like to inquire about a personal / VIP / hourly chauffeur.")} variant="whatsapp" block>
                Inquire Now
              </ButtonLink>
              <ButtonLink href={telHref(phoneHref)} variant="dark" block icon={<Phone size={18} aria-hidden="true" />}>
                Call {phone}
              </ButtonLink>
            </div>
          </article>
        </div>
        <p className="price-note" data-anim="fade-up">
          <strong>Our Promise:</strong> We believe in fair and reasonable pricing. Call or WhatsApp us on <a href={telHref(phoneHref)}>{phone}</a> to discuss your trip—we will
          confirm a fair, mutually agreed fare before your driver arrives.
        </p>
      </div>
    </section>
  );
}
