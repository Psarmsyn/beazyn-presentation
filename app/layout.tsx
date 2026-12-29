import type { Metadata } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Fonts are downloaded at build time and served locally: nothing loads from the internet on the day.
const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display-family" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans-family" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--font-serif-family" });

export const metadata: Metadata = {
  title: "KeyMobile · The Key to Every Moment That Matters — Beazyn × Keystone Bank",
  description: "Campaign proposal by Beazyn Agencies for the upgraded KeyMobile app.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
