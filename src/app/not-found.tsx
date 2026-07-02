import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Terminal, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-6 text-center">
      {/* Decorative Branding Icon */}
      <div className="bg-primary/5 text-primary border-primary/10 shadow-primary/5 mb-6 animate-pulse rounded-full border p-4 shadow-lg">
        <Terminal className="h-10 w-10" />
      </div>

      {/* Title & Description */}
      <h1 className="font-heading text-foreground mb-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
        404 - Page Not Found
      </h1>
      <p className="text-muted-foreground mb-8 max-w-md text-base leading-relaxed sm:text-lg">
        The page you are looking for does not exist or has been moved. Check the URL or return to
        dashboard.
      </p>

      {/* CTA Buttons */}
      <div className="flex w-full max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Link>
        <Link
          href="/dashboard"
          className={cn(
            buttonVariants({ variant: "default" }),
            "shadow-primary/10 w-full shadow-lg sm:w-auto"
          )}
        >
          <Home className="mr-2 h-4 w-4" />
          Dashboard
        </Link>
      </div>
    </div>
  );
}
