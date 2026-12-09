import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/site.config";
import Tracking from "@/components/Tracking";

// Same type pairing as the client's own website, self-hosted at build time by next/font.
const heading = Montserrat({ subsets: ["latin"], display: "swap", variable: "--nf-heading" });
const body = Open_Sans({ subsets: ["latin"], display: "swap", variable: "--nf-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#232323",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-white text-body antialiased">
        {children}
        <Tracking />
      </body>
    </html>
  );
}
