import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { site } from "@/site.config";
import Tracking from "@/components/Tracking";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ "--accent": site.brandAccent } as CSSProperties}>
      <body className="bg-white text-ink antialiased">
        {children}
        <Tracking />
      </body>
    </html>
  );
}
