# Go Safe Home Drivers — Website (Next.js)

Website for **Go Safe Home Drivers** (Facebook: "Drink and drive GSHC", Galle, Sri Lanka), a 24/7 drink & drive and designated driver service: a professional driver drives the customer home in the customer's own vehicle.

## Client details: verified vs. still needed

Verified from the public Facebook page on 12 Oct 2026, and stored in `src/config/site.ts`:

- Hotline / WhatsApp: 078 333 9188
- Hours: 24/7
- Location: Galle; serving Colombo and islandwide
- Slogan: "Your safety, our responsibility"
- Rating: 100% recommend (8 reviews)
- Logo: black and gold

**Still needed from the client** (marked `TODO` in the config):

- Email address
- Street address
- TikTok and Instagram handles
- Owner or founder name
- Pricing approach
- Transmissions and vehicle types the drivers cover
- Insurance and damage terms
- Permission to reuse their real Facebook reviews
- Original logo file

The layout and motion design are modelled on the Ridek ThemeForest demo; see `REFERENCE_AUDIT.md`.

## Original template notes


A premium, animated taxi booking site. Its layout, motion and interaction design are modelled on the Ridek ThemeForest demo; the reference findings are in `REFERENCE_AUDIT.md`.

All code here is original, and all assets are either CC0 or original. No theme source code, logos or photography were copied.

## Stack

| Concern | Library |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 + component CSS (`src/styles/*.css`) for pixel-precise shapes |
| Scroll / hero motion | GSAP + ScrollTrigger (`src/animations`) |
| Component motion | Motion for React (drawer, overlays, filters, accordions, route transitions) |
| Sliders | Swiper 11 |
| Forms | React Hook Form + Zod (shared schema, re-validated on the server) |
| Icons | lucide-react, plus original SVGs |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Client branding: edit one file

Edit `src/config/site.ts`. It holds the company name, logo, tagline, phone, WhatsApp, email, address, hours, social links, service areas, founder block, hero slides, booking limits, brand colours and verified statistics.

- **Placeholders:** values marked `PLACEHOLDER` are fictional. They use the reserved 555-01xx phone range and `example.com`, and must be replaced before launch.
- **Logo:** put the files in `public/images/brand/` and set `logo.src` and `logo.srcLight`. Until then, an SVG wordmark is generated from the company name.
- **Brand colours:** these are also mirrored as CSS tokens in `src/app/globals.css` (`:root`).
- **Structured data:** set `structuredData.enabled: true` only after real business details are entered. This turns on the `TaxiService` JSON-LD.
- **Statistics:** `stats` is empty by default. The animated counters appear only once verified figures are added.
- **Testimonials:** the reviews in `src/data/testimonials.ts` are **samples** and are labelled as such on the page. Replace them with verified reviews, then set `testimonialsAreSamples: false`.
- **Hero car image:** `hero.carImage` takes a licensed transparent PNG. Without one, the hero uses the original SVG taxi illustration.

Content lives in `src/data/`: `services.ts`, `vehicles.ts`, `blog.ts`, `faq.ts` and `navigation.ts`. The service descriptions, vehicle features (Wi-Fi, child seats and so on) and FAQ answers are sample copy. Confirm each one against what the client actually offers.

## Booking flow (honest by design)

1. The form validates on the client (Zod), then `POST /api/bookings` re-validates on the server. The form also has a honeypot field.
2. The route hands the booking to a `BookingStore` (`src/lib/booking-store.ts`):
   - **Default (development):** the booking is logged on the server and **not stored**. The visitor is told plainly that online booking is not connected yet, and is offered Call and WhatsApp buttons that carry the details pre-filled.
   - **`BOOKING_WEBHOOK_URL` set:** the booking JSON is POSTed to that URL (Zapier, Make, n8n, a serverless function and so on). Only then does the UI say the request was received.
3. A booking is never presented as *confirmed*: the copy states that the team will confirm availability and the fare. No prices, payments or availability are invented.
4. **Send via WhatsApp** builds an encoded `wa.me` message containing every booking field.

To use a database, implement `BookingStore` and return it from `getBookingStore()`. Email/WhatsApp notifications and an admin dashboard can hook in at the same point.

### Environment variables (`.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for canonical links, Open Graph and the sitemap |
| `BOOKING_WEBHOOK_URL` / `BOOKING_WEBHOOK_SECRET` | Where booking requests are forwarded (server-side only) |
| `CONTACT_WEBHOOK_URL` | Where contact-form messages are forwarded |

Without these, the contact form also reports honestly that the message was not delivered.

## Animation system

- **Hero** (`src/animations/hero.ts`): a GSAP timeline per slide that reproduces the reference timings.
  - The car slides in over 1.5s from `translateX(60%)`.
  - Three skewed bars: the orange one fades in, the other two slide in from the bottom and the top.
  - Captions rise out of masks with staggered delays of 1.0, 1.3, 1.6 and 1.9s.
  - Swiper runs a 1500ms cross-fade with a 5s autoplay.
- **Scroll reveals**: server components add `data-anim="fade-up | fade-left | fade-right | scale-in | clip-up | clip-left | stagger | parallax…"`, with optional `data-anim-delay` (ms) and `data-anim-duration` (s).
  - A single `ScrollAnimations` controller turns these into `once` ScrollTriggers inside `gsap.context()`, rebuilt on every route change.
  - Under `prefers-reduced-motion`, nothing is hidden or animated.
  - Without JavaScript, all content stays visible.
- **Separation of libraries:** Motion owns only its own components (drawer, overlays, filter grid, accordion, `template.tsx` page transition). GSAP never animates those elements.

## Pages

`/`, `/about`, `/services`, `/services/[slug]`, `/fleet`, `/fleet/[slug]`, `/booking`, `/why-choose-us`, `/faq`, `/testimonials`, `/blog`, `/blog/[slug]`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, a custom 404, plus `sitemap.xml` and `robots.txt`.

All pages are statically prerendered. The legal pages are templates and must be reviewed by the business before launch.

## Notes

- **Cache Components is disabled** in `next.config.ts`. Swiper reads `Date` during render, which Cache Components rejects at prerender time. The site is fully static either way.
- **Fonts:** Space Grotesk and DM Sans (the reference fonts) are loaded with `next/font/google`, along with Allura for the founder signature. A build needs network access to Google Fonts.
- **Images:** photo credits are in `IMAGE_CREDITS.md` (all CC0). The vehicle illustrations are original SVGs in `src/components/vehicles/`.
