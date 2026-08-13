import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SampleDataBanner from "@/components/data/SampleDataBanner";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://thepolicybureau.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Policy Bureau",
    template: "%s — The Policy Bureau",
  },
  description:
    "Understand what Washington is doing, why it matters, and what happens next. The Policy Bureau tracks federal legislation, regulations, and executive orders in plain English.",
  openGraph: {
    title: "The Policy Bureau",
    description:
      "Understand what Washington is doing, why it matters, and what happens next.",
    url: siteUrl,
    siteName: "The Policy Bureau",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Policy Bureau",
    description:
      "Understand what Washington is doing, why it matters, and what happens next.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">
        <SampleDataBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
