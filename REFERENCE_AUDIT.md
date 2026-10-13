# Reference Audit — Ridek (Online Taxi Booking WordPress theme)

Reference: https://wp.dynamiclayers.net/ridek/ (Home Default), `/home-modern/`, `/about-us/`, `/service/city-transport/`, `/vehicle/audi-rs6-avant/`.

Method: the public HTML and the theme/plugin stylesheets (`main.min.css`, `ridek-core` widget CSS, Elementor `post-163.css`) were downloaded and read, and the homepage was screenshotted with headless Chrome at 1440px (full page + section crops). Values below come from that CSS unless marked *observed* (screenshot) or *assumed*.

No theme code, logos or photographs were copied. The rebuild uses original code, CC0 photography (see `IMAGE_CREDITS.md`) and original SVG vehicle illustrations.

---

## 1. Design tokens (from `:root` in the page head)

| Token | Value |
|---|---|
| Primary | `#ff9900` (taxi orange-yellow) |
| Dark / dark bg | `#222222` |
| Grey text | `#666666` |
| Light grey | `#b8b8b8` |
| Light bg | `#f4f5f8` |
| Border | `#17172f20` |
| Field bg on dark | `#333333` |
| Shadow sm / lg | `0 8px 16px rgba(0,0,0,.04)` / `0 8px 18px rgba(0,0,0,.1)` |
| Heading font | **Space Grotesk** 400–700 (Google Fonts) |
| Body font | **DM Sans** 400–600 (Google Fonts), 17px / 27px, letter-spacing −0.2px |

Both fonts are on Google Fonts, so the rebuild uses the exact families via `next/font`.

Textures: the dark sections use a fine noise `texture.png`, and the orange panels use a 45° line pattern (`line-pattern.png`, plus `repeating-linear-gradient(45deg…)` in CSS). The rebuild recreates both in CSS/SVG.

Container: 100% wide with 15px gutters, max 540 / 720 / 1170 / **1200px** at 576 / 768 / 992 / 1200 breakpoints.

Section rhythm: **90px** top/bottom padding on desktop and 50px on mobile.

## 2. Header (`header-2` variant)

1. **Top bar**, 40px tall, `#f4f5f8` with a bottom border `#eee`, Space Grotesk 15px grey. Left: an announcement line. Right: Help / Support / FAQ links between vertical borders. Below 992px the left text is hidden.
2. **Mid header**, 23px vertical padding. Logo on the left (max 200px). On the right, 3 info items (phone, email, location): a 40px orange line icon, a 14px grey label, and an 18px bold dark value. Below 1200px these items hide and a burger icon shows.
3. **Navigation bar**, 60px tall, 80% of the container wide and right-aligned. It has an orange background whose left edge is slanted (`clip-path polygon`). It uses `margin-bottom:-30px`, so it **overlaps the top of the hero**.
   - Menu links are white, Space Grotesk 16/600. Hover and current underline is a 2px white bar that grows with `scaleX(0→1)` from the left over 0.3s `cubic-bezier(.45,.1,0,.95)`.
   - Dropdowns are white, 250px wide, with shadow `0 1px 40px rgba(0,0,0,.1)` and items separated by `#eee` lines. They appear with opacity and visibility over 150–200ms linear. Hovering an item turns it orange, indents it 15px and draws a 10px orange dash.
   - On the right: a search icon button and a sidebar (bars) button, each with a white 35% left divider, then a dark **"Book a Taxi"** button, 60px tall.
4. **Sticky header**: a separate fixed bar sits hidden at `translateY(-100%)`. After scrolling, it slides to `translateY(0)` over **1s ease**. It is white at 80% opacity with a 15px backdrop blur and a bottom border `#eee`. It holds the logo, a dark-text menu, search, and an orange 48px "Book a Taxi" button. Because the normal header never changes position, the page does not jump.
5. **Mobile menu** (≤992px): a 400px white drawer slides in from the left (`left:-100% → 0`, 0.3s linear). Submenus expand with +/− toggles. The burger rotates −45°.
6. Extras: a full-width search popup, a dark side panel (`popup-sidebox`, slides in from the right over 0.6s `cubic-bezier(.77,0,.175,1)`), a car **preloader** on a `#222` background, and a custom cursor dot on desktop.

