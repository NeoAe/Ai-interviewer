import Link from "next/link";
import { Terminal } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background flex min-h-screen flex-col md:flex-row">
      {/* Left Column: Forms */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-10 lg:px-16 xl:px-24">
        {/* Header Logo */}
        <header className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground shadow-primary/25 flex h-9 w-9 items-center justify-center rounded-lg shadow-lg">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">Interviews AI</span>
          </Link>
        </header>

        {/* Center content */}
        <main className="my-auto flex items-center justify-center py-10">
          <div className="w-full max-w-md space-y-6">{children}</div>
        </main>

        {/* Footer info */}
        <footer className="text-muted-foreground text-center text-xs md:text-left">
          <p>&copy; {new Date().getFullYear()} Interviews AI. All rights reserved.</p>
        </footer>
      </div>

      {/* Right Column: Premium Decorative Display */}
      <div className="bg-muted relative hidden flex-1 overflow-hidden md:flex">
        {/* Abstract Backdrop Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-slate-900 to-indigo-950 dark:from-black dark:via-zinc-900 dark:to-slate-900" />

        {/* Decorative Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        {/* Interactive Floating Card Visual */}
        <div className="relative z-10 m-auto flex max-w-lg flex-col items-center px-8 text-center text-white">
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur-md">
            <Terminal className="h-10 w-10 text-indigo-400" />
          </div>

          <h2 className="font-heading mb-4 bg-gradient-to-r from-white via-indigo-100 to-indigo-200 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl">
            Real-time feedback powered by AI
          </h2>

          <p className="mb-6 text-lg font-medium text-slate-300">
            Simulate realistic engineering interviews, solve coding challenges, and get actionable
            suggestions on how to improve your performance.
          </p>

          {/* Simple floating stats placeholder */}
          <div className="mt-4 grid w-full max-w-sm grid-cols-3 gap-6 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-300">10k+</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Interviews
              </div>
            </div>
            <div className="border-x border-white/10 text-center">
              <div className="text-2xl font-bold text-indigo-300">98%</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Success
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-300">24/7</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Availability
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
