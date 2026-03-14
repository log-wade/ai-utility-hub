"use client";

import { useTransition } from "react";
import { buttonVariants } from "@nextgen/ui/button";

type Props = {
  requestId: string;
  currentStatus: string;
  action: (formData: FormData) => Promise<void>;
};

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "in_review", label: "In Review" },
  { value: "closed", label: "Closed" },
];

export function AdminRequestStatusForm({
  requestId,
  currentStatus,
  action,
}: Props) {
  const [pending, startTransition] = useTransition();

  const statusValue =
    STATUS_OPTIONS.find((s) => s.label === currentStatus)?.value ||
    STATUS_OPTIONS.find((s) => s.value === currentStatus)?.value ||
    "open";

  return (
    <form
      action={(formData) => {
        startTransition(() => {
          action(formData);
        });
      }}
      className="space-y-3"
    >
      <input type="hidden" name="id" value={requestId} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Status
          </label>
          <select
            name="status"
            defaultValue={statusValue}
            className="block w-full rounded-md border border-border bg-background-surface px-3 py-2 text-sm text-foreground-primary outline-none focus:border-brand-primary"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Internal note (optional)
          </label>
          <textarea
            name="note"
            rows={3}
            className="block w-full rounded-md border border-border bg-background-surface px-3 py-2 text-sm text-foreground-primary outline-none focus:border-brand-primary"
            placeholder="Add context for future you. This will not be shown to clients."
          />
        </div>
      </div>
      <button
        type="submit"
        className={buttonVariants({ size: "sm" })}
        disabled={pending}
      >
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}

