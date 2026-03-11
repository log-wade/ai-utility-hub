import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Services | NextGen Mission Critical",
    template: "%s | NextGen Mission Critical",
  },
  description:
    "Full-lifecycle Owner's Representative services for mission-critical data centers: site selection, design oversight, budget management, construction oversight, and commissioning.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
