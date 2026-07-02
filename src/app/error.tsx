"use client";

import * as React from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AlertCircle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log the error to an error reporting service
    console.error("Unhandled Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-6 text-center">
      {/* Red Error Icon */}
      <div className="bg-destructive/10 text-destructive border-destructive/20 shadow-destructive/5 mb-6 rounded-full border p-4 shadow-lg">
        <AlertCircle className="h-10 w-10" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-foreground mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Something went wrong!
      </h1>

      {/* Explanation & digest */}
      <p className="text-muted-foreground mb-2 max-w-md text-sm leading-relaxed sm:text-base">
        An unexpected error occurred while loading this page. Our team has been notified.
      </p>
      {error.digest && (
        <code className="text-muted-foreground/80 bg-muted mb-8 inline-block select-all rounded-md px-2 py-1 font-mono text-xs">
          Digest: {error.digest}
        </code>
      )}

      {/* Retries */}
      <div className="mt-4 flex w-full max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}>
          <Home className="mr-2 h-4 w-4" />
          Home
        </Link>
        <Button onClick={reset} className="shadow-primary/10 w-full shadow-lg sm:w-auto">
          <RotateCcw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}
