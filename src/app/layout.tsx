import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MotionProvider, ScrollProgress } from "../components/motion";
import { BackToTop } from "../components/back-to-top";
import { CursorFollower } from "../components/cursor-follower";
import { SmoothScroll } from "../components/smooth-scroll";
import { site } from "../lib/site";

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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: "%s | Frames by Fotek",
  },
  description: site.seo.description,
  applicationName: "Frames by Fotek",
  authors: [{ name: "Frames by Fotek" }],
  creator: "Frames by Fotek",
  publisher: "Frames by Fotek",
  category: "video editing",
  keywords: [
    "montaż wideo",
    "Reels",
    "TikTok",
    "YouTube Shorts",
    "motion design",
    "tworzenie contentu",
    "Frames by Fotek",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: "Frames by Fotek",
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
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
      <body className="min-h-full bg-ink font-sans text-paper antialiased">
        {/* Ustawiane przed pierwszym malowaniem: animacje reveal tylko gdy JS działa. */}
        <Script
          id="js-detection"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />

        {/* Kolejność w DOM = kolejność Tab: skip link najpierw, przycisk
            powrotu na górę na końcu (wizualnie i tak jest `fixed`). */}
        <a href="#main-content" className="skip-link">
          Przejdź do treści
        </a>

        <MotionProvider />
        <SmoothScroll />
        <ScrollProgress />
        <CursorFollower />

        {children}

        <BackToTop />
      </body>
    </html>
  );
}
