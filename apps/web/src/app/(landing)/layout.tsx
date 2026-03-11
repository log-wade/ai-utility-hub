import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

export const metadata: Metadata = {
  title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
  description:
    "Independent, owner-aligned oversight from site selection through commissioning for mission-critical data centers. Edge to enterprise. Every scale.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "NextGen Mission Critical",
    title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
    description:
      "Independent, owner-aligned oversight from site selection through commissioning. We're on your side of the table.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen Mission Critical — Owner's Representative for Mission-Critical Data Centers",
    description:
      "Independent, owner-aligned oversight from site selection through commissioning. We're on your side of the table.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NextGen Mission Critical",
  url: siteUrl,
  logo: `${siteUrl}/logo-icon.png`,
  description:
    "Owner's Representative for mission-critical data centers. Full lifecycle oversight from site selection through commissioning for edge, AI inference, and enterprise operators.",
  foundingDate: "2026",
  sameAs: [],
};

export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
