"use client";

import { useState } from "react";
import { Button } from "@nextgen/ui/button";
import { Input } from "@nextgen/ui/input";
import { track } from "@/lib/analytics";

const CALENDLY_URL =
  (typeof process.env.NEXT_PUBLIC_CALENDLY_URL === "string"
    ? process.env.NEXT_PUBLIC_CALENDLY_URL.trim()
    : "") || "https://calendly.com";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name") || null,
          email: data.get("email"),
          company: data.get("company") || null,
          phone: data.get("phone") || null,
          projectSize: data.get("projectSize") || null,
          timeline: data.get("timeline") || null,
          message: data.get("message") || null,
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
      track("lead_form_submitted", { source: "contact_form" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-success/30 bg-success/10 p-6 text-center">
        <p className="font-semibold text-success">Message sent.</p>
        <p className="mt-1 text-sm text-foreground-secondary">
          We&apos;ll get back to you within one business day.
        </p>
        <p className="mt-4 text-sm text-foreground-primary">
          Want to schedule a call?{" "}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-primary hover:underline"
            onClick={() => track("scheduling_cta_clicked", { source: "thank_you" })}
          >
            Schedule now →
          </a>
        </p>
        {CALENDLY_URL === "https://calendly.com" && (
          <p className="mt-3 text-xs text-foreground-muted">
            Set <code className="rounded bg-background-surface px-1">NEXT_PUBLIC_CALENDLY_URL</code> to use your scheduling link.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Name
          </label>
          <Input id="name" name="name" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email *
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium">
            Company
          </label>
          <Input id="company" name="company" placeholder="Company name" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Phone
          </label>
          <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="projectSize" className="mb-2 block text-sm font-medium">
            Project size
          </label>
          <select
            id="projectSize"
            name="projectSize"
            className="flex h-10 w-full rounded-lg border border-border bg-background-surface px-3 py-2 text-sm text-foreground-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            <option value="">Select...</option>
            <option value="<1MW">Under 1 MW</option>
            <option value="1-5MW">1–5 MW</option>
            <option value="5-20MW">5–20 MW</option>
            <option value="20-50MW">20–50 MW</option>
            <option value="50+MW">50+ MW</option>
            <option value="multi-site">Multi-site / Portfolio</option>
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="mb-2 block text-sm font-medium">
            Timeline
          </label>
          <Input id="timeline" name="timeline" placeholder="e.g. Q2 2026" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="flex w-full rounded-lg border border-border bg-background-surface px-3 py-2 text-sm text-foreground-primary placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-brand-primary"
          placeholder="Tell us about your project..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-error">{errorMessage}</p>
      )}

      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
