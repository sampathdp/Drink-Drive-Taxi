import type { Testimonial } from "@/types";

/**
 * Real customer reviews copied from the Google Business Profile
 * "Drink and Drive - Go Safe Home Drivers" on 13 Oct 2026, newest first.
 * Text is verbatim. Shown when live reviews from the Places API are unavailable
 * (see src/lib/google-reviews.ts). Star ratings are omitted because they were
 * not captured with the copied text.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Pradeep Sandacalum",
    role: "Customer",
    quote:
      "This is the best drink and drive service I have used in Colombo. They are very friendly and do everything we need. The drivers are skilled and disciplined. They came in clean uniforms and drove safely, following the traffic rules. Thank you, go safe home drivers.",
    source: "google",
  },
  {
    name: "Chamaka Jayasinghe",
    role: "Customer",
    quote: "Great experience with Go Safe Home Drivers safe driving and excellent customer service I will definitely use the service again",
    source: "google",
  },
  {
    name: "Sri GAGS",
    role: "Customer",
    quote: "Great drivers. Special thanks to Akash on delivering us safe to home on days we need. 100% recommend for anyone using drink and drive service. 🙏🏻",
    source: "google",
  },
  {
    name: "Shehan Senaratne",
    role: "Customer",
    quote:
      "Ruwan and Akash were excellent drivers, very friendly and easy to communicate with. Would highly recommend if you wanna enjoy having a drink and going home peacefully.",
    source: "google",
  },
  {
    name: "Vishvara Chandrasiri",
    role: "Local Guide",
    quote:
      "🤩 Excellent Drink & Drive service with professional drivers who drive safe and are punctual and reliable. Friendly and well dressed. Highly recommended to anyone. I have been using this service for while now and I am completely satisfied. ♥️♥️",
    source: "google",
  },
  {
    name: "Susinidu Nuwan",
    role: "Customer",
    quote: "The best designated driver service I have used in Sri Lanka. Professional, friendly, and very reliable.",
    source: "google",
  },
  {
    name: "Sashini Hewage",
    role: "Customer",
    quote: "Excellent Drink & Drive service in Colombo. The driver arrived on time and drove my car home safely. Highly recommended",
    source: "google",
  },
  {
    name: "Woshan Herath",
    role: "Customer",
    quote: "Great service and very friendly drivers. I had a ride with Mr. Akash who was a very friendly and professional driver. Highly recommended.",
    source: "google",
  },
  {
    name: "Dudley Akalanka",
    role: "Local Guide",
    quote: "The driver was respectful, well-presented, and drove very carefully. Excellent service from start to finish.",
    source: "google",
  },
  {
    name: "Ishani Rajanayaka",
    role: "Customer",
    quote: "Great service. I called them late at night and the driver arrived quickly. Reached home safely without any issues. Highly recommended.",
    source: "google",
  },
  {
    name: "Thiwanka Sandarenu",
    role: "Customer",
    quote: "Great service with quick response times. The driver was polite, responsible, and made the journey stress-free. Thank you for the excellent service.",
    source: "google",
  },
  {
    name: "Minidu Liyanage",
    role: "Customer",
    quote:
      "Excellent service! The driver was professional, punctual, and very well-mannered. They handled my car with great care and got me home safely. It's the most responsible choice you can make after a night out. 10/10 recommendation!",
    source: "google",
  },
];
