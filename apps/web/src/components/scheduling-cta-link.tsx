"use client";

import { track } from "@/lib/analytics";

type SchedulingCtaLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  source?: string;
};

/**
 * Scheduling CTA link that fires analytics event on click.
 * Use for Cal.com/Calendly links to track scheduling_cta_clicked.
 */
export function SchedulingCtaLink({
  href,
  children,
  className,
  source = "contact_page",
}: SchedulingCtaLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("scheduling_cta_clicked", { source })}
    >
      {children}
    </a>
  );
}
