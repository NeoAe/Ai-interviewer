"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import {
  Cpu,
  Shield,
  Zap,
  BarChart,
  Video,
  Code,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";

// Fade-in animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const;

const itemVariants = {
  hidden: { y: 25, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
} as const;

const FEATURES = [
  {
    icon: Video,
    title: "AI Voice Interviewer",
    desc: "Have a real-time conversational interview with our realistic, speech-to-text AI that behaves just like a human engineer.",
  },
  {
    icon: Code,
    title: "Live Coding Sandboxes",
    desc: "Solve coding problems in our full-featured editor with auto-completion, linting, and instant code correctness reviews.",
  },
  {
    icon: BarChart,
    title: "Deep Diagnostics",
    desc: "Receive granular performance rubrics measuring problem solving, communication, code quality, and time complexity.",
  },
  {
    icon: Zap,
    title: "Adaptive Questioning",
    desc: "The interviewer adjusts question difficulty dynamically based on your previous answers to accurately gauge your senior level.",
  },
  {
    icon: Shield,
    title: "Behavioral Analysis",
    desc: "Get evaluations on soft skills, structure of explanations (STAR method), confidence, and clarity of communication.",
  },
  {
    icon: Cpu,
    title: "Multiple Tech Tracks",
    desc: "Choose specialized tracks like Frontend, Backend, Fullstack, Mobile, DevOps, and Machine Learning Systems.",
  },
];

const PRICING = [
  {
    name: "Free Trial",
    price: "$0",
    desc: "Perfect for exploring the platform features.",
    features: [
      "1 Mock Interview session",
      "Basic evaluation summary",
      "Standard coding editor access",
    ],
    cta: "Start Free",
    popular: false,
    href: "/register",
  },
  {
    name: "Developer Pro",
    price: "$29",
    period: "/mo",
    desc: "Best for active software engineers seeking new roles.",
    features: [
      "Unlimited Mock Interviews",
      "Comprehensive AI audio reviews",
      "Dynamic adaptive difficulty",
      "Custom interview blueprints",
      "Priority customer support",
    ],
    cta: "Upgrade to Pro",
    popular: true,
    href: "/register",
  },
  {
    name: "Enterprise Team",
    price: "Custom",
    desc: "Tailored mock solutions for hiring and bootcamps.",
    features: [
      "Custom branding & prompts",
      "Centralized team statistics",
      "Private API endpoint limits",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    popular: false,
    href: "mailto:sales@interviews.ai",
  },
];

export default function MarketingLandingPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(99,102,241,0.08),transparent)] pb-24 pt-20 md:pb-36 md:pt-32">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center"
          >
            {/* Animated Badge */}
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex items-center space-x-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm backdrop-blur-sm dark:text-indigo-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Next Generation AI Prep Platform</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-foreground max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl"
            >
              Supercharge Your Next{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-300">
                Technical Interview
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl"
            >
              Accelerate your engineering preparation with realistic, voice-enabled AI mock
              interviews. Solve real problems, receive instant code evaluations, and get hired.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex w-full max-w-sm flex-col justify-center gap-4 sm:max-w-none sm:flex-row"
            >
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full text-base shadow-lg shadow-indigo-500/10 sm:w-auto"
                )}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#features"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "w-full text-base sm:w-auto"
                )}
              >
                Explore Features
              </Link>
            </motion.div>
          </motion.div>

          {/* Graphical Mockup Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
            className="border-border/60 bg-card relative mx-auto mt-16 max-w-4xl rounded-2xl border bg-zinc-900/5 p-2 shadow-2xl backdrop-blur-sm md:mt-20 dark:bg-white/5"
          >
            <div className="border-border/80 bg-background flex aspect-[16/9] flex-col overflow-hidden rounded-xl border">
              {/* Fake Window Header */}
              <div className="border-border/40 bg-muted flex items-center justify-between border-b px-4 py-3">
                <div className="flex space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-muted-foreground bg-card border-border/30 flex items-center gap-1.5 rounded-md border px-3 py-1 font-mono text-xs">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  AI Mock Session #4920
                </div>
                <div className="w-12" />
              </div>

              {/* Fake Interview content */}
              <div className="divide-border/40 grid flex-1 grid-cols-1 divide-y text-sm md:grid-cols-2 md:divide-x md:divide-y-0">
                {/* Visualizer Panel */}
                <div className="flex flex-col justify-between space-y-6 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 font-bold text-indigo-500">
                        AI
                      </div>
                      <div>
                        <div className="font-semibold">Senior Frontend Interviewer</div>
                        <div className="text-muted-foreground text-xs">
                          Connected via Voice Link
                        </div>
                      </div>
                    </div>
                    <div className="bg-muted text-muted-foreground border-border/30 rounded-xl border p-4 text-xs leading-relaxed">
                      &quot;Great. Now that we have implemented the basic state management, can you
                      explain the performance implications of wrapping this child component in
                      React.memo?&quot;
                    </div>
                  </div>

                  {/* Animated Waveform */}
                  <div className="flex h-20 items-end justify-center space-x-1.5 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-4">
                    {[0.6, 1.2, 0.4, 1.5, 0.8, 1.8, 1.1, 0.5, 1.4, 0.7, 1.9, 0.9, 0.3, 1.3].map(
                      (val, idx) => (
                        <motion.div
                          key={idx}
                          animate={{ height: ["15%", "90%", "15%"] }}
                          transition={{
                            duration: val,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-1.5 rounded-full bg-indigo-500"
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Editor Panel */}
                <div className="flex flex-col justify-between overflow-auto bg-zinc-950 p-6 font-mono text-xs text-zinc-300">
                  <div className="space-y-1">
                    <span className="text-zinc-500">
                      {"// Implement dynamic hook custom optimization"}
                    </span>
                    <div>
                      <span className="text-purple-400">const</span> useDebounce = (value, delay)
                      =&gt; &#123;
                    </div>
                    <div>
                      &nbsp;&nbsp;<span className="text-purple-400">const</span> [debouncedVal,
                      setDebouncedVal] = useState(value);
                    </div>
                    <br />
                    <div>&nbsp;&nbsp;useEffect(() =&gt; &#123;</div>
                    <div>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">const</span> handler
                      = setTimeout(() =&gt; &#123;
                    </div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;setDebouncedVal(value);</div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&#125;, delay);</div>
                    <br />
                    <div>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> ()
                      =&gt; clearTimeout(handler);
                    </div>
                    <div>&nbsp;&nbsp;&#125;, [value, delay]);</div>
                    <br />
                    <div>
                      &nbsp;&nbsp;<span className="text-purple-400">return</span> debouncedVal;
                    </div>
                    <div>&#125;;</div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-md border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-400">
                    <span>✓ Compilation: Success</span>
                    <span>No errors detected</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-card border-border/40 border-y py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="font-heading text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl">
              Engineered for Realistic Practice
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
              Ditch static flashcards. Practice in an environment that simulates the exact flow,
              tension, and structure of real tech company hiring loops.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 bg-background group relative overflow-hidden border transition-all duration-300 hover:border-indigo-500/30 hover:shadow-xl"
                >
                  <CardContent className="space-y-4 p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/10 bg-indigo-500/5 text-indigo-500 transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-foreground text-lg font-bold">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="font-heading text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
              Invest in your preparation. Upgrade whenever you need to run unlimited simulations and
              unlock detailed voice transcripts.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
            {PRICING.map((plan, index) => (
              <Card
                key={index}
                className={cn(
                  "bg-card relative flex flex-col justify-between border transition-all hover:shadow-lg",
                  plan.popular ? "border-indigo-500 ring-1 ring-indigo-500" : "border-border/50"
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <CardContent className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-heading text-foreground text-lg font-bold">
                        {plan.name}
                      </h3>
                      <p className="text-muted-foreground mt-1.5 text-xs leading-snug">
                        {plan.desc}
                      </p>
                    </div>

                    <div className="text-foreground flex items-baseline">
                      <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                      {plan.period && (
                        <span className="text-muted-foreground ml-1 text-sm font-semibold">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    <ul className="text-muted-foreground space-y-3.5 text-sm">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2.5">
                          <CheckCircle className="h-4.5 w-4.5 shrink-0 text-indigo-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.href}
                    className={cn(
                      buttonVariants({ variant: plan.popular ? "default" : "outline" }),
                      "mt-8 w-full text-center shadow-md"
                    )}
                  >
                    {plan.cta}
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faq" className="bg-card border-border/40 border-t py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="font-heading text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How realistic is the voice AI?",
                a: "Our AI processes conversations under 500ms using advanced text-to-speech models. It can pause when you speak, probe into your design answers, and adjust its personality to match standard interview types.",
              },
              {
                q: "Can I review my code solutions after?",
                a: "Yes. Every completed mock session saves a sandbox snapshot of your code. You get lines-specific feedback, alternative solutions, and static code complexity reports.",
              },
              {
                q: "Can I use my own interview questions?",
                a: "Pro users can paste any coding question prompt or job description. Our AI will automatically construct a customized interview blueprint based on the provided document.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="border-border bg-background space-y-2 rounded-xl border p-5"
              >
                <h3 className="font-heading text-foreground text-base font-bold">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
