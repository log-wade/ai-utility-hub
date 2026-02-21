import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Navigation } from "@nextgen/ui/navigation";
import { ElevenLabsWidget } from "@/components/elevenlabs-widget";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

const defaultDescription =
  "NextGen Mission Critical provides Owner's Representative services for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds. We're on your side of the table.";

const defaultTitle = "NextGen Mission Critical — Owner's Rep for Sub-5MW Data Centers";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  keywords: [
    "Owner's Representative",
    "sub-5MW data center",
    "data center construction",
    "edge data center",
    "AI inference infrastructure",
    "commissioning",
    "site selection",
    "design oversight",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "NextGen Mission Critical",
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NextGen Mission Critical",
  url: siteUrl,
  logo: `${siteUrl}/logo-icon.png`,
  description: "Owner's Representative for sub-5MW data centers. Full lifecycle oversight from site selection through commissioning for edge, AI inference, and enterprise operators.",
  foundingDate: "2026",
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background-primary"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navigation />
        <div id="main" className="pt-14 sm:pt-[72px]" role="main">
          {children}
        </div>
        <Footer />
        <Analytics />
        <ElevenLabsWidget />
      </body>
    </html>
  );
}
