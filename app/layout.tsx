import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import "./display-font.css";
import { site } from "@/site.config";
import Tracking from "@/components/Tracking";

// Body font, self-hosted at build time by next/font (no requests to Google from the browser).
// The display font (Black Han Sans) is declared in globals.css + display-font.css — see the note there.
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
    <html lang="en" id="top" className={body.variable}>
      <body className="bg-black text-white antialiased">
        {children}
        <Tracking />
      </body>
    </html>
  );
}
