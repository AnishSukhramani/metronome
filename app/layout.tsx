import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const serif = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2", style: "normal", weight: "400 800" },
    { path: "../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-italic.woff2", style: "italic", weight: "400 800" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const sans = localFont({
  src: "../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const gujarati = localFont({
  src: "../node_modules/@fontsource/hind-vadodara/files/hind-vadodara-gujarati-500-normal.woff2",
  weight: "500",
  variable: "--font-gujarati",
  display: "swap",
  preload: false,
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
    <html lang="en" className={`${serif.variable} ${sans.variable} ${gujarati.variable}`}>
      <body>{children}</body>
    </html>
  );
}
