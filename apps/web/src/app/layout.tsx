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
  title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
  description:
    "NextGen Mission Critical is the Owner's Representative for mission-critical data centers. Full-lifecycle project precision from site selection through commissioning. Every Megawatt Matters.",
  keywords: [
    "Owner's Representative",
    "mission-critical data center",
    "data center construction",
    "data center owner's representative",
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
    title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
    description:
      "NextGen Mission Critical is the Owner's Representative for mission-critical data centers. Full-lifecycle project precision from site selection through commissioning. Every Megawatt Matters.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
    description:
      "NextGen Mission Critical is the Owner's Representative for mission-critical data centers. Full-lifecycle project precision from site selection through commissioning. Every Megawatt Matters.",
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
