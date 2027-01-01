import { Suspense } from "react";
import GlobalAutoTranslator from "@/components/GlobalAutoTranslator";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WEJHAT | Global Travel & Luxury Destinations",
  description: "Discover curated destinations, trusted hotels, and bespoke travel experiences worldwide with WEJHAT Global Travel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    ><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap" rel="stylesheet" /></head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <AnalyticsTracker />
        <Suspense fallback={null}><GlobalAutoTranslator /></Suspense>
        {children}
      </body>
    </html>
  );
}




