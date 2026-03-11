import { Navigation } from "@nextgen/ui/navigation";
import { ElevenLabsWidget } from "@/components/elevenlabs-widget";
import { Footer } from "@/components/footer";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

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

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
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
      <ElevenLabsWidget />
    </>
  );
}
