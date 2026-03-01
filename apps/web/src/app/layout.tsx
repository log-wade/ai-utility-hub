import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "NextGen Mission Critical — Owner's Rep for Sub-5MW Data Centers",
  description:
    "NextGen Mission Critical provides Owner's Representative services for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds. We're on your side of the table.",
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
    title: "NextGen Mission Critical — Owner's Rep for Sub-5MW Data Centers",
    description:
      "NextGen Mission Critical provides Owner's Representative services for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds. We're on your side of the table.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen Mission Critical — Owner's Rep for Sub-5MW Data Centers",
    description:
      "NextGen Mission Critical provides Owner's Representative services for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds. We're on your side of the table.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
