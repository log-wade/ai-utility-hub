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
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center px-4 font-sans">
          <h1 className="mb-4 text-xl font-semibold">Something went wrong</h1>
          <p className="mb-8 text-center text-gray-500">
            We&apos;re sorry. Please refresh the page or try again later.
          </p>
          <button
            onClick={reset}
            className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-white hover:bg-cyan-600"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
