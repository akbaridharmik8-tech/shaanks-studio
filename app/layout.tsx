import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { origin } from "@/lib/search";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/ui/SmoothScroll";
import "./globals.css";
import "./motion.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
  style: "italic",
  weight: "200 800",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter-tight",
});
const mono = localFont({
  preload: false,
  src: "../node_modules/@fontsource/fragment-mono/files/fragment-mono-latin-400-normal.woff2",
  variable: "--font-fragment",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: `${site.descriptor} | ${site.brand} Studio`,
  description: site.tagline,
  openGraph: {
    title: `${site.descriptor} | ${site.brand} Studio`,
    description: site.tagline,
    type: "website",
    siteName: site.brand + " Studio",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#110c09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <noscript><link rel="stylesheet" href="/no-script.css" /></noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-champagne px-4 py-2 text-sm font-semibold text-onyx focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
