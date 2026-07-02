import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, Terminal } from "lucide-react";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Dynamic Header */}
      <header className="border-border/40 bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground shadow-primary/20 flex h-9 w-9 items-center justify-center rounded-lg shadow-lg">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">Interviews AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="text-muted-foreground hidden items-center space-x-8 text-sm font-medium md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden items-center space-x-4 md:flex">
            <ThemeToggle />
            <Link href="/login" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
              Sign In
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants({ size: "sm" }), "shadow-primary/10 shadow-md")}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex items-center space-x-2 md:hidden">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger className="hover:bg-accent hover:text-accent-foreground inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md outline-none">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="flex items-center space-x-2">
                    <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
                      <Terminal className="h-4 w-4" />
                    </div>
                    <span className="font-heading text-lg font-bold">Interviews AI</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-6 py-8">
                  <nav className="flex flex-col space-y-4">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground text-base font-medium transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <hr className="border-border" />
                  <div className="flex flex-col space-y-3">
                    <Link
                      href="/login"
                      className={cn(buttonVariants({ variant: "outline" }), "w-full text-center")}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "shadow-primary/10 w-full text-center shadow-lg"
                      )}
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-border/40 bg-card text-card-foreground border-t py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:gap-12">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
                  <Terminal className="h-4 w-4" />
                </div>
                <span className="font-heading text-lg font-bold tracking-tight">Interviews AI</span>
              </Link>
              <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
                Elevate your interviewing skills with realistic AI-driven mock interviews, detailed
                code reviews, and structured insights.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-foreground text-sm font-semibold tracking-wider">
                Product
              </h3>
              <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Roadmap
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-foreground text-sm font-semibold tracking-wider">
                Company
              </h3>
              <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-foreground text-sm font-semibold tracking-wider">
                Legal
              </h3>
              <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-border/40 text-muted-foreground mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs md:flex-row">
            <p>&copy; {new Date().getFullYear()} Interviews AI. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link href="#" className="hover:text-foreground transition-colors">
                Twitter
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                GitHub
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
