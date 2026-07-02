import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontHeading = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Interviews AI | AI-Powered Tech Interview SaaS",
    template: "%s | Interviews AI",
  },
  description:
    "Accelerate your career preparation with realistic, voice-enabled AI technical mock interviews. Get detailed feedback, performance metrics, and personalized coding insights.",
  keywords: [
    "AI Interviewer",
    "mock interviews",
    "software engineer interview prep",
    "coding practice",
    "technical mock interview",
    "career prep",
    "system design mock",
    "behavioral mock",
  ],
  authors: [{ name: "Antigravity Team" }],
  creator: "Antigravity Team",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "http://localhost:3000",
    title: "Interviews AI | AI-Powered Technical Mock Interviews",
    description:
      "Accelerate your career preparation with realistic, voice-enabled AI technical mock interviews. Get detailed feedback, performance metrics, and personalized coding insights.",
    siteName: "Interviews AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Interviews AI Mock Interview Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interviews AI | AI-Powered Tech Mock Interviews",
    description:
      "Accelerate your career preparation with realistic, voice-enabled AI technical mock interviews.",
    creator: "@interviews_ai",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontHeading.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground selection:bg-primary/10 selection:text-primary min-h-full font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
