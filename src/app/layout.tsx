import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { SpeedInsights } from "@vercel/speed-insights/next";

const montserrat = localFont({
  src: "../fonts/Montserrat.woff2",
  weight: "700 800",
  variable: "--font-montserrat",
  display: "swap",
});

const jost = localFont({
  src: "../fonts/Jost.woff2",
  weight: "300 500",
  variable: "--font-jost",
  display: "swap",
});

const doto = localFont({
  src: "../fonts/Doto.woff2",
  weight: "400 700",
  variable: "--font-doto",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_DATA.brand.siteUrl),
  title: {
    default: "Eerla Durga Prasad — Full Stack Developer",
    template: "%s | Eerla Durga Prasad",
  },
  description:
    "Portfolio of Eerla Durga Prasad, Full Stack Developer & B.Tech AI/ML student building fast, responsive web apps and AI-powered projects with React.js, Next.js, TypeScript, Supabase, and PostgreSQL.",
  keywords: [
    "Eerla Durga Prasad",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "PWA",
    "Portfolio",
  ],
  authors: [{ name: "Eerla Durga Prasad" }],
  creator: "Eerla Durga Prasad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PORTFOLIO_DATA.brand.siteUrl,
    siteName: "Eerla Durga Prasad Portfolio",
    title: "Eerla Durga Prasad — Full Stack Developer",
    description:
      "I build fast, responsive web apps and AI-powered projects using React.js, Next.js, TypeScript, Supabase, and PostgreSQL.",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Eerla Durga Prasad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eerla Durga Prasad — Full Stack Developer",
    description:
      "Full Stack Developer | React.js | Next.js | TypeScript. Building fast, responsive web apps and AI-powered projects.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${montserrat.variable} ${jost.variable} ${doto.variable} dark`}
    >
      <body className="min-h-screen bg-[#050505] text-[#F5F5F7] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#FF4D00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050505]"
        >
          Skip to main content
        </a>
        <AmbientBackdrop />
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <SmoothScrollProvider>
          <ScrollAnimator />
          {children}
        </SmoothScrollProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
