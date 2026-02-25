import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

export const metadata: Metadata = {
  title: "NextGen Mission Critical — Coming Soon",
  description:
    "Owner's Representative for sub-5MW data centers. Independent, owner-aligned oversight from site selection through commissioning. Coming soon.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "NextGen Mission Critical",
    title: "NextGen Mission Critical — Coming Soon",
    description:
      "Owner's Representative for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen Mission Critical — Coming Soon",
    description:
      "Owner's Representative for sub-5MW data centers. Full lifecycle oversight for edge, AI inference, and enterprise builds.",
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
    "Owner's Representative for sub-5MW data centers. Full lifecycle oversight from site selection through commissioning for edge, AI inference, and enterprise operators.",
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
