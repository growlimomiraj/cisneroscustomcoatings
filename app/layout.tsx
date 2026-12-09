import type { Metadata, Viewport } from "next";
import { Black_Han_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { site } from "@/site.config";
import Tracking from "@/components/Tracking";

// Self-hosted at build time by next/font (no requests to Google from the browser).
const display = Black_Han_Sans({ weight: "400", subsets: ["latin"], display: "swap", variable: "--nf-display" });
const body = Outfit({ subsets: ["latin"], display: "swap", variable: "--nf-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={`${display.variable} ${body.variable}`}>
      <body className="bg-black text-white antialiased">
        {children}
        <Tracking />
      </body>
    </html>
  );
}
