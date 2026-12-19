import type { Metadata, Viewport } from "next";
import { Allura, DM_Sans, Space_Grotesk } from "next/font/google";
import "swiper/css";
import "swiper/css/effect-fade";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Cursor, Preloader, ScrollToTop, WhatsAppButton } from "@/components/ui/ClientChrome";
import { ScrollAnimations } from "@/animations/ScrollAnimations";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm-sans", display: "swap" });
const signature = Allura({ subsets: ["latin"], weight: "400", variable: "--font-signature", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Drink and Drive Service Sri Lanka`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  icons: { icon: siteConfig.logo.src, apple: siteConfig.logo.src },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: `${siteConfig.name} — Drink and Drive Service Sri Lanka`,
    description: siteConfig.description,
    images: [{ url: "/images/gshc/night-city-drive.jpg", width: 1600, height: 1200, alt: `${siteConfig.name} — designated driver service` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Drink and Drive Service Sri Lanka`,
    description: siteConfig.description,
    images: ["/images/gshc/night-city-drive.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: siteConfig.colors.primary,
  width: "device-width",
  initialScale: 1,
};

function LocalBusinessJsonLd() {
  if (!siteConfig.structuredData.enabled) return null;
  const { countryCode } = siteConfig.contact.address;
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TaxiService"],
    "@id": `${siteConfig.url}/#business`,
    serviceType: "Drink and drive / designated driver service",
    alternateName: siteConfig.tradingName,
    slogan: siteConfig.tagline,
    image: `${siteConfig.url}${siteConfig.logo.src}`,
    sameAs: siteConfig.social.map((s) => s.href),
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneHref,
    email: siteConfig.contact.email,
    address: [
      { "@type": "PostalAddress", addressLocality: "Galle", addressRegion: "Southern Province", addressCountry: countryCode },
      { "@type": "PostalAddress", streetAddress: "Leslie Ranagala Mawatha, Borella", addressLocality: "Colombo", addressRegion: "Western Province", addressCountry: countryCode },
    ],
    areaServed: [...siteConfig.serviceAreaGroups.flatMap((g) => g.areas), "Galle"]
      .map((name) => ({ "@type": "Place", name }))
      .concat({ "@type": "Country", name: "Sri Lanka" }),
    openingHours: siteConfig.openingHoursSpec,
    description: siteConfig.description,
    taxID: siteConfig.registration.tin,
    knowsAbout: siteConfig.keywords,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} ${signature.variable}`} suppressHydrationWarning>
      <head>
        {/* Flags JS so hero layers can start hidden; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <LocalBusinessJsonLd />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Header />
        {children}
        <Footer />
        <ScrollAnimations />
        <ScrollToTop />
        <WhatsAppButton />
        <Cursor />
      </body>
    </html>
  );
}
