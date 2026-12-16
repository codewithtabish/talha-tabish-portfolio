import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Allura } from "next/font/google";
import "./globals.css";
import { Container } from "@/components/site/general/layouts/container";
import { Navbar } from "@/components/site/general/navigations/navbar";
import { Footer } from "@/components/site/general/navigations/footer";

/**
 * Fonts (matched to the site design)
 * - Playfair Display → headlines, logo, quotes (the elegant serif look)
 * - Inter            → body text, nav, buttons, forms (clean and readable)
 * - Allura           → signature only ("Talha Tabish" on the contact page)
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const SITE_URL = "https://talhatabish.com";
const SITE_NAME = "Talha Tabish";
const SITE_DESCRIPTION =
  "Talha Tabish is a software engineer, entrepreneur and creator building digital products, web and mobile applications, and exploring ideas at the intersection of technology, business and innovation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Talha Tabish — Software Engineer · Entrepreneur · Creator",
    template: "%s | Talha Tabish",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "Talha Tabish",
    "software engineer",
    "full-stack developer",
    "web development",
    "mobile app development",
    "SaaS",
    "entrepreneur",
    "Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Talha Tabish — Building Ideas. Engineering Possibilities.",
    description: SITE_DESCRIPTION,
    locale: "en_US",
    // Add /public/og-image.png (1200×630) and it will be picked up here
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talha Tabish — Building Ideas. Engineering Possibilities.",
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7a0c2e", // burgundy accent
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineer & Technology Entrepreneur",
  description: SITE_DESCRIPTION,
  email: "contact@eneena.com",
  address: { "@type": "PostalAddress", addressCountry: "PK" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${allura.variable} h-full scroll-smooth antialiased`}
    >
      <body
        className={`${inter.className} flex min-h-full w-full flex-col overflow-x-clip bg-white text-neutral-900`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Container className="flex-1">
          {children}
          </Container>
      </body>
    </html>
  );
}