## 3. Hero slider (highest priority)

- Slick slider. Settings from `data-settings`: autoplay **5000ms**, speed **1500ms**, **fade** effect, loop, pause on hover, and **fraction** navigation ("← Prev  1 / 3  Next →").
- Height **650px**. A full-cover background photo of a night city with overlay `rgba(32,20,20,.3)`. Content max 1140px and left-aligned.
- Sub heading: 18px/500, white (*observed* in orange in the screenshot), 15px bottom margin.
- Heading: **56px/60px, 700, −1px tracking**, white, nowrap with a manual line break.
- Description: DM Sans 18/28 in `#ddd`.
- Button: orange, 45px tall, 2px radius. On hover, two dark half-height bars sweep in from opposite corners (`:before` top-left and `:after` bottom-right, widths 0→100%, 0.3s `cubic-bezier(.785,.135,.15,.86)`).
- **Car composition** (`.car-holder`): positioned at `left:50%` and full height. A transparent PNG car is centred vertically. Behind it, a `.shape` box (450px wide, skewed −20°, overflow hidden) holds 3 bars: dark 100px at 80% height, **orange 200px at 100% height**, and dark 100px at 80% height raised 30%. Hidden below 992px.
- **Per-slide animation timeline** (on each activation):
  | Layer | Animation | Duration | Delay |
  |---|---|---|---|
  | Car | `car-animation-right`: translateX(60%)→0, `cubic-bezier(.215,.61,.355,1)` | 1.5s | 0 |
  | Shape bar 2 (orange) | fade in | 1.5s | 0.2s |
  | Shape bar 1 | slide in from bottom (translateY 100%→0) | 1.5s | 0.3s |
  | Shape bar 3 | slide in from top (translateY −100%→0) | 1.5s | 0.5s |
  | Sub heading | `dlFadeInBottom` (y 50→0, opacity) inside an `overflow:hidden` mask | 1s | 1.0s |
  | Heading | same | 1s | 1.3s |
  | Description | same | 1s | 1.6s |
  | Button | same | 1s | 1.9s |
- The navigation box is white, 300px wide, with 2px radius, and sits at the hero's bottom-left. The current number is 42px orange Space Grotesk. Hidden below 767px.

## 4. Homepage section order (Home Default)

1. Hero slider.
2. **About**, 2 columns, 90px padding.
   - Left: a layered image group with an orange skewed parallelogram behind, a large photo that fades in from the left (2s, delay 100ms), a smaller overlapping photo that fades up (delay 300ms), a **circular rotating text badge** (infinite rotate over 15s) with a taxi location pin, and a pin marker.
   - Right: a sub heading with a "///" skewed tri-bar marker, H2 36px, a paragraph, then a row with founder avatar, "Founder – CEO" and signature, plus "Call For Taxi" and the phone in 36px orange.
   - The right column fades in from the right; the founder row follows with a 300ms delay.
3. **Services ("What we offer")**.
   - Background: a photo with a 70% black overlay, plus a `#f4f5f8` band covering the bottom 36.5%, so the cards straddle dark and light.
   - Centred heading in white; it fades up.
   - Carousel: 3 / 2 / 1 per view, autoplay 5000ms, speed 1500ms, dots.
   - Card: 230px photo, 2px radius, shadow `0 1px 5px rgba(0,0,0,.15)`. The bottom-right corner has **3 skewed bars** (orange 80×180 with dark 80×140 and 40×120 at 95% opacity) plus a car cutout overlapping the corner.
   - **Hover**: the bars grow by 20px each, staggered 0.1, 0.2 and 0.3s, over 300ms `cubic-bezier(.165,.85,.45,1)`. The car slides from right/bottom −30px to 0/−35px.
   - Body: white with 30px padding, title 22/700 that turns orange on hover, and a "Read More" tag with a slanted clip-path whose dark fill sweeps left→right.
