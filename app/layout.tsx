import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const serif = localFont({
  src: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2",
  weight: "400 800",
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const rupee = localFont({
  src: "./fonts/eb-garamond-rupee.woff2",
  weight: "400 800",
  variable: "--font-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

const sans = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
});

const gujarati = localFont({
  src: "../node_modules/@fontsource/hind-vadodara/files/hind-vadodara-gujarati-500-normal.woff2",
  weight: "500",
  variable: "--font-gujarati",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0964-0965, U+0A80-0AFF, U+200C-200D, U+25CC" }],
});

const hindi = localFont({
  src: "./fonts/hind-devanagari-500.woff2",
  weight: "500",
  variable: "--font-hindi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-0963, U+0966-097F, U+A8E0-A8FF" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  ),
  title: "Metronome: AI for local businesses",
  description:
    "Metronome answers every business call in Gujarati, Hindi and English, books the customer in and sends you the details. Based in Vadodara.",
  openGraph: {
    title: "Metronome: never miss a business call",
    description: "An AI receptionist that answers every call in Gujarati, Hindi and English.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#dfcfbd", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${rupee.variable} ${sans.variable} ${gujarati.variable} ${hindi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
