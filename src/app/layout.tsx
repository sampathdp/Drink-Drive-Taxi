import type { Metadata, Viewport } from "next";
import { Allura, DM_Sans, Space_Grotesk } from "next/font/google";
import "swiper/css";
import "swiper/css/effect-fade";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { shareImage } from "@/lib/seo";
import { jsonLdHtml } from "@/lib/utils";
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
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: `${siteConfig.name} — Drink and Drive Service Sri Lanka`,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Drink and Drive Service Sri Lanka`,
    description: siteConfig.description,
    images: [shareImage],
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = {
  themeColor: siteConfig.colors.primary,
  width: "device-width",
  initialScale: 1,
};

function LocalBusinessJsonLd() {
  if (!siteConfig.structuredData.enabled) return null;
  const { countryCode } = siteConfig.contact.address;
  const business = {
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    alternateName: siteConfig.tradingName,
    slogan: siteConfig.tagline,
    logo: `${siteConfig.url}${siteConfig.logo.src}`,
    image: `${siteConfig.url}${shareImage.url}`,
    priceRange: "From LKR 2,300",
    currenciesAccepted: "LKR",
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
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    description: siteConfig.description,
    taxID: siteConfig.registration.tin,
    knowsAbout: siteConfig.keywords,
  };
  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: `${siteConfig.url}/`,
    name: siteConfig.name,
    alternateName: siteConfig.tradingName,
    inLanguage: "en",
    publisher: { "@id": business["@id"] },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml({ "@context": "https://schema.org", "@graph": [business, website] })} />;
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