4. **Online booking**.
   - Background: `#222` with noise texture.
   - Left 20% is an orange panel with the line pattern. The top-right has a light-grey notch, a 400×80 polygon.
   - A faded car image fades in from the left (hidden on tablet and mobile).
   - Form in a 3-column grid of `#333` fields with orange line icons on the left, 17px text, 1px radius. Fields: Name, Phone, Email, Package, Passenger, Start, End, Date, Time. Submit is an orange button, "Book Your Taxi".
5. **Fleet ("Choose taxi to ride!")**.
   - Background `#f4f5f8`. Centred filter tabs, Space Grotesk 17/500 in `#999`, with the active tab in dark. Tabs are separated by 50px grey 2px lines.
   - Three cards per row. The card head has a photo clipped to `polygon(0 0,100% 0,100% 80%,0 40%)` under a 50% dark overlay, with the car cutout centred on top. An orange price flag with a notched corner sits at top-right.
   - Below: title 22/700 centred, a location in uppercase 14px, a spec list with labels left and values right, and a full-width "Book Taxi Now" button.
6. **App promo** ("Get the … Mobile app").
   - Text on the left with 3 inline icon features and store badges.
   - On the right, an illustrated composition (phone mockup, taxi, character, bouncing location pin) over a skyline background. Hidden on tablet and mobile.
7. **Testimonials + Why choose us**, split 50/50.
   - Left: `#f4f5f8` with a dotted world map. It holds a heading and a 1-up testimonial carousel. Each card is white with 40px padding and an orange **slanted quote tag** at top-right. The quote is 20/36 at 500 weight, the avatar is 100px, and dots are square.
   - Right: an orange panel with the line pattern at 30% opacity, white heading, and 3 icon list items at 60px icon size (Safe Guarantee, Fast Pickups, Quick Ride).
8. **CTA**.
   - Background: a `#222` texture panel clipped with a diagonal bottom-right edge, over a light background.
   - "Call us now **book your taxi** for your next ride!" with the highlighted words in orange. Below it, a phone list item and a cut-out person image on the right.
9. **Latest posts** ("News and insights!"). Three cards.
   - The photo zooms 1.05 over 0.5s. A category flag at bottom-left is orange with a notched corner and turns dark on hover.
   - Meta: author and date with orange icons.
   - Title 24/30 Space Grotesk with an orange underline that grows on hover (`background-size 0→100% 3px`).
   - Excerpt, then a "Read More" link with a 25px orange dash before it.
10. **Footer**.
    - **Top strip**: on the left, a dark texture block (67% wide, slanted right edge) with the light logo, a divider and the intro text. On the right, an orange striped "Call For Taxi" block.
    - **4 widget columns**: Working Hours (orange labels), Useful Links, Head Office, and Newsletter (input with a notched corner and an orange slanted button). Widget titles have a two-segment orange underline (15px + 35px).
    - Background: `#222` texture with an illustrated **city skyline** along the bottom, with orange and grey buildings and small taxis.
    - Copyright bar, and an orange square scroll-to-top button.

Home Modern uses the same building blocks in a different order (booking form first, plus a "Ridek Taxi Services!" checklist block). The rebuild follows **Home Default**.

## 5. Scroll and hover animation inventory

- Elementor entrance animations (`fadeInUp`, `fadeInLeft`, `fadeInRight`) trigger once when the element enters the viewport, over about 1.25s. WOW items use a **2000ms** duration with an offset of 200px.
- Theme keyframes: `dlFadeInBottom/Top/Left/Right` move 50px with opacity, and `dlBlurIn*` adds a blur of 20px.
- Infinite animations: `dl-rotate` (badge, 15s) and `dl-bounce` (pin, 2s).
- Hover effects:
  - Button sweeps: two half-height dark bars.
  - Menu underline: scaleX.
  - Service card: the bars grow and the car slides.
  - Blog: image zoom and title underline.
  - Category flag: changes colour.
  - Links: change colour over 0.3s.

## 6. Inner pages

