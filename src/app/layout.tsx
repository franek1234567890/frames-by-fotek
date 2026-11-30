import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MotionProvider, ScrollProgress } from "../components/motion";
import { CursorFollower } from "../components/cursor-follower";
import { BackToTop } from "../components/back-to-top";
import { ScrollFX } from "../components/scroll-fx";
import { SmoothScroll } from "../components/smooth-scroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const description =
  "FRAMES BY FOTEK — montaż wideo, Reels, TikTok, Shorts, motion design i tworzenie contentu dla firm, twórców i marek osobistych. Warszawa.";

export const metadata: Metadata = {
  metadataBase: new URL("https://framesbyfotek.pl"),
  title: {
    default: "FRAMES BY FOTEK — montaż wideo, Reels i motion design",
    template: "%s | FRAMES BY FOTEK",
  },
  description,
  keywords: [
    "montaż wideo",
    "Reels",
    "TikTok",
    "YouTube Shorts",
    "motion design",
    "postprodukcja",
    "Warszawa",
    "FRAMES BY FOTEK",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "FRAMES BY FOTEK",
    title: "FRAMES BY FOTEK — montaż wideo, Reels i motion design",
    description,
  },
  twitter: {
    card: "summary",
    title: "FRAMES BY FOTEK — montaż wideo, Reels i motion design",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-bg text-fg antialiased">
        {/* Ustawiane przed pierwszym malowaniem: animacje reveal tylko gdy JS działa. */}
        <Script
          id="js-detection"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />

        <MotionProvider />
        <SmoothScroll />
        <ScrollFX />
        <ScrollProgress />
        <CursorFollower />
        <BackToTop />

        <a href="#main-content" className="skip-link">
          Przejdź do treści
        </a>

        {children}
      </body>
    </html>
  );
}
