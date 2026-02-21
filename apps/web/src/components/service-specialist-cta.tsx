/**
 * Inline CTA for service pages — directs visitors to chat with the relevant specialist.
 * Chat widget is in the corner; this CTA is contextual and low-pressure.
 */
export function ServiceSpecialistCTA({
  serviceTitle,
  specialist,
}: {
  serviceTitle: string;
  specialist: string;
}) {
  return (
    <p className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-background-elevated/50 px-4 py-3 text-sm text-foreground-secondary">
      Questions about {serviceTitle.toLowerCase()}?{" "}
      <span className="font-medium text-brand-primary">Ask our {specialist}</span>
      {" — "}chat available 24/7 in the corner.
    </p>
  );
}