- **Page banner**: 400px tall with a dark photo background. H1 is 46px/600 white, with highlighted words in orange.
  - At the bottom-right, a decorative shape: orange stripes plus a dark texture parallelogram behind them.
  - A white breadcrumb box with shadow sits at `bottom:-30px` and overlaps the next section.
  - Below 992px the banner switches to 100px vertical padding.
- **Service detail**: content on the left (image, paragraphs, a 2×2 feature list, a benefits block, prev/next navigation). On the right, a sidebar with a categories list and a contact CTA.
- **Vehicle detail**: a gallery image, title, description, a feature list and a "Book Taxi Now" button, followed by a "Related Taxis To Ride" grid.
- About Us reuses the About, Services, Testimonials + Why and Drivers blocks.
- Other pages: Drivers, Passenger Reviews, Help & FAQs, Contact, 404, and Blog grid/classic/detail.

## 7. Implementation decisions

| Topic | Decision |
|---|---|
| Framework | Next.js 16.4 App Router (Cache Components enabled by the scaffold), TypeScript, Tailwind v4 for layout utilities, and component CSS in `src/styles/*.css` where pixel precision matters (clip-paths, skews, pseudo-elements). |
| Hero | Swiper (fade effect, 1500ms, autoplay 5000ms, pause on hover) plus a **GSAP timeline per slide** that reproduces the table in §3 exactly. The previous timeline is killed before a new one starts. Under reduced motion, everything appears instantly. |
| Scroll reveals | One `ScrollAnimations` client controller reads `data-anim` attributes rendered by server components. It uses GSAP ScrollTrigger with `once: true`, and wraps everything in `gsap.context` + `matchMedia` for cleanup and reduced motion. Content stays visible if JS fails. |
| Component motion | Motion for React handles the mobile drawer, search popup, side panel, fleet filter transitions, form states and route transitions (`template.tsx`). It never targets elements that GSAP animates. |
| Carousels | Swiper for the hero, services, testimonials and the fleet's related vehicles. |
| Vehicle imagery | The reference uses commercial transparent car PNGs that cannot be reused, and no suitably licensed cutouts were found. The rebuild uses **original SVG vehicle illustrations** (sedan, SUV, van, executive and limousine) in taxi livery. `siteConfig.hero.carImage` accepts a licensed transparent PNG to replace the hero car once the client supplies one. |
| Photography | 26 CC0 Unsplash originals sourced via Wikimedia Commons and stored locally (`public/images`), with no duplicates across sections. |
| Founder block / badge | Driven by the config (name and title). The signature is rendered in a script font, the avatar is initials, and the rotating badge reads "SAFE · RELIABLE · ON TIME" rather than an unverified "20 years experience" claim. |
| App promo | The client has no app, so this becomes a "Book in seconds" block in the same layout, with WhatsApp and Call buttons in place of store badges. |
| Prices | No rates are shown. Price flags read "Get a Quote", and spec lists show capacity instead of fares. |
| Testimonials | Sample content, labelled **"Sample review"** on every card and flagged in the config. |
| Statistics | The reference home has no counters. `AnimatedCounter` exists and renders only when `siteConfig.stats` contains real data (empty by default). |
| Booking | React Hook Form + Zod on the client, re-validated in `POST /api/bookings`. A `BookingStore` adapter defaults to a development handler that logs and returns `stored:false`, and the UI says so honestly. An optional `BOOKING_WEBHOOK_URL` env var forwards bookings server-side. A WhatsApp hand-off builds an encoded message. |
| Preloader / cursor | Both recreated. The preloader is short (it removes itself after hydration). The cursor appears only on fine pointers and respects reduced motion. |

## 8. Not verified / known gaps

- Hero sub-heading colour: the CSS says white but the screenshot shows orange, so orange (as rendered) is used.
- Exact Elementor entrance duration (≈1.25s) is inferred from Elementor defaults; the rebuild uses 1s.
- Dotted world map and footer skyline are recreated as original SVG/CSS art, not traced copies.
- Tablet and mobile behaviour of the reference was taken from its media queries, not from device screenshots of every page.
