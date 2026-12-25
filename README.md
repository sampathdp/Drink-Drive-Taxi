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
- Google Business Profile URL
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
npm run build      # static site in out/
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

1. The form validates on the client (Zod), then `POST /api/bookings` (`public/api/bookings.php`) re-validates on the server. The form also has a honeypot field.
2. The endpoint emails the booking to `gosafehomedrivers@gmail.com` with PHP `mail()`, from `no-reply@gosafehomedrivers.lk`.
   - If `BOOKING_WEBHOOK_URL` is set, the booking JSON is also POSTed to that URL (Zapier, Make, n8n and so on).
   - The UI says the request was received only if the email or the webhook succeeded. Otherwise the visitor is asked to call or WhatsApp.
3. A booking is never presented as *confirmed*: the copy states that the team will confirm availability and the fare. No prices, payments or availability are invented.
4. **Send via WhatsApp** builds an encoded `wa.me` message containing every booking field.

### Settings (GitHub repository secrets)

| Variable | Purpose |
|---|---|
| `FTP_HOST` / `FTP_USERNAME` / `FTP_PASSWORD` | cPanel FTP account |
| `GOOGLE_PLACES_API_KEY` / `GOOGLE_PLACE_ID` | Live Google reviews, fetched at build time |
| `BOOKING_WEBHOOK_URL` / `BOOKING_WEBHOOK_SECRET` | Where booking requests are forwarded (server-side only) |
| `CONTACT_WEBHOOK_URL` | Where contact-form messages are forwarded |

The contact form is delivered the same way as bookings: by email, plus the webhook if one is set.

## Security and images

- `public/.htaccess` sets the security headers, including a Content-Security-Policy. Third-party scripts such as Google Analytics are blocked until their domains are added there.
- The form endpoints accept same-origin JSON only, and at most 10 submissions per visitor every 10 minutes.
- `scripts/postbuild.mjs` writes resized WebP copies of `public/images` to `out/_img`; `src/lib/image-loader.ts` points `next/image` at them.

## Deployment

`.github/workflows/deploy.yml` builds the static export and uploads it by FTP on every push to `master`, and once a day to refresh Google reviews. Set the repository variable `FTP_SERVER_DIR` if the web root is not `public_html/` relative to the FTP login.

The PHP endpoints do not run under `npm run dev`, so form submission can only be tested on a PHP server.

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
