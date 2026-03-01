"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-background-primary text-foreground-primary antialiased">
        <main className="flex min-h-screen flex-col items-center justify-center px-4 font-sans">
          <h1 className="mb-4 text-xl font-semibold">Something went wrong</h1>
          <p className="mb-8 text-center text-foreground-secondary">
            We&apos;re sorry. Please refresh the page or try again later.
          </p>
          <button
            onClick={reset}
            className="rounded-lg bg-brand-primary px-4 py-2 font-medium text-background-primary hover:opacity-90"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
