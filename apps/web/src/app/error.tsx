"use client";

import { useEffect } from "react";
import { Button } from "@nextgen/ui/button";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16">
      <h1 className="mb-4 text-2xl font-semibold">Something went wrong</h1>
      <p className="mb-8 max-w-md text-center text-foreground-secondary">
        We&apos;re sorry. Please try again or contact us if the problem persists.
      </p>
      <div className="flex gap-4">
        <Button onClick={reset}>Try again</Button>
        <Link href="/">
          <Button variant="outline">Back to home</Button>
        </Link>
      </div>
    </main>
  );
}
